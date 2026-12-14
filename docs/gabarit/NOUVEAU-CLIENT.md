# Nouveau client : procédure de bout en bout

Procédure pour produire le site d'un nouvel artisan (plombier, chauffagiste, électricien…) à partir
du gabarit AquaTherm Marseille. Les durées sont des **estimations** pour une personne qui connaît
déjà le projet ; elles dépendent surtout de la rapidité du client à fournir ses informations.

Les points marqués **🔶 Décision humaine** ne doivent pas être tranchés par un outil automatique.

Documents liés : `GENERIQUE-VS-CLIENT.md` (quoi remplacer), `QUESTIONNAIRE-CLIENT.md` (quoi
demander), `CHECKLIST-QUALITE.md` (quoi vérifier avant livraison).

---

## Vue d'ensemble

| # | Étape | Durée estimée | Décision humaine |
| :-- | :-- | :-- | :-- |
| 0 | Questionnaire client | 30 min d'échange + délai client | Oui |
| 1 | Copier le projet | 15 min | — |
| 2 | Nouveau dépôt GitHub privé | 10 min | Oui |
| 3 | Variables d'environnement locales | 10 min | — |
| 4 | Remplir `client.json` / `preset-metier.json` | 3 à 6 h | Oui |
| 5 | Adapter les métiers (si différents) | 0 à 4 h | Oui |
| 6 | Charte graphique | 1 à 2 h | Oui |
| 7 | Photos réelles | 1 à 2 h | Oui |
| 8 | Plan d'accès OSM | 45 min | — |
| 9 | Clé Web3Forms dédiée | 15 min | Oui |
| 10 | Maquette de démonstration (optionnel) | 30 min | Oui |
| 11 | Cloudflare : déploiement de production | 45 min | Oui |
| 12 | Domaine | 30 min + propagation DNS | Oui |
| 13 | Mentions légales et RGPD | 1 h + validation client | Oui |
| 14 | Contrôle qualité | 2 à 3 h | — |
| 15 | Search Console et livraison | 30 min | Oui |

Total indicatif : **2 à 4 jours de travail effectif**, hors délais d'attente du client.

---

## 0. Questionnaire client — 30 min + délai client

1. Envoyer `QUESTIONNAIRE-CLIENT.md` au client (ou le remplir avec lui au téléphone).
2. Ne pas commencer l'étape 4 tant que les réponses obligatoires ne sont pas reçues : SIRET,
   adresse, téléphones, e-mail de réception, métiers, zones.

🔶 **Décision humaine** : périmètre du site (pages métiers, présence d'une page réalisations,
d'avis, de chiffres), et prix de la prestation.

## 1. Copier le projet — 15 min

Partir d'une copie **propre** du gabarit, sans historique Git ni fichiers générés :

```powershell
git clone C:\Projets\aquatherm-marseille C:\Projets\<nom-client>
```

```powershell
Remove-Item -Recurse -Force C:\Projets\<nom-client>\.git
```

Ne pas copier `.env`, `dist/`, `.astro/` ni `node_modules/` (le clonage les exclut déjà, puisqu'ils
sont ignorés par Git). Puis :

```powershell
npm install
```

Renommer le champ `name` de `package.json`.

## 2. Nouveau dépôt GitHub privé — 10 min

1. Créer un dépôt **privé** au nom du client (jamais un fork public du gabarit).
2. `git init`, premier commit, `git push`.
3. Vérifier que `.env` n'apparaît pas dans `git status` avant le premier commit.

🔶 **Décision humaine** : compte propriétaire du dépôt (le vôtre ou celui du client), et ce qui est
remis au client en fin de contrat.

## 3. Variables d'environnement locales — 10 min

```powershell
Copy-Item .env.example .env
```

Renseigner `PUBLIC_SITE_URL` (URL future) et, pour l'instant, une clé Web3Forms de test. Laisser
`PUBLIC_SITE_MODE=production` ou mettre `demo` selon l'étape 10. Ne jamais commiter `.env`.

## 4. Remplir `client.json` (et adapter `preset-metier.json`) — 3 à 6 h

> Depuis la décision D12, l'ancien `site.json` est réparti en `client.json` (données du client), `preset-metier.json` (services, FAQ, méthode, arguments, listes du devis, `schema.type`) et `interface.json` (navigation, libellés d'interface). Les clés n'ont pas changé : ce qui suit vaut pour la clé, quel que soit le fichier (voir `GENERIQUE-VS-CLIENT.md` § 1).

En suivant `GENERIQUE-VS-CLIENT.md` § 1, clé par clé :

1. `entreprise`, `coordonnees` (dont `geo`, horaires schema.org, liens `tel:` au format `+33…`).
2. `services`, `zones`, `arguments`, `devis.*`.
3. `chiffres`, `certifications`, `avis`, `realisations` : **supprimer tout le contenu fictif**.
   N'ajouter que des données réelles, vérifiables, et pour les avis, l'accord de leurs auteurs.
   Si le client n'a rien à fournir, vider la liste plutôt qu'inventer.
4. `accueil`, `pages.*`, `seo.*` (un `title` et une `description` propres à chaque page).
5. `ui.footer.mentionFictive` et `_avertissement` : retirer toute mention de démonstration.
6. Respecter les règles de `CLAUDE.md` : français, vouvoiement, espaces insécables avant `: ? ! ;`.
7. Corriger le nom écrit en dur dans `Header.astro` et `Footer.astro` (« AquaTherm »).
8. Rechercher les restes : `AquaTherm`, `Ferrandi`, `Baille`, `13006`, `.example`, `04 65 71`,
   `06 39 98`, `2009`, `000 000 000`.

🔶 **Décision humaine** : chaque promesse affichée (délai d'urgence, délai de devis, garanties) doit
être confirmée par le client.

## 5. Adapter les métiers — 0 à 4 h

- **Plombier-chauffagiste** : rien à changer dans le code.
- **Autre métier** (électricien, menuisier…) : plus de code à modifier pour les URL ni pour l'accueil.
  - Pages de services : `src/pages/[service].astro` génère les deux pages ; l'URL vient de
    `services.<cle>.slug` dans `preset-metier.json` (ex. `"slug": "electricite"`). L'ancre et la clé de photo
    de la carte d'accueil viennent de `services.<cle>.ancre` (= clé dans `accueil.services.photos`).
    Mettre à jour `navigation[].href` avec les mêmes slugs. Les clés techniques (`plomberie`,
    `chauffageClimatisation`) restent celles de `services`, `pages` et `seo` : elles ne sont pas visibles du
    visiteur ; les renommer demande de les changer partout (`[service].astro` liste les deux clés).
  - Plan d'accès : `sections/Carte.astro` est masqué (démo comprise) si le fichier
    `pages.contact.carte.image` n'existe pas dans `public/`. Supprimer l'image d'AquaTherm
    (`public/images/carte/plan-acces.webp`) tant que le plan du client n'est pas généré (§ 8).
  - Icônes : `bolt`, `plug` et `car` existent dans `Icone.astro` ; en ajouter d'autres au besoin.
  - **Reste manuel** (non automatisable proprement) : redessiner le pictogramme de `src/pages/favicon.svg.ts` (goutte AquaTherm ; couleurs
    issues du thème) ; renommer `name` dans `package.json` et `wrangler.jsonc` (nom du projet
    Cloudflare : à garder identique à celui créé au § 11) ; type schema.org (`schema`, `Plumber`) et
    `pages.realisations.categories`.
  - Puis `npm run check` et `npm run build`.

🔶 **Décision humaine** : nombre et intitulé des pages métiers (impact SEO et navigation).

## 6. Charte graphique — 1 à 2 h

La palette est pilotée par les données : `theme.id` dans `client.json` choisit un preset de
`src/content/themes.json`, injecté en variables CSS par `Layout.astro` (`src/lib/theme.ts`). Le favicon
(`src/pages/favicon.svg.ts`) en reprend les couleurs : plus rien à refaire à la main.

1. **Choisir le preset** selon le métier et la région (champ `usage` de chaque preset) : `cote-marine`
   (littoral, défaut), `alpes-electrique` (montagne, électricité), `terre-provence` (sud, terre cuite),
   `ardoise-nord` (nord, gris ardoise), `foret-rurale` (campagne, vert profond). Renseigner
   `"theme": { "id": "…" }` dans `client.json`.
2. **Le client a un logo ou une couleur : elle prime.** Partir du preset le plus proche, puis surcharger
   les jetons voulus : `"theme": { "id": "…", "surcharges": { "lien": "#…", "nuit": "#…" } }`
   (mêmes noms de jetons, couleur `#rrggbb`). Redessiner le favicon seulement si le pictogramme change.
3. **Ajouter une palette** : copier un preset dans `themes.json` (`id` en minuscules et tirets, `nom`,
   `usage`, les 16 jetons), puis `npm run build` et `npm run controle`. Les noms de jetons ne changent
   jamais. La palette par défaut de `global.css` doit rester identique à `cote-marine` (vérifié par le contrôle).
4. **Règles de contraste** (calculées par `npm run controle` sur le thème actif ; échec sinon) : ratio ≥ 4,5:1 pour
   `texte`, `texte-doux`, `nuit` (titres), `lien`, `erreur` sur `fond` et `surface`, `sur-nuit` sur `nuit`,
   `appel-texte` sur `appel` et `appel-survol` ; ratio ≥ 3:1 pour les éléments graphiques : `focus` sur `fond` et
   `surface`, `focus-sur-nuit` sur `nuit`, `bordure-champ` sur `fond` et `surface`. Règle de charte : `appel`
   uniquement en fond de bouton avec `appel-texte` foncé, jamais en texte ni en icône sur fond clair.
5. Changement de police : nouveau paquet `@fontsource-variable/*` → installation à décider.

🔶 **Décision humaine** : couleurs et police (logo du client, goûts du client).

## 7. Photos réelles — 1 à 2 h

1. Récupérer les photos du client (chantiers, équipe, véhicules), avec **droits d'utilisation**
   confirmés et accord des personnes reconnaissables.
2. Les recadrer, les compresser, les nommer selon les clés `photo` de `client.json` : `public/images/photos/*.jpg` et
   `public/images/realisations/*.jpg`.
3. Réécrire chaque `alt` pour décrire la vraie photo.
4. Créer `public/images/og-image.jpg` (1200 × 630) et `partage.imageAlt`.
5. Compléter la ligne « Photographies : [À compléter…] » des mentions légales.

🔶 **Décision humaine** : choix des photos ; refus des photos de banque d'images présentées comme
des chantiers du client.

## 8. Plan d'accès OSM — 45 min

Suivre **exactement** la procédure « Plan d'accès » de `CLAUDE.md` : coordonnées, calcul des
tuiles, téléchargement unique de 12 tuiles dans le respect de la politique d'usage OSM, assemblage
en `public/images/carte/plan-acces.webp`, textes `description` / `acces`, **attribution conservée**,
puis contrôle du repère sur `/contact`. Ne pas versionner les tuiles brutes.

## 9. Clé Web3Forms dédiée — 15 min

1. Créer une clé Web3Forms **propre au client**, avec l'adresse e-mail qui doit recevoir les
   demandes (celle du client, pas la vôtre, sauf accord explicite).
2. La mettre dans `.env` en local et dans les variables Cloudflare (étape 11).
3. Ne jamais réutiliser la clé d'AquaTherm ni d'un autre client.

🔶 **Décision humaine** : adresse de réception, et qui détient le compte Web3Forms. Vérifier les
conditions du prestataire (localisation des serveurs) pour la politique de confidentialité.

## 10. Maquette de démonstration (optionnel) — 30 min

Pour montrer le site à un **prospect** avant signature :

- Déployer un projet Cloudflare **distinct** avec `PUBLIC_SITE_MODE=demo` : balise
  `noindex, nofollow` sur toutes les pages, `robots.txt` en `Disallow: /`.
- Conserver la mention de démonstration et les emplacements gris tant que les données ne sont pas
  validées.
- **Ne jamais mettre `PUBLIC_SITE_MODE=demo` sur le site réel en production** : il disparaîtrait des
  moteurs de recherche.

🔶 **Décision humaine** : faut-il une maquette, et sous quelle URL (sous-domaine de test non
communiqué publiquement).

## 11. Cloudflare : déploiement de production — 45 min

Le site est servi par Cloudflare Workers (ressources statiques), comme AquaTherm :

1. Créer un projet relié au dépôt GitHub privé du client.
2. Commande de build : `npm run build` ; dossier publié : `dist/`.
3. Variables de build :
   - `NODE_VERSION` = `22` (vérifier que la version obtenue satisfait `engines.node` de
     `package.json`, actuellement `>=22.23.4`) ;
   - `PUBLIC_WEB3FORMS_ACCESS_KEY` = clé dédiée au client ;
   - `PUBLIC_SITE_URL` = URL définitive, sans `/` final ;
   - `PUBLIC_SITE_MODE` = `production`, ou variable absente.
4. Lancer le déploiement et lire le journal de build (le build échoue si la clé manque ou si le mode
   a une valeur inconnue).
5. Toute modification d'une variable impose un **nouveau build**.

Il n'y a pas encore de `wrangler.jsonc` versionné (voir `PROPOSITIONS.md`) : la configuration se
fait dans l'interface Cloudflare.

🔶 **Décision humaine** : compte Cloudflare propriétaire (le vôtre ou celui du client).

## 12. Domaine — 30 min + propagation DNS

1. Domaine existant du client : obtenir l'accès au registrar ou faire modifier les DNS par le client.
   Nouveau domaine : à acheter **par le client ou avec son accord explicite**.
2. Rattacher le domaine au projet Cloudflare, vérifier le HTTPS.
3. Mettre `PUBLIC_SITE_URL` à jour si l'URL change, puis reconstruire.
4. Si le client avait un ancien site : lister ses URL et prévoir des redirections.

🔶 **Décision humaine** : nom de domaine, `www` ou non, propriétaire du domaine.

## 13. Mentions légales et RGPD — 1 h + validation

1. Compléter tous les `[À compléter …]` de `pages.mentionsLegales` et `pages.confidentialite` :
   RCS, TVA, hébergeur (raison sociale, adresse, téléphone), assureur, médiateur de la consommation,
   date de mise à jour, crédits photos, mesures de sécurité, localisation des serveurs du
   prestataire de formulaires.
2. Retirer l'encart « Modèle à adapter » (affiché par `TexteLegal.astro`).
3. Faire **relire et valider par le client** ; un avis juridique professionnel est recommandé. Ces
   modèles ne constituent pas un conseil juridique.

🔶 **Décision humaine** : validation finale des textes juridiques par le client.

## 14. Contrôle qualité — 2 à 3 h

Dérouler entièrement `CHECKLIST-QUALITE.md` sur le site **en ligne** (pas seulement en local).
Les scores Lighthouse obtenus sur AquaTherm ne valent pas pour un nouveau site : les remesurer
(les vraies photos pèsent sur la performance).

## 15. Search Console et livraison — 30 min

1. Ajouter la propriété dans Google Search Console (validation DNS de préférence), soumettre
   `https://<domaine>/sitemap-index.xml`.
2. Remettre au client : accès, adresse de réception des formulaires, procédure de modification.
3. Mettre à jour `README.md` et `CLAUDE.md` du projet client (retirer les mentions AquaTherm).

🔶 **Décision humaine** : compte Google utilisé (idéalement celui du client), et contenu de la
remise (accès, maintenance).
