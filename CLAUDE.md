# VoltAlpes Lyon — site vitrine (démo fictive)

Site vitrine d'une entreprise **fictive** d'électricité, bornes de recharge et domotique à Lyon. Il est **généré depuis le gabarit AquaTherm Marseille** (même moteur Astro : seuls les fichiers de données, la palette et les photos changent) et sert de démonstration commerciale, en **mode démo** (`noindex`, `robots.txt` en `Disallow: /`).

- Démo publiée : https://voltalpes-lyon-demo.kaisbou.workers.dev (Cloudflare Workers, dépôt GitHub `KaisBouaita/voltalpes-lyon-demo`, redéploiement à chaque push sur `main`).
- **Aucune donnée réelle** : nom, personnes, téléphones (plages ARCEP de fiction), e-mails `.example`, avis, chiffres, certifications et clé Web3Forms (`cle-factice`) sont inventés. Ne jamais les réutiliser pour un vrai client.
- Thème : `alpes-electrique` (`client.json` › `theme`), bouton d'appel jaune à texte foncé, vert profond pour les liens.
- Écarts avec le gabarit : voir `ECARTS-GABARIT.md`. Clés techniques héritées du gabarit (`services.plomberie`, `services.chauffageClimatisation`, `zones.marseille`…) : invisibles dans `dist/`, conservées car lues par le code.
- Mise à jour du moteur : reporter depuis le dépôt AquaTherm `src/` (hors données), `scripts/`, `docs/gabarit/`, `.github/` ; garder `client.json`, `preset-metier.json`, `interface.json`, `registre.json`, `CREDITS-PHOTOS.md` et le pictogramme éclair de `src/pages/favicon.svg.ts`.

## Stack
- Astro 7, site 100 % statique (pas d'adaptateur serveur)
- Tailwind CSS 4 via `@tailwindcss/vite` ; configuration « CSS-first » : les couleurs et polices sont déclarées dans `@theme` (`src/styles/global.css`)
- Node ≥ 22

## Commandes
- `astro dev --background` : serveur de dev en arrière-plan (`astro dev stop` / `status` / `logs`)
- `npm run build` : génère le site dans `dist/`
- `npm run preview` : prévisualise le build
- `npm run check` : `astro check` (types, doit rester à 0 erreur)
- `npm run controle` : après `npm run build`, contrôle `dist/` (`scripts/controle-site.mjs`, Node natif ; `--mode=demo|production`, sinon détecté). Échecs = code 1 (valeurs `undefined`/`null`, h1, liens/ancres/aria, alt, JSON-LD, traces de démo en production, noindex/robots, sitemap) ; avertissements = affirmations sensibles à relire. Jamais appelé par `build` ; l'échec en production sur `[À compléter` est attendu et voulu pour VoltAlpes (démo)
- CI GitHub Actions (`.github/workflows/controle.yml`, push + PR) : `npm ci`, `check`, build démo avec variables factices (aucun secret), `controle`. Client : ajouter un job production (échec attendu tant que `[À compléter` subsiste)

### Registre des affirmations (`src/content/registre.json`)
- Recense chaque affirmation sensible publiée (ancienneté, chiffres, avis, certifications, assurances, zones, urgence, délais, effectif) : `id`, `type`, `cle` + `valeur` (chemin dans `site.json`), `source`, `sourceDetail`, `recueilleLe`, `statut` (`verifie` | `a-verifier` | `fictif-demo` | `refuse` | `expire` | `retire`). Lu seulement par `npm run controle` ; jamais affiché, jamais lu par `build`.
- **Production** : un type d'affirmation détecté dans `dist/` sans entrée, ou avec une entrée non `verifie` (`fictif-demo` compris), est un **échec**. **Démo** : seule une entrée manquante donne un avertissement ; `fictif-demo` est accepté.
- Toute entrée dont la `cle` n'existe plus, ou dont la `valeur` ne correspond plus aux données fusionnées, ou au statut inconnu, est un échec dans les deux modes.
- VoltAlpes Lyon : toutes les entrées sont `fictif-demo`. Pour un client : les remplacer par ses données, justificatif **hors dépôt**, puis passer à `verifie` après vérification et validation écrite (contrat § 5).
- Limite : la détection se fait par type (regex dans `DETECTION_REGISTRE`), pas par phrase ; une nouvelle sorte d'affirmation demande d'ajouter son motif.

## Thème (palette) piloté par les données
- `client.json` › `theme` : `id` (preset de `src/content/themes.json`, défaut `cote-marine`, bleu littoral ; VoltAlpes utilise `alpes-electrique`) et `surcharges` facultatives (jeton → `#rrggbb`, pour un logo ou une couleur imposée par le client, qui prime). Presets : `cote-marine`, `alpes-electrique`, `terre-provence`, `ardoise-nord`, `foret-rurale` (champ `usage` = métier/région conseillés).
- `src/lib/theme.ts` fusionne preset + surcharges ; `Layout.astro` injecte `<style data-theme>:root:root{--color-…}</style>` ; `src/pages/favicon.svg.ts` génère le favicon (plus de `public/favicon.svg`). Les valeurs de `@theme` dans `global.css` restent le repli et doivent égaler `cote-marine`.
- Contrastes : `npm run controle` calcule (`scripts/contrastes-theme.mjs`) les paires du thème actif et échoue si texte < 4,5:1 ou éléments graphiques < 3:1 ; vérifie aussi global.css = preset par défaut. Ajouter une palette : `docs/gabarit/NOUVEAU-CLIENT.md` § 6.

## Mode démonstration
- `PUBLIC_SITE_MODE` (`.env` ou variable de l'hébergeur) : `production` (défaut si absente) ou `demo` ; toute autre valeur fait échouer le build (`astro:env`).
- `demo` : `<meta name="robots" content="noindex, nofollow">` sur toutes les pages (`Layout.astro`) et `robots.txt` en `Disallow: /` sans ligne `Sitemap`. Le sitemap reste généré et lié dans le `<head>`.
- La valeur est figée au build : reconstruire le site après tout changement.

## Plan d'accès : tuiles OSM auto-hébergées (à refaire pour chaque client)
Le plan de `/contact` (`sections/Carte.astro`) est une image statique servie par le site : aucun appel tiers, aucun cookie. Elle est propre à l'adresse : à régénérer à chaque nouveau client. **VoltAlpes n'a pas d'image de plan** (`public/images/carte/` absent) : le bloc Carte disparaît, comportement prévu pour la démo.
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
- Styles en Tailwind uniquement ; couleurs (surchargées par le thème actif), polices et rayons via les tokens `@theme`, pas de valeurs hex en dur dans les pages. Tokens nommés par rôle (`fond`, `surface`, `texte`, `lien`, `appel`, `erreur`…), pas de couleurs Tailwind par défaut (`white`…).
- Orange `appel` : boutons devis / appel / envoi, pastilles d’icônes (`Pastille.astro`) et numéros / ligne de la méthode (`sections/Etapes.astro`), en fond avec `text-appel-texte` ; jamais en texte ni en icône posée directement sur fond clair.
- Bande sombre : utilitaire `fond-nuit` (et non `bg-nuit`) sur le conteneur, pour que le focus passe à l'orange.
- Accessibilité : contrastes AA, `alt` sur toutes les images, un seul `h1` par page, navigation clavier.
- SEO : `title` et `description` propres à chaque page (clé `seo` de `client.json`).
- Pas de JavaScript côté client sauf besoin réel.

## Pages
`/` · `/entreprise` · `/electricite` · `/bornes-domotique` · `/realisations` (démo seulement : moins de 3 photos de réalisations) · `/devis` · `/contact` · `/confidentialite` · `/mentions-legales` (+ `/devis/merci`, `/contact/merci` en noindex)

## État
- [x] Site démo complet sur le moteur AquaTherm (commit 1edccc0), thème `alpes-electrique`, photos Unsplash (`docs/gabarit/CREDITS-PHOTOS.md`)
- [ ] Pas de photos de réalisations ni de plan d'accès (volontaire pour la démo)
