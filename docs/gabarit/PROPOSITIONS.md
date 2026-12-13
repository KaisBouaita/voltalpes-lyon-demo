# Propositions d'amélioration pour la réutilisation

Améliorations de code qui faciliteraient la réutilisation du gabarit. **Aucune n'est implémentée** :
cette liste sert à décider quoi faire, et dans quel ordre. Les efforts sont des estimations.

Effort : **S** = moins de 2 h · **M** = une demi-journée à une journée · **L** = plusieurs jours.

---

## Priorité 1 — éviter de publier des données fictives

### 1.1 Script de contrôle des données fictives — effort S

Un script `npm run controle` (Node, sans dépendance) qui échoue si `src/content/site.json`,
`src/` ou `dist/` contiennent encore :

- les marqueurs de la démonstration : `AquaTherm`, `Ferrandi`, `Baille`, `.example`, numéros des
  plages de fiction, SIRET `000 000 000 00000`, clé `_avertissement`, `mentionFictive` non vide ;
- des `[À compléter` ;
- des photos référencées dans `site.json` mais absentes de `public/` ;
- l'absence de `public/images/og-image.jpg`.

Option : l'exécuter automatiquement avant `npm run build` quand `PUBLIC_SITE_MODE=production`
(à décider : cela empêcherait aussi de construire une maquette « production » en local).

### 1.2 Séparer le contenu fictif dans `site.exemple.json` — effort M

- `src/content/site.exemple.json` : contenu de démonstration actuel (référence).
- `src/content/site.json` : contenu du client, créé à partir d'un `site.modele.json` dont les
  champs propres au client sont **vides** ou balisés `[À compléter]`, sans avis, chiffres ni
  certifications.
- Avantage : un nouveau projet ne part jamais de données fictives plausibles.
- À décider : comment la démonstration AquaTherm reste construisible (variable, ou copie).

### 1.3 Nom de l'entreprise lu depuis `site.json` dans l'en-tête et le pied de page — effort S

`Header.astro` et `Footer.astro` écrivent « AquaTherm » en dur, contrairement à la règle « tout le
texte vient de `site.json` ». Ajouter par exemple `entreprise.nomCourt` (ou un logo).

### 1.4 Mention de démonstration et encart « Modèle à adapter » conditionnels — effort S

- `Footer.astro` affiche toujours `ui.footer.mentionFictive` : n'afficher le paragraphe que si la
  valeur est non vide (ou seulement en mode `demo`).
- `TexteLegal.astro` affiche toujours l'encart « Modèle à adapter » : le rendre conditionnel
  (champ vide ou drapeau `modeleValide`).

## Priorité 2 — adapter facilement le métier et la charte

### 2.1 Familles de services génériques — effort L

Les familles `plomberie` / `chauffageClimatisation` sont câblées dans `src/pages/`,
`accueil/Services.astro`, le type `famille` de `sections/Avis.astro`, les catégories de la galerie
et la navigation. Proposition : une liste `services.familles[]` (`cle`, `slug`, `titre`, `photo`…)
et une route dynamique `src/pages/[famille].astro` générant une page par famille. Un électricien
n'aurait alors qu'à modifier `site.json`.

### 2.2 Type schema.org configurable — effort S

`DonneesStructurees.astro` émet `Plumber` en dur. Ajouter `entreprise.typeSchema`
(`Plumber`, `Electrician`, `HVACBusiness`, `HomeAndConstructionBusiness`…).

### 2.3 Tokens de charte : fichier séparé et contrôle des contrastes — effort M

- Isoler les valeurs de couleur dans un fichier `src/styles/charte.css` importé par `global.css`,
  pour que changer de charte ne touche qu'un fichier.
- Script de contrôle des contrastes AA entre les couples de tokens utilisés (texte/fond,
  `appel`/`appel-texte`, `lien`/`fond`, `focus`, `erreur`, `sur-nuit`/`nuit`).
- Favicon généré depuis les tokens (aujourd'hui couleurs en dur dans `public/favicon.svg`).

### 2.4 Icônes par métier — effort S à M

`Icone.astro` contient un jeu orienté plomberie / chauffage. Prévoir un jeu « électricité »
(prise, ampoule, tableau…) et documenter comment en ajouter.

### 2.5 Tarifs indicatifs — effort M

Aucun champ ne permet aujourd'hui d'afficher des tarifs. Si plusieurs clients le demandent :
champ facultatif `prix` (texte libre, « à partir de … TTC ») sur les prestations, affiché seulement
s'il est renseigné. À valider juridiquement (affichage des prix TTC, conditions).

## Priorité 3 — déploiement et outillage

### 3.1 `wrangler.jsonc` versionné — effort S

Le déploiement Cloudflare Workers est aujourd'hui configuré uniquement dans l'interface
Cloudflare ; **aucun `wrangler.jsonc` n'est ajouté au dépôt**. En versionner un (nom du Worker,
dossier `dist/`, comportement des pages 404) rendrait la configuration reproductible. **À tester
d'abord avec un deuxième site** avant de le généraliser, pour vérifier qu'il ne contredit pas la
configuration existante d'AquaTherm.

### 3.2 Script d'initialisation d'un nouveau client — effort M

`npm run nouveau-client` : renomme `package.json`, crée `.env` depuis `.env.example`, remplace
`site.json` par le modèle vide (§ 1.2), rappelle les étapes manuelles de `NOUVEAU-CLIENT.md`.

### 3.3 Contrôle automatisé des liens, `h1` et `alt` — effort M

Les vérifications de l'étape 7a (liens internes, ancres, `alt`, `h1` unique) ont été faites sur
`dist/` ; les transformer en script rejouable (`npm run verifier`) pour chaque client.

### 3.4 Assistant pour le plan d'accès — effort M

Script local qui calcule `tuiles.x` / `tuiles.y` depuis `coordonnees.geo` (le calcul est déjà décrit
dans `CLAUDE.md`). Le téléchargement des tuiles resterait manuel et ponctuel, conformément à la
politique d'usage d'OpenStreetMap (aucun téléchargement au build).

### 3.5 Validation du schéma de `site.json` — effort M

Un schéma (types TypeScript ou JSON Schema) vérifié par `npm run check`, pour détecter une clé
manquante ou mal nommée lors du remplissage pour un nouveau client.

---

## Récapitulatif

| # | Proposition | Priorité | Effort |
| :-- | :-- | :-- | :-- |
| 1.1 | Script de détection des données fictives | 1 | S |
| 1.2 | `site.exemple.json` + modèle vide | 1 | M |
| 1.3 | Nom de l'entreprise hors du code (Header/Footer) | 1 | S |
| 1.4 | Mention démo et encart légal conditionnels | 1 | S |
| 2.1 | Familles de services génériques (route dynamique) | 2 | L |
| 2.2 | Type schema.org configurable | 2 | S |
| 2.3 | Charte isolée + contrôle des contrastes | 2 | M |
| 2.4 | Icônes par métier | 2 | S–M |
| 2.5 | Tarifs indicatifs facultatifs | 2 | M |
| 3.1 | `wrangler.jsonc` (à tester avec un 2e site) | 3 | S |
| 3.2 | Script « nouveau client » | 3 | M |
| 3.3 | Contrôles liens / `h1` / `alt` automatisés | 3 | M |
| 3.4 | Calcul automatique des tuiles OSM | 3 | M |
| 3.5 | Schéma de `site.json` | 3 | M |
