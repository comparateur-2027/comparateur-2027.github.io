/* Comparateur : accueil, page d'un thème, recherche, face-à-face de 2 à 4 candidats. Une adresse par vue (après le #). */
(function () {
  "use strict";
  var M = window.Mesures, esc = M.esc, D, CA = {}, TH = {}, MAX = 4, niveau = "tous", garder = null;
  var vue = document.getElementById("vue"), champ = document.getElementById("q");

  function params() { var o = {}; location.hash.replace(/^#/, "").split("&").forEach(function (kv) { if (!kv) return; var i = kv.indexOf("="), d = function (s) { try { return decodeURIComponent(s.replace(/\+/g, " ")); } catch (e) { return s; } }; o[d(i < 0 ? kv : kv.slice(0, i))] = i < 0 ? "" : d(kv.slice(i + 1)); }); return o; }
  function props(cand, theme) { return D.propositions.filter(function (p) { return p.candidat === cand && (!theme || p.theme_principal === theme) && (niveau === "tous" || p.niveau === niveau); }); }
  function pluriel(n, s, p) { return n + " " + (n > 1 ? p || s + "s" : s); }
  function titre(t) { document.title = (t ? t + " – " : "") + "Comparateur des programmes – Présidentielle 2027"; }

  function onglets(actif, base) {
    return '<nav class="onglets" aria-label="Thèmes"><ul>' + D.themes.map(function (t) { return '<li><a href="#' + (base || "theme=") + t.id + '"' + (t.id === actif ? ' aria-current="page"' : "") + ">" + esc(t.libelle) + "</a></li>"; }).join("") + "</ul></nav>";
  }
  function choixNiveau() {
    return '<label class="choix-niveau">Afficher <select id="niveau">' + [["tous", "mesures et orientations"], ["mesure", "mesures précises seulement"], ["orientation", "orientations seulement"]].map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === niveau ? " selected" : "") + ">" + x[1] + "</option>"; }).join("") + "</select></label>";
  }

  function centrer() { var on = vue.querySelector(".onglets [aria-current]"); if (on) { var u = on.closest("ul"); u.scrollLeft = on.offsetLeft - u.offsetLeft - 20; } }

  function accueil() {
    titre("");
    var h = '<section aria-labelledby="t-themes"><h2 id="t-themes">Choisir un thème</h2><ul class="tuiles">' + D.themes.map(function (t) { return '<li><a href="#theme=' + t.id + '">' + esc(t.libelle) + "</a></li>"; }).join("") + "</ul></section>";
    h += '<section class="appel-comparer" aria-labelledby="t-cmp"><div><h2 id="t-cmp">Face à face</h2><p>Mettez deux candidats face à face, thème par thème. Vous pouvez en ajouter jusqu\'à ' + MAX + '.</p></div><a class="bouton" href="#comparer">Choisir les candidats</a></section>';
    h += '<section aria-labelledby="t-cands"><h2 id="t-cands">Les candidats</h2><p class="aide">Par ordre alphabétique. Cliquez sur un nom pour ouvrir sa fiche.</p><ul class="cands">' + D.candidats.map(function (c) {
      return '<li class="cand" style="--c:' + esc(c.couleur) + '">' + M.entete(c) + '<span class="statut">' + M.statut(c) + '</span><span class="credit">' + M.credit(c) + "</span></li>";
    }).join("") + "</ul>";
    h += '<p class="note-candidats">' + D.candidats.length + ' candidats déclarés ayant publié un programme, même partiel, ou dont les propositions sont suivies en attendant leur programme. La liste sera revue à la publication de la liste officielle par le Conseil constitutionnel. <a href="methode.html#candidats">Pourquoi ces candidats ?</a></p></section>';
    vue.innerHTML = h + document.getElementById("mode-emploi").innerHTML;
  }

  function pageTheme(id, cible) {
    titre(TH[id]);
    var avec = [], sans = [];
    D.candidats.forEach(function (c) { var l = props(c.id, id); if (l.length) avec.push([c, l]); else sans.push(esc(c.nom)); });
    var h = onglets(id) + '<h2 class="titre-vue" tabindex="-1">' + esc(TH[id]) + "</h2>";
    h += '<p class="aide">Touchez une phrase pour voir sa source et ce qu\'il faudrait pour l\'appliquer. Candidats par ordre alphabétique, au plus 6 propositions affichées pour chacun ; les autres se déplient dessous. <a href="methode.html#selection">Comment sont-elles choisies ?</a></p>';
    h += '<div class="outils">' + choixNiveau() + '<label class="choix-niveau">Aller à <select id="aller-cand"><option value="">un candidat…</option>' + avec.map(function (x) { return '<option value="' + esc(x[0].id) + '">' + esc(x[0].nom) + "</option>"; }).join("") + "</select></label></div>";
    h += avec.map(function (x) { return '<section class="bloc-cand" id="b-' + esc(x[0].id) + '" tabindex="-1"><div class="cote"><h3 class="tete">' + M.entete(x[0]) + '</h3><a class="face" href="#comparer=' + esc(x[0].id) + "&theme_ouvert=" + id + '">Mettre en face<span class="sr-only"> de ' + esc(x[0].nom) + ' un autre candidat</span></a></div><div class="dit">' + M.contenu(x[1], x[0], cible) + "</div></section>"; }).join("");
    if (sans.length) h += '<p class="sans-prop"><strong>Pas de proposition identifiée à ce jour' + (niveau === "tous" ? "" : " avec ce filtre") + " :</strong> " + sans.join(", ") + ".</p>";
    vue.innerHTML = h;
    document.getElementById("aller-cand").addEventListener("change", function () { var b = document.getElementById("b-" + this.value); if (b) { b.scrollIntoView(); b.focus({ preventScroll: true }); } this.value = ""; });
    centrer();
    if (cible) M.aller(cible);
  }

  /* Un mot de moins de 3 lettres (IA, UE…) doit être trouvé en entier, ou sous sa forme développée. */
  var SIGLES = { ue: "union europeenne", ia: "intelligence artificielle" };
  function correspond(p, q) {
    var courts = [], longs = [];
    Commun.norm(q).split(/\s+/).filter(Boolean).forEach(function (m) { (m.length < 3 ? courts : longs).push(m.replace(/[^a-z0-9'’-]/g, "")); });
    var txt = [p.texte, p.chiffrage].join(" ");
    return courts.every(function (m) { var t = Commun.norm(txt); return new RegExp("(^|[^a-z0-9])" + m + "(?![a-z0-9])").test(t) || (SIGLES[m] && t.indexOf(SIGLES[m]) > -1); }) && (!longs.length || Commun.trouve(txt, longs.join(" ")));
  }
  function recherche(q) {
    q = q.trim(); champ.value = q; titre(q ? "Recherche : " + q : "Recherche");
    if (q.replace(/[^\p{L}\p{N}]/gu, "").length < 2) { vue.innerHTML = '<h2 class="titre-vue" tabindex="-1">Recherche</h2><p>Tapez au moins deux lettres.</p>'; return; }
    var total = 0, nc = 0, h = "";
    D.candidats.forEach(function (c) {
      var l = props(c.id).filter(function (p) { return correspond(p, q); }); if (!l.length) return;
      total += l.length; nc++;
      l = l.filter(function (p) { return p.selection !== "reserve"; }).concat(l.filter(function (p) { return p.selection === "reserve"; }));
      h += '<details class="res-cand" open><summary><h3 class="tete">' + M.entete(c) + '<span class="nb">' + pluriel(l.length, "résultat") + "</span></h3></summary>" + M.liste(l, { q: q, theme: true }) + "</details>";
    });
    vue.innerHTML = '<h2 class="titre-vue" tabindex="-1">Recherche : « ' + esc(q) + ' »</h2><p class="aide" role="status">' + (total ? pluriel(total, "proposition") + " chez " + pluriel(nc, "candidat") + ", y compris hors sélection. Les synonymes courants sont pris en compte. Un candidat absent n'a pas de proposition recensée avec ce mot." : "Aucune proposition trouvée. Essayez un autre mot, plus court ou plus général.") + "</p>" +
      '<div class="outils">' + choixNiveau() + (nc > 1 ? '<button type="button" class="discret" data-plier=".res-cand">Tout replier</button>' : "") + "</div>" + h;
  }

  /* Face-à-face : un thème à la fois, une colonne par candidat, dans l'ordre choisi. */
  function comparer(txt, theme) {
    titre("Face à face");
    var ch = txt.split(",").filter(function (x, i, t) { return CA[x] && t.indexOf(x) === i; }).slice(0, MAX);
    if (!TH[theme]) theme = D.themes[0].id;
    function adresse(l) { return "comparer=" + l.join(",") + "&theme_ouvert=" + theme; }
    function choix(i) { return '<label class="sr-only" for="cmp-' + i + '">Candidat ' + (i + 1) + '</label><select id="cmp-' + i + '" data-i="' + i + '">' + D.candidats.filter(function (c) { return c.id === ch[i] || ch.indexOf(c.id) < 0; }).map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === ch[i] ? " selected" : "") + ">" + esc(c.nom) + "</option>"; }).join("") + "</select>"; }
    function portraits(txt) {
      return '<div class="colonne a-choisir"><p class="invite">' + txt + '</p><ul class="visages">' + D.candidats.filter(function (c) { return ch.indexOf(c.id) < 0; }).map(function (c) { return '<li><a href="#' + adresse(ch.concat(c.id)) + '">' + M.photo(c) + "<span>" + esc(c.nom) + "</span></a></li>"; }).join("") + "</ul></div>";
    }
    var h = onglets(theme, "comparer=" + ch.join(",") + "&theme_ouvert=") + '<h2 class="titre-vue" tabindex="-1">' + (ch.length ? esc(TH[theme]) : "Face à face") + "</h2>";
    if (ch.length > 1) h += '<div class="outils">' + choixNiveau() + "</div>";
    h += '<div class="colonnes" style="--n:' + Math.max(ch.length, ch.length ? 2 : 1) + '">' + ch.map(function (i, k) {
      return '<section class="colonne" aria-label="' + esc(CA[i].nom) + '"><div class="col-tete"><h3 class="tete">' + M.entete(CA[i]) + '</h3><p class="col-choix">' + choix(k) + '<a href="#' + adresse(ch.filter(function (x) { return x !== i; })) + '">Retirer<span class="sr-only"> ' + esc(CA[i].nom) + "</span></a></p></div>" + M.contenu(props(i, theme), CA[i]) + "</section>";
    }).join("") + (ch.length < 2 ? portraits(ch.length ? "Choisissez qui mettre en face." : "Choisissez un premier candidat.") : "") + "</div>";
    if (ch.length > 1 && ch.length < MAX) h += '<details class="ajouter"><summary>Ajouter un candidat</summary>' + portraits("Jusqu'à " + MAX + " candidats.") + "</details>";
    vue.innerHTML = h; centrer();
    vue.querySelectorAll(".col-choix select").forEach(function (s) { s.addEventListener("change", function () { var l = ch.slice(), i = +this.dataset.i; l[i] = this.value; garder = "cmp-" + i; location.hash = adresse(l); }); });
  }

  function route(premier) {
    var p = params(), prop = p.p && D.propositions.filter(function (x) { return x.id === p.p; })[0], ac = false;
    if (!("q" in p)) champ.value = "";
    if (prop) { niveau = "tous"; pageTheme(prop.theme_principal, prop.id); }
    else if (TH[p.theme]) pageTheme(p.theme);
    else if ("q" in p) recherche(p.q);
    else if ("comparer" in p) comparer(p.comparer, p.theme_ouvert);
    else { accueil(); ac = true; }
    document.body.classList.toggle("vue-accueil", ac);
    if (prop || premier === true && ac) return;
    if (garder) { var g = document.getElementById(garder); garder = null; if (g) { g.focus({ preventScroll: true }); return; } }
    window.scrollTo(0, 0); var t = vue.querySelector(".titre-vue"); if (t) t.focus({ preventScroll: true });
  }

  /* Anciennes adresses (index.html?c=…&t=…&q=…) : renvoi vers la vue équivalente. */
  function anciennes() {
    var s = new URLSearchParams(location.search), c = (s.get("c") || "").split(",").filter(function (x) { return CA[x]; }), t = (s.get("t") || "").split(",").filter(function (x) { return TH[x]; });
    if (!location.search) return false;
    if (!location.hash) {
      if (s.get("q")) location.hash = "q=" + encodeURIComponent(s.get("q"));
      else if (c.length === 1) { location.replace("candidat.html?c=" + c[0]); return true; }
      else if (c.length >= 2 && c.length <= MAX) location.hash = "comparer=" + c.join(",") + (t.length === 1 ? "&theme_ouvert=" + t[0] : "");
      else if (t.length === 1) location.hash = "theme=" + t[0];
    }
    history.replaceState(null, "", location.pathname + location.hash); return false;
  }

  M.brancher(vue);
  document.querySelector(".lien-evitement").addEventListener("click", function (e) { e.preventDefault(); vue.tabIndex = -1; vue.focus(); });
  vue.addEventListener("change", function (e) { if (e.target.id === "niveau") { niveau = e.target.value; var y = window.scrollY; route(); window.scrollTo(0, y); document.getElementById("niveau").focus({ preventScroll: true }); } });
  vue.addEventListener("click", function (e) { var b = e.target.closest("[data-plier],[data-deplier]"); if (b) M.deplier(vue, b.dataset.plier || b.dataset.deplier, !b.dataset.plier); });
  document.getElementById("form-recherche").addEventListener("submit", function (e) { e.preventDefault(); location.hash = "q=" + encodeURIComponent(champ.value.trim()); });
  function json(u) { return fetch(u, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(u + " : " + r.status); return r.json(); }); }
  Promise.all([json("data/programmes.json"), json("data/photos.json").catch(function () { return {}; })]).then(function (r) {
    D = r[0]; M.preparer(D, r[1]);
    D.candidats.forEach(function (c) { CA[c.id] = c; }); D.themes.forEach(function (t) { TH[t.id] = t.libelle; });
    document.getElementById("maj").textContent = M.dateFr(D.maj);
    if (anciennes()) return;
    window.addEventListener("hashchange", route); route(true);
    return Commun.chargerAnalyses().then(function (l) { M.analyses(D, l); });
  }).catch(function (e) { vue.innerHTML = '<p class="vide">Impossible de charger les données (' + esc(e.message) + ").</p>"; });
})();
