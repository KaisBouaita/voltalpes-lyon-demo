# VoltAlpes Lyon — site vitrine (démo fictive)

Site vitrine d'une entreprise **fictive** d'électricité, bornes de recharge et domotique à Lyon,
**généré depuis le gabarit AquaTherm Marseille** (même moteur, données, palette et photos propres).
Il sert de démonstration commerciale : un site rapide, accessible (contrastes AA, navigation au
clavier), entièrement en français et sans JavaScript côté client.

- Démo : https://voltalpes-lyon-demo.kaisbou.workers.dev (mode démo : `noindex`, non référencée)
- Thème : `alpes-electrique` (`client.json` › `theme`), jaune d'appel à texte foncé, vert profond

> **Avertissement — aucune donnée réelle.** L'entreprise, ses coordonnées, ses avis clients, ses
> chiffres, ses certifications (`src/content/client.json`) et la clé Web3Forms (`cle-factice`) sont
> inventés. Ils ne doivent **jamais** être réutilisés pour un vrai client. Les e-mails sont en
> `.example` et les téléphones dans les plages réservées à la fiction (ARCEP).

## Stack

- **[Astro](https://astro.build) 7**, site 100 % statique (aucun adaptateur serveur)
- **Tailwind CSS 4** via `@tailwindcss/vite`, configuration « CSS-first » : couleurs, polices et
  rayons déclarés en tokens `@theme` dans `src/styles/global.css`
- **`src/content/client.json`**, **`preset-metier.json`**, **`interface.json`** (fusionnés par `src/lib/site.ts`) : tout le texte du site (pages, SEO, formulaires, avis…), importé
  directement par les composants ; aucun contenu en dur dans les pages
- **[Web3Forms](https://web3forms.com)** : réception des formulaires de devis et de rappel
  (envoi `POST` en HTML natif, sans script)
- **Cloudflare Workers** (ressources statiques) : hébergement du dossier `dist/`
- `@astrojs/sitemap`, polices auto-hébergées (`@fontsource-variable/archivo`, `inter`)

## Installation

Prérequis : Node.js ≥ 22 (voir `engines` dans `package.json`).

```sh
npm install
cp .env.example .env   # puis renseignez les valeurs (voir ci-dessous)
npm run dev
```

## Variables d'environnement

Le modèle versionné est `.env.example` ; copiez-le en `.env` (ignoré par git, ne jamais le
commiter). En production, déclarez les mêmes variables chez l'hébergeur (variables de build).

| Variable | Obligatoire | Rôle |
| :-- | :-- | :-- |
| `PUBLIC_WEB3FORMS_ACCESS_KEY` | oui | Clé d'accès Web3Forms des formulaires. Le build échoue si elle est absente (`astro:env`). |
| `PUBLIC_SITE_URL` | avant mise en ligne | URL publique sans `/` final : redirections après envoi, URL canoniques, Open Graph, sitemap, `robots.txt`. Défaut : `http://localhost:4321`. |
| `PUBLIC_SITE_MODE` | non | `production` (défaut) ou `demo`. Toute autre valeur fait échouer le build. |

Les valeurs sont figées au moment du build : reconstruisez le site après chaque changement.

## Commandes

| Commande | Action |
| :-- | :-- |
| `npm install` | Installe les dépendances |
| `npm run dev` | Serveur de développement sur `http://localhost:4321` |
| `npm run build` | Génère le site statique dans `dist/` |
| `npm run preview` | Prévisualise le build en local |
| `npm run check` | Vérifie les types (`astro check`, doit rester à 0 erreur) |
| `npm run controle` | Contrôle automatique de `dist/` après `npm run build` (voir ci-dessous) |

## Mode démonstration

Avec `PUBLIC_SITE_MODE=demo`, le site est construit pour être montré sans être indexé :

- balise `<meta name="robots" content="noindex, nofollow">` sur toutes les pages ;
- `robots.txt` en `Disallow: /`, sans ligne `Sitemap`.

Le sitemap reste généré. Repassez à `production` (ou supprimez la variable) et reconstruisez le
site pour la mise en ligne réelle.

## Contrôle automatique du site construit

`npm run build` puis `npm run controle` (script Node natif `scripts/controle-site.mjs`, aucune dépendance). Option `--mode=demo|production` ; sinon le mode est détecté par la présence de `noindex` sur l'accueil. Code de sortie 1 si un contrôle échoue, avec la liste fichier par fichier.

**Registre des affirmations** : `src/content/registre.json` (statut, source, date de chaque affirmation sensible). En production, toute affirmation publiée sans entrée `verifie` fait échouer `npm run controle` ; en démo, seule une entrée manquante avertit (`fictif-demo` accepté). Jamais affiché, jamais appelé par `build`. Détails dans `CLAUDE.md` et `docs/gabarit/CONTRAT-DE-DONNEES.md` § 5.

- **Échecs** : « undefined » / « null » / « NaN » / « [object Object] » / jetons `{nom}` dans le texte visible ; un seul `h1` par page ; liens internes, ancres et `aria-labelledby` / `aria-describedby` valides ; `alt` sur chaque `img` ; JSON-LD valide ; sitemap sans page inexistante ; indexation conforme au mode (production : aucune trace `[À compléter`, `EXEMPLE-`, « Photo à venir », « Site de démonstration », « Modèle à adapter », `robots.txt` avec `Allow` et `Sitemap`, `noindex` seulement sur les pages `/merci` ; demo : `noindex, nofollow` partout, `Disallow: /` sans `Sitemap`).
- Le contrôle n'est jamais appelé par `npm run build` (le build d'hébergement ne doit pas échouer à cause de lui). En production, il échoue tant que des `[À compléter` subsistent : c'est attendu pour cette démonstration et voulu, car il empêche de publier un site client aux mentions légales non renseignées.
- **Avertissements** (sans échec, à relire avant publication) : affirmations sensibles repérées dans le texte visible (24h/24, 7j/7, RGE, Qualibat, certifié, décennale, « depuis 20xx », ancienneté, chiffres de chantiers ou de satisfaction).

- **Intégration continue** : `.github/workflows/controle.yml` (push sur toutes les branches + pull request) exécute `npm ci`, `npm run check`, le build en mode démo avec variables factices (`PUBLIC_SITE_MODE=demo`, `PUBLIC_SITE_URL=https://exemple.invalid`, `PUBLIC_WEB3FORMS_ACCESS_KEY=cle-factice-ci`, aucun secret GitHub) puis `npm run controle`. Pour un site client, ajouter un second job en mode production : il échouera tant que les `[À compléter` ne sont pas remplacés, ce qui est voulu.

## Mise à jour annuelle

Certaines valeurs sont calculées au moment du build (par exemple l'ancienneté de l'entreprise,
déduite de `entreprise.anneeCreation`) : reconstruisez et redéployez le site au moins une fois
par an, en janvier, pour mettre à jour les années calculées.

## Déploiement

Démo VoltAlpes : `PUBLIC_SITE_MODE=demo`, `PUBLIC_SITE_URL=https://voltalpes-lyon-demo.kaisbou.workers.dev`, `PUBLIC_WEB3FORMS_ACCESS_KEY=cle-factice` ; chaque push sur `main` redéploie la démo. Procédure générale :

Le site est servi par **Cloudflare Workers** sous forme de ressources statiques (Worker `voltalpes-lyon-demo`) :

1. Commande de build : `npm run build` ; dossier publié : `dist/`.
2. Déclarez `PUBLIC_WEB3FORMS_ACCESS_KEY`, `PUBLIC_SITE_URL` et, si besoin, `PUBLIC_SITE_MODE`
   dans les variables de build du projet Cloudflare.
3. Déployez (intégration Git de Cloudflare, ou `npx wrangler deploy` après le build).

Avant la mise en ligne pour un vrai client : renseigner `PUBLIC_SITE_URL`, déposer
`public/images/og-image.jpg` (1200 × 630), compléter les mentions `[À compléter]`, remplacer
toutes les données fictives de `client.json`, déposer les photos (`public/images/photos/`,
`public/images/realisations/`) et régénérer le plan d'accès (procédure dans `CLAUDE.md`).

## Structure

```text
public/                 images (photos, og-image) ; favicon généré (src/pages/favicon.svg.ts)
src/
├── components/         composants (sections/, accueil/, champs de formulaire…)
├── content/*.json       client / preset-metier / interface : tout le texte du site
├── layouts/Layout.astro
├── lib/                helpers (formulaires, SEO, thème)
├── pages/              une page par route + robots.txt.ts
└── styles/global.css   tokens @theme (repli ; palette réelle : themes.json)
```
