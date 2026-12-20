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
    ["obstacle", "Condition lourde non évoquée par le candidat", "Exige de réviser la Constitution, de modifier ou contourner une règle européenne, ou se heurte à une décision du Conseil constitutionnel, sans que le candidat le présente ainsi."],
    ["annonce", "Réforme de la Constitution ou du droit européen annoncée", "Le candidat assume lui-même la révision constitutionnelle ou le changement de règle européenne."],
    ["debat", "Conformité débattue ou à confirmer", "Les juristes en débattent, ou le texte qui fonde la condition lourde n'a pas encore pu être relu."],
    ["imprecis", "Modalités non précisées", "La mesure est trop générale pour savoir quel texte serait nécessaire, ou dépend d'un accord avec d'autres États."],
    ["simple", "Décret, loi ou référendum prévu", "Applicable par décret, loi ordinaire, loi organique, loi de finances ou référendum de l'article 11 dans son champ."]
  ];
  var COURT = { obstacle: "Condition lourde non évoquée", annonce: "Réforme annoncée", debat: "Conformité débattue", imprecis: "Modalités non précisées", simple: "Décret ou loi" };
  function verifie(cr) { var v = ((cr || {}).confirmation || {}).verdict; return !!cr && cr.source_consultee === true && v !== "a_corriger"; }
  function classer(a, texteMesure) {
    var v = a.vehicule || {}, u = a.droit_ue || {}, o = a.obstacle_constitutionnel || {};
    var lourds = [], incertains = [];
    function lourd(cr, txt) { if (verifie(cr)) lourds.push(txt); else incertains.push(txt + " (source à confirmer)"); }
    if (v.valeur === "revision_constitutionnelle") lourd(v, "Nécessite une révision de la Constitution");
    if (v.valeur === "referendum_art11" && /constitution|constituante/i.test(texteMesure || "")) lourd(v, "Révision de la Constitution par l'article 11, procédure contestée");
    if (u.valeur === "renegociation_necessaire") lourd(u, "Nécessite une renégociation des règles européennes");
    if (u.valeur === "derogation_necessaire") lourd(u, "Nécessite une dérogation aux règles européennes");
    if (u.valeur === "incompatible_en_l_etat") lourd(u, "Contraire au droit de l'Union européenne en l'état");
    if (o.valeur === "jurisprudence_contraire") lourd(o, "Le Conseil constitutionnel a déjà censuré une disposition de même objet");
    if (lourds.length) {
      var an = a.annonce || {};
      if (a.precision_affichage) lourds.push(a.precision_affichage);
      return { cat: an.valeur === "oui" ? "annonce" : "obstacle", raisons: lourds, note: an.justification || null };
    }
    var r = incertains.slice();
    if (o.valeur === "debattu") r.push("Conformité à la Constitution débattue");
    if (r.length) return { cat: "debat", raisons: r };
    if (v.valeur === "indetermine") r.push("Le texte nécessaire dépend de modalités non précisées");
    if (v.valeur === "accord_international") r.push("Nécessite un accord avec d'autres États");
    if (u.valeur === "indetermine") r.push("Compatibilité européenne dépendant des modalités");
    if (r.length) return { cat: "imprecis", raisons: r };
    var t = { reglementaire: "décret ou arrêté", loi_ordinaire: "une loi ordinaire", loi_finances: "une loi de finances", loi_organique: "une loi organique", referendum_art11: "référendum (article 11)" }[v.valeur] || "une loi";
    return { cat: "simple", raisons: ["Applicable par " + t] };
  }
  var CANDS = ["attal", "glucksmann", "lepen", "lisnard", "melenchon", "philippe", "retailleau", "villepin"];
  function chargerAnalyses() {
    return Promise.all(CANDS.map(function (c) {
      return fetch("data/faisabilite/" + c + ".json").then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; });
    })).then(function (l) { return [].concat.apply([], l); });
  }
  function copier(url, bouton) {
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { bouton.textContent = "Lien copié"; }, function () { window.prompt("Lien à copier :", url); });
  }
  window.Commun = { norm: norm, trouve: trouve, CATS: CATS, COURT: COURT, classer: classer, verifie: verifie, CANDS: CANDS, chargerAnalyses: chargerAnalyses, copier: copier };
})();
