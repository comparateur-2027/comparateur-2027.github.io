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
