# Schéma des données et règles de collecte

Comparateur neutre et sourcé des propositions des candidats à l'élection présidentielle française de 2027 (1er tour le 11 avril 2027, 2nd tour le 25 avril 2027).

## 1. Fichiers

| Fichier | Contenu |
|---|---|
| `data/programmes.json` | Fichier fusionné, lu par `index.html` |
| `data/candidats/<id>.json` | Propositions d'un candidat (tableau `propositions` + bloc `candidat`) |
| `data/candidats/<id>_sources.md` | Journal de recherche : requêtes, sites consultés, sources écartées et pourquoi |
| `data/selection/<id>.json` | Ordre de sélection d'un candidat : priorités de la campagne, interventions, rang (section 5) |
| `data/arcom.json` | Temps de parole mensuel de chaque candidat, en secondes, produit par `scripts/arcom.py` à partir des fichiers de l'Arcom ; jamais modifié à la main |
| `data/verification.md` | Rapport du vérificateur indépendant |
| `data/changelog/AAAA-MM-JJ.md` | Changements de chaque mise à jour hebdomadaire |

## 2. Structure de `programmes.json`

```json
{
  "maj": "AAAA-MM-JJ",
  "candidats": [{
    "id": "lepen",
    "nom": "Marine Le Pen",
    "nom_famille": "Le Pen",
    "parti": "Rassemblement national",
    "couleur": "#8A6A00",
    "programme_publie": false,
    "url_programme": null,
    "date_programme": null,
    "date_candidature": "AAAA-MM-JJ",
    "source_candidature": "URL"
  }],
  "themes": [{ "id": "sante", "libelle": "Santé" }],
  "propositions": [{
    "id": "lepen-sante-001",
    "candidat": "lepen",
    "theme_principal": "sante",
    "themes_secondaires": [],
    "niveau": "mesure | orientation",
    "texte": "Reformulation factuelle",
    "chiffrage": null,
    "source_url": "URL d'origine",
    "archive_url": "URL Wayback Machine ou null",
    "archive_note": null,
    "source_titre": "Titre de la source",
    "type_source": "programme_officiel | discours | interview | presse_citation",
    "porte_parole": null,
    "date": "AAAA-MM-JJ",
    "historique": [],
    "verifie": false,
    "selection": "retenue | reserve",
    "motif_selection": "priorite_campagne | annonce_campagne | selection_provisoire | hors_selection"
  }]
}
```

Champs ajoutés au gabarit initial (documentés ici) :
- `nom_famille` : sert au tri alphabétique des colonnes (« Le Pen » trié à L, « de Villepin » trié à V).
- `date_candidature`, `source_candidature` : bornent la période de collecte.
- `archive_note` : explication si l'archivage a échoué (`archive_url` vaut alors `null`).

### Statut du programme (critère unique pour tous les candidats)
- `programme_publie = true` : le candidat a présenté un document comme son programme présidentiel, et aucun volet n'est annoncé comme « à venir ». Des compléments ultérieurs ne changent pas ce statut.
- `programme_publie = false` : pas de programme, ou programme partiel avec des volets annoncés à venir (ex. volume 2 annoncé, thèmes marqués « à venir »). `url_programme` et `date_programme` peuvent alors pointer vers la partie déjà publiée ; la page affiche « programme partiel en ligne ».

### Type de source `programme_officiel`
Document programmatique publié par la campagne : programme, livret thématique, pages « projet » ou « mesures » du site de campagne, même partiels. Les comptes rendus de conférences de presse ou de déplacements publiés sur le site de campagne (« journal de campagne ») sont des `discours`. Une lettre de candidature est un `discours`. Les pages programme d'un parti ne sont retenues que si elles ont été publiées ou réaffirmées depuis la candidature, et ce point est documenté dans le fichier sources.

### Détail des champs d'une proposition
- `id` : `<candidat>-<theme_principal>-<numéro sur 3 chiffres>`, unique.
- `chiffrage` : chaîne ou `null`. Uniquement le chiffrage annoncé par le candidat lui-même.
- `porte_parole` : nom du porte-parole de campagne si la déclaration vient de lui, sinon `null`.
- `date` : date de la déclaration (pas la date de consultation).
- `historique` : tableau d'objets `{ "date", "texte", "source_url", "archive_url" }` décrivant les positions antérieures, du plus ancien au plus récent, quand le candidat a changé de position. L'entrée elle-même porte la position la plus récente.
- `verifie` : `true` seulement après relecture par le vérificateur.
- `selection`, `motif_selection` : posés dans `programmes.json` par `scripts/selection.py`, jamais à la main ni dans `data/candidats/`. `retenue` : affichée d'emblée ; `reserve` : consultable sous la case, sur la fiche et dans la page Faisabilité (case à cocher).

### Thèmes (identifiants fixes)
| id | libellé |
|---|---|
| economie_fiscalite | Économie et fiscalité |
| travail_retraites | Travail et retraites |
| pouvoir_achat | Pouvoir d'achat |
| sante | Santé |
| education | Éducation |
| securite_justice | Sécurité et justice |
| immigration | Immigration |
| ecologie_energie | Écologie et énergie |
| logement | Logement |
| agriculture | Agriculture |
| europe_international_defense | Europe, international et défense |
| institutions_democratie | Institutions et démocratie |
| autres_sujets | Autres sujets |

## 3. Règles de collecte (non négociables)

### Qui parle
Ne retenir que ce qui vient du candidat lui-même, de son programme ou de ses porte-parole de campagne officiellement désignés. Une déclaration d'un dirigeant de parti qui n'est pas porte-parole de campagne n'engage pas le candidat.

### Période
Ne retenir que les déclarations faites depuis la déclaration de candidature (campagne 2027). Une position plus ancienne (programme 2022, par exemple) ne compte que si le candidat l'a réaffirmée pendant la campagne ; on cite alors la réaffirmation.

### Alliances et retraits
Une mesure d'un allié ou d'un accord entre partis (par exemple l'accord LFI-Écologistes) n'est attribuée au candidat que s'il l'a reprise publiquement. On cite alors la source de cette reprise.

### Sources
- Acceptées : programme officiel, site de campagne, discours, interviews du candidat ou de ses porte-parole.
- Une proposition de loi déposée par le candidat n'est pas une source : seuls les parlementaires peuvent en déposer. S'il la reprend pendant la campagne, on cite cette prise de parole (règle du 28 décembre 2026).
- Un article de presse n'est accepté que s'il cite directement le candidat : `type_source = "presse_citation"`.
- Une tribune **signée par le candidat** est acceptée : c'est sa parole directe (`type_source = "discours"`, « tribune » indiqué dans `source_titre`).
- Jamais acceptés : éditoriaux, tribunes de tiers, chroniques et analyses, quel que soit le média.
- Pour chaque source : URL d'origine + URL d'archive Wayback Machine (capture existante, ou capture demandée via `https://web.archive.org/save/<url>`). Si l'archivage échoue : `archive_url = null` et explication dans `archive_note`.

### Mesure ou orientation
- `mesure` : précise et vérifiable (montant, taux, date, dispositif nommé). Ex. : « TVA sur l'énergie à 5,5 % ».
- `orientation` : intention générale. Ex. : « baisser les impôts des classes moyennes ».
- Une entrée = une seule mesure. Découper les propositions qui en regroupent plusieurs.

### Thèmes
Un seul `theme_principal`, plus des `themes_secondaires` facultatifs. Le thème principal est celui du public ou du secteur visé en premier. En cas de doute, le thème le plus spécifique (ex. `pouvoir_achat` plutôt que `economie_fiscalite` pour une baisse de TVA sur un produit de consommation).
`autres_sujets` ne sert que si aucun des douze autres thèmes ne convient (culture, numérique, protection de l'enfance, handicap…) ; jamais par défaut, et la raison est notée dans le fichier sources. Une mesure sur l'outre-mer va dans le thème de son objet. Même mesure, même thème pour tous les candidats : comparer avec les entrées existantes avant de classer.

### Formulation
- Reformulation factuelle en 1 à 2 phrases, même gabarit pour tous : « [Verbe à l'infinitif] [objet] [modalité chiffrée éventuelle] ». Ex. : « Abaisser la TVA sur l'énergie à 5,5 %. »
- Jamais de longs passages copiés. Une citation, si indispensable, fait moins de 15 mots.
- Mots interdits (et variantes) : ambitieux, irréaliste, choc, radical, extrême, populiste, démagogique, courageux, historique, flou, coûteux, généreux, phare, emblématique, controversé.
- Chiffrage uniquement s'il est annoncé par le candidat. Jamais d'estimation externe.
- Aucun résultat sur un thème : « Pas de proposition identifiée à ce jour » (affiché par la page ; aucune entrée n'est inventée ni déduite).
- Changement de position : conserver les deux versions datées dans `historique`.

### Équité
Même effort de recherche pour chaque candidat : mêmes types de sources consultés, même nombre minimal de requêtes par thème (au moins 2 requêtes par thème, soit au moins 24 requêtes thématiques, plus les requêtes générales sur le programme et la candidature). Chaque fichier `<id>_sources.md` le documente.
Plafond commun : au plus 6 propositions **retenues** par thème et par candidat, choisies par la règle de la section 5. Les autres propositions recensées restent en réserve, consultables.

## 4. Couleurs des candidats
Couleurs neutres, distinctes entre elles, qui ne reprennent pas les couleurs des partis, et assez foncées pour un texte blanc lisible (contraste ≥ 4,5:1).

## 5. Règle de sélection (validée le 21 décembre 2026)

Principe : **c'est le candidat qui choisit, on ne complète pas.** Même règle pour tous, appliquée par `scripts/selection.py`.

1. Au plus 6 propositions retenues par thème et par candidat, sur 13 thèmes.
2. D'abord les mesures que la campagne désigne elle-même comme prioritaires dans un document officiel (« mesures clés », « propositions phares », « engagements », synthèses). Ne comptent pas : l'ordre de présentation, le gras, la longueur, le choix d'un média. S'il y en a plus de 6 : le plus grand nombre d'interventions, puis l'ordre du programme.
3. S'il en reste moins de 6 : celles que le candidat a annoncées lui-même (discours, interview, citation directe, tribune signée), par nombre d'interventions puis première date.
4. On ne complète jamais avec l'ordre des pages : un thème peut compter moins de 6 propositions.
5. Les propositions non retenues sont gardées en réserve et restent consultables.
6. Programme pas encore publié : « sélection provisoire », même plafond. Au-delà de 6 : nombre d'interventions, puis mesures avant orientations (départage ajouté le 29 décembre 2026), puis formulation la plus récente, puis ordre de la source. Un programme publié en partie, avec des priorités désignées, suit la règle des programmes (`programme_partiel: true`).

**Compter une intervention.** Une prise de parole compte une fois, quel que soit le nombre d'articles qui la rapportent. Le programme et sa présentation comptent ensemble pour une. Une mention compte si elle formule la même mesure, pas seulement le même sujet.

**Doublons.** Deux propositions de même fond n'occupent qu'une place : on garde celle qui est déjà publiée.

**Entrée d'un candidat.** Il entre dès qu'il a déclaré sa candidature et publié un programme, sur décision de l'éditeur. À la publication de la liste officielle par le Conseil constitutionnel, seuls les candidats officiels restent ; les autres sont archivés avec une mention.

### Format de `data/selection/<id>.json`
```json
{ "candidat": "attal", "mode": "programme | provisoire", "programme_partiel": false,
  "interventions": { "D01": {"date": "AAAA-MM-JJ", "intervention": "Interview…", "url": "…"} },
  "themes": { "sante": [
    { "id": "attal-sante-007", "base": "priorite | annonce | aucune", "interventions": ["D00", "D01"], "position": 3 },
    { "id": null, "texte": "Priorité repérée, pas encore rédigée", "source_url": "…", "base": "priorite", "interventions": ["D00"], "position": 8 } ] } }
```
- `base` : `priorite` (désignée par la campagne), `annonce` (annoncée par le candidat), `aucune` (ni l'une ni l'autre : toujours en réserve en mode programme ; sans effet en mode provisoire).
- `position` : ordre du programme ou de la source.
- `id: null` : proposition repérée mais non rédigée. Si elle atteint le rang 6, le script affiche « à rédiger ».
- Le rang n'est jamais écrit : il est recalculé à chaque passage.
