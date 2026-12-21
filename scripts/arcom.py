#!/usr/bin/env python3
"""Ajoute à data/arcom.json les relevés mensuels de temps de parole publiés par l'Arcom.

Usage : python3 scripts/arcom.py [--data CHEMIN]

Source : fichiers « Temps de parole des personnalités politiques » de la page officielle PAGE (un CSV par mois).
- Les durées sont reprises telles quelles et additionnées par candidat ; aucune correction, aucune estimation.
- Un candidat absent d'un fichier est noté null (« pas de ligne dans le relevé »), jamais zéro.
- Relevés hors période électorale : de septembre à décembre 2026. À partir du 4 janvier 2027, les règles et les
  chiffres changent (candidat + soutiens) : ils ne sont pas additionnés à ceux-ci. Le script signale leur parution.
"""
import csv, datetime, hashlib, io, json, pathlib, re, sys, unicodedata, urllib.request

SITE = "https://www.arcom.fr"
PAGE = SITE + "/temps-parole/hors-elections/recherche/source/"
ELECTION = SITE + "/temps-parole/election/presidentielle/2027"
JEUX = "https://www.data.gouv.fr/api/1/datasets/?organization=6246a8ef51bb06001c520e78&page_size=100"
DEBUT, FIN = "2026-09", "2026-12"
TYPES = {"Chaîne généraliste": "generaliste", "Chaîne d'information": "information", "Radio": "radio"}


def lire(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60) as r:
        return r.read()


def cle(nom):
    s = unicodedata.normalize("NFD", nom).encode("ascii", "ignore").decode().upper()
    return tuple(sorted(re.findall(r"[A-Z]+", s)))


def secondes(v):
    v = v.strip()
    if v in ("", "-"):
        return 0
    if not re.fullmatch(r"\d+:[0-5]\d:[0-5]\d", v):
        raise ValueError(f"durée illisible : {v!r}")
    h, m, s = map(int, v.split(":"))
    return h * 3600 + m * 60 + s


def convertir(brut, candidats):
    """Rend (services, {id: {total_s, services}}) à partir du CSV de l'Arcom ; lève ValueError si le format a changé."""
    r = list(csv.reader(io.StringIO(brut.decode("utf-8-sig")), delimiter=";"))
    if len(r) < 10 or r[0][1] != "Appartenance" or r[1][0] != "Type de service" or r[2][0] != "Type d'émission":
        raise ValueError("en-têtes inattendus")
    inconnus = set(r[1][2:]) - TYPES.keys()
    if inconnus:
        raise ValueError(f"type de service inconnu : {inconnus}")
    # Le même triplet (service, type de service, type d'émission) répété avec des durées ferait un double compte.
    vues, repetees = set(), []
    for i, t in enumerate(zip(r[0], r[1], r[2])):
        if i > 1 and t in vues:
            repetees.append(i)
        vues.add(t)
    if any(secondes(x[i]) for x in r[3:] for i in repetees if i < len(x)):
        raise ValueError("colonnes répétées contenant des durées")
    services = {}
    for nom, typ in zip(r[0][2:], r[1][2:]):
        services.setdefault(nom, TYPES[typ])
    par_cle, res = {cle(c["nom"]): c["id"] for c in candidats}, {c["id"]: None for c in candidats}
    for x in r[3:]:
        i = par_cle.get(cle(x[0]))
        if not i:
            continue
        d = res[i] or {"total_s": 0, "services": {}}
        for nom, v in zip(r[0][2:], x[2:]):
            s = secondes(v)
            if s:
                d["services"][nom] = d["services"].get(nom, 0) + s
                d["total_s"] += s
        res[i] = d
    if not any(res.values()):
        raise ValueError("aucun candidat trouvé")
    return services, res


def main(data):
    f = data / "arcom.json"
    D = json.loads(f.read_text(encoding="utf-8")) if f.exists() else {"mois": []}
    avant = json.dumps(D, sort_keys=True)
    candidats = json.loads((data / "programmes.json").read_text(encoding="utf-8"))["candidats"]
    connus = {m["mois"]: m for m in D["mois"]}
    alertes, liens = [], {}
    for an in sorted({DEBUT[:4], FIN[:4]}):
        page = lire(PAGE + an).decode("utf-8").replace("\\/", "/")
        for u, j, mm, aa in re.findall(r"(/sites/default/files/[^\"\\ ]*Personnalites[^\"\\ ]*?_(\d\d)-(\d\d)-(\d{4})_[^\"\\ ]*?\.csv)", page):
            liens[f"{aa}-{mm}"] = SITE + u
    if DEBUT not in liens:
        alertes.append("la page officielle ne donne plus les fichiers attendus : vérifier " + PAGE)
    for mois in sorted(m for m in liens if DEBUT <= m <= FIN):
        try:
            brut = lire(liens[mois])
            empreinte = hashlib.sha256(brut).hexdigest()
            services, res = convertir(brut, candidats)
        except Exception as e:
            alertes.append(f"{mois} : fichier non repris ({e})")
            continue
        ancien = connus.get(mois)
        if ancien and ancien["empreinte"] == empreinte and ancien["candidats"] == res:
            continue
        if ancien and ancien["empreinte"] != empreinte:
            alertes.append(f"{mois} : l'Arcom a modifié son fichier, chiffres remplacés (à noter au journal)")
        connus[mois] = {"mois": mois, "source_url": liens[mois], "releve_le": datetime.date.today().isoformat(),
                        "empreinte": empreinte, "services": services, "candidats": res}
        print(f"{mois} : {'remplacé' if ancien else 'ajouté'}")
        for i, v in res.items():
            if v is None:
                alertes.append(f"{mois} / {i} : pas de ligne dans le relevé")
    D = {"page_source": PAGE + FIN[:4], "page_election": ELECTION, "mois": [connus[m] for m in sorted(connus)]}
    if not D["mois"]:
        alertes.append("aucun relevé repris : data/arcom.json n'est pas écrit")
    elif json.dumps(D, sort_keys=True) != avant:
        f.write_text(json.dumps(D, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    try:
        for d in json.loads(lire(JEUX))["data"]:
            if "2027" in d["title"] and "parole" in d["title"].lower():
                alertes.append(f"relevés de la présidentielle parus : {d['page']} (partie « présidentielle » à écrire, accord de l'éditeur)")
        if re.search(r"temps[^\"]{0,80}\.(csv|xlsx|ods)", lire(ELECTION).decode("utf-8").replace("\\/", "/"), re.I):
            alertes.append("fichiers de temps de parole présents sur " + ELECTION)
    except Exception as e:
        alertes.append(f"parution des relevés de la présidentielle non vérifiée ({e})")
    print(f"Arcom : {len(D['mois'])} mois, dernier relevé {D['mois'][-1]['mois'] if D['mois'] else 'aucun'}")
    for a in alertes:
        print("ALERTE", a)


if __name__ == "__main__":
    main(pathlib.Path(sys.argv[sys.argv.index("--data") + 1]) if "--data" in sys.argv else pathlib.Path(__file__).resolve().parent.parent / "data")
