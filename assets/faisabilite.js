/* Page juridique : cinq chiffres qui servent de filtres, puis une ligne par mesure avec sa réponse. */
(function () {
  "use strict";
  var M = window.Mesures, esc = M.esc, CANDS = Commun.CANDS, CATS = Commun.CATS, PAS = 25;
  var D, ANA = [], P = {}, K = {}, A = {}, CA = {}, RANG = {}, max = PAS, etat = { c: "", t: "", cat: "", q: "", h: false };
  function $(id) { return document.getElementById(id); }
  function dateFr(d) { var p = String(d || "").split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : ""; }

  function hash(modif) {
    var e = Object.assign({}, etat, modif || {}), h = new URLSearchParams();
    if (e.c) h.set("c", e.c); if (e.t) h.set("t", e.t); if (e.cat) h.set("cat", e.cat); if (e.q) h.set("q", e.q); if (e.h) h.set("h", "1");
    return h.toString();
  }
  function lireHash() {
    var h = new URLSearchParams(location.hash.replace(/^#/, "")), m = h.get("m");
    etat.c = CANDS.indexOf(h.get("c")) >= 0 ? h.get("c") : "";
    etat.t = D.themes.some(function (t) { return t.id === h.get("t"); }) ? h.get("t") : "";
    etat.cat = Commun.NOM[h.get("cat")] ? h.get("cat") : ""; etat.q = h.get("q") || ""; etat.h = h.get("h") === "1";
    if (m && P[m]) { etat.c = P[m].candidat; etat.t = P[m].theme_principal; if (P[m].selection === "reserve") etat.h = true; }
    return m;
  }
  function ecrireHash() { var s = hash(); history.replaceState(null, "", s ? "#" + s : location.pathname + location.search); }

  function ligne(a) {
    var p = P[a.proposition], c = CA[p.candidat], k = K[p.id], i = esc(p.id);
    return '<li class="mesure" id="m-' + i + '" tabindex="-1"><button type="button" class="ligne" data-id="' + i + '" aria-expanded="false" aria-controls="d-' + i + '"><span class="ph"><small class="de">' + M.photo(c) + esc(c.nom) + (p.selection === "reserve" ? " · hors sélection" : "") + "</small>" + Commun.chiffres(p.texte) +
      '</span><span class="rep">' + Commun.signe(k.cat) + "<span>" + esc(Commun.etiquette(a, k)) + '</span></span><span class="croix" aria-hidden="true"></span></button><div class="detail" id="d-' + i + '" hidden></div></li>';
  }
  function basculer(b, on) {
    var d = $(b.getAttribute("aria-controls")), id = b.dataset.id; if (on === undefined) on = d.hidden;
    if (on && !d.firstChild) d.innerHTML = Commun.droit(A[id], K[id]) + '<div class="cote-src">' + M.source(P[id], true) + '<p class="src-titre">Analyse du ' + dateFr(A[id].date_analyse) + '</p><button type="button" class="copier-lien" data-id="' + esc(id) + '">Copier le lien</button></div>';
    d.hidden = !on; b.setAttribute("aria-expanded", String(on));
  }

  function rendre() {
    var base = ANA.filter(function (a) {
      var p = P[a.proposition];
      return (!etat.c || p.candidat === etat.c) && (!etat.t || p.theme_principal === etat.t) && (!etat.q || Commun.trouve(p.texte, etat.q)) && (etat.h || p.selection !== "reserve");
    });
    var liste = etat.cat ? base.filter(function (a) { return K[a.proposition].cat === etat.cat; }) : base;
    $("f-themes").innerHTML = '<ul><li><a href="#' + esc(hash({ t: "" })) + '"' + (etat.t ? "" : ' aria-current="true"') + ">Tous les thèmes</a></li>" + D.themes.map(function (t) { return '<li><a href="#' + esc(hash({ t: t.id })) + '"' + (t.id === etat.t ? ' aria-current="true"' : "") + ">" + esc(t.libelle) + "</a></li>"; }).join("") + "</ul>";
    var on = $("f-themes").querySelector("[aria-current]"), u = on.closest("ul"); u.scrollLeft = on.offsetLeft - u.offsetLeft - 20;
    $("f-comptes").innerHTML = CATS.map(function (x) {
      var n = base.filter(function (a) { return K[a.proposition].cat === x[0]; }).length;
      return '<li><button type="button" data-cat="' + x[0] + '" aria-pressed="' + (etat.cat === x[0]) + '"><strong>' + n + "</strong><span>" + Commun.signe(x[0]) + "<span>" + esc(x[1]) + "</span></span></button></li>";
    }).join("");
    var cc = CA[etat.c];
    $("f-etat").innerHTML = (etat.cat ? esc(CATS.filter(function (x) { return x[0] === etat.cat; })[0][2]) + " " : "") + liste.length + " mesure" + (liste.length > 1 ? "s" : "") + (cc ? " de " + esc(cc.nom) + (cc.programme_publie ? "" : " (programme complet pas encore publié : chiffres provisoires)") : "") + "." +
      (etat.c || etat.t || etat.cat || etat.q ? ' <a href="#" id="f-tous">Tout afficher</a>' : "") + (cc ? ' · <a href="candidat.html?c=' + esc(cc.id) + '">Voir sa fiche</a>' : "");
    $("f-liste").innerHTML = liste.length ? '<ul class="mesures avec-rep">' + liste.slice(0, max).map(ligne).join("") + "</ul>" + (liste.length > max ? '<button type="button" class="suite" id="f-suite">Afficher la suite (' + (liste.length - max) + ")</button>" : "") :
      '<p class="vide">Aucune mesure ne correspond. Essayez un autre mot ou retirez un filtre.</p>';
    $("f-cand").value = etat.c; $("f-hors").checked = etat.h; if (document.activeElement !== $("f-q")) $("f-q").value = etat.q;
  }
  function changer(m) { Object.assign(etat, m); max = PAS; ecrireHash(); rendre(); }
  function allerA(m) {
    if (!A[m]) return; max = Infinity; rendre();
    var el = $("m-" + m); if (!el) return;
    basculer(el.querySelector(".ligne"), true); el.classList.add("cible"); el.scrollIntoView({ block: "center" }); el.focus({ preventScroll: true });
  }
  function tableau() {
    $("f-tableau").innerHTML = '<thead><tr><th scope="col">Candidat</th>' + CATS.map(function (x) { return '<th scope="col">' + Commun.signe(x[0]) + '<span class="sr-only">' + esc(x[1]) + "</span></th>"; }).join("") + '<th scope="col">Total</th></tr></thead><tbody>' + D.candidats.map(function (c) {
      var l = ANA.filter(function (a) { return P[a.proposition].candidat === c.id && P[a.proposition].selection !== "reserve"; }); if (!l.length) return "";
      return '<tr><th scope="row"><a href="#c=' + esc(c.id) + '">' + esc(c.nom) + "</a>" + (c.programme_publie ? "" : " *") + "</th>" + CATS.map(function (x) { return "<td>" + l.filter(function (a) { return K[a.proposition].cat === x[0]; }).length + "</td>"; }).join("") + "<td>" + l.length + "</td></tr>";
    }).join("") + "</tbody>";
    $("f-legende").innerHTML = CATS.map(function (x) { return "<li>" + Commun.signe(x[0]) + "<span><strong>" + esc(x[1]) + ".</strong> " + esc(x[2]) + "</span></li>"; }).join("");
  }

  function json(u) { return fetch(u).then(function (r) { return r.json(); }); }
  Promise.all([json("data/programmes.json"), Commun.chargerAnalyses(), json("data/photos.json").catch(function () { return {}; })]).then(function (res) {
    D = res[0]; M.preparer(D, res[2]);
    D.propositions.forEach(function (p, i) { P[p.id] = p; RANG[p.id] = i; });
    D.candidats.forEach(function (c) { CA[c.id] = c; });
    ANA = res[1].filter(function (a) { return P[a.proposition]; });
    ANA.forEach(function (a) { A[a.proposition] = a; K[a.proposition] = Commun.classer(a, P[a.proposition].texte); });
    var T = {}; D.themes.forEach(function (t, i) { T[t.id] = i; });
    ANA.sort(function (x, y) { x = P[x.proposition]; y = P[y.proposition]; return CANDS.indexOf(x.candidat) - CANDS.indexOf(y.candidat) || T[x.theme_principal] - T[y.theme_principal] || RANG[x.id] - RANG[y.id]; });
    var dates = ANA.map(function (a) { return a.date_analyse; }).sort(), fin = dates[dates.length - 1];
    $("date-analyse").textContent = dateFr(dates[0]) + (dates[0] !== fin ? " au " + dateFr(fin) : "");
    $("f-cand").innerHTML += D.candidats.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.nom) + "</option>"; }).join("");
    tableau();
    var m = lireHash(); rendre(); if (m) allerA(m);
    $("f-cand").addEventListener("change", function () { changer({ c: this.value, cat: "" }); });
    $("f-hors").addEventListener("change", function () { changer({ h: this.checked }); });
    var tm; $("f-q").addEventListener("input", function () { var v = this.value; clearTimeout(tm); tm = setTimeout(function () { changer({ q: v.trim() }); }, 200); });
    $("f-comptes").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-cat]"); if (!b) return; var k = b.dataset.cat;
      changer({ cat: etat.cat === k ? "" : k }); $("f-comptes").querySelector('[data-cat="' + k + '"]').focus();
    });
    $("f-etat").addEventListener("click", function (e) { if (e.target.id === "f-tous") { e.preventDefault(); changer({ c: "", t: "", cat: "", q: "" }); $("f-q").value = ""; $("f-cand").focus(); } });
    $("f-liste").addEventListener("click", function (e) {
      var b = e.target.closest(".ligne"); if (b) return basculer(b);
      var l = e.target.closest(".copier-lien"); if (l) return Commun.copier(location.origin + location.pathname + "#m=" + encodeURIComponent(l.dataset.id), l);
      if (e.target.id === "f-suite") { var n = max; max += 50; rendre(); var s = document.querySelectorAll("#f-liste .ligne")[n]; if (s) s.focus({ preventScroll: true }); }
    });
    window.addEventListener("hashchange", function () { max = PAS; var mm = lireHash(); rendre(); if (mm) allerA(mm); });
  }).catch(function (e) { $("f-etat").textContent = "Les données n'ont pas pu être chargées."; if (window.console) console.error(e); });
})();
