# Vérification du 2026-12-30

Vérificateur distinct des rédacteurs. Périmètre : les 77 entrées ajoutées au rattrapage des annonces signalées, la correction d'attal-pouvoir_achat-001, et les rattachements d'interventions.

## Méthode
- Chaque source relue en ligne (cahier.json, contre-budget, pages de campagne, messages sur X, articles) ; le livret d'Attal dans sa copie texte locale, le PDF étant identique à celui des rédacteurs.
- Même barre que le 29/12 ; pour la presse, une citation directe (un titre de vidéo n'en est pas une).
- Aucune adresse d'archive testée : archive.org répond « Too Many Requests ».
- Contrôles par script : JSON lisibles, identifiants uniques et inscrits dans la sélection, nouveaux identifiants sans trou, entrées antérieures inchangées sauf attal-pouvoir_achat-001.

| Candidat | Relues | Conformes | Corrigées | Supprimées | Non vérifiées | Gardées (`verifie: true`) |
|---|---|---|---|---|---|---|
| attal | 12 | 12 | 0 | 0 | 0 | 12 |
| glucksmann | 26 | 25 | 1 | 0 | 0 | 26 |
| mikolajczak | 26 | 25 | 1 | 0 | 0 | 26 |
| lepen | 4 | 2 | 2 | 0 | 0 | 6 (dont 2 issues du découpage) |
| polony | 4 | 1 | 0 | 3 | 0 | 1 |
| retailleau | 3 | 3 | 0 | 0 | 0 | 3 |
| lisnard | 1 | 1 | 0 | 0 | 0 | 1 |
| villepin | 1 | 0 | 1 | 0 | 0 | 1 |
| collovati | 1 | 1 | 0 | 0 | 0 | 1 |
| **Total** | **78** | **70** | **5** | **3** | **0** | **77** |

## Corrections et suppressions

| Entrée | Décision |
|---|---|
| glucksmann-education-006 | réduite à « ne supprimer aucun poste » (l'allègement des classes est education-002) |
| mikolajczak-ecologie_energie-014 | écoles « maternelles » et établissements pour personnes handicapées |
| lepen-europe_international_defense-017 | trois mesures : 017 armes, 018 aide humanitaire, 019 formation |
| lepen Palestine (ex 018, désormais 020) | condition ajoutée : reconnaissance réservée au moment où l'État ne sera plus aux mains du Hamas |
| villepin-pouvoir_achat-008 | chiffrage retiré : montant par enfant, pas un coût |
| polony-education-028 (Parcoursup), europe_international_defense-006 (Ukraine), -007 (désobéir) | supprimées : source = titre de vidéo ; interventions D18 à D20 retirées ; l'ancienne education-029 devient 028 |

## Points tranchés
- **Contre-budget de Mikolajczak** : accepté. Publié le 18/11, après le lancement de campagne, cité et signé « candidat à l'élection présidentielle », présenté comme « première pierre » ; 45 entrées publiées en viennent déjà. Il est borné à 2027 et renvoie les réformes au programme sur cinq ans : ce n'est pas un engagement de quinquennat. Les 25 ajouts sans citation sont en base « aucune » (réserve). Pas de doublon avec les 132 entrées antérieures.
- **Cahier de Noël** : document de campagne. Les répliques du bingo qui énoncent une action sont gardées ; les jeux (mots croisés, QCM) et l'humour ne sont pas comptés.
- **attal-pouvoir_achat-001** : la fiche de la mesure porte bien « sur les 3 000 premiers euros bruts de chaque salaire ». Formulation gardée : le livret p. 16 vise tous les salariés, et 270 € correspond à la CSG sur 3 000 € bruts. La p. 17 (« salaires inférieurs à 3 000 € ») a un autre périmètre.
- **lisnard-travail_retraites-005 et -007** : pas d'`historique`. L'âge légal de 65 ans (22/11) et le choix de l'âge selon les cotisations (13/12, à propos de la part capitalisée) peuvent se cumuler ; aucune déclaration n'abandonne les 65 ans.

## Rattachements
- attal : D11 à pouvoir_achat-003, 004 ; D12 à education-001, 003, 008 ; D13 à economie_fiscalite-001, 002, 003, 007, ecologie_energie-001, 007, 008, europe_international_defense-004 ; D14 à europe_international_defense-005 ; D15 à education-001, 002, 003, 005, 010, ecologie_energie-008, 012, economie_fiscalite-003, 007, 009, 010, sante-001, travail_retraites-009, institutions_democratie-003, europe_international_defense-004, 009, 011, pouvoir_achat-008 et la « coalition des démocrates » (depuis rédigée : institutions_democratie-011).
- lepen (15/12) : pouvoir_achat-001, economie_fiscalite-004, securite_justice-006.
- dupont-aignan : D06 à europe_international_defense-002 ; D07 retirée de securite_justice-019.
- villepin : D08 à institutions_democratie-002.

## À trancher par l'éditeur
- polony : accepter ou non une phrase d'elle reproduite en titre de vidéo (Parcoursup surtout) ; sinon transcription à chercher. Autre titre repéré, du 14/10 : aide à l'Ukraine conditionnée à des armes européennes.
- dupont-aignan-securite_justice-019 : « doublement » du budget de la justice (18/12) contre 10,1 à 15 milliards au programme ; changement de position possible, entrée publiée non modifiée.
- attal : 14 réacteurs (23/09, 10/10) contre « six EPR2 de plus » (ecologie_energie-001) ; loi sur dix ans le 23/09, cinq ans au livret.
- mikolajczak : reprises du projet de loi de finances et mesures propres à 2026 ou 2027 (raffineurs 2026) à conserver ou non ; glucksmann-pouvoir_achat-007 (marges, `pouvoir_achat`) est proche de mikolajczak-agriculture-005 (`agriculture`).
- glucksmann : service civique obligatoire de dix mois (définition de mots croisés) et CSG progressive (QCM) non retenus.
- villepin-pouvoir_achat-008 recoupe peut-être economie_fiscalite-005 (comptes des nouveau-nés).
- Restent à `verifie: false`, hors périmètre : retailleau-europe_international_defense-002, glucksmann-europe_international_defense-006.
- `data/programmes.json` non touché : à reconstruire.


## Contrôles complémentaires

- **attal-institutions_democratie-011** : conforme au livret (proposition 71, p. 68) : texte, niveau `orientation`, thème. `verifie: true` ; le total ci-dessus passe à 79 relues et 78 gardées.
- **franceinfo du 16/11** (Le Pen et l'ambassadeur d'Ukraine) : rattachements à europe_international_defense-002 et -018 maintenus. Ses propos sont rapportés d'après un communiqué du RN, qui les cite ; recevables pour compter une intervention. L'article dit « dans les prochains mois » et ne redit pas les six mois. Il mentionne aussi des « dons de matériel », non rattachés à -017 (livraison d'armes).
- **LCP du 15/11** (`L-I8` et clé à adresse) : aucune entrée ne porte les deux, donc aucun double compte et pas de fusion.
- **Autres clés en double, non modifiées** (clés de même date seulement) :
  - avec double compte : melenchon `D07` et `D08` (conférence du 14/10 : pouvoir_achat-001, 005, 006) ; melenchon `D00` et `D01` (programme et sa parution : logement-008, 009) ; polony `D00` et `D01` (programme et meeting du 12/12 : ecologie_energie-004, europe_international_defense-001).
  - sans double compte : lepen `L-I1`, `L-I4`, `L-I5`, `L-I6` et leurs clés à adresse ; attal `D06` et `src-attal-europe_international_defense-004` ; glucksmann `G-PROG` et les clés du 09/11, `G-MEETING` et les comptes rendus du 06/12 ; melenchon `D03` et `D05`, `src-melenchon-…` (même conférence que D07) ; philippe `D16` et `src-philippe-…` ; lisnard, les deux clés du 10/12 et du 13/12.
- Suite donnée par le coordinateur : les sept doubles comptes de Mélenchon (pouvoir_achat-001, 005 et 006, logement-008 et 009) et de Polony (ecologie_energie-004, europe_international_defense-001) sont retirés de la sélection. Aucun changement d'affichage.

## Rédaction des propositions repérées

Vérificateur distinct des rédacteurs. Périmètre : les 130 entrées rédigées depuis les lignes `id: null` (melenchon 47, villepin 35, attal 28, philippe 20), et les lignes fusionnée ou laissées par le rédacteur de Philippe.

Sources relues : melenchon2027.fr dans le navigateur intégré (la requête directe reçoit une erreur 403) ; lafrancehumaniste.fr et edouardphilippe.fr en texte intégral par requête directe (le site de Philippe a ensuite répondu 403 à une seconde série de requêtes : non réessayé) ; livret d'Attal en PDF ; article d'Acteurs Publics du 18/11 dans le navigateur. Aucune adresse d'archive testée.

| Candidat | Relues | Fusionnées (supprimées) | Ajoutées | Gardées (`verifie: true`) | Non vérifiées |
|---|---|---|---|---|---|
| melenchon | 47 | 3 | 0 | 44 | 0 |
| villepin | 35 | 1 | 0 | 34 | 0 |
| attal | 28 | 1 | 0 | 27 | 0 |
| philippe | 20 | 0 | 3 | 23 | 0 |
| **Total** | **130** | **5** | **3** | **128** | **0** |

Les trois ajouts sont écrits par le vérificateur : personne d'autre ne les a relus.

Second regard du 30 décembre 2026 (rédacteur de Philippe) sur ces trois ajouts : philippe-ecologie_energie-014, institutions_democratie-018 et -019 relus contre la page Énergie et l'article d'Acteurs Publics (citations directes du candidat pour 018 et 019) ; conformes, aucune correction. Recoupement signalé : le prix du carbone aux frontières figure aussi dans europe_international_defense-009.

| Entrée (identifiants après renumérotation) | Décision et raison |
|---|---|
| melenchon-economie_fiscalite-014 | Fusion avec l'ex-015 (associations) : une seule mesure clé, « généraliser l'ESS et protéger le secteur associatif » |
| melenchon-europe_international_defense-021 | Fusion avec l'ex-022 (CNUCED) : une seule mesure clé |
| melenchon-institutions_democratie-024 | Fusion avec l'ex-025 (libre association des communes) : une seule mesure clé |
| melenchon-travail_retraites-011 | Chiffre retiré : la page écrit « temps partiel contraint qui touche à 80 % des femmes », formule ambiguë qu'aucun autre passage n'éclaire |
| melenchon-europe_international_defense-020 | Ajout de « le droit international et » |
| villepin-travail_retraites-010 | Fusion avec l'ex-011 : revenu de transition et requalification forment la même proposition 158 (sécurité sociale professionnelle) |
| villepin-economie_fiscalite-010 | Reformulée : le plan d'abord, l'objectif de 3 % du PIB ensuite ; les 5 Md€ sont annoncés pour le plan, et le chiffrage le dit |
| villepin-securite_justice-011 | Ajout de la conséquence du dispositif : protection sous 24 h, logement sous 72 h |
| villepin-institutions_democratie-012 | « un an de débat » retiré : autre proposition (chapitre 2, n° 17), déjà couverte par institutions_democratie-001 |
| attal-agriculture-010 | Fusion avec l'ex-011 (haies) : même phrase, même objet ; « pas d'interdiction sans solution » reste séparé |
| attal-securite_justice-015 | Ex-institutions_democratie-014 (police du maire) : même thème que philippe-securite_justice-010 |
| attal-autres_sujets-007 | « patrimoine privé » précisé en « patrimoine culturel privé » (le livret dit « patrimoine historique privé » ; le mot « historique » est refusé par la fusion) |
| philippe-education-012 | Méthodes et horaires retirés : déjà dans education-002 (statut d'école autonome) |
| philippe-education-013 | Ex-travail_retraites-011 (apprentissage) : classé en `education` comme chez Polony et Mikolajczak ; travail_retraites-012 devient 011 |
| philippe-ecologie_energie-014 | Recréée : « renforcer le prix du carbone aux frontières » est une priorité de la page énergie ; europe_international_defense-009 est un ensemble contre la concurrence chinoise, qui cite le même instrument |
| philippe-institutions_democratie-018, 019 | Lignes laissées, désormais rédigées (statut de droit privé ; corps préfectoral) : introuvables sur les pages du programme consultées, citations directes dans Acteurs Publics du 18/11 (`presse_citation`, archive à faire) |

Contrôles par script : JSON lisibles, identifiants uniques, inscrits dans la sélection sous leur thème, aucun nouveau trou de numérotation, plus aucune ligne `id: null` chez les quatre, entrées et lignes de sélection antérieures inchangées. Essai de `fusion.py` puis `selection.py` sur une copie : aucune des 128 entrées n'est « retenue » ; toutes vont en réserve.

### Points non résolus
- `data/programmes.json` non touché par le vérificateur : à reconstruire.
- philippe-autres_sujets-010 (répit des aidants) laissé en `autres_sujets` (handicap) ; polony-sante-016 est en `sante`.
- melenchon-economie_fiscalite-014 (ESS) en `economie_fiscalite` ; les mesures voisines de Mikolajczak et Glucksmann sont en `autres_sujets`.
- attal-economie_fiscalite-012 (règlement européen sur l'IA) et villepin-institutions_democratie-013 (commission contre le racisme) : thèmes discutables, non déplacés.
- melenchon-europe_international_defense-019 (ONU seul organe légitime) est proche de l'entrée publiée -015 (défendre l'ONU) ; gardées toutes deux.
- attal-travail_retraites-012 : l'exemple des parents seuls (p. 52) et le nom « contrat rythme de vie » (p. 54) sont dans deux passages distincts.
- Propositions vues dans les mêmes passages, sans ligne de repérage ni entrée : remboursement des psychologues (Attal, p. 48) ; responsabilité d'éditeur des plateformes (Villepin, proposition 29).

## Revue complète du site de Bruno Retailleau

87 entrées relues une à une sur le texte intégral de leur page, avec les 9 pages laissées sans entrée. **86 gardées** : 85 en `verifie: true`, 1 réécrite par le vérificateur et laissée en `verifie: false`.

**Corrections**
- Supprimée : l'ex-travail_retraites-007 (n°26, 11/09). Les pages n°109 et n°110 (15/10) reprennent le même engagement en le modifiant (surcote maintenue après 65 ans, cumul limité à 24 heures). La version du 11/09 passe dans l'`historique` de travail_retraites-011 et 012. Les nouveaux identifiants 008 à 015 deviennent 007 à 014.
- immigration-012 (n°121), **réécrite, à relire** : « Supprimer l'aide médicale d'État (AME). », au lieu d'un texte regroupant l'AME et la résidence de neuf mois.
- travail_retraites-012 : ajout de la condition oubliée, pension réduite de 30 % du salaire pendant le cumul.
- immigration-020 : « diviser par deux les arrivées » mêlait le flux (n°126) et l'effectif (n°138). Devient « revenir à 200 000 étudiants étrangers ».
- ecologie_energie-009 : « fournisseurs alternatifs volontaires ». ecologie_energie-011 : la baisse de 5 à 10 % est annoncée combinée à l'arrêt des subventions aux renouvelables. autres_sujets-001 : « fonctions sensibles » des opérateurs d'importance vitale.

**Points tranchés**
- n°121 : la page annonce un ensemble (« réduire les aides sociales accessibles aux étrangers ») fait de plusieurs mesures. Sa première, la carence de cinq ans, est déjà couverte par immigration-003. L'entrée retient l'AME, mesure recensée chez d'autres candidats, au même thème (`immigration`). Ce choix s'écarte de la stricte règle « titre ou accroche » : à confirmer par l'éditeur.
- n°45 et n°112 : la page du 11/09 (compte volontaire, « aucune cotisation nouvelle ») et celle du 15/10 (cotisation de 1 %) sont incompatibles sur le même compte. La plus récente est la version déjà publiée. L'ancienne est ajoutée dans l'`historique` de travail_retraites-002, comme le demande le schéma (versions datées en cas de changement). Seule entrée antérieure modifiée. Réserve : la page n°45 est toujours en ligne ; rien n'indique si le candidat présente cela comme un changement.
- n°50 : `institutions_democratie` confirmé, comme l'interdiction générale de sur-transposition de Lisnard. Les versions limitées à l'agriculture (Attal, Philippe) sont en `agriculture`, gardé ici en thème secondaire.
- Les 9 pages sans entrée (n°05, 11, 53, 76, 77, 81, 108, 116, 126) : engagement principal bien couvert.

**Limites signalées, sans modification**
- Entrées à plusieurs volets d'un même engagement : education-016 (modulation et référentiel de coûts ; les 2 à 3 Md€ portent sur le second), immigration-019, logement-014.
- Recoupement partiel entre agriculture-009 (n°54) et economie_fiscalite-027 (n°119) sur les subventions aux associations, avec des périmètres différents.

**Précisions à proposer à l'éditeur (textes publiés non modifiés), par ordre d'effet pour le lecteur**
1. logement-006 : réduction d'impôt plafonnée à 400 € plus 400 € par enfant mineur (n°77). Le texte actuel laisse croire à une déduction sans plafond.
2. travail_retraites-005 : la page n°93 prévoit la suspension des indemnités au refus d'« une offre » correspondant aux qualifications ; le texte publié dit la troisième offre raisonnable. Divergence possible, à vérifier avant tout changement.
3. agriculture-002 : le principe de précaution serait remplacé par un « principe de responsabilité et d'innovation », pas seulement supprimé (n°11).
4. immigration-003 : dix ans maintenus pour le minimum vieillesse (n°121).
- Sans effet notable sur le sens : immigration-001, travail_retraites-001, economie_fiscalite-001 et 003, logement-005, europe_international_defense-005.

## Prises de parole de Bruno Retailleau

Contrôle indépendant des 58 rattachements ajoutés le 30/12, sources relues.

- Confirmés : 42.
- Retirés (16) : 15 issus du livret agricole du 24/02 (document du parti, non signé de lui ; seul agriculture-003, antérieur, reste sur ses propos rapportés) ; travail_retraites-002 au 27/08 (synthèse collective du journaliste, pas ses paroles).
- Autres corrections : R-PLAN (12/10), compris dans R-PROG, retiré d'immigration-003 ; la clé du 16/11 et R-BFM, même passage BFMTV, sont réunies sous R-BFM (03/11).
- Sondage (15/09, 03/09, 22/09) : aucun oubli évident, aucun ajout.
- Total : 21 prises de parole, 244 rattachements.
- À noter : institutions_democratie-001 au 13/05 est une formulation plus étroite (référendum sur l'immigration et le pénal par l'article 11), conservée ; travail_retraites-011 au 22/09, borne d'exonération différente selon LCP (65 ans contre 63), conservé.

## Prises de parole de Dominique de Villepin et Nicolas Dupont-Aignan

Contrôle indépendant des rattachements ajoutés le 30/12 (35 et 107), sources relues.

- Villepin : 32 confirmés ; 3 retirés (bourse citée par le journaliste d'après le programme ; liaison « chaque jour » au lieu de toutes les heures ; compte « jusqu'à 10 000 € » au lieu de quelques dizaines de milliers). Aucun oubli évident ajouté. Total : 12 prises de parole, 187 rattachements.
- Dupont-Aignan : 104 confirmés ; 3 retirés (« rupture avec l'UE », trop général ; « Europe légère » sans la dissolution ; fausses cartes Vitale seulement comme argent « mal dépensé ») ; 2 ajoutés au 08/03/2025 (prisons, marché européen de l'électricité). Les clés du 25/03 et du 03/05/2026 sont supprimées. Total : 22 prises de parole, 277 rattachements.
- PolitiqueMatin (Villepin, 23/11, 25/11, 13/12, 14/12) : service de presse en ligne reconnu (Economie Matin SAS), qui nomme l'émission et attribue les propos ; accepté, pas traité comme agrégateur. Aucune source première écrite trouvée.
- Descriptions de vidéos : acceptées quand la chaîne cite le candidat ou lui attribue explicitement la mesure ; un thème évoqué ne suffit pas.
- À trancher par l'éditeur : le schéma (section 3) demande que la presse « cite directement » le candidat, or les comptes rendus PolitiqueMatin ne donnent que des propos rapportés ; europe-002 (08/03/2025 et 20/09/2025) repose surtout sur la fin de la contribution, la sortie restant un dernier recours ; institutions-007 (Villepin) rattaché quand un ou deux des quatre conseils sont cités ; pouvoir_achat-002 (Villepin, 10/12) : le ratio est repris, le seuil d'effectif n'est pas clair.

---
# Vérification du 2026-12-29

Vérificateur distinct des relecteurs. Périmètre : les 103 entrées ajoutées depuis les entretiens du Grand Continent de Philippe (11/12), Retailleau (14/12), Glucksmann (18/12) et Le Pen (09/12), et les rattachements de ces entretiens à des entrées existantes.

## Méthode
- Les quatre entretiens lus en entier dans leur copie texte locale.
- Même barre pour les quatre : engagement du candidat pour sa présidence ; statu quo gardé seulement contre un changement débattu dans l'entretien ; hypothèse gardée si l'objet est désigné et assumé ; généralités écartées.
- Comparaison avec les entrées existantes, avec les entrées tirées de leur entretien chez Mélenchon et Lisnard (étalon) et, pour les thèmes, avec les autres candidats.
- Une page de campagne de Retailleau (22/09, laïcité et racines) lue en ligne pour contrôler un rattachement. Aucune autre recherche web ; les adresses d'archive n'ont pas été testées.
- Contrôles par script : JSON lisibles, identifiants uniques, sans trou et inscrits dans la sélection, entrées antérieures inchangées, aucun mot interdit dans les ajouts.

| Candidat | Relues | Conformes | Corrigées | Supprimées | Ajoutées | Gardées (`verifie: true`) |
|---|---|---|---|---|---|---|
| philippe | 34 | 27 | 2 | 5 | 2 | 31 |
| retailleau | 14 | 12 | 2 | 0 | 3 | 17 |
| glucksmann | 21 | 14 | 5 | 2 | 0 | 19 |
| lepen | 34 | 23 | 6 | 5 | 1 | 30 |
| **Total** | **103** | **76** | **15** | **12** | **6** | **97** |

## Corrections (identifiants après renumérotation)

| Entrée | Correction |
|---|---|
| philippe-institutions_democratie-008 | retrait de la clause sur le dépôt des amendements : une seule proposition |
| philippe-institutions_democratie-013 | niveau `mesure`, comme les autres positions sur l'article 11 |
| retailleau-institutions_democratie-012 | retrait du commentaire « dont il juge… » ; niveau `mesure` |
| retailleau-immigration-010 | objet et condition de la refondation précisés |
| glucksmann-institutions_democratie-008 | phrase ambiguë : les trois négations sont explicitées |
| glucksmann-institutions_democratie-012 | formulation du seuil hésitant clarifiée |
| glucksmann-institutions_democratie-013 | gabarit resserré |
| glucksmann-institutions_democratie-015 | retrait du commentaire « désignée comme le bon échelon » |
| glucksmann-institutions_democratie-016 | retrait de la clause sur services publics et bureaucratie |
| lepen-institutions_democratie-008 | ajout : le référendum doit pouvoir porter sur tous les sujets (oubli) |
| lepen-institutions_democratie-016 | gabarit à l'infinitif, négation d'abord |
| lepen-institutions_democratie-017 | retrait du commentaire « ce qui laisserait… » |
| lepen-institutions_democratie-018 | ajout de la condition « peut-être » sur le référendum d'initiative populaire |
| lepen-europe_international_defense-010 | resserrée |
| lepen-europe_international_defense-007 | ex institutions_democratie-025 : thème `europe_international_defense`, comme retailleau-europe_international_defense-001 (supériorité de la Constitution) |

## Suppressions (anciens identifiants)

| Entrée | Raison |
|---|---|
| philippe-institutions_democratie-008 | Conserver l'article 16 « avec une extrême parcimonie » : généralité, aucun changement débattu (même sort que Le Pen) ; contenait un mot interdit |
| philippe-institutions_democratie-014 | loi d'habilitation référendaire : il « pose la question », sans s'approprier la mesure |
| philippe-economie_fiscalite-012 | autoroute en Guyane : opinion (« devrait être »), pas un engagement |
| philippe-securite_justice-012 | « traiter la sécurité » outre-mer : généralité |
| philippe-europe_international_defense-011 | peser plus tôt sur les normes européennes : généralité ; le refus de surtransposer est déjà repris |
| glucksmann-institutions_democratie-016 | « responsabilisation des acteurs sociaux » : formule sans objet précis |
| glucksmann-europe_international_defense-013 | politiques commerciales : « il devrait y avoir », dit à propos de l'Allemagne, pas un engagement |
| lepen-institutions_democratie-015 | respect de l'opposition : généralité (la mesure précise, motion de rejet, est conservée) |
| lepen-institutions_democratie-017 | article 16 en dernier recours : généralité (même sort que Philippe) |
| lepen-institutions_democratie-024 | coopérations entre départements : généralité |
| lepen-europe_international_defense-009 | renégocier « certains traités » : « il peut être utile », objet non désigné |
| lepen-europe_international_defense-016 | conférences mondiales : « nous pourrions », sujets non désignés ; contenait un mot interdit |

## Oublis ajoutés

| Entrée | Texte |
|---|---|
| philippe-institutions_democratie-017 | S'opposer à ce que les questions relatives à l'état civil ou à la nationalité puissent être soumises au référendum. |
| philippe-ecologie_energie-013 | Ne pas revenir sur la Charte de l'environnement, pourvu qu'elle ne soit pas utilisée contre l'aménagement du territoire et l'agriculture. |
| retailleau-institutions_democratie-017 | Conserver le bicamérisme, avec un Sénat représentant les territoires. |
| retailleau-institutions_democratie-018 | Conserver le mode de nomination actuel des membres du Conseil constitutionnel par le président de la République et les présidents des deux assemblées. |
| retailleau-europe_international_defense-006 | Défendre le droit international et le multilatéralisme sans naïveté, la défense des intérêts nationaux guidant la politique étrangère. |
| lepen-institutions_democratie-022 | Ne pas instaurer de procédure de révocation des membres du Conseil constitutionnel. |

## Rattachements et sélection
- Retiré : lepen-ecologie_energie-005 (prix français de l'électricité cité dans un exemple hypothétique).
- Conservés : les autres rattachements nouveaux de Philippe et Retailleau, dont les trois signalés chez Philippe et retailleau-institutions_democratie-010 (la page du 22/09 demande bien d'inscrire les racines judéo-chrétiennes dans la Constitution).
- selection/lepen.json : les deux clés de l'entretien fusionnées en `L-I10`.
- Aucun doublon à fusionner ; aucune contradiction appelant un `historique` ; aucune entrée antérieure modifiée.

## Points non résolus
- `data/programmes.json` n'a pas été touché : à reconstruire, il ne reflète pas ces suppressions ni la renumérotation.
- retailleau-economie_fiscalite-002 : référendum sur la règle d'or « dans les cent premiers jours » ; l'entretien annonce une révision intégrant la règle d'or et un référendum constitutionnel le 3 octobre, sans dire s'il s'agit du même scrutin.
- lepen-economie_fiscalite-002 : rattachement antérieur à `L-I10` douteux (dans l'entretien, seul l'intervieweur parle de la règle d'or). Non retiré.
- Nuances absentes d'entrées publiées : philippe-institutions_democratie-001 (« titre supplémentaire » et non article 11 bis) ; philippe-securite_justice-002 (dérogation du juge par décision motivée) ; retailleau-institutions_democratie-002 (décisions très importantes seulement) ; glucksmann-europe_international_defense-005 (mécanisme à prévoir avec la Belgique).
- Cas limites à trancher : les maintiens ajoutés (bicamérisme et nominations chez Retailleau, révocation chez Le Pen, Charte de l'environnement chez Philippe) ; le bicamérisme chez Philippe, non ajouté faute de débat dans son entretien ; retailleau-institutions_democratie-011 (charte) recoupe en partie retailleau-securite_justice-001.
- Suite donnée par le coordinateur : le rattachement de `lepen-economie_fiscalite-002` à cet entretien est retiré, car seul l'intervieweur y parle de la règle d'or.

## Seconde lecture : Mélenchon et Lisnard

Périmètre : les 10 et 19 entrées ajoutées à la seconde lecture des entretiens des 21/12 et 28/12, les deux entretiens relus en entier, même barre que ci-dessus. Les 14 et 31 entrées du 28/12 ont été regardées sans être modifiées. Aucune recherche web.

| Candidat | Relues | Conformes | Corrigées | Supprimées | Ajoutées | Gardées (`verifie: true`) |
|---|---|---|---|---|---|---|
| melenchon | 10 | 9 | 0 | 1 | 0 | 9 |
| lisnard | 19 | 16 | 3 | 0 | 3 | 22 |
| **Total** | **29** | **25** | **3** | **1** | **3** | **31** |

| Entrée | Décision et raison |
|---|---|
| melenchon-institutions_democratie-024 | Supprimée : « envoyer la troupe » est un argument à l'appui de institutions_democratie-011 (déjà rattachée à cet entretien), aucun envoi de troupe n'étant débattu |
| lisnard-institutions_democratie-029 | Corrigée : une seule proposition (le contenu de la loi ; « voter moins de lois » en est la conséquence) |
| lisnard-institutions_democratie-031 | Corrigée : retrait de la clause générale sur la « liberté d'action locale » |
| lisnard-securite_justice-012 | Corrigée : la réponse porte sur la rue (question posée), précision ajoutée |
| lisnard-institutions_democratie-033 | Ajoutée : outils de la Constitution, dont le 49.3 (même sort que Le Pen et Retailleau ; écartée à tort à la seconde lecture) |
| lisnard-economie_fiscalite-011 | Ajoutée : infrastructures pour la ruralité et les outre-mer (même sort que Philippe) |
| lisnard-europe_international_defense-012 | Ajoutée : droit international et intérêts nationaux (même sort que Philippe et Retailleau) |

Entrées publiées signalées, non modifiées :
- lisnard-agriculture-006 : principe de précaution dans la Charte de l'environnement classé en `agriculture` ; la Charte est en `ecologie_energie` chez Philippe. Thème à aligner.
- lisnard-immigration-008 : la clause « qui permet les centres de retour » est un commentaire ; texte proposé : « Appliquer pleinement le nouveau règlement européen « retour ». »
- lisnard-institutions_democratie-004 : compatible avec l'entretien mais nettement moins précise que lui (sa source est le meeting du 13/12). Texte proposé : « Élargir le champ de l'article 11 de la Constitution pour que toute disposition législative ordinaire puisse être soumise au référendum. » (source à remplacer alors par l'entretien).
- Mélenchon : aucune entrée du 28/12 à supprimer ni à reformuler.

`data/programmes.json` non touché : à reconstruire.

---

# Vérification du 2026-12-28

Vérificateur distinct des rédacteurs de la semaine. Périmètre : 49 entrées à `verifie: false` (47 ajouts : 32 Lisnard, 14 Mélenchon, 1 Glucksmann ; et 2 anciennes : glucksmann-europe_international_defense-006, retailleau-europe_international_defense-002), les interventions ajoutées à la sélection, le communiqué commun du 22/12 et le journal de recherche des 19 candidats.

## Méthode
- Sources lues en entier par téléchargement direct : les deux entretiens du Grand Continent (21 et 28/12), 20 Minutes et sa reprise par Yahoo, La Libre (AFP), Public Sénat, Attal Président, Sud Radio, Lutte Ouvrière, Parti Équinoxe, communiqué PDF du 22/12. Euronews refuse la requête directe (HTTP 406) : lu dans sa copie d'archive.
- Comparaison de chaque ajout avec les entrées existantes du même candidat, puis, pour le classement, avec les mesures comparables des autres candidats.
- Essai de `scripts/fusion.py` sur une copie du dépôt : 1 916 propositions fusionnées, aucune alerte affichée. `programmes.json` n'a pas été touché.

| Candidat | Relues | Conformes | Corrigées | Supprimées | Non vérifiées |
|---|---|---|---|---|---|
| lisnard | 32 | 20 | 12 | 0 | 0 |
| melenchon | 14 | 11 | 3 | 0 | 0 |
| glucksmann | 2 | 1 | 0 | 0 | 1 |
| retailleau | 1 | 0 | 0 | 0 | 1 |
| **Total** | **49** | **32** | **15** | **0** | **2** |

Aucun doublon à fusionner. Aucune entrée déjà publiée n'a été modifiée.

## Corrections (identifiants après renumérotation)

| Entrée | Correction | Raison |
|---|---|---|
| lisnard-logement-003 | Source remplacée par l'article d'origine de 20 Minutes (24/12), avec archive ; date maintenue au 21/12 | Voir ci-dessous |
| lisnard-institutions_democratie-009 | Représentativité « démographique et géographique » ; le quorum conditionne la validité du résultat | Condition omise |
| lisnard-institutions_democratie-010 | Ajout de « citoyen » | Bénéficiaire omis |
| lisnard-economie_fiscalite-009 (ex institutions_democratie-012) | Changement de thème, institutions en thème secondaire | Même mesure que philippe-economie_fiscalite-007 (aucune nouvelle norme) |
| lisnard-institutions_democratie-012 à 020 | Ex 013 à 021 | Renumérotation sans trou |
| lisnard-institutions_democratie-015 (ex 016) | Retrait de « dans la Constitution » | Non dit pour la clause de compétence générale |
| lisnard-institutions_democratie-016 (ex 017) | Dit le mécanisme : dernier mot au peuple, par un référendum que le Président pourra organiser, après une censure au nom du Préambule | La formule générale ne disait pas la mesure |
| lisnard-institutions_democratie-017 (ex 018) | « Il revient à la France de décider » au lieu de « primauté des décisions françaises » | Fidélité |
| lisnard-institutions_democratie-018 (ex 019) | Ajout de la remotivation et de la reprise en main des nominations | Missions omises |
| lisnard-securite_justice-010 | Ajout de la condition : définition par la loi (abaya) en cas de nouveaux attentats islamistes | Condition omise |
| lisnard-immigration-008 | Appliquer le règlement « retour », qui permet les centres de retour | « Créer des centres » n'est pas dit en ces termes |
| lisnard-immigration-010 | Ajout de « dans l'attente d'une révision de la Convention » | Caractère provisoire omis (« d'ici là ») |
| lisnard-economie_fiscalite-007 | Retrait du thème secondaire agriculture | Le passage ne vise pas l'agriculture |
| melenchon-agriculture-008 | « Envisager de déclencher… certaines importations » | Il dit « je peux déclencher » : possibilité, non engagement ferme |
| melenchon-europe_international_defense-013 | `orientation` au lieu de `mesure` | Principe général, sans dispositif |
| melenchon-securite_justice-012 | « Réorganiser en profondeur la police et rééduquer ses agents » | Il dit « rééduquée », pas « revoir la formation » |

**lisnard-logement-003.** La mesure est confirmée par le candidat (« Oui, c'est vrai ») et justifiée par des citations directes, dans un direct présenté comme portant sur ses propositions. 20 Minutes le date du « mardi 22 décembre » ; Paris Match Belgique situe le direct le lundi 21/12, la vidéo « DLIVE de Noël » a été mise en ligne le 22 à midi (heure de Paris), et le résumé d'un site tiers y place un passage sur le logement social. Le 21/12 est retenu ; la vidéo elle-même n'a pas été visionnée. Le chapeau de 20 Minutes ajoute « dans sa ville » (Cannes) : la portée nationale est à confirmer.

**Découpage Lisnard.** institutions_democratie-007 à 020 sont des mesures distinctes entre elles et des entrées 001 à 006 (009, initiative populaire, est un dispositif différent de 004). securite_justice-009 (voile des mineures) et 010 (tenues) sont deux mesures. L'élargissement de l'article 11 est rattaché à 004.

**Thèmes contrôlés et conservés.** Voile et squat en `securite_justice` (comme Le Pen) ; CEDH et centres de retour en `immigration` ; principe de précaution en `agriculture` (comme Retailleau) ; Syndicat de la magistrature en `securite_justice` (comme philippe-securite_justice-006) ; écocide, ONU, euro en `europe_international_defense` ; Banque de France, grands corps, pantouflage, Kanaky en `institutions_democratie`.

## Sélection
- Aucune intervention retirée. Ajout : D04 pour Mlekuz (voir ci-dessous).
- Attal D10, Mathieu D02, Mikolajczak D04, Mélenchon D13 et les deux interventions Lisnard : rattachements conservés. Arthaud D04 n'est rattachée à aucune proposition.
- Dupont-Aignan D05 : les huit rattachements sont conservés. europe_international_defense-004 est implicite mais nette (interrogé sur l'arrêt de l'argent à l'Ukraine, il le défend) ; economie_fiscalite-013 tient par les fausses cartes Vitale. Plusieurs ne reprennent qu'une partie du texte : agriculture-001 (Mercosur seul), europe_international_defense-002 (sortie sans la contribution), 005 (paix sans le partenariat avec la Russie), 007 (priorité sans le seuil de 50 %). L'éditeur peut vouloir une règle plus stricte, à appliquer alors à tous.

## Communiqué du 22/12 et Manolo Mlekuz
Manolo Mlekuz est nommé parmi les cinq membres de l'alliance, et « L'alliance s'engage » à une Assemblée constituante tirée au sort puis à un référendum : le texte l'engage. Intervention D04 ajoutée à `selection/mlekuz.json`, rattachée à `-015` et `-026` (équivalents de mathieu `-002` et `-008`), et notée dans `mlekuz_sources.md`. Sur la candidature unique, le communiqué dit : « La candidature qui sera portée par l'alliance sera désignée d'ici la mi-janvier 2027. » Il ne donne ni mode de désignation ni jour précis.

## Équité de la recherche
- Chaque journal documente au moins 2 requêtes sur les 12 premiers thèmes. Seul Mlekuz déclare des requêtes dédiées à `autres_sujets` (26 requêtes thématiques sur 13 thèmes) ; les autres journaux n'en listent pas.
- Volume inégal : Lisnard 51, Glucksmann 41, Philippe 40, Le Pen 38, Mélenchon environ 35 ; les autres de 29 (Mikolajczak) à 33.
- Couverture inégale : plusieurs entretiens n'existent qu'en vidéo (Dupont-Aignan : un seul texte intégral pour la semaine).
- **Déséquilibre principal, antérieur à la semaine.** La série d'entretiens du Grand Continent avec six candidats a été exploitée très inégalement : Lisnard 31 entrées, Mélenchon 14, Le Pen 6, Glucksmann 5, Retailleau 1, **Philippe 0** (entretien du 11/12, https://legrandcontinent.eu/fr/2026/12/11/edouard-philippe-veut-presider-la-france-entretien-exclusif/, absent de ses données). Une relecture de ces entretiens avec la même grille (Philippe, Retailleau d'abord) est à prévoir.

## Points non résolus
- glucksmann-europe_international_defense-006 et retailleau-europe_international_defense-002 : mesure toujours rapportée par le seul journaliste, sans date de déclaration (Retailleau : « début novembre ») ; une recherche pour chacune n'a pas donné de source directe. `verifie: false`.
- Entrée déjà publiée, non modifiée : attal-pouvoir_achat-001 ne dit pas que la suppression de la CSG porte sur les 3 000 premiers euros bruts, précision donnée par la page du 26/12.
- Les entretiens du Grand Continent sont datés de leur publication ; la date de l'échange n'est pas indiquée.
- Calendrier : les journaux Mathieu et Lisnard signalent des tours les 11 et 25 avril 2027, contre les 18 avril et 2 mai dans `schema.md`. Non vérifié ici ; confirmé ensuite par le coordinateur (communiqué de l'Élysée du 23 décembre 2026).

---

# Vérification de la nouvelle sélection (21 décembre 2026)

- **167 propositions ajoutées** (Attal 44, Mélenchon 47, Philippe 39, Villepin 37), toutes relues contre leur source par un vérificateur distinct du rédacteur.
- **100 analyses juridiques nouvelles**, toutes soumises à une revue contradictoire : 78 confirmées, 22 corrigées ou précisées.
- **Sélection** : calculée par `scripts/selection.py` ; au plus 6 retenues par thème et par candidat, aucune alerte.
- **Limites** : le classement provisoire des candidats sans programme repose sur peu d'interventions, et beaucoup d'égalités sont départagées par l'ordre de la source. Les pages d'Europe 1 n'ont pas pu être lues (accès refusé).

---

# Vérification du 21 décembre 2026

Relecture par trois vérificateurs indépendants (un par lot, même consigne), qui n'ont pas participé à la recherche de la semaine. Périmètre : 186 entrées, soit les 5 ajouts de la semaine et les 181 entrées encore à `verifie: false`. Toutes ont été relues contre leur source ; la présence des extraits cités dans les pages lues a été contrôlée par script pour les lots Le Pen-Philippe-Retailleau et Lisnard.

| Candidat | Relues | Conformes | Écarts |
|---|---|---|---|
| attal | 17 | 14 | 3 |
| glucksmann | 32 | 23 | 9 |
| lepen | 37 | 25 | 12 |
| lisnard | 58 | 56 | 2 |
| melenchon | 8 | 5 | 3 |
| philippe | 5 | 5 | 0 |
| retailleau | 19 | 16 | 3 |
| villepin | 10 | 9 | 1 |
| **Total** | **186** | **153** | **33** |

## Suites données
- Corrections, découpages et retrait : détaillés dans [`corrections.md`](corrections.md) (26 entrées, dont 1 retrait). Trois entrées créées par découpage : lepen-pouvoir_achat-007, lepen-securite_justice-007, lepen-institutions_democratie-007.
- **Citation directe (7 entrées maintenues sans changement de source)** : lepen-sante-001, lepen-sante-002, lepen-education-006, lepen-securite_justice-001, lepen-immigration-002, lepen-immigration-004, retailleau-pouvoir_achat-004. La mesure y est rapportée au style indirect, dans un article qui cite par ailleurs directement le candidat. La règle « un article de presse n'est accepté que s'il cite directement le candidat » est appréciée à l'échelle de l'article, pour tous les candidats, comme lors de la vérification du 18 décembre (melenchon-pouvoir_achat-003). Beaucoup d'entrées de Lisnard tirées du compte rendu de son meeting de Lyon sont dans le même cas.
- **Niveau** : il dépend de la précision de la proposition, pas de sa fermeté. « Envisager… » reste une mesure quand le dispositif est précis (lepen-institutions_democratie-005, lisnard-travail_retraites-006).

## Points non résolus
- glucksmann-europe_international_defense-006 et retailleau-europe_international_defense-002 : mesure rapportée par le journaliste, sans citation du candidat sur ce point ni date exacte de la déclaration. Entrées conservées, `verifie: false`, dans l'attente d'une source directe.
- glucksmann-pouvoir_achat-001 : deux fourchettes selon les sources (85 à 150 euros, Public Sénat ; 80 à 150 euros, AFP).
- lisnard-education-006 : la date de l'entretien à Valeurs actuelles n'est pas donnée ; la date retenue est celle de la publication sur le site du parti (18 décembre).
- lepen-immigration-002 : le site de la candidate annonce l'abrogation du droit du sol sans mentionner le référendum, que la presse rapporte.

## Contrôles automatiques
- 555 entrées, aucune alerte de `scripts/fusion.py` (identifiants, thèmes, dates, mots interdits).
- Liens et archives des entrées ajoutées ou modifiées : tous accessibles, sauf Euronews (HTTP 406) et Times of Israël (HTTP 403), qui refusent les robots ; leurs archives répondent. Toutes les entrées ont désormais une archive.
- **Effort de recherche de la semaine** : 24 requêtes thématiques (2 par thème) pour chaque candidat ; requêtes générales : 5 (Attal, Glucksmann, Lisnard, Philippe, Retailleau, Villepin), 6 (Le Pen), 7 (Mélenchon). Le plafond d'outils a interrompu les recherches sur Glucksmann, Lisnard et Retailleau ; elles ont été reprises et terminées le même jour. Pas de déséquilibre constaté.

---

# Rapport du vérificateur indépendant

Date : 18 décembre 2026. Fichier contrôlé : `data/programmes.json` (maj 2026-12-18, 535 propositions, 8 candidats). Résultats détaillés par entrée : `data/verification_resultats.json`.

Le vérificateur n'a pas participé à la collecte et n'a modifié aucun fichier de données. Les corrections sont des **propositions** ; aucun champ `verifie` n'a été basculé.

## Méthode

- **Relecture contre la source** (`controle = "relecture_source"`) : les 370 entrées `programme_officiel`, sans exception, ont été relues contre leur page source. La relecture a été répartie entre 8 relecteurs (un par candidat), qui n'ont pas participé à la collecte et ont suivi la même grille : fidélité du texte, chiffrage, niveau mesure/orientation, thème principal, une mesure par entrée, gabarit. Sources lues en entier par téléchargement direct (curl) ou WebFetch, l'archive Wayback n'ayant servi que pour quelques pages qui bloquent les robots (Euronews 406, Times of Israel 403).
- **Échantillon hors programme** : 6 entrées non-programme tirées au hasard par candidat (toutes celles qui existent quand il y en a moins : 5 pour Retailleau, 1 pour Villepin), soit 42 entrées, ouvertes et relues (type_source, citation directe, date, porte-parole).
- **Contrôles automatiques** sur les 535 entrées : mots interdits et variantes (sans accents, toutes flexions), adjectifs évaluatifs, gabarit (verbe à l'infinitif initial, ≤ 2 phrases, citation < 15 mots), regroupements probables, cohérence des identifiants, dates (≥ date de candidature, pas de date future), archive_url pointant vers la même URL d'origine, archive_note si archive absente, porte_parole, doublons (similarité lexicale ≥ 0,5).
- **Liens** : chaque URL distincte (372 : sources, archives, historiques, candidatures, programmes) testée avec `curl -sIL -m 20 -A "Mozilla/5.0"`, puis en GET si HEAD ≠ 200 ; les archives ont été retestées une à une à faible débit, archive.org ayant renvoyé des 429 (limitation de débit) et des délais dépassés pendant la première passe parallèle.
- Les 123 entrées non-programme hors échantillon (statut `ok`, `controle = "automatique"`) n'ont **pas** été relues contre leur source : leur statut ne signifie que l'absence d'anomalie détectable automatiquement. **Reste non relu** : 56 entrées Lisnard, 31 Le Pen, 19 Glucksmann, 12 Attal, 5 Mélenchon (Philippe, Retailleau, Villepin : tout relu). Vu le taux d'écart observé dans l'échantillon presse (10/42), une relecture complète de ces 123 entrées est recommandée avant de passer `verifie` à `true`.

## 1. Résumé chiffré

| Candidat | Entrées | Relues contre la source | ok (relu) | écart | non vérifiable | ok (contrôle automatique seul) |
|---|---|---|---|---|---|---|
| attal | 71 | 59 | 56 | 3 | 0 | 12 |
| glucksmann | 48 | 29 | 18 | 11 | 0 | 19 |
| lepen | 72 | 41 | 36 | 5 | 0 | 31 |
| lisnard | 64 | 8 | 7 | 1 | 0 | 56 |
| melenchon | 72 | 67 | 64 | 3 | 0 | 5 |
| philippe | 68 | 68 | 64 | 4 | 0 | 0 |
| retailleau | 68 | 68 | 57 | 11 | 0 | 0 |
| villepin | 72 | 72 | 65 | 7 | 0 | 0 |
| **Total** | **535** | **412** | **367** | **45** | **0** | **123** |

## 2. Liste des écarts et corrections proposées

### attal (3)

- **attal-economie_fiscalite-005** (programme_officiel) — texte actuel : « Supprimer 100 000 postes dans l'État et les collectivités locales, par départs volontaires et non-remplacements. »
  - Problème : Chiffrage : les 150 Md€ d'économies sont l'objectif global du volet Finances publiques (déficit, assurance chômage, année blanche 2028, etc.), pas le chiffrage de la suppression des 100 000 postes ; la mention « sur le quinquennat » est absente de la source.
  - Correction proposée : chiffrage: null
- **attal-travail_retraites-001** (programme_officiel) — texte actuel : « Supprimer l'âge légal de départ à la retraite au profit de la seule durée de cotisation, avec une part de capitalisation. »
  - Problème : Deux mesures regroupées : la source distingue « Retraites : supprimer l'âge légal au profit de la durée de cotisation » et « Retraite : une part de capitalisation fléchée vers l'innovation » (deux fiches distinctes).
  - Correction proposée : Supprimer l'âge légal de départ à la retraite au profit de la seule durée de cotisation. (Créer une entrée distincte : Introduire une part de capitalisation dans les retraites, fléchée vers l'innovation.)
- **attal-ecologie_energie-003** (presse_citation) — texte actuel : « Économiser 1 000 milliards de litres d'eau par an d'ici 2035 en réparant en priorité les réseaux des 500 services les moins performants. »
  - Problème : « par an » absent de la source citée : la dépêche AFP parle de récupérer « d'ici 2035 un volume de 1 000 milliards de litres » (le « par an » figure sur la page programme, pas dans cette source). ; Chiffrage : les redéploiements (400 M€ Plan eau, 200 M€ fonds vert, prêts Banque des Territoires) financent l'ensemble du plan eau annoncé, pas la seule mesure réseaux ; à préciser. ; Nuance : selon l'AFP, l'État proposerait aux 500 services les moins performants un diagnostic et un plan de financement (« réparer » est une reformulation acceptable).
  - Correction proposée : Texte : « Récupérer 1 000 milliards de litres d'eau d'ici 2035 en accélérant en priorité les travaux des 500 services d'eau les moins performants. » ; chiffrage : « Financement de l'ensemble du plan eau par redéploiement : 400 M€ du Plan eau, 200 M€ du fonds vert, prêts de la Banque des Territoires »

### glucksmann (11)

- **glucksmann-economie_fiscalite-001** (programme_officiel) — texte actuel : « Créer une contribution exceptionnelle pour l'investissement climatique de 5 % sur les patrimoines supérieurs à 100 millions d'euros, prélevée une seule année et versée à un fonds climat. »
  - Problème : Le taux de 5 % et le seuil de 100 millions d'euros ne figurent pas dans la source citée (ni dans les autres parties du livret en ligne) ; ils proviennent d'un article de presse (les-energies-renouvelables.eu, citant France 24) qui les attribue à Yannick Jadot. ; Chiffrage : la source dit « rapportera 50 milliards d'euros », sans « environ ». ; Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
  - Correction proposée : Créer une contribution exceptionnelle pour l'investissement climatique sur les plus hauts patrimoines, prélevée une seule année et affectée à un fonds dédié à la transition climatique. | chiffrage: "50 milliards d'euros de recettes"
- **glucksmann-pouvoir_achat-003** (programme_officiel) — texte actuel : « Proposer en leasing social un million de voitures électriques compactes sur cinq ans, à 100 euros par mois sans apport, dont 100 000 réservées d'emblée aux aides à domicile et soignants en zone rurale. »
  - Problème : « compactes » absent de la source officielle (vient de l'article les-energies-renouvelables.eu) ; ajout.
  - Correction proposée : Proposer en leasing social un million de voitures électriques sur cinq ans, à 100 euros par mois sans apport, dont 100 000 mises immédiatement à disposition des auxiliaires de vie et professionnels du soin en zone rurale.
- **glucksmann-pouvoir_achat-006** (programme_officiel) — texte actuel : « Garantir que le prix de l'électricité n'augmente pas plus vite que l'inflation. »
  - Problème : Niveau : règle précise et vérifiable (hausse du prix de l'électricité plafonnée à l'inflation) ; relève plutôt de « mesure ». Écart mineur.
  - Correction proposée : niveau: mesure
- **glucksmann-sante-002** (programme_officiel) — texte actuel : « Sortir les Ehpad de la logique marchande. »
  - Problème : Type de source : lettre de candidature, pas un programme officiel (programme_publie=false). ; Contenu fidèle (« Nous démarchandiserons les EHPAD et les crèches »). ; Nature de la source : lettre de déclaration de candidature (25/08/2026) publiée sur le site du parti Place publique, pas un programme ; type_source plus juste : discours (déclaration du candidat).
  - Correction proposée : type_source: discours
- **glucksmann-education-003** (programme_officiel) — texte actuel : « Rénover 4 000 écoles primaires par an et plus de 2 800 collèges et lycées, en commençant par les établissements fermés pendant l'été. »
  - Problème : La source formule un objectif (« nous viserons la rénovation de 4 000 écoles primaires chaque année... ») ; le texte en fait un engagement ferme. Écart mineur de nuance.
  - Correction proposée : Viser la rénovation de 4 000 écoles primaires par an et de plus de 2 800 collèges et lycées, en commençant par les établissements fermés pendant l'été.
- **glucksmann-education-005** (programme_officiel) — texte actuel : « Sortir les crèches de la logique marchande. »
  - Problème : Type de source : lettre de candidature, pas un programme officiel. ; Contenu fidèle ; même phrase que sante-002 (Ehpad et crèches) découpée en deux entrées, découpage correct. ; Nature de la source : lettre de déclaration de candidature (25/08/2026) publiée sur le site du parti Place publique, pas un programme ; type_source plus juste : discours (déclaration du candidat).
  - Correction proposée : type_source: discours
- **glucksmann-logement-001** (programme_officiel) — texte actuel : « Vendre à tarif social un million de pompes à chaleur à environ 1 euro par jour, en priorité aux logements chauffés au fioul ou au gaz et aux plus exposés aux fortes chaleurs. »
  - Problème : La source dit « 1 million de pompes à chaleur à 1 € par jour » : « vendre », « tarif social » et « environ » sont des ajouts (la modalité vente/location n'est pas précisée).
  - Correction proposée : Proposer un million de pompes à chaleur à 1 euro par jour, réversibles avec climatisation si pertinent, en priorité pour les logements chauffés au fioul ou au gaz et les plus exposés aux fortes chaleurs.
- **glucksmann-ecologie_energie-004** (programme_officiel) — texte actuel : « Au moins doubler d'ici 2035 les capacités installées de production d'énergie renouvelable. »
  - Problème : Source : « au moins doubler, d'ici 2035... les capacités installées de production d'énergie renouvelable », via un contrat État-régions. ; Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027). ; gabarit : commence par « Au moins » au lieu d'un verbe à l'infinitif
  - Correction proposée : Doubler au moins d'ici 2035 les capacités installées de production d'énergie renouvelable.
- **glucksmann-ecologie_energie-005** (presse_citation) — texte actuel : « Prolonger et sécuriser les réacteurs nucléaires existants et envisager de nouveaux réacteurs dont l'ampleur dépendrait d'une expertise de la Cour des comptes. »
  - Problème : Article de média sectoriel mêlant compte rendu et analyse ; la position nucléaire y est paraphrasée, sans citation directe du candidat. ; Entrée regroupant deux mesures (prolongation du parc existant / nouveaux réacteurs conditionnés à une expertise de la Cour des comptes). ; La partie « prolonger et sécuriser les réacteurs existants » figure dans le livret officiel (glucks2027.fr/revolution-ecologique/souverainete/), à citer à la place ; les nouveaux réacteurs et la Cour des comptes n'y figurent pas et demandent une source avec citation directe.
  - Correction proposée : Scinder : (1) « Prolonger et sécuriser les réacteurs nucléaires existants. » source glucks2027.fr/revolution-ecologique/souverainete/, type programme_officiel (livret) ; (2) nouveaux réacteurs conditionnés à une expertise de la Cour des comptes : trouver une source citant directement le candidat ou supprimer.
- **glucksmann-europe_international_defense-002** (programme_officiel) — texte actuel : « Proposer avec des partenaires européens un grand emprunt européen pour la transition écologique. »
  - Problème : La source dit « nous lancerons avec nos partenaires européens un grand emprunt » (et mobiliser les financements européens sans attendre) : « Proposer » affaiblit l'engagement. Écart mineur.
  - Correction proposée : Lancer avec les partenaires européens un grand emprunt pour financer la transition écologique au niveau européen.
- **glucksmann-europe_international_defense-003** (presse_citation) — texte actuel : « Proposer un pacte de souveraineté européenne pour mettre fin aux dépendances de l'Europe. »
  - Problème : L'article (en anglais) paraphrase seulement : « He pitched a new European sovereignty pact » ; pas de citation directe sur cette mesure. ; « pour mettre fin aux dépendances de l'Europe » n'est pas dans la source (ajout). ; Le compte rendu AFP (Times of Israël) cite les dépendances « énergétique », « industrielle », « numérique » mais au sujet de la France, sans « pacte ».
  - Correction proposée : Remplacer par une source citant directement le candidat (vidéo du meeting du 6/12 ou dépêche AFP), sinon : « Proposer un nouveau pacte de souveraineté européenne. »

### lepen (5)

- **lepen-economie_fiscalite-001** (programme_officiel) — texte actuel : « Réaliser 140 milliards d'euros d'économies nettes en 2032 par rapport à 2026 et ramener la dépense publique sous 50 % du PIB. »
  - Problème : Deux mesures distinctes dans une entrée : 140 Md€ d'économies nettes en 2032 vs 2026 ET dépenses publiques sous 50 % du PIB d'ici 2032 (objectifs listés séparément dans la source). Contenu et chiffrage conformes.
  - Correction proposée : Découper : « Réaliser 140 milliards d'euros d'économies nettes en 2032 par rapport à 2026. » + nouvelle entrée « Ramener la dépense publique sous 50 % du PIB d'ici 2032. »
- **lepen-sante-004** (programme_officiel) — texte actuel : « Revaloriser les carrières des soignants dans les Outre-mer et moderniser leurs infrastructures de santé. »
  - Problème : Deux mesures regroupées (revalorisation des carrières des soignants ; modernisation des infrastructures). ; La source dit « Les infrastructures seront modernisées » sans préciser « de santé » (contexte : paragraphe logement/eau/santé) : précision ajoutée par interprétation.
  - Correction proposée : Revaloriser les carrières des soignants locaux dans les Outre-mer. (la modernisation des infrastructures, non spécifiée, à retirer ou à formuler séparément sans « de santé »)
- **lepen-ecologie_energie-004** (presse_citation) — texte actuel : « Cesser de subventionner à perte les énergies intermittentes (solaire, éolien). »
  - Problème : Niveau : intention sans montant, taux, date ni dispositif nommé → orientation, pas mesure. Citation directe de la candidate bien présente (presse_citation cohérent).
  - Correction proposée : niveau: orientation
- **lepen-europe_international_defense-001** (programme_officiel) — texte actuel : « Plafonner la contribution française au budget de l'Union européenne à 5 milliards d'euros par an. »
  - Problème : La source vise la contribution NETTE (près de 10 Md€ aujourd'hui, plafonnée à 5 Md€) ; le texte dit « contribution au budget » sans « nette », ce qui laisse entendre la contribution brute.
  - Correction proposée : Plafonner la contribution nette de la France au budget de l'Union européenne à 5 milliards d'euros par an.
- **lepen-europe_international_defense-005** (programme_officiel) — texte actuel : « Transformer le mécanisme d'ajustement carbone aux frontières en taxe sur les importations des pays les plus polluants. »
  - Problème : La source parle des importations « des pays pollueurs » ; « les plus polluants » n'y figure pas (glissement de sens).
  - Correction proposée : Transformer le mécanisme d'ajustement carbone aux frontières en taxe carbone sur les importations des pays pollueurs.

### lisnard (1)

- **lisnard-travail_retraites-001** (interview) — texte actuel : « Instaurer un contrat de travail unique pour les nouvelles embauches, en maintenant l'exigence d'une cause réelle et sérieuse de licenciement. »
  - Problème : Ajout absent de la source : « pour les nouvelles embauches ». Le compte rendu parle d'un contrat de travail unique « destiné à faciliter l'embauche, notamment celle des jeunes », sans le restreindre aux nouvelles embauches.
  - Correction proposée : Instaurer un contrat de travail unique destiné à faciliter l'embauche, en maintenant l'exigence d'une cause réelle et sérieuse de licenciement.

### melenchon (3)

- **melenchon-economie_fiscalite-001** (presse_citation) — texte actuel : « Rétablir l'impôt de solidarité sur la fortune sous la forme d'un « ISF climatique » visant aussi les gros pollueurs. »
  - Problème : Texte : « visant aussi les gros pollueurs » ne figure pas dans l'article Public Sénat cité (qui mentionne seulement un « ISF climatique » évalué à 10 milliards) ; la précision vient du programme (partie 2, chap. 2). Chiffrage et type_source conformes. Détail : les montants sont présentés par Éric Coquerel aux côtés du candidat (porte_parole null acceptable puisque le document est présenté par le candidat).
  - Correction proposée : Rétablir l'impôt de solidarité sur la fortune sous la forme d'un « ISF climatique ». (ou ajouter la page du programme partie 2 chap. 2 comme source de la précision sur les gros pollueurs)
- **melenchon-travail_retraites-002** (programme_officiel) — texte actuel : « Abaisser ensuite l'âge de départ jusqu'à la retraite à 60 ans à taux plein après 40 annuités de cotisation. »
  - Problème : Formulation : « ensuite » et « jusqu'à la retraite à 60 ans » rendent l'entrée dépendante d'une autre (abrogation de la réforme) et grammaticalement bancale ; le contenu (60 ans à taux plein pour 40 annuités, après abrogation de la réforme à 64 ans) est conforme à la source.
  - Correction proposée : Abaisser l'âge de départ, après l'abrogation de la réforme à 64 ans, jusqu'à rétablir la retraite à 60 ans à taux plein pour 40 annuités de cotisation.
- **melenchon-education-006** (programme_officiel) — texte actuel : « Rattraper le gel du point d'indice depuis 2010 et revaloriser les grilles salariales des personnels de l'éducation après négociation syndicale. »
  - Problème : Niveau : le rattrapage du gel du point d'indice depuis 2010 est daté et vérifiable, ce qui relève de « mesure » plutôt que d'« orientation » (écart mineur). Texte conforme à la source.
  - Correction proposée : niveau: mesure

### philippe (4)

- **philippe-pouvoir_achat-005** (programme_officiel) — texte actuel : « Permettre, après un congé parental, un temps partiel à 80 % payé à 100 % pendant deux mois. »
  - Problème : theme_principal discutable : la mesure vise d'abord la reprise du travail des parents salariés après un congé parental (la source la présente sous « retour au travail »), pas le pouvoir d'achat (écart mineur).
  - Correction proposée : theme_principal: travail_retraites (themes_secondaires: pouvoir_achat)
- **philippe-sante-005** (programme_officiel) — texte actuel : « Rendre obligatoire la vaccination contre la grippe pour les soignants. »
  - Problème : Mesure incomplète : la source (page Santé, phares et Q/R) prévoit la vaccination obligatoire contre la grippe « pour les soignants et les résidents d'Ehpad » ; les résidents d'Ehpad sont omis (écart mineur).
  - Correction proposée : Rendre obligatoire la vaccination contre la grippe pour les soignants et les résidents d'Ehpad.
- **philippe-education-005** (presse_citation) — texte actuel : « Instaurer une « amende de responsabilisation scolaire » visant les parents d'enfants harceleurs, perturbateurs, absentéistes ou violents, prononcée par le maire. »
  - Problème : Déformation : la source vise les « parents d'enfants harceleurs, perturbateurs ou absentéistes et les parents violents » ; l'entrée fait de « violents » un qualificatif des enfants. Le maire sanctionne « sur proposition de l'équipe pédagogique » (modalité omise).
  - Correction proposée : Instaurer une « amende de responsabilisation scolaire », prononcée par le maire sur proposition de l'équipe pédagogique, visant les parents d'enfants harceleurs, perturbateurs ou absentéistes et les parents violents.
- **philippe-europe_international_defense-006** (programme_officiel) — texte actuel : « Achever en priorité l'Union européenne des marchés de capitaux et le marché unique. »
  - Problème : Deux mesures dans une entrée : achèvement de l'Union des marchés de capitaux (seule qualifiée « en priorité » par la source) et achèvement du marché unique par suppression des spécifications nationales ; « en priorité » est étendu à tort au marché unique.
  - Correction proposée : Achever en priorité l'Union européenne des marchés de capitaux. (Entrée distincte éventuelle : Achever le marché unique européen en supprimant les spécifications nationales.)

### retailleau (11)

- **retailleau-pouvoir_achat-004** (presse_citation) — texte actuel : « Supprimer les certificats d'économies d'énergie sur les carburants, présentés par le candidat comme pesant environ 15 centimes par litre. »
  - Problème : Le chiffre « environ 15 centimes par litre » est écrit par le journaliste, pas attribué au candidat ; le texte dit « présentés par le candidat comme pesant environ 15 centimes ». ; source_titre ne correspond pas au titre actuel de la page : « Logement : Bruno Retailleau propose de déduire de l'impôt, les intérêts d'emprunt pour un prêt immobilier, en fonction du nombre d'enfants » (Public Sénat, 15/09/2026).
  - Correction proposée : Texte : « Supprimer les certificats d'économies d'énergie sur les carburants pour en baisser le prix. » ; source_titre corrigé selon le titre de la page.
- **retailleau-education-005** (programme_officiel) — texte actuel : « Rétablir la note chiffrée et faire du brevet un palier conditionnant l'entrée au lycée. »
  - Problème : Deux mesures distinctes dans une seule entrée (règle « une entrée = une seule mesure »). Note chiffrée et brevet conditionnant l'entrée au lycée.
  - Correction proposée : Scinder : « Rétablir la note chiffrée. » / « Faire du brevet un palier d'orientation conditionnant l'entrée au lycée. »
- **retailleau-securite_justice-006** (programme_officiel) — texte actuel : « Étendre la convention judiciaire d'intérêt public aux plateformes numériques, avec une amende pouvant atteindre 30 % du chiffre d'affaires, et créer un délit pour les dirigeants inactifs après signalement PHAROS. »
  - Problème : Deux mesures distinctes dans une seule entrée (règle « une entrée = une seule mesure »). Extension de la CJIP aux plateformes et création d'un délit pour les dirigeants.
  - Correction proposée : Scinder : « Étendre la convention judiciaire d'intérêt public aux plateformes numériques, avec une amende pouvant atteindre 30 % du chiffre d'affaires. » / « Créer un délit pour les dirigeants de plateformes restés inactifs après un signalement PHAROS. »
- **retailleau-immigration-001** (programme_officiel) — texte actuel : « Supprimer le droit du sol sous toutes ses formes et porter à dix ans de vie en France la condition d'accès à la nationalité par décret. »
  - Problème : Deux mesures distinctes dans une seule entrée (règle « une entrée = une seule mesure »). Suppression du droit du sol et durée de résidence de dix ans pour la naturalisation.
  - Correction proposée : Scinder : « Supprimer le droit du sol sous toutes ses formes. » / « Porter à dix ans de vie en France la condition d'acquisition de la nationalité par décret. »
- **retailleau-immigration-004** (programme_officiel) — texte actuel : « Porter à deux ans la durée de présence requise avant le regroupement familial et exiger un « passeport républicain » pour tout membre de famille. »
  - Problème : Deux mesures distinctes dans une seule entrée (règle « une entrée = une seule mesure »). Délai de deux ans avant regroupement familial et passeport républicain.
  - Correction proposée : Scinder : « Porter à deux ans la durée de présence requise avant le regroupement familial. » / « Exiger un passeport républicain pour tout membre de famille rejoignant un étranger. »
- **retailleau-immigration-005** (programme_officiel) — texte actuel : « Négocier dans les cent premiers jours un centre de retour en Afrique de l'Est pour Mayotte, puis un second pour la Guyane. »
  - Problème : Écart mineur : la source prévoit de négocier les deux centres (Mayotte et Guyane) dans les cent premiers jours ; « puis » suggère que le second viendrait ensuite.
  - Correction proposée : Négocier dans les cent premiers jours un centre de retour en Afrique de l'Est pour Mayotte et un second pour la Guyane.
- **retailleau-immigration-006** (programme_officiel) — texte actuel : « Porter les moyens de lutte contre l'immigration irrégulière de 1,6 à environ 4 milliards d'euros par an et allonger jusqu'à 24 mois la rétention des sortants de prison et profils dangereux. »
  - Problème : Deux mesures distinctes dans une seule entrée (règle « une entrée = une seule mesure »). Hausse des moyens (1,6 à ~4 Md€) et rétention jusqu'à 24 mois. ; Le chiffrage ne concerne que la hausse des moyens.
  - Correction proposée : Scinder : « Porter les moyens de lutte contre l'immigration irrégulière de 1,6 à environ 4 milliards d'euros par an. » (chiffrage conservé) / « Maintenir en rétention jusqu'à 24 mois les sortants de prison et profils dangereux. » (chiffrage: null)
- **retailleau-ecologie_energie-003** (programme_officiel) — texte actuel : « Abroger le volet électricité de la PPE 3 et supprimer les avantages fiscaux et tarifaires des installations photovoltaïques mises en service après la loi. »
  - Problème : Deux mesures distinctes dans une seule entrée (règle « une entrée = une seule mesure »). Abrogation du volet électricité de la PPE 3 et suppression des avantages fiscaux et tarifaires du photovoltaïque.
  - Correction proposée : Scinder : « Abroger le volet électricité de la PPE 3. » / « Supprimer les avantages fiscaux et tarifaires des installations photovoltaïques mises en service après la promulgation de la loi. »
- **retailleau-ecologie_energie-005** (programme_officiel) — texte actuel : « Sortir l'électricité des certificats d'économies d'énergie et abaisser le coefficient d'énergie primaire du DPE de 1,9 à 1,2. »
  - Problème : Deux mesures distinctes dans une seule entrée (règle « une entrée = une seule mesure »). Sortie de l'électricité des CEE et coefficient d'énergie primaire du DPE. ; La baisse de 5 % des factures est attribuée par la source à la seule sortie des CEE.
  - Correction proposée : Scinder : « Sortir l'électricité du périmètre des certificats d'économies d'énergie. » (chiffrage : baisse des factures de 5 %, coût budgétaire nul) / « Abaisser le coefficient d'énergie primaire du DPE de 1,9 à 1,2. » (chiffrage: null ou « coût budgétaire nul »)
- **retailleau-agriculture-006** (programme_officiel) — texte actuel : « Porter le forfait petit agriculteur de la PAC de 1 250 à 3 000 euros et relever le seuil de dégressivité de 52 à 100 hectares. »
  - Problème : Deux mesures distinctes dans une seule entrée (règle « une entrée = une seule mesure »). Forfait petit agriculteur et seuil de dégressivité.
  - Correction proposée : Scinder : « Porter le forfait petit agriculteur de la PAC de 1 250 à 3 000 euros. » / « Relever le seuil de dégressivité des aides PAC de 52 à 100 hectares. »
- **retailleau-europe_international_defense-002** (presse_citation) — texte actuel : « Maintenir l'aide française à l'Ukraine à son niveau actuel. »
  - Problème : Date 2026-11-03 non établie par la source : l'article (publié le 16/11/2026) parle de propos tenus « début novembre » sur BFMTV, sans date précise. ; Le maintien de l'aide est rapporté au style indirect ; les guillemets de l'article portent sur les négociations de paix (citation directe du candidat présente, donc presse_citation recevable).
  - Correction proposée : date : retrouver la date exacte de l'émission BFMTV, sinon 2026-11-16 (date de publication) avec mention « propos tenus début novembre ».

### villepin (7)

- **villepin-economie_fiscalite-006** (presse_citation) — texte actuel : « Rendre l'impôt sur le revenu plus progressif et plus redistributif. »
  - Problème : Ajout : l'article cite Villepin défendant un impôt « beaucoup plus progressif et beaucoup plus redistributif » dans un échange sur l'héritage et les inégalités ; il ne précise pas qu'il s'agit de l'impôt sur le revenu. ; type_source presse_citation cohérent (article LCP citant directement le candidat, interview dans « Conversation française ») ; date 2026-12-01 conforme à la publication (1er décembre 2026, 17:41) ; porte_parole null correct.
  - Correction proposée : Rendre l'impôt plus progressif et plus redistributif, en lien avec la question de l'héritage.
- **villepin-travail_retraites-002** (programme_officiel) — texte actuel : « Créer un étage de retraite professionnel par points et en répartition, regroupant régime général et Agirc-Arrco, avec un âge de départ choisi selon les points acquis. »
  - Problème : Déformation légère : la proposition 162 dit que chacun part à l'âge qu'il souhaite, la pension étant calculée par une formule universelle (points acquis, valeur du point au départ, espérance de vie selon le métier) ; l'âge n'est pas « choisi selon les points acquis ». Le régime vise les salariés de droit privé.
  - Correction proposée : Créer pour les salariés du privé un étage de retraite professionnel par points et en répartition, regroupant régime général et Agirc-Arrco, avec un âge de départ libre et une pension calculée selon les points acquis, la valeur du point et l'espérance de vie.
- **villepin-pouvoir_achat-003** (programme_officiel) — texte actuel : « Garantir aux ménages, par des contrats pour différence, un prix de l'électricité proche du coût de production du parc français, avec un objectif de baisse de 15 % de la facture. »
  - Problème : La page citée (economie.html, proposition 3) parle de « contrats universels au coût réel de production » et de la « fin des quasi-taxes » pour obtenir −15 % ; l'expression « contrats pour différence » n'y figure pas (elle vient du chapitre 12, proposition 116, qui vise ménages et entreprises). ; La baisse de 15 % est attribuée par la source à la combinaison contrats + suppression de quasi-taxes, pas aux seuls contrats.
  - Correction proposée : Garantir des contrats d'électricité universels au coût réel de production du parc français et supprimer les quasi-taxes, avec un objectif de baisse de 15 % de la facture. (ou citer en plus chapitre-12.html, proposition 116, pour les contrats pour différence)
- **villepin-sante-001** (programme_officiel) — texte actuel : « Plafonner le reste à charge annuel des assurés en fonction de leur revenu et clarifier les rôles de l'assurance maladie et des complémentaires. »
  - Problème : Deux mesures dans une entrée : plafonnement du reste à charge et clarification des rôles assurance maladie / complémentaires (proposition 126). ; Niveau : aucun montant ni taux de plafond dans la source ; « orientation » plus adapté que « mesure ».
  - Correction proposée : Plafonner le reste à charge annuel des assurés en fonction de leur revenu. ; niveau: orientation
- **villepin-education-001** (programme_officiel) — texte actuel : « Revaloriser d'au moins 10 % les métiers pédagogiques et organiser une conférence sociale de ces métiers. »
  - Problème : Deux mesures dans une entrée : revalorisation d'au moins 10 % et organisation d'une conférence sociale des métiers pédagogiques (proposition 189).
  - Correction proposée : Revaloriser d'au moins 10 % les métiers pédagogiques.
- **villepin-agriculture-004** (programme_officiel) — texte actuel : « Réduire de moitié l'usage des produits phytosanitaires d'ici 2030 et restaurer haies, bandes enherbées et mares. »
  - Problème : Deux mesures dans une entrée (proposition 219) : réduction de moitié des phytosanitaires d'ici 2030 et restauration des haies, bandes enherbées et mares.
  - Correction proposée : Réduire de moitié l'usage des produits phytosanitaires d'ici 2030.
- **villepin-europe_international_defense-001** (programme_officiel) — texte actuel : « Créer un conseil de sécurité européen réunissant la France, l'Allemagne, l'Espagne, l'Italie et la Pologne dans un Pacte de souveraineté européen. »
  - Problème : Nuance perdue : la proposition 87 vise « les États membres volontaires et en principe » l'Allemagne, l'Espagne, l'Italie et la Pologne ; le texte présente la composition comme arrêtée.
  - Correction proposée : Créer, par un Pacte de souveraineté européen, un conseil de sécurité européen réunissant la France et des États volontaires, en principe l'Allemagne, l'Espagne, l'Italie et la Pologne.

## 2 bis. Remarques non bloquantes relevées en relecture (statut ok)

- glucksmann-economie_fiscalite-003 : Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-economie_fiscalite-004 : Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-economie_fiscalite-005 : Présenté comme objectif du plan (« vise à permettre... la stabilisation de la dette à l'horizon 2032 ») ; formulation acceptable. ; Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-travail_retraites-002 : Citations directes devant le Medef fin août 2026 (« la fonder sur la pénibilité », « On ne peut pas donner une réponse universelle ») ; date 27/08 postérieure à la candidature.
- glucksmann-travail_retraites-003 : Source : « chaleurs extrêmes » ; reformulation fidèle. ; Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-travail_retraites-004 : Mention incidente (« en renforçant leur pouvoir dans les entreprises ») dans un passage sur la mobilisation pour la transition ; orientation correcte. ; Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-pouvoir_achat-002 : Source : « familles » plutôt que « foyers » ; sens identique. ; Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-pouvoir_achat-004 : Nom exact dans la source : « Pass Mobilité Durable Jeunes » (correction cosmétique possible). ; Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-pouvoir_achat-005 : Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-sante-001 : Citation directe « une loi d'égalité d'accès aux soins » parmi les « grands chantiers du quinquennat ».
- glucksmann-securite_justice-001 : Source : « en allouant 1 Md € d'investissement, dès juin 2027, à la sécurité civile ». ; Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-securite_justice-002 : Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-logement-002 : Citation directe « le plan de relance du logement social » (AFP, meeting du 6/12/2026).
- glucksmann-ecologie_energie-001 : Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-ecologie_energie-003 : Aussi mentionnée dans la partie « 200 milliards ». ; Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-ecologie_energie-006 : Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-europe_international_defense-001 : Nature de la source : livret thématique « Révolution écologique, les premiers 100 jours » (1re partie, cosigné avec Y. Jadot, présenté le 9/11/2026) sur le site de campagne ; document officiel de campagne mais pas le programme complet (annoncé pour janvier 2027).
- glucksmann-institutions_democratie-002 : Citation directe (« obligatoire ») lors du meeting du 6/12/2026 rapportée par LCP ; date correcte.
- lepen-economie_fiscalite-006 : Remarque : l'objectif « sous 3 % dès 2030 » est une paraphrase AFP (non entre guillemets), dans un article qui cite par ailleurs directement la candidate ; non repris sur la page du site de campagne du même jour.
- lepen-travail_retraites-002 : Remarque : les détails (cinq catégories, 60-62 ans, 160-168 trimestres) sont cités par l'article dans la bouche de Jordan Bardella (président du RN) lors de la conférence de presse de la candidate ; l'âge 60/62 ans est aussi attribué à la candidate. Le site de campagne (réforme des retraites) confirme le critère du premier emploi stable et le minimum de 160 trimestres.
- lepen-travail_retraites-005 : Remarque mineure : la source précise « pour les mères 2028 » (application à partir de 2028) ; ajout possible de la date, non bloquant.
- lepen-agriculture-003 : Remarque : formulation reprise d'une paraphrase AFP avec fragment cité (« transmission des exploitations familiales »).
- lepen-institutions_democratie-001 : Remarque : la question de l'intervieweur signale un changement de position (proportionnelle intégrale auparavant) ; un champ historique pourrait être renseigné si une source datée de l'ancienne position est retenue.
- melenchon-travail_retraites-001 : Observation : détails chiffrés présentés par Éric Coquerel lors de la conférence de presse commune avec le candidat ; contenu, chiffrage, date (mercredi 14/10/2026) et type presse_citation cohérents.
- melenchon-pouvoir_achat-003 : Observation : le prix maximal de 1,70 €/l et l'article L410-2 sont rapportés en discours indirect, avec citations directes du candidat ailleurs dans l'article ; presse_citation acceptable. L'article annonce une convention programme le 7 novembre, alors que date_programme vaut 2026-11-06 (à vérifier, hors champ de cette entrée).
- melenchon-education-002 : Observation : détails chiffrés présentés par Éric Coquerel lors de la conférence de presse commune avec le candidat ; contenu, chiffrage, date (mercredi 14/10/2026) et type presse_citation cohérents.
- philippe-europe_international_defense-005 : Remarque (non bloquante) : seule « meilleure garantie de sécurité » est citée entre guillemets ; l'engagement à œuvrer pour l'adhésion est paraphrasé. Mesure confirmée aussi par la page programme Défense (« l'Ukraine a vocation à intégrer l'OTAN »).
- philippe-institutions_democratie-002 : Remarque (non bloquante) : la « vingtaine d'ordonnances » en juillet 2027 est une paraphrase du journaliste rapportant l'interview de France 2 (jeudi 8 oct. 2026), pas une citation entre guillemets ; type presse_citation acceptable.
- retailleau-economie_fiscalite-006 : Remarque (sans écart) : la source dit « toutes les autres relèveront de l'ordonnance » ; le rattachement du relèvement du seuil à l'ordonnance est une lecture plausible.
- retailleau-sante-001 : Remarque : page FAQ non datée ; date = première capture Wayback, plausible. Le thème Santé du projet est marqué « À venir » sur le site.
- retailleau-sante-002 : Remarque : page FAQ non datée ; date = première capture Wayback, plausible. Le thème Santé du projet est marqué « À venir » sur le site.
- retailleau-sante-003 : Remarque : page FAQ non datée ; date = première capture Wayback, plausible. Le thème Santé du projet est marqué « À venir » sur le site.
- retailleau-securite_justice-002 : Remarque : page FAQ non datée ; date = première capture Wayback, plausible. Le thème Santé du projet est marqué « À venir » sur le site.

## 3. Liens sources et archives

372 URL distinctes testées (192 sources/pages d'origine, 180 captures Wayback).

- **Liens morts (404/410/DNS) : 0.**
- **Sites qui bloquent les robots : 6 URL sources** (aucune n'est un lien mort ; les pages ont été lues par WebFetch ou via leur archive, qui répond 200) :
  - HTTP 406 — https://fr.euronews.com/2026/05/26/edouard-philippe-a-rencontre-volodymyr-zelensky-a-kyiv → philippe-europe_international_defense-005
  - HTTP 406 — https://fr.euronews.com/2026/10/09/presidentielle-2027-edouard-philippe-mise-sur-le-travail-et-la-reduction-des-depenses-publ → philippe-institutions_democratie-002
  - HTTP 406 — https://fr.euronews.com/2026/11/17/dose-de-capitalisation-depart-de-60-a-62-ans-marine-le-pen-devoile-sa-reforme-des-retraite → lepen-travail_retraites-002
  - HTTP 406 — https://fr.euronews.com/2026/12/08/cette-derive-doit-cesser-marine-le-pen-sattaque-aux-frais-abusifs-des-banques → lepen-pouvoir_achat-002, lepen-pouvoir_achat-004
  - HTTP 403 — https://fr.timesofisrael.com/glucksmann-promet-un-chemin-pour-eviter-un-second-tour-suicidaire-entre-rn-et-lfi/ → glucksmann-sante-001, glucksmann-sante-003, glucksmann-education-004, glucksmann-logement-002
  - HTTP 406 — https://www.euronews.com/2026/11/26/presidential-candidate-raphael-glucksmann-frances-vote-will-shape-europes-destiny → glucksmann-europe_international_defense-004, glucksmann-europe_international_defense-005, glucksmann-europe_international_defense-006
- **Archives** : les 180 `archive_url` répondent **200** et pointent toutes vers la même URL d'origine que `source_url` (contrôle automatique sur les 534 entrées archivées ; une capture Euronews redirige vers un horodatage voisin, même URL d'origine). Pendant la première passe parallèle, archive.org a renvoyé des 429 (limitation de débit), des 503 et des délais dépassés ; toutes les captures ont répondu 200 lors des passes séquentielles suivantes : **aucune archive défaillante**.
- **Archive absente** : 1 entrée (glucksmann-travail_retraites-005), avec `archive_note` conforme (capture inexistante, /save/ refusé HTTP 520).
- Fragilité : URL avecretailleau.fr réutilisées par le site (voir section 9).

## 4. Répartition des entrées par thème

| Candidat | economie_fiscalite | travail_retraites | pouvoir_achat | sante | education | securite_justice | immigration | ecologie_energie | logement | agriculture | europe_international_defense | institutions_democratie | mesure | orientation |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| attal | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 5 | 6 | 6 | 6 | 57 | 14 |
| glucksmann | 6 | 5 | 6 | 3 | 5 | 2 | 1 | 6 | 2 | 0 | 6 | 6 | 27 | 21 |
| lepen | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 57 | 15 |
| lisnard | 6 | 6 | 4 | 6 | 5 | 6 | 6 | 6 | 2 | 5 | 6 | 6 | 32 | 32 |
| melenchon | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 69 | 3 |
| philippe | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 2 | 62 | 6 |
| retailleau | 6 | 6 | 5 | 4 | 6 | 6 | 6 | 6 | 6 | 6 | 5 | 6 | 62 | 6 |
| villepin | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 69 | 3 |

| Candidat | programme_officiel | discours | interview | presse_citation | proposition_loi |
|---|---|---|---|---|---|
| attal | 53 | 0 | 0 | 18 | 0 |
| glucksmann | 23 | 0 | 3 | 22 | 0 |
| lepen | 35 | 8 | 6 | 23 | 0 |
| lisnard | 2 | 11 | 25 | 26 | 0 |
| melenchon | 61 | 0 | 0 | 11 | 0 |
| philippe | 62 | 0 | 0 | 6 | 0 |
| retailleau | 63 | 0 | 1 | 4 | 0 |
| villepin | 71 | 0 | 0 | 1 | 0 |
## 5. Mots interdits, formulation et gabarit

- **Mots interdits** (liste du schéma et variantes) : **aucune occurrence** dans les 535 textes.
- **Termes possiblement évaluatifs** (non bloquants, à l'appréciation de l'équipe) :
  - glucksmann-economie_fiscalite-002 : « très gros héritages » → proposer « plus gros héritages » ou le seuil chiffré s'il existe.
  - philippe-europe_international_defense-001 : « massification » (entre guillemets, terme de la source : acceptable).
  - lepen-securite_justice-006 : « idéologies islamistes » (entre guillemets, terme de la source : acceptable).
  - attal-pouvoir_achat-005 (« premiers litres essentiels »), lepen-pouvoir_achat-002 (« services bancaires essentiels »), retailleau-agriculture-005 (« intérêt général majeur ») : termes juridiques ou repris de la source, acceptables.
- **Gabarit** : 534/535 commencent par un verbe à l'infinitif (« Se retirer », « Mieux rémunérer » acceptés). Écart : glucksmann-ecologie_energie-004 commence par « Au moins doubler » → « Doubler au moins d'ici 2035… ». Aucune entrée ne dépasse 2 phrases ; aucune citation ≥ 15 mots.
- Formulations bancales signalées en relecture : melenchon-travail_retraites-002 (dépend d'une autre entrée).

## 6. Une seule mesure par entrée

16 entrées relues regroupent au moins deux mesures distinctes et doivent être découpées (détail et découpage proposé en section 2) : attal-travail_retraites-001 ; lepen-economie_fiscalite-001, lepen-sante-004 ; philippe-europe_international_defense-006 ; retailleau-education-005, -securite_justice-006, -immigration-001, -immigration-004, -immigration-006, -ecologie_energie-003, -ecologie_energie-005, -agriculture-006 ; villepin-sante-001, -education-001, -agriculture-004 ; glucksmann-ecologie_energie-005. Le contrôle automatique signale en plus, sans que la relecture l'ait retenu comme écart, des entrées longues à énumération (retailleau-economie_fiscalite-001, retailleau-pouvoir_achat-002, philippe-economie_fiscalite-006, philippe-education-002, villepin-travail_retraites-001, glucksmann-economie_fiscalite-004) : à revoir au cas par cas. Retailleau concentre la majorité des regroupements (8).

## 7. Cohérence (dates, types de source, porte-parole)

- **Dates** : aucune date de proposition antérieure à la date de candidature ; aucune date future. Les positions antérieures (ex. RIC 2022 de Le Pen) figurent seulement dans `historique`, ce qui est conforme. Écart : retailleau-europe_international_defense-002 (date 2026-11-03 non établie par la source ; l'article du 16/11 dit « début novembre »).
- **Dates de candidature** : les 8 dates ont été contrôlées sur la page `source_candidature` (date de publication et texte) : toutes concordent. Lisnard : article publié le 01/04/2026, annonce faite « mardi 31 mars » (conforme). Philippe : 03/09/2024 (conforme ; période de collecte très longue par rapport aux autres, à garder en tête).
- **type_source** :
  - **Le Pen** : les 35 entrées `programme_officiel` proviennent de 6 articles du « journal de campagne » de marinelepen.com (conférences de presse, déplacements, 06/10–27/11/2026), pas d'un programme (marinelepen.com/programme et /projet → 404). `programme_publie = false` est exact, mais le type `programme_officiel` est un abus de libellé : retyper en `discours` (comptes rendus de déclarations de la candidate) ou documenter dans le schéma une catégorie « site de campagne ».
  - **Glucksmann** : 21 entrées viennent du livret « Révolution écologique, les premiers 100 jours » (document officiel de campagne, partiel, cosigné avec Y. Jadot le 09/11/2026) ; 2 entrées (sante-002, education-005) viennent de la lettre de candidature du 25/08 → `discours`. Deux entrées `presse_citation` ne contiennent pas de citation directe sur la mesure (ecologie_energie-005, europe_international_defense-003).
  - **Lisnard** : les 2 entrées `programme_officiel` viennent des pages programme du parti Nouvelle Énergie (programme de parti, pas présidentiel) : acceptable si documenté.
  - Échantillon hors programme (42 entrées) : aucune source n'est un éditorial, une tribune ou une analyse ; `presse_citation` justifié dans 39/42 cas (exceptions : glucksmann-ecologie_energie-005 et -europe_international_defense-003, paraphrase sans citation ; retailleau-pouvoir_achat-004, chiffre écrit par le journaliste).
- **porte_parole** : `null` sur les 535 entrées. Conforme aux journaux (aucune déclaration de porte-parole retenue). Point d'attention : lepen-travail_retraites-002 repose en partie sur des détails énoncés par Jordan Bardella (non désigné porte-parole) lors de la conférence de presse de la candidate ; le site de campagne en confirme l'essentiel — acceptable, mais la source la plus sûre serait la page du site. melenchon-economie_fiscalite (conférence du 14/10) : montants présentés par Éric Coquerel aux côtés du candidat, porte_parole null acceptable.

## 8. Équité

### Effort de recherche (d'après les `*_sources.md`)

| Candidat | Req. générales | Req. thématiques | ≥ 2 par thème | Types de sources consultés | Remarque |
|---|---|---|---|---|---|
| attal | 7 | 24 | oui | 4 (Assemblée : « rien de pertinent ») | 19 pages ouvertes |
| glucksmann | 4 | 27 | oui, mais atteint en passe complémentaire | 6 (dont site du parti ; Assemblée via presse) | 1re passe interrompue (quota) ; 7 requêtes ajoutées le 18/12 |
| lepen | 8 | 27 | oui (après second passage) | 5 | |
| lisnard | 3 (+2 discours) | 25 | oui, mais seulement à la 3e passe | 5 | nombreuses requêtes échouées puis relancées ; agriculture, Europe, institutions couverts par des requêtes du 18/12 qui n'ont produit qu'une entrée nouvelle |
| melenchon | 6 | 24 (+3 sur l'accord LFI-Écologistes) | oui | 5 | |
| philippe | 8 | 24 | oui | 5 | |
| retailleau | 5 | 32 (+3 relancées) | oui | 5 | santé 4, sécurité 4, Europe 6 requêtes |
| villepin | 6 | 24 | oui | 5 | |

Constats :
- **Le minimum de 2 requêtes par thème est atteint pour les 8 candidats**, mais pour Glucksmann et Lisnard il n'a été atteint qu'en passes complémentaires après épuisement de quotas d'outils ; leurs journaux le documentent honnêtement. Pour Lisnard, les requêtes de rattrapage ont surtout renvoyé des agrégateurs/analyses : la couverture réelle des thèmes agriculture, Europe et institutions reste moins profonde que pour les autres (entrées tirées de pages primaires repérées autrement).
- **Requêtes générales** : de 3 (Lisnard) à 8 (Le Pen, Philippe) : écart modéré, à harmoniser (viser 6 minimum).
- **Plafond ~6/thème** respecté partout (maximum 6). Les journaux signalent les mesures non retenues pour cause de plafond (Attal, Le Pen, Lisnard, Philippe, Retailleau, Villepin, Glucksmann).

### Données (répartition)

Voir les tableaux de la section 4. 5 candidats ont 68–72 entrées et 6 par thème ou presque ; Lisnard 64 ; **Glucksmann 48**, avec 0 en agriculture, 1 en immigration, 2 en sécurité-justice et logement, 3 en santé. Le ratio mesure/orientation varie fortement (Mélenchon et Villepin 69/3, Lisnard 32/32, Glucksmann 27/21).

**Ce qui relève de l'avancement des programmes, et non de l'effort de recherche** : Glucksmann n'a publié que le premier volet thématique (écologie, programme complet annoncé pour janvier 2027) ; Lisnard n'a pas de programme présidentiel publié ; Philippe n'a pas encore publié le volet Institutions (2 entrées) ; Retailleau a ses thèmes Santé et Sécurité « À venir » sur son site. Ces creux sont cohérents avec l'état réel des programmes, et la mention « Pas de proposition identifiée à ce jour » est appropriée pour Glucksmann/agriculture.

**Ce qui relève de l'effort ou de la méthode** : (1) la profondeur de recherche plus faible pour Lisnard et Glucksmann (passes tronquées) ; (2) l'hétérogénéité des sources : les candidats à programme publié sont presque entièrement sourcés sur leur programme (Villepin 71/72, Retailleau 63/68, Philippe 62/68), les autres sur la presse — mécaniquement, ces derniers ont plus d'orientations et un risque d'écart plus élevé (taux d'écart relu : Glucksmann le plus élevé) ; (3) l'usage inégal du type `programme_officiel` (Le Pen : articles de site de campagne ; Glucksmann : lettre de candidature).

## 9. Autres points (doublons, contradictions, contexte)

- **Doublons** : aucun identifiant dupliqué ; aucun doublon de contenu. Paires proches vérifiées et légitimes (découpage d'une même phrase) : glucksmann-sante-002 / glucksmann-education-005 (Ehpad / crèches) ; philippe-sante-004 / -005 (deux vaccinations distinctes).
- **Contradictions internes** : aucune entre entrées d'un même candidat. Contradiction **dans la source** signalée par la relecture Villepin : le chapitre 16 réserve 30 % des sièges des conseils d'administration aux salariés, la page « justice sociale » « un tiers » (villepin-travail_retraites-004 suit fidèlement sa source, 30 %) — à mentionner éventuellement.
- **Statut `programme_publie` incohérent entre candidats** (à corriger dans le bloc `candidats`) :
  - **Philippe** : `programme_publie = false` alors que `url_programme` et `date_programme` sont renseignés et que la page /programme présente 18 thématiques (« Mise à jour le 30 novembre 2026 », livret volume 1) → passer à `true` (programme publié par volets).
  - **Retailleau** : `false` alors que avecretailleau.fr/projet publie ~145 mesures numérotées (`date_programme` null) → soit `true` avec date de première publication, soit documenter le critère retenu.
  - **Attal** : `true`, alors que la page indique « Programme en construction, complété au fil de la campagne » ; la date 2026-12-02 n'apparaît pas sur la page (non vérifiable).
  - **Mélenchon** : `date_programme` 2026-11-06 alors que Public Sénat annonçait une convention programme le 7 novembre : à vérifier.
  - Il faut un critère unique (par ex. « programme publié, même partiel, sur le site officiel du candidat ») appliqué à tous.
- **URL instables (Retailleau)** : plusieurs URL avecretailleau.fr ne correspondent plus à leur contenu (ex. /mesure/d ; entrées education-001 à 006), le site semblant réutiliser ses adresses : les archives Wayback sont dans ce cas la seule preuve fiable.
- **Dates Retailleau** : les dates retenues sont les « Mis à jour le » des pages, pas la date de première publication.
- **Changement de position non documenté** : l'entretien du Grand Continent (09/12/2026) signale que Le Pen défendait auparavant la proportionnelle intégrale : un `historique` pourrait être ajouté à l'entrée institutions correspondante.
- **Archive manquante** : 1 entrée (glucksmann-travail_retraites-005) sans archive, avec `archive_note` (capture refusée, HTTP 520) : conforme ; à retenter.

## 10. Corrections appliquées (18 décembre 2026)

Corrections faites par le coordinateur après ce rapport, avec `scripts/corrections_2026-12-18.py`. Résultat : 548 propositions (535 − 1 retrait + 14 découpages).

**Règles appliquées à `verifie` :**
- `true` pour les 367 entrées relues contre leur source et jugées conformes.
- `false` pour les 45 entrées corrigées et les 14 entrées issues d'un découpage : leur nouvelle formulation n'a pas encore été relue de façon indépendante.
- `false` pour les 123 entrées contrôlées automatiquement seulement.
Les deux derniers groupes seront relus à la prochaine mise à jour hebdomadaire.

**Décisions sur les points généraux :**
- **Le Pen :** 35 entrées passent de `programme_officiel` à `discours`. Ce sont des comptes rendus du journal de campagne. La règle est désormais écrite dans `schema.md`.
- **Glucksmann :** le livret « Révolution écologique » reste en `programme_officiel` (document programmatique officiel, partiel). La lettre de candidature passe en `discours`. `url_programme` pointe vers le livret.
- **Lisnard :** les 2 entrées tirées des pages programme du parti sont conservées. Le critère est écrit dans `schema.md`.
- **`programme_publie` :** il y a désormais un critère unique, écrit dans `schema.md`. Le programme est « publié » s'il est présenté comme le programme et qu'aucun volet n'est annoncé à venir. Résultat par candidat :
  - Attal reste à `true` : son livret de 74 engagements a été présenté comme le programme, et « complété au fil de la campagne » n'annonce pas de volet manquant.
  - Philippe reste à `false` : son volume 2 est annoncé.
  - Retailleau reste à `false` : six thèmes sont marqués « à venir ».
  - La page affiche « programme partiel en ligne » quand une partie est publiée.
- **Mélenchon, date du programme (6 ou 7 novembre) :** non tranché, à revérifier.
- **Le Pen, ancienne position sur la proportionnelle :** non ajoutée à `historique`. La source citée est un entretien du Grand Continent ; à examiner à la prochaine mise à jour.
- **Retailleau, adresses réutilisées sur avecretailleau.fr :** les archives Wayback font foi.
- **Plafond d'environ 6 entrées par thème :** il est dépassé dans quelques thèmes à cause des découpages (une entrée = une mesure). Aucune nouvelle mesure n'a été ajoutée.

**Journal détaillé :**
- attal-travail_retraites-001 scindée → attal-travail_retraites-007
- glucksmann-europe_international_defense-003 retirée : Article en anglais qui paraphrase le candidat sans le citer directement sur la mesure (règle : presse acceptée seulement avec citation directe).
- lepen-economie_fiscalite-001 : type_source programme_officiel → discours (journal de campagne)
- lepen-economie_fiscalite-002 : type_source programme_officiel → discours (journal de campagne)
- lepen-economie_fiscalite-003 : type_source programme_officiel → discours (journal de campagne)
- lepen-economie_fiscalite-004 : type_source programme_officiel → discours (journal de campagne)
- lepen-economie_fiscalite-005 : type_source programme_officiel → discours (journal de campagne)
- lepen-travail_retraites-001 : type_source programme_officiel → discours (journal de campagne)
- lepen-travail_retraites-003 : type_source programme_officiel → discours (journal de campagne)
- lepen-travail_retraites-004 : type_source programme_officiel → discours (journal de campagne)
- lepen-travail_retraites-005 : type_source programme_officiel → discours (journal de campagne)
- lepen-travail_retraites-006 : type_source programme_officiel → discours (journal de campagne)
- lepen-pouvoir_achat-003 : type_source programme_officiel → discours (journal de campagne)
- lepen-pouvoir_achat-005 : type_source programme_officiel → discours (journal de campagne)
- lepen-sante-004 : type_source programme_officiel → discours (journal de campagne)
- lepen-sante-005 : type_source programme_officiel → discours (journal de campagne)
- lepen-sante-006 : type_source programme_officiel → discours (journal de campagne)
- lepen-education-005 : type_source programme_officiel → discours (journal de campagne)
- lepen-securite_justice-004 : type_source programme_officiel → discours (journal de campagne)
- lepen-securite_justice-005 : type_source programme_officiel → discours (journal de campagne)
- lepen-immigration-005 : type_source programme_officiel → discours (journal de campagne)
- lepen-immigration-006 : type_source programme_officiel → discours (journal de campagne)
- lepen-ecologie_energie-003 : type_source programme_officiel → discours (journal de campagne)
- lepen-ecologie_energie-005 : type_source programme_officiel → discours (journal de campagne)
- lepen-ecologie_energie-006 : type_source programme_officiel → discours (journal de campagne)
- lepen-logement-001 : type_source programme_officiel → discours (journal de campagne)
- lepen-logement-002 : type_source programme_officiel → discours (journal de campagne)
- lepen-logement-003 : type_source programme_officiel → discours (journal de campagne)
- lepen-logement-004 : type_source programme_officiel → discours (journal de campagne)
- lepen-logement-005 : type_source programme_officiel → discours (journal de campagne)
- lepen-agriculture-004 : type_source programme_officiel → discours (journal de campagne)
- lepen-agriculture-005 : type_source programme_officiel → discours (journal de campagne)
- lepen-agriculture-006 : type_source programme_officiel → discours (journal de campagne)
- lepen-europe_international_defense-001 : type_source programme_officiel → discours (journal de campagne)
- lepen-europe_international_defense-003 : type_source programme_officiel → discours (journal de campagne)
- lepen-europe_international_defense-004 : type_source programme_officiel → discours (journal de campagne)
- lepen-europe_international_defense-005 : type_source programme_officiel → discours (journal de campagne)
- lepen-economie_fiscalite-001 scindée → lepen-economie_fiscalite-007
- philippe-europe_international_defense-006 scindée → philippe-europe_international_defense-007
- retailleau-education-005 scindée → retailleau-education-007
- retailleau-securite_justice-006 scindée → retailleau-securite_justice-007
- retailleau-immigration-001 scindée → retailleau-immigration-007
- retailleau-immigration-004 scindée → retailleau-immigration-008
- retailleau-immigration-006 scindée → retailleau-immigration-009
- retailleau-ecologie_energie-003 scindée → retailleau-ecologie_energie-007
- retailleau-ecologie_energie-005 scindée → retailleau-ecologie_energie-008
- retailleau-agriculture-006 scindée → retailleau-agriculture-007
- villepin-sante-001 scindée → villepin-sante-007
- villepin-education-001 scindée → villepin-education-007
- villepin-agriculture-004 scindée → villepin-agriculture-007
- attal-economie_fiscalite-005 corrigée (chiffrage)
- attal-travail_retraites-001 corrigée (texte)
- attal-ecologie_energie-003 corrigée (texte, chiffrage)
- glucksmann-economie_fiscalite-001 corrigée (texte, chiffrage)
- glucksmann-pouvoir_achat-003 corrigée (texte)
- glucksmann-pouvoir_achat-006 corrigée (niveau)
- glucksmann-sante-002 corrigée (type_source)
- glucksmann-education-003 corrigée (texte)
- glucksmann-education-005 corrigée (type_source)
- glucksmann-logement-001 corrigée (texte)
- glucksmann-ecologie_energie-004 corrigée (texte)
- glucksmann-ecologie_energie-005 corrigée (texte, type_source, source_url, archive_url, archive_note, source_titre, date)
- glucksmann-europe_international_defense-002 corrigée (texte)
- lepen-economie_fiscalite-001 corrigée (texte)
- lepen-sante-004 corrigée (texte)
- lepen-ecologie_energie-004 corrigée (niveau)
- lepen-europe_international_defense-001 corrigée (texte)
- lepen-europe_international_defense-005 corrigée (texte)
- lisnard-travail_retraites-001 corrigée (texte)
- melenchon-economie_fiscalite-001 corrigée (texte)
- melenchon-travail_retraites-002 corrigée (texte)
- melenchon-education-006 corrigée (niveau)
- philippe-pouvoir_achat-005 corrigée (theme_principal, themes_secondaires)
- philippe-sante-005 corrigée (texte)
- philippe-education-005 corrigée (texte)
- philippe-europe_international_defense-006 corrigée (texte)
- retailleau-pouvoir_achat-004 corrigée (texte, source_titre)
- retailleau-education-005 corrigée (texte)
- retailleau-securite_justice-006 corrigée (texte)
- retailleau-immigration-001 corrigée (texte)
- retailleau-immigration-004 corrigée (texte)
- retailleau-immigration-005 corrigée (texte)
- retailleau-immigration-006 corrigée (texte)
- retailleau-ecologie_energie-003 corrigée (texte)
- retailleau-ecologie_energie-005 corrigée (texte, chiffrage)
- retailleau-agriculture-006 corrigée (texte)
- retailleau-europe_international_defense-002 corrigée (date)
- villepin-economie_fiscalite-006 corrigée (texte)
- villepin-travail_retraites-002 corrigée (texte)
- villepin-pouvoir_achat-003 corrigée (texte)
- villepin-sante-001 corrigée (texte, niveau)
- villepin-education-001 corrigée (texte)
- villepin-agriculture-004 corrigée (texte)
- villepin-europe_international_defense-001 corrigée (texte)
- philippe-pouvoir_achat-005 renommée philippe-travail_retraites-007 après changement de thème principal
