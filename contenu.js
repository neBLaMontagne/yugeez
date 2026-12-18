/* =====================================================================
   CONTENU DU SITE — c'est le SEUL fichier à modifier au quotidien.
   ---------------------------------------------------------------------
   - Textes : remplace ce qui est entre guillemets.
   - Images : mets le fichier dans le dossier "images" puis écris son
     nom ici (ex. "images/photo-accueil.jpg"). Si tu gardes le même nom
     de fichier, tu n'as même rien à changer ici : remplace juste l'image.
   - Pour masquer un élément : laisse ses guillemets vides "".
   - Pour masquer une liste entière : laisse les crochets vides [].
   - Attention : garde les virgules en fin de ligne et les guillemets.
   ===================================================================== */

window.SITE = {

  /* ---------- GÉNÉRAL ---------- */
  nomArtiste: "YUGEEZ",
  descriptionGoogle: "Site officiel de Yugeez, rappeur du 20e arrondissement de Paris : musique, clips, boutique et contact.",

  // Image de fond plein écran, visible sur toutes les pages
  imageFond: "images/fond.jpg",

  // Logo en haut de page (laisser "" s'il n'y en a pas)
  logo: "",

  // Petite icône de l'onglet du navigateur (carré, PNG, 512 × 512). "" = aucune
  favicon: "",

  // Couleurs du site (codes couleur, ex. "#B55AD3")
  couleurs: {
    texte: "#FFFFFF",
    accent: "#FFADFF",       // petits titres, date, pied de page
    boutonEcouter: "#B55AD3",
    boutonShop: "#C68733",
    fondMenu: "rgba(0, 0, 0, 0.55)",
  },

  /* ---------- HAUT DE PAGE (toutes les pages) ---------- */
  // Laisser "" pour masquer une icône
  reseaux: {
    spotify:    "https://open.spotify.com/intl-fr/artist/6UEqUmKYs0kYLdV3EIP2Lo",
    appleMusic: "https://music.apple.com/us/artist/yugeez/1820455620?l=fr-FR",
    deezer:     "https://www.deezer.com/fr/artist/331519911",
    youtube:    "https://www.youtube.com/@yugeeztv",
    soundcloud: "",
    instagram:  "https://www.instagram.com/yugeezofff/",
    tiktok:     "https://www.tiktok.com/@yugeezoff",
    snapchat:   "",
    x:          "",
    facebook:   "",
  },

  // Lien PayPal du bouton de don (ex. "https://www.paypal.me/pseudo"). "" = pas de bouton
  lienDon: "",
  texteBoutonDon: "Faire un don",

  // Noms des pages dans le menu
  menu: {
    accueil: "Accueil",
    musique: "Musique",
    boutique: "Shop",
    contact: "Contact",
  },

  /* ---------- PAGE ACCUEIL ---------- */
  sortie: {
    titre: "YUGEEZ",
    cover: "images/photo-accueil.jpg",
    lienClip: "https://www.youtube.com/@yugeeztv",                 // la photo renvoie ici (chaîne ou clip YouTube)
    date: "",
    lienEcouter: "",              // lien vers toutes les plateformes
    texteBoutonEcouter: "Écouter",
  },

  // Une ligne vide entre deux paragraphes = nouveau paragraphe
  textePresentation: `Yugeez est un rappeur originaire du quartier des Tourelles, dans le 20ᵉ arrondissement de Paris. Il a également vécu à Ménilmontant où il a passé une bonne partie de son enfance. Baigné dans la musique depuis son jeune âge, avec des parents mélomanes et connaisseurs de la culture Hip-Hop, Yugeez a longtemps navigué entre les influences soul, jazz, rap de la scène américaine, la musique française et les sonorités africaines.

En classe de 3ème, il commence à gratter ses premiers textes et à s’essayer sur des prods libres d’accès. Il partage au Lycée le plaisir des sessions freestyles et studio avec deux amis, avec qui il forme le groupe MJK avant de se lancer en solo.

Yugeez puise une grande partie de son inspiration dans les réalités et conditions de vie de son quartier, dans son propre parcours et le monde qui l’entoure. Sa plume acerbe et complexe est à l’image de la société qu’il décrit et dont il peint les angoisses, les peurs et les espérances.

En décembre 2025, Yugeez sort un deuxième opus intitulé « Condamné » qui trouve un écho tant sur la toile que chez ses fans de la première heure. Il sort par la suite courant l’année 2026, les singles « Loro Piana », « Drapeau Blanc », « DPV », des titres majeurs salués par le grand public et qui portent de toute évidence son empreinte.`,

  messagePersonnel: "",

  // Les 2 visuels affichés côte à côte, en forme de vinyles (images carrées)
  visuelsAccueil: [
    "images/visuel-1.jpg",
    "images/visuel-2.jpg",
  ],

  lienShop: "boutique.html",      // "" = pas de bouton Shop
  texteBoutonShop: "Shop",

  titreClips: "Clips",
  // Liens YouTube normaux (copiés depuis la barre d'adresse ou « Partager »)
  clips: [
    "https://youtu.be/oWr4sstCD8o",
    "https://youtu.be/1doQWlAIjWE",
    "https://youtu.be/fQz0G3SXk8g",
    "https://youtu.be/_aZxXgW7Lkw",
  ],

  /* ---------- PAGE MUSIQUE ---------- */
  banniereMusique: "",            // "" = pas de bannière
  phraseMusique: "Télécharge mes morceaux",

  // Texte affiché sous chaque titre
  mentionTelechargement: "Mp3 + pochette photos et texte dédicacé",
  texteBoutonTelecharger: "Télécharger",

  // Une ligne par morceau, dans l'ordre d'affichage.
  // payhip : lien du produit Payhip (ex. "https://payhip.com/b/AbCd"). "" = pas de bouton
  sorties: [
    { titre: "DPV", cover: "images/visuel-1.jpg", prix: "8 €", payhip: "" },
    { titre: "Titre 2", cover: "images/covers/sortie-2.jpg", prix: "8 €", payhip: "" },
    { titre: "Titre 3", cover: "images/covers/sortie-3.jpg", prix: "8 €", payhip: "" },
    { titre: "Titre 4", cover: "images/covers/sortie-4.jpg", prix: "8 €", payhip: "" },
  ],

  // Lien Spotify normal d'un artiste, d'un album ou d'une playlist. "" = pas de lecteur
  lienSpotify: "https://open.spotify.com/intl-fr/artist/6UEqUmKYs0kYLdV3EIP2Lo",

  /* ---------- PAGE SHOP ---------- */
  titreBoutique: "Shop",
  texteBoutonAcheter: "Acheter",
  // Une ligne par produit. payhip : lien du produit Payhip. "" = pas de bouton
  produits: [
    { nom: "Vinyle (exemple)", image: "images/boutique/produit-1.jpg", prix: "25 €", payhip: "" },
    { nom: "CD (exemple)", image: "images/boutique/produit-2.jpg", prix: "15 €", payhip: "" },
    { nom: "T-shirt (exemple)", image: "images/boutique/produit-3.jpg", prix: "30 €", payhip: "" },
  ],

  /* ---------- PAGE CONTACT ---------- */
  titreContact: "Un message ?",
  // Clé gratuite reçue sur https://web3forms.com (les messages arrivent sur l'email lié à la clé)
  cleFormulaire: "",
  messageConfirmation: "Merci, ton message a bien été envoyé !",

  /* ---------- PAGE INTROUVABLE (mauvaise adresse) ---------- */
  titre404: "Page introuvable",
  texte404: "Cette page n'existe pas.",

  /* ---------- PIED DE PAGE ---------- */
  piedDePage: "© 2026 YUGEEZ – Tous droits réservés",
};
