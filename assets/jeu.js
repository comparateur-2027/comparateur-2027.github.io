/* « Qui propose ça ? » : huit propositions, quatre candidats à chaque fois. Rien n'est enregistré. Règles : methode.html#jeu */
(function () {
  "use strict";
  var M = window.Mesures, esc = M.esc, N = 8, D, CA = {}, TH = {}, bassin = {}, cartes, tour, res, zone = document.getElementById("jeu");
  function melanger(l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, x = l[i]; l[i] = l[j]; l[j] = x; } return l; }
  var VIDES = "pour dans avec sans leur leurs plus moins tous toutes tout cette sont etre dont entre afin ainsi mettre place creer faire chaque notamment francais france".split(" ");
  function mots(t) { var o = {}; Commun.norm(t).split(/[^a-z0-9]+/).forEach(function (m) { if (m.length > 3 && VIDES.indexOf(m) < 0) o[m.slice(0, 6)] = 1; }); return Object.keys(o); }
  function proche(a, b) { var x = mots(a), y = mots(b), n = x.filter(function (m) { return y.indexOf(m) >= 0; }).length; return n >= 2 && n / Math.min(x.length, y.length) >= 0.4; }

  function preparer() {
    var noms = [];
    D.candidats.forEach(function (c) { noms.push(Commun.norm(c.nom_famille)); if (c.parti !== "Sans étiquette") noms.push(Commun.norm(c.parti)); });
    var cite = new RegExp("(^|[^a-z])(" + noms.map(function (n) { return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")(?![a-z])");
    D.propositions.forEach(function (p) { if (p.selection === "retenue" && p.verifie && p.niveau === "mesure" && !cite.test(Commun.norm(p.texte))) (bassin[p.candidat] = bassin[p.candidat] || []).push(p); });
  }
  function choix(p) {
    var autres = melanger(D.candidats.filter(function (c) { return c.id !== p.candidat; })), loin = autres.filter(function (c) {
      return !D.propositions.some(function (x) { return x.candidat === c.id && x.theme_principal === p.theme_principal && proche(x.texte, p.texte); });
    });
    return melanger([CA[p.candidat]].concat((loin.length >= 3 ? loin : autres).slice(0, 3)));
  }
  function partie() {
    tour = 0; res = [];
    cartes = melanger(Object.keys(bassin)).slice(0, N).map(function (c) { var l = bassin[c]; return l[Math.random() * l.length | 0]; });
    question();
  }
  function progres() { var h = ""; for (var i = 0; i < N; i++) h += '<i class="' + (i < res.length ? (res[i] ? "ok" : "ko") : i === tour ? "la" : "") + '"></i>'; return '<div class="prog" aria-hidden="true">' + h + "</div>"; }
  function visage(c) { var ph = M.PHOTOS()[c.id]; return ph ? '<img src="' + esc(ph.fichier) + '" alt="" width="220" height="330">' : '<span class="avatar ini" aria-hidden="true">' + esc(M.initiales(c)) + "</span>"; }

  function question() {
    var p = cartes[tour], opts = choix(p);
    zone.innerHTML = "<h1>Qui propose ça ?</h1>" + progres() + '<p class="sr-only">Question ' + (tour + 1) + " sur " + N + '</p><div class="enigme" id="enigme" tabindex="-1"><small>' + esc(TH[p.theme_principal]) + "</small><p>" + esc(p.texte) + '</p></div><div class="choix">' +
      opts.map(function (c) { return '<button type="button" class="perso" data-id="' + esc(c.id) + '">' + visage(c) + '<span class="perso-nom">' + esc(c.nom) + "</span></button>"; }).join("") + '</div><div class="reponse" id="reponse" aria-live="polite"></div>';
    if (tour) document.getElementById("enigme").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function repondre(id) {
    if (res.length > tour) return;
    var p = cartes[tour], juste = id === p.candidat; res.push(juste);
    zone.querySelectorAll(".perso").forEach(function (b) { b.disabled = true; b.classList.add(b.dataset.id === p.candidat ? "bon" : b.dataset.id === id ? "faux" : "off"); });
    zone.querySelector(".prog").outerHTML = progres();
    document.getElementById("reponse").innerHTML = "<strong>" + (juste ? "Bien vu, c'est " : "C'est ") + esc(CA[p.candidat].nom) + '.</strong><p>D\'autres candidats peuvent avoir une proposition proche. <a href="index.html#p=' + encodeURIComponent(p.id) + '" target="_blank" rel="noopener">Voir la proposition et sa source</a></p><button type="button" class="gros" id="suite">' + (tour + 1 < N ? "Question suivante" : "Voir mon résultat") + "</button>";
    var s = document.getElementById("suite"); s.focus({ preventScroll: true }); s.scrollIntoView({ block: "nearest" });
  }
  function fin() {
    var n = res.filter(Boolean).length;
    zone.innerHTML = '<h1 tabindex="-1">' + n + " sur " + N + "</h1>" + progres() + "<p>" + (n ? "Vous avez retrouvé l'auteur de " + n + (n > 1 ? " propositions." : " proposition.") : "Aucune bonne réponse cette fois.") + " Ce résultat ne dit rien de votre proximité avec un candidat. <a href=\"methode.html#jeu\">Comment les questions sont choisies</a></p>" +
      '<ol class="recap">' + cartes.map(function (p, i) { return "<li><span>" + (res[i] ? "✓" : "✗") + '<span class="sr-only">' + (res[i] ? " Trouvé" : " Manqué") + '</span></span><div>' + esc(p.texte) + "<small>" + esc(CA[p.candidat].nom) + ' · <a href="index.html#p=' + encodeURIComponent(p.id) + '">voir la source</a></small></div></li>'; }).join("") +
      '</ol><div class="actions"><button type="button" class="gros" id="rejouer">Rejouer</button><a class="bouton leger" href="index.html">Comparer deux candidats</a></div>';
    zone.querySelector("h1").focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
  zone.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("perso")) repondre(b.dataset.id);
    else if (b.id === "suite") { tour++; if (tour < N) question(); else fin(); }
    else if (b.id === "rejouer") partie();
  });
  function json(u) { return fetch(u, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(u + " : " + r.status); return r.json(); }); }
  Promise.all([json("data/programmes.json"), json("data/photos.json").catch(function () { return {}; })]).then(function (r) {
    D = r[0]; M.preparer(D, r[1]);
    D.candidats.forEach(function (c) { CA[c.id] = c; }); D.themes.forEach(function (t) { TH[t.id] = t.libelle; });
    preparer(); partie();
  }).catch(function (e) { zone.innerHTML = '<p class="vide">Impossible de charger le jeu (' + esc(e.message) + ").</p>"; });
})();
