# vendor

| Fichier | Origine | Licence |
|---|---|---|
| `qrcode.js` | qrcode-generator (Kazuhiko Arase), repris du générateur diceware | MIT |
| `jsqr.js` | jsQR (Cosmo Wolfe), minifié, repris du générateur diceware | Apache-2.0 |
| `fr_long.json` | liste française de 7776 mots, reprise du générateur diceware | — |
| `fr_exclus.json` | 54 mots grossiers, retirés à la main | — |
| `fr_confus.json` | 445 mots qui se confondent à l'oreille avec un autre de la liste (homophones, accents) ; calculés par `dictable.js` | — |
| `dictable.js` | `node C:/Users/alex/git/famille-cles/vendor/dictable.js` réécrit `fr_confus.json` et `fr_mots.json` ; `--voir` montre les groupes sans rien écrire | — |
| `fr_mots.json` | la liste embarquée : `fr_long.json` moins `fr_exclus.json` et `fr_confus.json` (7277 mots) ; `build.py` vérifie l'égalité | — |
| `bls.js` | `@noble/curves` 2.5.1 et `@noble/hashes` 2.5.1 (Paul Miller), module bls12-381 seul | MIT |

## Reconstruire `bls.js`

`bls-entry.js` est la source : elle n'expose qu'une fonction, `FCBLS.verifyShort`.
Dans un dossier vide, hors du dépôt :

    npm install --ignore-scripts @noble/curves@2.5.1 esbuild@0.28.2
    npx esbuild C:/Users/alex/git/famille-cles/vendor/bls-entry.js --bundle --minify --format=iife --target=es2020 --legal-comments=inline --outfile=C:/Users/alex/git/famille-cles/vendor/bls.js

(`bls-entry.js` doit se trouver à côté du `node_modules` pour que l'import se résolve :
le copier dans le dossier de construction.)

SHA-256 du paquet de la version 1.1.0 :
`f3bc8cbbc5b928cd077e64bf11378c5980735dc80ffa7bf734792cedf24bd127`.

L'essai `tests/core.test.js` vérifie ce paquet contre une vraie ronde drand (34999116).
