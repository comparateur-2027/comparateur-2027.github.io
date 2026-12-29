---
description: Mise à jour hebdomadaire du comparateur des programmes présidentiels 2027
---

# Mise à jour hebdomadaire des programmes

Tu mets à jour le comparateur neutre des programmes présidentiels 2027. Toutes les règles de collecte de `data/schema.md` s'appliquent sans exception (qui parle, période, alliances, sources, mesure/orientation, thèmes, formulation, mots interdits, chiffrage, équité, règle de sélection de la section 5). Lis ce fichier en entier avant de commencer.

Date du jour : utilise `date +%F` (notée AUJ ci-dessous). Date de la dernière mise à jour : champ `maj` de `data/programmes.json` (notée MAJ).

**Période de réserve électorale (gel)** : si AUJ est le samedi 10 ou le dimanche 11 avril 2027, ou le samedi 24 ou le dimanche 25 avril 2027, ARRÊTE-TOI sans rien modifier et explique que la publication est gelée jusqu'au dimanche 20 h (veille et jour du scrutin). Si AUJ tombe dans les jours qui précèdent (du lundi au vendredi d'une semaine de scrutin), fais la mise à jour normalement mais rappelle dans le compte rendu qu'il faut publier (Push) avant le vendredi soir minuit, ou attendre le dimanche après 20 h.

## 0. Choix des modèles (économie de tokens)
Indique le modèle de chaque sous-agent avec le paramètre `model` de l'outil Agent. N'utilise jamais opus ni fable pour un sous-agent, sauf pour la revue contradictoire de l'analyse juridique (étape 3 bis), comme le prévoit `data/faisabilite_schema.md`.
- Recherche par candidat (étape 1) : `sonnet`. Il faut du jugement pour trier les sources, appliquer les règles et rédiger. Le même modèle pour tous les candidats, par équité.
- Recherche générale de nouveaux candidats ou de retraits : `haiku` (repérage seulement, aucune entrée rédigée).
- Vérificateur (étape 3) : `sonnet` (relecture fidèle des sources).
- Analyse juridique (étape 3 bis) : qualification et confirmation des sources en `sonnet` ; revue contradictoire en `opus`, limitée aux mesures nouvelles ou modifiées de la semaine.
- Tâches mécaniques (fusion, codes HTTP des liens, archives Wayback, mots interdits, dates, comptages, journal) : fais-les toi-même avec Bash et les scripts du dépôt, sans sous-agent ; si un sous-agent est vraiment nécessaire, `haiku`.
- Coordination : ne relis pas toi-même les pages sources ; demande à chaque sous-agent un compte rendu final bref (chiffres et points à signaler), les données détaillées allant dans les fichiers. Ne relance pas un sous-agent qui n'a rien trouvé de nouveau.
La qualité et les règles de collecte passent avant l'économie : si un modèle moins cher ne permet pas de les respecter, garde `sonnet` et signale-le dans le compte rendu.

## 1. Recherche des nouvelles annonces (un sous-agent par candidat, en parallèle)
Lance un sous-agent par candidat listé dans `data/programmes.json` (ne modifie pas cette liste). Chacun :
- lit `data/schema.md`, `data/candidats/<id>.json` et `data/candidats/<id>_sources.md` ;
- cherche les annonces faites entre MAJ et AUJ, avec le même protocole qu'à la collecte initiale (requêtes générales + au moins 2 requêtes par thème, mêmes types de sources) ;
- vérifie si le programme complet a été publié (met à jour `programme_publie`, `url_programme`, `date_programme`) ;
- **ne se limite pas à 6 par thème** : toute proposition nouvelle qui respecte les règles est ajoutée, le script décide ensuite de ce qui est retenu ou mis en réserve ;
- ajoute les nouvelles entrées à `data/candidats/<id>.json` (identifiants à la suite des existants, `verifie: false`), avec archive Wayback Machine (capture existante ou demandée ; sinon `archive_url: null` + `archive_note`) ;
- en cas de changement de position sur une entrée existante : met la nouvelle position dans l'entrée, déplace l'ancienne version datée (date, texte, source_url, archive_url) dans `historique`, et repasse `verifie` à false ;
- ajoute à `data/candidats/<id>_sources.md` une section « Mise à jour AUJ » (requêtes, sites consultés, sources retenues et écartées avec la raison) ;
- met à jour `data/selection/<id>.json` (format : `data/schema.md`, section 5) : ajoute les interventions de la semaine, inscrit chaque entrée nouvelle dans son thème (`base`, `interventions`, `position`), et ajoute l'intervention aux propositions existantes **que le candidat y a reformulées** (même mesure, pas seulement même sujet ; preuve dans le fichier sources). N'écrit jamais `selection` ni `motif_selection` ;
- signale (sans rien modifier) tout indice de retrait de candidature ;
- renvoie la liste des ajouts et modifications.

Lance aussi une recherche générale : candidats déclarés non suivis, en précisant s'ils ont **publié un programme** (règle d'entrée, `data/schema.md`, section 5), et retraits. Ne modifie PAS la liste des candidats : signale-le seulement.

## 2. Fusion
Exécute `python3 scripts/fusion.py --maj AUJ` (il applique aussi la sélection) et corrige toute ALERTE :
- « à classer » : inscrire la proposition dans `data/selection/<id>.json` ;
- « à rédiger, entre dans la sélection » : rédiger l'entrée d'après sa source, puis remplacer `id: null` par son identifiant ;
- « mode à revoir » : le statut du programme a changé (voir 2 bis).
Ne modifie jamais l'ordre pour faire entrer ou sortir une proposition : seuls les interventions, le niveau (mesure ou orientation, en sélection provisoire), les dates et les priorités désignées par la campagne le changent. Ne change jamais un niveau pour modifier l'affichage.

## 2 bis. Programme publié ou complété cette semaine
Si un candidat publie son programme, ou une nouvelle partie : ne refais pas sa sélection pendant la mise à jour hebdomadaire. Ajoute ses nouvelles annonces comme d'habitude et place en tête du compte rendu : « Sélection à refaire pour X ». Ce travail (relevé des priorités, comptage, rédaction, vérification, analyse juridique) demande l'accord de l'éditeur.

## 3. Vérification des ajouts
Lance un sous-agent vérificateur qui n'a pas participé à la recherche de cette semaine. Il contrôle aussi, dans `data/selection/`, que les interventions ajoutées cette semaine reformulent bien la même mesure, et qu'une même mesure est classée dans le même thème pour tous les candidats. Sur les entrées ajoutées ou modifiées cette semaine, ET sur toutes les entrées existantes encore à `verifie: false` (corrections et découpages non relus, entrées hors programme contrôlées seulement automatiquement) :
- relire chaque entrée contre sa source (texte, chiffrage, niveau, thème ; pour `presse_citation`, présence d'une citation directe) et passer `verifie` à true, ou signaler l'écart. Priorité aux entrées `programme_officiel`, comme l'exige la règle ; relire aussi les autres autant que possible ;
- retenter l'archivage des entrées où `archive_url` est null ;
- toutes : tester le lien et l'archive (`curl -sIL`), chercher les mots interdits, contrôler le gabarit « [Verbe à l'infinitif] [objet] [modalité chiffrée éventuelle] » ;
- comparer l'effort de recherche de la semaine entre candidats et signaler tout déséquilibre.
Ajoute son rapport en tête de `data/verification.md` (section datée AUJ), corrige ce qui est signalé, puis relance `python3 scripts/fusion.py --maj AUJ`.

## 3 bis. Analyse juridique des mesures nouvelles ou modifiées
Applique `data/faisabilite_schema.md` en entier (critères, valeurs autorisées, sources admises, formulation, processus), avec la même grille pour tous les candidats.
- Périmètre : les entrées de niveau `mesure` ajoutées cette semaine, retenues ou en réserve, celles dont le texte a changé, et **celles qui passent de la réserve à l'affichage sans avoir d'analyse** (lignes « À ANALYSER » de `scripts/fusion.py`). À la fin de l'étape, relance `python3 scripts/fusion.py --maj AUJ` : il ne doit plus rester aucune ligne « À ANALYSER ». Une mesure retirée est retirée aussi de `data/faisabilite/<id>.json`. Si un candidat publie son programme définitif, analyse toutes ses nouvelles mesures et signale dans le compte rendu que ses chiffres changent.
- Qualification (un sous-agent `sonnet` pour tous les candidats, par équité) : ajoute les entrées dans `data/faisabilite/<id>.json`, sans modifier les entrées existantes des autres mesures.
- Confirmation : pour chaque critère cité, lire le texte (Légifrance via le connecteur OpenLegi, décisions sur conseil-constitutionnel.fr, droit de l'Union sur publications.europa.eu) ; `source_consultee: true` seulement après lecture. Un seul sous-agent à la fois sur OpenLegi, avec des pauses.
- Champ `annonce` : pour chaque mesure qui a une condition lourde vérifiée, relire la source de la proposition et indiquer si le candidat présente lui-même la réforme (oui, non, partiel) avec une justification.
- Revue contradictoire (`opus`) : relit les nouvelles entrées et les compare aux mesures comparables des autres candidats ; corrige ou justifie toute différence de traitement dans `revue_contradictoire.note`.
- Contrôles par script : identifiants présents dans `data/programmes.json`, valeurs autorisées, mots interdits, liens et archives Wayback.

## 3 ter. Temps de parole (Arcom)
Exécute `python3 scripts/arcom.py` (toi-même, sans sous-agent). Il ajoute à `data/arcom.json` les nouveaux relevés mensuels, s'il y en a. Pour chaque ALERTE :
- « fichier non repris » : le format a changé. Ne corrige rien à la main, garde les données existantes et signale-le dans le compte rendu ;
- « l'Arcom a modifié son fichier » : note l'ancien et le nouveau total dans le journal ;
- « pas de ligne dans le relevé » : vérifie que le nom du candidat n'est pas écrit autrement dans le fichier, sinon ne change rien ;
- « relevés de la présidentielle parus » : place-le en tête du compte rendu. La partie « présidentielle » de `arcom.html` demande l'accord de l'éditeur ; n'additionne jamais ces chiffres aux relevés mensuels.
N'ajoute aucun commentaire sur les écarts entre candidats, ni sur le site ni dans le journal.

## 3 quater. Contrôle du contenu des archives
Exécute `python3 scripts/archives.py` (toi-même, sans sous-agent), après les étapes 3 et 3 bis et avant le commit. Il ouvre chaque archive ajoutée cette semaine, car une capture peut exister et être vide ou bloquée. Il ne modifie rien.
- « ALERTE » : cherche une autre capture lisible du même texte (pour EUR-Lex, l'adresse se terminant par `/oj/fra` ; pour un code, `codes/texte_lc/…`), puis relance le script. Sans capture lisible, mets `archive_url: null` (et `archive_note` pour une proposition). Ne garde jamais un lien en ALERTE.
- « À VÉRIFIER » : ouvre la capture. Garde-la si le texte est complet ; préfère une version française quand elle existe.
- « NON TESTÉ » : archive.org ne répond pas. Relance une fois plus tard, sinon garde le lien et signale-le dans le compte rendu.
Ne change jamais un constat ni une catégorie à cette étape. Indique le bilan du script dans le compte rendu.

## 4. Journal
Si une proposition **déjà publiée** a été corrigée sur le fond (texte, chiffrage, attribution, thème) ou retirée — à la suite d'un signalement ou de la vérification —, ajoute une ligne à `data/corrections.md` (date, identifiant, correction, raison). Les simples ajouts de nouvelles propositions n'y figurent pas.

Écris `data/changelog/AUJ.md` :
- une section par candidat (ordre alphabétique du nom de famille) : entrées ajoutées, positions modifiées, statut du programme, ou « Aucun changement » ;
- une ligne par candidat sur la sélection : propositions entrées et sorties, avec la raison (nouvelle intervention, nouvelle priorité désignée) ;
- une ligne par candidat sur l'analyse juridique : mesures analysées, retirées, ou changement de catégorie ;
- une section « Signalements » : retraits, nouveaux candidats crédibles, points du vérificateur non résolus.

## 5. Commit
`git add data/programmes.json data/arcom.json data/candidats data/selection data/verification.md data/changelog data/corrections.md data/faisabilite/*.json && git commit -m "MAJ AUJ"` (avec la date réelle ; n'indexe que ces chemins, pas d'autres fichiers du dossier ; les fichiers de travail `data/faisabilite/_*` et `*_sources.md` restent locaux). Ne pousse rien vers un dépôt distant sauf si l'utilisateur l'a explicitement autorisé pour cette exécution.

## 6. Compte rendu
Termine par un résumé court : nombre d'ajouts et de modifications par candidat, propositions entrées et sorties de la sélection, signalements, points en attente, modèles utilisés par sous-tâche.
