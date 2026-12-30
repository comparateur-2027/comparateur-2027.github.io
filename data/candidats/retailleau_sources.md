# Bruno Retailleau (Les Républicains) – journal de recherche

Collecte du 18 décembre 2026. Identifiant : `retailleau`. 68 entrées dans `retailleau.json`.

## 1. Candidature

- **Déclaration de candidature : 12 février 2026.** Il l'a annoncée à 18 h sur les réseaux sociaux, par une allocution vidéo de neuf minutes, doublée d'un SMS à ses soutiens.
  - Source : Public Sénat, « "Je suis prêt" : Bruno Retailleau se déclare candidat à l'élection présidentielle 2027 », 12/02/2026.
  - URL : https://www.publicsenat.fr/actualites/politique/je-suis-pret-bruno-retailleau-se-declare-candidat-a-lelection-presidentielle-2027
- **Investiture LR : 19 avril 2026.** Lors d'une consultation en ligne, 73,8 % des adhérents ont choisi de le désigner directement, sans primaire. Environ 46 000 votants, soit 60 % de participation.
  - Source : Public Sénat, « Présidentielle : Bruno Retailleau désigné candidat par les adhérents LR », 19/04/2026.
  - URL : https://www.publicsenat.fr/actualites/politique/presidentielle-bruno-retailleau-designe-candidat-par-les-adherents-lr
- **Période de collecte retenue :** du 12 février 2026 au 18 décembre 2026.
- Rien de ce qui précède le 12 février 2026 n'a été retenu.

## 2. Statut du programme

- **Site de campagne :** https://www.avecretailleau.fr/projet (« Le projet »).
- **Ce qui est publié :** 150 mesures, réparties en 14 thèmes.
  - Institutions, Éducation, Travail, Entreprises, Agriculture, Logement, Famille.
  - Électricité, Comptes publics, IA, Immigration, Retraites, Protéger nos enfants, Enseignement supérieur.
- **Ce qui manque :** six thèmes sont annoncés « À venir » et restent vides au 18/12/2026.
  - Justice, Sécurité, Culture, Santé, Tourisme, Écologie.
- **Conséquence :** `programme_publie = false`, faute de programme complet.
  - `url_programme` pointe vers la page du projet.
  - `date_programme = null` : le site ne donne pas de date de publication d'ensemble.
- **Date des entrées issues du site :** chaque page de mesure porte une mention « Mis à jour le … », qui sert de `date`.
  - Ces mises à jour s'échelonnent entre le 11/09/2026 et le 15/12/2026.
  - Ce n'est pas forcément la date de la première annonce.
- **La page FAQ** (https://www.avecretailleau.fr/projet/faq) n'est pas datée.
  - La date retenue est le 17/10/2026, celle de la première capture Wayback (20261017032311).
  - J'ai vérifié que cette capture contient déjà les passages cités (Q6 et Q9).

## 3. Méthode de lecture

- **Recherches :** WebSearch, puis lecture des pages retenues avec WebFetch.
- **Site de campagne :** les 14 pages de thème et les 150 pages de mesure ont été téléchargées intégralement avec curl. Les blocs « L'engagement » et « Le financement » ont ensuite été lus.
  - Une entrée ne repose jamais sur le seul extrait d'un résultat de recherche.
- **Archives :** la disponibilité de chaque `source_url` a été vérifiée via `archive.org/wayback/available`.
  - Quatre URL n'avaient pas de capture. Une sauvegarde a été demandée via `web.archive.org/save/` le 18/12/2026, puis contrôlée.
  - **Aucun échec d'archivage :** les 68 entrées ont un `archive_url`.
- **URL redirigée :** l'URL Public Sénat « essence-energie-logement-travail… » redirige (301) vers « logement-bruno-retailleau-propose-de-deduire-de-l-imot-les-interets-d-emprunt… ».
  - Le contenu est le même : la conférence de presse du 15/09/2026.
  - L'URL finale est retenue comme `source_url`.

## 4. Requêtes effectuées

### Requêtes générales (5)
1. Bruno Retailleau candidature 2027
2. Bruno Retailleau programme présidentielle 2027
3. adhérents LR désignent Bruno Retailleau candidat présidentielle 73,8% consultation
4. site de campagne officiel Bruno Retailleau 2027
5. republicains.fr Bruno Retailleau projet propositions 2027

En complément : consultation directe du site de campagne (pages Projet, 14 thèmes, 150 mesures, FAQ) et de la page « Bruno Retailleau » de franceinfo.

### Requêtes thématiques (41, dont 3 bloquées par la limite d'usage puis relancées)

**Économie et fiscalité**
6. Bruno Retailleau impôts fiscalité proposition 2026
7. Retailleau dette déficit économies interview 2026. Un premier essai a été bloqué par la limite d'usage, puis relancé avec succès.

**Travail et retraites**
8. Bruno Retailleau retraites 63 ans 65 ans capitalisation proposition. Bloquée une première fois, puis relancée avec succès.
9. Retailleau travail RSA chômage interview 2026. Bloquée une première fois, puis relancée avec succès.

**Pouvoir d'achat**
10. Bruno Retailleau pouvoir d'achat proposition salaires
11. Retailleau carburants prix énergie pouvoir d'achat interview 2026

**Santé**
12. Bruno Retailleau santé proposition 2026 candidat
13. Retailleau hôpital médecins déserts médicaux interview 2026
14. Retailleau aide à mourir référendum abroger loi 2026
15. Retailleau AME aide médicale d'État supprimer candidat 2026

**Éducation**
16. Bruno Retailleau école éducation proposition candidat
17. Retailleau professeurs collège unique interview 2026

**Sécurité et justice**
18. Retailleau sécurité police proposition présidentielle 2026
19. Retailleau justice peines planchers prisons interview 2026
20. Bruno Retailleau "candidat" places de prison narcotrafic propose décembre 2026
21. Retailleau meeting discours sécurité justice mineurs propositions novembre 2026

**Immigration**
22. Bruno Retailleau immigration référendum proposition candidat 2026
23. Retailleau immigration interview 2026 regroupement familial droit d'asile

**Écologie et énergie**
24. Bruno Retailleau écologie énergie nucléaire proposition
25. Retailleau éoliennes PPE climat interview 2026

**Logement**
26. Bruno Retailleau logement proposition construction propriété
27. Retailleau loyers HLM ZAN interview 2026

**Agriculture**
28. Bruno Retailleau agriculture agriculteurs proposition
29. Retailleau Mercosur PAC salon de l'agriculture interview 2026

**Europe, international et défense**
30. Retailleau défense budget armées Ukraine BFMTV 3 novembre 2026
31. Bruno Retailleau Europe proposition interview 2026 candidat LR
32. Retailleau Ukraine aide militaire maintenir candidat présidentielle
33. Retailleau dissuasion nucléaire armée service militaire proposition 2026
34. LCI Retailleau service militaire 6 mois 3,5% PIB défense mai 2026
35. Retailleau Union européenne défense européenne OTAN interview 2026

**Institutions et démocratie**
36. Bruno Retailleau institutions Constitution proposition référendum Conseil constitutionnel
37. Retailleau démocratie RIP proportionnelle interview 2026

Les 32 requêtes thématiques abouties sont numérotées de 6 à 37. S'y ajoutent les trois tentatives bloquées par la limite d'usage (n° 7, 8 et 9), relancées ensuite.

## 5. Sites consultés

- **Site de campagne :** avecretailleau.fr (projet, 14 thèmes, 150 mesures, FAQ).
- **Presse et médias :**
  - publicsenat.fr (candidature, investiture, plan d'économies, réforme constitutionnelle, pouvoir d'achat, Ukraine, AME, premier meeting) ;
  - lagazettefrance.fr (dépêches AFP sur le plan anti-trafics et l'aide à mourir) ;
  - legrandcontinent.eu (entretien du 14/12/2026) ;
  - lcp.fr (retraites, entretien LCI) ;
  - touteleurope.eu (programme européen ; il a permis de repérer l'URL du site de campagne) ;
  - acteurspublics.fr ;
  - franceinfo.fr (page candidat).
- **Pages tentées sans succès (HTTP 403) :** letemps.ch, europe1.fr (node/940817).
- **Sénat :** aucune proposition de loi déposée par le candidat pendant la période n'a été trouvée par les requêtes.
  - Seul un amendement budgétaire sur l'AME a été repéré, cosigné avec son groupe : il est écarté, voir plus bas.

## 6. Sources retenues

1. avecretailleau.fr/projet/mesure/… : 59 entrées, de type `programme_officiel`. Les pages sont datées par leur mention « Mis à jour le ».
2. avecretailleau.fr/projet/faq : 4 entrées (santé × 3, loi-cadre sécurité), de type `programme_officiel`.
3. Public Sénat, conférence de presse du 15/09/2026 sur les CEE carburants : `presse_citation`.
   - La requête 11 recoupe l'information : une dépêche AFP le cite sur « 15 à 17 centimes par litre ».
4. Public Sénat, 16/11/2026, aide à l'Ukraine : `presse_citation` (propos tenus sur BFMTV début novembre).
   - Date retenue : 3/11/2026, telle que donnée par Toute l'Europe.
5. Public Sénat, 03/09/2026, réforme constitutionnelle (entretien au Figaro).
   - Lu et utilisé pour recouper le calendrier ; aucune entrée ne le cite comme source. Le calendrier précis vient de la source 8.
6. La Gazette France / AFP, 23/04/2026, plan anti-trafics à Nanterre : `presse_citation`.
7. La Gazette France / AFP, 12/05/2026, aide à mourir : `presse_citation`.
   - Citation directe : « trancher cette question anthropologique très grave ».
8. Le Grand Continent, entretien du 14/12/2026 : `interview`.
   - Calendrier : dépôt au Sénat le 25 mai, référendum le 3 octobre.
   - Il précise la formule « référendum à la rentrée 2027 » rapportée le 03/09/2026. C'est une précision, pas un changement de position, donc pas d'`historique`.

## 7. Sources écartées et motifs

- **Tribune signée par le candidat :** la tribune du Figaro de juillet 2025 contre les subventions aux éoliennes et au photovoltaïque (cosignée avec F.-X. Bellamy et J. Aubert) est écartée.
  - Motif : les tribunes sont toujours exclues, même signées, et celle-ci est en outre hors période.
  - Cette mesure figure aussi sur le site de campagne (mesure 85), seule source utilisée pour l'entrée ecologie_energie-003.
- **Agrégateurs ou analyses :** elyseescope.com, votons-2027.fr, parlons-politique.fr, 24matins.fr, econostrum.info, 75secondes.fr, journaldeleconomie.fr, lalibre.be (rubrique opinions), politis.fr (parti pris).
  - Motif : synthèses, analyses ou éditoriaux, souvent sans citation directe.
  - Ils ont notamment été écartés pour le service militaire de 6 mois et le budget de défense à 3,5 % du PIB, attribués via elyseescope à un article LCI du 25/05/2026 que je n'ai pas pu lire.
- **Pas une citation directe du candidat :**
  - Public Sénat du 04/12/2026 sur l'AME : il est présenté comme coauteur d'un amendement de son groupe (−400 M€), sans propos cité.
  - Acteurs Publics du 08/07/2026 (plan IA, redéploiement de 125 000 ETP dont 20 000 vers l'hôpital) : il décrit le programme sans citation directe suffisante.
  - Divergence non tranchée : cet article évoque 125 000 non-remplacements sur un total de 250 000 postes, tandis que la page du site datée du 12/11/2026 indique 400 000 départs non remplacés. Les deux textes ne permettent pas d'établir qu'il s'agit du même périmètre. Pas d'`historique`, point à vérifier.
  - Public Sénat du 20/06/2026 (premier meeting au parc Floral) : la suppression du juge d'application des peines et la cour disciplinaire des magistrats sont rapportées sans citation directe. La castration chimique est reprise via la mesure 144 du site.
- **Pages inaccessibles (403) :** Europe 1 du 01/06/2026 (prisons spécifiques pour mineurs, abrogation de la loi Belloubet) et letemps.ch.
- **Hors période** (avant le 12/02/2026, sans réaffirmation citée pendant la campagne) :
  - entretiens de 2024-2025 comme ministre de l'Intérieur (vie-publique.fr) ;
  - réforme de l'AME annoncée en 2024 ;
  - article Breizh-info de mai 2025 ;
  - critique de la PPE3 de février 2026 (hors propositions).
- **Point à vérifier, retraites :** le 22/09/2026 sur LCI, selon LCP, il voulait que la capitalisation représente « 25 à 30 % » des retraites des jeunes entrants.
  - La mesure 112 du site (15/10/2026) chiffre un compte alimenté par 1 % du salaire.
  - Il n'est pas établi qu'il s'agisse d'un changement de position : ce peut être deux angles différents. Seule la version du site est retenue, sans `historique`.

## 8. Plafond d'environ 6 entrées par thème (consigne d'équité)

Les mesures retenues sont celles mises en avant (premières mesures de chaque thème, mesures présentées en conférence de presse ou en meeting). Le site en contient davantage :

| Thème du site | Mesures publiées | Retenues dans notre thème |
|---|---|---|
| Institutions | 12 | institutions_democratie (5 + 1 entretien), plusieurs reclassées en immigration ou securite_justice |
| Éducation + Enseignement supérieur | 10 + 11 | education : 6 (non retenues : frais d'inscription 1 000/2 500 €, suppression des INSPE, etc.) |
| Travail + Retraites | 6 + 7 | travail_retraites : 6 (non retenues : décote à 67 ans ramenée à 65, pénibilité, ruptures conventionnelles, etc.) |
| Entreprises | 17 | economie_fiscalite : 3 (C3S, CVAE, seuils) ; non retenues : Fonds France Production 600 M€/an, apprentissage, etc. |
| Comptes publics | 6 | economie_fiscalite : 3 |
| Agriculture | 12 | agriculture : 6 |
| Logement + Famille | 16 + 8 | logement : 6 ; pouvoir_achat : 3 (famille) |
| Électricité | 10 | ecologie_energie : 6 |
| IA | 15 | europe_international_defense : 2 (IA de défense, achats européens) |
| Immigration | 13 | immigration : 6 (non retenues : étudiants divisés par deux, asile, régularisations, etc.) |
| Protéger nos enfants | 7 | securite_justice : 3 |

- Hors site : jour de carence « d'ordre public » et décote entre 63 et 65 ans (Public Sénat, 12/10/2026). Non retenus en raison du plafond.

## 9. Thèmes sans résultat ou peu fournis

- **Santé :** le thème du site est « À venir ».
  - Seules des orientations sont retenues : trois issues de la FAQ, plus le référendum sur l'aide à mourir.
  - Aucune mesure chiffrée identifiée.
- **Sécurité et justice :** les thèmes du site sont « À venir ».
  - Les entrées viennent de la mesure constitutionnelle n° 07, du thème « Protéger nos enfants », de la FAQ et d'une dépêche AFP.
- **Europe et défense :** 5 entrées seulement.
  - Aucune position chiffrée et vérifiable sur le budget des armées, l'OTAN ou la dissuasion.
- **Pouvoir d'achat :** 5 entrées.
- Aucun thème n'est totalement vide.

## 10. Décompte

- **Requêtes générales :** 5, plus la consultation directe du site de campagne et de la page franceinfo du candidat.
- **Requêtes thématiques abouties :** 32, plus 3 tentatives bloquées par la limite d'usage puis relancées.

| Thème | Requêtes | Entrées (mesures / orientations) |
|---|---|---|
| economie_fiscalite | 2 | 6 (6 / 0) |
| travail_retraites | 2 | 6 (6 / 0) |
| pouvoir_achat | 2 | 5 (5 / 0) |
| sante | 4 | 4 (0 / 4) |
| education | 2 | 6 (6 / 0) |
| securite_justice | 4 | 6 (6 / 0) |
| immigration | 2 | 6 (6 / 0) |
| ecologie_energie | 2 | 6 (6 / 0) |
| logement | 2 | 6 (6 / 0) |
| agriculture | 2 | 6 (6 / 0) |
| europe_international_defense | 6 | 5 (3 / 2) |
| institutions_democratie | 2 | 6 (6 / 0) |
| **Total** | **32** | **68 (62 / 6)** |

- **Types de sources consultés : 5.**
  - Site de campagne ou programme.
  - Discours (compte rendu du meeting du 20/06/2026, conférence de presse du 15/09/2026).
  - Interviews (Le Grand Continent, LCI via LCP, BFMTV via Public Sénat).
  - Presse citant directement le candidat (AFP, Public Sénat).
  - Sénat (recherche de propositions de loi : aucune retenue).
- **Types de sources effectivement retenus dans le JSON :** `programme_officiel` (63), `presse_citation` (4), `interview` (1).
- **Archives :** 68 sur 68 avec `archive_url`. Aucun échec.
- **Porte-parole :** aucune déclaration de porte-parole de campagne n'a été retenue.

## Mise à jour 2026-12-21

Aucune nouvelle entrée ni modification dans `retailleau.json` : aucune annonce du 18 au 21/12/2026 n'a été trouvée.

1. Requêtes générales réellement exécutées (5) : programme/annonce de décembre ; meeting du 20 décembre ; interview « propose » ; porte-parole de campagne ; retrait ou ralliement.
2. Requêtes thématiques réellement exécutées (24, 2 par thème) :
   - economie_fiscalite : « impôts fiscalité propose décembre 2026 » ; « dette déficit économies entreprises annonce ».
   - travail_retraites : « retraites chômage RSA annonce » ; « salaires temps de travail fonctionnaires proposition ».
   - pouvoir_achat : « carburants prix énergie famille » ; « salariés cotisations annonce ».
   - sante : « santé hôpital médecins déserts médicaux » ; « AME aide à mourir santé candidat ».
   - education : « école éducation professeurs annonce » ; « université enseignement supérieur étudiants ».
   - securite_justice : « sécurité police justice peines annonce » ; « narcotrafic prisons magistrats proposition ».
   - immigration : « regroupement familial nationalité annonce » ; « expulsions asile quotas candidat ».
   - ecologie_energie : « nucléaire énergie renouvelables éoliennes écologie annonce » ; « écologie climat environnement ZFE proposition ».
   - logement : « HLM construction loyers annonce » ; « propriétaires DPE passoires thermiques logement ».
   - agriculture : « agriculteurs agriculture annonce » ; « PAC Mercosur pesticides eau agricole ».
   - europe_international_defense : « Europe Ukraine défense armée budget annonce » ; « politique étrangère Algérie OTAN dissuasion Union européenne ».
   - institutions_democratie : « référendum Constitution institutions réforme constitutionnelle » ; « proportionnelle laïcité démocratie Parlement candidat annonce ».
   Total : 29 requêtes. (Une première série de 12 requêtes thématiques avait été refusée par l'outil pour quota épuisé ; elle a été refaite ensuite avec succès.)
3. Sites consultés :
   - avecretailleau.fr : page « Le projet », 14 pages de thème et 150 pages de mesure, relues. Toujours 150 mesures. Aucune page « Mise à jour » après le 15/12/2026. Justice, Sécurité, Culture, Santé, Tourisme, Écologie restent « À venir ».
   - La Gazette de France (16/12/2026) et le360.ma (10/12/2026), lus en entier.
4. Sources retenues : aucune.
5. Sources écartées :
   - le360.ma, 10/12/2026 (Maroc partenaire privilégié, fin de la « diplomatie de l'affect » avec l'Algérie) : antérieur au 18/12, article d'analyse/éditorialisé, aucune mesure précise. Le fond figure dans les propos du candidat (X du 10/12, presse diplomatique le 09/12), non retenus faute de source primaire lue.
   - La Gazette de France, 16/12/2026 : antérieur à la période, concerne un possible ralliement (voir point 8).
   - PAP.fr, interview du 02/11/2026 (statut du bailleur privé avec amortissement de 4 %, levée de l'interdiction de louer les passoires thermiques) : antérieure à la période, jamais lue en entier, thème logement déjà à 6 entrées ; à examiner lors d'une prochaine revue, non ajouté.
   - Résultats ÉlyséeScope, votons-2027.fr, Journal de l'économie, Economie Matin, Pleinchamp, Terre-net, Europe 1 (pages sans date), Public Sénat/LCP d'octobre et septembre 2026 : analyses, agrégateurs, extraits seuls ou annonces déjà dans le fichier.
   - Résultats sans lien (Sylvie Retailleau, textes parlementaires, gouvernement) : hors sujet.
6. Réaffirmations/positions déjà présentes dans le fichier, vues dans les résultats : plan de 197 Md€, 400 000 postes, plafond des aides à 70 % du SMIC, RIA, retraite à 63/65 ans, baisse de 30 Md€ de cotisations, CEE carburants, 1 000 établissements autonomes, OFB et acétamipride, PAC 100 ha, abrogation du ZAN, encadrement des loyers, référendum élargi et RIP. Non datées du 18 au 21/12.
7. Statut du programme : inchangé (`programme_publie = false`, six thèmes « À venir »). Thèmes sans nouveauté : les 12.
8. Signalement (rien modifié) : La Gazette de France du 16/12 évoque un ralliement « probable » à David Lisnard, décision possible en janvier/février ; Wauquiez demande qu'il « sache se retirer ». Citation directe rapportée : « Je continue ma campagne ». Aucune annonce officielle de retrait. Équipe de porte-parole annoncée en septembre 2026 (Evren, Dumont, Niasme, Haddad, Imart, Didier, Garnier ; coordination Nasrou), non vérifiée en détail.
9. Difficultés : le moteur ne filtre pas par date, les résultats sont majoritairement antérieurs au 18/12 ; première série thématique bloquée par le quota puis refaite.

## Mise à jour 2026-12-28

Période couverte : du 21 au 28/12/2026. Aucune nouvelle entrée, aucune modification de `retailleau.json` ni de `data/selection/retailleau.json` : aucune annonce ni reformulation de mesure datée de la période n'a été trouvée.

1. Requêtes exécutées (WebSearch standard) : 33, sans refus pour quota.
   - Générales (6) : candidature ; programme et nouveaux volets ; meeting et vœux ; interview (JDD du 27/12) ; retrait ou ralliement ; porte-parole.
   - Thématiques (24, 2 par thème) :
     - economie_fiscalite : impôts, dette, budget 2027 ; emprunt de 340 milliards.
     - travail_retraites : retraites, chômage, RSA ; salaires, temps de travail, fonctionnaires.
     - pouvoir_achat : carburants, énergie ; familles, cotisations.
     - sante : hôpital, médecins ; aide à mourir, AME.
     - education : école, professeurs ; université, sélection.
     - securite_justice : Crépol, peines, police ; narcotrafic, prisons.
     - immigration : regroupement familial, nationalité ; expulsions, asile, Algérie.
     - ecologie_energie : nucléaire, éoliennes ; climat, ZFE.
     - logement : HLM, loyers ; DPE, propriétaires.
     - agriculture : agriculteurs ; PAC, Mercosur, pesticides, eau.
     - europe_international_defense : Ukraine, armée ; OTAN, dissuasion, Union européenne.
     - institutions_democratie : référendum, Constitution ; proportionnelle, laïcité.
   - Complémentaires (3) : réaction sur Crépol ; déclarations des 24 et 26/12 ; marché de Noël de Strasbourg.
2. Pages lues (WebFetch) : avecretailleau.fr (accueil, /projet, /projet/faq, /direct, /presse, /presse/communiques, sitemap.xml) ; dhnet.be (dépêche du 07/12/2026).
3. Constat sur le site :
   - /direct : messages de Noël, visite du marché de Noël de Strasbourg, dîner à Marseille, partage d'articles du Figaro (Crépol, 23/12 ; emprunt de 340 milliards, 22/12), hommage. Dates affichées en relatif, donc approximatives. Aucune mesure dans les extraits visibles. Le reste du fil (« Voir plus ») n'a pas été lu.
   - /presse/communiques : dernier communiqué daté du 08/09/2026.
   - sitemap.xml : 150 pages de mesure ; aucune modification après le 15/12/2026. Les pages de mesure n'ont donc pas été relues une à une.
4. Sources retenues : aucune.
5. Sources écartées ou non lues :
   - Résultats de recherche antérieurs au 21/12, sites de synthèse (ÉlyséeScope, votons-2027), homonymes et textes sans rapport : hors période ou non recevables.
   - Message X du candidat d'environ 23/12 (« Mieux vaut tard que jamais… », texte tronqué sur /direct) : lecture impossible (HTTP 402), non retenu.
   - Vidéos Instagram de la période : contenu non consultable, seuls les titres ont été vus sur le site.
   - La Gazette de France (article sur David Lisnard) : accès refusé par une protection anti-robots, non lu.
6. Signalements hors période, non ajoutés :
   - Quotas de logements sociaux (loi SRU) : la dépêche dhnet.be du 07/12/2026 indique qu'il propose de les assouplir, sans citation directe ni date de la proposition. À vérifier sur une source primaire.
   - La FAQ du site (non datée) évoque un allègement des droits de succession pour les classes moyennes ; aucune entrée correspondante dans le fichier.
7. Statut du programme : inchangé (`programme_publie = false` ; Justice, Sécurité, Culture, Santé, Tourisme, Écologie toujours « À venir »). Thèmes sans nouveauté : les 12.
8. Retrait ou ralliement : aucune annonce trouvée sur la période. Les éléments repérés (ralliement évoqué à David Lisnard, pression de Laurent Wauquiez, propos d'Annie Genevard du 15/12, vus seulement en extrait de recherche) sont antérieurs au 21/12.
9. Difficultés : le moteur ne filtre pas par date ; les résultats sont en grande majorité antérieurs au 21/12.

## Relecture du Grand Continent, 2026-12-29

Entretien du 14/12/2026 relu question par question (texte local, aucune recherche web). URL : https://legrandcontinent.eu/fr/2026/12/14/entretien-bruno-retailleau/
Nouvelles entrées vérifiées le 29/12.

### Ajouts
- retailleau-institutions_democratie-007 (mesure) : Exclure expressément les lois constitutionnelles du référendum de l'article 11, la Constitution ne pouvant alors être révisée que par la procédure de l'article 89.
- retailleau-institutions_democratie-008 (mesure) : Inscrire dans la Constitution que le Conseil constitutionnel ne contrôle que la régularité formelle du décret convoquant un référendum, sans contrôle sur le fond.
- retailleau-institutions_democratie-009 (mesure) : Dissoudre l'Assemblée nationale le 15 mai 2027, après avoir nommé un Premier ministre, pour tenir les élections législatives les 6 et 13 juin.
- retailleau-institutions_democratie-010 (mesure) : Inscrire dans la Constitution que la France est un pays de tradition judéo-chrétienne et une république laïque.
- retailleau-institutions_democratie-011 (mesure) : Ajouter au bloc de constitutionnalité une charte de l'ordre républicain réaffirmant le droit à la sécurité, y compris en matière d'immigration et de nationalité.
- retailleau-institutions_democratie-012 (mesure) : Ne plus faire siéger les anciens présidents de la République au Conseil constitutionnel.
- retailleau-institutions_democratie-013 (orientation) : Ne pas fusionner la Cour de cassation, le Conseil d'État et le Conseil constitutionnel en une Cour suprême.
- retailleau-institutions_democratie-014 (orientation) : Exercer une présidence qui préside, sans hyperprésidence, avec un Premier ministre et un gouvernement qui gouvernent.
- retailleau-institutions_democratie-015 (orientation) : Réserver le référendum aux questions touchant à l'essentiel, sans en convoquer à intervalles rapprochés.
- retailleau-institutions_democratie-016 (orientation) : Recourir à tous les outils que la Constitution met à la disposition de l'exécutif, dont les ordonnances et les collectifs budgétaires, pourvu qu'ils servent le redressement du pays.
- retailleau-economie_fiscalite-007 (orientation) : Prendre très rapidement une série d'ordonnances pour supprimer les normes les plus absurdes.
- retailleau-economie_fiscalite-008 (orientation) : Mettre fin au démembrement de l'État organisé avec les autorités administratives indépendantes.
- retailleau-economie_fiscalite-009 (mesure) : Supprimer l'Arcep et assurer la régulation des télécommunications par le droit commun, par voie réglementaire.
- retailleau-immigration-010 (orientation) : Envisager d'appeler, avec d'autres pays, à une refondation du cadre de la Convention européenne des droits de l'homme face aux réactions que susciterait son mécanisme de dérogation, sans privilégier la sortie de la Convention.
- retailleau-institutions_democratie-017 (mesure) : Conserver le bicamérisme, avec un Sénat représentant les territoires.
- retailleau-institutions_democratie-018 (mesure) : Conserver le mode de nomination actuel des membres du Conseil constitutionnel par le président de la République et les présidents des deux assemblées.
- retailleau-europe_international_defense-006 (orientation) : Défendre le droit international et le multilatéralisme sans naïveté, la défense des intérêts nationaux guidant la politique étrangère.

### Reprises rattachées

- `retailleau-institutions_democratie-001` : référendum ouvert aux lois ordinaires, loi référendaire non contrôlée.
- `retailleau-institutions_democratie-002` : référendum d'arbitrage ou Congrès (il précise : réservé à des décisions très importantes).
- `retailleau-institutions_democratie-004` : réforme de l'article 55 par loi organique écartant des dispositions précises d'un traité ou d'une jurisprudence.
- `retailleau-institutions_democratie-005` : nul ne peut invoquer ses croyances pour s'affranchir des règles communes.
- `retailleau-institutions_democratie-006` : dépôt au Sénat le 25 mai, référendum le 3 octobre (déjà rattachée).
- `retailleau-securite_justice-001` : droit à la sécurité réaffirmé dans la Constitution.
- `retailleau-economie_fiscalite-002` : règle d'or reprenant le texte de 2011.
- `retailleau-europe_international_defense-001` : droit européen sous la Constitution et limité aux compétences de l'Union, pas de « Frexit juridique ».

### Passages écartés

- Refus de réviser par l'article 11 en début de mandat et critique de Marine Le Pen : couvert par l'exclusion des lois constitutionnelles.
- Rassembler sans exclusive, fin du « en même temps » : posture politique, pas une mesure.
- Demande à Emmanuel Macron de soumettre la règle d'or au Congrès : ne porte pas sur sa présidence.
- Domaine réservé (diplomatie, défense, crise économique) : conception de la fonction, sans engagement distinct.
- Confiscation des biens, justice des mineurs, fraternité, loi immigration censurée : critiques ou exemples.
- Lutte contre la bureaucratie et « reprise en main » de l'État : principe rattaché à l'ajout sur les ordonnances, pas d'entrée séparée.
- Alignement des majorités européennes, crédibilité par les comptes : analyses et principes généraux.
- Racines, Notre-Dame, crèches, vacances de Noël : justification de l'inscription constitutionnelle.
- 200 jours de textes préparés : préparation, sans contenu de mesure.

### Vérification du 29/12 (les identifiants ci-dessus sont les définitifs ; ceux ci-dessous, pour les suppressions, sont les anciens)
- Aucune suppression.
- Ajoutée (oubli) : retailleau-institutions_democratie-017.
- Ajoutée (oubli) : retailleau-institutions_democratie-018.
- Ajoutée (oubli) : retailleau-europe_international_defense-006.

## Rattrapage du 2026-12-29

Recherche ciblée sur trois annonces signalées. Sources : pages du site de campagne, lues en entier.

- **Quotas de la loi SRU : ajoutée** (retailleau-logement-007). Source directe : mesure n° 70 du site, « Mettre fin au quotas SRU » (mise à jour affichée : 12/09). Le site va au-delà de l'« assouplissement » écrit par la dépêche dhnet.be : fin du quota communal, objectifs par contrats territoriaux, maintenus en volume dans les zones tendues. La loi elle-même n'est pas dite abrogée.
- **Statut du bailleur privé : ajoutée** (retailleau-logement-008). Source directe : mesure n° 68 du site (mise à jour du 11/09). L'entretien PAP.fr du 02/11 répond 403 et la recherche d'archive 429 : non lu, non rattaché.
- **Successions des classes moyennes : ajoutée** (retailleau-economie_fiscalite-010, orientation). Source : FAQ du site, question Q7. Aucune page de mesure ni page thème contrôlée ne précise de barème ou de montant sur les successions.
- Base « annonce » pour les trois, comme les autres pages du site. Archives : FAQ reprise des entrées existantes ; les deux pages de mesure sont « à archiver » (service de recherche Wayback en 429).

Repéré en lisant, non ajouté (hors des annonces signalées) :
- Mesure n° 65 « Débloquer la transmission entre générations » : pendant trois ans, dons exonérés jusqu'à 150 000 € par donateur pour un bénéficiaire de moins de 30 ans, 100 000 € avant 40 ans. Aucune entrée dans le fichier.
- Même page que la mesure n° 70 : plus d'aides publiques ni d'avantages fiscaux pour de nouvelles opérations dans les territoires dépassant 30 % de logements sociaux.
- **Couverture du site** : sur 150 adresses de mesure du plan du site, 93 n'apparaissent ni dans les données, ni dans la sélection, ni dans ce journal (dont des doublons possibles, et des mesures pouvant être couvertes par une autre source). Une revue complète est à prévoir.

## Revue complète du site, 2026-12-30

Périmètre : les 91 pages de mesures du site qui n'étaient citées nulle part dans nos données, lues en entier. 87 entrées ajoutées, 86 gardées après vérification ; base « aucune » ; date = « Mis à jour le » de chaque page ; archives à demander.

Règle de granularité (la même que pour les autres candidats, environ une entrée par mesure de programme) : une entrée par page, pour l'engagement que la page annonce (titre, citation d'accroche, première phrase de « L'engagement »), avec ses modalités principales. Deux entrées seulement si le titre ou l'accroche annoncent deux engagements de même rang et d'objets différents ; jamais plus de deux. Aucune entrée si l'engagement principal est déjà couvert par une entrée existante ou par une autre page. Les volets secondaires ne donnent pas d'entrée, quel que soit leur intérêt.

- n°05 (charte-republicaine) : aucune entrée : déjà couverte par retailleau-immigration-001. Non recensé : assimilation vérifiée, référendum.
- n°08 (rendre-a-la-france-la-maitrise-de-son-immigration) : ajoutée : retailleau-immigration-011. Non recensé : mariage subordonné à la régularité du séjour.
- n°11 (suppression-du-principe-de-precaution-inscrit-dans-la) : aucune entrée : déjà couverte par retailleau-agriculture-002. Non recensé : principe de responsabilité et d'innovation.
- n°16 (refaire-un-lycee-de-l-excellence) : ajoutée : retailleau-education-008. Non recensé : économie en seconde, classes préparatoires et internats, apprentissage dès la quatrième, voie professionnelle (voir n°34).
- n°18 (liberer-les-etablissements-et-rendre-aux-familles-la) : ajoutée : retailleau-education-009. Non recensé : suppression des « éducations à », méthodes prouvées, quinze minutes de lecture, vacances ramenées à quatorze semaines.
- n°21 (refonder-l-education-prioritaire-et-passer-de-l-inclusion) : ajoutée : retailleau-education-010, retailleau-education-011. Non recensé : protection juridique par rectorat, dernier mot en conseil de classe, uniforme, contrat avec les familles.
- n°22 (creer-une-reserve-nationale-des-sciences) : ajoutée : retailleau-education-012. Non recensé : ouverture à d'autres disciplines.
- n°26 (augmenter-le-salaire-net-des-seniors-ayant-tous-leurs) : aucune entrée après vérification : engagement repris et modifié le 15/10 par les pages n°109 et n°110 (retailleau-travail_retraites-011 et 012 après renumérotation) ; la version du 11/09 est portée dans leur `historique`. Non recensé : fin du minimum de 24 heures à temps partiel, chiffrage de près de 3 400 euros nets par an.
- n°30 (refonder-le-code-du-travail-sur-50-principes-rendre-le) : ajoutée : retailleau-travail_retraites-007. Non recensé : extension des accords de branche, rôle du juge, modes de conclusion des accords.
- n°31 (limiter-le-cout-des-nouvelles-regles-pour-les-entreprises) : ajoutée : retailleau-economie_fiscalite-011. Non recensé : autorité indépendante avec veto, cellule à Bruxelles, loi recentrée sur les principes, adaptations locales, non-sur-transposition (voir n°50).
- n°32 (liberer-et-faciliter-la-transmission-des-entreprises) : ajoutée : retailleau-economie_fiscalite-012. Non recensé : conditions d'éligibilité des holdings.
- n°34 (confier-la-voie-professionnelle-aux-regions-et-aux-branches) : ajoutée : retailleau-education-013. Non recensé : contenus adaptables à 25 %, Campus Métiers d'ici 2032, suramortissement pour les équipements.
- n°35 (donner-priorite-a-l-apprentissage-jusqu-a-bac-2-et-a-l) : ajoutée : retailleau-education-014. Non recensé : revalorisation de 10 à 15 % jusqu'à Bac+2, aide à l'embauche portée à 6 000 euros.
- n°36 (ne-laisser-aucun-jeune-hors-radar) : ajoutée : retailleau-education-015, retailleau-travail_retraites-008. Non recensé : dossier numérique unique, missions locales confiées aux régions, priorité aux jeunes avant tout visa de travail, prime à l'embauche.
- n°37 (financer-l-apprentissage-sur-ses-resultats) : ajoutée : retailleau-education-016. Non recensé : carte régionale des formations, débat annuel au Parlement, publication des coûts.
- n°38 (stabiliser-et-reduire-le-prix-de-l-electricite-pour-l) : ajoutée : retailleau-ecologie_energie-009. Non recensé : production nucléaire vers 400 TWh, tarif d'acheminement, fin des soutiens au solaire et à l'éolien.
- n°39 (passer-d-un-etat-de-mefiance-a-un-etat-de-confiance) : ajoutée : retailleau-economie_fiscalite-013. Non recensé : charge de la preuve, responsabilité des dirigeants, formation des contrôleurs.
- n°41 (concentrer-la-recherche-sur-sept-priorites-industrielles) : ajoutée : retailleau-economie_fiscalite-014. Non recensé : liste détaillée des sept secteurs.
- n°42 (ne-plus-financer-une-recherche-sans-debouche-industriel) : ajoutée : retailleau-economie_fiscalite-015. Non recensé : crédit d'impôt recherche, redéploiement de 2 000 chercheurs, mobilité des chercheurs.
- n°43 (creer-un-fonds-france-production-pour-moderniser-nos-usines) : ajoutée : retailleau-economie_fiscalite-016. Non recensé : foncier industriel et registre des friches (voir n°44), évaluation annuelle.
- n°44 (reconquerir-les-friches-industrielles) : ajoutée : retailleau-economie_fiscalite-017. Non recensé : malus fiscal, crédit d'impôt de dépollution, préfet unique, sociétés foncières publiques.
- n°45 (financer-les-entreprises-avec-l-epargne-et-preparer-la) : ajoutée : retailleau-economie_fiscalite-018. Non recensé : compte d'épargne retraite (retailleau-travail_retraites-002).
- n°50 (aligner-les-regles-agricoles-sur-l-europe) : ajoutée : retailleau-institutions_democratie-019. Non recensé : seuils ICPE, ZAN pour les bâtiments agricoles, PAC, paquet Omnibus.
- n°52 (financer-la-modernisation-des-fermes) : ajoutée : retailleau-agriculture-008. Non recensé : drones, biocarburants, données des agroéquipements, gaspillage alimentaire.
- n°53 (faciliter-la-reprise-des-exploitations-agricoles) : aucune entrée : engagement principal (différé des droits sur les exploitations) couvert par la page n°32. Non recensé : dissociation foncier-exploitation, formation de vétérinaires et d'agronomes, enseignement agricole.
- n°54 (raccourcir-les-recours-et-renforcer-l-etiquetage-agricole) : ajoutée : retailleau-agriculture-009. Non recensé : agrément des associations, délais de recours, origine des financements, réponse de l'État.
- n°55 (ouvrir-les-marches-publics-aux-producteurs-agricoles) : ajoutée : retailleau-agriculture-010. Non recensé : délit de favoritisme (loi Sapin 2), formation des acheteurs.
- n°57 (encadrer-les-negociations-et-controler-les-importations) : ajoutée : retailleau-agriculture-011. Non recensé : part des matières premières et contrats, contrôles de la DGCCRF, Ukraine, marché pertinent.
- n°58 (construire-plus-vite-avec-les-maires) : ajoutée : retailleau-logement-009. Non recensé : contrôle après construction, PLU allégé, recours abusifs.
- n°61 (transformer-les-batiments-vacants-en-logements) : ajoutée : retailleau-logement-010. Non recensé : friches d'intérêt public majeur, densification en zones détendues.
- n°62 (faciliter-l-achat-de-son-logement) : ajoutée : retailleau-logement-011. Non recensé : bail réel solidaire, prêt social location-accession.
- n°65 (debloquer-la-transmission-entre-generations) : ajoutée : retailleau-economie_fiscalite-019. Non recensé : aucun.
- n°66 (lever-les-interdictions-de-louer-liees-au-dpe) : ajoutée : retailleau-logement-012. Non recensé : coefficient du DPE (voir retailleau-ecologie_energie-008).
- n°69 (accelerer-les-expulsions-pour-squat-ou-impayes) : ajoutée : retailleau-securite_justice-008, retailleau-logement-013. Non recensé : coupure de l'eau et de l'électricité, exécution sous trente jours et indemnisation.
- n°71 (logement-social-priorite-aux-actifs-et-aux-familles) : ajoutée : retailleau-logement-014. Non recensé : réexamen tous les cinq ans, loyer au m² maintenu, réforme du DALO.
- n°72 (financer-les-bailleurs-qui-construisent-et-renovent) : ajoutée : retailleau-logement-015. Non recensé : vente à perte en opérations mixtes, fin du renouvellement urbain après 2030, aides au logement recentrées.
- n°76 (logement-social-priorite-aux-actifs-et-a-leurs-familles) : aucune entrée : même engagement que la page n°71. Non recensé : aucun (contingent Action Logement et loyer au m² traités avec la n°71).
- n°77 (baisser-le-cout-du-credit-immobilier-des-familles) : aucune entrée : déjà couverte par retailleau-logement-006. Non recensé : transférabilité des prêts immobiliers, plafond de la réduction.
- n°79 (creer-plus-de-places-de-garde) : ajoutée : retailleau-education-017. Non recensé : logement social prioritaire et revalorisation des professionnels de la petite enfance.
- n°80 (faire-de-l-entreprise-un-acteur-de-la-garde-d-enfants) : ajoutée : retailleau-education-018. Non recensé : aucun.
- n°81 (aider-les-grands-parents-a-aider-leurs-petits-enfants) : aucune entrée : même engagement que la page n°65. Non recensé : donations et successions immobilières.
- n°86 (eviter-les-arrets-nucleaires-dus-a-la-surproduction) : ajoutée : retailleau-ecologie_energie-010. Non recensé : heures creuses, obligations d'achat transférées aux réseaux, interconnexions.
- n°87 (stabiliser-le-prix-de-l-electricite) : ajoutée : retailleau-ecologie_energie-011. Non recensé : contrats des grands industriels (voir n°38).
- n°90 (decider-en-france-de-notre-production-d-electricite) : ajoutée : retailleau-ecologie_energie-012. Non recensé : accords bilatéraux avec les voisins.
- n°91 (securiser-l-uranium-les-batteries-et-le-reseau-electrique) : ajoutée : retailleau-ecologie_energie-013, retailleau-ecologie_energie-014. Non recensé : programme européen sur les batteries.
- n°92 (proteger-les-donnees-sensibles-sous-juridiction-europeenne) : ajoutée : retailleau-autres_sujets-001. Non recensé : espaces de données EuroDatas.
- n°93 (former-des-millions-d-actifs-a-l-ia-en-deux-ans) : ajoutée : retailleau-travail_retraites-009. Non recensé : socle IA dans le supérieur, doublement des ingénieurs, suspension des indemnités.
- n°94 (faire-revenir-les-talents-francais-et-attirer-les-experts) : ajoutée : retailleau-economie_fiscalite-020. Non recensé : missions, capital d'amorçage, chaires, actionnariat salarié (voir n°95).
- n°95 (supprimer-la-taxe-qui-penalise-l-actionnariat-salarie) : ajoutée : retailleau-economie_fiscalite-021. Non recensé : imposition du gain en plus-value, rescrit.
- n°96 (lever-les-freins-reglementaires-a-l-innovation-en-ia) : ajoutée : retailleau-autres_sujets-002. Non recensé : non-sur-transposition (voir n°50), recentrage de la CNIL.
- n°97 (financer-la-croissance-des-entreprises-d-ia) : ajoutée : retailleau-economie_fiscalite-022. Non recensé : exceptions au droit de la concurrence, centres de données (voir n°98).
- n°98 (construire-nos-data-centers-souverains) : ajoutée : retailleau-autres_sujets-003. Non recensé : délai de raccordement de dix-huit mois.
- n°99 (equiper-les-entreprises-francaises-en-intelligence) : ajoutée : retailleau-economie_fiscalite-023. Non recensé : suramortissement (voir n°43).
- n°100 (permettre-aux-cadres-de-devenir-independants-au-dela-de-100) : ajoutée : retailleau-travail_retraites-010. Non recensé : assurance chômage portable détaillée.
- n°101 (simplifier-les-demarches-et-reduire-les-taches) : ajoutée : retailleau-economie_fiscalite-024. Non recensé : délégué interministériel, chef scientifique, publication des gains détaillée.
- n°102 (creer-marianne-l-assistant-administratif-de-chaque-francais) : ajoutée : retailleau-autres_sujets-004. Non recensé : aucun.
- n°105 (proteger-les-services-publics-et-les-entreprises-contre-les) : ajoutée : retailleau-autres_sujets-005. Non recensé : inspection générale du numérique, coupure des réseaux compromis.
- n°106 (repondre-a-la-guerre-informationnelle) : ajoutée : retailleau-institutions_democratie-020. Non recensé : vision par ordinateur et reconnaissance faciale.
- n°108 (supprimer-le-couperet-des-67-ans) : aucune entrée : déjà couverte par retailleau-travail_retraites-001. Non recensé : annulation de la décote ramenée de 67 à 65 ans (précision).
- n°109 (rendre-le-travail-toujours-gagnant-pour-ceux-qui-ont) : ajoutée : retailleau-travail_retraites-011. Non recensé : aucun.
- n°110 (rendre-le-travail-toujours-gagnant-apres-65-ans) : ajoutée : retailleau-travail_retraites-012. Non recensé : aucun (la réduction de pension de 30 % du salaire pendant le cumul a été ajoutée au texte à la vérification).
- n°111 (traiter-la-penibilite-metier-par-metier) : ajoutée : retailleau-travail_retraites-013. Non recensé : départs maintenus pour inaptitude et handicap.
- n°113 (preserver-et-renforcer-l-epargne-retraite-volontaire) : ajoutée : retailleau-travail_retraites-014. Non recensé : participation et intéressement par défaut, rente défiscalisée à 25 %.
- n°116 (reduire-le-deficit-pour-retrouver-notre-souverainete-146-md) : aucune entrée : déjà couverte par retailleau-economie_fiscalite-001. Non recensé : jalons 2030-2032.
- n°118 (faire-moins-perimetre-revu-politiques-au-tamis-dispositifs) : ajoutée : retailleau-economie_fiscalite-025. Non recensé : aucun.
- n°119 (etre-juste-fraude-fiscale-et-aux-aides-publiques-abus-des) : ajoutée : retailleau-economie_fiscalite-026, retailleau-economie_fiscalite-027. Non recensé : détail des outils contre la fraude.
- n°121 (reduire-les-aides-sociales-accessibles-aux-etrangers) : ajoutée : retailleau-immigration-012 (réécrite par le vérificateur : suppression de l'AME seule). Non recensé : condition de résidence effective de neuf mois, carence de cinq ans (retailleau-immigration-003), minimum vieillesse, assurance maladie et PUMa, retraités à l'étranger, carte Vitale, hébergement d'urgence, titre « étranger malade ».
- n°122 (reprendre-le-controle-de-nos-frontieres-de-chez-nous-jusqu) : ajoutée : retailleau-immigration-013. Non recensé : drones et scanners, armées, demandeurs d'asile retenus, jour franc, repêchage en mer, Schengen.
- n°123 (combattre-les-filieres-de-passeurs) : ajoutée : retailleau-immigration-014. Non recensé : annonces en ligne, campements, subventions aux associations, employeurs.
- n°125 (limiter-strictement-l-immigration-de-travail-a-nos-besoins) : ajoutée : retailleau-immigration-015. Non recensé : système à points, titre « salarié » en cas de chômage, régularisations, accords bilatéraux.
- n°126 (n-accueillir-que-les-etudiants-dont-la-france-a-besoin) : aucune entrée : même engagement que la page n°138 (diviser par deux l'immigration étudiante). Non recensé : visa étudiant quasi automatique, caution, Crous et aides, titre retiré au redoublement, directive.
- n°127 (mettre-fin-au-devoiement-du-droit-d-asile-et-examiner-les) : ajoutée : retailleau-immigration-016. Non recensé : réexamens payants, hébergement imposé, protections réexaminées, visa asile.
- n°129 (conditionner-visas-aides-et-accords-aux-reconduites) : ajoutée : retailleau-immigration-017. Non recensé : accord franco-algérien de 1968, transferts d'argent.
- n°130 (interdire-les-regularisations-automatiques) : ajoutée : retailleau-immigration-018. Non recensé : aucun.
- n°131 (faire-payer-aux-etrangers-les-couts-de-la-politique-d) : ajoutée : retailleau-immigration-019. Non recensé : aucun.
- n°133 (orienter-chaque-jeune-vers-la-reussite) : ajoutée : retailleau-education-019. Non recensé : indicateurs d'insertion, évaluation des étudiants.
- n°134 (reequilibrer-l-offre-de-formation-de-l-universite-vers-les) : ajoutée : retailleau-education-020. Non recensé : 40 000 ingénieurs en IA, redéploiement depuis les sciences humaines, carte universitaire.
- n°135 (recompenser-l-etudiant-qui-s-investit-et-lui-donner-les) : ajoutée : retailleau-education-021. Non recensé : aides au logement et logements Crous.
- n°136 (garantir-a-chaque-etudiant-ses-cours-ses-examens-et-la) : ajoutée : retailleau-education-022. Non recensé : aucun.
- n°137 (ancrer-la-republique-dans-les-amphitheatres-assurer-le) : ajoutée : retailleau-education-023. Non recensé : aucun.
- n°138 (cesser-d-organiser-et-de-financer-des-filieres-d) : ajoutée : retailleau-immigration-020. Non recensé : contingent de bourses voté au Parlement.
- n°139 (supprimer-les-inspe-former-des-maitres-qui-maitrisent-leur) : ajoutée : retailleau-education-024. Non recensé : aucun.
- n°140 (donner-a-l-universite-les-moyens-de-son-ambition) : ajoutée : retailleau-education-025. Non recensé : propriété des locaux, dons.
- n°141 (rebatir-une-recherche-puissante-et-la-mettre-au-service-de) : ajoutée : retailleau-education-026. Non recensé : chaires industrielles et instituts Carnot, CNESER, Conseil national des universités.
- n°142 (sanctionner-les-marchands-de-diplomes-soutenir-ceux-qui) : ajoutée : retailleau-education-027. Non recensé : aucun.
- n°143 (gouverner-l-universite-un-president-responsable-et-seul) : ajoutée : retailleau-education-028. Non recensé : vote obligatoire, contrat unique, diplômes propres.
- n°146 (les-allocations-familiales-et-l-autorite-parentale-suivent) : ajoutée : retailleau-pouvoir_achat-006. Non recensé : aucun.
- n°147 (prevenir-le-passage-a-l-acte-pedocriminel) : ajoutée : retailleau-securite_justice-009. Non recensé : aucun.
- n°148 (la-fin-de-la-loi-du-silence) : ajoutée : retailleau-securite_justice-010. Non recensé : statut des animateurs, application unique d'alerte.
- n°149 (arracher-les-mineurs-places-a-la-prostitution) : ajoutée : retailleau-securite_justice-011. Non recensé : soins et éloignement, poursuite des clients, blocage des annonces.
- n°150 (une-maison-des-enfants-par-tribunal-judiciaire-entendu-une) : ajoutée : retailleau-securite_justice-012. Non recensé : aucun.

### Précisions lues sur le site et absentes de nos textes publiés (textes non modifiés)

- retailleau-immigration-001 (n°05) : droit du sol « simple » ; nationalité par filiation ou assimilation vérifiée ; inscription dans la charte de l'ordre républicain, par référendum.
- retailleau-agriculture-002 (n°11) : remplacement par un « principe de responsabilité et d'innovation ».
- retailleau-travail_retraites-001 (n°108) : âge d'annulation de la décote ramené de 67 à 65 ans.
- retailleau-travail_retraites-002 (n°45) : tranché par le vérificateur, version du 11/09 (sans cotisation nouvelle) portée dans `historique`.
- retailleau-travail_retraites-005 (n°93) : suspension des indemnités au refus d'une offre correspondant aux qualifications acquises.
- retailleau-economie_fiscalite-001 (n°116) : déficit à 2,8 % en 2031, excédent hors intérêts dès 2030, pic de la dette en 2030.
- retailleau-economie_fiscalite-003 (n°101) : recoupement possible des 150 000 départs non remplacés grâce à l'IA avec les 400 000 ; la page ne le précise pas.
- retailleau-immigration-003 (n°121) : carence de cinq ans pour les prestations non contributives ; dix ans maintenus pour le minimum vieillesse.
- retailleau-logement-005 (n°50) : les bâtiments agricoles et leurs extensions sortiront définitivement du ZAN.
- retailleau-logement-006 (n°77) : réduction d'impôt plafonnée à 400 euros, plus 400 euros par enfant mineur ; terrain, logement ou travaux ; résidence principale.
- retailleau-europe_international_defense-005 (n°57) : clauses de réciprocité et contrôles appliqués en priorité aux produits agricoles.

## Prises de parole, 2026-12-30

### Liste dressée avant lecture des mesures
Période : 12/02 au 30/12/2026. 24 requêtes WebSearch (par mois puis par type ; l'une refusée par le moteur), site avecretailleau.fr (presse, communiqués, direct, agenda) et articles déjà au journal.

- 12/02 : déclaration de candidature (site, communiqué).
- 12/02 : 20h de TF1 (Public Sénat).
- 18/02 : tribune « cordon sanitaire » autour de LFI (site).
- 19/02 : conférence de presse contre le bureaucratisme (site).
- 24/02 : conférence de presse au Salon de l'agriculture (site ; R-SALON).
- 01/03 : tribune sur la dissuasion nucléaire (site).
- 21/04 : propos sur l'Espagne (LCP).
- 23/04 : Nanterre (R-NANTERRE).
- 12/05 : aide à mourir (dépêche AFP).
- 13/05 : entretien Sud Radio.
- 04/06 : Jeunes agriculteurs (R-JA).
- 20/06 : meeting du Parc floral (R-MEETING).
- 27/08 : débat devant le Medef (Public Sénat, LCP).
- 28/08 : Foire de Châlons et primaire (La Gazette, LCP).
- 31/08 : présentation du projet école à Boulogne-Billancourt (Public Sénat).
- 02/09 : RTL, internats disciplinaires (Sud Radio).
- 03/09 : entretien au Figaro (R-FIGARO).
- 15/09 : conférence de presse pouvoir d'achat (Public Sénat).
- 16/09 : interview franceinfo sur le budget (Public Sénat).
- 17/09 : SPACE (R-SPACE).
- 22/09 : LCI, retraites (LCP).
- 12/10 : plan sur les finances publiques (R-PLAN).
- 15/10 : proposition de débat à Édouard Philippe (LCP, La Gazette).
- 03/11 : BFMTV (R-BFM).
- 04/11 : article sur la relance de la primaire (La Gazette ; même passage BFMTV du 03/11).
- 12/11 : journée Radio France sur les services publics (Public Sénat).
- 16/11 : débat à cinq sur LCI (LCP).
- 01/12 : déclarations après le dîner avec Philippe, Lisnard et Attal (Public Sénat).
- 07/12 : grand oral de la presse présidentielle (Public Sénat, LCP).
- 14/12 : entretien au Grand Continent.
- 16/12 : entretien à Acteurs publics.
- Déjà au journal : 17/10 FAQ du site (volet du programme), 16/11 article Public Sénat sur l'Ukraine (propos tenus sur BFMTV).

### Comment a été compté
- Même mesure, pas seulement même sujet. Une formulation moins détaillée du même acte compte ; un chiffre ou un nom différent ne compte pas (signalé).
- « livret » : mots du livret « Réarmer notre agriculture », lu en entier (36 pages), que le compte rendu du site dit présenté à la conférence du 24/02. Livret LR, sans signature de Bruno Retailleau, rédigé avant la candidature ; rattachements à retirer si on ne retient que ses paroles rapportées.

### Rattachements (mesure : mots qui le prouvent)
**24/02, R-SALON** (livret) : agriculture-001 « inscrirons la notion d'intérêts fondamentaux de la Nation » ; -002 « révision constitutionnelle soumise au référendum » ; -004 « réautoriserons l'usage de certains néonicotinoïdes, dont l'acétamipride » ; -005 « le silence de l'administration vaudra acceptation » ; -006 « porter le forfait “petit agriculteur” de 1 250 € à 3 000 € » ; -007 « seuil de dégressivité de 52 à 100 hectares » ; -008 « réorienterons les financements publics (...) vers l'investissement productif » ; -009 « supprimerons toute subvention publique (...) l'agribashing » ; -010 « marchés alimentaires seront plus systématiquement allotis » ; -011 « date butoir au 31 décembre » ; economie_fiscalite-011 « 1 € de coût (...) compensé par 1 € de normes supprimées » (énoncé pour l'agriculture, « à l'instar » de toutes les normes) ; -012 « différé d'imposition automatique lors de la transmission des exploitations » ; institutions_democratie-019 « loi organique l'interdiction ferme de toute surtransposition » ; logement-005 « (ZAN) (...) sera supprimé » ; europe-005 « clauses de réciprocité dans tous les accords commerciaux ».

**13/05, R-SUDRADIO** : sante-004 « Vous appelez à un référendum sur la fin de vie. “Oui” » ; securite_justice-003 « On bouclera un quartier » ; institutions_democratie-001 « dans l'article 11 (...) une politique migratoire et une politique pénale ».

**04/06, R-JA** : economie_fiscalite-012 « l'impôt ne sera prélevé que lors de la cession ou liquidation » ; institutions_democratie-019 « à “inscrire dans une loi organique comme les Italiens” ».

**20/06, R-MEETING** : travail_retraites-003 « plafonnement du total des prestations sociales à hauteur de 70 % » ; institutions_democratie-001 « étendant le champ du référendum par une réforme constitutionnelle de l'article 11 ».

**27/08, R-MEDEF** : travail_retraites-002 « veulent introduire une dose de capitalisation » (attribution collective, nommée) ; economie_fiscalite-007 « sur ordonnance, une centaine de normes, les plus stupides ».

**31/08, R-ECOLE** : education-002 « création de 1 000 établissements publics “libres” » ; -003 « revaloriser significativement les salaires des enseignants » ; -004 « examen d'entrée en sixième (...) les groupes de niveau ».

**02/09, R-RTL** : education-006 « je crée des internats disciplinaires ».

**03/09, R-FIGARO** : institutions_democratie-001 « référendum législatif puisse porter sur l'ensemble du domaine de la loi » ; -002 « permettre au peuple de “censurer la censure” » ; -003 « ramené à environ 2,5 millions » ; -004 « instaurer un “bouclier constitutionnel” » ; -006 « par référendum à la rentrée 2027 » ; -011 « une “Charte de l'ordre républicain” ».

**15/09 (clé Public Sénat)** : pouvoir_achat-001 « baisse massive des charges chiffrée à 30 milliards » ; travail_retraites-003 « allocation sociale unique plafonnée à 70 % du SMIC » ; -006 « À partir de la 36e heure travaillée, le brut serait égal au net » ; logement-005 « suppression du ZAN » ; -006 « 50 % de déduction d'intérêt d'emprunt » ; -010 « transformation des bureaux vacants en logement » ; -011 « relancer le prêt à taux zéro pour les primo-accédants » ; ecologie_energie-003 « abroger la troisième loi de programmation pluriannuelle de l'énergie » ; -007 « fin des subventions publiques (...) l'éolien ou le photovoltaïque ».

**17/09, R-SPACE** : institutions_democratie-019 « interdire par une loi organique toute surtransposition ».

**22/09, R-LCI-RETRAITES** : travail_retraites-001 « L'âge minimal de départ, c'est 63 ans » ; -002 « cotisation de 1 % du salaire brut » ; -011 « taux plein à 63 ans (...) exonération de certaines cotisations ».

**12/11, R-RADIOFRANCE** : economie_fiscalite-003 « ne pas remplacer 400 000 fonctionnaires » ; -024 « 300 000 postes (...) grâce à l'intelligence artificielle » ; education-004 « examen d'entrée en sixième et des groupes de niveau ».

**16/11, R-LCI-DEBAT** : travail_retraites-002 « Lui aussi croit à un “pilier de capitalisation” » ; logement-014 « “Priorité au travail”, également pour Bruno Retailleau » (logement social).

**07/12, R-APP** : institutions_democratie-009 « dissoudrai (...) législatives dès les 6 et 13 juin 2027 ».

**16/12, R-ACTEURS** : economie_fiscalite-003 « supprimer 400 000 postes (...) sans aucun licenciement » ; -024 « 150 000 ne seront pas remplacés (...) 150 000 seront rendus » ; travail_retraites-006 « Au-delà des 1 623 heures, j'annulerai les cotisations sociales » ; institutions_democratie-001 « élargir le champ du référendum prévu à l'article 11 » ; -005 « nul ne peut se prévaloir de ses origines ou de ses croyances ».

### Déjà rattachées, inchangées
R-NANTERRE (23/04), aide à mourir (12/05), R-BFM (03/11 ; la Gazette et LCP du 04/11 rapportent le même passage), Grand Continent (14/12), FAQ, R-PROG.

### Lues, aucune mesure existante reformulée
12/02 déclaration de candidature ; 18/02 tribune LFI ; 19/02 conférence (texte du site seul) ; 01/03 tribune dissuasion ; 21/04 Espagne ; 28/08 Châlons et France 2 ; 16/09 franceinfo ; 15/10 débat proposé à Édouard Philippe et RTL ; 01/12 après le dîner.

### « Comprise dans R-PROG » et prises de parole distinctes
- **12/10, plan sur les finances publiques** : présentation d'un volet du programme (comptes publics), comptée avec R-PROG ; aucun rattachement ajouté. Les pages du site affichent « Mis à jour le 15/10 » ; la mise en ligne le 12/10 n'a pas pu être vérifiée (Wayback : 429). Le rattachement R-PLAN à immigration-003, antérieur, est laissé : il contredit cette règle. Si le 12/10 est jugé distinct, l'article de Public Sénat reformule entre autres economie_fiscalite-001, -002, -003 et travail_retraites-003.
- Distinctes : 19/02 et 24/02 (site de mesures daté de septembre et après) ; 31/08 (pages école du 22 et du 24/09) ; 15/09 (rappel de mesures, pages datées des 11 et 12/09 ou après) ; 22/09 (interview ; pages retraites du 15/10) ; 12/11 (journée de radio, malgré des pages datées du même jour) ; les autres interviews et débats.

### Non lues ou partielles
- 12/02, 20h de TF1 : pas de compte rendu trouvé de ses propos.
- 19/02, livret « Produire plus » : plus de 10 Mo, refusé par l'outil de lecture ; non téléchargé. Ses mesures ne sont donc pas rattachées, contrairement à celles du livret agricole.
- Europe 1 (six pages, dont la « fiche de route »), lepetitjournal (Albi, 28/04) : 403.
- 16/12, Acteurs publics : fin de l'entretien réservée aux abonnés.
- 14/12 : non relu (déjà rattaché).

### Signalements (rien modifié)
Positions ou formulations différentes du texte publié :
- agriculture-001 : publié « intérêts supérieurs » ; livret « intérêts fondamentaux ».
- travail_retraites-001 : 16/11, « âge légal à 65 ans » (LCP) ; publié 63 ans, taux plein à 65.
- education-002 : 12/11, « une centaine d'écoles publiques autonomes » (Public Sénat) ; publié 1 000.
- economie_fiscalite-003 : 27/08, « 250 à 300 000 fonctionnaires » (avant le plan du 12/10, 400 000).
- logement-012 : 15/09, suppression « de la DPE » (journaliste) ; publié : le diagnostic reste obligatoire.
- Règles à supprimer : 19/02 « 50 règles » ; page du site « 100 règles » ; Medef « une centaine ».
- education-006 : 31/08, « établissements de réinsertion scolaire » pour moins de 16 ans, non rattaché.
- europe-002 : la clé du 16/11 et R-BFM désignent le même passage BFMTV ; une seule est rattachée, à fusionner un jour.
Annoncé, absent des données :
- lier l'âge du taux plein à l'espérance de vie (27/08, 22/09) ;
- supprimer le juge d'application des peines (20/06, 12/11) ; cour disciplinaire des magistrats (20/06) ;
- référendum sur les grandes orientations pénales (12/11) ;
- santé : médecins retraités défrayés, étudiants de dernière année mieux payés (12/11) ;
- contrat d'engagement de droit public pour les agents hors fonctions à statut (16/12, 27/08) ;
- contrat d'engagement des parents (31/08) ;
- « mettre au ban » l'Espagne et y rétablir les contrôles aux frontières (21/04) ;
- dissuasion nucléaire non partagée (01/03).

### Contrôle indépendant du 30/12 (remplace les points contraires ci-dessus)
- 24/02 : le livret, document du parti non signé de lui, ne compte pas. Ses propos rapportés ne contiennent qu'une mesure rattachée (suppression de l'OFB, agriculture-003, antérieure) ; les 15 rattachements tirés du livret sont retirés. « Aligner les normes françaises sur les européennes » (Terre-net) ne formule pas la loi organique d'institutions_democratie-019 : non rattaché.
- 27/08 : travail_retraites-002 retiré (synthèse collective du journaliste, sans propos de lui sur la mesure) ; economie_fiscalite-007 conservé.
- 12/10 : compris dans R-PROG ; rattachement R-PLAN à immigration-003 retiré. Lu, sans rattachement propre.
- 03/11 et clé du 16/11 : même passage BFMTV (« début novembre »), réunis sous R-BFM.
- 22/09, signalement : LCP prolonge l'exonération jusqu'à 65 ans, le site (15/10) jusqu'à 63 ; travail_retraites-011 conservé (même dispositif).
