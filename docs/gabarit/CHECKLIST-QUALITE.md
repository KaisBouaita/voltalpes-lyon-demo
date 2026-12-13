# Checklist qualité avant livraison

À dérouler sur le **site en ligne** (URL de production, build de production), puis à archiver
cochée avec la date et le nom de la personne qui a vérifié. Une case non cochée bloque la livraison
ou doit être explicitement acceptée par le client.

Client : ______________________ · URL : ______________________ · Date : ____________ · Vérifié par : ____________

---

## 1. Données : plus aucune trace de la démonstration

- [ ] Aucune occurrence de `AquaTherm`, `Ferrandi`, `Baille`, `13006`, `.example`, `04 65 71`, `06 39 98`, `000 000 000` dans `src/`, `public/` ni dans les pages générées (`dist/`)
- [ ] Nom du client correct dans l'en-tête et le pied de page (écrits en dur dans `Header.astro` / `Footer.astro`)
- [ ] Mention « Site de démonstration… » absente du pied de page
- [ ] Avis : uniquement des avis réels, avec accord de leurs auteurs (ou section retirée)
- [ ] Chiffres, certifications, assurances, année de création : réels et justifiables
- [ ] Délais et promesses affichés (urgence, devis, rappel) confirmés par le client
- [ ] Zones d'intervention réelles
- [ ] SIRET, forme juridique, adresse, téléphones, e-mails réels et vérifiés
- [ ] Liens `tel:` testés depuis un téléphone (bon numéro, format `+33…`)
- [ ] Liens vers les réseaux sociaux du client (ou liste vide)
- [ ] Type schema.org (`DonneesStructurees.astro`) adapté au métier ; JSON-LD valide (outil de test des données structurées)

## 2. Formulaires

- [ ] Clé Web3Forms **propre au client** (différente de celle d'AquaTherm et des autres clients)
- [ ] Formulaire de **devis** envoyé depuis le site en ligne → e-mail reçu dans la boîte du client
- [ ] Formulaire de **rappel** (`/contact`) envoyé → e-mail reçu
- [ ] Sujet et expéditeur de l'e-mail corrects (nom du client)
- [ ] **Reply-to** : « Répondre » dans l'e-mail reçu adresse bien la réponse à l'e-mail saisi par le visiteur
- [ ] Libellés des champs reçus lisibles (`nomEnvoi`)
- [ ] Redirection vers `/devis/merci` et `/contact/merci` sur le bon domaine (pas `localhost`)
- [ ] Messages d'erreur affichés sur champ obligatoire vide ou e-mail invalide
- [ ] E-mails de test supprimés ou signalés au client

## 3. Performance et Lighthouse

Mesures en navigation privée, sur le site en ligne, mobile **et** desktop.

| Page | Perf. mobile | Perf. desktop | Accessibilité | Bonnes pratiques | SEO |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `/` | | | | | |
| page métier 1 | | | | | |
| page métier 2 | | | | | |
| `/devis` | | | | | |
| `/contact` | | | | | |

- [ ] Toutes les valeurs ≥ 95 (sinon : cause identifiée et acceptée)
- [ ] Photos compressées et dimensionnées (cause la plus probable d'une baisse de performance)

## 4. Accessibilité

- [ ] Contrastes WCAG AA vérifiés pour chaque couple de couleurs de la charte (texte, liens, boutons `appel`, focus, erreurs, texte sur bande sombre)
- [ ] Orange `appel` uniquement en fond de bouton, jamais en texte ni icône sur fond clair
- [ ] Un seul `h1` par page, hiérarchie des titres cohérente
- [ ] `alt` présent et descriptif sur toutes les images (photos réelles, carte, og-image)
- [ ] Navigation au clavier : lien d'évitement, menu, FAQ, filtres de la galerie, formulaires ; focus toujours visible et non masqué par l'en-tête
- [ ] Aucun texte sous 14 px

## 5. Affichage

- [ ] Mobile 320 px : aucun défilement horizontal, en-tête et boutons lisibles
- [ ] Mobile 360 px
- [ ] Tablette (768 px) et desktop (≥ 1280 px)
- [ ] Emplacements « Photo à venir » : tous remplacés (ou acceptés par le client)
- [ ] Plan d'accès : repère sur la bonne adresse, attribution OpenStreetMap visible
- [ ] Favicon aux couleurs du client

## 6. Liens et pages

- [ ] Tous les liens internes et ancres fonctionnent (menu, pied de page, boutons, liens légaux)
- [ ] URL inconnue → page 404 servie (vérifier le comportement de l'hébergeur), avec un code HTTP 404
- [ ] Liens externes valides (réseaux, OpenStreetMap)
- [ ] HTTPS actif, domaine principal unique (`www` ou non) et redirection de l'autre variante

## 7. Indexation selon le mode

**Site réel (`PUBLIC_SITE_MODE=production` ou absent)**

- [ ] Aucune balise `noindex` sur les pages publiques
- [ ] `noindex` présent uniquement sur `/devis/merci` et `/contact/merci`
- [ ] `/robots.txt` : `Allow: /` et ligne `Sitemap:` avec le **bon domaine**
- [ ] `/sitemap-index.xml` accessible, URL au bon domaine, pages de confirmation absentes
- [ ] Balise canonical de chaque page au bon domaine

**Maquette prospect (`PUBLIC_SITE_MODE=demo`)**

- [ ] `<meta name="robots" content="noindex, nofollow">` sur toutes les pages
- [ ] `/robots.txt` : `Disallow: /`, sans ligne `Sitemap`

## 8. SEO et partage

- [ ] `title` et `description` propres à chaque page, avec nom, métier et ville
- [ ] `public/images/og-image.jpg` présent (1200 × 630) ; aperçu de partage vérifié (outil de débogage de partage)
- [ ] Search Console : propriété validée, sitemap soumis

## 9. Juridique

- [ ] Plus aucun `[À compléter` dans `src/content/*.json` ni sur le site
- [ ] Encart « Modèle à adapter pour un vrai client » retiré des pages légales
- [ ] Mentions légales relues et **validées par le client** (hébergeur, RCS, TVA, assureur, médiateur)
- [ ] Politique de confidentialité relue et validée (prestataire de formulaires, durée de conservation, droits)
- [ ] Case de consentement des formulaires présente et liée à `/confidentialite`
- [ ] Droits d'utilisation des photos confirmés, crédits renseignés

## 10. Dépôt et secrets

- [ ] `.env` absent de Git : `git ls-files .env` ne renvoie rien, et absent de l'historique
- [ ] Aucune clé ni mot de passe dans le code ou les commits
- [ ] Dépôt GitHub **privé**
- [ ] Variables Cloudflare renseignées : `NODE_VERSION`, `PUBLIC_WEB3FORMS_ACCESS_KEY`, `PUBLIC_SITE_URL`, `PUBLIC_SITE_MODE`
- [ ] `npm run check` : 0 erreur ; `npm run build` : sans erreur
- [ ] `npm run controle` (après le build de production) : 0 échec (sur le gabarit AquaTherm de démonstration, l'échec sur `[À compléter` est attendu) ; avertissements relus un à un (24h/24, RGE, « depuis 20xx », chiffres…) et justifiés par une donnée client
- [ ] **Registre des affirmations** (`src/content/registre.json`) : une entrée par affirmation sensible publiée (ancienneté, chiffres, avis, certifications, assurances, zones, urgence, délais, effectif), toutes au statut `verifie` (aucun `fictif-demo` ni `a-verifier`), justificatifs hors dépôt ; `npm run controle` en production ne signale aucun échec `registre.json`
- [ ] `README.md` et `CLAUDE.md` du projet client mis à jour
