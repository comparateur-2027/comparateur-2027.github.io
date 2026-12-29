#!/usr/bin/env python3
"""Applique la règle de sélection à data/programmes.json, à partir de data/selection/<id>.json.

Usage : python3 scripts/selection.py [--data CHEMIN]   (lancé aussi par scripts/fusion.py)

Règle : au plus 6 propositions retenues par thème et par candidat.
- mode "programme" : d'abord les mesures désignées comme prioritaires par la campagne (base "priorite"),
  par nombre d'interventions puis ordre du programme ; ensuite celles annoncées par le candidat lui-même
  (base "annonce"), par nombre d'interventions puis première date. On ne complète pas avec le reste (base "aucune").
- mode "provisoire" (programme pas encore publié) : nombre d'interventions, puis mesures avant
  orientations (depuis le 29 décembre 2026), puis date la plus récente, puis ordre de la source.
Les autres propositions restent en réserve, consultables sur le site.
"""
import json, sys, pathlib

MAX = 6
MOTIFS = {"priorite": "priorite_campagne", "annonce": "annonce_campagne"}


def ordre(sel, lignes, niveaux):
    """Rend les lignes d'un thème dans l'ordre de la règle ; les lignes de base "aucune" sont écartées en mode programme."""
    dates = {k: v["date"] or "" for k, v in sel["interventions"].items()}
    nb = lambda x: len(set(x["interventions"]))
    der = lambda x: max([dates.get(i, "") for i in x["interventions"]] or [""])
    pre = lambda x: min([dates.get(i, "") for i in x["interventions"] if dates.get(i)] or ["9999"])
    if sel["mode"] == "provisoire":
        l = sorted(lignes, key=lambda x: x["position"])
        l.sort(key=der, reverse=True)
        l.sort(key=lambda x: niveaux.get(x["id"]) == "orientation")
        l.sort(key=nb, reverse=True)
        return l
    pr = sorted((x for x in lignes if x["base"] == "priorite"), key=lambda x: (-nb(x), x["position"]))
    an = sorted((x for x in lignes if x["base"] == "annonce"), key=lambda x: (-nb(x), pre(x), x["position"]))
    return pr + an


def appliquer(data):
    prog = json.loads((data / "programmes.json").read_text(encoding="utf-8"))
    props = {p["id"]: p for p in prog["propositions"]}
    alertes, vus = [], set()
    niveaux = {i: p["niveau"] for i, p in props.items()}
    for p in props.values():
        p["selection"], p["motif_selection"] = "reserve", "hors_selection"
    for c in prog["candidats"]:
        f = data / "selection" / f"{c['id']}.json"
        if not f.exists():
            alertes.append(f"{c['id']} : fichier de sélection absent")
            continue
        sel = json.loads(f.read_text(encoding="utf-8"))
        if (sel["mode"] == "programme") != bool(c.get("programme_publie") or sel.get("programme_partiel")):
            alertes.append(f"{c['id']} : mode « {sel['mode']} » à revoir (statut du programme changé ?)")
        for theme, lignes in sel["themes"].items():
            for x in lignes:
                for i in x["interventions"]:
                    if i not in sel["interventions"]:
                        alertes.append(f"{c['id']} / {theme} : intervention inconnue {i}")
                if x["id"]:
                    if x["id"] in vus:
                        alertes.append(f"{x['id']} : présente deux fois dans la sélection")
                    vus.add(x["id"])
                    if x["id"] not in props:
                        alertes.append(f"{x['id']} : dans la sélection mais absente des propositions")
                    elif props[x["id"]]["theme_principal"] != theme:
                        alertes.append(f"{x['id']} : thème différent dans la sélection ({theme})")
            for x in ordre(sel, lignes, niveaux)[:MAX]:
                if not x["id"]:
                    alertes.append(f"{c['id']} / {theme} : à rédiger, entre dans la sélection : {x['texte']}")
                elif x["id"] in props:
                    p = props[x["id"]]
                    p["selection"] = "retenue"
                    p["motif_selection"] = "selection_provisoire" if sel["mode"] == "provisoire" else MOTIFS[x["base"]]
    for i in props:
        if i not in vus:
            alertes.append(f"{i} : à classer dans data/selection/{props[i]['candidat']}.json (en réserve en attendant)")
    (data / "programmes.json").write_text(json.dumps(prog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    n = sum(p["selection"] == "retenue" for p in props.values())
    print(f"Sélection : {n} retenues, {len(props) - n} en réserve")
    for a in alertes:
        print("ALERTE", a)
    return alertes


if __name__ == "__main__":
    d = pathlib.Path(sys.argv[sys.argv.index("--data") + 1]) if "--data" in sys.argv else pathlib.Path(__file__).resolve().parent.parent / "data"
    appliquer(d)
