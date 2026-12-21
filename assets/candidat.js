/* Fiche candidat : rassemble, sans texte rédigé, les données du comparateur et la faisabilité juridique. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function sure(u) { return /^https?:\/\//.test(u || "") ? u : null; }
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  function dateLongue(d) { if (!d) return ""; var p = d.split("-"); return (+p[2] === 1 ? "1er" : +p[2]) + " " + MOIS[+p[1] - 1] + " " + p[0]; }
  function pluriel(n, s, p) { return n + " " + (n > 1 ? (p || s + "s") : s); }
  var TYPES = { programme_officiel: ["programme officiel", "programme officiel"], discours: ["discours", "discours"], interview: ["interview", "interviews"], presse_citation: ["citation dans la presse", "citations dans la presse"] };

  var D, PH, ANA, TOT, AR, CA = {};

  function identite(c, props) {
    var ph = PH[c.id];
    document.querySelector(".fc-identite").style.setProperty("--c", c.couleur);
    $("fc-photo").innerHTML = ph ? '<img src="' + esc(ph.fichier) + '" alt="Portrait de ' + esc(c.nom) + '" width="128" height="128">' :
      '<span class="initiales" aria-hidden="true">' + esc(c.nom.split(" ").map(function (m) { return m[0]; }).join("").slice(0, 2)) + "</span>";
    $("fc-parti").textContent = c.parti || "";
    var mes = props.filter(function (p) { return p.niveau === "mesure"; }).length;
    var f = [];
    f.push(["Candidature", "déclarée le " + esc(dateLongue(c.date_candidature)) + (sure(c.source_candidature) ? ' (<a href="' + esc(c.source_candidature) + '" rel="noopener">source</a>)' : "")]);
    f.push(["Programme", c.programme_publie
      ? "programme complet publié le " + esc(dateLongue(c.date_programme)) + (sure(c.url_programme) ? ' (<a href="' + esc(c.url_programme) + '" rel="noopener">lire le programme</a>)' : "")
      : "programme complet pas encore publié ; propositions recensées dans ses discours, interviews et déclarations" + (sure(c.url_programme) ? ' (<a href="' + esc(c.url_programme) + '" rel="noopener">site du candidat</a>)' : "")]);
    f.push(["Propositions recensées", pluriel(props.length, "proposition") + " : " + pluriel(mes, "mesure précise", "mesures précises") + ", " + pluriel(props.length - mes, "orientation générale", "orientations générales")]);
    var t = TOT[c.id], nProg = props.filter(function (p) { return p.type_source === "programme_officiel"; }).length;
    f.push(["Taille du programme", t
      ? (t.environ ? "environ " : "") + t.total.toLocaleString("fr-FR") + " " + esc(t.unite) + " (" + esc(t.origine) + (sure(t.source_url) ? ', <a href="' + esc(t.source_url) + '" rel="noopener">source</a>' : "") + ") : le comparateur en reprend " + nProg + ", soit " + Math.max(1, Math.round(100 * nProg / t.total)) + " %" + (props.length > nProg ? (props.length - nProg > 1 ? " ; ses " + (props.length - nProg) + " autres propositions recensées viennent" : " ; son autre proposition recensée vient") + " de discours, d'interviews ou de la presse" : "")
      : "pas de total : le programme complet n'est pas encore publié"]);
    $("fc-faits").innerHTML = f.map(function (x) { return "<dt>" + x[0] + "</dt><dd>" + x[1] + "</dd>"; }).join("");
    $("fc-credit").innerHTML = ph ? '<a href="' + esc(ph.page) + '" rel="noopener">Photo</a> ' + esc(ph.annee) + " : " + esc(ph.auteur) + ", " + esc(ph.licence) : "";
  }

  var MOTIF = { priorite_campagne: "mise en avant par la campagne", annonce_campagne: "annoncée par le candidat pendant la campagne", selection_provisoire: "sélection provisoire", hors_selection: "hors sélection" };
  function ligneProp(p, K) {
    var j = K[p.id];
    var meta = [dateLongue(p.date), (TYPES[p.type_source] || [""])[0]];
    return '<li><span class="niv ' + p.niveau + '">' + (p.niveau === "mesure" ? "mesure" : "orientation") + "</span>" + esc(p.texte) +
      (MOTIF[p.motif_selection] && p.selection !== "reserve" ? '<span class="motif-fc">' + MOTIF[p.motif_selection] + "</span>" : "") +
      '<span class="meta-p">' + esc(meta.filter(Boolean).join(" · ")) +
      (sure(p.source_url) ? ' · <a href="' + esc(p.source_url) + '" rel="noopener">source</a>' : "") +
      ' · <a href="index.html#p=' + encodeURIComponent(p.id) + '">dans le comparateur</a>' +
      (j ? ' · <a href="faisabilite.html#m=' + encodeURIComponent(p.id) + '"><span class="pastille-jur k-' + j.cat + '" aria-hidden="true"></span> ' + esc(Commun.COURT[j.cat]) + "</a>" : "") +
      (p.verifie ? "" : " · pas encore relue") + (p.historique && p.historique.length ? " · modifiée depuis son premier recensement" : "") + "</span></li>";
  }
  function propositions(c, props, K) {
    var src = {}; props.forEach(function (p) { src[p.type_source] = (src[p.type_source] || 0) + 1; });
    var ret = props.filter(function (p) { return p.selection !== "reserve"; }).length, res = props.length - ret;
    $("fc-prop-resume").innerHTML = (c.programme_publie
      ? "Le comparateur affiche au plus 6 propositions par thème, choisies par la même règle pour tous : d'abord les mesures que la campagne désigne elle-même comme prioritaires, puis celles que le candidat a annoncées lui-même ; on ne complète pas au-delà. "
      : c.date_programme ? "Son programme est publié en partie : la règle commune est appliquée à cette première partie (au plus 6 propositions par thème, choisies d'abord parmi celles que la campagne désigne comme prioritaires) et le sera de nouveau à la publication de la suite. "
      : "Son programme complet n'est pas encore publié : la sélection est provisoire, tirée de ses déclarations de campagne (au plus 6 par thème). La règle commune lui sera appliquée dès la publication. ") +
      "<strong>" + pluriel(ret, "proposition retenue", "propositions retenues") + "</strong>" + (res ? ", " + pluriel(res, "autre proposition recensée", "autres propositions recensées") + " hors sélection, consultables dans chaque thème" : "") +
      '. <a href="methode.html#selection">Pourquoi ces propositions ?</a>';
    $("fc-sources").textContent = "Origine des propositions : " + Object.keys(TYPES).filter(function (k) { return src[k]; }).map(function (k) { return TYPES[k][1] + " " + src[k]; }).join(" · ") + ".";
    var blocs = "";
    D.themes.forEach(function (t) {
      var l = props.filter(function (p) { return p.theme_principal === t.id; });
      var r = l.filter(function (p) { return p.selection !== "reserve"; }), h = l.filter(function (p) { return p.selection === "reserve"; });
      if (!l.length) { blocs += '<p class="fc-theme fc-theme-vide">' + esc(t.libelle) + "<small>aucune proposition recensée</small></p>"; return; }
      blocs += '<details class="fc-theme"><summary>' + esc(t.libelle) + "<small>" + pluriel(r.length, "retenue") + (h.length ? " · " + h.length + " hors sélection" : "") + "</small></summary>" +
        (r.length ? "<ol>" + r.map(function (p) { return ligneProp(p, K); }).join("") + "</ol>" : '<p class="aide">Aucune priorité affichée par la campagne sur ce thème.</p>') +
        (h.length ? '<p class="fc-hors">Hors sélection <small>(ne figurent pas parmi les priorités affichées par la campagne)</small></p><ol class="fc-reserve">' + h.map(function (p) { return ligneProp(p, K); }).join("") + "</ol>" : "") +
        "</details>";
    });
    $("fc-themes").innerHTML = blocs;
    $("fc-lien-comparateur").href = "index.html?c=" + encodeURIComponent(c.id);
  }

  function juridique(c, props, K) {
    var l = props.filter(function (p) { return K[p.id] && p.selection !== "reserve"; });
    if (!l.length) { $("fc-juridique").hidden = true; return; }
    $("fc-juridique").hidden = false;
    var n = {}; Commun.CATS.forEach(function (x) { n[x[0]] = 0; }); l.forEach(function (p) { n[K[p.id].cat]++; });
    var pc = function (k) { return Math.round(100 * n[k] / l.length); };
    $("fc-jur-resume").textContent = pluriel(l.length, "mesure analysée", "mesures analysées") + " sur " + pluriel(props.filter(function (p) { return p.selection !== "reserve"; }).length, "proposition retenue", "propositions retenues") + " (les orientations générales ne sont pas analysées)." + (c.programme_publie ? "" : " Programme partiel : chiffres provisoires.");
    $("fc-barre").innerHTML = Commun.CATS.map(function (x) { var k = x[0]; return n[k] ? '<span class="k-' + k + '" style="flex:' + n[k] + '">' + (pc(k) >= 9 ? pc(k) + " %" : "") + "</span>" : ""; }).join("");
    $("fc-jur-detail").innerHTML = Commun.CATS.map(function (x) {
      return '<li><span class="pastille-jur k-' + x[0] + '" aria-hidden="true"></span><span><strong>' + n[x[0]] + "</strong> · " + esc(x[1]) + "</span></li>";
    }).join("");
    $("fc-lien-jur").href = "faisabilite.html#c=" + encodeURIComponent(c.id);
  }

  function suivi(c, props) {
    var dates = props.map(function (p) { return p.date; }).filter(Boolean).sort();
    var modif = props.filter(function (p) { return p.historique && p.historique.length; });
    var nonRelues = props.filter(function (p) { return !p.verifie; }).length;
    var h = [];
    if (dates.length) h.push("Propositions datées du " + dateLongue(dates[0]) + " au " + dateLongue(dates[dates.length - 1]) + ".");
    h.push(modif.length ? pluriel(modif.length, "proposition modifiée", "propositions modifiées") + " depuis leur premier recensement (l'ancienne version reste visible dans le comparateur) :" + "<ul>" + modif.map(function (p) { var t = p.texte.length > 90 ? p.texte.slice(0, 90).replace(/\s\S*$/, "") + "…" : p.texte; return '<li><a href="index.html#p=' + encodeURIComponent(p.id) + '">« ' + esc(t) + " »</a></li>"; }).join("") + "</ul>" : "Aucune proposition modifiée depuis son premier recensement.");
    h.push(nonRelues ? pluriel(nonRelues, "proposition", "propositions") + " pas encore relue" + (nonRelues > 1 ? "s" : "") + " par la vérification indépendante." : "Toutes ses propositions ont été relues par la vérification indépendante.");
    h.push("Données à jour au " + dateLongue(D.maj) + " ; mises à jour chaque semaine (<a href=\"https://github.com/comparateur-2027/comparateur-2027.github.io/tree/main/data/changelog\" rel=\"noopener\">journal des mises à jour</a>).");
    $("fc-hist").innerHTML = h.map(function (x) { return "<li>" + x + "</li>"; }).join("");
  }

  function afficher(id, defiler) {
    var c = CA[id];
    if (!c) { c = D.candidats[0]; $("fc-etat").textContent = "Candidat inconnu : fiche de " + c.nom + " affichée."; } else $("fc-etat").textContent = "";
    var props = D.propositions.filter(function (p) { return p.candidat === c.id; });
    var K = {}; ANA.forEach(function (a) { var p = D.propositions.filter(function (q) { return q.id === a.proposition; })[0]; if (p && p.candidat === c.id) K[p.id] = Commun.classer(a, p.texte); });
    document.title = c.nom + " : fiche candidat – Présidentielle 2027";
    $("fc-titre").textContent = c.nom;
    $("fc-cand").value = c.id;
    identite(c, props); propositions(c, props, K); juridique(c, props, K); Arcom.fiche(AR, c); suivi(c, props);
    ["fc-identite", "fc-propositions", "fc-historique"].forEach(function (x) { $(x).hidden = false; });
    if (defiler) window.scrollTo(0, 0);
  }

  function json(u) { return fetch(u).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  Promise.all([json("data/programmes.json"), json("data/photos.json"), Commun.chargerAnalyses(), json("data/programmes_totaux.json"), json("data/arcom.json")]).then(function (l) {
    if (!l[0]) { $("fc-etat").textContent = "Les données n'ont pas pu être chargées."; return; }
    D = l[0]; PH = l[1] || {}; ANA = l[2] || []; TOT = l[3] || {}; AR = l[4];
    D.candidats.forEach(function (c) { CA[c.id] = c; });
    $("fc-cand").innerHTML = D.candidats.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.nom) + "</option>"; }).join("");
    $("fc-cand").addEventListener("change", function () {
      history.pushState(null, "", location.pathname + "?c=" + encodeURIComponent(this.value)); afficher(this.value, true);
    });
    window.addEventListener("popstate", function () { afficher(new URLSearchParams(location.search).get("c"), true); });
    afficher(new URLSearchParams(location.search).get("c") || D.candidats[0].id, false);
  });
})();
