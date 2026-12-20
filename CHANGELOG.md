# Journal des versions

## 1.7.0 — 2026-12-20

- Partage groupé : en présentant sa clé, on peut y joindre les clés d'autres membres (toutes,
  aucune, certaines). La liste est signée par celui qui la transmet.
- À la réception, chaque clé s'accepte ou se refuse une à une ; une clé reçue ainsi est notée
  « via » celui qui l'a transmise, tant qu'elle n'a pas été vue en personne.

## 1.6.0 — 2026-12-20

- Import : une zone pointillée remplace les trois boutons. On y colle (Ctrl+V) ou dépose une
  image de QR ou un texte ; un clic ouvre une fenêtre avec la caméra, un champ où coller et
  un bouton de sélection de fichier. Le collage marche partout dans la page, hors champ de saisie.
- Mots : sur une même ligne, les deux mots normaux à gauche en vert, le mot de contrainte à
  droite en rouge, en police à chasse fixe.
- Sauvegarde : bouton « Télécharger cette page (HTML) », avec le SHA-256 du fichier.
- Mots d'une autre date : section repliée en bas de l'onglet, pour retrouver les mots de
  n'importe quel créneau et valider après coup un mot entendu.

## 1.5.0 — 2026-12-20

- Habillage repris d'access-kit-recovery : fond crème, texte mono, titres serif italique, accent olive.
  Aucun changement de format ni de calcul.

## 1.4.0 — 2026-12-20

Format d'échange `FC1`, schéma de stockage 2. Les mots tournants de la 1.3.0 restent valides.

- Mots de base de la famille : une paire « on dit / on répond » et un mot de contrainte,
  tirés du secret de famille seul. Ils ne changent jamais, pour être sus par cœur.

## 1.3.0 — 2026-12-20

Format d'échange `FC1`, schéma de stockage 2. Les mots de la 1.2.0 ne correspondent plus.

- Chaque mot tournant devient une paire « on dit / on répond » : celui qui demande dit le
  premier mot, l'autre répond le second, et chacun vérifie l'autre. Vaut pour la famille,
  chaque personne et chaque paire.
- Un seul mot de contrainte par ligne, jamais égal à l'un des deux mots normaux.

## 1.2.0 — 2026-12-20

Format d'échange `FC1`, schéma de stockage 2. Toujours rien de distribué : la liste de
mots et le mot de paire changent, donc les mots de la 1.1.0 ne correspondent plus.

- QR dessiné en SVG et non plus dans un canvas (un QR pouvait s'afficher vide).
- Verrouillage : bouton, et automatique après 5 minutes sans activité.
- Défi en personne : un QR aléatoire, une réponse signée, sans mot à dire.
- Mot de contrainte pour la famille, chaque personne et chaque paire.
- Mot de paire en deux mots.
- Remplacement de clé : l'ancienne clé signe la nouvelle, les membres suivent sans nouveau scan.
- Liste de mots sans les mots grossiers (`vendor/fr_exclus.json`, 54 mots retirés, 7722 restants).
- Courriel par membre ; « Ouvrir dans mon courriel » remplit les adresses des destinataires cochés.

## 1.1.0 — 2026-12-20

Format d'échange `FC1`, schéma de stockage 2. La 1.0.0 n'a jamais été distribuée : les
messages chiffrés et les balises ont changé de forme sans changer de numéro de format.

- Mot de passe obligatoire (8 caractères au moins) : la clé privée n'est jamais conservée
  ni exportée en clair.
- Secret de famille conservé chiffré avec ses propres clés publiques ; il ne sort que
  chiffré pour un membre donné. Le QR en clair est retiré.
- Messages chiffrés pour plusieurs destinataires : une clé AES par message, enveloppée
  pour chacun, avec copie pour l'auteur.
- Balise drand : la signature BLS de la ronde est jointe et vérifiée dans la page, hors ligne.
- Sauvegarde JSON sans rien de sensible en clair : identités chiffrées par mot de passe,
  le reste scellé avec ses propres clés publiques.
- Feuilles imprimables : clé publique, clé privée chiffrée, secret de famille pour un membre.
- Bouton « Copier le JSON » à côté de chaque chaîne.

## 1.0.0 — 2026-12-20

Format d'échange `FC1`, schéma de stockage 1.

- Identités : paires Ed25519 (signature) et X25519 (chiffrement), mot de passe facultatif.
- Carte publique signée, re-signée toutes les 30 secondes pour la présentation en direct.
- Import par caméra, image de QR ou texte : clé publique, clé privée, message, secret de famille, sauvegarde.
- Messages signés, chiffrés ou les deux ; horodatage et balise drand facultatifs.
- Mots tournants aux 5 minutes (UTC) : famille, personne, paire.
- Sauvegarde et restauration en JSON.
- Interface en français et en anglais.
