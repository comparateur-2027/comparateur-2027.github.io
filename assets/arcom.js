/* Temps de parole : affiche data/arcom.json (produit par scripts/arcom.py) sur la page dédiée et sur la fiche candidat. */
var Arcom = (function () {
  "use strict";
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var TYPES = [["generaliste", "Chaînes généralistes", "Généralistes"], ["information", "Chaînes d'information", "Information"], ["radio", "Radios", "Radios"]];
  function $(i) { return document.getElementById(i); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function sure(u) { return /^https:\/\/www\.arcom\.fr\//.test(u || "") ? u : "https://www.arcom.fr/temps-parole/hors-elections"; }
  function nomMois(m) { var p = m.split("-"); return MOIS[+p[1] - 1] + " " + p[0]; }
  function duree(s) { if (s > 0 && s < 60) return s + " s"; var t = Math.round(s / 60), h = Math.floor(t / 60), m = t % 60; return h ? h + " h " + (m < 10 ? "0" : "") + m : m + " min"; }
  function ligne(nom, s, max) {
    if (s == null) return '<div class="ar-l"><span class="n">' + esc(nom) + '</span><span class="absent">pas de ligne dans le relevé</span></div>';
    return '<div class="ar-l" title="' + esc(nom) + " : " + duree(s) + '"><span class="n">' + esc(nom) + '</span><span class="ar-piste" aria-hidden="true">' + (s ? '<span style="width:' + (100 * s / max).toFixed(2) + '%"></span>' : "") + '</span><span class="v">' + duree(s) + "</span></div>";
  }
  function total(m, id) { var v = m.candidats[id]; return v ? v.total_s : null; }
  function maximum(D) { var x = 1; D.mois.forEach(function (m) { Object.keys(m.candidats).forEach(function (i) { x = Math.max(x, total(m, i) || 0); }); }); return x; }
  function barres(D, id) { var max = maximum(D); return D.mois.map(function (m) { return ligne(nomMois(m.mois), total(m, id), max); }).join(""); }
  function json(u) { return fetch(u).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }

  /* Bloc de la fiche candidat */
  function fiche(D, c) {
    var b = $("fc-arcom"); if (!b) return;
    if (!D || !(D.mois || []).length) { b.hidden = true; return; }
    b.hidden = false; $("fc-arcom-graph").innerHTML = barres(D, c.id);
    $("fc-arcom-lien").href = "arcom.html#c=" + encodeURIComponent(c.id);
  }

  /* Du temps de parole le plus long au plus court ; sans relevé en dernier ; à égalité, ordre alphabétique (celui des données). */
  function trier(C, val) { return C.map(function (c, i) { return { c: c, v: val(c), i: i }; }).sort(function (a, b) { return (b.v == null ? -1 : b.v) - (a.v == null ? -1 : a.v) || a.i - b.i; }).map(function (x) { return x.c; }); }

  function page() {
    Promise.all([json("data/arcom.json"), json("data/programmes.json")]).then(function (l) {
      var D = l[0], P = l[1];
      if (!D || !P || !(D.mois || []).length) { $("ar-etat").textContent = "Les relevés n'ont pas pu être chargés."; return; }
      var C = P.candidats, der = D.mois[D.mois.length - 1], H = new URLSearchParams(location.hash.slice(1));
      $("ar-resume").textContent = "Du temps de parole total le plus long au plus court, de " + nomMois(D.mois[0].mois) + " à " + nomMois(der.mois) + ". Toutes chaînes et radios relevées, même échelle pour tous. Dernier relevé publié : " + nomMois(der.mois) + ".";
      var cumul = function (c) { return D.mois.reduce(function (a, m) { var t = total(m, c.id); return t == null ? a : (a || 0) + t; }, null); };
      var sans = C.filter(function (c) { return cumul(c) == null; }), avec = C.filter(function (c) { return cumul(c) != null; });
      $("ar-graph").innerHTML = trier(avec, cumul).map(function (c) { var t = cumul(c); return '<div class="ar-cand"><h3><a href="candidat.html?c=' + esc(c.id) + '">' + esc(c.nom) + "</a>" + (t == null ? "" : ' <span class="cumul">' + duree(t) + " au total</span>") + "</h3>" + barres(D, c.id) + "</div>"; }).join("") + (sans.length ? '<p class="ar-sans"><strong>Pas de ligne à leur nom dans ces relevés :</strong> ' + sans.map(function (c) { return '<a href="candidat.html?c=' + esc(c.id) + '">' + esc(c.nom) + "</a>"; }).join(", ") + ".</p>" : "");
      $("ar-sources").innerHTML = "Fichiers officiels : " + D.mois.map(function (m) { return '<a href="' + esc(sure(m.source_url)) + '" rel="noopener">' + nomMois(m.mois) + "</a>"; }).join(", ") + ". Durées arrondies à la minute.";
      $("ar-m").innerHTML = D.mois.slice().reverse().map(function (m) { return '<option value="' + esc(m.mois) + '">' + nomMois(m.mois) + "</option>"; }).join("");
      $("ar-c").innerHTML = C.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.nom) + "</option>"; }).join("");
      function choisir(H) {
        if (D.mois.some(function (m) { return m.mois === H.get("m"); })) $("ar-m").value = H.get("m");
        if (C.some(function (c) { return c.id === H.get("c"); })) $("ar-c").value = H.get("c");
      }
      choisir(H);
      function detail() {
        var m = D.mois.filter(function (x) { return x.mois === $("ar-m").value; })[0], id = $("ar-c").value, c = C.filter(function (x) { return x.id === id; })[0];
        $("ar-types").innerHTML = '<div class="ar-table" tabindex="0" role="region" aria-label="Temps de parole par type de chaîne"><table><thead><tr><th scope="col">Candidat</th>' + TYPES.map(function (t) { return '<th scope="col">' + t[2] + "</th>"; }).join("") + '<th scope="col">Total</th></tr></thead><tbody>' + trier(C.filter(function (x) { return total(m, x.id) != null || x.id === id; }), function (x) { return total(m, x.id); }).map(function (x) {
          var v = m.candidats[x.id];
          return "<tr" + (x.id === id ? ' class="actuel"' : "") + '><th scope="row">' + esc(x.nom) + "</th>" + (v ? TYPES.map(function (t) { return "<td>" + duree(Object.keys(v.services).reduce(function (a, s) { return a + (m.services[s] === t[0] ? v.services[s] : 0); }, 0)) + "</td>"; }).join("") + "<td>" + duree(v.total_s) + "</td>" : '<td colspan="4">pas de ligne dans le relevé</td>') + "</tr>";
        }).join("") + "</tbody></table></div>" + (function (l) { return l.length ? '<p class="ar-sans"><strong>Pas de ligne dans le relevé de ce mois :</strong> ' + l.map(function (x) { return esc(x.nom); }).join(", ") + ".</p>" : ""; })(C.filter(function (x) { return total(m, x.id) == null && x.id !== id; }));
        $("ar-t-detail").textContent = c.nom + ", chaîne par chaîne, " + nomMois(m.mois);
        /* même échelle quel que soit le candidat choisi */
        var max = 1; Object.keys(m.candidats).forEach(function (i) { var v = m.candidats[i]; if (v) Object.keys(v.services).forEach(function (s) { max = Math.max(max, v.services[s]); }); });
        var v = m.candidats[id];
        $("ar-detail").innerHTML = !v ? "<p>Pas de ligne pour ce candidat dans le relevé.</p>" : TYPES.map(function (t) {
          return '<div class="ar-groupe"><h4>' + t[1] + "</h4>" + Object.keys(m.services).filter(function (s) { return m.services[s] === t[0]; }).map(function (s) { return ligne(s, v.services[s] || 0, max); }).join("") + "</div>";
        }).join("");
        history.replaceState(null, "", "#c=" + id + "&m=" + m.mois);
      }
      $("ar-m").addEventListener("change", detail); $("ar-c").addEventListener("change", detail);
      window.addEventListener("hashchange", function () { var h = new URLSearchParams(location.hash.slice(1)); if (h.get("c") || h.get("m")) { choisir(h); detail(); $("ar-chaines").scrollIntoView(); } });
      $("ar-mois").hidden = $("ar-chaines").hidden = false;
      var cible = H.get("c"); detail(); if (cible) $("ar-chaines").scrollIntoView();
    });
  }
  if ($("ar-graph")) page();
  return { fiche: fiche, json: json };
})();
