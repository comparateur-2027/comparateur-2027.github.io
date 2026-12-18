#!/usr/bin/env python3
"""Applique les corrections signalées par le vérificateur le 2026-12-18 (voir data/verification.md).

- Les entrées relues contre leur source et conformes passent à verifie = true.
- Les entrées corrigées ou créées par découpage restent à verifie = false (à revérifier).
- Les entrées contrôlées automatiquement seulement restent à verifie = false.
"""
import json, pathlib, copy

R = pathlib.Path(__file__).resolve().parent.parent
C = R / "data" / "candidats"
res = json.loads((R / "data" / "verification_resultats.json").read_text(encoding="utf-8"))

# id -> dict de champs à modifier
MODIFS = {
    "attal-economie_fiscalite-005": {"chiffrage": None},
    "attal-travail_retraites-001": {"texte": "Supprimer l'âge légal de départ à la retraite au profit de la seule durée de cotisation."},
    "attal-ecologie_energie-003": {
        "texte": "Récupérer 1 000 milliards de litres d'eau d'ici 2035 en accélérant en priorité les travaux des 500 services d'eau les moins performants.",
        "chiffrage": "Financement de l'ensemble du plan eau par redéploiement : 400 M€ du Plan eau, 200 M€ du fonds vert, prêts de la Banque des Territoires"},
    "glucksmann-economie_fiscalite-001": {
        "texte": "Créer une contribution exceptionnelle pour l'investissement climatique sur les plus hauts patrimoines, prélevée une seule année et affectée à un fonds dédié à la transition climatique.",
        "chiffrage": "50 milliards d'euros de recettes"},
    "glucksmann-pouvoir_achat-003": {"texte": "Proposer en leasing social un million de voitures électriques sur cinq ans, à 100 euros par mois sans apport, dont 100 000 mises immédiatement à disposition des auxiliaires de vie et professionnels du soin en zone rurale."},
    "glucksmann-pouvoir_achat-006": {"niveau": "mesure"},
    "glucksmann-sante-002": {"type_source": "discours"},
    "glucksmann-education-003": {"texte": "Viser la rénovation de 4 000 écoles primaires par an et de plus de 2 800 collèges et lycées, en commençant par les établissements fermés pendant l'été."},
    "glucksmann-education-005": {"type_source": "discours"},
    "glucksmann-logement-001": {"texte": "Proposer un million de pompes à chaleur à 1 euro par jour, en priorité pour les logements chauffés au fioul ou au gaz et les plus exposés aux fortes chaleurs."},
    "glucksmann-ecologie_energie-004": {"texte": "Doubler au moins d'ici 2035 les capacités installées de production d'énergie renouvelable."},
    "glucksmann-ecologie_energie-005": {
        "texte": "Prolonger et sécuriser les réacteurs nucléaires existants.",
        "type_source": "programme_officiel",
        "source_url": "https://glucks2027.fr/revolution-ecologique/souverainete/",
        "archive_url": "https://web.archive.org/web/20261212010948/https://glucks2027.fr/revolution-ecologique/souverainete/",
        "archive_note": None,
        "source_titre": "Glucks2027 - Révolution écologique, les 100 premiers jours : souveraineté énergétique",
        "date": "2026-11-09"},
    "glucksmann-europe_international_defense-002": {"texte": "Lancer avec les partenaires européens un grand emprunt pour financer la transition écologique au niveau européen."},
    "lepen-economie_fiscalite-001": {"texte": "Réaliser 140 milliards d'euros d'économies nettes en 2032 par rapport à 2026."},
    "lepen-sante-004": {"texte": "Revaloriser les carrières des soignants locaux dans les Outre-mer."},
    "lepen-ecologie_energie-004": {"niveau": "orientation"},
    "lepen-europe_international_defense-001": {"texte": "Plafonner la contribution nette de la France au budget de l'Union européenne à 5 milliards d'euros par an."},
    "lepen-europe_international_defense-005": {"texte": "Transformer le mécanisme d'ajustement carbone aux frontières en taxe carbone sur les importations des pays pollueurs."},
    "lisnard-travail_retraites-001": {"texte": "Instaurer un contrat de travail unique destiné à faciliter l'embauche, en maintenant l'exigence d'une cause réelle et sérieuse de licenciement."},
    "melenchon-economie_fiscalite-001": {"texte": "Rétablir l'impôt de solidarité sur la fortune sous la forme d'un « ISF climatique »."},
    "melenchon-travail_retraites-002": {"texte": "Abaisser l'âge de départ, après l'abrogation de la réforme à 64 ans, jusqu'à rétablir la retraite à 60 ans à taux plein pour 40 annuités de cotisation."},
    "melenchon-education-006": {"niveau": "mesure"},
    "philippe-pouvoir_achat-005": {"theme_principal": "travail_retraites", "themes_secondaires": ["pouvoir_achat"]},
    "philippe-sante-005": {"texte": "Rendre obligatoire la vaccination contre la grippe pour les soignants et les résidents d'Ehpad."},
    "philippe-education-005": {"texte": "Instaurer une « amende de responsabilisation scolaire », prononcée par le maire sur proposition de l'équipe pédagogique, visant les parents d'enfants harceleurs, perturbateurs ou absentéistes et les parents violents."},
    "philippe-europe_international_defense-006": {"texte": "Achever en priorité l'Union européenne des marchés de capitaux."},
    "retailleau-pouvoir_achat-004": {
        "texte": "Supprimer les certificats d'économies d'énergie sur les carburants pour en baisser le prix.",
        "source_titre": "Public Sénat - Logement : Bruno Retailleau propose de déduire de l'impôt, les intérêts d'emprunt pour un prêt immobilier, en fonction du nombre d'enfants"},
    "retailleau-education-005": {"texte": "Rétablir la note chiffrée."},
    "retailleau-securite_justice-006": {"texte": "Étendre la convention judiciaire d'intérêt public aux plateformes numériques, avec une amende pouvant atteindre 30 % du chiffre d'affaires."},
    "retailleau-immigration-001": {"texte": "Supprimer le droit du sol sous toutes ses formes."},
    "retailleau-immigration-004": {"texte": "Porter à deux ans la durée de présence requise avant le regroupement familial."},
    "retailleau-immigration-005": {"texte": "Négocier dans les cent premiers jours un centre de retour en Afrique de l'Est pour Mayotte et un second pour la Guyane."},
    "retailleau-immigration-006": {"texte": "Porter les moyens de lutte contre l'immigration irrégulière de 1,6 à environ 4 milliards d'euros par an."},
    "retailleau-ecologie_energie-003": {"texte": "Abroger le volet électricité de la PPE 3."},
    "retailleau-ecologie_energie-005": {"texte": "Sortir l'électricité du périmètre des certificats d'économies d'énergie.",
                                         "chiffrage": "Baisse des factures de 5 %, à coût budgétaire nul selon le candidat"},
    "retailleau-agriculture-006": {"texte": "Porter le forfait petit agriculteur de la PAC de 1 250 à 3 000 euros."},
    "retailleau-europe_international_defense-002": {"date": "2026-11-16"},
    "villepin-economie_fiscalite-006": {"texte": "Rendre l'impôt plus progressif et plus redistributif, notamment sur l'héritage."},
    "villepin-travail_retraites-002": {"texte": "Créer pour les salariés du privé un étage de retraite professionnel par points et en répartition, regroupant régime général et Agirc-Arrco, avec un âge de départ libre et une pension calculée selon les points acquis, la valeur du point et l'espérance de vie."},
    "villepin-pouvoir_achat-003": {"texte": "Garantir des contrats d'électricité universels au coût réel de production du parc français et supprimer les quasi-taxes, avec un objectif de baisse de 15 % de la facture."},
    "villepin-sante-001": {"texte": "Plafonner le reste à charge annuel des assurés en fonction de leur revenu.", "niveau": "orientation"},
    "villepin-education-001": {"texte": "Revaloriser d'au moins 10 % les métiers pédagogiques."},
    "villepin-agriculture-004": {"texte": "Réduire de moitié l'usage des produits phytosanitaires d'ici 2030."},
    "villepin-europe_international_defense-001": {"texte": "Créer, par un Pacte de souveraineté européen, un conseil de sécurité européen réunissant la France et des États volontaires, en principe l'Allemagne, l'Espagne, l'Italie et la Pologne."},
}

# Entrées issues d'un découpage : (id d'origine, champs de la nouvelle entrée)
DECOUPAGES = [
    ("attal-travail_retraites-001", {"texte": "Introduire une part de capitalisation dans les retraites, fléchée vers l'innovation.", "niveau": "orientation"}),
    ("lepen-economie_fiscalite-001", {"texte": "Ramener la dépense publique sous 50 % du PIB d'ici 2032.", "niveau": "mesure", "chiffrage": None}),
    ("philippe-europe_international_defense-006", {"texte": "Achever le marché unique européen en supprimant les spécifications nationales.", "niveau": "orientation"}),
    ("retailleau-education-005", {"texte": "Faire du brevet un palier d'orientation conditionnant l'entrée au lycée."}),
    ("retailleau-securite_justice-006", {"texte": "Créer un délit pour les dirigeants de plateformes restés inactifs après un signalement PHAROS."}),
    ("retailleau-immigration-001", {"texte": "Porter à dix ans de vie en France la condition d'acquisition de la nationalité par décret."}),
    ("retailleau-immigration-004", {"texte": "Exiger un « passeport républicain » pour tout membre de famille rejoignant un étranger."}),
    ("retailleau-immigration-006", {"texte": "Maintenir en rétention jusqu'à 24 mois les sortants de prison et profils dangereux.", "chiffrage": None}),
    ("retailleau-ecologie_energie-003", {"texte": "Supprimer les avantages fiscaux et tarifaires des installations photovoltaïques mises en service après la promulgation de la loi."}),
    ("retailleau-ecologie_energie-005", {"texte": "Abaisser le coefficient d'énergie primaire du DPE de 1,9 à 1,2.", "chiffrage": None}),
    ("retailleau-agriculture-006", {"texte": "Relever le seuil de dégressivité des aides PAC de 52 à 100 hectares."}),
    ("villepin-sante-001", {"texte": "Clarifier les rôles de l'assurance maladie et des complémentaires santé.", "niveau": "orientation"}),
    ("villepin-education-001", {"texte": "Organiser une conférence sociale des métiers pédagogiques."}),
    ("villepin-agriculture-004", {"texte": "Restaurer les haies, bandes enherbées et mares.", "niveau": "orientation"}),
]

# Entrées retirées : presse sans citation directe du candidat sur la mesure
RETRAITS = {
    "glucksmann-europe_international_defense-003": "Article en anglais qui paraphrase le candidat sans le citer directement sur la mesure (règle : presse acceptée seulement avec citation directe).",
}

# Le Pen : comptes rendus du journal de campagne, pas un programme
LEPEN_JOURNAL = "marinelepen.com"

# Statut des programmes (critère unique, voir schema.md)
CANDIDATS = {
    "glucksmann": {"url_programme": "https://glucks2027.fr/revolution-ecologique/", "date_programme": None},
}

modifies = set(MODIFS)
journal = []
for f in sorted(C.glob("*.json")):
    d = json.loads(f.read_text(encoding="utf-8"))
    cid = d["candidat"]["id"]
    if cid in CANDIDATS:
        d["candidat"].update(CANDIDATS[cid])
    props = []
    for p in d["propositions"]:
        if p["id"] in RETRAITS:
            journal.append(f"- {p['id']} retirée : {RETRAITS[p['id']]}")
            continue
        if p["id"] in MODIFS:
            p.update(MODIFS[p["id"]])
        if cid == "lepen" and p["type_source"] == "programme_officiel" and LEPEN_JOURNAL in p["source_url"]:
            p["type_source"] = "discours"
            journal.append(f"- {p['id']} : type_source programme_officiel → discours (journal de campagne)")
        r = res.get(p["id"], {})
        p["verifie"] = (r.get("statut") == "ok" and r.get("controle") == "relecture_source" and p["id"] not in modifies)
        props.append(p)
    # découpages
    for orig, champs in DECOUPAGES:
        if not orig.startswith(cid + "-"):
            continue
        base = next(p for p in props if p["id"] == orig)
        theme = base["theme_principal"]
        nums = [int(p["id"].rsplit("-", 1)[1]) for p in props if p["id"].startswith(f"{cid}-{theme}-")]
        n = copy.deepcopy(base)
        n.update(champs)
        n["id"] = f"{cid}-{theme}-{max(nums) + 1:03d}"
        n["historique"] = []
        n["verifie"] = False
        props.append(n)
        journal.append(f"- {orig} scindée → {n['id']}")
    d["propositions"] = props
    f.write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

for k in MODIFS:
    journal.append(f"- {k} corrigée ({', '.join(MODIFS[k])})")
print("\n".join(journal))
