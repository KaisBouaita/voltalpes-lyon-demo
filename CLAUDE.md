# AquaTherm Marseille — site vitrine

Site vitrine d'une entreprise **fictive** de plomberie, chauffage et climatisation à Marseille.

## Stack
- Astro 7, site 100 % statique (pas d'adaptateur serveur)
- Tailwind CSS 4 via `@tailwindcss/vite` ; configuration « CSS-first » : les couleurs et polices sont déclarées dans `@theme` (`src/styles/global.css`)
- Node ≥ 22

## Commandes
- `astro dev --background` : serveur de dev en arrière-plan (`astro dev stop` / `status` / `logs`)
- `npm run build` : génère le site dans `dist/`
- `npm run preview` : prévisualise le build
- `npm run check` : `astro check` (types, doit rester à 0 erreur)
- `npm run controle` : après `npm run build`, contrôle `dist/` (`scripts/controle-site.mjs`, Node natif ; `--mode=demo|production`, sinon détecté). Échecs = code 1 (valeurs `undefined`/`null`, h1, liens/ancres/aria, alt, JSON-LD, traces de démo en production, noindex/robots, sitemap) ; avertissements = affirmations sensibles à relire. Jamais appelé par `build` ; l'échec en production sur `[À compléter` est attendu et voulu pour AquaTherm (démo)
- CI GitHub Actions (`.github/workflows/controle.yml`, push + PR) : `npm ci`, `check`, build démo avec variables factices (aucun secret), `controle`. Client : ajouter un job production (échec attendu tant que `[À compléter` subsiste)

### Registre des affirmations (`src/content/registre.json`)
- Recense chaque affirmation sensible publiée (ancienneté, chiffres, avis, certifications, assurances, zones, urgence, délais, effectif) : `id`, `type`, `cle` + `valeur` (chemin dans `site.json`), `source`, `sourceDetail`, `recueilleLe`, `statut` (`verifie` | `a-verifier` | `fictif-demo` | `refuse` | `expire` | `retire`). Lu seulement par `npm run controle` ; jamais affiché, jamais lu par `build`.
- **Production** : un type d'affirmation détecté dans `dist/` sans entrée, ou avec une entrée non `verifie` (`fictif-demo` compris), est un **échec**. **Démo** : seule une entrée manquante donne un avertissement ; `fictif-demo` est accepté.
- Toute entrée dont la `cle` n'existe plus, ou dont la `valeur` ne correspond plus aux données fusionnées, ou au statut inconnu, est un échec dans les deux modes.
- AquaTherm : toutes les entrées sont `fictif-demo`. Pour un client : les remplacer par ses données, justificatif **hors dépôt**, puis passer à `verifie` après vérification et validation écrite (contrat § 5).
- Limite : la détection se fait par type (regex dans `DETECTION_REGISTRE`), pas par phrase ; une nouvelle sorte d'affirmation demande d'ajouter son motif.

## Mode démonstration
- `PUBLIC_SITE_MODE` (`.env` ou variable de l'hébergeur) : `production` (défaut si absente) ou `demo` ; toute autre valeur fait échouer le build (`astro:env`).
- `demo` : `<meta name="robots" content="noindex, nofollow">` sur toutes les pages (`Layout.astro`) et `robots.txt` en `Disallow: /` sans ligne `Sitemap`. Le sitemap reste généré et lié dans le `<head>`.
- La valeur est figée au build : reconstruire le site après tout changement.

## Plan d'accès : tuiles OSM auto-hébergées (à refaire pour chaque client)
Le plan de `/contact` (`sections/Carte.astro`) est une image statique servie par le site : aucun appel tiers, aucun cookie. Elle est propre à l'adresse : à régénérer à chaque nouveau client.
1. **Coordonnées** : renseigner `coordonnees.geo` (`latitude`, `longitude`) dans `client.json` (relevées sur openstreetmap.org).
2. **Choix des tuiles** : zoom 16 ; tuile contenant l'adresse : `x = floor((lon + 180) / 360 × 2^z)`, `y = floor((1 − ln(tan φ + 1/cos φ) / π) / 2 × 2^z)` (φ = latitude en radians). Prendre une grille de 4 colonnes × 3 lignes autour (adresse plutôt au centre) ; noter le coin haut-gauche (`x`, `y`).
3. **Déclaration** : mettre à jour `pages.contact.carte.tuiles` (`zoom`, `x`, `y`, `colonnes`, `lignes`) ; le repère est recalculé au build depuis `geo` et ces valeurs, l'image doit donc correspondre exactement à cette grille.
4. **Téléchargement, une seule fois** : 12 tuiles `https://tile.openstreetmap.org/{z}/{x}/{y}.png`, en respectant la politique d'usage des tuiles OSM (https://operations.osmfoundation.org/policies/tiles/) : User-Agent identifiant le projet, pas de téléchargement en masse ni de rafraîchissement automatique, aucun script exécuté au build. Ne jamais versionner les tuiles brutes.
5. **Assemblage** : coller les tuiles (256 px chacune) dans l'ordre ligne par ligne → image 1024 × 768, convertie en WebP (qualité ~80) et enregistrée sous `public/images/carte/plan-acces.webp` (chemin = `pages.contact.carte.image`).
6. **Textes** : adapter `pages.contact.carte.description` (`alt` : quartier, rues voisines, position du repère) et `acces` (transports).
7. **Attribution obligatoire** (licence ODbL) : garder `attribution` (« Fond de carte © les contributeurs OpenStreetMap ») et `attributionHref` (`https://www.openstreetmap.org/copyright`), affichés sous la carte ; ne jamais les retirer ni les masquer.
8. **Contrôle** : `npm run build`, puis vérifier sur `/contact` que le repère tombe sur l'adresse.

## Règles
- Tout le site est en français, vouvoiement.
- Tout le texte vient de `src/content/` : `client.json` (données et textes propres au client), `preset-metier.json` (réutilisable par métier : services, FAQ/méthode/arguments types, `schema.type`, listes du devis) et `interface.json` (navigation, libellés d'interface). `src/lib/site.ts` les fusionne en profondeur (export `donnees`, forme identique à l'ancien `site.json`, mêmes clés) ; une clé feuille présente dans deux fichiers fait échouer le build. Les composants importent `{ donnees as site }` depuis `lib/site`. Jamais de contenu en dur dans les pages ; en cas de doute sur le fichier, `client.json` (voir `docs/gabarit/GENERIQUE-VS-CLIENT.md` § 1).
- Les avis, chiffres et certifications de `client.json` sont fictifs : ne jamais les réutiliser pour un vrai client, toujours les remplacer par des données réelles et vérifiables.
- Coordonnées fictives : e-mails en `.example`, téléphones dans les plages réservées à la fiction (ARCEP).
- Composants dans `src/components/`, un layout commun dans `src/layouts/`.
- Styles en Tailwind uniquement ; couleurs, polices et rayons via les tokens `@theme`, pas de valeurs hex en dur dans les pages. Tokens nommés par rôle (`fond`, `surface`, `texte`, `lien`, `appel`, `erreur`…), pas de couleurs Tailwind par défaut (`white`…).
- Orange `appel` : boutons devis / appel / envoi uniquement, en fond avec `text-appel-texte` ; jamais en texte ni en icône sur fond clair.
- Bande sombre : utilitaire `fond-nuit` (et non `bg-nuit`) sur le conteneur, pour que le focus passe à l'orange.
- Accessibilité : contrastes AA, `alt` sur toutes les images, un seul `h1` par page, navigation clavier.
- SEO : `title` et `description` propres à chaque page (clé `seo` de `client.json`).
- Pas de JavaScript côté client sauf besoin réel.

## Pages prévues
`/` · `/entreprise` · `/plomberie` · `/chauffage-climatisation` · `/realisations` · `/devis` · `/contact`

## Avancement
- [x] Étape 0 — projet Astro + Tailwind
- [x] Étape 1 — CLAUDE.md, contenu `site.json`, propositions de chartes graphiques
- [x] Étape 2 — charte A « Calanque » : tokens `@theme` (remplacés depuis par la charte « Artisan local »), `Layout.astro` (prop `page` = clé `seo`), `Header.astro`, `Footer.astro`
- [x] Étape 3 — accueil : textes de sections dans la clé `accueil` de `site.json` ; composants réutilisables `Icone.astro` (SVG inline `currentColor`, `aria-hidden`) et `Bouton.astro` (variantes primaire / plein / secondaire / clair) ; sections dans `src/components/accueil/` (Hero, Services, Arguments, Chiffres, Avis, Zones, CtaDevis)
- [x] Étape 4 — pages `/entreprise`, `/plomberie`, `/chauffage-climatisation` : textes dans la clé `pages` de `site.json` (mêmes clés que `seo`) ; `points` ajoutés aux prestations, `icone` aux valeurs, `famille` aux avis ; sections partagées déplacées dans `src/components/sections/` et paramétrables par props (défauts = accueil) : Hero, Arguments, Avis (filtre `famille`), Zones, CtaDevis ; nouvelles sections Prestations, Etapes, Faq (`<details>` sans JS), Histoire, Certifications ; espaces insécables avant `: ? ! ;` dans `site.json`
- [x] Étape 5 (réalisations) — page `/realisations` : textes dans `pages.realisations` (catégories de filtre avec `cle`/`label`/`icone`), champ `alt` ajouté aux `realisations` ; `EmplacementImage.astro` (ratio fixe ; affiche la photo si le fichier existe dans `public/`, sinon un emplacement décoratif « Photo à venir » → déposer les JPG dans `public/images/realisations/` suffit) ; `sections/Galerie.astro` filtrable sans JS (radios `peer` + règle CSS `:has()` générée depuis les catégories, seule exception au « Tailwind uniquement »)
- [x] Étape 5 (devis) — page `/devis` : textes dans `pages.devis` (libellés, aides, messages d'erreur par champ), listes dans `devis.typesProjet` / `devis.delais` (obligatoires : nom, téléphone, e-mail, description, consentement) ; `sections/FormulaireDevis.astro` POST vers Web3Forms sans JS (champs cachés `access_key`, `subject`, `from_name`, `redirect`, honeypot `botcheck`) ; `ChampFormulaire.astro` (libellé + aide + erreur affichée via `peer-user-invalid:`, validation native) ; confirmation `/devis/merci` (`pages.devisMerci`, prop `noindex` du Layout) ; prop `ctaHref` du Hero. Variables d'environnement : `PUBLIC_WEB3FORMS_ACCESS_KEY` (obligatoire, validée par `astro:env`, build en erreur si absente) et `PUBLIC_SITE_URL` (→ `site`, URL de redirection) dans `.env` (ignoré par git, modèle `.env.example`). Lien RGPD vers `/confidentialite` (page à créer)
- [x] Étape 6 — pages `/contact` (+ `/contact/merci` noindex), `/confidentialite`, `/mentions-legales` ; textes dans `pages.contact`, `pages.contactMerci`, `pages.confidentialite`, `pages.mentionsLegales` (sections `{ titre, paragraphes?, liste? }`, jetons `{nom}`, `{adresse}`, `{siret}`… remplacés par `sections/TexteLegal.astro`, encart « Modèle à adapter pour un vrai client ») ; `coordonnees.geo` + champs schema.org des `horaires` ; liens légaux du pied de page (`ui.footer.liensLegaux`). Formulaires : helpers partagés `src/lib/formulaire.ts`, `ChampConsentement.astro`, `ChampsWeb3Forms.astro` (champs cachés + honeypot), `ChampFormulaire` accepte `obligatoire={false}` ; `sections/FormulaireRappel.astro` (+ encart vers `/devis`). Carte : `sections/Carte.astro`, image statique auto-hébergée `public/images/carte/plan-acces.webp` (12 tuiles OSM zoom 16 assemblées une fois, origine dans `pages.contact.carte.tuiles`), repère positionné depuis `geo`, aucun appel tiers. SEO : `Layout` émet canonical (avec barre finale, comme le sitemap), Open Graph complet, `og:image` seulement si `partage.image` existe dans `public/` ; prop `donneesStructurees` → `DonneesStructurees.astro` (JSON-LD `Plumber`, sans note d'avis) sur accueil et contact ; `@astrojs/sitemap` (pages exclues : `src/lib/seo.ts`) ; `src/pages/robots.txt.ts`
- [x] Finitions — formulaires : `name` des champs envoyés à Web3Forms = clé `nomEnvoi` de chaque champ dans `site.json` (« Téléphone », « Code postal »…, sauf `email` qui reste `email` : champ spécial = adresse de réponse) ; `id` ASCII inchangés. Prestations en `flex-wrap justify-center` (dernière ligne centrée). FAQ en deux colonnes sur `lg` (titre collant à gauche). Aucun texte sous 14 px (`text-xs` banni). Token `calanque-fonce` pour le texte calanque sur fond teinté (`sable-fonce`, `calanque/10`) : `calanque` n'y atteint pas AA. `@astrojs/check` + `typescript` en devDependencies
- [x] Étape 7a — contrôle qualité : Lighthouse (build de prod, mobile + desktop) ≥ 95 partout sur `/`, `/plomberie`, `/devis`, `/contact` ; liens internes/ancres, `alt`, `h1` unique vérifiés sur tout `dist/` ; navigation clavier testée (ordre, focus visible, lien d'évitement, menu `<details>`, FAQ, filtres galerie aux flèches, formulaires). Corrigés : `<dl>` invalide dans `sections/Zones.astro` (un `dl` par paire), focus masqué par l'en-tête collant → `scroll-pt-36` sur `html` (remplace les `scroll-mt-*` des sections). Limite connue : Échap ne ferme pas le menu mobile (`<details>` natif, sans JS)
- [x] Refonte identité « Artisan local » — tokens de rôle dans `global.css`, titres Archivo (`font-fort`, `--titre-largeur`), texte Inter, rayons `rounded-bouton` / `rounded-carte` / `rounded-puce`, sans ombres ; `public/favicon.svg` reprend les couleurs en dur
- [x] Refonte, suite — listes à filets à la place des grilles de cartes, titres alignés à gauche, sections en `py-10 lg:py-14`. Emplacements photo (`photo: { src, alt }` dans `site.json`, fichiers à déposer dans `public/images/photos/`) : `accueil-hero`, `accueil-plomberie`, `accueil-chauffage`, `entreprise-hero`, `entreprise-fondateur`, `plomberie-hero`, `chauffage-hero` (`.jpg`) ; sans fichier, `EmplacementImage.astro` affiche un aplat gris (`bg-emplacement`) avec `ui.photoAVenir`. La prop `photo` du Hero n'a pas de valeur par défaut. (Remplace le centrage des prestations noté aux « Finitions ».)
- [x] Étape 5b — page `/realisations` conditionnelle : en production elle n'est générée (route `src/pages/[realisations].astro`), listée dans le menu, le pied de page, le sitemap et les pages merci qu'avec au moins 3 réalisations dont la photo existe dans `public/` (`src/lib/navigation.ts`, `SEUIL_REALISATIONS`) ; en démo elle reste toujours présente. Entrée de `navigation` conditionnelle via `condition: "realisations"`
- [ ] Avant mise en ligne — renseigner `PUBLIC_SITE_URL`, déposer `public/images/og-image.jpg` (1200×630), compléter les mentions `[À compléter]`
