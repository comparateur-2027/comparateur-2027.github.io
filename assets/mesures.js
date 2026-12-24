/* Présentation commune des propositions : une phrase par ligne, qui s'ouvre au clic.
   Le détail (source, archive, analyse juridique) est construit seulement quand on l'ouvre. */
window.Mesures = (function () {
  "use strict";
  var TYPES = { programme_officiel: "Programme officiel", discours: "Discours", interview: "Interview", presse_citation: "Presse (citation directe)", proposition_loi: "Proposition de loi" };
  var MOTIF = { priorite_campagne: "mesure mise en avant par la campagne", annonce_campagne: "annoncée par le candidat pendant la campagne", selection_provisoire: "sélection provisoire, en attendant le programme complet" };
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var P = {}, JUR = {}, ANA = {}, THEME = {}, PHOTOS = {}, prets = false;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function sure(u) { return typeof u === "string" && /^https?:\/\//i.test(u) ? u : null; }
  function dateFr(d) { var p = String(d || "").split("-"); return p.length === 3 ? (+p[2] === 1 ? "1er" : +p[2]) + " " + MOIS[+p[1] - 1] + " " + p[0] : esc(d || "date inconnue"); }
  function initiales(c) { return c.nom.split(/[\s-]+/).map(function (m) { return m[0]; }).join("").slice(0, 2).toUpperCase(); }

  function statut(c) {
    if (c.programme_publie) return "Programme complet" + (c.date_programme ? " publié le " + dateFr(c.date_programme) : " en ligne");
    if (c.programme_partiel) return "Programme publié en partie" + (c.date_programme ? " (" + dateFr(c.date_programme) + ")" : "");
    return "Programme complet pas encore publié";
  }
  function photo(c) {
    var ph = PHOTOS[c.id];
    return ph ? '<img class="avatar" src="' + esc(ph.fichier) + '" alt="" width="44" height="44" loading="lazy" style="--c:' + esc(c.couleur) + '">' :
      '<span class="avatar ini" style="--c:' + esc(c.couleur) + '" aria-hidden="true">' + esc(initiales(c)) + "</span>";
  }
  function credit(c) {
    var ph = PHOTOS[c.id]; if (!ph) return "";
    return '<a href="' + esc(ph.page) + '" rel="noopener">Photo</a>' + (ph.annee ? " " + esc(ph.annee) : "") + " : " + esc(ph.auteur) + ", " + esc(ph.licence);
  }
  function entete(c) {
    return photo(c) + '<span class="qui"><a class="nom-cand" href="candidat.html?c=' + esc(c.id) + '">' + esc(c.nom) + '</a><span class="parti">' + esc(c.parti) + "</span></span>";
  }

  /* Met en évidence les mots cherchés, sans tenir compte des accents. */
  function surligner(t, q) {
    t = String(t).normalize("NFC");
    var n = Commun.norm(t), mots = Commun.norm(q).split(/\s+/).filter(function (m) { return m.length > 1; }), marques = [];
    if (n.length !== t.length || !mots.length) return esc(t);
    mots.forEach(function (m) {
      var r = m.length < 3 ? new RegExp("(^|[^a-z0-9])(" + m.replace(/[^a-z0-9]/g, "") + ")(?![a-z0-9])", "g") : null, k = 0, x;
      if (r) { while ((x = r.exec(n)) && x[2]) marques.push([x.index + x[1].length, x.index + x[0].length]); }
      else while ((k = n.indexOf(m, k)) >= 0) { marques.push([k, k + m.length]); k += m.length; }
    });
    marques.sort(function (a, b) { return a[0] - b[0]; });
    var h = "", i = 0;
    marques.forEach(function (x) { if (x[0] < i) return; h += esc(t.slice(i, x[0])) + "<mark>" + esc(t.slice(x[0], x[1])) + "</mark>"; i = x[1]; });
    return h + esc(t.slice(i));
  }

  function ligne(p, o) {
    o = o || {}; P[p.id] = p;
    var e = [];
    if (o.theme) e.push(esc(THEME[p.theme_principal]));
    if (o.theme && p.niveau === "orientation") e.push("Orientation générale");
    if (o.theme && p.selection === "reserve") e.push("Hors sélection");
    if (!p.verifie) e.push("Pas encore relue");
    if (p.historique && p.historique.length) e.push("Modifiée depuis");
    return '<li class="mesure" id="p-' + esc(p.id) + '" tabindex="-1"><button type="button" class="ligne ouvrir" data-id="' + esc(p.id) + '" aria-expanded="false" aria-controls="d-' + esc(p.id) + '"><span class="ph">' +
      (o.q ? surligner(p.texte, o.q) : Commun.chiffres(p.texte)) + (e.length ? '<small class="etiq">' + e.join(" · ") + "</small>" : "") + '</span><span class="croix" aria-hidden="true"></span></button><div class="detail" id="d-' + esc(p.id) + '" hidden></div></li>';
  }

  /* D'où vient la proposition : chiffrage, source, archive, raison de l'affichage. */
  function source(p, sansLien) {
    var src = sure(p.source_url), arc = sure(p.archive_url), h = '<div class="origine">';
    if (p.chiffrage) { var x = /^(Effet|Gain|Chiffrage) annoncé\s*:\s*/i.exec(p.chiffrage); h += '<p><span class="lib">' + (x ? x[1] + " annoncé par le candidat" : "Chiffrage annoncé par le candidat") + "</span>" + esc(x ? p.chiffrage.slice(x[0].length) : p.chiffrage) + "</p>"; }
    h += "<p><strong>" + esc(TYPES[p.type_source] || p.type_source) + "</strong>, " + dateFr(p.date) + '<span class="src-titre">' + esc(p.source_titre || "Source") + (p.porte_parole ? " (porte-parole : " + esc(p.porte_parole) + ")" : "") + "</span></p>";
    h += '<p class="liens">' + (src ? '<a href="' + esc(src) + '" rel="noopener">Ouvrir la source</a>' : "<span>Source indisponible</span>") +
      (arc ? '<a href="' + esc(arc) + '" rel="noopener">Copie archivée</a>' : '<span class="src-titre">Archive indisponible' + (p.archive_note ? " : " + esc(p.archive_note) : "") + "</span>") +
      (sansLien ? "" : '<button type="button" class="copier-lien" data-id="' + esc(p.id) + '">Copier le lien</button>') + "</p>";
    h += '<p class="src-titre">' + (p.selection === "reserve" ? "Hors sélection : ne figure pas parmi les priorités affichées par la campagne." : "Pourquoi elle est affichée : " + (MOTIF[p.motif_selection] || "sélection commune") + ".") +
      ' <a href="methode.html#selection">Règle de sélection</a></p>' + (p.verifie ? '<p class="verifie">✓ Relue par une vérification indépendante</p>' : "");
    if (p.historique && p.historique.length) h += '<div class="historique"><strong>Positions antérieures</strong><ul>' + p.historique.map(function (v) {
      var s = sure(v.source_url), a = sure(v.archive_url);
      return "<li>" + dateFr(v.date) + " : " + esc(v.texte) + (s ? ' <a href="' + esc(s) + '" rel="noopener">source</a>' : "") + (a ? ' <a href="' + esc(a) + '" rel="noopener">archive</a>' : "") + "</li>";
    }).join("") + "</ul></div>";
    return h + "</div>";
  }
  function detail(p) {
    return source(p) + (JUR[p.id] ? Commun.droit(ANA[p.id], JUR[p.id]) :
      '<p class="src-titre sans-droit">' + (p.niveau === "orientation" ? "Orientation générale : pas d'analyse juridique, il faut une mesure précise." : prets ? "Faisabilité juridique : pas encore analysée." : "Faisabilité juridique : chargement en cours.") + "</p>");
  }

  function liste(l, o) { return '<ul class="mesures">' + l.map(function (p) { return ligne(p, o); }).join("") + "</ul>"; }
  /* Mesures d'abord, orientations ensuite sous leur propre titre. */
  function parNiveau(l) {
    var m = l.filter(function (p) { return p.niveau !== "orientation"; }), o = l.filter(function (p) { return p.niveau === "orientation"; });
    return (m.length ? liste(m) : "") + (o.length ? '<p class="inter">' + (o.length > 1 ? "Orientations générales" : "Orientation générale") + '</p><div class="orient">' + liste(o) + "</div>" : "");
  }
  /* Propositions d'un candidat sur un thème : sélection visible, autres propositions repliées. */
  function contenu(l, c, ouvrir) {
    var r = l.filter(function (p) { return p.selection !== "reserve"; }), s = l.filter(function (p) { return p.selection === "reserve"; });
    if (!l.length) return '<p class="vide">Pas de proposition identifiée à ce jour.</p>';
    return (r.length ? parNiveau(r) : '<p class="vide">Aucune priorité affichée par la campagne sur ce thème.</p>') +
      (s.length ? '<details class="reserve"' + (ouvrir && s.some(function (p) { return p.id === ouvrir; }) ? " open" : "") + "><summary>" + (s.length > 1 ? "Ses " + s.length + (r.length ? " autres propositions" : " propositions hors sélection") : r.length ? "Son autre proposition" : "Sa proposition hors sélection") + "</summary>" + parNiveau(s) + "</details>" : "");
  }

  function basculer(b, ouvrir) {
    var d = document.getElementById(b.getAttribute("aria-controls")), on = ouvrir === undefined ? d.hidden : ouvrir;
    if (on) d.innerHTML = detail(P[b.dataset.id]);
    d.hidden = !on; b.setAttribute("aria-expanded", String(on));
  }
  function brancher(racine) {
    racine.addEventListener("click", function (e) {
      var b = e.target.closest("button.ouvrir"); if (b) { basculer(b); return; }
      var c = e.target.closest(".copier-lien"); if (c) Commun.copier(location.origin + location.pathname.replace(/[^\/]*$/, "") + "index.html#p=" + encodeURIComponent(c.dataset.id), c);
    });
  }
  function aller(id) {
    var el = document.getElementById("p-" + id); if (!el) return;
    for (var d = el.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
    basculer(el.querySelector("button.ouvrir"), true); el.classList.add("cible"); el.scrollIntoView({ block: "center" }); el.focus({ preventScroll: true });
  }
  function deplier(racine, sel, ouvert) { racine.querySelectorAll(sel).forEach(function (d) { d.open = ouvert; }); }

  function preparer(D, photos) { PHOTOS = photos || {}; D.themes.forEach(function (t) { THEME[t.id] = t.libelle; }); }
  function analyses(D, l) {
    var T = {}; D.propositions.forEach(function (p) { T[p.id] = p.texte; });
    l.forEach(function (a) { if (T[a.proposition]) { ANA[a.proposition] = a; JUR[a.proposition] = Commun.classer(a, T[a.proposition]); } });
    prets = true;
    document.querySelectorAll('.mesure button.ouvrir[aria-expanded="true"]').forEach(function (b) { basculer(b, true); });
    return JUR;
  }
  return { esc: esc, sure: sure, dateFr: dateFr, initiales: initiales, statut: statut, photo: photo, credit: credit, entete: entete, source: source, liste: liste, contenu: contenu, brancher: brancher, aller: aller, deplier: deplier, preparer: preparer, analyses: analyses, PHOTOS: function () { return PHOTOS; } };
})();
