#!/usr/bin/env python3
"""Contrôle du contenu des archives (Wayback Machine) : une capture peut exister et être vide ou bloquée.

Lecture seule : ce script ne modifie aucun fichier.

  python3 scripts/archives.py              archives ajoutées depuis le dernier commit
  python3 scripts/archives.py --depuis REF archives ajoutées depuis un commit donné
  python3 scripts/archives.py --tout       toutes les archives (long)
  python3 scripts/archives.py URL [URL…]   seulement ces archives

Résultats :
  ALERTE      capture vide, bloquée ou absente : à remplacer ou à retirer
  À VÉRIFIER  texte très court, ou version anglaise d'un texte européen : à ouvrir à la main
  NON TESTÉ   archive.org n'a pas répondu : à relancer plus tard, ne rien changer
"""
import glob, html, json, os, re, subprocess, sys, threading, time
from concurrent.futures import ThreadPoolExecutor

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FICHIERS = ["data/candidats/*.json", "data/faisabilite/[a-z]*.json"]
BLOCAGES = ("just a moment", "request unsuccessful", "incapsula incident", "verify you are human",
            "access denied", "checking your browser")
COURT = 600           # caractères de texte visible
verrou, reprise = threading.Lock(), [0.0]


def liens(noeud, ident, sortie):
    """Relève chaque archive_url avec l'identifiant de la proposition qui l'utilise."""
    if isinstance(noeud, dict):
        ident = noeud.get("id") or noeud.get("proposition") or ident
        if noeud.get("archive_url"):
            sortie.setdefault(noeud["archive_url"], set()).add(str(ident))
        for v in noeud.values():
            liens(v, ident, sortie)
    elif isinstance(noeud, list):
        for v in noeud:
            liens(v, ident, sortie)
    return sortie


def actuels():
    s = {}
    for motif in FICHIERS:
        for f in sorted(glob.glob(os.path.join(RACINE, motif))):
            liens(json.load(open(f, encoding="utf-8")), os.path.basename(f), s)
    return s


def anciens(ref):
    git = lambda *a: subprocess.run(["git", "-C", RACINE, *a], capture_output=True, text=True, check=True).stdout
    s = {}
    for f in git("ls-tree", "-r", "--name-only", ref, "data/candidats", "data/faisabilite").splitlines():
        if f.endswith(".json"):
            liens(json.loads(git("show", ref + ":" + f)), f, s)
    return set(s)


def texte(page):
    page = re.sub(r"(?s)<(script|style|noscript).*?</\1>", " ", page)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", page))).strip()


def lire(url):
    """Capture brute, sans le bandeau d'archive.org : (code HTTP, contenu)."""
    brute = re.sub(r"(/web/\d+)(id_)?/", r"\1id_/", url, count=1).replace("http://web.", "https://web.", 1)
    code, corps = "000", b""
    for _ in range(5):
        time.sleep(max(0.7, reprise[0] - time.time()))
        r = subprocess.run(["curl", "-sL", "--compressed", "-m", "45", "-A", "Mozilla/5.0", "-w", "\n%{http_code}", brute],
                           capture_output=True).stdout
        corps, _, code = r.rpartition(b"\n")
        code = code.decode() or "000"
        if code not in ("000", "429", "500", "502", "503", "504"):
            break
        with verrou:
            reprise[0] = time.time() + 12
    return code, corps


def juger(url):
    code, corps = lire(url)
    if code in ("000", "429", "500", "502", "503", "504"):
        return "NON TESTÉ", "archive.org ne répond pas (%s)" % code
    if code != "200":
        return "ALERTE", "capture inutilisable (code %s)" % code
    if corps[:4] == b"%PDF" or corps[:3] == b"\xff\xd8\xff" or corps[:4] == b"\x89PNG":
        return "OK", ""
    t = texte(corps.decode("utf-8", "ignore"))
    if any(b in t[:1500].lower() for b in BLOCAGES) and len(t) < 5000:
        return "ALERTE", "page de blocage enregistrée à la place du texte"
    if not t:
        return "ALERTE", "capture vide"
    if len(t) < COURT:
        return "À VÉRIFIER", "texte très court (%d caractères)" % len(t)
    if "eur-lex.europa.eu" in url and not re.search(r"/fr/|/fra\b", url, re.I):
        en, fr = len(re.findall(r"\b(?:the|of|shall)\b", t)), len(re.findall(r"\b(?:les|des|une)\b", t))
        if en > 2 * fr:
            return "À VÉRIFIER", "version anglaise : chercher la capture française (…/oj/fra)"
    return "OK", ""


def main(args):
    tous = actuels()
    if args and args[0].startswith("http"):
        cibles = {u: tous.get(u, set()) for u in args}
    elif "--tout" in args:
        cibles = tous
    else:
        connus = anciens(args[args.index("--depuis") + 1] if "--depuis" in args else "HEAD")
        cibles = {u: i for u, i in tous.items() if u not in connus}
    print("%d archive(s) à contrôler" % len(cibles), flush=True)
    with ThreadPoolExecutor(2) as ex:       # archive.org bloque au-delà
        res = dict(zip(cibles, ex.map(juger, cibles)))
    for niveau in ("ALERTE", "À VÉRIFIER", "NON TESTÉ"):
        for u, (n, raison) in res.items():
            if n == niveau:
                print("%s : %s\n    %s\n    utilisée par : %s" % (n, raison, u, ", ".join(sorted(cibles[u])) or "-"))
    print("Bilan : " + ", ".join("%s %d" % (n, sum(v[0] == n for v in res.values())) for n in ("OK", "ALERTE", "À VÉRIFIER", "NON TESTÉ")))
    return 1 if any(v[0] == "ALERTE" for v in res.values()) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
