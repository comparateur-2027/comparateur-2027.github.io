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

  /* Accueil : l'idée du site et le choix de deux candidats. « choisis » : candidats déjà retenus, « theme » : thème à ouvrir. */
  function accueil(choisis, theme) {
    titre("");
    var sel = [(choisis || [])[0] || null, (choisis || [])[1] || null];
    var h = '<section class="idee" aria-labelledby="t-idee"><h2 class="grand" id="t-idee">Les programmes, face à face</h2><p class="idee-intro"><strong>L\'idée du site :</strong> les programmes sont longs, dispersés et difficiles à comparer. Ici, ils sont résumés de la même façon pour tous les candidats, pour que vous puissiez juger par vous-même.</p>' +
      '<ul class="principes"><li><h3>Chaque proposition a sa source</h3><p>Un clic ouvre le document d\'origine : programme, discours ou interview.</p></li><li><h3>Personne n\'est noté</h3><p>Le site reformule sans commenter. Il ne dit jamais pour qui voter.</p></li><li><h3>Les mêmes règles pour tous</h3><p>Même recherche, même rédaction, même nombre maximal de propositions affichées. <a href="methode.html">La méthode</a></p></li></ul></section>';
    h += '<section class="arene heros" id="duel" aria-labelledby="t-heros"><div class="heros-texte"><h2 id="t-heros">Choisissez deux candidats</h2><p>Comparez leurs propositions, thème par thème.</p>' +
      '<p class="heros-faits">' + D.candidats.length + " candidats, " + D.themes.length + " thèmes, " + D.propositions.length.toLocaleString("fr-FR") + " propositions.</p></div>" +
      '<div class="heros-jeu"><div class="scene" id="scene" aria-live="polite"></div><div class="actions"><a class="bouton gros" id="go">Comparer</a><button type="button" class="leger" id="hasard">Au hasard</button></div></div></section>';
    h += '<section aria-labelledby="t-equipe"><h2 id="t-equipe" class="sr-only">Choisir les candidats</h2><ul class="equipe" id="equipe">' + D.candidats.map(function (c) {
      return '<li><button type="button" class="perso" data-id="' + esc(c.id) + '" aria-pressed="false">' + portrait(c) + '<span class="perso-nom">' + esc(c.nom) + "<small>" + esc(c.parti) + "</small></span></button></li>";
    }).join("") + '</ul></section><div class="barre-duel" id="barre" hidden></div>';
    h += '<div class="reperes">' +
      '<p class="meta">Mise à jour : <strong>' + M.dateFr(D.maj) + "</strong> · 1<sup>er</sup> tour le 11 avril 2027, 2<sup>nd</sup> tour le 25 avril 2027</p>" +
      '<p class="avertissement" role="note">Le nombre de propositions n\'est pas un indicateur de qualité : il dépend surtout de l\'avancement de la publication des programmes.</p></div>';
    h += '<section id="themes" aria-labelledby="t-themes"><h2 id="t-themes">Explorer un thème</h2><ul class="tuiles">' + D.themes.map(function (t) { return '<li><a href="#theme=' + t.id + '">' + esc(t.libelle) + "</a></li>"; }).join("") + "</ul>" +
      '<form class="recherche" role="search" data-recherche><label for="q2" class="sr-only">Rechercher une proposition</label><input id="q2" type="search" placeholder="Rechercher : retraite, SMIC, nucléaire…" autocomplete="off"><button type="submit">Rechercher</button></form></section>';
    h += '<section class="arene appel-jeu" aria-labelledby="t-jeu"><div><h2 id="t-jeu">Qui propose ça ?</h2><p>Huit propositions, quatre visages : saurez-vous retrouver qui l\'a dit ?</p></div><a class="bouton gros" href="jeu.html">Jouer</a></section>';
    h += '<section aria-labelledby="t-cands"><h2 id="t-cands">Les fiches des candidats</h2><ul class="cands fiches">' + D.candidats.map(function (c) {
      return '<li class="cand"><a class="nom-cand" href="candidat.html?c=' + esc(c.id) + '">' + esc(c.nom) + '</a><span class="statut">' + M.statut(c) + '</span><span class="credit">' + M.credit(c) + "</span></li>";
    }).join("") + "</ul>";
    h += '<p class="note-candidats">Par ordre alphabétique. ' + D.candidats.length + ' candidats déclarés ayant publié un programme, même partiel, ou dont les propositions sont suivies en attendant leur programme. La liste sera revue à la publication de la liste officielle par le Conseil constitutionnel. <a href="methode.html#candidats">Pourquoi ces candidats ?</a></p></section>';
    vue.innerHTML = h + document.getElementById("mode-emploi").innerHTML;

    var scene = document.getElementById("scene"), go = document.getElementById("go"), barre = document.getElementById("barre"), horsVue = false;
    function place(i) {
      var c = CA[sel[i]];
      return c ? '<button type="button" class="place plein" data-retirer="' + i + '">' + portrait(c) + '<span><span class="sr-only">Retirer </span><strong>' + esc(c.nom) + "</strong><small>" + esc(c.parti) + "</small></span></button>" :
        '<div class="place"><span>' + (i ? "Deuxième candidat" : "Premier candidat") + "</span></div>";
    }
    function maj() {
      var pret = sel[0] && sel[1], lien = pret ? "#comparer=" + sel.join(",") + "&theme_ouvert=" + (TH[theme] ? theme : D.themes[0].id) : "";
      scene.innerHTML = place(0) + '<span class="vs" aria-hidden="true">VS</span>' + place(1);
      if (pret) { go.href = lien; go.removeAttribute("aria-disabled"); go.removeAttribute("role"); } else { go.removeAttribute("href"); go.setAttribute("role", "link"); go.setAttribute("aria-disabled", "true"); }
      vue.querySelectorAll(".perso").forEach(function (b) { var k = sel.indexOf(b.dataset.id); b.classList.toggle("g", k === 0); b.classList.toggle("d", k === 1); b.setAttribute("aria-pressed", String(k >= 0)); });
      barre.hidden = !(pret && horsVue);
      barre.innerHTML = pret ? "<span>" + esc(CA[sel[0]].nom) + ' <em>VS</em> ' + esc(CA[sel[1]].nom) + '</span><a class="bouton gros" href="' + lien + '">Comparer</a>' : "";
    }
    document.getElementById("equipe").addEventListener("click", function (e) {
      var b = e.target.closest(".perso"); if (!b) return;
      var k = sel.indexOf(b.dataset.id), l = sel.indexOf(null);
      if (k >= 0) sel[k] = null; else sel[l < 0 ? 1 : l] = b.dataset.id;
      maj();
    });
    scene.addEventListener("click", function (e) { var b = e.target.closest("[data-retirer]"); if (b) { var id = sel[+b.dataset.retirer]; sel[+b.dataset.retirer] = null; maj(); vue.querySelector('.perso[data-id="' + id + '"]').focus({ preventScroll: true }); } });
    document.getElementById("hasard").addEventListener("click", function () { var l = D.candidats.map(function (c) { return c.id; }), a = l.splice(Math.random() * l.length | 0, 1)[0]; sel = [a, l[Math.random() * l.length | 0]]; maj(); });
    if (window.IntersectionObserver) new IntersectionObserver(function (l) { horsVue = !l[l.length - 1].isIntersecting; if (barre.isConnected) maj2(); }).observe(go);
    function maj2() { barre.hidden = !(sel[0] && sel[1] && horsVue); }
    maj();
  }
  function portrait(c) { var ph = M.PHOTOS()[c.id]; return ph ? '<img src="' + esc(ph.fichier) + '" alt="" width="220" height="330">' : '<span class="avatar ini" aria-hidden="true">' + esc(M.initiales(c)) + "</span>"; }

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
  var vus = {};
  function comparer(ch, theme) {
    titre("Face à face : " + ch.map(function (i) { return CA[i].nom; }).join(", "));
    if (!TH[theme]) theme = D.themes[0].id;
    var k = D.themes.map(function (t) { return t.id; }).indexOf(theme), n = D.themes.length; vus[theme] = 1;
    function adresse(l, t) { return "#comparer=" + l.join(",") + "&theme_ouvert=" + (t || theme); }
    function fleche(d, nom, signe) { var t = D.themes[(k + d + n) % n]; return '<a class="fl" id="' + nom + '" href="' + adresse(ch, t.id) + '" aria-label="' + (d < 0 ? "Thème précédent : " : "Thème suivant : ") + esc(t.libelle) + '">' + signe + "</a>"; }
    var h = '<div class="arene bande n' + ch.length + '"><div class="tetes">' + ch.map(function (i) {
      return '<div class="qui-duel">' + M.photo(CA[i]) + '<div><a class="nom-cand" href="candidat.html?c=' + esc(i) + '">' + esc(CA[i].nom) + "</a><small>" + esc(CA[i].parti) + "</small>" +
        (ch.length > 2 ? '<a class="retirer" href="' + adresse(ch.filter(function (x) { return x !== i; })) + '">Retirer<span class="sr-only"> ' + esc(CA[i].nom) + "</span></a>" : "") + "</div></div>";
    }).join(ch.length === 2 ? '<span class="vs" aria-hidden="true">VS</span>' : "") + '</div><div class="manche">' + fleche(-1, "th-av", "←") + '<h2 class="titre-vue" tabindex="-1">' + esc(TH[theme]) + "</h2>" + fleche(1, "th-ap", "→") + '</div><ul class="pts" aria-hidden="true">' +
      D.themes.map(function (t) { return '<li><a tabindex="-1" href="' + adresse(ch, t.id) + '" title="' + esc(t.libelle) + '" class="' + (t.id === theme ? "ici" : vus[t.id] ? "vu" : "") + '"></a></li>'; }).join("") + "</ul></div>";
    h += '<div class="outils"><label class="choix-niveau">Thème <select id="cmp-theme">' + D.themes.map(function (t) { return '<option value="' + t.id + '"' + (t.id === theme ? " selected" : "") + ">" + esc(t.libelle) + "</option>"; }).join("") + "</select></label>" + choixNiveau() + '<a class="changer" href="#duel=' + ch.slice(0, 2).join(",") + "&theme_ouvert=" + theme + '">Changer de candidats</a></div>';
    h += '<div class="colonnes duel" style="--n:' + ch.length + '">' + ch.map(function (i) {
      return '<section class="colonne" aria-label="' + esc(CA[i].nom) + '"><h3 class="col-nom">' + esc(CA[i].nom) + '</h3><p class="col-statut">' + M.statut(CA[i]) + "</p>" + M.contenu(props(i, theme), CA[i]) + "</section>";
    }).join("") + "</div>";
    if (ch.length < MAX) h += '<details class="ajouter"><summary>Ajouter un candidat</summary><p class="invite">Jusqu\'à ' + MAX + ' candidats.</p><ul class="visages">' + D.candidats.filter(function (c) { return ch.indexOf(c.id) < 0; }).map(function (c) { return '<li><a href="' + adresse(ch.concat(c.id)) + '">' + M.photo(c) + "<span>" + esc(c.nom) + "</span></a></li>"; }).join("") + "</ul></details>";
    vue.innerHTML = h;
    document.getElementById("cmp-theme").addEventListener("change", function () { garder = "cmp-theme"; location.hash = adresse(ch, this.value); });
    vue.querySelectorAll(".fl").forEach(function (a) { a.addEventListener("click", function () { garder = a.id; }); });
  }
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    var a = e.key === "ArrowLeft" ? "th-av" : e.key === "ArrowRight" ? "th-ap" : null, l = a && document.getElementById(a); if (l) { e.preventDefault(); l.click(); }
  });
  function candidatsDe(txt) { return String(txt || "").split(",").filter(function (x, i, t) { return CA[x] && t.indexOf(x) === i; }).slice(0, MAX); }

  function route(premier) {
    var ch, cible = null, versDuel = null, p = params(), prop = p.p && D.propositions.filter(function (x) { return x.id === p.p; })[0], ac = false;
    if (!("q" in p)) champ.value = "";
    if (prop) { niveau = "tous"; pageTheme(prop.theme_principal, prop.id); }
    else if (TH[p.theme]) pageTheme(p.theme);
    else if ("q" in p) recherche(p.q);
    else if ("comparer" in p && (ch = candidatsDe(p.comparer)).length > 1) comparer(ch, p.theme_ouvert);
    else { accueil(candidatsDe("comparer" in p ? p.comparer : p.duel), p.theme_ouvert); ac = true; if ("themes" in p) cible = document.getElementById("themes"); else if ("duel" in p || "comparer" in p) versDuel = document.getElementById("duel"); }
    document.body.classList.toggle("vue-accueil", ac);
    document.getElementById("menu-index").toggleAttribute("aria-current", false); document.getElementById("menu-themes").toggleAttribute("aria-current", false);
    if (!("q" in p)) document.getElementById(prop || TH[p.theme] || cible ? "menu-themes" : "menu-index").setAttribute("aria-current", "page");
    if (cible || versDuel) { (cible || versDuel).scrollIntoView(); return; }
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
  document.addEventListener("submit", function (e) { if (e.target.getAttribute("role") !== "search") return; e.preventDefault(); location.hash = "q=" + encodeURIComponent(e.target.querySelector("input").value.trim()); });
  function json(u) { return fetch(u, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(u + " : " + r.status); return r.json(); }); }
  Promise.all([json("data/programmes.json"), json("data/photos.json").catch(function () { return {}; })]).then(function (r) {
    D = r[0]; M.preparer(D, r[1]);
    D.candidats.forEach(function (c) { CA[c.id] = c; }); D.themes.forEach(function (t) { TH[t.id] = t.libelle; });
    if (anciennes()) return;
    window.addEventListener("hashchange", route); route(true);
    return Commun.chargerAnalyses().then(function (l) { M.analyses(D, l); });
  }).catch(function (e) { vue.innerHTML = '<p class="vide">Impossible de charger les données (' + esc(e.message) + ").</p>"; });
})();
