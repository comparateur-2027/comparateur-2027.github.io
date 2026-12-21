(function () {
  "use strict";

  var TYPES = {
    programme_officiel: "Programme officiel",
    discours: "Discours",
    interview: "Interview",
    presse_citation: "Presse (citation directe)",
    proposition_loi: "Proposition de loi"
  };
  var VIDE = "Pas de proposition identifiée à ce jour";
  var FILTRE_VIDE = "Aucune proposition ne correspond aux filtres";
  var MOTIF = { priorite_campagne: "Mise en avant par la campagne", annonce_campagne: "Annoncée par le candidat pendant la campagne", hors_selection: "Hors sélection" };
  var CIBLE = null;

  var donnees = null;
  var etat = { c: [], t: [], n: "tous", s: "", q: "" };
  var PHOTOS = {}, JUR = {}, ouverts = {}, toutOuvert = false;
  var mobile = window.matchMedia("(max-width: 700px)");

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function norm(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }
  function urlSure(u) {
    return typeof u === "string" && /^https?:\/\//i.test(u) ? u : null;
  }
  function dateFr(d) {
    if (!d) return "date inconnue";
    var p = String(d).split("-");
    if (p.length !== 3) return esc(d);
    var mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
    var j = parseInt(p[2], 10);
    return (j === 1 ? "1er" : j) + " " + mois[parseInt(p[1], 10) - 1] + " " + p[0];
  }

  /* ---------- URL <-> état ---------- */
  function lireUrl() {
    var p = new URLSearchParams(location.search);
    var idsC = donnees.candidats.map(function (c) { return c.id; });
    var idsT = donnees.themes.map(function (t) { return t.id; });
    etat.c = p.has("c") ? p.get("c").split(",").filter(function (x) { return idsC.indexOf(x) >= 0; }) : idsC.slice();
    etat.t = p.has("t") ? p.get("t").split(",").filter(function (x) { return idsT.indexOf(x) >= 0; }) : idsT.slice();
    var n = p.get("n");
    etat.n = n === "mesure" || n === "orientation" ? n : "tous";
    var s = p.get("s");
    etat.s = s && TYPES[s] ? s : "";
    etat.q = p.get("q") || "";
  }
  function ecrireUrl() {
    var p = new URLSearchParams();
    if (etat.c.length !== donnees.candidats.length) p.set("c", etat.c.join(","));
    if (etat.t.length !== donnees.themes.length) p.set("t", etat.t.join(","));
    if (etat.n !== "tous") p.set("n", etat.n);
    if (etat.s) p.set("s", etat.s);
    if (etat.q) p.set("q", etat.q);
    var qs = p.toString().replace(/%2C/g, ",");
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  }

  /* ---------- Filtres ---------- */
  function construireFiltres() {
    var lc = $("liste-candidats");
    lc.innerHTML = donnees.candidats.map(function (c) {
      return '<label><input type="checkbox" name="cand" value="' + esc(c.id) + '">' +
        '<span class="pastille" style="background:' + esc(c.couleur) + '" aria-hidden="true"></span>' +
        esc(c.nom) + "</label>";
    }).join("");
    var lt = $("liste-themes");
    lt.innerHTML = donnees.themes.map(function (t) {
      return '<label><input type="checkbox" name="theme" value="' + esc(t.id) + '">' + esc(t.libelle) + "</label>";
    }).join("");
    var sel = $("type-source");
    Object.keys(TYPES).forEach(function (k) {
      var o = document.createElement("option");
      o.value = k; o.textContent = TYPES[k];
      sel.appendChild(o);
    });

    lc.addEventListener("change", function () { etat.c = coches("cand"); maj(); });
    lt.addEventListener("change", function () { etat.t = coches("theme"); maj(); });
    $("cand-tout").addEventListener("click", function () { etat.c = donnees.candidats.map(function (c) { return c.id; }); synchroniser(); maj(); });
    $("cand-aucun").addEventListener("click", function () { etat.c = []; synchroniser(); maj(); });
    $("theme-tout").addEventListener("click", function () { etat.t = donnees.themes.map(function (t) { return t.id; }); synchroniser(); maj(); });
    $("theme-aucun").addEventListener("click", function () { etat.t = []; synchroniser(); maj(); });
    document.querySelectorAll('input[name="niveau"]').forEach(function (r) {
      r.addEventListener("change", function () { etat.n = r.value; maj(); });
    });
    sel.addEventListener("change", function () { etat.s = sel.value; maj(); });
    var minuterie;
    $("recherche").addEventListener("input", function (e) {
      clearTimeout(minuterie);
      minuterie = setTimeout(function () { etat.q = e.target.value.trim(); maj(); }, 200);
    });
  }
  function coches(nom) {
    return Array.prototype.map.call(document.querySelectorAll('input[name="' + nom + '"]:checked'), function (i) { return i.value; });
  }
  function synchroniser() {
    document.querySelectorAll('input[name="cand"]').forEach(function (i) { i.checked = etat.c.indexOf(i.value) >= 0; });
    document.querySelectorAll('input[name="theme"]').forEach(function (i) { i.checked = etat.t.indexOf(i.value) >= 0; });
    document.querySelectorAll('input[name="niveau"]').forEach(function (i) { i.checked = i.value === etat.n; });
    $("type-source").value = etat.s;
    $("recherche").value = etat.q;
  }

  /* ---------- Rendu ---------- */
  function correspond(p) {
    if (etat.n !== "tous" && p.niveau !== etat.n) return false;
    if (etat.s && p.type_source !== etat.s) return false;
    if (etat.q) {
      if (!Commun.trouve([p.texte, p.chiffrage, p.source_titre, p.porte_parole].join(" "), etat.q)) return false;
    }
    return true;
  }

  function badgeProgramme(c) {
    if (c.programme_publie && c.date_programme) {
      var lien = urlSure(c.url_programme);
      var txt = "Programme complet publié le " + dateFr(c.date_programme);
      return '<span class="badge-prog">' + (lien ? '<a href="' + esc(lien) + '" rel="noopener">' + txt + "</a>" : txt) + "</span>";
    }
    var partiel = urlSure(c.url_programme);
    return '<span class="badge-prog">Programme complet pas encore publié' +
      (partiel ? ' · <a href="' + esc(partiel) + '" rel="noopener">programme partiel en ligne</a>' : "") + "</span>";
  }

  function carte(p, c) {
    var src = urlSure(p.source_url);
    var arc = urlSure(p.archive_url);
    var h = '<article class="prop" id="p-' + esc(p.id) + '" tabindex="-1" style="--c:' + esc(c.couleur) + '">';
    h += '<div class="badges">';
    h += '<span class="badge ' + (p.niveau === "mesure" ? "mesure" : "orientation") + '">' + (p.niveau === "mesure" ? "Mesure" : "Orientation") + "</span>";
    h += '<span class="badge type">' + esc(TYPES[p.type_source] || p.type_source) + "</span>";
    h += p.verifie ? '<span class="verifie" title="Relue par le vérificateur indépendant"><span aria-hidden="true">✓</span> Vérifiée</span>'
      : '<span class="non-verifie" title="La correspondance avec la source n\'a pas encore été relue par le vérificateur indépendant">Pas encore relue</span>';
    h += "</div>";
    h += "<p>" + esc(p.texte) + "</p>";
    if (MOTIF[p.motif_selection]) h += '<p class="motif-sel">' + MOTIF[p.motif_selection] + "</p>";
    if (p.chiffrage) h += '<p class="chiffrage"><strong>Chiffrage annoncé :</strong> ' + esc(p.chiffrage) + "</p>";
    h += '<div class="details">';
    h += "<span>" + dateFr(p.date) + "</span>";
    if (p.porte_parole) h += "<span>Porte-parole : " + esc(p.porte_parole) + "</span>";
    h += src ? '<a href="' + esc(src) + '" rel="noopener" title="' + esc(p.source_titre) + '">Source<span class="sr-only"> : ' + esc(p.source_titre) + "</span></a>" : "<span>Source indisponible</span>";
    h += arc ? '<a href="' + esc(arc) + '" rel="noopener">Archive<span class="sr-only"> de la source</span></a>' : '<span title="' + esc(p.archive_note || "") + '">Archive indisponible</span>';
    h += '<button type="button" class="copier-lien" data-id="' + esc(p.id) + '">Copier le lien</button>';
    h += "</div>";
    var j = JUR[p.id];
    if (j) h += '<a class="jur-lien" href="faisabilite.html#m=' + encodeURIComponent(p.id) + '"><span class="pastille-jur k-' + j.cat + '" aria-hidden="true"></span>Faisabilité juridique : ' + esc(Commun.COURT[j.cat]) + "</a>";
    if (p.historique && p.historique.length) {
      h += '<details class="historique"><summary>Positions antérieures (' + p.historique.length + ")</summary><ul>";
      p.historique.forEach(function (v) {
        var s2 = urlSure(v.source_url), a2 = urlSure(v.archive_url);
        h += "<li>" + dateFr(v.date) + " : " + esc(v.texte) +
          (s2 ? ' <a href="' + esc(s2) + '" rel="noopener">source</a>' : "") +
          (a2 ? ' <a href="' + esc(a2) + '" rel="noopener">archive</a>' : "") + "</li>";
      });
      h += "</ul></details>";
    }
    return h + "</article>";
  }

  function themeOuvert(t) {
    if (toutOuvert || ouverts[t.id]) return true;
    if (ouverts[t.id] === false) return false;
    return !!(etat.q || etat.t.length < donnees.themes.length || etat.c.length <= 3);
  }

  function cellule(c, t) {
    var toutes = donnees.propositions.filter(function (p) { return p.candidat === c.id && p.theme_principal === t.id; });
    var retenues = toutes.filter(function (p) { return p.selection !== "reserve"; });
    var reserve = toutes.filter(function (p) { return p.selection === "reserve"; });
    var visibles = retenues.filter(correspond), resVis = reserve.filter(correspond);
    // Règle d'affichage : les propositions vérifiées d'abord ; l'ordre d'origine est conservé à l'intérieur de chaque groupe (tri stable).
    visibles.sort(function (a, b) { return (b.verifie ? 1 : 0) - (a.verifie ? 1 : 0); });
    var h = '<div class="cellule" role="group" aria-label="' + esc(c.nom + " – " + t.libelle) + '">';
    h += '<div class="nom-cellule" style="--c:' + esc(c.couleur) + '">' + esc(c.nom) + "</div>";
    if (!toutes.length) h += '<p class="vide">' + VIDE + "</p>";
    else if (!visibles.length && !resVis.length) h += '<p class="vide">' + FILTRE_VIDE + "</p>";
    else if (!visibles.length) h += '<p class="vide">' + (retenues.length ? FILTRE_VIDE : "Aucune priorité affichée par la campagne sur ce thème") + "</p>";
    h += visibles.map(function (p) { return carte(p, c); }).join("");
    if (resVis.length) {
      var ouvrir = !retenues.length || !!etat.q || resVis.some(function (p) { return CIBLE === p.id; });
      h += '<details class="reserve"' + (ouvrir ? " open" : "") + '><summary>+ ' + resVis.length + " autre" + (resVis.length > 1 ? "s propositions recensées" : " proposition recensée") + "</summary>" +
        '<p class="reserve-note">Hors sélection : ' + (resVis.length > 1 ? "ces propositions ne figurent" : "cette proposition ne figure") + ' pas parmi les priorités affichées par la campagne. <a href="methode.html#selection">Pourquoi ?</a></p>' +
        resVis.map(function (p) { return carte(p, c).replace('class="prop"', 'class="prop prop-reserve"'); }).join("") + "</details>";
    }
    return { html: h + "</div>", n: visibles.length };
  }

  function rendre() {
    var cands = donnees.candidats.filter(function (c) { return etat.c.indexOf(c.id) >= 0; });
    var themes = donnees.themes.filter(function (t) { return etat.t.indexOf(t.id) >= 0; });
    var g = $("grille");
    majMenu(cands);
    if (!cands.length || !themes.length) {
      g.style.setProperty("--n", 1);
      g.innerHTML = '<p class="aucun">' + (!cands.length ? "Cochez au moins un candidat." : "Cochez au moins un thème.") + "</p>";
      $("etat").textContent = ""; $("sommaire").innerHTML = "";
      return;
    }
    var pile = mobile.matches;
    g.classList.toggle("pile", pile);
    g.style.setProperty("--n", pile ? 1 : cands.length);
    var html = pile ? "" : cands.map(function (c) {
      return '<div class="entete-cand" style="background:' + esc(c.couleur) + '"><h2>' + esc(c.nom) + '</h2><div class="parti">' + esc(c.parti) + "</div>" + badgeProgramme(c) + "</div>";
    }).join("");
    var total = 0, som = [];
    themes.forEach(function (t) {
      var cells = cands.map(function (c) { return cellule(c, t); });
      var n = cells.reduce(function (s, x) { return s + x.n; }, 0);
      total += n;
      var ouv = themeOuvert(t);
      som.push('<a href="#theme-' + esc(t.id) + '" data-theme="' + esc(t.id) + '">' + esc(t.libelle) + " <small>" + n + "</small></a>");
      html += '<h3 class="titre-theme" id="theme-' + esc(t.id) + '"><button type="button" class="bascule-theme" data-theme="' + esc(t.id) + '" aria-expanded="' + ouv + '"><span>' + esc(t.libelle) + "</span> <small>" + n + " proposition" + (n > 1 ? "s" : "") + "</small></button></h3>";
      if (ouv) html += cells.map(function (x) { return x.html; }).join("");
    });
    g.innerHTML = html;
    $("sommaire").innerHTML = '<span class="sommaire-titre">Aller au thème :</span> ' + som.join("") +
      ' <button type="button" id="tout-ouvrir">' + (toutOuvert ? "Tout replier" : "Tout déplier") + "</button>";
    $("etat").textContent = total + " proposition" + (total > 1 ? "s" : "") + " · " + cands.length + " candidat" + (cands.length > 1 ? "s" : "") + " · " + themes.length + " thème" + (themes.length > 1 ? "s" : "") +
      (themes.some(function (t) { return !themeOuvert(t); }) ? " · cliquez sur un thème pour le déplier" : "");
    document.querySelectorAll(".cartouche").forEach(function (el) { el.classList.toggle("choisi", etat.c.length < donnees.candidats.length && etat.c.indexOf(el.dataset.cand) >= 0); });
  }

  function majMenu(cands) {
    var m = $("menu-faisabilite"); if (!m) return;
    var h = new URLSearchParams();
    if (cands.length === 1) h.set("c", cands[0].id);
    if (etat.t.length === 1) h.set("t", etat.t[0]);
    m.href = "faisabilite.html" + (h.toString() ? "#" + h.toString() : "");
  }

  function cartouches() {
    var nb = {}; donnees.propositions.forEach(function (p) { nb[p.candidat] = (nb[p.candidat] || 0) + 1; });
    $("cartouches").innerHTML = donnees.candidats.map(function (c) {
      var ph = PHOTOS[c.id];
      var photo = ph ? '<img src="' + esc(ph.fichier) + '" alt="Portrait de ' + esc(c.nom) + '" width="72" height="72" loading="lazy">' :
        '<span class="initiales" aria-hidden="true">' + esc(c.nom.split(" ").map(function (m) { return m[0]; }).join("").slice(0, 2)) + "</span>";
      return '<article class="cartouche" data-cand="' + esc(c.id) + '" style="--c:' + esc(c.couleur) + '">' +
        '<div class="photo">' + photo + "</div><div class=\"infos\"><h3><a href=\"candidat.html?c=" + esc(c.id) + "\">" + esc(c.nom) + "</a></h3>" +
        '<div class="parti">' + esc(c.parti) + "</div>" +
        '<div class="statut">' + (c.programme_publie ? "Programme complet publié le " + dateFr(c.date_programme) : "Programme complet pas encore publié") + "</div>" +
        '<div class="compte">' + (nb[c.id] || 0) + " propositions recensées</div>" +
        '<div class="actions"><button type="button" class="voir-cand" data-cand="' + esc(c.id) + '">Ses propositions</button>' +
        '<a href="candidat.html?c=' + esc(c.id) + '">Sa fiche</a><a href="faisabilite.html#c=' + esc(c.id) + '">Faisabilité juridique</a></div>' +
        (ph ? '<div class="credit"><a href="' + esc(ph.page) + '" rel="noopener">Photo</a> ' + esc(ph.annee) + " : " + esc(ph.auteur) + ", " + esc(ph.licence) + "</div>" : "") +
        "</div></article>";
    }).join("");
    $("cartouches").addEventListener("click", function (e) {
      var b = e.target.closest(".voir-cand"); if (!b) return;
      etat.c = [b.dataset.cand]; etat.t = donnees.themes.map(function (t) { return t.id; });
      synchroniser(); maj(); $("comparaison").scrollIntoView({ behavior: "smooth" });
    });
    var opts = donnees.candidats.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.nom) + "</option>"; }).join("");
    $("cmp-a").innerHTML = opts; $("cmp-b").innerHTML = opts; $("cmp-b").selectedIndex = 1;
    $("comparer").addEventListener("submit", function (e) {
      e.preventDefault();
      var a = $("cmp-a").value, b = $("cmp-b").value;
      etat.c = a === b ? [a] : donnees.candidats.map(function (c) { return c.id; }).filter(function (x) { return x === a || x === b; });
      synchroniser(); maj(); $("comparaison").scrollIntoView({ behavior: "smooth" });
    });
  }

  function interactions() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".bascule-theme");
      if (b) { var id = b.dataset.theme; ouverts[id] = b.getAttribute("aria-expanded") !== "true"; rendre(); var nb = document.querySelector('.bascule-theme[data-theme="' + id + '"]'); if (nb) nb.focus(); return; }
      var s = e.target.closest("#sommaire a");
      if (s) { ouverts[s.dataset.theme] = true; rendre(); return; }
      if (e.target.id === "tout-ouvrir") { toutOuvert = !toutOuvert; ouverts = {}; rendre(); return; }
      var c = e.target.closest(".copier-lien");
      if (c) Commun.copier(location.origin + location.pathname + "#p=" + encodeURIComponent(c.dataset.id), c);
    });
    mobile.addEventListener("change", rendre);
  }

  function allerProposition() {
    var m = location.hash.match(/^#p=(.+)$/); if (!m) return;
    var id = decodeURIComponent(m[1]), p = donnees.propositions.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    ouverts[p.theme_principal] = true; CIBLE = id; rendre(); CIBLE = null;
    var el = document.getElementById("p-" + id); if (el) { el.scrollIntoView(); el.focus({ preventScroll: true }); }
  }

  function maj() { ecrireUrl(); rendre(); }

  function cleTri(c) {
    return norm(c.nom_famille || c.nom.split(" ").slice(-1)[0]);
  }

  Promise.all([fetch("data/programmes.json", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }), Commun.chargerAnalyses(), fetch("data/photos.json").then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })])
    .then(function (res) {
      var d = res[0]; PHOTOS = res[2] || {};
      var textes = {}; d.propositions.forEach(function (p) { textes[p.id] = p.texte; });
      res[1].forEach(function (a) { if (textes[a.proposition]) JUR[a.proposition] = Commun.classer(a, textes[a.proposition]); });
      donnees = d;
      donnees.candidats.sort(function (a, b) { return cleTri(a).localeCompare(cleTri(b), "fr"); });
      $("maj").textContent = dateFr(d.maj);
      if (window.matchMedia("(max-width: 700px)").matches) $("filtres").removeAttribute("open");
      construireFiltres();
      lireUrl();
      synchroniser();
      cartouches();
      interactions();
      rendre();
      allerProposition();
      window.addEventListener("hashchange", allerProposition);
    })
    .catch(function (e) {
      $("grille").innerHTML = '<p class="aucun">Impossible de charger les données (' + esc(e.message) + "). Si vous ouvrez le fichier en local, lancez <code>python3 -m http.server</code>.</p>";
    });
})();
