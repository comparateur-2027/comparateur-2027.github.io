#!/usr/bin/env python3
"""Fusionne data/candidats/<id>.json dans data/programmes.json et contrôle le format,
puis applique la règle de sélection (scripts/selection.py).

Usage : python3 scripts/fusion.py [--maj AAAA-MM-JJ]
"""
import json, re, sys, pathlib

import selection

RACINE = pathlib.Path(__file__).resolve().parent.parent
DATA = RACINE / "data"
INTERDITS = ["ambitieu", "irréalis", "irrealis", "choc", "radical", "radicaux", "extrême", "extreme",
             "populis", "démagog", "demagog", "courage", "historique", "flou", "coûteu", "couteu",
             "généreu", "genereu", "phare", "emblémat", "emblemat", "controvers"]
TYPES = {"programme_officiel", "discours", "interview", "presse_citation"}
CHAMPS_CAND = ["programme_publie", "url_programme", "date_programme", "date_candidature", "source_candidature"]


def main():
    maj = None
    if "--maj" in sys.argv:
        maj = sys.argv[sys.argv.index("--maj") + 1]
    prog = json.loads((DATA / "programmes.json").read_text(encoding="utf-8"))
    themes = {t["id"] for t in prog["themes"]}
    props, alertes, ids = [], [], set()
    for c in prog["candidats"]:
        f = DATA / "candidats" / f"{c['id']}.json"
        if not f.exists():
            alertes.append(f"{c['id']} : fichier absent")
            continue
        d = json.loads(f.read_text(encoding="utf-8"))
        for k in CHAMPS_CAND:
            if k in d.get("candidat", {}):
                c[k] = d["candidat"][k]
        for p in d.get("propositions", []):
            pid = p.get("id")
            if pid in ids:
                alertes.append(f"{pid} : identifiant en double")
            ids.add(pid)
            if p.get("candidat") != c["id"]:
                alertes.append(f"{pid} : candidat incohérent")
            if p.get("theme_principal") not in themes:
                alertes.append(f"{pid} : thème inconnu {p.get('theme_principal')}")
            for t in p.get("themes_secondaires", []):
                if t not in themes:
                    alertes.append(f"{pid} : thème secondaire inconnu {t}")
            if p.get("niveau") not in ("mesure", "orientation"):
                alertes.append(f"{pid} : niveau invalide")
            if p.get("type_source") not in TYPES:
                alertes.append(f"{pid} : type_source invalide")
            if not re.match(r"^\d{4}-\d{2}-\d{2}$", str(p.get("date", ""))):
                alertes.append(f"{pid} : date invalide")
            txt = (p.get("texte") or "").lower()
            for m in INTERDITS:
                if re.search(r"\b" + re.escape(m), txt):
                    alertes.append(f"{pid} : mot interdit « {m} »")
            p.setdefault("themes_secondaires", [])
            p.setdefault("historique", [])
            p.setdefault("archive_note", None)
            p.setdefault("porte_parole", None)
            p.setdefault("chiffrage", None)
            p.setdefault("verifie", False)
            props.append(p)
    prog["propositions"] = props
    if maj:
        prog["maj"] = maj
    (DATA / "programmes.json").write_text(json.dumps(prog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{len(props)} propositions fusionnées")
    for a in alertes:
        print("ALERTE", a)
    selection.appliquer(DATA)
    # Mesures affichées sans analyse juridique : à traiter à l'étape 3 bis de /maj-programmes.
    analysees = set()
    for f in (DATA / "faisabilite").glob("[a-z]*.json"):
        d = json.loads(f.read_text(encoding="utf-8"))
        l = d if isinstance(d, list) else next(v for v in d.values() if isinstance(v, list))
        analysees |= {x["proposition"] for x in l}
    for p in json.loads((DATA / "programmes.json").read_text(encoding="utf-8"))["propositions"]:
        if p["selection"] == "retenue" and p["niveau"] == "mesure" and p["id"] not in analysees:
            print("À ANALYSER", p["id"])


if __name__ == "__main__":
    main()
