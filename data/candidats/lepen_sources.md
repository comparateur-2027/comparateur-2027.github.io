# Journal de recherche : Marine Le Pen (Rassemblement national), id `lepen`

Collecte faite le 18 décembre 2026. Règles appliquées : `data/schema.md`.

## 1. Candidature et situation judiciaire

- **Date de candidature : 7 juillet 2026.** Marine Le Pen l'a annoncée au journal de 20 h de TF1 : « Ce soir, je suis candidate à l'élection présidentielle ».
  - Source : LCP, 7 juillet 2026, https://lcp.fr/actualites/ce-soir-je-suis-candidate-a-l-election-presidentielle-annonce-marine-le-pen-438886 (archive : https://web.archive.org/web/20261214001628/https://lcp.fr/actualites/ce-soir-je-suis-candidate-a-l-election-presidentielle-annonce-marine-le-pen-438886)
  - Le site de campagne officiel est https://marinelepen.com/.
- **Situation judiciaire** (faits uniquement, d'après les sources) :
  - 7 juillet 2026 : la cour d'appel de Paris la déclare coupable de détournement de fonds publics (affaire des assistants parlementaires européens du FN). Elle la condamne à trois ans de prison, dont un an ferme sous bracelet électronique, et à 45 mois d'inéligibilité, dont 30 avec sursis.
  - Les 15 mois d'inéligibilité ferme étaient exécutoires depuis le jugement de première instance de mars 2025. Ils sont donc déjà purgés, et elle reste éligible (LCP, ci-dessus).
  - Elle a formé un pourvoi en cassation, qui suspend l'exécution de la peine.
  - Selon un communiqué de la Cour de cassation repris par Euronews le 10 décembre 2026, l'audience « devrait se tenir » le 4 mars 2027, avec une décision environ quatre semaines plus tard. Si une QPC était transmise, l'audience pourrait glisser à juin 2027. Source : https://fr.euronews.com/2026/12/10/le-pourvoi-en-cassation-de-marine-le-pen-devrait-se-tenir-le-4-mars-prochain (archive : https://web.archive.org/web/20261217023439/https://fr.euronews.com/2026/12/10/le-pourvoi-en-cassation-de-marine-le-pen-devrait-se-tenir-le-4-mars-prochain)
  - Selon un résultat de recherche (Public Sénat), la Cour de cassation a écarté les QPC le 16 décembre 2026. Je n'ai pas ouvert la page : ce point est donc non vérifié.

## 2. Qui parle pour la campagne

Les rôles viennent des communiqués de nominations publiés sur marinelepen.com, signés par Julien Sanchez, directeur de campagne.

- **Porte-parole de campagne officiellement désignés :**
  - Nommés le 3 juillet 2026, selon le communiqué du 14 septembre 2026 : Laure Lavalette, Gaëtan Dussausaye, Laurent Jacobelli, Aleksandar Nikolic.
  - Nommé le 14 septembre 2026 : Andrea Kotarac.
  - Nommé le 27 octobre 2026 : Charles Alloncle.
  - Les nominations du 3 juillet précèdent l'annonce publique de candidature du 7 juillet.
  - Marine Hamelet est désignée « porte-parole présidentielle » sur la protection de l'enfance (page Moissac).
  - Frédéric Falcon est « habilité à s'exprimer » sur le logement (communiqué du 14 septembre).
- **Jordan Bardella :**
  - Président du RN, il est annoncé comme futur Premier ministre en cas de victoire (« binôme »).
  - Aucun communiqué consulté ne le désigne porte-parole ou directeur de campagne.
  - Ses déclarations seules (par exemple ses interviews sur l'octroi de mer ou sur le référendum sur le voile) **n'ont pas été retenues**.
  - Ne sont retenues que des mesures présentées par Marine Le Pen elle-même, y compris lors des conférences de presse communes (retraites, Outre-mer, budget).
- Aucune entrée de ce fichier ne repose sur un porte-parole. Le champ `porte_parole` vaut donc `null` partout.

## 3. Statut du programme

- Je n'ai trouvé aucun programme complet 2027 publié officiellement : `programme_publie = false`.
- Le site de campagne n'a pas de rubrique « programme ».
- Il publie des plans thématiques : budget (6 octobre 2026), protection de l'enfance (12 octobre), Europe (14 octobre), logement (19 novembre), retraites (conférence du 17 novembre, article du 24 novembre) et Outre-mer (27 novembre).
- Ces plans sont classés `programme_officiel`. Les textes de discours publiés sur le site sont classés `discours`.

## 4. Requêtes effectuées (WebSearch)

### Requêtes générales (8)
1. Marine Le Pen candidature 2027
2. Marine Le Pen programme présidentielle 2027
3. Marine Le Pen appel cour d'appel décision inéligibilité 2026
4. Marine Le Pen lancement campagne meeting "priorité nationale" discours 2026
5. Bardella directeur de campagne Marine Le Pen 2027 porte-parole équipe de campagne
6. Cour de cassation Marine Le Pen pourvoi décision
7. site officiel campagne Marine Le Pen 2027 marinepresidente
8. "porte-parole de campagne" Marine Le Pen présidentielle 2027 nommé

### Requêtes thématiques
- **Santé**
  9. Marine Le Pen santé proposition hôpital déserts médicaux 2026
  10. Marine Le Pen santé interview 2026 médecins
- **Éducation**
  11. Marine Le Pen éducation école proposition 2026
  12. Marine Le Pen école uniforme enseignants interview 2026
  13. Marine Le Pen "Brevet présidentiel" jeunes propositions
  14. Marine Le Pen Parcoursup supprimer brevet examen d'orientation 2026
- **Immigration**
  15. Marine Le Pen référendum immigration proposition septembre 2026
  16. Marine Le Pen immigration interview 2026 droit du sol AME
- **Sécurité et justice**
  17. Marine Le Pen sécurité justice proposition peines planchers 2026
  18. Marine Le Pen police émeutes interview octobre 2026
- **Agriculture**
  19. Marine Le Pen agriculture proposition agriculteurs 2026
  20. Marine Le Pen Mercosur Sommet de l'élevage Cournon interview
- **Écologie et énergie**
  21. Marine Le Pen énergie nucléaire éoliennes proposition 2026
  22. Marine Le Pen écologie climat interview 2026 prix électricité marché européen
- **Europe, international et défense**
  23. Marine Le Pen défense armée budget OTAN Ukraine proposition 2026
  24. Marine Le Pen discours Rome Renaissance européenne décembre 2026
- **Institutions et démocratie**
  25. Marine Le Pen institutions proportionnelle référendum d'initiative citoyenne proposition 2026
  26. Marine Le Pen Constitution réforme institutionnelle interview novembre 2026
- **Pouvoir d'achat**
  27. Marine Le Pen pouvoir d'achat TVA proposition 2026 carburants : **non exécutée** lors du premier passage (quota épuisé)
  28. Marine Le Pen pouvoir d'achat salaires interview 2026 Restos du Cœur : **non exécutée**, même raison

### Complément d'équité (second passage, quota rétabli)
- **Économie et fiscalité**
  29. Marine Le Pen économie fiscalité impôts proposition interview 2026
  30. Marine Le Pen "Face à l'industrie" Reims libération de l'économie discours
- **Travail et retraites**
  31. Marine Le Pen retraites conférence de presse 17 novembre 2026 capitalisation
  32. Marine Le Pen travail salaires chômage proposition interview 2026
  33. Marine Le Pen hausse salaires 10 % "trois fois le Smic" cotisations LCI petits patrons
- **Pouvoir d'achat**
  34. Marine Le Pen pouvoir d'achat TVA carburants proposition 2026
  35. Marine Le Pen vie chère frais bancaires interview novembre 2026
- **Logement**
  36. Marine Le Pen logement proposition HLM priorité nationale interview 2026
  37. Marine Le Pen Grand Oral de la Construction FFB logement novembre 2026

**Équité** : après le second passage, chaque thème compte au moins 2 requêtes thématiques. Le total est de 27 requêtes exécutées (2 tentatives non exécutées lors du premier passage).

**Pages ouvertes lors du second passage (WebFetch)** :
- Euronews, 17 novembre 2026 (retraites, avec citations de la candidate) ;
- Euronews, 8 décembre 2026 (frais bancaires, vidéo de la candidate sur X) ;
- Le Petit Journal (AFP), 6 octobre 2026 (plan budgétaire) ;
- Économie Matin, 25 novembre 2026 (salaires, LCI) : **écartée**, aucune citation directe de la candidate, propos seulement paraphrasés.

**Remplacements effectués (plafond de 6 par thème)** :
- **Économie** : « paiement de la TVA à la source » (mesure listée parmi d'autres dans le plan budgétaire) est remplacé par « déficit public sous 3 % dès 2030 » (objectif mis en avant dans la dépêche AFP).
- **Travail et retraites** : « âge du premier emploi stable comme critère » est remplacé par la mesure plus précise et plus mise en avant « départ entre 60 et 62 ans selon cinq catégories, 160 à 168 trimestres » (Euronews).
- **Pouvoir d'achat** : « demi-part pour les veuves et veufs » et « suspension des hausses de taxes sur l'énergie » sont remplacés par les deux mesures de la vidéo du 8 décembre 2026 : gratuité des services bancaires essentiels avec amendes, et rémunération des comptes courants.
  - La suspension des hausses de taxes recoupe en partie la TVA à 5,5 % sur l'énergie, déjà retenue.
- **Écologie** : « maintien de la neutralité carbone en 2050 » est remplacé par « cesser de subventionner à perte les énergies intermittentes ».
  - L'AFP rapporte aussi une neutralité carbone « avant 2050 », ce qui contredit le « 2050 » du site. L'entrée est retirée faute de formulation stable.
- **Logement** : aucune nouvelle mesure. Les résultats (Hénin-Beaumont, Sommet de la construction de la FFB) recoupent les entrées existantes.
  - Écartés : SeLoger, Batiweb, Moneyvox et Sud Radio (synthèses ou réactions de tiers) ; Public Sénat sur Jacobelli (propos d'un porte-parole, sans mesure nouvelle).

**Non retenus, à signaler** :
- Hausse des salaires de 10 % jusqu'à 3 Smic avec gel des cotisations pendant cinq ans (LCI, 25 novembre 2026) : faute de source citant directement la candidate. À rechercher lors de la prochaine mise à jour (vidéo LCI listée sur marinelepen.com/medias).
- Effet « 100 à 200 € par famille et par an » des mesures bancaires : non retrouvé dans la source ouverte, donc pas de chiffrage.
- Prêt à taux zéro pour les voitures propres : « envisagé » selon l'AFP, donc non retenu.
- Chiffrage retraites (18,6 Md€ brut, 10,1 Md€ net) : énoncé par Jean-Philippe Tanguy, non porte-parole désigné, donc non retenu.

## 5. Sites et pages consultés (WebFetch)

- **Site de campagne** :
  - https://marinelepen.com/ (accueil)
  - /actualites, pages 1, 2 et 3 (la page 3 est vide)
  - /medias : liste de 67 vidéos. Elles n'ont pas été visionnées. Leurs titres ont servi à repérer les sujets.
- **Pages du site de campagne lues** : Hénin-Beaumont (discours), plan budgétaire, Moissac (protection de l'enfance), Bruxelles, Orléans (discours), logement, retraites, Outre-mer, Rome (discours), nominations des 19 octobre, 27 octobre et 14 septembre 2026.
- **Presse citant directement la candidate** :
  - LCP : candidature, « Brevet présidentiel », Parcoursup, jeunes et budget
  - La Gazette France (dépêches AFP) : Parcoursup, voile, RIP, Cournon
  - DH (AFP) : Mayotte
  - Paris Match Belgique (Belga) : Ukraine
  - Euronews : Hénin-Beaumont, Orléans, pourvoi, Frexit
  - info.fr : Jacobelli
- **Interview** : Le Grand Continent, entretien du 9 décembre 2026.
- **Assemblée nationale** : aucune proposition de loi de la candidate déposée pendant la période n'a été identifiée.
  - La PPL n° 262 sur les peines planchers (17 septembre 2024) est antérieure à la candidature. Elle a été écartée.

## 6. Sources retenues

| # | Source | Type | Date de la déclaration |
|---|---|---|---|
| 1 | marinelepen.com : discours d'Hénin-Beaumont | discours | 2026-09-13 |
| 2 | marinelepen.com : plan de redressement budgétaire | programme_officiel | 2026-10-06 |
| 3 | marinelepen.com : protection de l'enfance (Moissac) | programme_officiel | 2026-10-12 |
| 4 | marinelepen.com : déplacement à Bruxelles | programme_officiel | 2026-10-14 |
| 5 | marinelepen.com : discours d'Orléans | discours | 2026-10-25 |
| 6 | marinelepen.com : plan logement | programme_officiel | 2026-11-19 |
| 7 | marinelepen.com : réforme des retraites | programme_officiel | 2026-11-17 |
| 8 | marinelepen.com : Outre-mer | programme_officiel | 2026-11-27 |
| 9 | LCP : « Brevet présidentiel » | presse_citation | 2026-11-15 |
| 10 | La Gazette France / AFP : Parcoursup (vidéo de la candidate) | presse_citation | 2026-11-16 |
| 11 | La Gazette France / AFP : voile (LCI) | presse_citation | 2026-09-16 |
| 12 | DH / AFP : Mayotte | presse_citation | 2026-12-13 |
| 13 | Paris Match Belgique / Belga : Ukraine (VRT) | presse_citation | 2026-10-14 |
| 14 | Le Grand Continent : entretien | interview | 2026-12-09 |
| 15 | La Gazette France / AFP : RIP à 2 millions de signatures | presse_citation | 2026-12-09 |
| 16 | La Gazette France / AFP : Sommet de l'élevage (Cournon) | presse_citation | 2026-10-07 |
| 17 | Euronews : réforme des retraites (conférence de presse) | presse_citation | 2026-11-17 |
| 18 | Euronews : frais bancaires (vidéo de la candidate) | presse_citation | 2026-12-08 |
| 19 | Le Petit Journal (AFP) : plan budgétaire | presse_citation | 2026-10-06 |

Ces sources servent aussi à l'historique :
- LCP, article Parcoursup (propos tenus sur CNews à la mi-octobre 2026) ;
- Public Sénat, 12 avril 2022 (seuil du RIC à 500 000 signatures en 2022).

## 7. Changements de position documentés (`historique`)

- **Parcoursup** :
  - mi-octobre 2026 (CNews, rapporté par LCP) : « réformer » Parcoursup ;
  - 16 novembre 2026 : « Il faut supprimer Parcoursup ».
  - La date « 2026-10-15 » est approximative : LCP parle seulement de « la mi-octobre ».
- **APL** :
  - 13 septembre 2026 : réservées aux Français ;
  - 15 novembre 2026 : réservées aux Français et aux étrangers ayant travaillé cinq ans en équivalent temps plein.
- **Référendum d'initiative populaire** :
  - 2022 : seuil de 500 000 signatures ;
  - 9 décembre 2026 : seuil de 2 millions de signatures, limité au domaine législatif.
- **Parcoursup, contradiction non tranchée** : un résultat de recherche (75secondes) mentionnait un brevet devenu « examen d'orientation » et l'uniforme. Ces points ne figurent pas dans la source ouverte. Ils n'ont pas été retenus.

## 8. Sources écartées et pourquoi

- **ÉlyséeScope (elyseescope.com) et votons-2027.fr** : agrégateurs et synthèses, pas des sources primaires. Plusieurs pages se contredisent, et l'une contient la mention « lien à vérifier ».
- **Le Quotidien du Médecin** :
  - table ronde santé du 31 janvier 2026 : antérieure à la candidature (hors période) ;
  - autres articles : programmes 2017 et 2022 (hors période) ;
  - « Le programme santé de Marine Le Pen est-il crédible » : courrier de lecteur (opinion).
- **Public Sénat** :
  - « Energie : plein pot sur le nucléaire… » : article du 14 mars 2022 (hors période) ;
  - « Prix planchers dans l'agriculture… » : article du 28 février 2024 (hors période) ;
  - « Révision de la Constitution par référendum : Marine Le Pen dans une impasse » : analyse.
- **Reporterre, Politis, Le Temps (« crise majeure »), Sud Radio et La Gazette (« en révisant la Constitution… ») ; franceinfo (« Le décryptage éco ») ; Italia Oggi** : analyses, décryptages ou articles d'opinion.
- **Déclarations de Jordan Bardella seul** (vidéos du site, Euronews du 31 août 2026 sur le référendum sur le voile, octroi de mer en Guadeloupe) : il n'est pas porte-parole désigné. Le volet sécuritaire Outre-mer qu'il a détaillé n'a pas été retenu.
- **Déclarations de Louis Aliot et Sébastien Chenu** dans la presse : ils ne sont pas porte-parole de campagne désignés.
- **Sortie du commandement intégré de l'OTAN** (dépêche de mai 2026) : antérieure à la candidature. Je n'ai trouvé aucune réaffirmation ouverte.
- **Programme 2022** (Public Sénat, Institut Montaigne) : non retenu sans réaffirmation.
  - L'exonération d'impôt pour les moins de 30 ans est retenue parce qu'elle a été réaffirmée dans le plan budgétaire du 6 octobre 2026.
- **Article LCP du 6 octobre 2026 sur les jeunes** : non utilisé pour les chiffrages. Les montants (700 M€ pour le permis, 2 Md€ pour l'IR des moins de 30 ans, 600 M€ pour la prime d'activité étudiante) y sont présentés comme des estimations du parti ou de LCP, pas comme des propos de la candidate.
- **SCMP** (403) et **marinelepen.com/actualites?page=3** (vide) : pas de contenu exploitable.
- **Alliances** : le pilier de capitalisation est « conçu avec l'UDR d'Éric Ciotti ». Il est retenu parce que Marine Le Pen l'a présenté elle-même. Aucune autre mesure d'allié n'est attribuée.

## 9. Plafond d'environ 6 entrées par thème (consigne du coordinateur)

Les 12 thèmes ont tous atteint le plafond. Les sources contiennent d'autres mesures, non retenues :

- **Économie et fiscalité** :
  - suppression de plus de 120 taxes, recentralisation de la TVA, suppression de la plupart des agences ;
  - fonds souverain ;
  - suramortissement de 150 % pour la robotisation ;
  - Pacte Dutreil renforcé ;
  - +0,3 point de PIB pour la recherche ;
  - flat tax ;
  - allocation sociale unique ;
  - impôt sur les sociétés unique de 20 à 25 % pour les grandes entreprises (Bruxelles) ;
  - suppression de la CFE, de la CVAE et de la C3S (logement) ;
  - restitution des surplus de croissance en baisses d'impôts.
- **Travail et retraites** :
  - décote de 2,5 % par trimestre plafonnée à 50 % ;
  - trimestre validé après un mi-temps de trois mois ;
  - trimestres de chômage (jusqu'à 4, plus 2 et 2 pour les seniors) ;
  - minimum de 160 trimestres ;
  - taux plein à 67 ans maintenu ;
  - cumul emploi-retraite assoupli ;
  - coût de 1 000 € par an pour l'embauche d'un travailleur extracommunautaire ;
  - intéressement et participation élargis.
- **Pouvoir d'achat** :
  - baisse de la TVA sur les produits de première nécessité ;
  - portabilité des crédits immobiliers et allongement de leur durée ;
  - bouclier tarifaire dans les Outre-mer.
- **Santé** : rien d'autre de précis dans les sources ouvertes. Le discours d'Orléans ne mentionne la santé qu'en termes généraux.
- **Éducation** :
  - commission d'affectation pour les bacheliers sans affectation ;
  - école « du savoir » et mérite (Orléans).
- **Sécurité et justice** :
  - « casseur-payeur » ;
  - « trois certitudes » (poursuites, peine, exécution) ;
  - tolérance zéro ;
  - frégate entre Mayotte et Anjouan ;
  - ministère de plein exercice pour la protection de l'enfance et substitution par le préfet ;
  - 1,2 Md€ pour les pompiers ;
  - expulsion des familles délinquantes des HLM pendant trois ans.
- **Immigration** :
  - fin des aides sociales aux migrants (Mayotte) ;
  - « double frontière » française et européenne ;
  - gel des avoirs et des transferts vers les Comores ;
  - 15 Md€ d'économies la première année au titre de l'immigration et de la priorité nationale (plan budgétaire).
- **Écologie et énergie** : rejet de la « décroissance énergétique » (Orléans).
- **Logement** :
  - bureaux vides transformés en logements et règles comptables modifiées ;
  - exonération de plus-value après 15 ans au lieu de 30 ;
  - vente de HLM à leurs locataires ;
  - fin des abus de la location de courte durée ;
  - au plus trois rangs de sous-traitance.
- **Agriculture** :
  - fiscalité adaptée ;
  - priorité aux produits locaux dans les cantines des Outre-mer ;
  - défense de la banane antillaise.
- **Europe, international et défense** :
  - alliance France-Italie-Espagne (Rome) ;
  - Commission ramenée au service des gouvernements ;
  - report du cadre financier pluriannuel 2028-2034 ;
  - base interarmées de Nouméa ;
  - ministère d'État des Outre-mer et du domaine maritime ;
  - harmonisation de la fiscalité du tabac et de l'alcool ;
  - primauté de la Constitution sur les traités.
- **Institutions et démocratie** :
  - suppression de la motion de rejet dans les niches parlementaires ;
  - maintien de l'immunité présidentielle ;
  - « démétropolisation » ;
  - simplification du millefeuille territorial ;
  - limitation du nombre de lois.

## 10. Thèmes sans résultat

Aucun : les 12 thèmes ont au moins une entrée. Le thème **santé** reste peu fourni : aucune mesure nationale chiffrée sur l'hôpital ou les déserts médicaux n'a été trouvée dans une source de la période.

## 11. Archivage

- Captures Wayback existantes vérifiées pour toutes les sources.
- Captures demandées le 18 décembre 2026 :
  - Outre-mer ;
  - Parcoursup (Gazette) ;
  - voile (Gazette) ;
  - nominations du 14 septembre.
- Les trois premières sont utilisées dans le JSON (URL de redirection renvoyée par /save, code 302). La quatrième (nominations du 14 septembre) n'est citée que dans ce journal ; sa capture est https://web.archive.org/web/20261218082233/https://marinelepen.com/actualites/nouvelles-nominations-au-sein-de-lequipe-de-campagne-de-marine-le-pen-14-septembre-2026
- Second passage :
  - les deux pages Euronews avaient déjà une capture ;
  - la page du Petit Journal (AFP) a été archivée le 18 décembre 2026 : https://web.archive.org/web/20261218124911/https://lepetitjournal.com/fil-afp/140-milliards-deconomies-ce-quil-faut-retenir-de-lintervention-de-marine-le-pen-455533
- Aucun échec d'archivage final.

## 12. Décompte

- Requêtes générales : **8**
- Requêtes thématiques exécutées : **27**
  - santé 2, éducation 4, immigration 2, sécurité 2, agriculture 2, écologie 2, Europe 2, institutions 2 ;
  - économie 2, travail et retraites 3, pouvoir d'achat 2 (plus 2 tentatives non exécutées au premier passage), logement 2.
- Total des requêtes exécutées : **35**.
- Entrées : **72** (6 par thème), dont 57 mesures et 15 orientations.
- Types de sources consultés : **5**
  - site de campagne et plans thématiques ;
  - discours ;
  - interviews ;
  - presse citant directement la candidate ;
  - Assemblée nationale (recherche faite, aucune PPL dans la période).

## Mise à jour 2026-12-21

Période recherchée : du 18 au 21 décembre 2026 inclus. Résultat : aucune entrée ajoutée ni modifiée dans `lepen.json`.

### Requêtes exécutées (WebSearch, mode standard)

Requêtes générales (6) :
1. Marine Le Pen annonce programme présidentielle 2027
2. Marine Le Pen meeting discours 19 décembre 2026
3. Marine Le Pen interview 20 décembre 2026
4. Marine Le Pen propose décembre 2026
5. Marine Le Pen porte-parole campagne nommé retrait candidature
6. Marine Le Pen Europe 1 CNews 18 décembre Mercosur Ukraine Bardella

Requêtes thématiques (24, 2 par thème) :
- Économie et fiscalité : 7. Marine Le Pen économie impôts proposition annonce ; 8. Marine Le Pen fiscalité entreprises baisse impôts décembre
- Travail et retraites : 9. Marine Le Pen retraites travail salaires annonce décembre ; 10. Marine Le Pen chômage assurance chômage emploi proposition
- Pouvoir d'achat : 11. Marine Le Pen pouvoir d'achat annonce ; 12. Marine Le Pen prix carburants énergie factures Noël
- Santé : 13. Marine Le Pen santé hôpital médecins proposition ; 14. Marine Le Pen déserts médicaux urgences soignants candidate 2027
- Éducation : 15. Marine Le Pen école éducation enseignants annonce candidate ; 16. Marine Le Pen universités baccalauréat jeunes lycée décembre 2026
- Sécurité et justice : 17. Marine Le Pen sécurité police justice prisons annonce décembre 2026 ; 18. Marine Le Pen narcotrafic délinquance mineurs peines proposition candidate
- Immigration : 19. Marine Le Pen immigration annonce décembre 2026 ; 20. Marine Le Pen étrangers regroupement familial naturalisation titre de séjour proposition
- Écologie et énergie : 21. Marine Le Pen écologie énergie nucléaire éolien annonce décembre 2026 ; 22. Marine Le Pen climat transition écologique électricité prix candidate interview
- Logement : 23. Marine Le Pen logement HLM loyers construction annonce ; 24. Marine Le Pen propriétaires location immobilier fiscalité décembre 2026
- Agriculture : 25. Marine Le Pen agriculteurs Mercosur annonce décembre 2026 ; 26. Marine Le Pen agriculture éleveurs dermatose PAC FNSEA proposition candidate
- Europe, international et défense : 27. Marine Le Pen défense armée Ukraine OTAN annonce décembre 2026 ; 28. Marine Le Pen Union européenne budget Mercosur Macron légitimité propose
- Institutions et démocratie : 29. Marine Le Pen institutions Constitution référendum proportionnelle décembre 2026 ; 30. Marine Le Pen démocratie Parlement réforme présidentielle septennat 49.3 proposition

Une 31e requête (dates « 19, 20, 21 décembre » + RN) n'a pas été exécutée : le quota de recherches de la session était épuisé. Elle n'a pas été remplacée par une autre méthode de recherche.

### Sites consultés (WebFetch)
- marinelepen.com : accueil, /actualites (première page seulement), /deplacements, /medias.
- Discours de Colmar (18/12/2026) : https://marinelepen.com/actualites/discours-de-colmar-banquet-de-noel
- dhnet.be (dernières dépêches, pages 1 et 2) et lagazettefrance.fr (accueil) : pages d'index consultées pour repérer des dépêches du 18 au 21 décembre. Aucune ne concerne la candidate.

### Sources retenues
Aucune nouvelle. Le seul document du site daté de la période est le discours de Colmar (18/12/2026, banquet de Noël). Il est festif : défense des fêtes populaires, des affiches « Joyeux Noël » et du sapin, banquets militants, refus d'une vie sociale « uniquement numérique ». Il contient une phrase sur l'Alsace qui devrait « exister institutionnellement », sans mesure précise ni modalité. Le thème institutions compte déjà 6 entrées et cette phrase n'est pas mise en avant comme proposition. Je ne l'ai donc pas ajoutée.

### Sources écartées
- Résultats de recherche datés du 12 au 13 décembre (Mayotte, budget de l'UE, légitimité de Macron) et du 9 décembre (Grand Continent, RIP) : antérieurs au 18/12. Les thèmes concernés ont déjà au moins 6 entrées. Les mesures de Mayotte sont déjà dans le fichier (santé 002/003, immigration 002).
- Passage à Mayotte (« expulsion définitive de tout étranger condamné ») : déjà couvert par immigration-003 (25/10) ; simple répétition.
- Émissions listées sur /medias : 15/12 (Réunion la 1ère, « suppression de l'octroi de mer »), 16/12 (BFMTV), 17/12 (vidéo de bilan de Mayotte). Antérieures au 18/12 et vidéos non visionnées. Elles sont à examiner à la prochaine mise à jour si un thème descend sous 6 entrées. Les thèmes de l'octroi de mer (Outre-mer) et de la BFMTV sont signalés ici sans entrée.
- Déplacement du 18/12 à Schwabwiller (visite d'un site géothermique) : seule la ligne du calendrier de /deplacements l'indique. Je n'ai trouvé aucun compte rendu ni propos de la candidate. Aucune entrée.
- ÉlyséeScope, votons-2027.fr, SeLoger, Moneyvox, Sud Radio, Reporterre, franceinfo, Le Quotidien du Médecin, Public Sénat (analyses), pages 2017/2022 de l'Institut Montaigne : agrégateurs, analyses ou contenus hors période, comme dans le passage précédent. Aucun article lu en entier.
- Europe 1 / CNews « La France en Face » du 18/12 (résultat de recherche : interview Mercosur, Ukraine, Europe) : le résultat est daté d'un jeudi 18 décembre et son année est incertaine (le 18/12/2025 était un jeudi, le 18/12/2026 est un vendredi). Il s'agit très probablement de 2025, donc antérieur à la candidature. Écarté.

### Réaffirmations
Aucune réaffirmation identifiée dans la période (aucun contenu daté du 18 au 21/12 contenant une mesure).

### Thèmes sans nouveauté
Les 12 thèmes : aucune annonce nouvelle trouvée du 18 au 21 décembre.

### Programme
Aucun programme ni nouveau volet publié depuis le 18/12. Le site n'a pas de rubrique « programme ». `programme_publie` reste `false`. Une page d'accueil annonce un meeting à Vannes le 16 janvier 2027.

### Situation et retrait
- Aucun indice de retrait de candidature ou de changement de situation.
- Le résultat de recherche du 18/12 mentionnait que la Cour de cassation examinait les QPC le 16/12/2026 : non vérifié, aucune page ouverte (point déjà noté en section 1).
- Les communiqués de nominations du 5 novembre et du 27 novembre 2026 sont listés sur /actualites mais n'ont pas été ouverts. Ils sont antérieurs à la période. Le tableau des porte-parole (section 2) n'est donc pas mis à jour pour ces deux dates.

### Difficultés
- Les résultats de recherche sont maigres pour le 18-21 décembre : aucune dépêche de la période ne mentionne la candidate. Le mode « extended » n'a pas été utilisé, car le quota de recherches s'est épuisé.
- La liste /actualites est tronquée (« Voir plus ») ; seule la première page a été lue.
- Les vidéos du site n'ont pas été visionnées.

## Mise à jour 2026-12-28

Période recherchée : du 21 au 28 décembre 2026 inclus. Résultat : aucune entrée ajoutée ni modifiée dans `lepen.json`, aucune intervention ajoutée dans `data/selection/lepen.json`.

### Requêtes exécutées (WebSearch, mode standard) : 38

Générales (5) :
1. Marine Le Pen candidature présidentielle 2027 décembre 2026
2. Marine Le Pen programme présidentiel annonce 2027
3. Marine Le Pen discours meeting 22 décembre 2026
4. Marine Le Pen interview 27 décembre 2026
5. Marine Le Pen annonce propose décembre 2026

Thématiques (24, 2 par thème) :
- Économie et fiscalité : Marine Le Pen impôts fiscalité déclaration 22 23 décembre 2026 ; Marine Le Pen dette déficit budget 2027 censure décembre 2026
- Travail et retraites : Marine Le Pen retraites réforme annonce fin décembre 2026 ; Marine Le Pen salaires travail emploi chômage décembre 2026
- Pouvoir d'achat : Marine Le Pen pouvoir d'achat Noël prix décembre 2026 ; Marine Le Pen carburants énergie factures taxes annonce décembre 2026
- Santé : Marine Le Pen santé hôpital soignants décembre 2026 ; Marine Le Pen grève médecins urgences déserts médicaux décembre 2026
- Éducation : Marine Le Pen école enseignants éducation décembre 2026 ; Marine Le Pen université lycée étudiants jeunes annonce décembre 2026
- Sécurité et justice : Marine Le Pen sécurité violences police décembre 2026 ; Marine Le Pen justice délinquance narcotrafic terrorisme 24 décembre 2026
- Immigration : Marine Le Pen immigration décembre 2026 déclare ; Marine Le Pen étrangers expulsions asile frontières référendum décembre 2026
- Écologie et énergie : Marine Le Pen nucléaire électricité éoliennes géothermie décembre 2026 ; Marine Le Pen écologie climat tempête inondations décembre 2026
- Logement : Marine Le Pen logement HLM loyers décembre 2026 ; Marine Le Pen sans-abri propriétaires construction immobilier décembre 2026
- Agriculture : Marine Le Pen agriculteurs Mercosur décembre 2026 ; Marine Le Pen éleveurs PAC abattage épizootie pêche décembre 2026
- Europe, international et défense : Marine Le Pen Ukraine défense OTAN armée décembre 2026 ; Marine Le Pen Union européenne Commission Macron traité décembre 2026
- Institutions et démocratie : Marine Le Pen Constitution référendum proportionnelle septennat fin décembre 2026 ; Marine Le Pen institutions Parlement 49.3 Conseil constitutionnel Cour de cassation décembre 2026

Complémentaires (9) :
- Le Pen Ukraine ambassadeur communiqué livraisons d'armes « Marine Le Pen » 21 décembre 2026
- Marine Le Pen dépêche AFP 2026/12/22 OR 2026/12/23 dhnet lagazettefrance Le Pen (limitée à dhnet, La Gazette France, La Libre, Boursedirect, Sud Radio)
- Marine Le Pen tweet décembre 2026 « Le Pen » après Noël polémique candidate RN 26 décembre
- Marine Le Pen Mayotte La Réunion long format octroi de mer vidéo 23 décembre 2026
- Marine Le Pen gaz TVA janvier 2027 hausse factures communiqué décembre 2026
- French far-right leader Marine Le Pen says December 27 2026
- Marine Le Pen Noël 2026 message vœux candidate 24 décembre 2026
- Marine Le Pen reconnaissance Palestine dénoncer si élue présidente décembre 2026
- porte-parole de Marine Le Pen Alloncle Lavalette Jacobelli interview 22 décembre 2026 « si Marine Le Pen est élue »

### Pages consultées (WebFetch)
- Lues : marinelepen.com (accueil, /actualites première page, /medias, /deplacements) ; LCP (article Ukraine du 17/11) ; Moscow Times en russe (21/12) ; echo24.cz (21/12) ; UNITED24 Media (21/12) ; La DH (18/12, pourvoi).
- Échecs : europe1.fr/node/876440 (403) ; dépêche Boursedirect sur la Palestine (404).

### Sources retenues
Aucune.

### Sources écartées et raisons
- Propos sur l'Ukraine (entretien LCP et message sur X du 20/12, relayés le 21/12 par Moscow Times, echo24, UNITED24) : antérieurs à la période ; voir « À signaler ».
- Message sur les finances publiques (X, 20/12) : antérieur à la période, pas de mesure.
- Discours de Colmar (18/12) : antérieur à la période, déjà examiné le 21/12.
- Vidéo « Long format - Marine Le Pen à Mayotte et à La Réunion » (listée au 23/12 sur /medias) : seul contenu de campagne daté de la période repéré ; titre portant sur un déplacement antérieur (12-16/12) ; non visionnée, donc ni entrée ni intervention.
- Message de Noël sur Europe 1 : date mentionnant un jeudi 25 décembre, donc très probablement 2025 ; page non ouverte (403).
- eurointegration.com.ua (24/12) : réaction attribuée au parti, pas à la candidate (titre seul, page non ouverte).
- ÉlyséeScope, votons-2027.fr, résumés de programmes 2017 et 2022, analyses et questions parlementaires : agrégateurs, hors période ou hors règle.

### Reformulations
Aucune reformulation d'une proposition existante trouvée dans la période.

### Thèmes sans nouveauté
Les 12 thèmes et « autres sujets ».

### Programme et site
Aucun programme complet ni nouveau volet repéré ; `programme_publie` reste `false`. Aucune actualité écrite sur marinelepen.com après le 18/12. Meeting annoncé à Vannes le 16 janvier 2027.

### Retrait ou ralliement
Aucun indice. Au 18/12, la candidate dit ne voir « aucune raison pour l'instant » de retirer son pourvoi (La DH). La Cour de cassation a rejeté ses QPC le 16/12 (presse, résultats de recherche) ; audience annoncée le 4 mars 2027.

### À signaler (antérieur au 21/12, absent du fichier, non ajouté)
- 20/12, LCP : continuer à livrer des armes à l'Ukraine, fournir une aide humanitaire et former ses soldats (https://united24media.com/latest-news/frances-far-right-leader-le-pen-vows-to-keep-arming-ukraine-if-elected-25408). À rapprocher de europe_international_defense-002 (arrêt de l'aide financière).
- 03/12 : revenir sur la reconnaissance de l'État de Palestine (https://lcp.fr/actualites/si-elle-est-elue-marine-le-pen-promet-de-revenir-sur-la-reconnaissance-par-la-france-d ; page non ouverte).
- 11/12, message sur X repris par un site tiers : annuler une hausse de taxe sur le gaz datant de 2018 (résultat de recherche seulement ; la TVA à 5,5 % est déjà dans pouvoir_achat-001).

### Difficultés
Période de fêtes : aucune dépêche ou page datée du 22 au 28/12 portant une mesure n'est ressortie. Les vidéos et le compte X de la candidate n'ont pas été consultés.

## Relecture du Grand Continent, 2026-12-29

Entretien du 9 décembre 2026 relu en entier. Entrées nouvelles vérifiées le 29/12.

### Ajouts
- lepen-economie_fiscalite-008 (orientation) : Modifier, dès l'arrivée au pouvoir, le budget adopté pour 2027.
- lepen-economie_fiscalite-009 (orientation) : Conserver l'annualité du budget, avec des financements pluriannuels pour certaines politiques.
- lepen-institutions_democratie-008 (orientation) : Recourir de manière relativement régulière au référendum, qui doit pouvoir porter sur tous les sujets.
- lepen-institutions_democratie-009 (orientation) : Soumettre au référendum les lois dites sociétales, comme celle sur la fin de vie.
- lepen-institutions_democratie-010 (orientation) : Ne pas recourir à des conventions citoyennes tirées au sort.
- lepen-institutions_democratie-011 (mesure) : Supprimer la possibilité de déposer une motion de rejet lors des niches parlementaires.
- lepen-institutions_democratie-012 (mesure) : Appliquer le temps législatif programmé à la discussion du budget.
- lepen-institutions_democratie-013 (mesure) : Envisager d'accorder aux groupes politiques un droit de tirage pour demander une fois par an à la Cour des comptes le chiffrage budgétaire d'une réforme.
- lepen-institutions_democratie-014 (orientation) : Informer l'opposition, dans un cadre restreint et de confiance, des menaces pesant sur la sécurité du pays.
- lepen-institutions_democratie-015 (orientation) : S'il manquait quelques sièges pour une majorité, charger le Premier ministre de les réunir dans un gouvernement d'union nationale, dans la limite de la cohérence du projet.
- lepen-institutions_democratie-016 (orientation) : Ne pas s'interdire le recours à l'article 49.3 et aux ordonnances, à utiliser à bon escient et à titre exceptionnel.
- lepen-institutions_democratie-017 (mesure) : Ne pas interdire rétroactivement à Emmanuel Macron de se représenter à l'élection présidentielle de 2032.
- lepen-institutions_democratie-018 (orientation) : Envisager de permettre au peuple, peut-être par référendum d'initiative populaire, d'interpréter la loi lorsqu'une décision du Conseil constitutionnel le trouble.
- lepen-institutions_democratie-019 (orientation) : Remplacer les titulaires de certains postes de la République qui ne rempliraient pas loyalement leur charge.
- lepen-institutions_democratie-020 (orientation) : Rétablir des compétences strictes pour les collectivités autres que les communes, afin de supprimer les doublons et de rationaliser le millefeuille territorial.
- lepen-institutions_democratie-021 (orientation) : Rendre aux communes des libertés et des compétences absorbées par les communautés d'agglomération.
- lepen-europe_international_defense-007 (mesure) : Inscrire dans la Constitution sa supériorité sur les traités et la jurisprudence européens.
- lepen-immigration-007 (mesure) : Inscrire le droit des étrangers dans la Constitution.
- lepen-autres_sujets-001 (mesure) : Redonner à l'État, c'est-à-dire aux préfets, la compétence de la protection de l'enfance exercée par les départements.
- lepen-education-007 (orientation) : Revoir la répartition entre départements et régions de la gestion des collèges et des lycées.
- lepen-europe_international_defense-008 (mesure) : Obtenir l'adhésion de l'Union européenne à la Convention européenne des droits de l'homme, prévue par le traité de Lisbonne.
- lepen-europe_international_defense-009 (orientation) : Envisager des retraits ciblés (opt-out) de politiques européennes si l'intérêt supérieur du pays l'exige.
- lepen-europe_international_defense-010 (orientation) : Rester dans l'Union européenne pour la faire évoluer en impulsant des réorientations.
- lepen-europe_international_defense-011 (orientation) : Reconstituer une diplomatie française capable de parler avec tous les États.
- lepen-europe_international_defense-012 (orientation) : Dissocier la diplomatie française de celle de l'Union européenne.
- lepen-europe_international_defense-013 (orientation) : Chercher par la diplomatie à faire respecter le droit international.
- lepen-europe_international_defense-014 (orientation) : Tenir la France à équidistance des puissances que sont notamment les États-Unis et la Russie, sans dépendre d'aucune.
- lepen-europe_international_defense-015 (orientation) : Rééquilibrer la relation avec l'Allemagne en défendant les intérêts nationaux français.
- lepen-europe_international_defense-016 (orientation) : Envisager de porter à l'ONU une déclaration des droits des peuples et des nations.
- lepen-institutions_democratie-022 (mesure) : Ne pas instaurer de procédure de révocation des membres du Conseil constitutionnel.

### Reprises rattachées
- lepen-ecologie_energie-005 : rattachement à L-I10 retiré à la vérification (prix cité dans un exemple hypothétique).
- Déjà rattachées à l'entretien, inchangées : lepen-institutions_democratie-001 à 005 et 007, lepen-immigration-001, lepen-europe_international_defense-006, lepen-economie_fiscalite-002.

### Passages écartés
- Restaurer la Ve, collectivités et Conseil constitutionnel : principes généraux et critiques.
- Révision constitutionnelle réservée au président : condition du référendum d'initiative populaire (institutions-002) et de l'article 11 (institutions-003).
- Proportionnelle intégrale comme « démocratie idéale » : idéal, sans engagement.
- Suites à donner aux commissions d'enquête : « un point auquel il faut réfléchir », aucune mesure.
- Durée du mandat des sénateurs : pas d'avis arrêté.
- Septennat : même position que institutions-005.
- Proposition de loi constitutionnelle rendue publique pendant la campagne : acte de campagne.
- Protection de la langue, du patrimoine, des îles Éparses et saisine du Conseil constitutionnel : contenu du rôle de garant (europe-006).
- Pas de limite d'âge rétroactive pour les membres du Conseil constitutionnel : rejet d'une hypothèse, en réponse à une relance (cas douteux).
- Nominations au Conseil constitutionnel, « État profond », Richard Ferrand : critiques et constats.
- Comportement envers les régions et départements, projet de réforme territoriale à venir : contenu non annoncé au-delà des entrées créées.
- « L'État doit probablement récupérer » des compétences décentralisées : formule d'ensemble, seule la protection de l'enfance est précisée.
- Budget européen, emprunts communs, Hongrie, Italie, Union jugée « allemande » : analyses et critiques.
- Voter le budget 2027 par 49.3 plutôt que loi spéciale : position sur le gouvernement actuel.

### Vérification du 29/12 (les identifiants ci-dessus sont les définitifs ; ceux ci-dessous, pour les suppressions, sont les anciens)
- Supprimée, ex lepen-institutions_democratie-015 : respect de l'opposition : généralité (la mesure précise, motion de rejet, est conservée).
- Supprimée, ex lepen-institutions_democratie-017 : article 16 en dernier recours : généralité (même sort que Philippe).
- Supprimée, ex lepen-institutions_democratie-024 : coopérations entre départements : généralité.
- Supprimée, ex lepen-europe_international_defense-009 : renégocier « certains traités » : « il peut être utile », objet non désigné.
- Supprimée, ex lepen-europe_international_defense-016 : conférences mondiales : « nous pourrions », sujets non désignés ; contenait un mot interdit.
- Ajoutée (oubli) : lepen-institutions_democratie-022.

## Rattrapage du 2026-12-29

Recherche ciblée sur les annonces signalées. Aucune adresse d'archive relevée : archive.org a répondu « Too Many Requests » ; les ajouts sont à archiver.

### 20/12, Ukraine (LCP) : ajoutée, lepen-europe_international_defense-017
- Lu : message de la candidate sur X du 20/12 (https://x.com/MLP_officiel/status/2134597635260510414, texte obtenu par le service d'intégration publish.twitter.com ; fin du message tronquée par ce service). Lus aussi : echo24.cz, UNITED24 (lien vers la vidéo LCP https://www.youtube.com/watch?v=ztdltX8qHEI, non visionnée), Entrevue (sans citation directe). Article écrit de LCP non retrouvé.
- Raison : citation directe de la candidate sur trois formes d'aide, découpées à la vérification en trois entrées (017 armes, 018 aide humanitaire, 019 formation).
- Articulation avec europe_international_defense-002 (arrêt de l'aide financière six mois après l'élection) : complément, pas de changement enregistré (« pas l'intégralité de l'aide »). Aucun `historique`. À surveiller : les propos de novembre et décembre (aucun nouveau financement au-delà des engagements pris) ne reprennent pas le délai de six mois.

### 03/12, reconnaissance de la Palestine : ajoutée, lepen-europe_international_defense-020
- Lu : LCP, 03/12/2026, citation directe (« je dénoncerai la reconnaissance »).

### 11/12, taxe sur le gaz : ajoutée, lepen-pouvoir_achat-008
- Lu : message de la candidate sur X du 11/12 (https://x.com/MLP_officiel/status/2131382905330909257, texte complet par publish.twitter.com).
- Le même message reprend la TVA à 5,5 % : intervention rattachée à lepen-pouvoir_achat-001.

### 15/12, Réunion La 1ère, octroi de mer : ajoutée, lepen-pouvoir_achat-009
- Lu : article de Réunion La 1ère (citations directes sur l'injustice et le financement des collectivités ; périmètre de la mesure et coût de 1,8 milliard rapportés par le média).
- Formulation : limitation aux produits concurrençant la production locale, et non suppression totale. Même thème que les entrées sur l'octroi de mer d'autres candidats.
- Non obtenus : linfo.re (402), zinfos974 (403), La Gazette France (accès refusé).
- Repérés dans le même article, hors périmètre et non traités : opposition à la hausse du Smic ; suppression des aides publiques aux associations ; commémoration du 20 décembre.

### 16/12, BFMTV : écartée
- Lu : DH (AFP), 16/12 : citation directe sur la procédure judiciaire seulement, aucune mesure.

### 17/12, vidéo de bilan de Mayotte : écartée
- Aucun compte rendu écrit avec citation directe de cette vidéo retrouvé (les dépêches des 12-13/12 portent sur la visite elle-même).

### Vérification du 2026-12-30
L'entretien du 15/12 (Réunion La 1ère) rattaché aussi à pouvoir_achat-001, economie_fiscalite-004 et securite_justice-006. Palestine : condition sur le Hamas ajoutée au texte.

## Contrôle aide à l'Ukraine, 2026-12-30
- europe_international_defense-002 : même mesure, texte inchangé. Intervention du 16/11 rattachée (communiqué du RN cité par franceinfo : https://www.franceinfo.fr/monde/europe/manifestations-en-ukraine/marine-le-pen-reitere-aupres-de-l-ambassadeur-ukrainien-que-la-france-ne-pourrait-plus-aider-financierement-kiev-si-elle-est-elue_8285462.html). Le délai de six mois n'est ni redit ni retiré. L'article dit qu'elle l'a « répété » elle-même à l'ambassadeur : c'est sa parole, pas celle du parti. Elle y promet aussi l'aide humanitaire : intervention rattachée à europe_international_defense-018.
- Message et entretien LCP du 20/12 non rattachés à -002 : pas d'arrêt de l'aide financière formulé mot pour mot dans le message ; propos sur les nouveaux financements lus seulement en traduction. x.com a répondu 402 : texte relu dans la copie obtenue auparavant par le service d'intégration.
- europe_international_defense-001 : mesure non redite dans ces textes.
