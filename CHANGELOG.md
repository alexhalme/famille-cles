# Journal des versions

## 0.1.0 — 2026-12-20

Remise à zéro des numéros : rien n'avait été distribué. Format d'échange `FC1`, schéma de
stockage 1, génération des mots 1. Les essais numérotés 1.0.0 à 1.8.0 restent dans l'historique git.

- Identités Ed25519 + X25519, clé privée toujours protégée par mot de passe.
- Clés publiques, lots de clés, messages signés ou chiffrés (plusieurs destinataires), fichiers,
  défis, rotation et révocation, échangés en QR, en texte ou en fichier.
- Secret de famille et carnet des membres scellés avec ses propres clés publiques.
- Mots du moment (famille, personne, paire), mots de base, mot de contrainte ; mots d'une autre
  date et recherche inverse ; liste de 7 277 mots faciles à dicter.
- « Vérifier la mise à jour » : compare cette page à celle en ligne et prévient si la nouvelle
  version change les mots.
- Génération des mots : affichée dans l'onglet Mots et jointe à chaque clé partagée ; un membre
  à une autre génération est signalé à la réception de sa clé, dans la liste des membres et dans
  l'onglet Mots.
- Avis au premier lancement après un changement cassant (`BREAKING` dans `src/ui.js`).
- Horodatage vérifié par la balise drand, signature contrôlée dans la page.
- Sauvegarde scellée, fiche papier d'urgence sans mot de passe, impressions de QR.
- Verrouillage automatique, effacement complet, page installable et utilisable hors ligne.
