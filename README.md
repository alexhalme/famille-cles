# famille-cles

Une page HTML autonome (`index.html`) pour qu'une famille puisse se reconnaître :
clés Ed25519 / X25519, messages signés et chiffrés, mots tournants aux 5 minutes.
Aucun serveur, aucun compte ; tout reste dans le `localStorage` du navigateur et
s'exporte en JSON.

## Usage

1. **Identité** : créer une paire de clés (nom, mot de passe obligatoire).
2. **Présenter mon QR** : la carte publique est re-signée toutes les 30 secondes.
   Scannée en personne, elle arrive « en direct » ; copiée en texte, « différée ».
3. **Famille** : les membres scannés s'y rangent. Un membre génère le secret de
   famille une fois, puis le transmet à chacun, chiffré pour lui seul (texte, QR ou papier).
4. **Messages** : signer, chiffrer ou les deux, pour un ou plusieurs membres ; horodatage et balise drand au choix.
5. **Mots** : pour la famille, chaque personne et chaque paire, deux mots : celui qui
   demande dit le premier, l'autre répond le second. Plus un mot de contrainte (« on me force »).
6. **Défi en personne** : un QR aléatoire à faire scanner, une réponse signée à scanner en retour.
7. **Remplacement de clé** : l'ancienne clé signe la nouvelle ; les membres n'ont rien à rescanner.

Chaque famille a aussi des **mots de base**, tirés du secret seul : ils ne changent jamais,
pour être sus par cœur sans l'appareil. En contrepartie, un mot fixe entendu une fois par
un tiers ne prouve plus rien ; seul un nouveau secret de famille les renouvelle.

Les clés ouvertes se referment après 5 minutes sans activité, ou par le bouton « Verrouiller ».

Tout ce qui s'échange est une chaîne `FC1:<base64url>`, lisible en QR, en image
de QR ou collée.

## Ce que chaque mot prouve

| Mot | Dérivé de | Qui peut le calculer |
|---|---|---|
| Famille | secret de famille + créneau | tous ceux qui ont le secret |
| Personne | secret de famille + clé publique de la personne + créneau | tous ceux qui ont le secret |
| Paire | ECDH X25519 des deux clés + créneau | ces deux personnes seulement |

Le mot d'une personne n'authentifie donc pas cette personne face à un autre
membre de la famille (tout membre sait le calculer) : pour cela, c'est le mot de
paire.

Chaque ligne donne deux mots, « on dit » et « on répond » : la vérification va dans les
deux sens, et entendre le premier n'apprend rien du second. Un mot fait environ 12,8 bits,
soit une chance sur 7 277 de deviner la réponse dans un créneau de 5 minutes : bon pour
une vérification de vive voix, pas comme secret durable.

## Ce qui est chiffré, et avec quoi

| Donnée | Au repos et à l'export |
|---|---|
| Clé privée | mot de passe obligatoire (PBKDF2 + AES-GCM), jamais en clair |
| Secret de famille | chiffré avec mes propres clés publiques ; transmis chiffré pour UN membre |
| Sauvegarde JSON | identités par mot de passe ; membres et secrets scellés avec mes clés publiques |
| Clé publique | en clair, c'est son rôle |

Trois feuilles s'impriment : clé publique, clé privée chiffrée, secret de famille pour un membre.

## Limites connues

- La balise drand prouve « pas avant » la ronde ; elle ne prouve pas « pas après ».
- Tout repose sur le mot de passe : oublié, la clé privée, les secrets de famille et la
  sauvegarde sont perdus.
- La liste des membres reste en clair dans le `localStorage` (elle est scellée dans la sauvegarde).
- Le courriel n'est pas envoyé par la page : elle ouvre le logiciel de courriel de
  l'appareil. L'API Resend refuse les appels venant d'un navigateur (pas d'en-têtes CORS).
- La liste de mots a été filtrée à la main : un mot déplaisant peut avoir échappé au tri.
- Il faut un navigateur qui fait Ed25519 et X25519 en WebCrypto (2025 ou plus récent).
- En `file://`, la caméra et le stockage dépendent du navigateur ; sur iPhone,
  préférer l'adresse HTTPS.

## Construire

    uv run --project C:/Users/alex/git/famille-cles C:/Users/alex/git/famille-cles/build.py

Assemble `src/` et `vendor/` dans `index.html` et affiche son SHA-256, à comparer
entre membres pour s'assurer d'avoir le même fichier.

    node C:/Users/alex/git/famille-cles/tests/core.test.js --reseau

## Versions

Quatre numéros distincts :

- `VERSION` : version de la page, affichée en pied de page et écrite dans les sauvegardes ;
- `FORMAT` (`FC1`, champ `v`) : format des chaînes échangées ; une page refuse un format plus récent ;
- `SCHEMA` : forme du `localStorage`, migrée par `migrate()` dans `src/ui.js` ;
- `WORDS_GEN` (`src/core.js`, champ `wg` des clés partagées) : génération des mots. Elle augmente
  quand la liste ou le calcul des mots change ; chaque hausse s'accompagne d'une ligne dans
  `BREAKING` (`src/ui.js`), affichée une fois au lancement. Deux membres à des générations
  différentes sont signalés l'un à l'autre.

Voir `CHANGELOG.md`.

## Tiers

Voir `vendor/README.md` (qrcode-generator, jsQR, noble-curves, liste de mots).
