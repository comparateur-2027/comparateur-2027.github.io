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

  var donnees = null;
  var etat = { c: [], t: [], n: "tous", s: "", q: "" };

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
      var h = norm([p.texte, p.chiffrage, p.source_titre, p.porte_parole].join(" "));
      var mots = norm(etat.q).split(/\s+/).filter(Boolean);
      for (var i = 0; i < mots.length; i++) if (h.indexOf(mots[i]) < 0) return false;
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
    var h = '<article class="prop" style="--c:' + esc(c.couleur) + '">';
    h += '<div class="badges">';
    h += '<span class="badge ' + (p.niveau === "mesure" ? "mesure" : "orientation") + '">' + (p.niveau === "mesure" ? "Mesure" : "Orientation") + "</span>";
    h += '<span class="badge type">' + esc(TYPES[p.type_source] || p.type_source) + "</span>";
    if (p.verifie) h += '<span class="verifie" title="Relue par le vérificateur indépendant"><span aria-hidden="true">✓</span> Vérifiée</span>';
    h += "</div>";
    h += "<p>" + esc(p.texte) + "</p>";
    if (p.chiffrage) h += '<p class="chiffrage"><strong>Chiffrage annoncé :</strong> ' + esc(p.chiffrage) + "</p>";
    h += '<div class="details">';
    h += "<span>" + dateFr(p.date) + "</span>";
    if (p.porte_parole) h += "<span>Porte-parole : " + esc(p.porte_parole) + "</span>";
    h += src ? '<a href="' + esc(src) + '" rel="noopener" title="' + esc(p.source_titre) + '">Source<span class="sr-only"> : ' + esc(p.source_titre) + "</span></a>" : "<span>Source indisponible</span>";
    h += arc ? '<a href="' + esc(arc) + '" rel="noopener">Archive<span class="sr-only"> de la source</span></a>' : '<span title="' + esc(p.archive_note || "") + '">Archive indisponible</span>';
    h += "</div>";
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

  function rendre() {
    var cands = donnees.candidats.filter(function (c) { return etat.c.indexOf(c.id) >= 0; });
    var themes = donnees.themes.filter(function (t) { return etat.t.indexOf(t.id) >= 0; });
    var g = $("grille");
    if (!cands.length || !themes.length) {
      g.style.setProperty("--n", 1);
      g.innerHTML = '<p class="aucun">' + (!cands.length ? "Cochez au moins un candidat." : "Cochez au moins un thème.") + "</p>";
      $("etat").textContent = "";
      return;
    }
    g.style.setProperty("--n", cands.length);
    var html = cands.map(function (c) {
      return '<div class="entete-cand" style="background:' + esc(c.couleur) + '"><h2>' + esc(c.nom) + '</h2><div class="parti">' + esc(c.parti) + "</div>" + badgeProgramme(c) + "</div>";
    }).join("");
    var total = 0;
    themes.forEach(function (t) {
      html += '<h3 class="titre-theme" id="theme-' + esc(t.id) + '"><span>' + esc(t.libelle) + "</span></h3>";
      cands.forEach(function (c) {
        var toutes = donnees.propositions.filter(function (p) { return p.candidat === c.id && p.theme_principal === t.id; });
        var visibles = toutes.filter(correspond);
        // Règle d'affichage : les propositions vérifiées d'abord ; l'ordre d'origine est conservé à l'intérieur de chaque groupe (tri stable).
        visibles.sort(function (a, b) { return (b.verifie ? 1 : 0) - (a.verifie ? 1 : 0); });
        total += visibles.length;
        html += '<div class="cellule" role="group" aria-label="' + esc(c.nom + " – " + t.libelle) + '">';
        if (!toutes.length) html += '<p class="vide">' + VIDE + "</p>";
        else if (!visibles.length) html += '<p class="vide">' + FILTRE_VIDE + "</p>";
        else html += visibles.map(function (p) { return carte(p, c); }).join("");
        html += "</div>";
      });
    });
    g.innerHTML = html;
    $("etat").textContent = total + " proposition" + (total > 1 ? "s" : "") + " affichée" + (total > 1 ? "s" : "") +
      " · " + cands.length + " candidat" + (cands.length > 1 ? "s" : "") + " · " + themes.length + " thème" + (themes.length > 1 ? "s" : "");
  }

  function maj() { ecrireUrl(); rendre(); }

  function cleTri(c) {
    return norm(c.nom_famille || c.nom.split(" ").slice(-1)[0]);
  }

  fetch("data/programmes.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) {
      donnees = d;
      donnees.candidats.sort(function (a, b) { return cleTri(a).localeCompare(cleTri(b), "fr"); });
      $("maj").textContent = dateFr(d.maj);
      if (window.matchMedia("(max-width: 700px)").matches) $("filtres").removeAttribute("open");
      construireFiltres();
      lireUrl();
      synchroniser();
      rendre();
    })
    .catch(function (e) {
      $("grille").innerHTML = '<p class="aucun">Impossible de charger les données (' + esc(e.message) + "). Si vous ouvrez le fichier en local, lancez <code>python3 -m http.server</code>.</p>";
    });
})();
