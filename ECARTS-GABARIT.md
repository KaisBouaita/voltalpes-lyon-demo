# Écarts du gabarit constatés pour « VoltAlpes Lyon » (site fictif d'exemple, v1)

Refonte sur le moteur AquaTherm actuel (commit 47ea8b1) : **aucun fichier de code modifié** (`src/components`, `src/layouts`, `src/lib`, `src/pages`, `src/styles`, `scripts` identiques au gabarit).

Fichiers adaptés (données et ressources uniquement) : `src/content/client.json`, `preset-metier.json`, `interface.json`, `registre.json` ; `public/favicon.svg`, `public/images/photos/*`, `public/images/og-image.jpg` ; `package.json`, `package-lock.json`, `wrangler.jsonc` (nom `voltalpes-lyon-demo`) ; `docs/gabarit/CREDITS-PHOTOS.md`. Plan d'accès : image du gabarit supprimée, le bloc `Carte` disparaît (comportement prévu).

Points à connaître (sans modification de code) :
- Clés techniques conservées car lues par le code : `services.plomberie` / `services.chauffageClimatisation`, `pages.*`, `seo.*`, `avis[].famille`, `zones.marseille` (liste des arrondissements), `ui.footer.zonesMarseille`. Aucune n'est visible dans `dist/`. Idée d'amélioration : clés génériques `service1` / `service2`.
- Noms de photos : `accueil-plomberie`, `accueil-chauffage`, `plomberie-hero`, `chauffage-hero` renommés `accueil-electricite`, `accueil-bornes`, `electricite-hero`, `bornes-hero` (les chemins apparaissent dans le HTML ; garder les anciens noms aurait laissé « plomb »/« chauffage » dans `dist/`).
- `README.md`, `CLAUDE.md`, `AGENTS.md` et les autres documents de `docs/gabarit/` décrivent toujours AquaTherm (non publiés).
- Pas de photos de réalisations (`public/images/realisations/`) : aplats « Photo à venir » sur `/realisations`, page présente en démo seulement.
