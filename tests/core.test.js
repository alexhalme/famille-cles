// Essais du noyau : node C:/Users/alex/git/famille-cles/tests/core.test.js
"use strict";
const path = require("path");
const assert = require("assert");
require(path.join(__dirname, "..", "vendor", "bls.js")); // pose globalThis.FCBLS
const FC = require(path.join(__dirname, "..", "src", "core.js"));
FC.setWords(require(path.join(__dirname, "..", "vendor", "fr_mots.json")));

const rejects = async (fn, msg) => { try { await fn(); } catch (e) { assert.strictEqual(e.message, msg); return; } assert.fail("aurait du lever " + msg); };

(async () => {
  assert.strictEqual(FC.wordCount(), 7776 - 54 - 445);
  assert.ok(await FC.supported());

  const alice = await FC.generateIdentity("Alice");
  const bob = await FC.generateIdentity("Bob");
  const eve = await FC.generateIdentity("Eve");
  const ka = await FC.openKeys(alice), kb = await FC.openKeys(bob), ke = await FC.openKeys(eve);

  // mot de passe
  const locked = { ...alice, sk: await FC.lockSk(alice.sk, "secret") };
  assert.ok(locked.sk.enc && !locked.sk.edk);
  await rejects(() => FC.openKeys(locked, "faux"), "motdepasse");
  await rejects(() => FC.openKeys(locked), "motdepasse");
  await FC.openKeys(locked, "secret");
  await rejects(() => FC.openKeys({ ...alice, x: bob.x }), "incoherent");

  // carte publique
  const card = FC.decode(FC.encode(await FC.makeCard(alice, ka)));
  assert.equal(card.wg, FC.WORDS_GEN);                                  // generation des mots, hors signature
  assert.ok((await FC.verifyCard({ ...card, wg: undefined })).ok);      // une carte sans ce champ reste valide
  let v = await FC.verifyCard(card);
  assert.ok(v.ok && v.live);
  v = await FC.verifyCard(await FC.makeCard(alice, ka, FC.now() - 3600));
  assert.ok(v.ok && !v.live);
  assert.ok(!(await FC.verifyCard({ ...card, n: "Mallory" })).ok);
  assert.ok(!(await FC.verifyCard({ ...card, x: eve.x })).ok);
  const fp = await FC.fingerprint(alice);
  assert.match(fp.hex, /^([0-9A-F]{4} ){3}[0-9A-F]{4}$/);
  assert.strictEqual(fp.words.length, 3);

  // cle privee exportee, avec mot de passe
  const priv = FC.decode(FC.encode(FC.privExport(locked)));
  await FC.openKeys(priv, "secret");

  // signe seulement
  let env = FC.decode(FC.encode(await FC.buildMessage({ body: "allo é", sign: true, identity: alice, keys: ka, ts: 1 })));
  assert.strictEqual(env.m, "s");
  let r = await FC.verifyPayload(env.p);
  assert.ok(r.signed && r.valid && r.from === alice.ed);
  r = await FC.verifyPayload({ ...env.p, b: "autre" });
  assert.ok(r.signed && !r.valid);
  r = await FC.verifyPayload({ ...env.p, ts: 2 });
  assert.ok(!r.valid);

  // chiffre seulement
  env = FC.decode(FC.encode(await FC.buildMessage({ body: "chut", encrypt: true, recipients: [bob] })));
  assert.deepStrictEqual(FC.envelopeHints(env), [await FC.xHint(bob.x)]);
  let p = await FC.decryptEnvelope(env, bob, kb);
  assert.strictEqual(p.b, "chut");
  assert.ok(!(await FC.verifyPayload(p, bob.x)).signed);
  await rejects(() => FC.decryptEnvelope(env, eve, ke), "dechiffrement");

  // signe + chiffre, avec balise
  const bc = { c: "quicknet", r: 5, h: "ab" };
  env = await FC.buildMessage({ body: "les deux", sign: true, encrypt: true, identity: alice, keys: ka, recipients: [bob], bc });
  p = await FC.decryptEnvelope(env, bob, kb);
  r = await FC.verifyPayload(p, bob.x);
  assert.ok(r.valid && !r.misaddressed && p.bc.r === 5 && p.ts === undefined);
  assert.ok((await FC.verifyPayload(p, eve.x)).misaddressed);
  assert.ok(!(await FC.verifyPayload({ ...p, bc: { ...bc, r: 6 } }, bob.x)).valid);
  await rejects(() => FC.decryptEnvelope({ ...env, ct: FC.b64u(FC.unb64u(env.ct).map((x, i) => (i ? x : x ^ 1))) }, bob, kb), "dechiffrement");

  // plusieurs destinataires, dont l'auteur : une cle AES, enveloppee pour chacun
  env = FC.decode(FC.encode(await FC.buildMessage({ body: "a tous", sign: true, encrypt: true, identity: alice, keys: ka, recipients: [bob, eve, alice, bob], ts: 7 })));
  assert.strictEqual(env.r.length, 3);
  for (const [who, k] of [[alice, ka], [bob, kb], [eve, ke]]) {
    p = await FC.decryptEnvelope(env, who, k);
    r = await FC.verifyPayload(p, who.x);
    assert.ok(p.b === "a tous" && r.valid && !r.misaddressed && p.to.length === 3);
  }
  const mallory = await FC.generateIdentity("Mallory");
  await rejects(async () => FC.decryptEnvelope(env, mallory, await FC.openKeys(mallory)), "dechiffrement");
  assert.ok((await FC.verifyPayload(p, mallory.x)).misaddressed);
  assert.ok(!(await FC.verifyPayload({ ...p, to: [...p.to, mallory.x].sort() }, mallory.x)).valid); // liste signee
  await rejects(() => FC.decryptEnvelope({ ...env, r: env.r.map((e) => ({ ...e, w: FC.b64u(FC.unb64u(e.w).map((x, i) => (i === 20 ? x ^ 1 : x))) })) }, bob, kb), "dechiffrement");
  await rejects(() => FC.buildMessage({ body: "x", encrypt: true, recipients: [] }), "destinataire");

  // balise drand : signature BLS verifiee ici, sans reseau (ronde 34999116 de quicknet)
  const sig = Uint8Array.from(Buffer.from("9186684b49c7bc455e8f780e74a41bf10a685f263b50609b6c2e45ab87e0c0833880864029cfc7664ad2977961309252", "hex"));
  const good = { c: "quicknet", r: 34999116, s: FC.b64u(sig) };
  let chk = await FC.beaconCheck(good);
  assert.ok(chk.ok && chk.local && chk.time === 1692803367 + 34999115 * 3);
  assert.ok(!(await FC.beaconCheck({ ...good, r: 34999117 })).ok);
  assert.ok(!(await FC.beaconCheck({ ...good, s: FC.b64u(sig.map((x, i) => (i === 9 ? x ^ 1 : x))) })).ok);
  assert.ok(!(await FC.beaconCheck({ ...good, s: FC.b64u(sig.slice(1)) })).ok);

  // mots
  const slot = FC.slotOf(1800000000);
  assert.strictEqual(slot, 6000000);
  const sab = await FC.pairSecret(ka, alice.x, bob.x), sba = await FC.pairSecret(kb, bob.x, alice.x);
  const sae = await FC.pairSecret(ka, alice.x, eve.x);
  assert.deepStrictEqual(sab, sba);
  assert.notDeepStrictEqual(sab, sae);
  const w = await FC.pairWord(sab, slot);
  assert.strictEqual(w, await FC.pairWord(sba, slot));
  assert.strictEqual(w.split(" ").length, 2); // appel + reponse
  for (const x of [await FC.familyWord(FC.newFamily("x").secret, slot), await FC.personWord(FC.newFamily("x").secret, alice.ed, slot)]) assert.strictEqual(x.split(" ").length, 2);
  for (const x of w.split(" ")) assert.ok(require(path.join(__dirname, "..", "vendor", "fr_mots.json")).includes(x));
  const fam = FC.newFamily("Maison");
  const seen = new Set();
  for (let i = 0; i < 50; i++) seen.add(await FC.familyWord(fam.secret, slot + i));
  assert.ok(seen.size > 45);
  assert.strictEqual(await FC.personWord(fam.secret, alice.ed, slot), await FC.personWord(fam.secret, alice.ed, slot));
  assert.notStrictEqual(await FC.personWord(fam.secret, alice.ed, slot), await FC.personWord(fam.secret, bob.ed, slot));
  assert.notStrictEqual(await FC.familyWord(fam.secret, slot), await FC.personWord(fam.secret, alice.ed, slot));

  // mots de contrainte : distincts du mot normal, identiques des deux cotes
  assert.ok(!w.split(" ").includes(await FC.pairDuress(sab, slot)) && (await FC.pairDuress(sab, slot)).split(" ").length === 1);
  assert.strictEqual(await FC.pairDuress(sab, slot), await FC.pairDuress(sba, slot));
  assert.notStrictEqual(await FC.personDuress(fam.secret, alice.ed, slot), await FC.personWord(fam.secret, alice.ed, slot));
  assert.notStrictEqual(await FC.familyDuress(fam.secret, slot), await FC.familyWord(fam.secret, slot));

  // mots de base : fixes, propres au secret, distincts des mots tournants
  const base = await FC.familyBase(fam.secret);
  assert.strictEqual(base, await FC.familyBase(fam.secret));
  assert.strictEqual(base.split(" ").length, 2);
  assert.notStrictEqual(base, await FC.familyBase(FC.newFamily("autre").secret));
  assert.notStrictEqual(base, await FC.familyWord(fam.secret, slot));
  assert.ok(!base.split(" ").includes(await FC.familyBaseDuress(fam.secret)));
  assert.strictEqual(await FC.familyBaseDuress(fam.secret), await FC.familyBaseDuress(fam.secret));

  // lot de cles : ma carte + des cles transmises, le tout signe par moi
  const lot = FC.decode(FC.encode(await FC.makeBundle(alice, ka, [bob, eve])));
  let lv = await FC.verifyBundle(lot);
  assert.ok(lv.ok && lv.live && lot.list.length === 2 && lot.list[0].ed === bob.ed && !lot.list[0].sk);
  assert.ok(!(await FC.verifyBundle({ ...lot, list: lot.list.slice(0, 1) })).ok);                    // liste tronquee
  assert.ok(!(await FC.verifyBundle({ ...lot, list: [{ ...lot.list[0], x: eve.x }, lot.list[1]] })).ok); // cle substituee
  assert.ok(!(await FC.verifyBundle({ ...lot, from: await FC.makeCard(eve, ke) })).ok);                 // expediteur substitue

  // revocation : seule la cle elle-meme peut se declarer compromise
  const rev = FC.decode(FC.encode(await FC.makeRevocation(alice, ka)));
  assert.ok((await FC.verifyRevocation(rev)).ok);
  assert.ok(!(await FC.verifyRevocation({ ...rev, at: rev.at + 1 })).ok);
  assert.ok(!(await FC.verifyRevocation({ ...rev, ed: bob.ed })).ok);

  // defi en personne
  const chal = FC.newChallenge();
  const resp = FC.decode(FC.encode(await FC.answerChallenge(FC.decode(FC.encode(chal)), bob, kb)));
  let cr = await FC.verifyResponse(resp, chal);
  assert.ok(cr.ok && cr.fresh && cr.ed === bob.ed);
  assert.ok(!(await FC.verifyResponse(resp, FC.newChallenge())).ok);       // reponse a un autre defi
  assert.ok(!(await FC.verifyResponse({ ...resp, ed: eve.ed }, chal)).ok);  // signataire substitue
  assert.ok(!(await FC.verifyResponse(resp, { ...chal, at: chal.at - 600 })).fresh);

  // remplacement de cle : l'ancienne signe la nouvelle
  const bob2 = await FC.generateIdentity("Bob");
  const rot = FC.decode(FC.encode(await FC.makeRotation(bob, kb, bob2, await FC.openKeys(bob2))));
  assert.ok((await FC.verifyRotation(rot)).ok && rot.old === bob.ed && rot.card.ed === bob2.ed);
  assert.ok(!(await FC.verifyRotation({ ...rot, old: eve.ed })).ok);
  assert.ok(!(await FC.verifyRotation(await FC.makeRotation(eve, ke, bob2, await FC.openKeys(bob2)).then((r) => ({ ...r, old: bob.ed })))).ok);
  assert.ok(!(await FC.verifyRotation({ ...rot, card: { ...rot.card, x: eve.x } })).ok);

  // secret de famille transmis par message
  env = await FC.buildMessage({ body: JSON.stringify(fam), kind: "fam", sign: true, encrypt: true, identity: alice, keys: ka, recipients: [bob] });
  p = await FC.decryptEnvelope(env, bob, kb);
  assert.ok((await FC.verifyPayload(p, bob.x)).valid && p.k === "fam" && JSON.parse(p.b).secret === fam.secret);
  assert.ok(!(await FC.verifyPayload({ ...p, k: undefined }, bob.x)).valid);

  // formats refuses
  assert.throws(() => FC.decode("FC1:" + FC.b64u(new TextEncoder().encode('{"v":2,"t":"pub"}'))), /version/);
  assert.throws(() => FC.decode(""), /vide/);

  // balise en direct (reseau) : facultatif
  if (process.argv.includes("--reseau")) {
    const live = await FC.beaconLatest();
    chk = await FC.beaconCheck(live);
    assert.ok(chk.ok && chk.local && Math.abs(chk.time - FC.now()) < 60, "balise");
    assert.ok(live.s && !live.h);
    console.log("balise drand : ronde", live.r, "ok");
  }
  console.log("noyau : tous les essais passent");
})().catch((e) => { console.error(e); process.exit(1); });
