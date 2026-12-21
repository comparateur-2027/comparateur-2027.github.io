(function () {
  "use strict";
  var CANDS = Commun.CANDS, CATS = Commun.CATS;
  var ORD = { obstacle: 0, annonce: 1, debat: 2, imprecis: 3, simple: 4 };
  var NOM = {}; CATS.forEach(function (c) { NOM[c[0]] = c[1]; });
  var CRIT = [["vehicule", "Texte nécessaire"], ["droit_ue", "Droit de l'Union européenne"], ["obstacle_constitutionnel", "Jurisprudence constitutionnelle"], ["delai_annonce_compatible", "Délai annoncé (hors classement)"]];
  var LIB = {
    reglementaire: "Décret ou arrêté", loi_ordinaire: "Loi ordinaire", loi_organique: "Loi organique", loi_finances: "Loi de finances",
    revision_constitutionnelle: "Révision de la Constitution", referendum_art11: "Référendum (art. 11)", accord_international: "Accord international", indetermine: "Indéterminé",
    compatible: "Compatible", renegociation_necessaire: "Renégociation nécessaire", derogation_necessaire: "Dérogation nécessaire", incompatible_en_l_etat: "Incompatible en l'état du droit", sans_objet: "Sans objet",
    aucun_identifie: "Aucune décision contraire identifiée", jurisprudence_contraire: "Décision contraire existante", debattu: "Débattu",
    oui: "Compatible avec le délai", non: "Délai non compatible", pas_de_delai_annonce: "Pas de délai annoncé"
  };
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function sure(u) { return /^https?:\/\//.test(u || "") ? u : null; }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function dateFr(d) { if (!d) return ""; var p = d.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }
  var verifie = Commun.verifie;
  function classer(a) { return Commun.classer(a, P[a.proposition].texte); }

  var D, ANA = [], P = {}, K = {}, CA = {}, etat = { c: "", t: "", cat: "", q: "", h: false };

  function lireHash() {
    var h = new URLSearchParams(location.hash.replace(/^#/, ""));
    etat.c = CANDS.indexOf(h.get("c")) >= 0 ? h.get("c") : "";
    etat.t = h.get("t") || ""; etat.cat = ORD.hasOwnProperty(h.get("cat")) ? h.get("cat") : ""; etat.q = h.get("q") || ""; etat.h = h.get("h") === "1";
    var m = h.get("m"); if (m && P[m] && P[m].selection === "reserve") etat.h = true;
    return m;
  }
  function ecrireHash() {
    var h = new URLSearchParams();
    if (etat.c) h.set("c", etat.c); if (etat.t) h.set("t", etat.t); if (etat.cat) h.set("cat", etat.cat); if (etat.q) h.set("q", etat.q); if (etat.h) h.set("h", "1");
    var s = h.toString(); if (!s && /(^#|&)m=/.test(location.hash)) return; history.replaceState(null, "", s ? "#" + s : location.pathname + location.search);
  }

  Promise.all([fetch("data/programmes.json").then(function (r) { return r.json(); }), Commun.chargerAnalyses()]).then(function (res) {
    D = res[0];
    D.propositions.forEach(function (p) { P[p.id] = p; });
    D.candidats.forEach(function (c) { CA[c.id] = c; });
    ANA = res[1];
    ANA = ANA.filter(function (a) { return P[a.proposition]; });
    ANA.forEach(function (a) { K[a.proposition] = classer(a); });
    var dates = ANA.map(function (a) { return a.date_analyse; }).sort();
    $("date-analyse").textContent = dateFr(dates[0]) + (dates[0] !== dates[dates.length - 1] ? " au " + dateFr(dates[dates.length - 1]) : "");
    $("f-legende").innerHTML = CATS.map(function (c) { return '<li><span class="pastille k-' + c[0] + '"></span><strong>' + c[1] + "</strong> : " + c[2] + "</li>"; }).join("");
    $("f-cand").innerHTML += D.candidats.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.nom) + "</option>"; }).join("");
    $("f-theme").innerHTML += D.themes.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(t.libelle) + "</option>"; }).join("");
    synthese();
    var m = lireHash(); appliquerEtat(); rendre();
    if (m) allerA(m);
    if (window.innerWidth <= 700) document.querySelector(".legende-bloc").open = false;
    $("f-cand").addEventListener("change", function () { etat.c = this.value; etat.cat = ""; rendre(); });
    $("f-theme").addEventListener("change", function () { etat.t = this.value; rendre(); });
    $("f-hors").addEventListener("change", function () { etat.h = this.checked; rendre(); });
    var tm; $("f-q").addEventListener("input", function () { var v = this.value; clearTimeout(tm); tm = setTimeout(function () { etat.q = v.trim(); rendre(); }, 200); });
    $("f-puces").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-cat]"); if (!b) return;
      etat.cat = b.dataset.cat; rendre(); var nb = $("f-puces").querySelector('[data-cat="' + etat.cat + '"]'); if (nb) nb.focus();
    });
    $("f-entete").addEventListener("click", function (e) {
      if (e.target.id === "f-tous") { etat.c = ""; etat.cat = ""; appliquerEtat(); rendre(); $("f-synthese").focus(); }
    });
    $("f-liste").addEventListener("click", function (e) {
      var b = e.target.closest(".f-partage"); if (!b) return;
      var url = location.origin + location.pathname + "#m=" + encodeURIComponent(b.dataset.id);
      Commun.copier(url, b);
    });
    window.addEventListener("hashchange", function () { var mm = lireHash(); appliquerEtat(); rendre(); if (mm) allerA(mm); });
  }).catch(function () { $("f-etat").textContent = "Les données n'ont pas pu être chargées."; });

  function allerA(m) {
    var el = document.getElementById("m-" + m); if (!el) return;
    var d = el.closest("details.f-theme"); if (d) d.open = true;
    el.scrollIntoView(); el.focus({ preventScroll: true });
  }
  function appliquerEtat() { $("f-cand").value = etat.c; $("f-theme").value = etat.t; $("f-q").value = etat.q; $("f-hors").checked = etat.h; }

  function synthese() {
    var h = "";
    D.candidats.forEach(function (c) {
      var l = ANA.filter(function (a) { return P[a.proposition].candidat === c.id && P[a.proposition].selection !== "reserve"; });
      if (!l.length) return;
      var n = {}; CATS.forEach(function (x) { n[x[0]] = 0; }); l.forEach(function (a) { n[K[a.proposition].cat]++; });
      var pc = function (x) { return Math.round(100 * n[x] / l.length); };
      h += '<div class="ligne-cand" role="button" tabindex="0" data-cand="' + esc(c.id) + '" aria-pressed="false" aria-label="' + esc(c.nom + ", " + l.length + " mesures : " + CATS.map(function (x) { return n[x[0]] + " " + x[1]; }).join(", ")) + '">' +
        '<span class="nom">' + esc(c.nom) + "<small>" + l.length + " mesures analysées sur " + D.propositions.filter(function (p) { return p.candidat === c.id && p.selection !== "reserve"; }).length + " propositions retenues</small>" + (c.programme_publie ? "" : '<span class="partiel">Programme partiel : chiffres provisoires</span>') + "</span>" +
        '<span class="barre" aria-hidden="true">' + CATS.map(function (x) {
          var k = x[0]; return n[k] ? '<span class="seg k-' + k + '" data-cat="' + k + '" style="flex:' + n[k] + '" title="' + esc(x[1]) + " : " + n[k] + " mesure(s)" + '">' + (pc(k) >= 9 ? pc(k) + " %" : "") + "</span>" : "";
        }).join("") + "</span>" +
        '<span class="chiffres" aria-hidden="true">' + n.obstacle + " condition(s) lourde(s) non évoquée(s) · " + n.annonce + " réforme(s) annoncée(s) · " + n.debat + " débattue(s) · " + n.imprecis + " imprécise(s) · " + n.simple + " par décret ou loi</span></div>";
    });
    $("f-synthese").innerHTML = h;
    function choisir(e) {
      var b = e.target.closest(".ligne-cand"); if (!b) return;
      var seg = e.target.closest(".seg");
      etat.c = b.dataset.cand; etat.cat = seg ? seg.dataset.cat : "";
      appliquerEtat(); rendre(); $("f-entete").focus({ preventScroll: true }); $("f-entete").scrollIntoView({ behavior: "smooth" });
    }
    $("f-synthese").addEventListener("click", choisir);
    $("f-synthese").addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choisir(e); } });
  }

  function critere(cr, nom) {
    var c = cr || {}, s = sure(c.source_url), a = sure(c.archive_url);
    var h = '<div class="f-crit"><dt>' + nom + '</dt><dd><span class="f-val">' + esc(LIB[c.valeur] || c.valeur) + "</span>";
    if (s) h += verifie(c) ? '<span class="f-marque lu">✓ texte vérifié</span>' : '<span class="f-marque nonlu">à confirmer</span>';
    h += "<div>" + esc(c.constat) + "</div>";
    if (c.fondement && c.fondement !== "Sans objet") h += '<div class="f-fond">' + esc(c.fondement) + (s ? '<a href="' + esc(s) + '" rel="noopener">texte</a>' : "") + (a ? '<a href="' + esc(a) + '" rel="noopener">archive</a>' : "") + "</div>";
    return h + "</dd></div>";
  }

  function carte(a) {
    var p = P[a.proposition], c = CA[p.candidat], k = K[a.proposition];
    var avecSource = CRIT.slice(0, 3).filter(function (x) { return sure((a[x[0]] || {}).source_url); });
    var lus = avecSource.filter(function (x) { return verifie(a[x[0]]); }).length;
    var h = '<article class="f-carte' + (p.selection === "reserve" ? " f-carte-reserve" : "") + '" id="m-' + esc(a.proposition) + '" tabindex="-1" style="--c:' + esc(c.couleur) + '" aria-labelledby="t-' + esc(a.proposition) + '">';
    h += '<div class="f-cand">' + esc(c.nom) + (c.programme_publie ? "" : '<span class="f-prog">programme partiel</span>') + (p.selection === "reserve" ? '<span class="f-prog f-hors-sel">hors sélection</span>' : "") + "</div>";
    h += '<h3 id="t-' + esc(a.proposition) + '">' + esc(p.texte) + "</h3>";
    h += '<div class="f-verdict k-' + k.cat + '"><strong>' + esc(NOM[k.cat]) + "</strong><ul>" + k.raisons.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" +
      (k.note ? '<div class="f-annonce"><em>' + (k.cat === "annonce" ? "Annoncé par le candidat : " : "Ce que dit le candidat : ") + esc(k.note) + "</em></div>" : "") + "</div>";
    h += '<div class="f-meta"><span>Analyse du ' + dateFr(a.date_analyse) + "</span>" + (avecSource.length ? "<span>Textes vérifiés : " + lus + "/" + avecSource.length + "</span>" : "") +
      '<button type="button" class="f-partage" data-id="' + esc(a.proposition) + '">Copier le lien</button></div>';
    h += '<details class="f-detail"><summary>Détail juridique et sources</summary>';
    var src = sure(p.source_url); if (src) h += '<div class="f-fond"><a href="' + esc(src) + '" rel="noopener">Source de la mesure</a></div>';
    h += "<dl>" + CRIT.map(function (x) { return critere(a[x[0]], x[1]); }).join("") + "</dl>";
    var r = a.revue_contradictoire; if (r && r.accord === false && r.note) h += '<p class="f-revue"><strong>Modifié après relecture contradictoire :</strong> ' + esc(r.note) + "</p>";
    return h + "</details></article>";
  }

  function correspond(a) {
    var p = P[a.proposition];
    if (etat.c && p.candidat !== etat.c) return false;
    if (etat.t && p.theme_principal !== etat.t) return false;
    if (etat.q && !Commun.trouve(p.texte, etat.q)) return false;
    if (!etat.h && p.selection === "reserve") return false;
    return true;
  }

  function rendre() {
    var base = ANA.filter(correspond);
    var nb = { "": base.length }; CATS.forEach(function (x) { nb[x[0]] = 0; }); base.forEach(function (a) { nb[K[a.proposition].cat]++; });
    if (etat.cat && !nb[etat.cat]) etat.cat = "";
    var liste = etat.cat ? base.filter(function (a) { return K[a.proposition].cat === etat.cat; }) : base;
    var cc = etat.c ? CA[etat.c] : null;
    $("f-entete").innerHTML = cc ? '<div class="entete-sel" style="--c:' + esc(cc.couleur) + '"><h2>' + esc(cc.nom) + "</h2><p>" + esc(cc.parti || "") +
      (cc.programme_publie ? "" : " · programme complet pas encore publié : chiffres provisoires") +  ' · <button type="button" class="lien-retour" id="f-tous">voir tous les candidats</button> · <a href="index.html?c=' + esc(etat.c) + (etat.t ? "&t=" + esc(etat.t) : "") + '">toutes ses propositions dans le comparateur</a> · <a href="candidat.html?c=' + esc(etat.c) + '">sa fiche</a></p></div>' : "";
    $("f-puces").innerHTML = '<span class="puces-titre">' + (cc ? "Filtrer ses mesures :" : "Filtrer :") + "</span>" +
      [["", "Toutes"]].concat(CATS.map(function (x) { return [x[0], x[1]]; })).map(function (x) {
        return '<button type="button" class="puce" data-cat="' + x[0] + '" aria-pressed="' + (etat.cat === x[0]) + '"' + (nb[x[0]] ? "" : " disabled") + ">" +
          (x[0] ? '<span class="pastille k-' + x[0] + '"></span>' : "") + esc(x[1]) + " <b>" + nb[x[0]] + "</b></button>";
      }).join("");
    document.querySelectorAll(".ligne-cand").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.cand === etat.c ? "true" : "false"); });
    var ouvert = !!(etat.c || etat.t || etat.q || etat.cat);
    var h = "";
    D.themes.forEach(function (t) {
      var l = liste.filter(function (a) { return P[a.proposition].theme_principal === t.id; });
      if (!l.length) return;
      l.sort(function (x, y) { return (CANDS.indexOf(P[x.proposition].candidat) - CANDS.indexOf(P[y.proposition].candidat)) || (ORD[K[x.proposition].cat] - ORD[K[y.proposition].cat]); });
      h += '<details class="f-theme"' + (ouvert ? " open" : "") + "><summary>" + esc(t.libelle) + " <small>" + l.length + " mesure" + (l.length > 1 ? "s" : "") + "</small></summary>" +
        '<div class="f-grille">' + l.map(carte).join("") + "</div></details>";
    });
    if (!liste.length) {
      h = '<div class="f-vide"><strong>Aucune mesure ne correspond.</strong> ' + (etat.q ? "Aucun candidat n'a de mesure précise enregistrée sur « " + esc(etat.q) + " » à ce jour, ou le mot employé est différent. " : "") + "Essayez un autre mot ou retirez un filtre.</div>";
    }
    $("f-liste").innerHTML = h;
    $("f-etat").textContent = liste.length + " mesure" + (liste.length > 1 ? "s" : "") + (ouvert ? " affichée" + (liste.length > 1 ? "s" : "") : " : ouvrez un thème ou choisissez un candidat") + ".";
    ecrireHash();
  }
})();
