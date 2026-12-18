/* Construit les pages à partir de contenu.js. Pas besoin de modifier ce fichier. */
(function () {
  "use strict";
  var page = document.body.getAttribute("data-page");

  // Faute de frappe dans contenu.js : on l'affiche au lieu d'une page vide
  if (!window.SITE || window.__erreurContenu) {
    var e = window.__erreurContenu;
    var alerte = document.createElement("div");
    alerte.className = "alerte-contenu";
    alerte.textContent = "Erreur dans contenu.js" + (e && e.ligne ? " vers la ligne " + e.ligne : "") +
      " : il manque sûrement une virgule ou un guillemet. Corrige puis recharge la page (F5).";
    document.body.insertBefore(alerte, document.body.firstChild);
    return;
  }
  var S = window.SITE;

  /* ---------- Outils ---------- */
  function el(tag, attrs, enfants) {
    var n = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (attrs[k] === undefined || attrs[k] === null || attrs[k] === false) continue;
        if (k === "texte") n.textContent = attrs[k];
        else if (k === "classe") n.className = attrs[k];
        else n.setAttribute(k, attrs[k]);
      }
    }
    (enfants || []).forEach(function (e) { if (e) n.appendChild(e); });
    return n;
  }
  function plein(v) { return typeof v === "string" ? v.trim() !== "" : !!v; }
  function lienExterne(href, attrs, enfants) {
    attrs = attrs || {};
    attrs.href = href;
    attrs.target = "_blank";
    attrs.rel = "noopener";
    return el("a", attrs, enfants);
  }
  // Image avec repère visible si le fichier n'est pas encore dans le dossier
  function image(src, alt, classe) {
    var img = el("img", { src: src, alt: alt || "", loading: "lazy", classe: classe });
    img.addEventListener("error", function () {
      var vide = el("div", { classe: "image-manquante " + (classe || "") }, [
        el("span", { texte: "Image à ajouter :" }),
        el("code", { texte: src }),
      ]);
      if (img.parentNode) img.parentNode.replaceChild(vide, img);
    });
    return img;
  }
  function paragraphes(texte, classe) {
    if (!plein(texte)) return null;
    var bloc = el("div", { classe: classe });
    texte.split(/\n\s*\n/).forEach(function (p) {
      var lignes = p.trim().split("\n");
      var para = el("p");
      lignes.forEach(function (l, i) {
        if (i) para.appendChild(el("br"));
        para.appendChild(document.createTextNode(l));
      });
      bloc.appendChild(para);
    });
    return bloc;
  }
  // Lien interne (page du site) ou externe (nouvel onglet)
  function lienAuto(href, attrs, enfants) {
    if (/^https?:/i.test(href)) return lienExterne(href, attrs, enfants);
    attrs = attrs || {};
    attrs.href = href;
    return el("a", attrs, enfants);
  }
  // Code produit Payhip à partir d'un lien (payhip.com/b/AbCd, ?link=AbCd) ou du code seul
  function codePayhip(v) {
    if (!plein(v)) return null;
    var m = String(v).match(/payhip\.com\/b\/([A-Za-z0-9]+)/) || String(v).match(/[?&]link(?:\[\])?=([A-Za-z0-9]+)/);
    if (m) return m[1];
    return /^[A-Za-z0-9]{3,12}$/.test(v.trim()) ? v.trim() : null;
  }
  function boutonPayhip(v, texte, classe) {
    var code = codePayhip(v);
    if (!code) return null;
    return el("a", {
      href: "https://payhip.com/buy?link=" + code,   // page de paiement directe
      classe: "payhip-buy-button bouton " + classe,
      "data-product": code,
      "data-method": "overlay",
      "data-theme": "none",
      texte: texte,
    });
  }
  function idYoutube(url) {
    var m = String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : null;
  }
  function embedSpotify(url) {
    var m = String(url).match(/open\.spotify\.com\/(?:intl-\w+\/)?(artist|album|playlist|track)\/([A-Za-z0-9]+)/);
    return m ? "https://open.spotify.com/embed/" + m[1] + "/" + m[2] : null;
  }

  /* ---------- Réglages généraux ---------- */
  var nom = S.nomArtiste || "";
  var menuNoms = S.menu || {};
  var titres = {
    accueil: nom,
    musique: (menuNoms.musique || "Musique") + " – " + nom,
    contact: (menuNoms.contact || "Contact") + " – " + nom,
    boutique: (menuNoms.boutique || "Shop") + " – " + nom,
    erreur404: (S.titre404 || "Page introuvable") + " – " + nom,
  };
  document.title = titres[page] || nom;
  var icone = document.querySelector('link[rel="icon"]');
  if (icone) icone.setAttribute("href", plein(S.favicon) ? S.favicon : "data:,");
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", S.descriptionGoogle || "");

  var c = S.couleurs || {};
  var r = document.documentElement.style;
  if (c.texte) r.setProperty("--texte", c.texte);
  if (c.accent) r.setProperty("--accent", c.accent);
  if (c.boutonEcouter) r.setProperty("--bouton-ecouter", c.boutonEcouter);
  if (c.boutonShop) r.setProperty("--bouton-shop", c.boutonShop);
  if (c.fondMenu) r.setProperty("--fond-menu", c.fondMenu);
  if (plein(S.imageFond)) {
    document.querySelector(".fond").style.backgroundImage = 'url("' + encodeURI(S.imageFond) + '")';
  }

  /* ---------- En-tête ---------- */
  var icones = {
    spotify: ["spotify", "Spotify"],
    appleMusic: ["applemusic", "Apple Music"],
    deezer: ["deezer", "Deezer"],
    youtube: ["youtube", "YouTube"],
    soundcloud: ["soundcloud", "SoundCloud"],
    instagram: ["instagram", "Instagram"],
    tiktok: ["tiktok", "TikTok"],
    snapchat: ["snapchat", "Snapchat"],
    x: ["x", "X"],
    facebook: ["facebook", "Facebook"],
  };
  var entete = document.getElementById("entete");
  var barre = el("div", { classe: "barre" });

  var reseaux = el("nav", { classe: "reseaux", "aria-label": "Réseaux et plateformes" });
  // Plateformes d'écoute | trait | réseaux sociaux (le trait n'apparaît que si les deux groupes ont un lien)
  var groupes = [
    ["spotify", "appleMusic", "deezer", "youtube", "soundcloud"],
    ["instagram", "tiktok", "snapchat", "x", "facebook"],
  ];
  var dejaUnGroupe = false;
  groupes.forEach(function (groupe) {
    var cles = groupe.filter(function (cle) { return plein(S.reseaux && S.reseaux[cle]); });
    if (!cles.length) return;
    if (dejaUnGroupe) reseaux.appendChild(el("span", { classe: "reseaux-trait", "aria-hidden": "true" }));
    dejaUnGroupe = true;
    cles.forEach(function (cle) {
      var ic = el("img", { src: "https://cdn.simpleicons.org/" + icones[cle][0] + "/white", alt: icones[cle][1], width: "22", height: "22" });
      ic.addEventListener("error", function () { ic.replaceWith(document.createTextNode(icones[cle][1].charAt(0))); });
      reseaux.appendChild(lienExterne(S.reseaux[cle], { classe: "reseau", title: icones[cle][1] }, [ic]));
    });
  });
  barre.appendChild(reseaux);

  if (plein(S.lienDon)) {
    barre.appendChild(lienExterne(S.lienDon, { classe: "bouton-don", texte: S.texteBoutonDon || "Faire un don" }));
  }
  entete.appendChild(barre);

  if (plein(S.logo)) {
    entete.appendChild(el("a", { href: "index.html", classe: "logo" }, [image(S.logo, nom, "logo-img")]));
  }

  var menu = el("nav", { classe: "menu", "aria-label": "Menu principal" });
  [["accueil", "index.html"], ["musique", "musique.html"], ["boutique", "boutique.html"], ["contact", "contact.html"]].forEach(function (m) {
    if (S.menu && S.menu[m[0]] === "") return; // nom vide = page retirée du menu
    var a = el("a", { href: m[1], texte: (S.menu && S.menu[m[0]]) || m[0] });
    if (m[0] === page) { a.className = "actif"; a.setAttribute("aria-current", "page"); }
    menu.appendChild(a);
  });
  entete.appendChild(menu);

  /* ---------- Pied de page ---------- */
  document.getElementById("pied").appendChild(el("p", { texte: S.piedDePage || "" }));

  /* ---------- Pages ---------- */
  var main = document.getElementById("contenu");

  function pageAccueil() {
    var so = S.sortie || {};
    var hero = el("section", { classe: "sortie" });
    if (plein(so.titre)) hero.appendChild(el("h1", { texte: so.titre }));
    if (plein(so.cover)) {
      var cov = image(so.cover, "Cover " + (so.titre || ""), "cover");
      hero.appendChild(plein(so.lienClip) ? lienExterne(so.lienClip, { classe: "cover-lien", "aria-label": "Voir le clip" }, [cov]) : cov);
    }
    if (plein(so.date)) hero.appendChild(el("p", { classe: "date", texte: so.date }));
    if (plein(so.lienEcouter)) hero.appendChild(lienExterne(so.lienEcouter, { classe: "bouton bouton-ecouter", texte: so.texteBoutonEcouter || "Écouter" }));
    main.appendChild(hero);

    var txt = el("section", { classe: "textes" });
    var pres = paragraphes(S.textePresentation, "presentation");
    var msg = paragraphes(S.messagePersonnel, "message");
    if (pres) txt.appendChild(pres);
    if (msg) txt.appendChild(msg);
    if (pres || msg) main.appendChild(txt);

    var vis = (S.visuelsAccueil || []).filter(plein);
    if (vis.length) {
      var g = el("section", { classe: "visuels" });
      vis.forEach(function (v) {
        g.appendChild(el("div", { classe: "vinyle" }, [el("div", { classe: "disque", "aria-hidden": "true" }), image(v, "", "pochette")]));
      });
      main.appendChild(g);
    }

    if (plein(S.lienShop)) {
      main.appendChild(el("div", { classe: "centre" }, [lienAuto(S.lienShop, { classe: "bouton bouton-shop", texte: S.texteBoutonShop || "Shop" })]));
    }

    var ids = (S.clips || []).map(idYoutube).filter(Boolean);
    if (ids.length) {
      var sc = el("section", { classe: "clips" });
      if (plein(S.titreClips)) sc.appendChild(el("h2", { texte: S.titreClips }));
      ids.forEach(function (id) {
        sc.appendChild(el("div", { classe: "video" }, [el("iframe", {
          src: "https://www.youtube-nocookie.com/embed/" + id,
          title: "Clip YouTube", loading: "lazy", allowfullscreen: "",
          allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share",
          referrerpolicy: "strict-origin-when-cross-origin",
        })]));
      });
      main.appendChild(sc);
    }
  }

  function pageMusique() {
    if (plein(S.banniereMusique)) main.appendChild(el("div", { classe: "banniere" }, [image(S.banniereMusique, "", "banniere-img")]));
    if (plein(S.phraseMusique)) main.appendChild(el("h1", { classe: "phrase", texte: S.phraseMusique }));

    var liste = (S.sorties || []).filter(function (s) { return s && plein(s.cover); });
    if (liste.length) {
      var grille = el("section", { classe: "grille" });
      liste.forEach(function (s) {
        grille.appendChild(carteProduit(s.cover, s.titre, S.mentionTelechargement, s.prix,
          boutonPayhip(s.payhip, S.texteBoutonTelecharger || "Télécharger", "bouton-ecouter")));
      });
      main.appendChild(grille);
    }

    var sp = plein(S.lienSpotify) && embedSpotify(S.lienSpotify);
    if (sp) {
      main.appendChild(el("section", { classe: "spotify" }, [el("iframe", {
        src: sp, title: "Lecteur Spotify", loading: "lazy", height: "452",
        allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture",
      })]));
    }
  }

  // Case produit : image, titre, mention, prix, bouton de paiement
  function carteProduit(img, titre, mention, prix, bouton) {
    return el("article", { classe: "carte" }, [
      image(img, titre || "", "cover"),
      el("div", { classe: "carte-infos" }, [
        plein(titre) ? el("h3", { texte: titre }) : null,
        plein(mention) ? el("p", { classe: "mention", texte: mention }) : null,
        plein(prix) ? el("p", { classe: "prix", texte: prix }) : null,
        bouton,
      ]),
    ]);
  }

  function pageBoutique() {
    main.appendChild(el("h1", { classe: "phrase", texte: S.titreBoutique || "Shop" }));
    var liste = (S.produits || []).filter(function (p) { return p && (plein(p.nom) || plein(p.image)); });
    if (!liste.length) return;
    var grille = el("section", { classe: "grille grille-boutique" });
    liste.forEach(function (p) {
      grille.appendChild(carteProduit(p.image, p.nom, "", p.prix,
        boutonPayhip(p.payhip, S.texteBoutonAcheter || "Acheter", "bouton-shop")));
    });
    main.appendChild(grille);
  }

  function pageContact() {
    main.appendChild(el("h1", { classe: "phrase", texte: S.titreContact || "Contact" }));
    var form = el("form", { classe: "formulaire", novalidate: "" });
    function champ(label, nom, type, requis) {
      var id = "f-" + nom;
      var input = type === "textarea"
        ? el("textarea", { id: id, name: nom, rows: "6", required: requis ? "" : null })
        : el("input", { id: id, name: nom, type: type, required: requis ? "" : null, autocomplete: nom === "email" ? "email" : (nom === "name" ? "name" : null) });
      return el("div", { classe: "champ" }, [el("label", { for: id, texte: label + (requis ? " *" : "") }), input]);
    }
    form.appendChild(champ("Nom", "name", "text", true));
    form.appendChild(champ("Email", "email", "email", true));
    form.appendChild(champ("Sujet", "subject", "text", false));
    form.appendChild(champ("Message", "message", "textarea", true));
    // Piège à robots (invisible)
    form.appendChild(el("input", { type: "checkbox", name: "botcheck", classe: "piege", tabindex: "-1", "aria-hidden": "true" }));
    var bouton = el("button", { type: "submit", classe: "bouton bouton-ecouter", texte: "Envoyer" });
    var etat = el("p", { classe: "etat", role: "status" });
    form.appendChild(bouton);
    form.appendChild(etat);
    main.appendChild(form);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      etat.className = "etat";
      if (!form.checkValidity()) { etat.textContent = "Remplis les champs marqués d'une étoile, avec un email valide."; etat.classList.add("erreur"); return; }
      if (!plein(S.cleFormulaire)) { etat.textContent = "Formulaire pas encore activé (clé manquante dans contenu.js)."; etat.classList.add("erreur"); return; }
      var donnees = new FormData(form);
      donnees.append("access_key", S.cleFormulaire);
      donnees.append("from_name", "Site " + nom);
      if (!plein(donnees.get("subject"))) donnees.set("subject", "Nouveau message depuis le site");
      bouton.disabled = true;
      etat.textContent = "Envoi…";
      fetch("https://api.web3forms.com/submit", { method: "POST", body: donnees, headers: { Accept: "application/json" } })
        .then(function (rep) { return rep.json(); })
        .then(function (res) {
          if (!res.success) throw new Error();
          form.reset();
          etat.textContent = S.messageConfirmation || "Message envoyé.";
          etat.classList.add("ok");
        })
        .catch(function () {
          etat.textContent = "L'envoi a échoué. Réessaie dans un instant.";
          etat.classList.add("erreur");
        })
        .then(function () { bouton.disabled = false; });
    });
  }

  if (page === "accueil") pageAccueil();
  else if (page === "musique") pageMusique();
  else if (page === "contact") pageContact();
  else if (page === "boutique") pageBoutique();
  else if (page === "erreur404") {
    main.appendChild(el("h1", { texte: S.titre404 || "Page introuvable" }));
    main.appendChild(el("p", { classe: "centre", texte: S.texte404 || "" }));
    main.appendChild(el("div", { classe: "centre" }, [el("a", { href: "index.html", classe: "bouton bouton-ecouter", texte: (menuNoms.accueil || "Accueil") })]));
  }
})();
