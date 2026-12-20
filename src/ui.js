/* famille-cles — interface. Aucun alert/confirm/prompt : tout passe par des modales. */
"use strict";

// ---------- textes ----------
const T = {
  fr: {
    eyebrow: "Signer · chiffrer · se reconnaître", title: "Clés de famille", who: "Identité active", none: "aucune",
    tabId: "Identité", tabFam: "Famille", tabMsg: "Messages", tabMots: "Mots", tabBak: "Sauvegarde",
    importLbl: "Importer", importZone: "coller (Ctrl+V), déposer ou cliquer : QR, image, texte", importTitle: "Importer une clé, un message, un secret", importCam: "Caméra : présentez un QR", importPaste: "Ou coller ici un texte ou une image (Ctrl+V)", pickFile: "Choisir un fichier",
    pasteTitle: "Coller une clé, un message ou un secret", pastePh: "FC1:… ou JSON", ok: "OK", cancel: "Annuler", close: "Fermer",
    accept: "Accepter", refuse: "Refuser", copy: "Copier", copyJson: "Copier le JSON", copied: "Copié.", add: "Ajouter", update: "Mettre à jour", remove: "Retirer", del: "Supprimer", save: "Enregistrer",
    noSupport: "Ce navigateur ne sait pas faire Ed25519 / X25519 (WebCrypto). Il faut un navigateur de 2025 ou plus récent.",
    noStore: "Le stockage local est refusé : rien ne sera conservé à la fermeture. Exportez en JSON avant de quitter.",
    badFormat: "Texte non reconnu : ni clé, ni message, ni sauvegarde.", badVersion: "Format d'une version plus récente : mettez cette page à jour.",
    tooLong: "Trop long pour un QR : transmettre le texte.",
    myIds: "Mes identités", active: "active", use: "Utiliser", newId: "Créer une identité", name: "Nom", namePh: "Prénom ou surnom",
    pw: "Mot de passe (8 caractères au moins)", pw2: "Répéter le mot de passe", pwHint: "Obligatoire : la clé privée n'est jamais conservée ni exportée en clair. Un mot de passe oublié ne se récupère pas.", needPw: "Mot de passe obligatoire, 8 caractères au moins.", pwForce: "« {n} » : choisissez un mot de passe",
    create: "Créer la paire de clés", needName: "Il faut un nom.", pwMismatch: "Les deux mots de passe diffèrent.", created: "Identité créée.",
    fp: "Empreinte", fpWords: "En mots", createdOn: "Créée le", protection: "Clé privée", protYes: "protégée par mot de passe", protNo: "en clair, sans mot de passe",
    showQr: "Présenter mon QR", exportPriv: "Exporter la clé privée", changePw: "Mot de passe…",
    liveTitle: "Ma clé publique — en direct", liveHint: "Le QR est re-signé toutes les 30 secondes. Scanné en personne, il prouve que la clé privée est entre mes mains maintenant. Le texte copié, lui, sera reçu comme « différé ».",
    liveNext: "Nouveau QR dans", privTitle: "Clé privée", privWarnPlain: "Ce QR contient la clé privée EN CLAIR. Quiconque le photographie devient vous.",
    privWarnEnc: "Clé privée chiffrée par votre mot de passe. Sa solidité est celle du mot de passe.",
    pwTitle: "Nouveau mot de passe de la clé privée", pwDone: "Protection mise à jour.",
    unlock: "Déverrouiller", unlockTitle: "Mot de passe de « {n} »", badPw: "Mot de passe incorrect.", incoherent: "La clé privée ne correspond pas à la clé publique.",
    delIdTitle: "Supprimer l'identité « {n} » ?", delIdBody: "La clé privée disparaît de ce navigateur. Sans export, les messages chiffrés pour elle deviennent illisibles.",
    contacts: "Membres", noContacts: "Personne encore. Scannez le QR d'un membre de la famille.", added: "Ajouté le", seen: "Vérification",
    seenLive: "en direct", seenLater: "différée", via: "via {n}", fwdLbl: "Joindre aussi les clés de", all: "Toutes", noneBtn: "Aucune", lotTitle: "Clés transmises par {n}", lotHint: "{n} signe cette liste, mais seule sa propre clé peut être vérifiée en personne. Cochez les clés que vous acceptez ; les autres sont refusées.", lotSender: "expéditeur", lotKnown: "déjà connue", lotNew: "nouvelle", lotClash: "même nom, AUTRE clé", lotAdd: "Accepter la sélection", lotRefuse: "Tout refuser", lotBad: "Lot de clés invalide : la signature ne correspond pas.", lotDone: "{c} clé(s) acceptée(s).", ownCard: "C'est votre propre carte.", badCard: "Carte invalide : la signature ne correspond pas.",
    cardTitle: "Clé publique reçue", cardLive: "Présentée en direct, il y a {s} s.", cardStale: "Carte différée, signée le {d}. Confirmez l'empreinte de vive voix avant de vous y fier.",
    cardKnown: "Ce membre est déjà connu, avec la même clé.", cardClash: "Un membre nommé « {n} » existe déjà avec une AUTRE clé.", contactSaved: "Membre enregistré.",
    delContactTitle: "Retirer « {n} » ?", delContactBody: "Sa clé publique est oubliée ; ses signatures ne seront plus reconnues.",
    privInTitle: "Clé privée reçue", privIn: "Importer cette identité dans ce navigateur ?", privExists: "Cette identité est déjà ici.", privSaved: "Identité importée.",
    fams: "Secrets de famille", noFams: "Aucun secret de famille. Créez-le une fois, puis transmettez-le à chaque membre. Il est conservé chiffré avec votre propre clé publique.", famName: "Nom de la famille", famPh: "Maison",
    famCreate: "Générer un secret", famSend: "Transmettre ou imprimer", famSaved: "Secret de famille enregistré.",
    famSendTitle: "Transmettre « {n} »", famSendTo: "À qui ?", famSendHint: "Signé, et chiffré avec la clé publique de ce membre seulement. Il peut voyager par n'importe quel canal, ou sur papier.",
    famInTitle: "Secret de famille reçu", famIn: "Enregistrer le secret « {n} » ?", famInFrom: "Transmis par {n}.", famKnown: "Ce secret est déjà enregistré.",
    delFamTitle: "Retirer le secret « {n} » ?", delFamBody: "Les mots de cette famille ne pourront plus être calculés ici.",
    needId: "Créez ou importez d'abord une identité.", needContact: "Ajoutez d'abord un membre.",
    write: "Écrire", msgPh: "Votre message", to: "Destinataires", self: "moi-même", selfCopy: "Copie pour moi ({n})", noRcp: "Aucun membre : ajoutez-en dans l'onglet Famille.", optSign: "Signer", optEnc: "Chiffrer", optTs: "Horodater", optBc: "Balise drand",
    bcHint: "La balise joint la dernière ronde signée du réseau drand : elle prouve que le message n'a pas été écrit AVANT cet instant. La produire demande une connexion ; la vérifier, non.",
    produce: "Produire", needOne: "Cochez au moins « Signer » ou « Chiffrer ».", needBody: "Le message est vide.", needTo: "Cochez au moins un destinataire.", bcFail: "Balise injoignable ou invalide : message non produit.",
    out: "À transmettre", read: "Lire", readEmpty: "Scannez, importez ou collez un message : il s'affichera ici.", clear: "Effacer",
    notForMe: "Ce message n'est chiffré pour aucune de vos identités.", decFail: "Déchiffrement impossible.",
    stEnc: "Chiffré pour {c} destinataire(s) ; lu avec la clé de {n}.", stClear: "Non chiffré : lisible par quiconque l'intercepte.",
    stSigOk: "Signature valide : {n}.", stSigMe: "Signature valide : vous-même ({n}).", stSigUnknown: "Signature valide, mais signataire INCONNU ({f}).",
    stSigBad: "SIGNATURE INVALIDE : contenu modifié ou signataire usurpé.", stUnsigned: "Non signé : rien ne prouve qui l'a écrit.",
    stMis: "Signé pour un AUTRE destinataire : message réacheminé.", stTs: "Horodaté par l'auteur : {d}.", stNoTs: "Sans horodatage.",
    stBc: "Balise drand, ronde {r} ({d}).", bcVerify: "Vérifier la balise", bcOk: "Balise confirmée auprès de drand : écrit au plus tôt le {d}.", bcOkLocal: "Balise confirmée, signature drand vérifiée ici : écrit au plus tôt le {d}.", bcBad: "BALISE FAUSSE : la signature ne correspond pas à la ronde.", bcOff: "Balise d'un ancien format : vérification impossible hors ligne.",
    slot: "Créneau UTC", changesIn: "Change dans", prev: "précédent", famWord: "Mots de la famille", personWords: "Mots de chaque personne", pairWords: "Mots de chaque paire",
    me: "moi", pairLocked: "Les mots de paire se calculent avec votre clé privée.", wordsLocked: "Les secrets de famille et les mots de paire se lisent avec votre clé privée.", lock: "Verrouiller", lockedNow: "Clés verrouillées.", lockedIdle: "Clés verrouillées après 5 minutes sans activité.", dlHtml: "Télécharger cette page (HTML)", dlHint: "La page tient dans un seul fichier : téléchargée, elle marche hors ligne et se donne à un membre de la famille.", dlDone: "« {f} » est téléchargé. Comparez cette empreinte entre membres pour vous assurer d'avoir le même fichier.", dlLocal: "Page ouverte depuis un fichier : c'est ce fichier-là qu'il faut copier.", say: "on dit", reply: "on répond", fixed: "ne change pas", bookLocked: "Carnet des membres verrouillé : déverrouillez d'abord.", bookShut: "Le carnet des membres est chiffré avec votre clé. Déverrouillez pour le voir.", bookShutShort: "Déverrouiller le carnet",
    revoked: "RÉVOQUÉE", revoke: "Révoquer", revTitle: "Révoquer « {n} »", revBody: "À faire si cette clé ou son mot de passe a pu fuir. La famille cessera de s'y fier. C'est définitif : créez ensuite une nouvelle identité.", revNote: "Faites suivre ce message à chaque membre : en l'important, il marque cette clé comme révoquée.",
    revMine: "Cette identité est révoquée depuis le {d}. Créez-en une nouvelle.", revBad: "Révocation invalide : la signature ne correspond pas.", revUnknown: "Révocation d'une clé inconnue ici : rien à faire.", revDone: "Clé de {n} marquée comme révoquée.", stRev: "CLÉ RÉVOQUÉE le {d} : ne vous fiez pas à cette signature.",
    confBy: "confirmée par {c}", fileAdd: "Joindre un fichier", fileDrop: "Retirer le fichier", fileJoined: "Fichier joint : {n} ({s})", fileBig: "Fichier trop gros : {s} au plus.", fileIn: "Fichier : {n} ({s})", fileSave: "Enregistrer le fichier",
    outBig: "Message de {s} : trop long pour un QR. Enregistrez-le ou copiez-le, puis envoyez-le par le canal de votre choix.", outSave: "Enregistrer (.fc.txt)",
    sheet: "Fiche papier d'urgence", sheetHint: "Une page à imprimer : mots de base, empreintes de chaque membre, marche à suivre sans appareil. Le mot de passe n'y figure jamais : c'est le seul secret qui reste dans la tête.", sheetBtn: "Imprimer la fiche",
    shPeople: "Empreintes des membres", shSteps: "Marche à suivre",
    shStep1: "Doute sur un appel ou un message : dites le premier mot (« on dit »). L'autre doit répondre par le second (« on répond »). Sinon, raccrochez et rappelez à un numéro connu.",
    shStep2: "Si vous entendez le mot de contrainte, la personne parle sous la menace : faites comme si de rien n'était, puis appelez les secours.",
    shStep3: "Avec l'appareil en main, préférez les mots tournants (onglet Mots) : ils changent toutes les 5 minutes.",
    shStep4: "Avant d'accepter une clé, comparez son empreinte, lue à voix haute, avec celle de cette fiche.",
    shStep5: "Appareil perdu : ouvrez la page sur un autre appareil, importez votre sauvegarde, puis saisissez votre mot de passe.",
    shPw: "Le mot de passe n'est écrit nulle part, ni sur cette fiche ni ailleurs : il reste dans votre tête. C'est le seul secret qu'on n'imprime jamais.", shKeep: "Rangez cette fiche comme une pièce d'identité.",
    pwaHint: "Sur téléphone : menu du navigateur, puis « Ajouter à l'écran d'accueil ». Ouverte une première fois en ligne, la page marche ensuite hors ligne.",
    packLbl: "Joindre dans le même QR", packMe: "mon identité", packHint: "Le secret reste chiffré pour ce membre seulement ; les clés jointes sont signées par vous. Il les acceptera ou les refusera une à une.",
    findTitle: "Quand ce mot apparaît-il ?", findHint: "Un mot, une liste de mots ou une phrase : chaque mot est cherché pour lui-même (début de mot, accents ignorés), autour de la date choisie ci-dessus, ou de maintenant.", findPh: "fourche tardive banjo", findBtn: "Chercher",
    findShort: "Requête trop courte : un mot d'au moins 3 lettres.", findRange: "Créneaux parcourus : du {a} au {b}.", findCount: "{c} occurrence(s)", findCapped: "{c} occurrences ou plus (liste tronquée)", findNone: "aucune occurrence", findWho: "Ligne", findDay: "± {d} j", day: "jour", days: "jours", occ: "occurrences par mot",
    histTitle: "Mots d'une autre date", histHint: "Pour valider après coup un mot entendu : choisissez la date et l'heure (heure de cet appareil). Le créneau de 5 minutes correspondant s'affiche en UTC.", histShow: "Afficher", histNeed: "Choisissez une date et une heure.", baseWord: "Mots de base", baseHint: "Tirés du secret de famille seul : ils ne changent jamais, pour être sus par cœur quand on n'a pas l'appareil. Leur mot de contrainte non plus. Un mot fixe s'use : entendu une fois par un tiers, il ne prouve plus rien. Préférer les mots tournants dès qu'on a l'appareil.", duress: "contrainte", duressHint: "Le mot de contrainte se dit À LA PLACE de son mot, que l'on demande ou que l'on réponde : il signifie « on me force ». Celui qui l'entend fait comme si de rien n'était, et agit.", chal: "Défier en personne", chalTitle: "Défi en personne", chalHint: "Faites scanner ce QR par la personne. Son appareil affiche une réponse signée : scannez-la. Le défi vaut 3 minutes.", chalScan: "Scanner la réponse", respTitle: "Réponse au défi", respHint: "Montrez ce QR à la personne qui vous défie.", chalOk: "Identité prouvée : {n} détient sa clé privée, à l'instant.", chalUnknown: "Réponse valide, mais d'une clé INCONNUE.", chalBad: "Réponse invalide, ou réponse à un autre défi.", chalLate: "Réponse valide mais tardive : recommencez le défi.", rot: "Annoncer un remplacement de clé", rotTitle: "Remplacement de clé", rotOld: "Ancienne identité, celle que les membres connaissent", rotHint: "L'ancienne clé signe la nouvelle ({n}). Envoyez le résultat aux membres : leur page remplacera votre clé sans nouveau scan.", rotInTitle: "Remplacement de clé reçu", rotIn: "{old} remplace sa clé ; l'annonce est signée par son ancienne clé.", rotUnknown: "Remplacement signé par une clé que vous ne connaissez pas.", rotBad: "Remplacement invalide.", rotDone: "Clé remplacée.", oldFp: "Ancienne empreinte", newFp: "Nouvelle empreinte", email: "Courriel", emailTitle: "Courriel de {n}", emailPh: "nom@exemple.ca", emailBad: "Adresse de courriel invalide.", mail: "Ouvrir dans mon courriel", noEmail: "Aucun destinataire coché n'a de courriel (onglet Famille).", mailSubject: "Message — Clés de famille", mailLong: "Message long : certains logiciels de courriel le tronquent ; collez le texte au besoin.", print: "Imprimer", prPub: "Clé publique", prPriv: "Clé privée chiffrée", prFam: "Secret de famille « {n} »", prFor: "Pour", prFrom: "De", prDate: "Imprimé le", prPubNote: "Clé publique : aucun secret sur cette feuille. Scannée depuis le papier, elle arrive « différée » ; comparez l'empreinte de vive voix.", prPrivNote: "Clé privée chiffrée par mot de passe. Sans le mot de passe, cette feuille ne sert à rien ; avec lui, elle est l'identité entière. À ranger en lieu sûr, loin du mot de passe.", prFamNote: "Chiffré avec la clé publique de {to} et signé par {from}. Illisible sans la clé privée de {to}.", noFamWords: "Sans secret de famille, pas de mot de famille ni de mot par personne (onglet Famille).",
    wordsHint: "Un mot dure 5 minutes, à l'heure UTC. Chaque ligne donne deux mots : celui qui demande dit le premier, l'autre répond le second, et chacun vérifie l'autre. Les mots de famille et de personne sont connus de tous ceux qui ont le secret de famille ; ceux d'une paire, de deux personnes seulement : ce sont eux qui prouvent une personne. L'horloge de l'appareil doit être juste.",
    with: "avec", bak: "Sauvegarde JSON", bakHint: "Rien de sensible n'y est en clair : les identités sont chiffrées par leur mot de passe ; les membres et les secrets de famille, avec vos propres clés publiques. Pour restaurer, il faut donc le mot de passe d'une identité.", bakLocked: "Identités importées ; le reste de la sauvegarde attend le mot de passe.",
    bakExport: "Exporter en JSON", bakImport: "Importer un JSON", bakDone: "Sauvegarde fusionnée : {i} identité(s), {c} membre(s), {f} secret(s) ajoutés.",
    wipe: "Tout effacer", wipeTitle: "Effacer toutes les données ?", wipeBody: "Identités, membres et secrets disparaissent de ce navigateur. Sans export, c'est définitif.", wiped: "Tout est effacé.",
    about: "À propos", abVersion: "Version", abFormat: "Format d'échange", abStore: "Stockage", abStoreV: "localStorage de ce navigateur, pour cette adresse seulement", abAlgo: "Algorithmes",
    abAlgoV: "Ed25519 (signature) · X25519 + HKDF-SHA256 + AES-256-GCM (chiffrement) · PBKDF2-SHA256 600 000 tours (mot de passe) · HMAC-SHA256 (mots) · BLS12-381 (balise drand)", abWords: "Liste de mots",
    genLbl: "génération {m}", genHint: "Génération des mots : {m}. Deux membres n'obtiennent les mêmes mots que s'ils sont à la même génération.", genChip: "mots : génération {g}",
    genWarn: "{n} utilise la génération {g} des mots, cette page la génération {m} : vos mots ne correspondront pas tant que vous n'aurez pas la même version.",
    genOff: "Mots incompatibles avec : {l}. Cette page est à la génération {m} ; ces membres doivent prendre la même version, puis repartager leur clé.",
    updBtn: "Vérifier la mise à jour", updFail: "Impossible de joindre la page en ligne.", updSame: "Cette page est à jour (version {v}).", updNew: "Une version {v} est en ligne ; cette page est la {c}.",
    updGen: "Attention : cette version change les mots (génération {g}, ici {m}). Toute la famille doit la prendre en même temps.", updReload: "Recharger maintenant", later: "Plus tard",
    brkTitle: "Changement à connaître",
    brkHint: "Toute la famille doit prendre cette version en même temps. Les clés, les messages et les sauvegardes restent lisibles.", brkOk: "J'ai compris",
    abWordsV: "{n} mots français, sans les mots grossiers (≈ 12,9 bits par mot)", abNet: "Réseau", abNetV: "aucun appel, sauf pour obtenir la balise drand quand elle est cochée",
    noCam: "Caméra indisponible ici : collez, déposez ou choisissez un fichier.", scanTitle: "Scanner un QR", noQrInImage: "Aucun QR lisible dans cette image.",
    lang: "English",
  },
  en: {
    eyebrow: "Sign · encrypt · recognise each other", title: "Family keys", who: "Active identity", none: "none",
    tabId: "Identity", tabFam: "Family", tabMsg: "Messages", tabMots: "Words", tabBak: "Backup",
    importLbl: "Import", importZone: "paste (Ctrl+V), drop or click: QR, image, text", importTitle: "Import a key, a message, a secret", importCam: "Camera: show a QR", importPaste: "Or paste a text or an image here (Ctrl+V)", pickFile: "Choose a file",
    pasteTitle: "Paste a key, a message or a secret", pastePh: "FC1:… or JSON", ok: "OK", cancel: "Cancel", close: "Close",
    accept: "Accept", refuse: "Refuse", copy: "Copy", copyJson: "Copy JSON", copied: "Copied.", add: "Add", update: "Update", remove: "Remove", del: "Delete", save: "Save",
    noSupport: "This browser cannot do Ed25519 / X25519 (WebCrypto). A browser from 2025 or later is required.",
    noStore: "Local storage is refused: nothing will be kept once the page closes. Export to JSON before leaving.",
    badFormat: "Unrecognised text: not a key, a message or a backup.", badVersion: "Format from a newer version: update this page.",
    tooLong: "Too long for a QR: send the text.",
    myIds: "My identities", active: "active", use: "Use", newId: "Create an identity", name: "Name", namePh: "First name or nickname",
    pw: "Password (8 characters at least)", pw2: "Repeat the password", pwHint: "Required: the private key is never stored or exported unencrypted. A forgotten password cannot be recovered.", needPw: "A password is required, 8 characters at least.", pwForce: "“{n}”: choose a password",
    create: "Create the key pair", needName: "A name is required.", pwMismatch: "The two passwords differ.", created: "Identity created.",
    fp: "Fingerprint", fpWords: "In words", createdOn: "Created", protection: "Private key", protYes: "password protected", protNo: "unencrypted, no password",
    showQr: "Show my QR", exportPriv: "Export the private key", changePw: "Password…",
    liveTitle: "My public key — live", liveHint: "The QR is re-signed every 30 seconds. Scanned in person, it proves the private key is in my hands right now. The copied text will be received as “deferred”.",
    liveNext: "New QR in", privTitle: "Private key", privWarnPlain: "This QR holds the UNENCRYPTED private key. Anyone who photographs it becomes you.",
    privWarnEnc: "Private key encrypted with your password. It is as strong as the password.",
    pwTitle: "New private key password", pwDone: "Protection updated.",
    unlock: "Unlock", unlockTitle: "Password for “{n}”", badPw: "Wrong password.", incoherent: "The private key does not match the public key.",
    delIdTitle: "Delete the identity “{n}”?", delIdBody: "The private key leaves this browser. Without an export, messages encrypted for it become unreadable.",
    contacts: "Members", noContacts: "Nobody yet. Scan a family member's QR.", added: "Added", seen: "Verification",
    seenLive: "live", seenLater: "deferred", via: "via {n}", fwdLbl: "Also attach the keys of", all: "All", noneBtn: "None", lotTitle: "Keys passed on by {n}", lotHint: "{n} signs this list, but only their own key can be verified in person. Tick the keys you accept; the others are refused.", lotSender: "sender", lotKnown: "already known", lotNew: "new", lotClash: "same name, ANOTHER key", lotAdd: "Accept the selection", lotRefuse: "Refuse all", lotBad: "Invalid key bundle: the signature does not match.", lotDone: "{c} key(s) accepted.", ownCard: "This is your own card.", badCard: "Invalid card: the signature does not match.",
    cardTitle: "Public key received", cardLive: "Shown live, {s} s ago.", cardStale: "Deferred card, signed on {d}. Confirm the fingerprint out loud before relying on it.",
    cardKnown: "This member is already known, with the same key.", cardClash: "A member named “{n}” already exists with ANOTHER key.", contactSaved: "Member saved.",
    delContactTitle: "Remove “{n}”?", delContactBody: "Their public key is forgotten; their signatures will no longer be recognised.",
    privInTitle: "Private key received", privIn: "Import this identity into this browser?", privExists: "This identity is already here.", privSaved: "Identity imported.",
    fams: "Family secrets", noFams: "No family secret. Create it once, then pass it to each member. It is stored encrypted with your own public key.", famName: "Family name", famPh: "Home",
    famCreate: "Generate a secret", famSend: "Send or print", famSaved: "Family secret saved.",
    famSendTitle: "Send “{n}”", famSendTo: "To whom?", famSendHint: "Signed, and encrypted with this member's public key only. It can travel over any channel, or on paper.",
    famInTitle: "Family secret received", famIn: "Save the secret “{n}”?", famInFrom: "Sent by {n}.", famKnown: "This secret is already saved.",
    delFamTitle: "Remove the secret “{n}”?", delFamBody: "This family's words can no longer be computed here.",
    needId: "Create or import an identity first.", needContact: "Add a member first.",
    write: "Write", msgPh: "Your message", to: "Recipients", self: "myself", selfCopy: "Copy for me ({n})", noRcp: "No members: add some in the Family tab.", optSign: "Sign", optEnc: "Encrypt", optTs: "Timestamp", optBc: "drand beacon",
    bcHint: "The beacon attaches the latest signed round of the drand network: it proves the message was not written BEFORE that moment. Producing it needs a connection; verifying it does not.",
    produce: "Produce", needOne: "Tick at least “Sign” or “Encrypt”.", needBody: "The message is empty.", needTo: "Tick at least one recipient.", bcFail: "Beacon unreachable or invalid: message not produced.",
    out: "To send", read: "Read", readEmpty: "Scan, import or paste a message: it will appear here.", clear: "Clear",
    notForMe: "This message is not encrypted for any of your identities.", decFail: "Decryption failed.",
    stEnc: "Encrypted for {c} recipient(s); read with the key of {n}.", stClear: "Not encrypted: readable by anyone who intercepts it.",
    stSigOk: "Valid signature: {n}.", stSigMe: "Valid signature: yourself ({n}).", stSigUnknown: "Valid signature, but UNKNOWN signer ({f}).",
    stSigBad: "INVALID SIGNATURE: content altered or signer forged.", stUnsigned: "Unsigned: nothing proves who wrote it.",
    stMis: "Signed for ANOTHER recipient: forwarded message.", stTs: "Timestamped by the author: {d}.", stNoTs: "No timestamp.",
    stBc: "drand beacon, round {r} ({d}).", bcVerify: "Verify the beacon", bcOk: "Beacon confirmed with drand: written no earlier than {d}.", bcOkLocal: "Beacon confirmed, drand signature verified here: written no earlier than {d}.", bcBad: "FALSE BEACON: the signature does not match the round.", bcOff: "Beacon in an old format: cannot be verified offline.",
    slot: "UTC slot", changesIn: "Changes in", prev: "previous", famWord: "Family words", personWords: "Each person's words", pairWords: "Each pair's words",
    me: "me", pairLocked: "Pair words are computed with your private key.", wordsLocked: "Family secrets and pair words are read with your private key.", lock: "Lock", lockedNow: "Keys locked.", lockedIdle: "Keys locked after 5 minutes without activity.", dlHtml: "Download this page (HTML)", dlHint: "The page is a single file: once downloaded it works offline and can be handed to a family member.", dlDone: "“{f}” is downloaded. Compare this fingerprint between members to make sure you have the same file.", dlLocal: "Page opened from a file: that file is the one to copy.", say: "say", reply: "answer", fixed: "never changes", bookLocked: "Member book locked: unlock first.", bookShut: "The member book is encrypted with your key. Unlock to see it.", bookShutShort: "Unlock the book",
    revoked: "REVOKED", revoke: "Revoke", revTitle: "Revoke “{n}”", revBody: "Do this if this key or its password may have leaked. The family will stop relying on it. This is final: create a new identity afterwards.", revNote: "Pass this message on to every member: importing it marks this key as revoked.",
    revMine: "This identity has been revoked since {d}. Create a new one.", revBad: "Invalid revocation: the signature does not match.", revUnknown: "Revocation of a key unknown here: nothing to do.", revDone: "Key of {n} marked as revoked.", stRev: "KEY REVOKED on {d}: do not rely on this signature.",
    confBy: "confirmed by {c}", fileAdd: "Attach a file", fileDrop: "Remove the file", fileJoined: "Attached file: {n} ({s})", fileBig: "File too large: {s} at most.", fileIn: "File: {n} ({s})", fileSave: "Save the file",
    outBig: "Message of {s}: too long for a QR. Save or copy it, then send it over the channel of your choice.", outSave: "Save (.fc.txt)",
    sheet: "Emergency paper sheet", sheetHint: "One page to print: base words, every member's fingerprint, what to do without a device. The password is never on it: it is the one secret that stays in your head.", sheetBtn: "Print the sheet",
    shPeople: "Member fingerprints", shSteps: "What to do",
    shStep1: "In doubt about a call or a message: say the first word (“say”). The other person must answer with the second (“answer”). Otherwise hang up and call back on a known number.",
    shStep2: "If you hear the duress word, the person is speaking under threat: act as if nothing happened, then call for help.",
    shStep3: "With the device at hand, prefer the rotating words (Words tab): they change every 5 minutes.",
    shStep4: "Before accepting a key, compare its fingerprint, read out loud, with the one on this sheet.",
    shStep5: "Lost device: open the page on another device, import your backup, then enter your password.",
    shPw: "The password is written nowhere, neither on this sheet nor elsewhere: it stays in your head. It is the one secret that is never printed.", shKeep: "Keep this sheet like an identity document.",
    pwaHint: "On a phone: browser menu, then “Add to home screen”. Once opened online, the page then works offline.",
    packLbl: "Attach in the same QR", packMe: "my identity", packHint: "The secret stays encrypted for this member only; the attached keys are signed by you. They will accept or refuse them one by one.",
    findTitle: "When does this word appear?", findHint: "A word, a list of words or a sentence: each word is searched on its own (start of word, accents ignored), around the date chosen above, or now.", findPh: "fourche tardive banjo", findBtn: "Search",
    findShort: "Query too short: one word of at least 3 letters.", findRange: "Slots scanned: from {a} to {b}.", findCount: "{c} occurrence(s)", findCapped: "{c} occurrences or more (list cut)", findNone: "no occurrence", findWho: "Row", findDay: "± {d} d", day: "day", days: "days", occ: "occurrences per word",
    histTitle: "Words of another date", histHint: "To check afterwards a word you heard: choose the date and time (this device's time). The matching 5-minute slot is shown in UTC.", histShow: "Show", histNeed: "Choose a date and a time.", baseWord: "Base words", baseHint: "Derived from the family secret alone: they never change, so they can be known by heart when the device is not at hand. Neither does their duress word. A fixed word wears out: once overheard by a third party it proves nothing. Prefer the rotating words whenever the device is available.", duress: "duress", duressHint: "The duress word is said INSTEAD of your word, whether asking or answering: it means “I am being forced”. Whoever hears it carries on as if nothing happened, and acts.", chal: "Challenge in person", chalTitle: "Challenge in person", chalHint: "Have the person scan this QR. Their device shows a signed answer: scan it. The challenge lasts 3 minutes.", chalScan: "Scan the answer", respTitle: "Answer to the challenge", respHint: "Show this QR to the person challenging you.", chalOk: "Identity proven: {n} holds their private key, right now.", chalUnknown: "Valid answer, but from an UNKNOWN key.", chalBad: "Invalid answer, or an answer to another challenge.", chalLate: "Valid answer but late: start the challenge again.", rot: "Announce a key replacement", rotTitle: "Key replacement", rotOld: "Old identity, the one members know", rotHint: "The old key signs the new one ({n}). Send the result to members: their page will replace your key without a new scan.", rotInTitle: "Key replacement received", rotIn: "{old} is replacing their key; the announcement is signed by their old key.", rotUnknown: "Replacement signed by a key you do not know.", rotBad: "Invalid replacement.", rotDone: "Key replaced.", oldFp: "Old fingerprint", newFp: "New fingerprint", email: "Email", emailTitle: "Email of {n}", emailPh: "name@example.ca", emailBad: "Invalid email address.", mail: "Open in my email", noEmail: "No ticked recipient has an email (Family tab).", mailSubject: "Message — Family keys", mailLong: "Long message: some email programs truncate it; paste the text if needed.", print: "Print", prPub: "Public key", prPriv: "Encrypted private key", prFam: "Family secret “{n}”", prFor: "For", prFrom: "From", prDate: "Printed", prPubNote: "Public key: no secret on this sheet. Scanned from paper it arrives as “deferred”; compare the fingerprint out loud.", prPrivNote: "Private key encrypted with a password. Without the password this sheet is useless; with it, it is the whole identity. Store it safely, away from the password.", prFamNote: "Encrypted with the public key of {to} and signed by {from}. Unreadable without the private key of {to}.", noFamWords: "Without a family secret there is no family word and no per-person word (Family tab).",
    wordsHint: "A word lasts 5 minutes, on UTC time. Each row gives two words: whoever asks says the first, the other answers with the second, and each checks the other. Family and person words are known to everyone holding the family secret; a pair's words to two people only: they are the ones that prove a person. The device clock must be right.",
    with: "with", bak: "JSON backup", bakHint: "Nothing sensitive is in the clear: identities are encrypted with their password; members and family secrets with your own public keys. Restoring therefore needs the password of one identity.", bakLocked: "Identities imported; the rest of the backup is waiting for the password.",
    bakExport: "Export to JSON", bakImport: "Import a JSON", bakDone: "Backup merged: {i} identity(ies), {c} member(s), {f} secret(s) added.",
    wipe: "Erase everything", wipeTitle: "Erase all data?", wipeBody: "Identities, members and secrets leave this browser. Without an export, this is final.", wiped: "Everything is erased.",
    about: "About", abVersion: "Version", abFormat: "Exchange format", abStore: "Storage", abStoreV: "this browser's localStorage, for this address only", abAlgo: "Algorithms",
    abAlgoV: "Ed25519 (signature) · X25519 + HKDF-SHA256 + AES-256-GCM (encryption) · PBKDF2-SHA256 600,000 rounds (password) · HMAC-SHA256 (words) · BLS12-381 (drand beacon)", abWords: "Word list",
    genLbl: "generation {m}", genHint: "Word generation: {m}. Two members only get the same words when they are on the same generation.", genChip: "words: generation {g}",
    genWarn: "{n} uses word generation {g}, this page uses generation {m}: your words will not match until you both run the same version.",
    genOff: "Words do not match with: {l}. This page is on generation {m}; these members must take the same version, then share their key again.",
    updBtn: "Check for an update", updFail: "The online page cannot be reached.", updSame: "This page is up to date (version {v}).", updNew: "Version {v} is online; this page is {c}.",
    updGen: "Warning: that version changes the words (generation {g}, here {m}). The whole family must take it at the same time.", updReload: "Reload now", later: "Later",
    brkTitle: "A change you need to know",
    brkHint: "The whole family must take this version at the same time. Keys, messages and backups stay readable.", brkOk: "Understood",
    abWordsV: "{n} French words, rude words removed (≈ 12.9 bits per word)", abNet: "Network", abNetV: "no calls, except to fetch the drand beacon when it is ticked",
    noCam: "Camera unavailable here: paste, drop or choose a file.", scanTitle: "Scan a QR", noQrInImage: "No readable QR in this image.",
    lang: "Français",
  },
};

// ---------- etat ----------
const STORE_KEY = "famille_cles_v1", SCHEMA = 1;
const blank = () => ({ schema: SCHEMA, wg: FC.WORDS_GEN, active: null, ids: [], contacts: [], fams: [], lang: null });
/** Changements cassants, annonces une fois a qui arrive d'une generation de mots anterieure. */
// Page en ligne de reference, pour verifier la mise a jour depuis une copie ouverte en file://.
const HOME_URL = "https://alexhalme.github.io/famille-cles/";
// Une ligne par generation : { gen: 2, v: "0.2.0", key: "brk2" }, avec le texte brk2 dans les deux langues.
const BREAKING = [];
const genOf = (c) => (typeof c.wg === "number" && c.wg > 0 && c.wg < 1000 ? Math.floor(c.wg) : null);
function migrate(d) {
  if (!d || typeof d !== "object") return blank();
  // Formes d'avant la 0.1.0 : un secret de famille en clair est scelle par sealLegacy(), un carnet
  // des membres en clair par save(), des qu'une identite existe.
  const o = blank();
  for (const k of ["ids", "contacts", "fams"]) if (Array.isArray(d[k])) o[k] = d[k];
  if (d.book && typeof d.book === "object") { o.book = d.book; o.contacts = []; }
  o.active = d.active || null; o.lang = d.lang || null;
  // generation des mots du dernier lancement ; l'avis de changement s'affiche si elle est anterieure
  o.wg = genOf(d) || FC.WORDS_GEN;
  return o;
}
function loadStore() { try { return migrate(JSON.parse(localStorage.getItem(STORE_KEY))); } catch (e) { return blank(); } }
const S = {
  d: loadStore(), tab: "id", storeOk: true, supported: true,
  keys: new Map(), pairs: new Map(), fps: new Map(), famSecrets: new Map(),
  compose: { body: "", to: [], self: true, sign: true, enc: true, ts: true, bc: false }, out: null, read: null, words: null, chal: null, chalModal: null, importClose: null, wAt: "", wordsAt: null,
  find: null, findQ: "", findSpan: "d7", findSeq: 0,
  bookOpen: true, // faux : le carnet des membres est scelle et pas encore ouvert (S.d.contacts est alors vide)
};
S.bookOpen = !S.d.book;
/**
 * Le carnet des membres (S.d.contacts) n'est garde que scelle avec mes propres cles publiques
 * (S.d.book) : le sceller ne demande aucun mot de passe, l'ouvrir en demande un.
 */
function persist() {
  const o = Object.assign({}, S.d); if (o.book) o.contacts = [];
  try { localStorage.setItem(STORE_KEY, JSON.stringify(o)); S.storeOk = true; }
  catch (e) { S.storeOk = false; }
}
let sealSeq = 0;
function save() {
  if (S.bookOpen && !S.d.ids.length) delete S.d.book; // sans identite, rien avec quoi sceller
  persist();
  if (!S.bookOpen || !S.d.ids.length) return; // carnet ferme : on garde le scelle tel quel
  const seq = ++sealSeq, body = JSON.stringify(S.d.contacts);
  FC.buildMessage({ body, kind: "book", encrypt: true, recipients: S.d.ids })
    .then((env) => { if (seq === sealSeq && S.d.ids.length) { S.d.book = env; persist(); } }).catch((e) => console.error(e));
}
/** Ouvre le carnet scelle ; `ask` autorise la demande du mot de passe. */
async function openBook(ask) {
  if (S.bookOpen) return true;
  const hints = FC.envelopeHints(S.d.book || {}), me = activeId(), ids = [];
  for (const id of S.d.ids) if (hints.includes(await FC.xHint(id.x))) ids.push(id);
  if (!ids.length) { delete S.d.book; S.d.contacts = []; S.bookOpen = true; return true; } // plus aucune cle ne l'ouvre
  ids.sort((a, b) => (a === me ? -1 : b === me ? 1 : 0));
  for (const id of ids) {
    const keys = S.keys.get(id.ed) || (ask ? await getKeys(id) : null);
    if (S.bookOpen) return true; // getKeys vient de l'ouvrir
    if (!keys) { if (ask) return false; continue; }
    try { S.d.contacts = JSON.parse((await FC.decryptEnvelope(S.d.book, id, keys)).b); S.bookOpen = true; return true; } catch (e) { /* autre identite */ }
  }
  return false;
}
const lang = () => S.d.lang || ((navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en");
const t = (k, v) => { let s = T[lang()][k] || T.fr[k] || k; if (v) for (const n in v) s = s.split("{" + n + "}").join(v[n]); return s; };
const $ = (s, r) => (r || document).querySelector(s);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (sec) => new Date(sec * 1000).toISOString().slice(0, 16).replace("T", " ") + " UTC";
const fmtDay = (sec) => new Date(sec * 1000).toISOString().slice(0, 10);
const activeId = () => S.d.ids.find((i) => i.ed === S.d.active) || S.d.ids[0] || null;
const contactBy = (ed) => S.d.contacts.find((c) => c.ed === ed);

async function fpOf(card) {
  if (!S.fps.has(card.ed)) S.fps.set(card.ed, await FC.fingerprint(card));
  return S.fps.get(card.ed);
}

// ---------- toasts, modales ----------
function toast(msg, kind) {
  const el = document.createElement("div");
  el.className = "toast" + (kind ? " toast--" + kind : "");
  el.textContent = msg;
  $("#toasts").appendChild(el);
  setTimeout(() => el.remove(), kind === "bad" ? 7000 : 3500);
}
/** buttons : [{label, kind, act(root) -> valeur | false pour rester ouvert}]. Rend {done, close, root}. */
const OPEN = new Set();
const LOCK_AFTER = 5 * 60 * 1000; let lastActive = Date.now();
/** Oublie les cles ouvertes et ferme ce qui s'en sert. */
function lockNow(msg) {
  const book = S.bookOpen && !!S.d.book;
  if (!S.keys.size && !S.famSecrets.size && !book) return;
  for (const close of Array.from(OPEN)) close(null);
  S.keys.clear(); S.pairs.clear(); S.famSecrets.clear(); S.wordsAt = null; S.find = null; S.findSeq++;
  if (book) { S.d.contacts = []; S.bookOpen = false; S.read = null; }
  toast(t(msg), "warn"); render();
}
function openModal(o) {
  const veil = document.createElement("div");
  veil.className = "veil";
  veil.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><div class="modal__head"><h2>' + esc(o.title) +
    '</h2></div><div class="modal__body">' + (o.html || "") + '</div><div class="modal__foot"></div></div>';
  const foot = $(".modal__foot", veil);
  let resolve; const done = new Promise((r) => { resolve = r; });
  let closed = false;
  const close = (v) => {
    if (closed) return; closed = true; OPEN.delete(close);
    document.removeEventListener("keydown", onKey);
    if (o.onClose) o.onClose();
    veil.remove(); resolve(v);
  };
  const buttons = o.buttons || [{ label: t("close") }];
  buttons.forEach((b, i) => {
    const el = document.createElement("button");
    el.className = "btn" + (b.kind ? " btn--" + b.kind : "");
    el.textContent = b.label;
    el.addEventListener("click", async () => {
      const v = b.act ? await b.act(veil) : null;
      if (v !== false) close(v === undefined ? null : v);
    });
    if (b.kind === "solid") el.dataset.primary = "1";
    foot.appendChild(el);
  });
  const onKey = (e) => {
    if (e.key === "Escape") close(null);
    if (e.key === "Enter" && e.target.tagName !== "TEXTAREA" && e.target.tagName !== "BUTTON") {
      const p = $("[data-primary]", foot); if (p) { e.preventDefault(); p.click(); }
    }
  };
  document.addEventListener("keydown", onKey);
  veil.addEventListener("mousedown", (e) => { if (e.target === veil) close(null); });
  OPEN.add(close);
  document.body.appendChild(veil);
  hydrate(veil);
  const first = $("input,textarea,select", veil); if (first) first.focus();
  if (o.onOpen) o.onOpen(veil, close);
  return { done, close, root: veil };
}
const confirmModal = (title, body, label, danger) => openModal({
  title, html: "<p>" + esc(body) + "</p>",
  buttons: [{ label: t("cancel") }, { label, kind: danger ? "danger" : "solid", act: () => true }],
}).done;

// ---------- QR ----------
/** QR en SVG : net a toute taille, imprimable, et sans canvas (un canvas peut s'effacer quand le navigateur manque de memoire graphique). */
function qrSVG(text) {
  try {
    const q = qrcode(0, "M"); q.addData(text); q.make();
    const n = q.getModuleCount(), m = 4; let d = "";
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) d += "M" + (k + m) + " " + (r + m) + "h1v1h-1z";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (n + 2 * m) + " " + (n + 2 * m) + '" shape-rendering="crispEdges" role="img" aria-label="QR">' +
      '<rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  } catch (e) { return null; }
}const PRINTS = new Map(); let printSeq = 0;
/** Bloc QR + chaine + boutons. `pr` = {title, note, lines:[[libelle, valeur]]} ajoute « Imprimer ». */
function shareHTML(str, pr) {
  let b = '<button class="btn btn--sm" data-act="copy">' + esc(t("copy")) + '</button><button class="btn btn--sm" data-act="copyJson">' + esc(t("copyJson")) + "</button>";
  if (pr) { const id = String(++printSeq); PRINTS.set(id, pr); b += '<button class="btn btn--sm" data-act="print" data-pid="' + id + '">' + esc(t("print")) + "</button>"; }
  return '<div class="share"><div class="qrbox"></div><div class="fields"><textarea class="str" readonly>' + esc(str) + '</textarea><div class="row">' + b + "</div></div></div>";
}
async function identityLines(c) {
  const f = await fpOf(c);
  return [[t("name"), c.n], [t("fp"), f.hex], [t("fpWords"), f.words.join(" · ")], [t("createdOn"), fmtDay(c.ts)]];
}
function printSheet(str, pr) {
  const svg = qrSVG(str);
  if (!svg) { toast(t("tooLong"), "bad"); return; }
  const lines = pr.lines.concat([[t("prDate"), fmt(FC.now())]]);
  $("#sheet").innerHTML = '<div class="eyebrow">' + esc(t("title")) + " · v" + esc(APP_VERSION) + " · " + esc(FC.PREFIX.replace(":", "")) + "</div><h1>" + esc(pr.title) +
    '</h1><dl class="kv">' + lines.map((l) => "<dt>" + esc(l[0]) + "</dt><dd>" + esc(l[1]) + "</dd>").join("") + '</dl>' + svg + "<p>" + esc(pr.note) + "</p><pre>" + esc(str) + "</pre>";
  printHTML(null);
}
/** Imprime #sheet (rempli avec `html` s'il est donne). */
function printHTML(html) {
  if (html != null) $("#sheet").innerHTML = html;
  document.body.classList.add("printing");
  const done = () => { document.body.classList.remove("printing"); window.removeEventListener("afterprint", done); };
  window.addEventListener("afterprint", done);
  window.print();
}
function hydrate(root) {
  root.querySelectorAll(".share").forEach((sh) => {
    $(".qrbox", sh).innerHTML = qrSVG($(".str", sh).value) || '<div class="noqr">' + esc(t("tooLong")) + "</div>";
  });
}

/** Fichier depose, colle ou choisi -> chaine a importer. Image : on y lit un QR ; autre : son texte. */
async function fileToString(file) {
  if (file.type.startsWith("image/")) {
    let s = null; try { s = await qrFromImage(file); } catch (e) { s = null; }
    if (!s) toast(t("noQrInImage"), "bad");
    return s;
  }
  return (await file.text()).trim() || null;
}
/** Ce que porte un collage ou un depot : un fichier (image d'abord), sinon du texte. */
function carried(dt) {
  if (!dt) return {};
  const file = Array.from(dt.files || []).find((x) => x.type.startsWith("image/")) || (dt.files && dt.files[0]) || null;
  return { file, text: file ? "" : (dt.getData("text") || "").trim() };
}
/**
 * Fenetre d'import : camera ouverte sur un QR, champ ou coller texte ou image, bouton de selection de fichier.
 * Rend la chaine lue, ou null.
 */
function openImport() {
  let running = true, stream = null;
  const m = openModal({
    title: t("importTitle"),
    html: '<div class="lbl">' + esc(t("importCam")) + '</div><video playsinline muted id="mCam" style="margin:6px 0 4px"></video><p class="hint" id="mCamNote"></p>' +
      field(t("importPaste"), '<textarea class="str" id="mPaste" placeholder="' + esc(t("pastePh")) + '"></textarea>'),
    buttons: [{ label: t("close") },
      { label: t("pickFile"), act: async () => { const f = await pickFile("image/*,application/json,.json,.txt"); const v = f ? await fileToString(f) : null; return v || false; } },
      { label: t("ok"), kind: "solid", act: (r) => $("#mPaste", r).value.trim() || false }],
    onClose: () => { running = false; S.importClose = null; if (stream) stream.getTracks().forEach((x) => x.stop()); },
    onOpen: async (root, close) => {
      S.importClose = close;
      const video = $("#mCam", root), note = $("#mCamNote", root), off = () => { video.style.display = "none"; note.textContent = t("noCam"); };
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return off();
      try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false }); }
      catch (e) { return off(); }
      if (!running) { stream.getTracks().forEach((x) => x.stop()); return; }
      let detector = null;
      try { if ("BarcodeDetector" in window) detector = new BarcodeDetector({ formats: ["qr_code"] }); } catch (e) { detector = null; }
      const canvas = document.createElement("canvas");
      video.srcObject = stream; video.play().catch(() => {});
      const tick = async () => {
        if (!running) return;
        if (video.readyState >= 2 && video.videoWidth) {
          let found = null;
          try {
            if (detector) { const r = await detector.detect(video); if (r.length) found = r[0].rawValue; }
            else {
              const k = Math.min(1, 720 / video.videoWidth);
              canvas.width = Math.round(video.videoWidth * k); canvas.height = Math.round(video.videoHeight * k);
              const c = canvas.getContext("2d", { willReadFrequently: true });
              c.drawImage(video, 0, 0, canvas.width, canvas.height);
              const r = jsQR(c.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height, { inversionAttempts: "dontInvert" });
              if (r) found = r.data;
            }
          } catch (e) { detector = null; }
          if (found) { close(found); return; }
        }
        setTimeout(tick, 120);
      };
      tick();
    },
  });
  return m.done;
}
/** Une chaine arrive (collage, depot) : elle ferme la fenetre d'import si elle est ouverte, sinon elle s'importe. */
function deliver(str) { if (!str) return; if (S.importClose) S.importClose(str); else incoming(str); }
async function qrFromImage(file) {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * s); canvas.height = Math.round(bmp.height * s);
  const c = canvas.getContext("2d"); c.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  const r = jsQR(c.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height, { inversionAttempts: "attemptBoth" });
  return r ? r.data : null;
}
function pickFile(accept) {
  return new Promise((resolve) => {
    const inp = $("#filePick"); inp.value = ""; inp.accept = accept;
    inp.onchange = () => resolve(inp.files[0] || null);
    inp.click();
  });
}

// ---------- cles privees ----------
async function askPassword(title, label) {
  return openModal({
    title, html: '<label class="field"><span class="lbl">' + esc(label || t("pw").replace(/ \(.*/, "")) + '</span><input type="password" id="mPw" autocomplete="off"></label>',
    buttons: [{ label: t("cancel") }, { label: t("ok"), kind: "solid", act: (r) => $("#mPw", r).value }],
  }).done;
}
const PW_MIN = 8;
/** Nouveau mot de passe, saisi deux fois, PW_MIN caracteres au moins ; null si abandon. */
function askNewPassword(title) {
  return openModal({
    title, html: '<div class="fields">' + field(t("pw"), '<input type="password" id="mP1" autocomplete="new-password">') +
      field(t("pw2"), '<input type="password" id="mP2" autocomplete="new-password">') + '<p class="hint">' + esc(t("pwHint")) + "</p></div>",
    buttons: [{ label: t("cancel") }, { label: t("save"), kind: "solid", act: (root) => {
      const a = $("#mP1", root).value;
      if (a.length < PW_MIN) { toast(t("needPw"), "bad"); return false; }
      if (a !== $("#mP2", root).value) { toast(t("pwMismatch"), "bad"); return false; }
      return a;
    } }],
  }).done;
}

// ---------- secrets de famille : conserves chiffres pour mes propres cles ----------
/** {id,n,ts,secret} -> entree stockee {id,n,ts,env}, lisible seulement avec une de mes cles privees. */
async function sealFam(f) {
  const body = JSON.stringify({ id: f.id, n: f.n, ts: f.ts, secret: f.secret });
  const env = await FC.buildMessage({ body, kind: "fam", encrypt: true, recipients: S.d.ids });
  S.famSecrets.set(f.id, f.secret);
  return { id: f.id, n: f.n, ts: f.ts, env };
}
/** Secret d'une famille ; `ask` autorise la demande du mot de passe. null si verrouille. */
async function famSecret(entry, ask) {
  if (S.famSecrets.has(entry.id)) return S.famSecrets.get(entry.id);
  const hints = FC.envelopeHints(entry.env || {}), me = activeId();
  const ids = S.d.ids.slice().sort((a, b) => (a === me ? -1 : b === me ? 1 : 0));
  for (const id of ids) {
    if (!hints.includes(await FC.xHint(id.x))) continue;
    const keys = ask ? await getKeys(id) : S.keys.get(id.ed);
    if (!keys) continue;
    try {
      const s = JSON.parse((await FC.decryptEnvelope(entry.env, id, keys)).b).secret;
      S.famSecrets.set(entry.id, s); return s;
    } catch (e) { /* autre identite */ }
  }
  return null;
}
/** Schema 1 gardait le secret en clair : on le scelle des qu'une identite existe. */
async function sealLegacy() {
  if (!S.d.ids.length) return;
  let changed = false;
  for (let i = 0; i < S.d.fams.length; i++) if (S.d.fams[i].secret && !S.d.fams[i].env) { S.d.fams[i] = await sealFam(S.d.fams[i]); changed = true; }
  if (changed) save();
}

/** Cles privees ouvertes d'une identite, mot de passe demande au besoin ; null si abandon. */
async function getKeys(id) {
  if (S.keys.has(id.ed)) return S.keys.get(id.ed);
  for (;;) {
    let pw;
    if (id.sk.enc) { pw = await askPassword(t("unlockTitle", { n: id.n })); if (pw == null) return null; }
    try {
      const k = await FC.openKeys(id, pw);
      if (!id.sk.enc) { // le mot de passe est obligatoire : une cle en clair en recoit un avant tout usage
        const np = await askNewPassword(t("pwForce", { n: id.n })); if (np == null) return null;
        id.sk = await FC.lockSk({ edk: k.plain.edk, xk: k.plain.xk }, np); save();
      }
      S.keys.set(id.ed, k); await openBook(false); return k;
    }
    catch (e) {
      if (e.message === "motdepasse" && id.sk.enc) { toast(t("badPw"), "bad"); continue; }
      toast(t("incoherent"), "bad"); return null;
    }
  }
}

// ---------- entrees ----------
async function incoming(text) {
  let o;
  try { o = FC.decode(text); }
  catch (e) { toast(t(e.message === "version" ? "badVersion" : "badFormat"), "bad"); return; }
  // presque tout touche au carnet des membres : il s'ouvre d'abord
  if (o.t !== "priv" && !(await openBook(true))) { toast(t("bookLocked"), "bad"); return; }
  try {
    if (o.t === "pub") await inPub(o);
    else if (o.t === "rev") await inRev(o);
    else if (o.t === "pack") { await inPubs(o.pubs); await inMsg(o.msg); } // cles d'abord : elles font reconnaitre le signataire du secret
    else if (o.t === "pubs") await inPubs(o);
    else if (o.t === "priv") await inPriv(o);
    else if (o.t === "msg") await inMsg(o);
    else if (o.t === "bak") await inBak(o);
    else if (o.t === "chal") await inChal(o);
    else if (o.t === "resp") await inResp(o);
    else if (o.t === "rot") await inRot(o);
    else toast(t("badFormat"), "bad");
  } catch (e) { console.error(e); toast(t("badFormat"), "bad"); }
  render();
}
const cardKV = async (c) => {
  const f = await fpOf(c);
  return '<dl class="kv"><dt>' + esc(t("name")) + "</dt><dd><b>" + esc(c.n) + "</b></dd><dt>" + esc(t("fp")) + '</dt><dd class="mono">' + esc(f.hex) +
    "</dd><dt>" + esc(t("fpWords")) + '</dt><dd class="fpw">' + esc(f.words.join(" · ")) + "</dd><dt>" + esc(t("createdOn")) + "</dt><dd>" + esc(fmtDay(c.ts)) + "</dd></dl>";
};
const st = (kind, text) => '<div class="status status--' + kind + '">' + esc(text) + "</div>";

async function inPub(c) {
  const v = await FC.verifyCard(c);
  if (!v.ok) { toast(t("badCard"), "bad"); return; }
  if (S.d.ids.some((i) => i.ed === c.ed)) { toast(t("ownCard"), "warn"); return; }
  const known = contactBy(c.ed), clash = !known && S.d.contacts.find((x) => x.n === c.n);
  let html = await cardKV(c);
  html += v.live ? st("good", t("cardLive", { s: Math.max(0, v.age) })) : st("warn", t("cardStale", { d: fmt(c.at) }));
  if (known) html += st("good", t("cardKnown"));
  if (clash) html += st("bad", t("cardClash", { n: c.n }));
  const wg = genOf(c);
  if (wg && wg !== FC.WORDS_GEN) html += st("bad", t("genWarn", { n: c.n, g: wg, m: FC.WORDS_GEN }));
  const ok = await openModal({ title: t("cardTitle"), html, buttons: [{ label: t("refuse") }, { label: known ? t("update") : t("accept"), kind: "solid", act: () => true }] }).done;
  if (!ok) return;
  const entry = { n: c.n, ts: c.ts, ed: c.ed, x: c.x, added: known ? known.added : FC.now(), live: v.live || !!(known && known.live), at: c.at };
  if (wg) entry.wg = wg;
  if (known && v.live) delete known.via; // vue en personne : elle n'est plus « via » quelqu'un
  if (known) Object.assign(known, entry); else S.d.contacts.push(entry);
  save(); S.tab = "fam"; toast(t("contactSaved"));
}
/**
 * Lot de cles : celle de l'expediteur, plus celles qu'il transmet. Chaque cle s'accepte ou se
 * refuse une a une. Les cles transmises ne sont PAS verifiees en personne : elles sont notees « via ».
 */
async function inPubs(o) {
  const v = await FC.verifyBundle(o);
  if (!v.ok) { toast(t("lotBad"), "bad"); return; }
  const mine = (ed) => S.d.ids.some((i) => i.ed === ed), sender = o.from, seen = new Set();
  const all = [sender].concat(o.list).filter((c) => !mine(c.ed) && !seen.has(c.ed) && seen.add(c.ed));
  if (!all.length) { toast(t("ownCard"), "warn"); return; }
  let rows = "";
  for (const c of all) {
    const known = contactBy(c.ed), clash = !known && S.d.contacts.some((x) => x.n === c.n), isSender = c.ed === sender.ed;
    const tag = known ? t("lotKnown") : clash ? t("lotClash") : t("lotNew");
    rows += '<tr><td><label class="check"><input type="checkbox" data-take="' + esc(c.ed) + '"' + (known || clash ? "" : " checked") + (known && !isSender ? " disabled" : "") + "><b>" + esc(c.n) + "</b></label>" +
      '<div class="mono">' + esc((await fpOf(c)).hex) + (isSender ? " · " + esc(t("lotSender")) : "") + '</div></td><td class="act"><span class="chip">' + esc(tag) + "</span></td></tr>";
  }
  const sg = genOf(sender);
  const html = (v.live ? st("good", t("cardLive", { s: Math.max(0, v.age) })) : st("warn", t("cardStale", { d: fmt(sender.at) }))) +
    (sg && sg !== FC.WORDS_GEN ? st("bad", t("genWarn", { n: sender.n, g: sg, m: FC.WORDS_GEN })) : "") +
    '<p class="hint">' + esc(t("lotHint", { n: sender.n })) + "</p><table><tbody>" + rows + '</tbody></table><div class="row" style="margin-top:12px"><button class="btn btn--sm" id="takeAll">' +
    esc(t("all")) + '</button><button class="btn btn--sm" id="takeNone">' + esc(t("noneBtn")) + "</button></div>";
  const picked = await openModal({
    title: t("lotTitle", { n: sender.n }), html,
    buttons: [{ label: t("lotRefuse") }, { label: t("lotAdd"), kind: "solid", act: (root) => Array.from(root.querySelectorAll("[data-take]")).filter((x) => x.checked && !x.disabled).map((x) => x.dataset.take) }],
    onOpen: (root) => {
      const setAll = (val) => root.querySelectorAll("[data-take]").forEach((x) => { if (!x.disabled) x.checked = val; });
      $("#takeAll", root).addEventListener("click", () => setAll(true)); $("#takeNone", root).addEventListener("click", () => setAll(false));
    },
  }).done;
  if (!picked) return;
  let n = 0;
  const vouch = (c) => { if (!c.conf) c.conf = []; if (!c.conf.includes(sender.ed)) c.conf.push(sender.ed); };
  for (const c of all) {
    const known = contactBy(c.ed), isSender = c.ed === sender.ed;
    // une cle deja connue, retransmise par un autre membre : c'est une confirmation de plus
    if (known && !isSender) { vouch(known); continue; }
    if (!picked.includes(c.ed)) continue;
    const entry = { n: c.n, ts: c.ts, ed: c.ed, x: c.x, added: known ? known.added : FC.now(), live: isSender ? v.live || !!(known && known.live) : false, at: isSender ? sender.at : FC.now() };
    if (!isSender) { entry.via = sender.n; vouch(entry); }
    if (genOf(c)) entry.wg = genOf(c);
    if (known) Object.assign(known, entry); else S.d.contacts.push(entry);
    n++;
  }
  save(); S.tab = "fam"; toast(t("lotDone", { c: n }));
}
/** Revocation : une cle se declare compromise. On la garde, marquee, pour reconnaitre ses anciens messages. */
async function inRev(o) {
  if (!(await FC.verifyRevocation(o)).ok) { toast(t("revBad"), "bad"); return; }
  const who = contactBy(o.ed) || S.d.ids.find((i) => i.ed === o.ed);
  if (!who) { toast(t("revUnknown"), "warn"); return; }
  who.rev = who.rev ? Math.min(who.rev, o.at) : o.at;
  save(); S.tab = contactBy(o.ed) ? "fam" : "id"; toast(t("revDone", { n: who.n }), "warn");
}
async function inPriv(p) {
  if (S.d.ids.some((i) => i.ed === p.ed)) { toast(t("privExists"), "warn"); return; }
  const id = { n: String(p.n || "").slice(0, 64), ts: p.ts, ed: p.ed, x: p.x, sk: p.sk };
  if (!id.sk || typeof id.sk !== "object") { toast(t("badFormat"), "bad"); return; }
  const html = (await cardKV(id)) + st(id.sk.enc ? "good" : "warn", t("protection") + " : " + t(id.sk.enc ? "protYes" : "protNo")) + "<p>" + esc(t("privIn")) + "</p>";
  const ok = await openModal({ title: t("privInTitle"), html, buttons: [{ label: t("cancel") }, { label: t("add"), kind: "solid", act: () => true }] }).done;
  if (!ok) return;
  if (!(await getKeys(id))) return; // prouve que la cle privee va avec la cle publique
  S.d.ids.push(id); if (!S.d.active) S.d.active = id.ed;
  save(); await sealLegacy(); S.tab = "id"; toast(t("privSaved"));
}
async function inFam(f, fromName) {
  if (!f.id || !f.secret || FC.unb64u(f.secret).length !== 32) { toast(t("badFormat"), "bad"); return; }
  if (S.d.fams.some((x) => x.id === f.id)) { toast(t("famKnown"), "warn"); return; }
  const html = "<p>" + esc(t("famIn", { n: f.n })) + "</p>" + st("good", t("famInFrom", { n: fromName }));
  const ok = await openModal({ title: t("famInTitle"), html, buttons: [{ label: t("cancel") }, { label: t("save"), kind: "solid", act: () => true }] }).done;
  if (!ok) return;
  S.d.fams.push(await sealFam({ id: f.id, n: String(f.n || "").slice(0, 64), ts: f.ts, secret: f.secret }));
  save(); S.tab = "fam"; toast(t("famSaved"));
}
async function inMsg(env) {
  let p, reader = null;
  if (env.m === "e") {
    const hints = FC.envelopeHints(env);
    for (const i of S.d.ids) if (!reader && hints.includes(await FC.xHint(i.x))) reader = i;
    if (!reader) { toast(t("notForMe"), "bad"); return; }
    const keys = await getKeys(reader); if (!keys) return;
    try { p = await FC.decryptEnvelope(env, reader, keys); } catch (e) { toast(t("decFail"), "bad"); return; }
  } else p = env.p;
  if (!p || typeof p.b !== "string") { toast(t("badFormat"), "bad"); return; }
  const v = await FC.verifyPayload(p, reader ? reader.x : null);
  let fromFp = null;
  if (v.signed && v.valid) fromFp = (await FC.xHint(v.from)).toUpperCase(); // signataire inconnu : abrege de sa cle
  S.read = { p, v, reader, fromFp, count: reader ? env.r.length : 0, bc: null };
  // balise au format courant : verifiee ici, sans reseau
  if (p.bc && p.bc.s) { try { S.read.bc = await FC.beaconCheck(p.bc); } catch (e) { S.read.bc = null; } }
  S.tab = "msg";
  if (p.k === "fam" && v.valid && !v.misaddressed) {
    const who = contactBy(v.from) || S.d.ids.find((i) => i.ed === v.from);
    if (who) { try { await inFam(JSON.parse(p.b), who.n); S.read = null; } catch (e) { toast(t("badFormat"), "bad"); } }
  }
}
/** Defi recu : je signe le nombre aleatoire de l'autre et je montre la reponse. */
async function inChal(o) {
  const me = activeId(); if (!me) { toast(t("needId"), "bad"); return; }
  const keys = await getKeys(me); if (!keys) return;
  const resp = FC.encode(await FC.answerChallenge(o, me, keys));
  openModal({ title: t("respTitle"), html: '<p class="hint">' + esc(t("respHint")) + "</p>" + shareHTML(resp) });
}
/** Reponse a MON defi : prouve que l'autre detient sa cle privee, a l'instant. */
async function inResp(o) {
  const v = await FC.verifyResponse(o, S.chal), who = v.ok ? contactBy(v.ed) : null;
  let line;
  if (!v.ok) line = st("bad", t("chalBad"));
  else if (!v.fresh) line = st("warn", t("chalLate"));
  else if (!who) line = st("warn", t("chalUnknown"));
  else { line = st("good", t("chalOk", { n: who.n })) + (await cardKV(who)); who.live = true; save(); }
  if (S.chalModal) S.chalModal.close(null);
  S.chal = null; S.chalModal = null;
  await openModal({ title: t("chalTitle"), html: line }).done;
}
/** Remplacement de cle : l'ancienne cle d'un membre connu signe sa nouvelle carte. */
async function inRot(o) {
  const v = await FC.verifyRotation(o);
  if (!v.ok) { toast(t("rotBad"), "bad"); return; }
  const old = contactBy(o.old);
  if (!old) { toast(t("rotUnknown"), "bad"); return; }
  const html = "<p>" + esc(t("rotIn", { old: old.n })) + '</p><dl class="kv"><dt>' + esc(t("oldFp")) + '</dt><dd class="mono">' + esc((await fpOf(old)).hex) +
    "</dd><dt>" + esc(t("newFp")) + '</dt><dd class="mono">' + esc((await fpOf(o.card)).hex) + "</dd><dt>" + esc(t("name")) + "</dt><dd>" + esc(o.card.n) + "</dd></dl>";
  const ok = await openModal({ title: t("rotInTitle"), html, buttons: [{ label: t("cancel") }, { label: t("update"), kind: "solid", act: () => true }] }).done;
  if (!ok) return;
  S.d.contacts = S.d.contacts.filter((c) => c.ed !== o.card.ed || c === old);
  Object.assign(old, { n: o.card.n, ts: o.card.ts, ed: o.card.ed, x: o.card.x, at: o.card.at });
  S.pairs.clear(); save(); S.tab = "fam"; toast(t("rotDone"));
}
/**
 * Sauvegarde : les identites y sont chiffrees par leur mot de passe ; tout le reste (membres,
 * secrets de famille) est scelle avec mes propres cles publiques, donc lisible seulement
 * apres avoir rouvert une de ces identites. Une sauvegarde 1.0.0 (champ `data`, en clair) se lit encore.
 */
async function inBak(o) {
  let d = { ids: [], contacts: [], fams: [] }, i = 0, c = 0, f = 0;
  if (o.data) d = migrate(o.data);
  else {
    for (const x of Array.isArray(o.ids) ? o.ids : []) if (x.ed && x.x && x.sk && x.sk.enc) d.ids.push({ n: String(x.n || "").slice(0, 64), ts: x.ts, ed: x.ed, x: x.x, sk: x.sk });
  }
  for (const x of d.ids) if (x.ed && x.sk && !S.d.ids.some((y) => y.ed === x.ed)) { S.d.ids.push(x); i++; }
  if (!S.d.active && S.d.ids.length) S.d.active = S.d.ids[0].ed;
  if (o.sealed) {
    const hints = FC.envelopeHints(o.sealed); let reader = null;
    for (const id of S.d.ids) if (!reader && hints.includes(await FC.xHint(id.x))) reader = id;
    const keys = reader ? await getKeys(reader) : null;
    if (!keys) { save(); toast(t(reader ? "bakLocked" : "notForMe"), "bad"); return; }
    try { const inner = JSON.parse((await FC.decryptEnvelope(o.sealed, reader, keys)).b); d.contacts = inner.contacts || []; d.fams = inner.fams || []; }
    catch (e) { save(); toast(t("decFail"), "bad"); return; }
  }
  for (const x of d.contacts) if (x.ed && !contactBy(x.ed) && !S.d.ids.some((y) => y.ed === x.ed)) { S.d.contacts.push(x); c++; }
  for (const x of d.fams) if (x.id && (x.env || x.secret) && !S.d.fams.some((y) => y.id === x.id)) { S.d.fams.push(x); f++; }
  if (!S.d.active && S.d.ids.length) S.d.active = S.d.ids[0].ed;
  await sealLegacy();
  save(); toast(t("bakDone", { i, c, f }));
}

// ---------- vues ----------
const panel = (title, body, count) => '<section class="panel"><div class="panel__head"><h2>' + esc(title) + "</h2>" +
  (count != null ? '<span class="count">' + esc(count) + "</span>" : "") + '</div><div class="panel__body">' + body + "</div></section>";
const field = (label, control) => '<label class="field"><span class="lbl">' + esc(label) + "</span>" + control + "</label>";

async function viewId() {
  const me = activeId(); let h = "";
  if (me) {
    const f = await fpOf(me);
    let body = '<dl class="kv"><dt>' + esc(t("name")) + "</dt><dd><b>" + esc(me.n) + "</b></dd><dt>" + esc(t("fp")) + '</dt><dd class="mono">' + esc(f.hex) +
      "</dd><dt>" + esc(t("fpWords")) + '</dt><dd class="fpw">' + esc(f.words.join(" · ")) + "</dd><dt>" + esc(t("createdOn")) + "</dt><dd>" + esc(fmtDay(me.ts)) +
      "</dd><dt>" + esc(t("protection")) + "</dt><dd>" + esc(t(me.sk.enc ? "protYes" : "protNo")) + "</dd></dl>";
    body += '<div class="row"><button class="btn btn--solid" data-act="live">' + esc(t("showQr")) + '</button><button class="btn" data-act="exportPriv">' + esc(t("exportPriv")) +
      '</button><button class="btn" data-act="changePw">' + esc(t("changePw")) + '</button>' + (S.d.ids.length > 1 ? '<button class="btn" data-act="rotate">' + esc(t("rot")) + "</button>" : "") + '<button class="btn btn--danger" data-act="revoke">' + esc(t("revoke")) + '</button><button class="btn btn--danger" data-act="delId">' + esc(t("del")) + "</button></div>";
    if (me.rev) body = st("bad", t("revMine", { d: fmt(me.rev) })) + body;
    h += panel(t("who"), body);
    if (S.d.ids.length > 1) {
      let rows = "";
      for (const i of S.d.ids) rows += "<tr><td><b>" + esc(i.n) + '</b></td><td class="mono">' + esc((await fpOf(i)).hex) + '</td><td class="act">' +
        (i.rev ? '<span class="chip chip--bad">' + esc(t("revoked")) + "</span> " : "") +
        (i.ed === me.ed ? '<span class="chip">' + esc(t("active")) + "</span>" : '<button class="btn btn--sm" data-act="useId" data-ed="' + esc(i.ed) + '">' + esc(t("use")) + "</button>") + "</td></tr>";
      h += panel(t("myIds"), "<table><tbody>" + rows + "</tbody></table>", S.d.ids.length);
    }
  }
  const form = '<div class="fields">' + field(t("name"), '<input type="text" id="nName" maxlength="64" autocomplete="off" placeholder="' + esc(t("namePh")) + '">') +
    '<div class="fields fields--2">' + field(t("pw"), '<input type="password" id="nPw" autocomplete="new-password">') + field(t("pw2"), '<input type="password" id="nPw2" autocomplete="new-password">') +
    '</div><p class="hint">' + esc(t("pwHint")) + '</p><div class="row"><button class="btn btn--solid" data-act="createId">' + esc(t("create")) + "</button></div></div>";
  h += me ? '<details class="panel"><summary class="panel__head"><h2>' + esc(t("newId")) + '</h2></summary><div class="panel__body">' + form + "</div></details>" : panel(t("newId"), form);
  return h;
}

/** Bouton d'ouverture, la ou le carnet des membres serait affiche. */
const bookShut = () => '<p class="empty">' + esc(t("bookShut")) + '</p><div class="row" style="margin-top:10px"><button class="btn btn--solid" data-act="unlockBook">' + esc(t("unlock")) + "</button></div>";
async function viewFam() {
  let rows = "";
  for (const c of S.d.contacts) rows += "<tr><td><b>" + esc(c.n) + '</b><div class="mono">' + esc((await fpOf(c)).hex) + "</div>" + (c.email ? '<div class="mono">' + esc(c.email) + "</div>" : "") + "</td><td>" +
    (c.rev ? '<span class="chip chip--bad">' + esc(t("revoked")) + "</span> " : "") +
    '<span class="chip">' + esc(c.live ? t("seenLive") : c.via ? t("via", { n: c.via }) : t("seenLater")) + "</span>" +
    (c.conf && c.conf.length > 1 ? ' <span class="chip">' + esc(t("confBy", { c: c.conf.length })) + "</span>" : "") +
    (c.wg && c.wg !== FC.WORDS_GEN ? ' <span class="chip chip--bad">' + esc(t("genChip", { g: c.wg })) + "</span>" : "") + '</td><td class="act"><div class="row row--end"><button class="btn btn--sm" data-act="setEmail" data-ed="' + esc(c.ed) + '">' + esc(t("email")) + '</button><button class="btn btn--sm btn--danger" data-act="delContact" data-ed="' + esc(c.ed) + '">' + esc(t("remove")) + "</button></div></td></tr>";
  const chalBtn = '<div class="row" style="margin-top:14px"><button class="btn" data-act="chalStart">' + esc(t("chal")) + "</button></div>";
  let h = !S.bookOpen ? panel(t("contacts"), bookShut()) : panel(t("contacts"), (rows ? "<table><thead><tr><th>" + esc(t("name")) + "</th><th>" + esc(t("seen")) + "</th><th></th></tr></thead><tbody>" + rows + "</tbody></table>"
    : '<p class="empty">' + esc(t("noContacts")) + "</p>") + chalBtn, S.d.contacts.length);
  let fr = "";
  for (const f of S.d.fams) fr += "<tr><td><b>" + esc(f.n) + '</b><div class="mono">' + esc(fmtDay(f.ts)) + '</div></td><td class="act"><div class="row row--end"><button class="btn btn--sm" data-act="famSend" data-id="' + esc(f.id) +
    '">' + esc(t("famSend")) + '</button><button class="btn btn--sm btn--danger" data-act="delFam" data-id="' + esc(f.id) + '">' + esc(t("remove")) + "</button></div></td></tr>";
  const mk = '<div class="fields" style="margin-top:14px">' + field(t("famName"), '<input type="text" id="fName" maxlength="64" autocomplete="off" placeholder="' + esc(t("famPh")) + '">') +
    '<div class="row"><button class="btn" data-act="famCreate">' + esc(t("famCreate")) + "</button></div></div>";
  h += panel(t("fams"), (fr ? "<table><tbody>" + fr + "</tbody></table>" : '<p class="empty">' + esc(t("noFams")) + "</p>") + mk, S.d.fams.length);
  return h;
}

const BIG_OUT = 4000, FILE_MAX = 2 * 1024 * 1024;
const kb = (n) => (n < 1024 ? n + " o" : n < 1048576 ? Math.round(n / 1024) + " ko" : (n / 1048576).toFixed(1) + " Mo");
/** Message de type fichier : corps JSON {n: nom, d: contenu base64url, t: texte joint}. null si mal forme. */
function readFile(p) {
  try { const o = JSON.parse(p.b); if (typeof o.n !== "string" || typeof o.d !== "string") return null; return { n: o.n.replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_").slice(0, 120) || "fichier", d: o.d, t: String(o.t || ""), size: Math.floor(o.d.length * 3 / 4) }; }
  catch (e) { return null; }
}
function saveBlob(parts, type, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(parts, { type })); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function recipientChecks(c) {
  const me = activeId(); let o = "";
  for (const x of S.d.contacts) if (!x.rev) o += '<label class="check"><input type="checkbox" data-rcp="' + esc(x.ed) + '"' + (c.to.includes(x.ed) ? " checked" : "") + ">" + esc(x.n) + "</label>";
  if (!S.bookOpen) o += '<button class="btn btn--sm" data-act="unlockBook">' + esc(t("bookShutShort")) + "</button>";
  else if (!S.d.contacts.length) o += '<span class="empty">' + esc(t("noRcp")) + "</span>";
  if (me) o += '<label class="check"><input type="checkbox" id="cSelf"' + (c.self ? " checked" : "") + ">" + esc(t("selfCopy", { n: me.n })) + "</label>";
  return o;
}
async function viewMsg() {
  const c = S.compose, ck = (id, on, label) => '<label class="check"><input type="checkbox" id="' + id + '"' + (on ? " checked" : "") + ">" + esc(label) + "</label>";
  let w = '<div class="fields">' + field(t("write"), '<textarea id="cBody" spellcheck="true" placeholder="' + esc(t("msgPh")) + '">' + esc(c.body) + "</textarea>") +
    '<div class="field"><span class="lbl">' + esc(t("to")) + '</span><div class="row" style="gap:6px 16px">' + recipientChecks(c) + "</div></div>" +
    '<div class="row" style="gap:16px">' + ck("cSign", c.sign, t("optSign")) + ck("cEnc", c.enc, t("optEnc")) + ck("cTs", c.ts, t("optTs")) + ck("cBc", c.bc, t("optBc")) + "</div>" +
    '<p class="hint">' + esc(t("bcHint")) + "</p>" +
    (c.file ? '<p class="mono">' + esc(t("fileJoined", { n: c.file.n, s: kb(c.file.size) })) + "</p>" : "") +
    '<div class="row"><button class="btn btn--solid" data-act="produce">' + esc(t("produce")) + '</button><button class="btn" data-act="' + (c.file ? "detach" : "attach") + '">' + esc(t(c.file ? "fileDrop" : "fileAdd")) + "</button></div></div>";
  // au-dela de ce qu'un QR peut porter, on n'affiche pas la chaine (elle peut peser des megaoctets) : on la copie ou on l'enregistre
  if (S.out && S.out.length > BIG_OUT) w += '<div class="lbl" style="margin-top:16px">' + esc(t("out")) + '</div><p class="mono">' + esc(t("outBig", { s: kb(S.out.length) })) +
    '</p><div class="row"><button class="btn btn--sm btn--solid" data-act="outSave">' + esc(t("outSave")) + '</button><button class="btn btn--sm" data-act="outCopy">' + esc(t("copy")) + "</button></div>";
  else if (S.out) w += '<div class="lbl" style="margin-top:16px">' + esc(t("out")) + "</div>" + shareHTML(S.out) +
    '<div class="row" style="margin-top:10px"><button class="btn btn--sm" data-act="mailOut">' + esc(t("mail")) + "</button></div>";
  let h = panel(t("write"), w), r;
  if (!S.read) r = '<p class="empty">' + esc(t("readEmpty")) + "</p>";
  else {
    const { p, v, reader, fromFp, bc, count } = S.read;
    r = reader ? st("good", t("stEnc", { n: reader.n, c: count })) : st("warn", t("stClear"));
    if (!v.signed) r += st("warn", t("stUnsigned"));
    else if (!v.valid) r += st("bad", t("stSigBad"));
    else {
      const known = contactBy(v.from), mine = S.d.ids.find((i) => i.ed === v.from);
      r += known ? st("good", t("stSigOk", { n: known.n })) : mine ? st("good", t("stSigMe", { n: mine.n })) : st("warn", t("stSigUnknown", { f: fromFp }));
      if (v.misaddressed) r += st("bad", t("stMis"));
      const rv = (known || mine || {}).rev;
      if (rv) r += st("bad", t("stRev", { d: fmt(rv) }));
    }
    r += p.ts != null ? st(v.valid ? "good" : "warn", t("stTs", { d: fmt(p.ts) })) : st("muted", t("stNoTs"));
    if (p.bc) {
      r += st("muted", t("stBc", { r: p.bc.r, d: fmt(FC.beaconTime(p.bc.r)) }));
      if (bc) r += bc.off ? st("warn", t("bcOff")) : bc.ok ? st(v.valid ? "good" : "warn", t(bc.local ? "bcOkLocal" : "bcOk", { d: fmt(bc.time) })) : st("bad", t("bcBad"));
    }
    const fl = p.k === "file" ? readFile(p) : null;
    r += '<div class="body">' + esc(p.k === "fam" ? "[" + t("fams") + "]" : p.k === "file" ? (fl ? fl.t : "") : p.b) + "</div>" +
      (p.k === "file" ? '<p class="mono" style="margin-top:10px">' + esc(fl ? t("fileIn", { n: fl.n, s: kb(fl.size) }) : t("badFormat")) + "</p>" : "") +
      '<div class="row" style="margin-top:12px">' + (fl ? '<button class="btn btn--sm btn--solid" data-act="fileSave">' + esc(t("fileSave")) + "</button>" : "") +
      (p.bc && !bc ? '<button class="btn btn--sm" data-act="bcVerify">' + esc(t("bcVerify")) + "</button>" : "") +
      '<button class="btn btn--sm" data-act="clearRead">' + esc(t("clear")) + "</button></div>";
  }
  return h + panel(t("read"), r);
}

/** Tous les mots d'un creneau donne (le courant, ou n'importe quelle date passee ou future). */
async function wordsFor(slot) {
  const me = activeId(), w = { slot, fams: [], pairs: [], locked: !S.bookOpen };
  for (const f of S.d.fams) {
    const secret = await famSecret(f, false);
    if (!secret) { w.locked = true; continue; }
    const people = [];
    if (me) people.push({ n: me.n + " (" + t("me") + ")", ed: me.ed });
    for (const c of S.d.contacts) people.push({ n: c.n, ed: c.ed });
    for (const p of people) { p.w = await FC.personWord(secret, p.ed, slot); p.prev = await FC.personWord(secret, p.ed, slot - 1); p.alt = await FC.personDuress(secret, p.ed, slot); }
    w.fams.push({ n: f.n, w: await FC.familyWord(secret, slot), prev: await FC.familyWord(secret, slot - 1), alt: await FC.familyDuress(secret, slot), people,
      base: { w: await FC.familyBase(secret), alt: await FC.familyBaseDuress(secret), fixed: true } });
  }
  if (me && S.d.contacts.length) {
    const keys = S.keys.get(me.ed);
    if (!keys) w.locked = true;
    else for (const c of S.d.contacts) {
      const k = me.ed + "|" + c.ed;
      if (!S.pairs.has(k)) S.pairs.set(k, await FC.pairSecret(keys, me.x, c.x));
      w.pairs.push({ n: c.n, w: await FC.pairWord(S.pairs.get(k), slot), prev: await FC.pairWord(S.pairs.get(k), slot - 1), alt: await FC.pairDuress(S.pairs.get(k), slot) });
    }
  }
  return w;
}
// ---------- recherche inverse : quand tel mot apparait-il ? ----------
// Methode « token prefix search » : sans accents ni casse, un terme doit COMMENCER un mot.
// Chaque terme de la requete est cherche pour lui-meme, avec son propre detail.
const normText = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
/** Termes de la requete, ou null si elle est trop courte (un terme de 3 lettres, ou deux termes dont un de 2). */
function queryTokens(q) {
  const tk = normText(q).split(" ").filter(Boolean);
  return tk.some((x) => x.length >= 3) || (tk.length >= 2 && tk.some((x) => x.length >= 2)) ? tk : null;
}
/** Les lignes de mots calculables maintenant, chacune avec ses fonctions de creneau. */
async function wordSources() {
  const me = activeId(), out = [];
  for (const f of S.d.fams) {
    const s = await famSecret(f, false); if (!s) continue;
    out.push({ n: t("famWord") + " — " + f.n, w: (slot) => FC.familyWord(s, slot), alt: (slot) => FC.familyDuress(s, slot) });
    const people = (me ? [me] : []).concat(S.d.contacts);
    for (const p of people) out.push({ n: p.n + " — " + f.n, w: (slot) => FC.personWord(s, p.ed, slot), alt: (slot) => FC.personDuress(s, p.ed, slot) });
  }
  const keys = me ? S.keys.get(me.ed) : null;
  if (keys) for (const c of S.d.contacts) {
    const k = me.ed + "|" + c.ed;
    if (!S.pairs.has(k)) S.pairs.set(k, await FC.pairSecret(keys, me.x, c.x));
    const sec = S.pairs.get(k);
    out.push({ n: me.n + " " + t("with") + " " + c.n, w: (slot) => FC.pairWord(sec, slot), alt: (slot) => FC.pairDuress(sec, slot) });
  }
  return out;
}
const FIND_MAX = 200, FIND_DAYS = 120; // plafond par mot en mode fenetre ; eloignement maximal en mode occurrences
async function computeWords() { S.words = await wordsFor(FC.slotOf()); }
/** Une ligne : a gauche les deux mots normaux (verts), a droite le mot de contrainte (rouge). */
function wordRow(label, x, lead) {
  const [say, reply] = x.w.split(" "), part = (k, w, cls) => '<div><div class="lbl">' + esc(t(k)) + '</div><div class="word__w' + cls + '">' + esc(w) + "</div></div>";
  const foot = x.fixed ? t("fixed") : x.prev ? t("prev") + " : " + x.prev.replace(" ", " → ") : "";
  return '<div class="word' + (lead ? " word--lead" : "") + '"><div class="lbl word__who">' + esc(label) + '</div><div class="word__line"><div class="word__pair">' +
    part("say", say, "") + part("reply", reply, "") + '</div><div class="word__duress">' + part("duress", x.alt, " word__w--alt") + "</div></div>" +
    (foot ? '<div class="word__prev">' + esc(foot) + "</div>" : "") + "</div>";
}
/** Panneaux de mots d'un creneau. `base` : montrer aussi les mots fixes. */
function wordsHTML(w, base) {
  const me = activeId(); let h = "";
  for (const f of w.fams) {
    if (base) h += panel(t("baseWord") + " — " + f.n, wordRow(f.n, f.base, true) + '<p class="hint">' + esc(t("baseHint")) + "</p>");
    h += panel(t("famWord") + " — " + f.n, wordRow(f.n, f, true));
    if (f.people.length) h += panel(t("personWords") + " — " + f.n, f.people.map((p) => wordRow(p.n, p)).join(""), f.people.length);
  }
  let pb;
  if (!me) pb = '<p class="empty">' + esc(t("needId")) + "</p>";
  else if (!S.d.contacts.length) pb = '<p class="empty">' + esc(t("needContact")) + "</p>";
  else if (!w.pairs.length) pb = '<p class="empty">' + esc(t("pairLocked")) + "</p>";
  else pb = w.pairs.map((p) => wordRow(me.n + " " + t("with") + " " + p.n, p)).join("");
  return h + panel(t("pairWords"), pb, w.pairs.length || null);
}
async function viewMots() {
  await computeWords();
  const w = S.words, me = activeId();
  let h = '<section class="panel"><div class="panel__body"><div class="clock"><span><span class="lbl">' + esc(t("slot")) + '</span> <span class="mono" id="slotAt"></span></span>' +
    '<span><span class="lbl">' + esc(t("changesIn")) + '</span> <b id="slotLeft"></b></span></div><div class="meter"><i id="slotBar"></i></div></div></section>';
  if (w.locked && me) h += panel(t("unlock"), '<p class="empty">' + esc(t("wordsLocked")) + '</p><div class="row" style="margin-top:10px"><button class="btn btn--solid" data-act="unlockPairs">' + esc(t("unlock")) + "</button></div>");
  if (!S.d.fams.length) h += panel(t("famWord"), '<p class="empty">' + esc(t("noFamWords")) + "</p>");
  const off = S.bookOpen ? S.d.contacts.filter((c) => c.wg && c.wg !== FC.WORDS_GEN && !c.rev) : [];
  if (off.length) h += st("bad", t("genOff", { l: off.map((c) => c.n + " (" + c.wg + ")").join(", "), m: FC.WORDS_GEN }));
  h += wordsHTML(w, true) + '<p class="hint">' + esc(t("wordsHint")) + '</p><p class="hint">' + esc(t("duressHint")) + '</p><p class="hint">' + esc(t("genHint", { m: FC.WORDS_GEN })) + "</p>";
  // Mots d'une autre date : pour valider apres coup un mot entendu. Replie par defaut.
  const wa = S.wordsAt, fd = S.find;
  const spans = [["d1", "± 1 " + t("day")], ["d7", "± 7 " + t("days")], ["d30", "± 30 " + t("days")], ["n5", "5 " + t("occ")], ["n20", "20 " + t("occ")], ["n50", "50 " + t("occ")]];
  let find = '<div class="lbl" style="margin-top:18px">' + esc(t("findTitle")) + '</div><p class="hint">' + esc(t("findHint")) + '</p><div class="row"><input type="text" id="wFind" autocomplete="off" spellcheck="false" style="max-width:20rem" placeholder="' +
    esc(t("findPh")) + '" value="' + esc(S.findQ || "") + '"><select id="wSpan" style="max-width:12rem">' + spans.map((x) => '<option value="' + x[0] + '"' + (S.findSpan === x[0] ? " selected" : "") + ">" + esc(x[1]) + "</option>").join("") +
    '</select><button class="btn" data-act="histFind">' + esc(t("findBtn")) + '</button><span class="mono" id="findProg"></span></div>';
  if (fd) {
    find += '<p class="mono" style="margin:12px 0 4px">' + esc(t("findRange", { a: fmt(fd.from * FC.SLOT_SECONDS), b: fmt(fd.to * FC.SLOT_SECONDS) })) + "</p>";
    // detail par mot cherche
    for (const tm of fd.terms) find += '<div class="lbl" style="margin-top:14px">« ' + esc(tm.k) + " » — " + esc(t(tm.hits.length ? (tm.capped ? "findCapped" : "findCount") : "findNone", { c: tm.hits.length })) + "</div>" +
      (tm.hits.length ? "<table><thead><tr><th>" + esc(t("slot")) + "</th><th>" + esc(t("findWho")) + "</th><th>" + esc(t("say")) + " → " + esc(t("reply")) + "</th><th>" + esc(t("duress")) + "</th></tr></thead><tbody>" +
        tm.hits.map((x) => '<tr><td class="mono">' + esc(fmt(x.slot * FC.SLOT_SECONDS).replace(" UTC", "")) + "</td><td>" + esc(x.n) + '</td><td class="mono ok">' + esc(x.w.replace(" ", " → ")) + '</td><td class="mono bad">' + esc(x.alt) + "</td></tr>").join("") + "</tbody></table>" : "");
  }
  h += '<details class="panel" id="histo"' + (wa || fd ? " open" : "") + '><summary class="panel__head"><h2>' + esc(t("histTitle")) + '</h2></summary><div class="panel__body"><p class="hint">' + esc(t("histHint")) +
    '</p><div class="row"><input type="datetime-local" id="wAt" value="' + esc(S.wAt || "") + '" style="max-width:17rem"><button class="btn" data-act="histShow">' + esc(t("histShow")) + "</button>" +
    (wa ? '<button class="btn" data-act="histClear">' + esc(t("clear")) + "</button>" : "") + "</div>" +
    (wa ? '<p class="mono" style="margin:14px 0 10px">' + esc(t("slot")) + " " + esc(fmt(wa.slot * FC.SLOT_SECONDS)) + " → " + esc(fmt((wa.slot + 1) * FC.SLOT_SECONDS)) + '</p><div class="stack">' + wordsHTML(wa, false) + "</div>" : "") + find +
    "</div></details>";
  return h;
}function tickWords() {
  const el = $("#slotLeft"); if (!el) return;
  const now = Date.now() / 1000, left = FC.SLOT_SECONDS - (now % FC.SLOT_SECONDS), slot = FC.slotOf();
  if (S.words && S.words.slot !== slot) { render(); return; }
  el.textContent = Math.floor(left / 60) + ":" + String(Math.floor(left % 60)).padStart(2, "0");
  $("#slotAt").textContent = fmt(slot * FC.SLOT_SECONDS);
  $("#slotBar").style.width = (100 * (1 - left / FC.SLOT_SECONDS)).toFixed(1) + "%";
}

async function viewBak() {
  let h = panel(t("bak"), '<p class="hint">' + esc(t("bakHint")) + '</p><div class="row"><button class="btn btn--solid" data-act="bakExport">' + esc(t("bakExport")) +
    '</button><button class="btn" data-act="bakCopy">' + esc(t("copyJson")) + '</button><button class="btn" data-act="bakImport">' + esc(t("bakImport")) + '</button><button class="btn btn--danger" data-act="wipe">' + esc(t("wipe")) + "</button></div>",
    S.d.ids.length + " · " + (S.bookOpen ? S.d.contacts.length : "…") + " · " + S.d.fams.length);
  h += panel(t("sheet"), '<p class="hint">' + esc(t("sheetHint")) + '</p><div class="row"><button class="btn" data-act="sheet">' + esc(t("sheetBtn")) + "</button></div>");
  const kv = [[t("abVersion"), APP_VERSION + " (" + APP_BUILD + ")"], [t("abFormat"), FC.PREFIX.replace(":", "") + " / schema " + SCHEMA], [t("abStore"), t("abStoreV")],
    [t("abAlgo"), t("abAlgoV")], [t("abWords"), t("abWordsV", { n: FC.wordCount() }) + " · " + t("genLbl", { m: FC.WORDS_GEN })], [t("abNet"), t("abNetV")]];
  return h + panel(t("about"), '<dl class="kv">' + kv.map((r) => "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>").join("") + "</dl>" +
    '<p class="hint">' + esc(t("dlHint")) + '</p><p class="hint">' + esc(t("pwaHint")) + '</p><div class="row"><button class="btn" data-act="dlHtml">' + esc(t("dlHtml")) + '</button><button class="btn" data-act="checkUpdate">' + esc(t("updBtn")) + "</button></div>");
}

const VIEWS = { id: viewId, fam: viewFam, msg: viewMsg, mots: viewMots, bak: viewBak };
const TABS = [["id", "tabId"], ["fam", "tabFam"], ["msg", "tabMsg"], ["mots", "tabMots"], ["bak", "tabBak"]];
let renderSeq = 0;
async function render() {
  const seq = ++renderSeq;
  readCompose(); // ne jamais perdre un message en cours de saisie
  if ($("#wAt")) S.wAt = $("#wAt").value;
  if ($("#wFind")) { S.findQ = $("#wFind").value; S.findSpan = $("#wSpan").value; }
  document.documentElement.lang = lang();
  document.title = t("title");
  $("#eyebrow").textContent = t("eyebrow"); $("#title").textContent = t("title");
  $("#whoLbl").textContent = t("who"); const me = activeId(); $("#whoName").textContent = me ? me.n : t("none");
  $("#ver").textContent = "v" + APP_VERSION + " · " + APP_BUILD; $("#langBtn").textContent = t("lang");
  $("#banner").innerHTML = (S.supported ? "" : '<div class="banner">' + esc(t("noSupport")) + "</div>") + (S.storeOk ? "" : '<div class="banner">' + esc(t("noStore")) + "</div>");
  $("#bar").innerHTML = '<div class="drop" id="drop" data-act="import" role="button" tabindex="0"><b>' + esc(t("importLbl")) + "</b> " + esc(t("importZone")) + "</div>" +
    (S.d.ids.length ? '<button class="btn btn--sm" data-act="lock">' + esc(t("lock")) + "</button>" : "");
  $("#tabs").innerHTML = TABS.map((x) => '<button class="tab" role="tab" data-act="tab" data-tab="' + x[0] + '" aria-selected="' + (S.tab === x[0]) + '">' + esc(t(x[1])) + "</button>").join("");
  const html = await VIEWS[S.tab]();
  if (seq !== renderSeq) return;
  const view = $("#view"); view.innerHTML = html; hydrate(view);
  tickWords();
}
function readCompose() {
  if (!$("#cBody")) return;
  S.compose = { file: S.compose.file || null, body: $("#cBody").value, to: Array.from(document.querySelectorAll("[data-rcp]")).filter((x) => x.checked).map((x) => x.dataset.rcp), self: !!($("#cSelf") && $("#cSelf").checked), sign: $("#cSign").checked, enc: $("#cEnc").checked, ts: $("#cTs").checked, bc: $("#cBc").checked };
}

// ---------- gestes ----------
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); }
  catch (e) {
    const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
    ta.select(); document.execCommand("copy"); ta.remove();
  }
}
/** Sauvegarde sans rien en clair de sensible ; null si aucune identite ou abandon. */
async function backupObject() {
  if (!S.d.ids.length) { toast(t("needId"), "bad"); return null; }
  for (const id of S.d.ids) if (!id.sk.enc && !(await getKeys(id))) return null;
  if (!(await openBook(true))) { toast(t("bookLocked"), "bad"); return null; }
  const inner = JSON.stringify({ contacts: S.d.contacts, fams: S.d.fams });
  const sealed = await FC.buildMessage({ body: inner, kind: "bak", encrypt: true, recipients: S.d.ids });
  return { v: FC.FORMAT, t: "bak", app: APP_VERSION, schema: SCHEMA, at: FC.now(), ids: S.d.ids.map(FC.privExport), sealed };
}
const ACT = {
  tab(el) { readCompose(); S.tab = el.dataset.tab; render(); },
  lang() { readCompose(); S.d.lang = lang() === "fr" ? "en" : "fr"; save(); render(); },
  async copy(el) {
    await copyText($(".str", el.closest(".share")).value);
    toast(t("copied"));
  },
  async copyJson(el) {
    await copyText(JSON.stringify(FC.decode($(".str", el.closest(".share")).value), null, 2)); toast(t("copied"));
  },
  async bakCopy() { const o = await backupObject(); if (!o) return; await copyText(JSON.stringify(o, null, 2)); toast(t("copied")); },
  async import() { const s = await openImport(); if (s) incoming(s); },
  async createId() {
    const n = $("#nName").value.trim(), pw = $("#nPw").value, pw2 = $("#nPw2").value;
    if (!n) return toast(t("needName"), "bad");
    if (pw.length < PW_MIN) return toast(t("needPw"), "bad");
    if (pw !== pw2) return toast(t("pwMismatch"), "bad");
    const id = await FC.generateIdentity(n);
    S.keys.set(id.ed, await FC.openKeys(id));
    id.sk = await FC.lockSk(id.sk, pw);
    S.d.ids.push(id); S.d.active = id.ed; save(); await sealLegacy(); toast(t("created")); render();
  },
  useId(el) { S.d.active = el.dataset.ed; save(); render(); },
  lock() { lockNow("lockedNow"); },
  chalStart() {
    S.chal = FC.newChallenge();
    S.chalModal = openModal({
      title: t("chalTitle"), html: '<p class="hint">' + esc(t("chalHint")) + "</p>" + shareHTML(FC.encode(S.chal)),
      buttons: [{ label: t("close") }, { label: t("chalScan"), kind: "solid", act: async () => { const s = await openImport(); if (s) incoming(s); return false; } }],
    });
  },
  async setEmail(el) {
    const c = contactBy(el.dataset.ed);
    const v = await openModal({
      title: t("emailTitle", { n: c.n }), html: field(t("email"), '<input type="text" inputmode="email" id="mEmail" autocomplete="off" placeholder="' + esc(t("emailPh")) + '" value="' + esc(c.email || "") + '">'),
      buttons: [{ label: t("cancel") }, { label: t("save"), kind: "solid", act: (r) => ({ email: $("#mEmail", r).value.trim() }) }],
    }).done;
    if (!v) return;
    if (v.email && !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(v.email)) return toast(t("emailBad"), "bad");
    if (v.email) c.email = v.email; else delete c.email;
    save(); render();
  },
  /** Ouvre le logiciel de courriel de l'appareil, adresses des destinataires coches deja remplies. Rien n'est envoye par la page. */
  mailOut() {
    readCompose();
    const to = S.compose.to.map(contactBy).filter((c) => c && c.email).map((c) => c.email);
    if (!to.length) return toast(t("noEmail"), "bad");
    if (S.out.length > 1800) toast(t("mailLong"), "warn");
    const a = document.createElement("a");
    a.href = "mailto:" + to.map(encodeURIComponent).join(",") + "?subject=" + encodeURIComponent(t("mailSubject")) + "&body=" + encodeURIComponent(S.out);
    document.body.appendChild(a); a.click(); a.remove();
  },
  async rotate() {
    const me = activeId(), others = S.d.ids.filter((i) => i.ed !== me.ed);
    const ed = await openModal({
      title: t("rotTitle"), html: '<p class="hint">' + esc(t("rotHint", { n: me.n })) + "</p>" + field(t("rotOld"), '<select id="mOld">' + others.map((i) => '<option value="' + esc(i.ed) + '">' + esc(i.n) + "</option>").join("") + "</select>"),
      buttons: [{ label: t("cancel") }, { label: t("ok"), kind: "solid", act: (r) => $("#mOld", r).value }],
    }).done;
    const old = others.find((i) => i.ed === ed); if (!old) return;
    const ko = await getKeys(old); if (!ko) return;
    const kn = await getKeys(me); if (!kn) return;
    openModal({ title: t("rotTitle"), html: shareHTML(FC.encode(await FC.makeRotation(old, ko, me, kn))) });
  },
  /** Ma cle en direct ; on peut y joindre les cles d'autres membres (toutes, aucune, certaines). */
  async live() {
    const me = activeId(), keys = await getKeys(me); if (!keys) return;
    let timer, left = 0;
    const pr = { title: t("prPub") + " — " + me.n, note: t("prPubNote"), lines: await identityLines(me) };
    const fwd = S.d.contacts.length ? '<div class="field" style="margin-top:12px"><span class="lbl">' + esc(t("fwdLbl")) + '</span><div class="row" style="gap:6px 16px">' +
      S.d.contacts.filter((c) => !c.rev).map((c) => '<label class="check"><input type="checkbox" data-fwd="' + esc(c.ed) + '">' + esc(c.n) + "</label>").join("") +
      '</div><div class="row"><button class="btn btn--sm" id="fwdAll">' + esc(t("all")) + '</button><button class="btn btn--sm" id="fwdNone">' + esc(t("noneBtn")) + "</button></div></div>" : "";
    openModal({
      title: t("liveTitle"), html: '<p class="hint">' + esc(t("liveHint")) + '</p><div id="liveBox"></div><p class="mono">' + esc(t("liveNext")) + ' <b id="liveLeft"></b> s</p>' + fwd,
      onClose: () => clearInterval(timer),
      onOpen: (root) => {
        const boxes = () => Array.from(root.querySelectorAll("[data-fwd]"));
        const step = async () => {
          if (left <= 0) {
            left = 30;
            const picked = boxes().filter((x) => x.checked).map((x) => contactBy(x.dataset.fwd)).filter(Boolean);
            const obj = picked.length ? await FC.makeBundle(me, keys, picked) : await FC.makeCard(me, keys);
            $("#liveBox", root).innerHTML = shareHTML(FC.encode(obj), pr);
            hydrate(root);
          }
          $("#liveLeft", root).textContent = left; left--;
        };
        const redo = () => { left = 0; step(); };
        boxes().forEach((x) => x.addEventListener("change", redo));
        const setAll = (v) => { boxes().forEach((x) => { x.checked = v; }); redo(); };
        if ($("#fwdAll", root)) { $("#fwdAll", root).addEventListener("click", () => setAll(true)); $("#fwdNone", root).addEventListener("click", () => setAll(false)); }
        step(); timer = setInterval(step, 1000);
      },
    });
  },
  async exportPriv() {
    const me = activeId();
    if (!me.sk.enc && !(await getKeys(me))) return; // une cle sans mot de passe ne sort jamais
    const pr = { title: t("prPriv") + " — " + me.n, note: t("prPrivNote"), lines: await identityLines(me) };
    openModal({ title: t("privTitle") + " — " + me.n, html: st("warn", t("privWarnEnc")) + shareHTML(FC.encode(FC.privExport(me)), pr) });
  },
  async changePw() {
    const me = activeId(), keys = await getKeys(me); if (!keys) return;
    const pw = await askNewPassword(t("pwTitle")); if (pw == null) return;
    me.sk = await FC.lockSk({ edk: keys.plain.edk, xk: keys.plain.xk }, pw);
    save(); toast(t("pwDone")); render();
  },
  print(el) { printSheet($(".str", el.closest(".share")).value, PRINTS.get(el.dataset.pid)); },
  async delId() {
    const me = activeId();
    if (!(await confirmModal(t("delIdTitle", { n: me.n }), t("delIdBody"), t("del"), true))) return;
    S.d.ids = S.d.ids.filter((i) => i.ed !== me.ed); S.keys.delete(me.ed);
    S.d.active = S.d.ids.length ? S.d.ids[0].ed : null; save(); render();
  },
  async delContact(el) {
    const c = contactBy(el.dataset.ed);
    if (!(await confirmModal(t("delContactTitle", { n: c.n }), t("delContactBody"), t("remove"), true))) return;
    S.d.contacts = S.d.contacts.filter((x) => x.ed !== c.ed); save(); render();
  },
  async famCreate() {
    const n = $("#fName").value.trim(); if (!n) return toast(t("needName"), "bad");
    if (!activeId()) return toast(t("needId"), "bad");
    S.d.fams.push(await sealFam(FC.newFamily(n))); save(); toast(t("famSaved")); render();
  },
  /** Le secret ne sort que chiffre pour UN membre (ou pour soi), signe par l'identite active. */
  async famSend(el) {
    const f = S.d.fams.find((x) => x.id === el.dataset.id), me = activeId();
    if (!me) return toast(t("needId"), "bad");
    const keys = await getKeys(me); if (!keys) return;
    const secret = await famSecret(f, true); if (!secret) return toast(t("decFail"), "bad");
    const body = JSON.stringify({ id: f.id, n: f.n, ts: f.ts, secret });
    const who = (ed) => contactBy(ed) || S.d.ids.find((i) => i.ed === ed);
    const opts = S.d.contacts.map((c) => '<option value="' + esc(c.ed) + '">' + esc(c.n) + "</option>").join("") +
      S.d.ids.map((i) => '<option value="' + esc(i.ed) + '">' + esc(i.n) + " (" + esc(t("self")) + ")</option>").join("");
    openModal({
      title: t("famSendTitle", { n: f.n }),
      html: '<p class="hint">' + esc(t("famSendHint")) + "</p>" + field(t("famSendTo"), '<select id="mTo">' + opts + '</select>') + '<div id="famBox"></div>' +
        '<div class="field" style="margin-top:12px"><span class="lbl">' + esc(t("packLbl")) + '</span><div class="row" style="gap:6px 16px"><label class="check"><input type="checkbox" id="packMe">' + esc(t("packMe")) + "</label>" +
        S.d.contacts.filter((c) => !c.rev).map((c) => '<label class="check"><input type="checkbox" data-fwd="' + esc(c.ed) + '">' + esc(c.n) + "</label>").join("") +
        '</div><div class="row"><button class="btn btn--sm" id="fwdAll">' + esc(t("all")) + '</button><button class="btn btn--sm" id="fwdNone">' + esc(t("noneBtn")) + '</button></div><p class="hint">' + esc(t("packHint")) + "</p></div>",
      onOpen: (root) => {
        const boxes = () => Array.from(root.querySelectorAll("[data-fwd]"));
        const make = async () => {
          const to = who($("#mTo", root).value);
          const env = await FC.buildMessage({ body, kind: "fam", sign: true, encrypt: true, identity: me, keys, recipients: [to], ts: FC.now() });
          // un seul QR : mon identite et les cles cochees (signees par moi), puis le secret chiffre pour ce membre
          const picked = boxes().filter((x) => x.checked && x.dataset.fwd !== to.ed).map((x) => contactBy(x.dataset.fwd)).filter(Boolean);
          const out = $("#packMe", root).checked || picked.length ? { v: FC.FORMAT, t: "pack", pubs: await FC.makeBundle(me, keys, picked), msg: env } : env;
          const pr = { title: t("prFam", { n: f.n }), note: t("prFamNote", { to: to.n, from: me.n }),
            lines: [[t("prFor"), to.n + " · " + (await fpOf(to)).hex], [t("prFrom"), me.n + " · " + (await fpOf(me)).hex]] };
          $("#famBox", root).innerHTML = shareHTML(FC.encode(out), pr); hydrate(root);
        };
        const setAll = (v) => { $("#packMe", root).checked = v; boxes().forEach((x) => { x.checked = v; }); make(); };
        $("#fwdAll", root).addEventListener("click", () => setAll(true)); $("#fwdNone", root).addEventListener("click", () => setAll(false));
        boxes().concat([$("#packMe", root), $("#mTo", root)]).forEach((x) => x.addEventListener("change", make)); make();
      },
    });
  },
  async delFam(el) {
    const f = S.d.fams.find((x) => x.id === el.dataset.id);
    if (!(await confirmModal(t("delFamTitle", { n: f.n }), t("delFamBody"), t("remove"), true))) return;
    S.d.fams = S.d.fams.filter((x) => x.id !== f.id); save(); render();
  },
  async produce() {
    readCompose(); const c = S.compose, me = activeId();
    if (!c.body.trim() && !c.file) return toast(t("needBody"), "bad");
    if (!c.sign && !c.enc) return toast(t("needOne"), "bad");
    const recipients = c.to.map(contactBy).filter((x) => x && !x.rev);
    if (c.enc && c.self && me) recipients.push(me);
    if (c.enc && !recipients.length) return toast(t("needTo"), "bad");
    let keys = null;
    if (c.sign) { if (!me) return toast(t("needId"), "bad"); keys = await getKeys(me); if (!keys) return; }
    let bc = null;
    if (c.bc) { try { bc = await FC.beaconLatest(); } catch (e) { return toast(t("bcFail"), "bad"); } }
    const body = c.file ? JSON.stringify({ n: c.file.n, d: c.file.d, t: c.body }) : c.body;
    const env = await FC.buildMessage({ body, kind: c.file ? "file" : "txt", sign: c.sign, encrypt: c.enc, identity: me, keys, recipients, ts: c.ts ? FC.now() : null, bc });
    S.out = FC.encode(env); render();
  },
  async bcVerify() {
    try { S.read.bc = await FC.beaconCheck(S.read.p.bc); } catch (e) { S.read.bc = { off: true }; }
    render();
  },
  clearRead() { readCompose(); S.read = null; render(); },
  async attach() {
    readCompose();
    const f = await pickFile(""); if (!f) return;
    if (f.size > FILE_MAX) return toast(t("fileBig", { s: kb(FILE_MAX) }), "bad");
    S.compose.file = { n: f.name, size: f.size, d: FC.b64u(await f.arrayBuffer()) }; render();
  },
  detach() { readCompose(); S.compose.file = null; render(); },
  async outCopy() { await copyText(S.out); toast(t("copied")); },
  outSave() { saveBlob([S.out], "text/plain", "message-" + fmtDay(FC.now()) + ".fc.txt"); },
  fileSave() { const f = readFile(S.read.p); if (f) saveBlob([FC.unb64u(f.d)], "application/octet-stream", f.n); },
  async unlockBook() { if (await openBook(true)) render(); },
  /** Declare l'identite active compromise : un message signe par elle, a faire suivre a toute la famille. */
  async revoke() {
    const me = activeId();
    if (!me.rev && !(await confirmModal(t("revTitle", { n: me.n }), t("revBody"), t("revoke"), true))) return;
    const keys = await getKeys(me); if (!keys) return;
    if (!me.rev) { me.rev = FC.now(); save(); render(); }
    const pr = { title: t("revTitle", { n: me.n }), note: t("revNote"), lines: await identityLines(me) };
    openModal({ title: t("revTitle", { n: me.n }), html: '<p class="hint">' + esc(t("revNote")) + "</p>" + shareHTML(FC.encode(await FC.makeRevocation(me, keys, me.rev)), pr) });
  },
  /** Fiche papier d'urgence : mots de base, empreintes, marche a suivre. Jamais le mot de passe. */
  async sheet() {
    if (!(await openBook(true))) return toast(t("bookLocked"), "bad");
    const td = (s, cls) => "<td" + (cls ? ' class="' + cls + '"' : "") + ">" + esc(s) + "</td>", th = (s) => "<th>" + esc(s) + "</th>";
    let h = '<div class="eyebrow">' + esc(t("title")) + " · v" + esc(APP_VERSION) + " · " + esc(fmt(FC.now())) + "</div><h1>" + esc(t("sheet")) + "</h1>";
    for (const f of S.d.fams) {
      const s = await famSecret(f, true); if (!s) return toast(t("decFail"), "bad");
      const w = (await FC.familyBase(s)).split(" ");
      h += "<h2>" + esc(t("baseWord") + " — " + f.n) + "</h2><table><tr>" + th(t("say")) + th(t("reply")) + th(t("duress")) + "</tr><tr>" + td(w[0], "big") + td(w[1], "big") + td(await FC.familyBaseDuress(s), "big") + "</tr></table>";
    }
    let rows = "";
    const line = async (c, mine) => { const fp = await fpOf(c); rows += "<tr>" + td(c.n + (mine ? " (" + t("me") + ")" : "") + (c.rev ? " — " + t("revoked") : "")) + td(fp.hex, "mono") + td(fp.words.join(" · ")) + "</tr>"; };
    for (const i of S.d.ids) await line(i, true);
    for (const c of S.d.contacts) await line(c, false);
    h += "<h2>" + esc(t("shPeople")) + "</h2><table><tr>" + th(t("name")) + th(t("fp")) + th(t("fpWords")) + "</tr>" + rows + "</table>";
    h += "<h2>" + esc(t("shSteps")) + "</h2><ol>" + [1, 2, 3, 4, 5].map((i) => "<li>" + esc(t("shStep" + i)) + "</li>").join("") + '</ol><p class="box">' + esc(t("shPw")) + "</p><p>" + esc(t("shKeep")) + "</p>";
    printHTML(h);
  },
  async histShow() {
    const v = $("#wAt").value, d = v ? new Date(v) : null;
    if (!d || isNaN(d)) return toast(t("histNeed"), "bad");
    S.wAt = v; S.wordsAt = await wordsFor(FC.slotOf(Math.floor(d.getTime() / 1000))); render();
  },
  histClear() { S.wordsAt = null; S.wAt = ""; S.find = null; S.findSeq++; render(); },
  /**
   * Recherche inverse : dans quels creneaux apparait chaque mot cherche (un mot, une liste, une phrase).
   * Borne au choix : une fenetre de temps autour de la date choisie (ou de maintenant), ou un nombre
   * d'occurrences par mot, en s'eloignant de cette date vers le passe et le futur.
   */
  async histFind() {
    const q = $("#wFind").value, tokens = queryTokens(q);
    if (!tokens) return toast(t("findShort"), "bad");
    const src = await wordSources();
    if (!src.length) return toast(t("wordsLocked"), "bad");
    const v = $("#wAt").value, d = v ? new Date(v) : null, span = $("#wSpan").value, num = +span.slice(1), perDay = 86400 / FC.SLOT_SECONDS;
    const mid = d && !isNaN(d) ? FC.slotOf(Math.floor(d.getTime() / 1000)) : FC.slotOf();
    const byCount = span[0] === "n", half = (byCount ? FIND_DAYS : num) * perDay, want = byCount ? num : FIND_MAX;
    const terms = Array.from(new Set(tokens)).map((k) => ({ k, hits: [], capped: false }));
    const seq = ++S.findSeq; let lo = mid, hi = mid, done = 0;
    const scan = async (s) => {
      const rows = await Promise.all(src.map(async (r) => ({ n: r.n, w: await r.w(s), alt: await r.alt(s) })));
      for (const x of rows) {
        const words = (x.w + " " + x.alt).split(" ").map(normText);
        for (const tm of terms) if (tm.hits.length < want && words.some((w) => w.startsWith(tm.k))) tm.hits.push({ slot: s, n: x.n, w: x.w, alt: x.alt });
      }
    };
    // on s'eloigne de la date : mid, mid+1, mid-1, mid+2…
    for (let i = 0; i <= half; i++) {
      if (terms.every((tm) => tm.hits.length >= want)) break;
      await scan(mid + i); hi = mid + i;
      if (i) { await scan(mid - i); lo = mid - i; }
      if (++done % 100 === 0) {
        const p = $("#findProg"); if (p) p.textContent = byCount ? t("findDay", { d: Math.ceil(i / perDay) }) : Math.round(100 * i / half) + " %";
        await new Promise((r) => setTimeout(r));
        if (seq !== S.findSeq) return; // verrouillage ou nouvelle recherche
      }
    }
    for (const tm of terms) { tm.capped = !byCount && tm.hits.length >= want; tm.hits.sort((a, b) => a.slot - b.slot); }
    S.find = { terms, from: lo, to: hi }; render();
  },
  async unlockPairs() { if (await getKeys(activeId())) render(); },
  async bakExport() {
    const o = await backupObject(); if (!o) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(o, null, 2)], { type: "application/json" }));
    a.download = "famille-cles-" + fmtDay(FC.now()) + ".json";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  },
  /** Telecharge la page elle-meme, octet pour octet, et affiche son SHA-256 a comparer entre membres. */
  async dlHtml() {
    let buf;
    try { const r = await fetch(location.href.split("#")[0], { cache: "no-store" }); if (!r.ok) throw new Error("http"); buf = await r.arrayBuffer(); }
    catch (e) { return toast(t("dlLocal"), "warn"); }
    const sha = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", buf))).map((x) => x.toString(16).padStart(2, "0")).join("");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([buf], { type: "text/html" }));
    a.download = "famille-cles-" + APP_VERSION + ".html";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    openModal({ title: t("dlHtml"), html: "<p>" + esc(t("dlDone", { f: a.download })) + '</p><dl class="kv"><dt>SHA-256</dt><dd class="mono">' + esc(sha) + "</dd></dl>" });
  },
  async bakImport() { const f = await pickFile("application/json,.json"); if (f) incoming(await f.text()); },
  async wipe() {
    if (!(await confirmModal(t("wipeTitle"), t("wipeBody"), t("wipe"), true))) return;
    S.d = Object.assign(blank(), { lang: S.d.lang }); S.keys.clear(); S.pairs.clear(); S.famSecrets.clear(); S.out = null; S.read = null; S.bookOpen = true; S.words = null; S.wordsAt = null; S.find = null; S.findQ = ""; save();
    // aussi la copie hors ligne de la page : elle se refait d'elle-meme a la prochaine ouverture en ligne
    try {
      if ("serviceWorker" in navigator) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
      if (window.caches) for (const k of await caches.keys()) await caches.delete(k);
    } catch (e) { /* file:// ou navigateur sans cache : rien a vider */ }
    toast(t("wiped")); render();
  },
  /** Compare cette page a celle qui est en ligne : version, et generation des mots (changement cassant). */
  async checkUpdate() {
    const online = /^https?:$/.test(location.protocol), url = online ? location.href.split(/[?#]/)[0] : HOME_URL;
    let txt;
    try { const r = await fetch(url, { cache: "no-store" }); if (!r.ok) throw new Error("http"); txt = await r.text(); }
    catch (e) { return toast(t("updFail"), "warn"); }
    const v = (txt.match(/const APP_VERSION = "(\d+\.\d+\.\d+)"/) || [])[1], g = Number((txt.match(/const WORDS_GEN = (\d+);/) || [])[1]);
    if (!v) return toast(t("updFail"), "warn");
    const num = (s) => s.split(".").map(Number), a = num(v), b = num(APP_VERSION);
    const newer = a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
    if (newer <= 0) return openModal({ title: t("updBtn"), html: st("good", t("updSame", { v: APP_VERSION })) });
    const html = st("warn", t("updNew", { v, c: APP_VERSION })) + (g && g !== FC.WORDS_GEN ? st("bad", t("updGen", { g, m: FC.WORDS_GEN })) : "") +
      (online ? "" : '<p class="mono">' + esc(HOME_URL) + "</p>");
    const go = await openModal({ title: t("updBtn"), html, buttons: online ? [{ label: t("later") }, { label: t("updReload"), kind: "solid", act: () => true }] : undefined }).done;
    if (go && online) location.reload();
  },
};
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]"); if (!el || el.disabled) return;
  const fn = ACT[el.dataset.act]; if (!fn) return;
  Promise.resolve(fn(el)).catch((err) => { console.error(err); toast(String(err.message || err), "bad"); });
});

(async () => {
  S.supported = await FC.supported();
  if (S.supported) await sealLegacy();
  save();
  await render();
  // Arrivee d'une generation de mots anterieure : l'annoncer une fois, puis noter la generation courante.
  if (S.d.wg !== FC.WORDS_GEN) {
    const news = BREAKING.filter((b) => b.gen > S.d.wg);
    const done = () => { S.d.wg = FC.WORDS_GEN; save(); };
    if (S.d.ids.length && news.length) openModal({ title: t("brkTitle"), html: news.map((b) => "<p><b>" + esc(b.v) + "</b> — " + esc(t(b.key)) + "</p>").join("") + '<p class="hint">' + esc(t("brkHint")) + "</p>",
      buttons: [{ label: t("brkOk"), kind: "solid", act: () => true }] }).done.then((ok) => { if (ok) done(); });
    else done();
  }
  // Collage n'importe ou dans la page (hors champ de saisie) : image d'un QR ou texte.
  document.addEventListener("paste", async (e) => {
    // le champ de la fenetre d'import compte comme « hors champ » : y coller importe tout de suite
    const inField = e.target.closest && e.target.closest("input,textarea,select") && e.target.id !== "mPaste", c = carried(e.clipboardData);
    if (c.file) { e.preventDefault(); deliver(await fileToString(c.file)); }
    else if (!inField && c.text) { e.preventDefault(); deliver(c.text); }
  });
  // Depot sur la zone pointillee (ou n'importe ou dans la fenetre d'import).
  const overDrop = (e) => e.target.closest && (e.target.closest("#drop") || (S.importClose && e.target.closest(".veil")));
  document.addEventListener("dragover", (e) => { const z = overDrop(e); if (z) { e.preventDefault(); if (z.id === "drop") z.classList.add("drop--over"); } });
  document.addEventListener("dragleave", (e) => { const z = e.target.closest && e.target.closest("#drop"); if (z) z.classList.remove("drop--over"); });
  document.addEventListener("drop", async (e) => {
    if (!overDrop(e)) return;
    e.preventDefault(); const z = $("#drop"); if (z) z.classList.remove("drop--over");
    const c = carried(e.dataTransfer); deliver(c.file ? await fileToString(c.file) : c.text);
  });
  document.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.id === "drop") { e.preventDefault(); ACT.import(); } });
  // Hors ligne et installable : seulement la ou un sw.js est servi a cote de la page (GitHub Pages, localhost).
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(() => {});
  for (const ev of ["pointerdown", "keydown"]) document.addEventListener(ev, () => { lastActive = Date.now(); }, true);
  setInterval(() => { if (Date.now() - lastActive > LOCK_AFTER) lockNow("lockedIdle"); tickWords(); }, 1000);
})();
