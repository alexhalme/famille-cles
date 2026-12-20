/* famille-cles — noyau cryptographique (WebCrypto seulement, aucun DOM).
 * Signature : Ed25519. Chiffrement : X25519 (ECDH) + HKDF-SHA256 + AES-256-GCM.
 * Chaque identite porte DEUX paires de cles (Ed25519 ne chiffre pas), liees par
 * la signature de la carte publique. */
"use strict";
const FC = (() => {
  const PREFIX = "FC1:";
  const FORMAT = 1;
  const SLOT_SECONDS = 300;
  // Generation des mots : +1 chaque fois que la liste ou le calcul change (les mots ne correspondent
  // plus d'une generation a l'autre) ; ajouter alors une ligne a BREAKING dans ui.js.
  const WORDS_GEN = 1;
  const PBKDF2_ITER = 600000;
  const LIVE_WINDOW = 90; // secondes : une carte plus recente est « en direct »
  const DRAND = {
    hash: "52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971",
    period: 3,
    genesis: 1692803367,
    // cle publique du groupe quicknet (G2, 96 octets) : l'ancre de la verification hors ligne
    pk: "83cf0f2896adee7eb8b5f01fcad3912212c437e0073e911fb90022d3e760183c8c4b450b6a0a6c3ac6a5776a2d1064510d1fec758c921cc22b0e17e63aaf4bcb5ed66304de9cf809bd274ca73bab4af5a6e9c76a4bc09e76eae8991ef5ece45a",
    urls: ["https://api.drand.sh", "https://drand.cloudflare.com"],
  };
  const te = new TextEncoder(), td = new TextDecoder();
  const subtle = globalThis.crypto.subtle;
  let WORDS = [];

  // ---------- octets ----------
  function b64u(buf) {
    const b = new Uint8Array(buf); let s = "";
    for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function unb64u(str) {
    let s = String(str).replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    const bin = atob(s); const o = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) o[i] = bin.charCodeAt(i);
    return o;
  }
  function concat(...parts) {
    const o = new Uint8Array(parts.reduce((n, p) => n + p.length, 0)); let at = 0;
    for (const p of parts) { o.set(p, at); at += p.length; }
    return o;
  }
  const unhex = (h) => Uint8Array.from(String(h).match(/../g) || [], (x) => parseInt(x, 16));
  const hex = (buf) => Array.from(new Uint8Array(buf)).map((x) => x.toString(16).padStart(2, "0")).join("");
  const sha256 = async (bytes) => new Uint8Array(await subtle.digest("SHA-256", bytes));
  const rand = (n) => globalThis.crypto.getRandomValues(new Uint8Array(n));
  const now = () => Math.floor(Date.now() / 1000);

  // ---------- chaines d'echange ----------
  function encode(obj) { return PREFIX + b64u(te.encode(JSON.stringify(obj))); }
  function decode(input) {
    let s = String(input || "").trim();
    if (!s) throw new Error("vide");
    let obj;
    if (s[0] === "{") obj = JSON.parse(s);
    else {
      if (s.toUpperCase().startsWith(PREFIX)) s = s.slice(PREFIX.length);
      obj = JSON.parse(td.decode(unb64u(s)));
    }
    if (!obj || typeof obj !== "object" || !obj.t) throw new Error("format");
    if (obj.v !== FORMAT) throw new Error("version");
    return obj;
  }

  // ---------- cles ----------
  const importEdPub = (b) => subtle.importKey("raw", unb64u(b), { name: "Ed25519" }, true, ["verify"]);
  const importXPub = (b) => subtle.importKey("raw", unb64u(b), { name: "X25519" }, true, []);

  async function supported() {
    try {
      await subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"]);
      await subtle.generateKey({ name: "X25519" }, true, ["deriveBits"]);
      return true;
    } catch (e) { return false; }
  }

  async function generateIdentity(name) {
    const ed = await subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"]);
    const x = await subtle.generateKey({ name: "X25519" }, true, ["deriveBits"]);
    return {
      n: String(name).trim(), ts: now(),
      ed: b64u(await subtle.exportKey("raw", ed.publicKey)),
      x: b64u(await subtle.exportKey("raw", x.publicKey)),
      sk: {
        enc: false,
        edk: b64u(await subtle.exportKey("pkcs8", ed.privateKey)),
        xk: b64u(await subtle.exportKey("pkcs8", x.privateKey)),
      },
    };
  }

  async function pwKey(password, salt, iter) {
    const base = await subtle.importKey("raw", te.encode(password), "PBKDF2", false, ["deriveKey"]);
    return subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, base,
      { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  const SK_AAD = te.encode("famille-cles/v1/sk");

  /** Cle privee en clair {edk,xk} -> forme chiffree par mot de passe. */
  async function lockSk(plain, password) {
    const salt = rand(16), iv = rand(12);
    const key = await pwKey(password, salt, PBKDF2_ITER);
    const ct = await subtle.encrypt({ name: "AES-GCM", iv, additionalData: SK_AAD }, key,
      te.encode(JSON.stringify({ edk: plain.edk, xk: plain.xk })));
    return { enc: true, kdf: "PBKDF2-SHA256", it: PBKDF2_ITER, salt: b64u(salt), iv: b64u(iv), ct: b64u(ct) };
  }
  /** Forme stockee -> {edk,xk} en clair. Leve « motdepasse » si le mot de passe est faux. */
  async function unlockSk(sk, password) {
    if (!sk.enc) return { edk: sk.edk, xk: sk.xk };
    if (password == null) throw new Error("motdepasse");
    try {
      const key = await pwKey(password, unb64u(sk.salt), sk.it);
      const pt = await subtle.decrypt({ name: "AES-GCM", iv: unb64u(sk.iv), additionalData: SK_AAD }, key, unb64u(sk.ct));
      return JSON.parse(td.decode(pt));
    } catch (e) { throw new Error("motdepasse"); }
  }

  /** Ouvre les cles privees d'une identite et verifie qu'elles vont avec ses cles publiques. */
  async function openKeys(identity, password) {
    const plain = await unlockSk(identity.sk, password);
    const edPriv = await subtle.importKey("pkcs8", unb64u(plain.edk), { name: "Ed25519" }, true, ["sign"]);
    const xPriv = await subtle.importKey("pkcs8", unb64u(plain.xk), { name: "X25519" }, true, ["deriveBits"]);
    const edJ = await subtle.exportKey("jwk", edPriv), xJ = await subtle.exportKey("jwk", xPriv);
    if (edJ.x !== identity.ed || xJ.x !== identity.x) throw new Error("incoherent");
    return { edPriv, xPriv, plain };
  }

  // ---------- empreinte ----------
  function wordsFrom(bytes, count) {
    if (!WORDS.length) return [];
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const out = [];
    for (let i = 0; i < count; i++) out.push(WORDS[Number(dv.getBigUint64(i * 8) % BigInt(WORDS.length))]);
    return out;
  }
  async function fingerprint(card) {
    const h = await sha256(concat(unb64u(card.ed), unb64u(card.x)));
    return { hex: hex(h.slice(0, 8)).toUpperCase().match(/.{4}/g).join(" "), words: wordsFrom(h.slice(8), 3) };
  }
  const xHint = async (x) => hex((await sha256(unb64u(x))).slice(0, 4));

  // ---------- carte publique ----------
  const cardInput = (c) => te.encode("famille-cles/v1/pub\n" + JSON.stringify([c.n, c.ts, c.ed, c.x, c.at]));
  /** Carte publique signee ; `at` = instant de presentation (preuve « en direct »). */
  async function makeCard(identity, keys, at) {
    const c = { v: FORMAT, t: "pub", n: identity.n, ts: identity.ts, ed: identity.ed, x: identity.x, at: at == null ? now() : at };
    c.sig = b64u(await subtle.sign({ name: "Ed25519" }, keys.edPriv, cardInput(c)));
    c.wg = WORDS_GEN; // hors signature : simple indication, les versions anterieures l'ignorent
    return c;
  }
  async function verifyCard(c) {
    try {
      if (c.t !== "pub" || typeof c.n !== "string" || !c.n || c.n.length > 64) return { ok: false };
      if (unb64u(c.ed).length !== 32 || unb64u(c.x).length !== 32) return { ok: false };
      const ok = await subtle.verify({ name: "Ed25519" }, await importEdPub(c.ed), unb64u(c.sig), cardInput(c));
      const age = now() - c.at;
      return { ok, age, live: ok && Math.abs(age) <= LIVE_WINDOW };
    } catch (e) { return { ok: false }; }
  }
  // ---------- lot de cles : ma carte + des cles que je transmets ----------
  const lotInput = (ed, at, list) => te.encode("famille-cles/v1/lot\n" + JSON.stringify([ed, at, list.map((c) => [c.n, c.ts, c.ed, c.x])]));
  /** Ma carte signee, plus d'autres cles publiques dont JE me porte garant par ma signature. */
  async function makeBundle(identity, keys, contacts, at) {
    const from = await makeCard(identity, keys, at);
    // wg (generation des mots connue de ce membre) est hors signature, comme sur la carte
    const list = contacts.map((c) => (c.wg ? { n: c.n, ts: c.ts, ed: c.ed, x: c.x, wg: c.wg } : { n: c.n, ts: c.ts, ed: c.ed, x: c.x }));
    const sig = await subtle.sign({ name: "Ed25519" }, keys.edPriv, lotInput(from.ed, from.at, list));
    return { v: FORMAT, t: "pubs", from, list, sig: b64u(sig) };
  }
  /** -> {ok, live, age}. La signature prouve QUI transmet la liste, pas que chaque cle est a qui elle dit. */
  async function verifyBundle(b) {
    try {
      const c = await verifyCard(b.from);
      if (!c.ok || !Array.isArray(b.list)) return { ok: false };
      for (const x of b.list) if (typeof x.n !== "string" || !x.n || x.n.length > 64 || unb64u(x.ed).length !== 32 || unb64u(x.x).length !== 32) return { ok: false };
      const ok = await subtle.verify({ name: "Ed25519" }, await importEdPub(b.from.ed), unb64u(b.sig), lotInput(b.from.ed, b.from.at, b.list));
      return { ok, live: ok && c.live, age: c.age };
    } catch (e) { return { ok: false }; }
  }

  /** Une cle privee ne s'exporte que chiffree par mot de passe. */
  function privExport(identity) {
    if (!identity.sk || !identity.sk.enc) throw new Error("motdepasse");
    return { v: FORMAT, t: "priv", n: identity.n, ts: identity.ts, ed: identity.ed, x: identity.x, sk: identity.sk };
  }

  // ---------- messages ----------
  const msgInput = (p) => te.encode("famille-cles/v1/msg\n" +
    JSON.stringify([p.k || "txt", p.b, p.ts == null ? null : p.ts, p.bc || null, p.from, p.to || null]));
  const MSG_INFO = te.encode("famille-cles/v1/msg");

  const WRAP_INFO = te.encode("famille-cles/v1/msg-cle");
  /** Cle d'enveloppe d'UN destinataire : ECDH(ephemere, destinataire) -> HKDF -> AES-256-GCM. */
  async function kekFromShared(shared, epkRaw, recipRaw) {
    const k = await subtle.importKey("raw", shared, "HKDF", false, ["deriveKey"]);
    return subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: concat(epkRaw, recipRaw), info: WRAP_INFO }, k,
      { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  const importCek = (raw) => subtle.importKey("raw", raw, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);

  /**
   * o.body (texte), o.kind ('txt' | 'fam'), o.ts (secondes ou null), o.bc (balise ou null),
   * o.sign -> exige o.identity + o.keys ; o.encrypt -> exige o.recipients [{x}, ...].
   * Chiffrement : UNE cle AES aleatoire chiffre le message ; elle est ensuite enveloppee
   * une fois par destinataire (dont l'auteur, s'il figure dans la liste).
   */
  async function buildMessage(o) {
    const p = { b: String(o.body) };
    if (o.kind && o.kind !== "txt") p.k = o.kind;
    if (o.ts != null) p.ts = o.ts;
    if (o.bc) p.bc = o.bc;
    const xs = o.encrypt ? Array.from(new Set((o.recipients || []).map((r) => r.x))).sort() : [];
    if (o.encrypt && !xs.length) throw new Error("destinataire");
    if (o.sign) {
      p.from = o.identity.ed;
      if (o.encrypt) p.to = xs;
      p.sig = b64u(await subtle.sign({ name: "Ed25519" }, o.keys.edPriv, msgInput(p)));
    }
    if (!o.encrypt) return { v: FORMAT, t: "msg", m: "s", p };
    const cek = rand(32), iv = rand(12);
    const ct = await subtle.encrypt({ name: "AES-GCM", iv, additionalData: MSG_INFO }, await importCek(cek), te.encode(JSON.stringify(p)));
    const eph = await subtle.generateKey({ name: "X25519" }, true, ["deriveBits"]);
    const epkRaw = new Uint8Array(await subtle.exportKey("raw", eph.publicKey));
    const r = [];
    for (const x of xs) {
      const shared = await subtle.deriveBits({ name: "X25519", public: await importXPub(x) }, eph.privateKey, 256);
      const kek = await kekFromShared(shared, epkRaw, unb64u(x));
      const wiv = rand(12);
      const w = await subtle.encrypt({ name: "AES-GCM", iv: wiv, additionalData: WRAP_INFO }, kek, cek);
      r.push({ h: await xHint(x), w: b64u(concat(wiv, new Uint8Array(w))) });
    }
    return { v: FORMAT, t: "msg", m: "e", epk: b64u(epkRaw), iv: b64u(iv), ct: b64u(ct), r };
  }

  /** Abreges des destinataires d'une enveloppe chiffree. */
  const envelopeHints = (env) => (Array.isArray(env.r) ? env.r.map((e) => e.h) : []);

  /** Dechiffre une enveloppe 'e' avec la cle X25519 d'un des destinataires. Leve « dechiffrement ». */
  async function decryptEnvelope(env, identity, keys) {
    try {
      const hint = await xHint(identity.x);
      const shared = await subtle.deriveBits({ name: "X25519", public: await importXPub(env.epk) }, keys.xPriv, 256);
      const kek = await kekFromShared(shared, unb64u(env.epk), unb64u(identity.x));
      for (const e of env.r.filter((x) => x.h === hint)) {
        let cek;
        const w = unb64u(e.w);
        try { cek = await subtle.decrypt({ name: "AES-GCM", iv: w.slice(0, 12), additionalData: WRAP_INFO }, kek, w.slice(12)); }
        catch (err) { continue; } // meme abrege, autre destinataire
        const pt = await subtle.decrypt({ name: "AES-GCM", iv: unb64u(env.iv), additionalData: MSG_INFO }, await importCek(cek), unb64u(env.ct));
        return JSON.parse(td.decode(pt));
      }
    } catch (e) { /* tombe sur l'erreur commune */ }
    throw new Error("dechiffrement");
  }

  /** -> {signed, valid, from, misaddressed}. `myX` : cle X du lecteur pour un message chiffre. */
  async function verifyPayload(p, myX) {
    if (!p.sig || !p.from) return { signed: false, valid: false, from: null, misaddressed: false };
    let valid = false;
    try { valid = await subtle.verify({ name: "Ed25519" }, await importEdPub(p.from), unb64u(p.sig), msgInput(p)); }
    catch (e) { valid = false; }
    const to = Array.isArray(p.to) ? p.to : p.to ? [p.to] : null;
    return { signed: true, valid, from: p.from, misaddressed: !!(myX && to && !to.includes(myX)) };
  }

  // ---------- mots tournants ----------
  const slotOf = (sec) => Math.floor((sec == null ? now() : sec) / SLOT_SECONDS);
  async function hkdfBits(ikm, salt, info) {
    const k = await subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
    return new Uint8Array(await subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info: te.encode(info) }, k, 256));
  }
  /** Mot du creneau : HMAC-SHA256(secret, etiquette + creneau) reduit sur la liste. */
  async function slotWords(secretBytes, label, slot, count) {
    const k = await subtle.importKey("raw", secretBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const mac = new Uint8Array(await subtle.sign("HMAC", k, te.encode("famille-cles/v1/mot\n" + label + "\n" + slot)));
    return wordsFrom(mac, count).join(" ");
  }
  const slotWord = (secretBytes, label, slot) => slotWords(secretBytes, label, slot, 1);
  /** Mot de contrainte : meme secret, autre etiquette. Dit a la place du mot normal, il signifie « on me force ». */
  async function duressWords(secretBytes, label, slot, count, normal) {
    const taken = normal.split(" ");
    for (let i = 0; ; i++) { // jamais un des deux mots normaux
      const w = await slotWords(secretBytes, "contrainte" + (i || "") + "\n" + label, slot, count);
      if (!taken.includes(w)) return w;
    }
  }
  /** Secret de paire : ECDH(ma cle privee X, leur cle publique X). Identique des deux cotes. */
  async function pairSecret(keys, myX, theirX) {
    const shared = await subtle.deriveBits({ name: "X25519", public: await importXPub(theirX) }, keys.xPriv, 256);
    const [a, b] = [myX, theirX].sort();
    return hkdfBits(shared, concat(unb64u(a), unb64u(b)), "famille-cles/v1/mot-paire");
  }
  /**
   * Chaque mot tournant est une PAIRE « appel reponse » : celui qui demande dit le premier,
   * l'autre repond le second. Entendre l'appel n'apprend rien de la reponse.
   */
  const pairWord = (secret, slot) => slotWords(secret, "paire", slot, 2);
  const pairDuress = async (secret, slot) => duressWords(secret, "paire", slot, 1, await pairWord(secret, slot));
  /** Mots de BASE de la famille : memes regles, mais sans creneau. Ils ne changent jamais, pour etre sus par coeur. */
  const familyBase = (f) => slotWords(unb64u(f), "famille-base", "fixe", 2);
  const familyBaseDuress = async (f) => duressWords(unb64u(f), "famille-base", "fixe", 1, await familyBase(f));
  const familyDuress = async (f, slot) => duressWords(unb64u(f), "famille", slot, 1, await familyWord(f, slot));
  const personDuress = async (f, ed, slot) => duressWords(unb64u(f), "personne\n" + ed, slot, 1, await personWord(f, ed, slot));

  // ---------- defi en personne ----------
  const chalInput = (c, ed, at) => te.encode("famille-cles/v1/defi\n" + JSON.stringify([c, ed, at]));
  const CHAL_WINDOW = 180;
  const newChallenge = () => ({ v: FORMAT, t: "chal", c: b64u(rand(16)), at: now() });
  /** Reponse a un defi : signature du nombre aleatoire de l'autre. */
  async function answerChallenge(chal, identity, keys) {
    const at = now();
    const sig = await subtle.sign({ name: "Ed25519" }, keys.edPriv, chalInput(chal.c, identity.ed, at));
    return { v: FORMAT, t: "resp", c: chal.c, ed: identity.ed, at, sig: b64u(sig) };
  }
  /** -> {ok, ed, fresh}. `chal` = le defi que J'AI emis ; une reponse a un autre defi est refusee. */
  async function verifyResponse(resp, chal) {
    try {
      if (!chal || resp.c !== chal.c) return { ok: false };
      const ok = await subtle.verify({ name: "Ed25519" }, await importEdPub(resp.ed), unb64u(resp.sig), chalInput(resp.c, resp.ed, resp.at));
      return { ok, ed: resp.ed, fresh: now() - chal.at <= CHAL_WINDOW };
    } catch (e) { return { ok: false }; }
  }

  // ---------- remplacement de cle ----------
  const rotInput = (old, c, at) => te.encode("famille-cles/v1/rot\n" + JSON.stringify([old, c.ed, c.x, at]));
  /** L'ANCIENNE cle signe la carte de la nouvelle : les membres suivent sans tout rescanner. */
  async function makeRotation(oldId, oldKeys, newId, newKeys) {
    const card = await makeCard(newId, newKeys), at = now();
    const sig = await subtle.sign({ name: "Ed25519" }, oldKeys.edPriv, rotInput(oldId.ed, card, at));
    return { v: FORMAT, t: "rot", old: oldId.ed, card, at, sig: b64u(sig) };
  }
  async function verifyRotation(r) {
    try {
      if (!r.card || r.card.ed === r.old || !(await verifyCard(r.card)).ok) return { ok: false };
      return { ok: await subtle.verify({ name: "Ed25519" }, await importEdPub(r.old), unb64u(r.sig), rotInput(r.old, r.card, r.at)) };
    } catch (e) { return { ok: false }; }
  }
  // ---------- revocation : la cle se declare elle-meme compromise ----------
  const revInput = (ed, at) => te.encode("famille-cles/v1/rev\n" + JSON.stringify([ed, at]));
  async function makeRevocation(identity, keys, at) {
    at = at == null ? now() : at;
    const sig = await subtle.sign({ name: "Ed25519" }, keys.edPriv, revInput(identity.ed, at));
    return { v: FORMAT, t: "rev", ed: identity.ed, at, sig: b64u(sig) };
  }
  async function verifyRevocation(r) {
    try { return { ok: Number.isFinite(r.at) && await subtle.verify({ name: "Ed25519" }, await importEdPub(r.ed), unb64u(r.sig), revInput(r.ed, r.at)) }; }
    catch (e) { return { ok: false }; }
  }
  const familyWord = (famSecretB64, slot) => slotWords(unb64u(famSecretB64), "famille", slot, 2);
  /** Mot d'UNE personne : secret de famille + sa cle publique. Tout membre peut le verifier. */
  const personWord = (famSecretB64, personEd, slot) => slotWords(unb64u(famSecretB64), "personne\n" + personEd, slot, 2);
  const newFamily = (name) => ({ id: b64u(rand(9)), n: String(name).trim(), ts: now(), secret: b64u(rand(32)) });

  // ---------- balise drand ----------
  async function drandGet(path) {
    let last;
    for (const u of DRAND.urls) {
      try {
        const r = await fetch(u + "/" + DRAND.hash + "/public/" + path, { cache: "no-store" });
        if (r.ok) return await r.json();
        last = new Error("http " + r.status);
      } catch (e) { last = e; }
    }
    throw last || new Error("balise");
  }
  const beaconTime = (round) => DRAND.genesis + (round - 1) * DRAND.period;
  /** Verifie ICI la signature BLS du groupe drand sur la ronde. Aucun appel reseau. */
  async function beaconVerify(round, sigBytes) {
    if (!Number.isSafeInteger(round) || round < 1 || sigBytes.length !== 48) return false;
    if (typeof FCBLS === "undefined") throw new Error("bls");
    const be = new Uint8Array(8);
    new DataView(be.buffer).setBigUint64(0, BigInt(round));
    return FCBLS.verifyShort(sigBytes, await sha256(be), unhex(DRAND.pk));
  }
  /** Derniere ronde, verifiee avant d'etre jointe. `s` = signature de la ronde (48 octets). */
  async function beaconLatest() {
    const j = await drandGet("latest");
    const sig = unhex(j.signature);
    if (!(await beaconVerify(j.round, sig))) throw new Error("balise");
    return { c: "quicknet", r: j.round, s: b64u(sig) };
  }
  /**
   * Prouve « pas avant » l'instant de la ronde. -> {ok, time, local}.
   * Avec `s` : verification locale de la signature. Avec `h` seul (page 1.0.0) : comparaison
   * avec ce que l'API drand rend pour la ronde, donc reseau requis.
   */
  async function beaconCheck(bc) {
    const time = beaconTime(bc.r);
    if (bc.s) {
      let ok = false;
      try { ok = await beaconVerify(bc.r, unb64u(bc.s)); } catch (e) { if (e.message === "bls") throw e; }
      return { ok, time, local: true };
    }
    const j = await drandGet(String(bc.r));
    return { ok: j.randomness === bc.h, time, local: false };
  }

  return {
    PREFIX, FORMAT, SLOT_SECONDS, WORDS_GEN, LIVE_WINDOW, DRAND,
    setWords: (w) => { WORDS = w; }, wordCount: () => WORDS.length,
    b64u, unb64u, now, encode, decode, supported,
    generateIdentity, lockSk, unlockSk, openKeys, fingerprint, xHint,
    makeCard, verifyCard, privExport, makeBundle, verifyBundle,
    buildMessage, decryptEnvelope, envelopeHints, verifyPayload, beaconVerify,
    slotOf, pairSecret, pairWord, familyWord, personWord, newFamily,
    pairDuress, familyDuress, personDuress, familyBase, familyBaseDuress,
    newChallenge, answerChallenge, verifyResponse, makeRotation, verifyRotation, makeRevocation, verifyRevocation,
    beaconLatest, beaconCheck, beaconTime,
  };
})();
if (typeof module !== "undefined") module.exports = FC;
