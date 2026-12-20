// Mots qui se confondent a l'oreille : on n'en garde qu'un par groupe.
//
//   node C:/Users/alex/git/famille-cles/vendor/dictable.js          -> ecrit fr_confus.json et fr_mots.json
//   node C:/Users/alex/git/famille-cles/vendor/dictable.js --voir   -> montre les groupes, n'ecrit rien
//
// La cle phonetique est volontairement grossiere : elle confond plus qu'il ne faut (un mot retire
// a tort ne coute rien), jamais moins. Deux mots de meme cle : on garde celui sans accent, sinon le
// plus court, sinon le premier de la liste.
const fs = require("fs"), path = require("path");
const here = (f) => path.join(__dirname, f);
const long = JSON.parse(fs.readFileSync(here("fr_long.json"), "utf8"));
const exclus = new Set(JSON.parse(fs.readFileSync(here("fr_exclus.json"), "utf8")));

const plain = (w) => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae");
function key(word) {
  let w = word.toLowerCase().replace(/ç/g, "s");
  // finales en « é » : elles s'entendent, on les garde distinctes des finales muettes
  w = w.replace(/(ées|és|ée|é|er|ez)$/, "E");
  w = plain(w);
  w = w.replace(/[sx]$/, "");                    // pluriels
  w = w.replace(/([aeiouy])e$/, "$1");           // amie = ami
  w = w.replace(/([^aeiouyE])[tdpg]$/, "$1").replace(/([aeiouy])[tdp]$/, "$1"); // consonnes finales muettes
  w = w.replace(/eau|au/g, "o").replace(/ph/g, "f").replace(/ch/g, "S").replace(/qu/g, "k").replace(/gu(?=[eiy])/g, "g");
  w = w.replace(/c(?=[eiy])/g, "s").replace(/c/g, "k").replace(/g(?=[eiy])/g, "j");
  w = w.replace(/ai|ei/g, "e").replace(/y/g, "i").replace(/h/g, "");
  w = w.replace(/[ae][nm](?![aeiounm])/g, "A").replace(/(?:ai|ei|i|y)[nm](?![aeiounm])/g, "I").replace(/o[nm](?![aeiounm])/g, "O");
  w = w.replace(/(.)\1+/g, "$1");                // lettres doublees
  return w;
}

const groups = new Map();
for (const w of long) { if (exclus.has(w)) continue; const k = key(w); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(w); }
const score = (w) => (w === plain(w) ? 0 : 1000) + w.length;
const confus = [];
for (const g of groups.values()) {
  if (g.length < 2) continue;
  const keep = g.slice().sort((a, b) => score(a) - score(b))[0];
  for (const w of g) if (w !== keep) confus.push(w);
  if (process.argv.includes("--voir")) console.log(keep + "  <-  " + g.filter((w) => w !== keep).join(", "));
}
confus.sort((a, b) => a.localeCompare(b, "fr"));
const drop = new Set(confus), mots = long.filter((w) => !exclus.has(w) && !drop.has(w));
console.log(long.length + " mots, " + exclus.size + " exclus a la main, " + confus.length + " confondables -> " + mots.length + " gardes");
if (!process.argv.includes("--voir")) {
  fs.writeFileSync(here("fr_confus.json"), JSON.stringify(confus) + "\n");
  fs.writeFileSync(here("fr_mots.json"), JSON.stringify(mots) + "\n");
}
