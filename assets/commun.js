/* Outils partagés par le comparateur et la page juridique : recherche avec synonymes et classement juridique. */
(function () {
  "use strict";
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  var SYN = {
    immigre: "immigration etranger", immigres: "immigration etranger", migrant: "immigration etranger asile", migrants: "immigration etranger asile",
    eolien: "eolien renouvelable", eoliennes: "eolien renouvelable", armee: "defense militaire armee", militaire: "defense armee",
    allocations: "allocation prestation apl rsa", allocation: "allocation prestation apl rsa", essence: "carburant", impots: "impot taxe fiscal", taxes: "taxe impot",
    retraites: "retraite pension", pension: "retraite", salaires: "salaire smic remuneration", ecole: "ecole education enseignant eleve", profs: "enseignant", professeurs: "enseignant",
    medecin: "medecin sante", hopitaux: "hopital sante", securite: "police securite delinquance", flics: "police", ue: "europe union europeenne"
  };
  /* Vrai si chaque mot cherché figure dans le texte, directement, au singulier ou par un synonyme. */
  function trouve(texte, requete) {
    var txt = norm(texte), mots = norm(requete).split(/\s+/).filter(Boolean);
    return mots.every(function (m) {
      if (txt.indexOf(m) >= 0) return true;
      var alt = SYN[m] || (m.length > 4 && SYN[m.replace(/s$/, "")]);
      if (alt && alt.split(" ").some(function (x) { return txt.indexOf(x) >= 0; })) return true;
      return m.length > 4 && txt.indexOf(m.replace(/s$/, "")) >= 0;
    });
  }

  var CATS = [
    ["maintien", "Aucun texte à changer", "La mesure garde une règle déjà en vigueur : il n'y a pas de texte à adopter."],
    ["simple", "Un décret ou une loi", "Un décret, une loi ou un référendum prévu par la Constitution peut la mettre en place. Quelques mesures demandent plutôt de modifier le règlement d'une assemblée."],
    ["imprecis", "Pas assez précis, ou accord avec d'autres États", "La mesure est trop générale pour savoir quel texte il faudrait, ou elle dépend d'un accord avec d'autres États."],
    ["debat", "Débattu ou à confirmer", "Sa conformité est discutée, ou le texte cité reste à relire."],
    ["annonce", "Constitution ou droit européen en jeu\u00a0: c'est annoncé", "Il faudrait changer la Constitution ou une règle européenne, et le candidat le dit."],
    ["obstacle", "Constitution ou droit européen en jeu\u00a0: ce n'est pas annoncé", "Il faudrait changer la Constitution ou une règle européenne, ou une décision du Conseil constitutionnel s'y oppose, sans que le candidat le présente ainsi."]
  ];
  var NOM = {}; CATS.forEach(function (c) { NOM[c[0]] = c[1]; });
  var SIGNE = { maintien: "=", simple: "§", imprecis: "?", debat: "≈", annonce: "△", obstacle: "▲" };
  function signe(k) { return '<span class="signe s-' + k + '" aria-hidden="true">' + SIGNE[k] + "</span>"; }
  function verifie(cr) { var v = ((cr || {}).confirmation || {}).verdict; return !!cr && cr.source_consultee === true && v !== "a_corriger"; }
  function classer(a, texteMesure) {
    var v = a.vehicule || {}, u = a.droit_ue || {}, o = a.obstacle_constitutionnel || {};
    var lourds = [], incertains = [];
    function lourd(cr, txt) { if (verifie(cr)) lourds.push(txt); else incertains.push(txt + " (source à confirmer)"); }
    if (v.valeur === "revision_constitutionnelle") lourd(v, "Nécessite une révision de la Constitution");
    if (v.valeur === "referendum_art11" && /constitution|constituante|article 89/i.test(texteMesure || "")) lourd(v, "Révision de la Constitution par l'article 11, procédure contestée");
    if (u.valeur === "renegociation_necessaire") lourd(u, "Nécessite une renégociation des règles européennes");
    if (u.valeur === "derogation_necessaire") lourd(u, "Nécessite une dérogation aux règles européennes");
    if (u.valeur === "incompatible_en_l_etat") lourd(u, "Contraire au droit de l'Union européenne en l'état");
    if (o.valeur === "jurisprudence_contraire") lourd(o, "Le Conseil constitutionnel a déjà censuré une disposition de même objet");
    if (lourds.length) {
      var an = a.annonce || {};
      var pr = lourds.filter(function (x) { return /article 11/.test(x); }).concat(a.precision_affichage || []).join(" ; ");
      if (a.precision_affichage) lourds.push(a.precision_affichage);
      return { cat: an.valeur === "oui" ? "annonce" : "obstacle", raisons: lourds, precision: pr, note: an.justification || null };
    }
    var r = incertains.slice();
    if (o.valeur === "debattu") r.push("Conformité à la Constitution débattue");
    if (r.length) return { cat: "debat", raisons: r };
    if (v.valeur === "aucun_texte") return { cat: "maintien", raisons: ["Aucun texte à adopter : la règle en vigueur suffit"] };
    if (v.valeur === "indetermine") r.push("Le texte nécessaire dépend de modalités non précisées");
    if (v.valeur === "accord_international") r.push("Nécessite un accord avec d'autres États");
    if (u.valeur === "indetermine") r.push("Compatibilité européenne dépendant des modalités");
    if (r.length) return { cat: "imprecis", raisons: r };
    var t = { reglementaire: "décret ou arrêté", loi_ordinaire: "une loi ordinaire", loi_finances: "une loi de finances", loi_organique: "une loi organique", referendum_art11: "référendum (article 11)", resolution_assemblee: "une modification du règlement de l'Assemblée ou du Sénat" }[v.valeur] || "une loi";
    return { cat: "simple", raisons: ["Applicable par " + t] };
  }
  /* Dans la catégorie « imprecis », dire laquelle des deux situations concerne la mesure. */
  function etiquette(a, k) {
    if ((a.vehicule || {}).valeur === "resolution_assemblee" && k.cat === "simple") return "Le règlement de l'assemblée à modifier";
    if (k.cat !== "imprecis") return NOM[k.cat];
    return (a.vehicule || {}).valeur === "accord_international" ? "Accord avec d'autres États nécessaire" : "Pas assez précis";
  }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function sure(u) { return /^https?:\/\//i.test(u || "") ? u : null; }
  var QUESTIONS = [
    ["vehicule", "Quel texte faudrait-il ?", { aucun_texte: "Aucun : la règle existe déjà", resolution_assemblee: "Une modification du règlement de l'assemblée concernée", reglementaire: "Un décret ou un arrêté", loi_ordinaire: "Une loi", loi_finances: "Une loi de finances", loi_organique: "Une loi organique", referendum_art11: "Un référendum (article 11)", revision_constitutionnelle: "Une révision de la Constitution", accord_international: "Un accord avec d'autres États", indetermine: "On ne peut pas le dire : la mesure n'est pas assez précise" }],
    ["droit_ue", "Le droit européen le permet-il ?", { sans_objet: "Pas concerné", compatible: "Oui", indetermine: "Cela dépend de détails non précisés", renegociation_necessaire: "Non, il faudrait renégocier des règles", derogation_necessaire: "Seulement avec une dérogation", incompatible_en_l_etat: "Non, pas dans son état actuel" }],
    ["obstacle_constitutionnel", "Le Conseil constitutionnel s'y est-il déjà opposé ?", { aucun_identifie: "Aucune décision contraire trouvée", debattu: "La question est débattue", jurisprudence_contraire: "Oui, sur une disposition de même objet" }],
    ["delai_annonce_compatible", "Le délai annoncé est-il tenable ?", { oui: "Oui", non: "Non", indetermine: "On ne peut pas le dire" }]
  ];
  /* Les réponses juridiques d'une mesure, identiques sur le comparateur, la fiche et la page juridique. */
  function droit(a, k) {
    var h = '<div class="droit"><p class="verdict">' + signe(k.cat) + "<strong>" + esc(etiquette(a, k)) + "</strong></p>";
    if (k.precision) h += '<p class="precision">' + esc(k.precision) + "</p>";
    h += "<dl>" + QUESTIONS.map(function (q) {
      var c = a[q[0]] || {}, s = sure(c.source_url), ar = sure(c.archive_url);
      if (q[0] === "delai_annonce_compatible" && !q[2][c.valeur] || !c.valeur) return "";
      var doute = !verifie(c) && (s || ["sans_objet", "aucun_identifie", "indetermine", "oui"].indexOf(c.valeur) < 0);
      return "<div><dt>" + q[1] + "</dt><dd><strong>" + esc(q[2][c.valeur] || c.valeur) + (doute ? ' <span class="doute">source à confirmer</span>' : "") + "</strong><span>" + esc(c.constat) + "</span>" +
        (c.fondement && c.fondement !== "Sans objet" ? '<span class="fondement">' + esc(c.fondement) + (s ? ' <a href="' + esc(s) + '" rel="noopener">Lire le texte</a>' : "") + (ar ? ' <a href="' + esc(ar) + '" rel="noopener">Archive</a>' : "") + "</span>" : "") + "</dd></div>";
    }).join("") + "</dl>";
    if (k.note) h += '<p class="dit-cand"><strong>' + (k.cat === "annonce" ? "Annoncé par le candidat :" : "Ce que dit le candidat :") + "</strong> " + esc(k.note) + "</p>";
    var r = a.revue_contradictoire; if (r && r.accord === false && r.note) h += '<details class="relecture"><summary>Modifié après relecture contradictoire</summary><p>' + esc(r.note) + "</p></details>";
    return h + "</div>";
  }

  /* Nombres en gras : règle mécanique, la même pour tous ; ni années, ni sigles (A69, G7, F-35), ni rangs (1er, 2e). */
  var NB = /\d+(?:[\s\u00a0\u202f.,]\d+)*(?:[\s\u00a0\u202f]?(?:%|Md€|M€|€|milliards?(?: d['’]euros)?|millions?(?: d['’]euros)?|euros))?/g;
  function chiffres(t) {
    t = String(t); var h = "", i = 0;
    t.replace(NB, function (m, pos) {
      var av = t.slice(Math.max(0, pos - 2), pos), ap = t.charAt(pos + m.length);
      if (/[A-Za-zÀ-ÿ]-?$/.test(av) || /[A-Za-zÀ-ÿ]/.test(ap) || /^(19|20)\d\d$/.test(m)) return m;
      h += esc(t.slice(i, pos)) + "<b>" + esc(m) + "</b>"; i = pos + m.length; return m;
    });
    return h + esc(t.slice(i));
  }

  var CANDS = ["arthaud", "attal", "branco", "collovati", "dupont-aignan", "egger", "glucksmann", "lepen", "lisnard", "mathieu", "melenchon", "mikolajczak", "mlekuz", "philippe", "philippot", "polony", "retailleau", "rohou", "villepin"];
  function chargerAnalyses() {
    return Promise.all(CANDS.map(function (c) {
      return fetch("data/faisabilite/" + c + ".json").then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; });
    })).then(function (l) { return [].concat.apply([], l); });
  }
  function copier(url, bouton) {
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { bouton.textContent = "Lien copié"; }, function () { window.prompt("Lien à copier :", url); });
  }
  window.Commun = { norm: norm, trouve: trouve, CATS: CATS, NOM: NOM, signe: signe, etiquette: etiquette, droit: droit, chiffres: chiffres, classer: classer, verifie: verifie, CANDS: CANDS, chargerAnalyses: chargerAnalyses, copier: copier };
})();
