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
