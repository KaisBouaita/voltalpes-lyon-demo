# Écarts du gabarit constatés pour « VoltAlpes Lyon » (site fictif d'exemple, v1)

Mis à jour sur le moteur AquaTherm actuel (commit 1edccc0, thème piloté par les données). Fichiers de moteur identiques au gabarit (`src/components`, `src/lib`, `src/styles`, `scripts`, `src/layouts`), à une exception : `src/pages/favicon.svg.ts` dont le pictogramme éclair remplace la goutte (couleurs issues du thème).

Points à connaître (sans modification de code) :
- Clés techniques conservées car lues par le code : `services.plomberie` / `services.chauffageClimatisation`, `pages.*`, `seo.*`, `avis[].famille`, `zones.marseille` (liste des arrondissements), `ui.footer.zonesMarseille`. Aucune n'est visible dans `dist/`. Idée d'amélioration : clés génériques `service1` / `service2`.
- Noms de photos : `accueil-plomberie`, `accueil-chauffage`, `plomberie-hero`, `chauffage-hero` renommés `accueil-electricite`, `accueil-bornes`, `electricite-hero`, `bornes-hero` (les chemins apparaissent dans le HTML ; garder les anciens noms aurait laissé « plomb »/« chauffage » dans `dist/`).
- `README.md` et `CLAUDE.md` décrivent VoltAlpes ; `AGENTS.md` est générique (Astro) ; les autres documents de `docs/gabarit/` décrivent le gabarit (non publiés).
- Pas de photos de réalisations (`public/images/realisations/`) : aplats « Photo à venir » sur `/realisations`, page présente en démo seulement.


## Design « épuré clair » de l'accueil (branche design-epuree)

Écart de moteur avec le gabarit : `accueil/HeroEpure`, `accueil/ServicesCartes`, `accueil/Rassure`, variante `clair` de `accueil/Chiffres`, `data-design` dans `Layout.astro` et bloc associé dans `global.css`, police Manrope. Cartes choisies par `accueil.services.cartes`, jaune par `theme.surcharges` (`client.json`). À reporter dans le gabarit avant une mise à jour du moteur.

Le style est étendu à toutes les pages : `data-design="epure"` posé sans condition dans `Layout.astro`, nouveau composant `Pastille.astro`, prop `trait` de `Icone`, et restylage des composants de `sections/`. Dans le gabarit, prévoir de le rendre optionnel par donnée.
