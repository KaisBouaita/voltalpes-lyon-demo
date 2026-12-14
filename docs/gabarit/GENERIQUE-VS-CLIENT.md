# Générique ou propre au client : inventaire du gabarit

Ce document classe chaque fichier (ou groupe de fichiers) du projet AquaTherm Marseille selon ce
qu'il faut en faire lorsqu'on le réutilise pour un nouveau client artisan.

| Statut | Signification |
| :-- | :-- |
| **Générique** | Ne pas toucher. Le code fonctionne tel quel pour tout client ; le modifier, c'est modifier le gabarit. |
| **Client** | Propre au client : à remplacer intégralement, rien ne doit subsister de la démonstration. |
| **À vérifier** | Générique en principe, mais contient un choix ou une hypothèse à confirmer selon le client (métiers, structure des pages, textes juridiques…). |

> **Règle absolue.** Tout ce qui vient de la démonstration (nom, adresse, téléphones, e-mails, avis,
> chiffres, certifications, dates, réalisations, fondateur, SIRET) est **fictif**. Aucune de ces
> données ne doit être réutilisée, même « provisoirement », sur un site montré comme réel.

---

## 1. Contenu : `src/content/client.json`, `preset-metier.json`, `interface.json`

Le contenu (ancien `site.json`, décision D12) est réparti en trois fichiers fusionnés en profondeur par
`src/lib/site.ts`, **sans changer aucune clé** : les chemins du tableau ci-dessous (et du registre) restent valables.

| Fichier | Contenu | Pour un nouveau client |
| :-- | :-- | :-- |
| `interface.json` | `navigation`, `ui` (sauf `ui.footer.zonesMarseille` et `ui.footer.mentionFictive`), `partage.twitterCard`, `pages.contact.carte.attribution` / `attributionHref`, `avertissementTitre` / `avertissementModele` des pages légales | Générique : ne pas toucher (navigation à vérifier si les pages changent) |
| `preset-metier.json` | `schema`, `services`, `arguments`, `devis.typesProjet` / `typesLogement` / `delais`, `pages.plomberie` et `pages.chauffageClimatisation` : `methode`, `arguments`, `faq` | Réutilisable pour le même métier ; à réécrire pour un autre métier |
| `client.json` | Tout le reste (entreprise, coordonnées, urgence, zone, zones, chiffres, avis, réalisations, `accueil`, `seo`, `partage`, textes de pages, pages légales, `_avertissement`…) | Propre au client : à remplacer |

**Sections au partage ambigu, laissées dans `client.json`** (par précaution, à rediscuter) : `accueil` (mentionne le nom et les métiers), `devis.intro` et `devis.delaiUrgence` (promesses de délai), `pages.devis`, `pages.contact` (hors attribution de la carte), `devisMerci` / `contactMerci` (délais de rappel), `pages.realisations` (catégories de galerie), `pages.*.hero` / `prestations` / `avis` / `ctaFinal`, `sections` et `miseAJour` des pages légales, `ui.footer.zonesMarseille` et `mentionFictive`.

Un conflit de clé feuille entre deux fichiers fait échouer le build. Détail par clé :

| Clé | Statut | Ce qu'il faut faire |
| :-- | :-- | :-- |
| `_avertissement` | **Client** | Commentaire de démonstration : supprimer ou réécrire (ex. « Contenu validé par le client le … »). |
| `navigation` | À vérifier | Libellés et URL du menu. À adapter si les pages métiers changent (ex. « Électricité » au lieu de « Plomberie »). |
| `ui.*` (lien d'évitement, menu, boutons, « Photo à venir »…) | Générique | Libellés d'interface, valables pour tout artisan. |
| `ui.bandeauUrgence`, `ui.bandeauUrgenceCourt` | À vérifier | Seulement si le client assure réellement un service d'urgence ; sinon reformuler (le bandeau est affiché par le code). |
| `ui.footer.zonesMarseille` | **Client** | Ville et périmètre du client. |
| `ui.footer.mentionFictive` | **Client** | « Site de démonstration… » : **ne doit jamais apparaître sur un site réel**. Le composant `Footer.astro` l'affiche toujours (voir `PROPOSITIONS.md`) : à vider ou à remplacer par une mention neutre. |
| `ui.footer.liensLegaux` | Générique | Liens vers `/mentions-legales` et `/confidentialite`. |
| `entreprise.*` (nom, slogan, accroche, descriptions, année de création, fondateur, citation, effectif, valeurs) | **Client** | Tout est fictif. Citation du fondateur : uniquement une phrase réellement validée par lui. |
| `entreprise.certifications` | **Client** | Certifications fictives (RGE, Qualigaz…). Ne lister que des qualifications **réelles, en cours de validité et vérifiables** (numéro, organisme). Sinon, vider la liste. |
| `entreprise.assurances` | **Client** | Garanties réellement souscrites (décennale, RC pro) : à vérifier sur attestation. |
| `entreprise.siret`, `entreprise.formeJuridique` | **Client** | SIRET réel (vérifiable sur l'annuaire des entreprises), forme juridique et capital réels. |
| `coordonnees.adresse` | **Client** | Adresse réelle du siège ou de l'atelier. |
| `coordonnees.geo` | **Client** | Latitude / longitude de l'adresse (sert au repère de la carte et au JSON-LD). |
| `coordonnees.telephone`, `telephoneLien`, `urgence`, `urgenceLien` | **Client** | Numéros réels, au format affiché **et** au format international (`+33…`). Les numéros actuels sont dans les plages ARCEP réservées à la fiction. |
| `coordonnees.email`, `emailDevis` | **Client** | Adresses réelles (les actuelles sont en `.example`). |
| `coordonnees.horaires` | **Client** | Horaires réels, y compris les champs schema.org (`joursSchema`, `ouverture`, `fermeture`). |
| `coordonnees.urgenceTexte` | **Client** | Délai d'intervention réellement tenu, sinon supprimer la promesse. |
| `coordonnees.reseaux` | **Client** | URL réelles des pages du client, ou liste vide. |
| `services.*` (titres, intros, `items` avec `slug`, `titre`, `description`, `icone`, `points`) | **Client** | Prestations réelles du client. La structure à deux familles (`plomberie`, `chauffageClimatisation`) est câblée dans le code : voir § 3. |
| `zones.intro`, `zones.marseille`, `zones.communes`, `zones.delais` | **Client** | Zones et délais réellement couverts. Les communes alimentent aussi `areaServed` du JSON-LD. |
| `arguments` | À vérifier | Arguments de vente : souvent réutilisables dans l'esprit, mais chaque promesse (« devis sous 72 h », « garantie… ») doit être vraie pour le client. |
| `chiffres` | **Client** | Chiffres fictifs (années, chantiers, note…). Uniquement des chiffres réels et justifiables ; sinon supprimer la section ou la liste. |
| `realisations` | **Client** | Chantiers fictifs. Remplacer par de vrais chantiers (avec accord du client final pour les photos), champ `alt` compris. |
| `avis` | **Client** | **Avis inventés : à supprimer intégralement.** Ne publier que des avis réels, avec l'accord de leur auteur, sans modification de sens, datés. Ne jamais afficher de note moyenne inventée. |
| `devis.intro`, `devis.typesProjet`, `devis.delais`, `devis.typesLogement` | À vérifier | Listes du formulaire : à adapter au métier (ex. types de projet d'un électricien). |
| `accueil.*` | À vérifier | Titres de sections de l'accueil ; plusieurs contiennent le nom « AquaTherm » ou des métiers précis. Les `photo.alt` sont **client**. |
| `pages.entreprise`, `pages.plomberie`, `pages.chauffageClimatisation`, `pages.realisations` | **Client** | Textes de page, FAQ, étapes, histoire, `photo.alt`. |
| `pages.realisations.categories` | À vérifier | Filtres de la galerie (`plomberie`, `chauffage`, `climatisation`) : à aligner sur les métiers du client et sur `realisations[].categorie`. |
| `pages.devis`, `pages.contact` (hors carte) | À vérifier | Libellés de formulaire génériques ; aides et textes d'accès à adapter. Les `nomEnvoi` (noms des champs reçus par e-mail) sont génériques. |
| `pages.contact.carte` (`image`, `tuiles`, `description`, `acces`) | **Client** | Propres à l'adresse : à refaire (procédure « Plan d'accès » de `CLAUDE.md`). `attribution` et `attributionHref` : **génériques et obligatoires**, ne jamais les retirer. |
| `pages.devisMerci`, `pages.contactMerci` | À vérifier | Délais de rappel annoncés (« sous 24 h ouvrées ») à confirmer avec le client. |
| `pages.mentionsLegales`, `pages.confidentialite` | À vérifier | Modèles génériques avec jetons `{nom}`, `{siret}`… et nombreux champs `[À compléter …]` (hébergeur, assureur, médiateur, RCS, TVA, date, photos, mesures de sécurité, localisation des serveurs du prestataire de formulaires). Tous à compléter et **à faire valider** par le client (et idéalement un professionnel du droit). L'encart « Modèle à adapter » est affiché par `TexteLegal.astro` : voir `PROPOSITIONS.md`. |
| `partage.image`, `partage.imageAlt` | **Client** | Image Open Graph du client et son texte alternatif. |
| `src/content/registre.json` | **Client** | Registre des affirmations (statut, source, date). Entrées AquaTherm = `fictif-demo` : **à remplacer entièrement** par celles du client (statut `verifie` exigé en production par `npm run controle`). Le script `scripts/controle-site.mjs` qui le lit est générique. |
| `seo.*` | **Client** | `title` et `description` de chaque page : contiennent le nom, la ville et les métiers. |

## 2. Charte graphique et fichiers publics

| Fichier | Statut | Ce qu'il faut faire |
| :-- | :-- | :-- |
| `src/content/client.json` — clé `theme` (`id`, `surcharges?`) | **Client** | Choix de la palette parmi les presets de `themes.json` ; `surcharges` pour une couleur imposée (logo). Une couleur du client prime sur le preset. |
| `src/content/themes.json` | Générique | Presets de palette (`cote-marine`, `alpes-electrique`, `terre-provence`, `ardoise-nord`, `foret-rurale`). Ajouter un preset sans changer les noms de jetons ; contrastes contrôlés par `npm run controle` (≥ 4,5:1 texte, ≥ 3:1 éléments graphiques). |
| `src/lib/theme.ts`, `src/pages/favicon.svg.ts`, injection dans `Layout.astro` | Générique | Ne pas toucher : injectent les jetons en variables CSS et colorent le favicon. |
| `src/styles/global.css` — bloc `@theme` (couleurs, polices, graisse, largeur des titres, rayons) | Générique (noms) / valeurs de repli = `cote-marine` | Les couleurs viennent du thème actif. Ne changer les valeurs de couleur que pour modifier `cote-marine` **et** son preset (le contrôle vérifie l'égalité). Polices, graisse, rayons : à adapter ici. |
| `src/styles/global.css` — utilitaire `fond-nuit`, `@layer base` | Générique | Ne pas toucher. |
| `@import` des polices dans `global.css` + paquets `@fontsource-variable/*` | À vérifier | Si la charte du client change de police : nouveau paquet (installation = décision humaine) et nouvelles valeurs de `--font-titre` / `--font-texte`. |
| `src/pages/favicon.svg.ts` | **Client** (pictogramme) | Couleurs issues du thème actif ; pictogramme « goutte » à redessiner si le client a un logo. |
| `public/images/photos/*.jpg` (`accueil-hero`, `accueil-plomberie`, `accueil-chauffage`, `entreprise-hero`, `entreprise-fondateur`, `plomberie-hero`, `chauffage-hero`) | **Client** | Aucun fichier n'est versionné aujourd'hui (emplacements gris « Photo à venir »). Déposer les **vraies photos du client**, droits vérifiés, et réécrire chaque `alt` correspondant dans `site.json`. |
| `public/images/realisations/*.jpg` | **Client** | Idem : photos réelles des chantiers listés dans `realisations`. |
| `public/images/og-image.jpg` (1200 × 630) | **Client** | Absent pour l'instant (la balise `og:image` n'est émise que si le fichier existe). À créer aux couleurs du client. |
| `public/images/carte/plan-acces.webp` | **Client** | Tuiles OSM de l'adresse fictive (boulevard Baille). **À régénérer** pour chaque client (procédure dans `CLAUDE.md`), avec l'attribution OpenStreetMap. |

## 3. Code

| Fichier ou groupe | Statut | Remarques |
| :-- | :-- | :-- |
| `src/layouts/Layout.astro` | Générique | Meta, canonical, Open Graph, mode démo. |
| `src/components/Bouton.astro`, `Icone.astro`, `EmplacementImage.astro` | Générique | `Icone.astro` contient un jeu d'icônes orienté plomberie / chauffage (`droplet`, `flame`, `radiator`…) : un autre métier pourra demander de nouvelles icônes (modification de code). |
| `src/components/ChampFormulaire.astro`, `ChampConsentement.astro`, `ChampsWeb3Forms.astro`, `src/lib/formulaire.ts` | Générique | Ne pas toucher. La clé Web3Forms est lue dans l'environnement, jamais en dur. |
| `src/components/sections/*` (Hero, Arguments, Avis, Zones, CtaDevis, Prestations, Etapes, Faq, Histoire, Certifications, Galerie, Carte, Coordonnees, FormulaireDevis, FormulaireRappel, TexteLegal) | Générique | Paramétrés par `site.json`. Exceptions à vérifier : `Avis.astro` type `famille` en dur (`'plomberie' \| 'chauffageClimatisation'`). |
| `src/components/accueil/*` | À vérifier | `Services.astro` câble les deux familles `plomberie` / `chauffageClimatisation`, leurs URL et leurs photos. |
| `src/components/Header.astro`, `Footer.astro` | À vérifier | Le nom affiché « AquaTherm » est **écrit en dur** dans les deux fichiers (exception à la règle « tout vient de `site.json` ») : à corriger pour chaque client tant que `PROPOSITIONS.md` n'est pas appliqué. |
| `src/components/DonneesStructurees.astro` | À vérifier | Type schema.org `Plumber` en dur : à adapter au métier (ex. `Electrician`, `HVACBusiness`). |
| `src/pages/plomberie.astro`, `src/pages/chauffage-climatisation.astro` | À vérifier | Pages métiers nommées d'après la démonstration. Pour un autre métier, renommer / dupliquer les pages et les clés `pages.*`, `seo.*`, `services.*` correspondantes. |
| `src/pages/index.astro`, `entreprise.astro`, `realisations.astro`, `devis.astro`, `devis/merci.astro`, `contact.astro`, `contact/merci.astro`, `mentions-legales.astro`, `confidentialite.astro`, `robots.txt.ts` | Générique | Ne pas toucher. |
| `src/lib/seo.ts` | Générique | Pages exclues du sitemap. |
| `astro.config.mjs` | Générique | Lit `PUBLIC_SITE_URL`, valide les variables. |
| `package.json` | À vérifier | Champ `name` (« aquatherm-marseille ») à renommer ; `engines.node` à garder cohérent avec la version Node de l'hébergeur. |
| `tsconfig.json`, `.vscode/`, `AGENTS.md` | Générique | |

## 4. Configuration, documentation et environnement

| Élément | Statut | Remarques |
| :-- | :-- | :-- |
| `.env` | **Client** | **Jamais versionné, jamais copié d'un projet à l'autre.** Recréer à partir de `.env.example`. |
| `.env.example` | Générique | Modèle sans valeur. |
| `PUBLIC_WEB3FORMS_ACCESS_KEY` | **Client** | Clé **dédiée au client**, créée avec l'adresse e-mail qui doit recevoir les demandes. Ne jamais réutiliser la clé d'un autre site. |
| `PUBLIC_SITE_URL` | **Client** | URL publique du client (sans `/` final). |
| `PUBLIC_SITE_MODE` | **Client** | `demo` pour une maquette montrée à un prospect ; `production` (ou absente) pour le site réel. |
| `.gitignore` | Générique | Ignore déjà `.env`, `dist/`, `node_modules/`. |
| `README.md` | À vérifier | Décrit AquaTherm et l'avertissement « données fictives » ; à réécrire pour le client (nom du Worker Cloudflare compris). |
| `CLAUDE.md` | À vérifier | La partie « Règles » et la procédure carte sont génériques ; l'en-tête, « Avancement » et « Pages prévues » décrivent la démonstration. |
| `docs/gabarit/` | Générique | Cette documentation. |
| `dist/`, `.astro/`, `node_modules/` | — | Générés : ne pas copier d'un projet à l'autre. |
| `wrangler.jsonc` | — | N'existe pas encore (voir `PROPOSITIONS.md`). |
