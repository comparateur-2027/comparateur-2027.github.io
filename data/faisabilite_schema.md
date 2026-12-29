# Faisabilité juridique des mesures : règles (version 1, juridique seulement)

Statut : VALIDÉ le 2026-12-18 ; périmètre étendu à 8 candidats le 2026-12-19, puis à 19 les 2026-12-22 et 23 (pour les onze derniers : mesures retenues seulement).
Couche distincte des propositions : elle ne modifie jamais `programmes.json`. Le volet budgétaire viendra dans un second temps.

## 1. Périmètre
- Seules les entrées `niveau = "mesure"` sont examinées ; les orientations sont trop générales pour une qualification juridique.
- Décision du 2026-12-19 : les 8 candidats sont analysés dès maintenant, avec la même grille, sur leurs mesures connues à la date d'analyse (programme complet ou partiel).
- Les analyses sont mises à jour lors de l'intégration des programmes définitifs : nouvelles mesures qualifiées, mesures modifiées requalifiées, `date_analyse` actualisée. Le statut du programme (complet ou non) est affiché à côté de l'analyse.
- Phase 1 (2026-12-18) : attal, melenchon, villepin. Phase 2 (2026-12-19) : glucksmann, lepen, lisnard, philippe, retailleau.

## 2. Critères (constats factuels, aucune note)
| Critère | Valeurs possibles |
|---|---|
| `vehicule` | aucun_texte, resolution_assemblee, reglementaire (décret/arrêté), loi_ordinaire, loi_organique, loi_finances, revision_constitutionnelle, referendum_art11, accord_international, indetermine |
| `droit_ue` | compatible, renegociation_necessaire, derogation_necessaire, incompatible_en_l_etat, sans_objet, indetermine |
| `obstacle_constitutionnel` | aucun_identifie, jurisprudence_contraire (citer la décision), debattu |
| `delai_annonce_compatible` | oui, non, pas_de_delai_annonce, indetermine |

Chaque critère comporte : `source_consultee` (true seulement si le contenu de la source a réellement été lu par la revue ; false si illisible ; null = à confirmer — un critère non confirmé n'est jamais affiché comme établi), `constat` (une phrase neutre), `fondement` (article, décision du Conseil constitutionnel, arrêt de la CJUE, texte européen), `source_url` et `archive_url`.

## 3. Sources admises
Constitution, Légifrance, décisions du Conseil constitutionnel, du Conseil d'État et de la CJUE, EUR-Lex, avis publiés du Conseil d'État, rapports parlementaires. Analyses universitaires signées : seulement pour documenter un débat, jamais comme seule source. Pas d'éditoriaux ni de tribunes.

## 4. Formulation
- Constats du type « Nécessite une révision constitutionnelle (art. 89) ».
- Interdits : faisable, infaisable, irréalisable, impossible, illégal (sauf citation d'une décision qui le juge), ainsi que les mots interdits de `schema.md`.
- En cas de désaccord entre l'analyse et la revue contradictoire : valeur `debattu`, avec les deux positions sourcées.

## 5. Processus
1. Tri des mesures concernées (Haiku).
2. Qualification juridique, un agent par candidat. Phase 1 : Opus ; phase 2 : Sonnet (arbitrage coût/qualité du 2026-12-19). L'écart est compensé par une revue contradictoire identique pour les 8 (étape 4, Opus).
3. Confirmation des sources : lecture réelle de chaque texte cité (Légifrance via le connecteur OpenLegi, EUR-Lex, site du Conseil constitutionnel) ; `source_consultee` passe à true seulement après lecture (Sonnet).
4. Revue contradictoire par un agent distinct (Opus).
5. Contrôle des liens, des archives et des mots interdits (scripts).
6. Même grille pour tous ; un journal par candidat dans `data/faisabilite/<id>_sources.md`.

## 6. Format : `data/faisabilite/<id>.json`
```json
{ "proposition": "attal-economie_fiscalite-003",
  "vehicule": {"valeur": "revision_constitutionnelle", "constat": "...", "fondement": "Constitution, art. 89", "source_url": "...", "archive_url": "..."},
  "droit_ue": {...}, "obstacle_constitutionnel": {...}, "delai_annonce_compatible": {...},
  "revue_contradictoire": {"accord": true, "note": null},
  "date_analyse": "AAAA-MM-JJ" }
```

## 7. Affichage
Page « Faisabilité juridique » (faisabilite.html), sous-titre « Quels textes faudrait-il changer pour appliquer chaque mesure ? »,, avec en tête cet avertissement : « Ces éléments décrivent les conditions juridiques de mise en œuvre, pas l'opportunité des mesures. »

### Champs complémentaires (ajoutés le 2026-12-20)
- `annonce` (seulement si une condition lourde vérifiée existe) : `{"valeur": "oui|non|partiel", "justification": "...", "source_lue": true, "date": "AAAA-MM-JJ"}`. Indique si le candidat présente lui-même la révision constitutionnelle ou le changement de règle européenne. Établi en relisant la source de la proposition, jamais par déduction.
- `precision_affichage` (facultatif) : une phrase affichée avec le classement quand la condition lourde ne porte que sur une partie de la mesure.
- Chaque critère porte aussi `source_consultee` (vrai seulement après lecture du texte) et `confirmation` `{verdict, note, date}`.

### Valeurs de `vehicule` ajoutées le 2026-12-29
- `aucun_texte` : la mesure maintient une règle ou une situation en vigueur, qui suffit à l'appliquer telle qu'elle est formulée. Quel que soit le rang de cette règle (Constitution, traité, loi, décret). Ne convient pas si le droit en vigueur prévoit déjà un changement que la mesure devrait empêcher, si la mesure accompagne une réforme qui modifie la règle, ou si elle suppose un acte pour être tenue. Un engagement de ne pas faire relève de `aucun_texte` seulement si l'abstention suffit : aucun texte en vigueur n'oblige à adopter l'acte exclu, ne programme l'évolution à éviter, et aucun engagement déjà pris n'est à défaire.
- `resolution_assemblee` : modification du règlement de l'Assemblée nationale ou du Sénat, par résolution soumise au Conseil constitutionnel (Constitution, art. 61). Les règlements des assemblées sont une source admise.

### Classement affiché (6 catégories, aucune note)
1. **Constitution ou droit européen en jeu : ce n'est pas annoncé** (code `obstacle`, condition lourde non évoquée) : révision de la Constitution (y compris par l'article 11), renégociation, dérogation ou incompatibilité avec le droit de l'Union, ou décision contraire du Conseil constitutionnel, source vérifiée, et `annonce` différent de « oui ».
2. **Constitution ou droit européen en jeu : c'est annoncé** (code `annonce`) : mêmes conditions, `annonce` = « oui ».
3. **Débattu ou à confirmer** (code `debat`) : `obstacle_constitutionnel` = débattu, ou condition lourde dont la source n'a pas été relue.
4. **Pas assez précis, ou accord avec d'autres États** (code `imprecis` ; chaque mesure indique lequel des deux cas la concerne) : véhicule ou droit de l'Union indéterminé, ou accord international.
5. **Un décret ou une loi** (code `simple`, référendum prévu par la Constitution compris) : tout le reste. `resolution_assemblee` y est rangée, avec sa propre étiquette.
6. **Aucun texte à changer** (code `maintien`) : `aucun_texte`, sans condition lourde ni débat.
Le délai annoncé est affiché mais n'entre pas dans le classement. Le code de référence est `assets/commun.js` (fonction `classer`). Libellés simplifiés le 2026-12-24, sans changement de classement.
