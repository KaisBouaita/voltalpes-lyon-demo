# Contrat de données du gabarit

Ce document fixe **ce que le gabarit attend d'un client** pour produire un site, **ce qu'il a le
droit d'afficher** avec ces données, et **ce qu'il doit faire quand une donnée manque**. Il vaut
pour tout métier du bâtiment et toute ville de France.

Il ne décrit pas l'état actuel du code : il décrit la cible. Les écarts entre la cible et le code
d'AquaTherm Marseille sont listés au § 7 ; **rien n'est corrigé ici**.

| Convention | Signification |
| :-- | :-- |
| `clé` ✓ | La clé existe déjà dans `src/content/site.json` (même nom, même sens). |
| `clé` ✚ | Clé **à créer**. |
| `ancienne` → `nouvelle` | Clé existante **à renommer ou restructurer**. |
| **N0 / N1 / N2** | Niveau de données (§ 2). |
| **Q 1.1** | Question du `QUESTIONNAIRE-CLIENT.md` actuel. **Q 2.0+** : question à ajouter (§ 8). |
| **Sensible** | Affirmation soumise aux règles du § 4 et au registre du § 5. |

Documents liés : [`QUESTIONNAIRE-CLIENT.md`](QUESTIONNAIRE-CLIENT.md),
[`GENERIQUE-VS-CLIENT.md`](GENERIQUE-VS-CLIENT.md), [`PROPOSITIONS.md`](PROPOSITIONS.md),
[`NOUVEAU-CLIENT.md`](NOUVEAU-CLIENT.md), [`CHECKLIST-QUALITE.md`](CHECKLIST-QUALITE.md).

---

## 1. Principe directeur : pas de donnée, pas d'affirmation

> **On n'invente jamais** une ancienneté, une certification, une réalisation, un avis, un chiffre,
> un délai, une garantie ou une information commerciale. Ce qui n'a pas été fourni par le client
> (ou vérifié dans une source officielle) **n'est pas publié**.

Conséquences concrètes, valables pour tous les composants :

1. **Un champ facultatif absent fait disparaître l'élément correspondant** : la ligne, le bloc, la
   section, voire la page entière et ses liens (menu, pied de page, boutons, sitemap).
2. **Aucun texte de remplacement inventé.** Pas de « plus de 10 ans d'expérience », pas de
   « artisans certifiés », pas de « 4,9/5 », pas de « intervention en 2 h » par défaut.
3. **Seul texte de repli autorisé : une phrase construite uniquement à partir de données N0**
   (nom, métier, ville). Exemple : le `h1` de l'accueil devient « Plombier à Lyon » si aucun slogan
   n'est fourni. Ce n'est pas une affirmation nouvelle : le client nous a dit qu'il est plombier à
   Lyon.
4. **Le preset métier ne contient pas d'affirmations**, seulement des libellés d'interface, des
   icônes, un type schema.org et des **suggestions** (prestations, arguments, FAQ) que le client
   coche explicitement. Une suggestion non cochée n'est jamais publiée.
5. **Une promesse dépend de sa preuve.** Un texte qui s'appuie sur une donnée sensible
   (« notre qualification RGE vous permet… » dans une FAQ, « Artisans certifiés » dans les
   arguments) disparaît avec elle. Ces textes déclarent leur dépendance (`dependDe`, § 5).
6. **Pas d'emplacement « à venir » en production.** Les aplats « Photo à venir » et les mentions
   `[À compléter]` sont tolérés en mode `demo` uniquement (décision D6, § 9).
7. **Le doute bloque.** Une affirmation sensible au statut « à vérifier » n'est pas publiée, même
   en démonstration (décision D5).

---

## 2. Trois niveaux de données

### 2.1 Vue d'ensemble

| Niveau | Contenu | Recueil | Ce que le site peut publier |
| :-- | :-- | :-- | :-- |
| **N0 — minimum** | Nom de l'entreprise, métier, ville, téléphone, e-mail | 5 minutes (formulaire léger ou appel, § 8.2) | Un site d'**identification et de contact** : accueil court, page contact, formulaire de demande, pages légales. Aucune page métier détaillée, aucune preuve de sérieux. |
| **N1 — essentiel** | Services réels, zone d'intervention (communes, rayon), horaires, urgence, adresse, dirigeant, année de création, qualifications **avec justificatif**, délais réellement tenus, action principale | Questionnaire complet, ~30 min | Un **site vitrine complet sans éléments de réassurance invérifiables** : pages métiers, prestations, zones, horaires, plan d'accès, données structurées complètes. |
| **N2 — complet** | Histoire, citation, valeurs, effectif, avis réels, chiffres justifiés, certifications multiples, réalisations avec photos, photos d'équipe, identité visuelle (logo, couleurs, polices), FAQ et méthode propres, réseaux sociaux | Plusieurs échanges + fichiers | Le site tel qu'AquaTherm le montre : page entreprise, avis, chiffres, galerie de réalisations, charte du client. |

Le **bloc légal** (§ 2.5) est transversal : ce n'est pas un niveau de contenu mais une condition
de mise en ligne, quel que soit le niveau.

### 2.2 Niveau 0 : ce que le site publie

| Page | Contenu affiché | Masqué |
| :-- | :-- | :-- |
| `/` | En-tête (nom en texte, téléphone, bouton d'action), `h1` « {Métier} à {ville} », boutons appel + demande, bloc « Nous contacter » | Services, arguments, chiffres, avis, zones, bloc urgence, photo |
| `/contact` | Téléphone, e-mail, formulaire de rappel | Adresse, plan, horaires, zones |
| `/devis` | Formulaire de demande (types de projet : « Autre » seul, ou liste masquée) | — |
| `/devis/merci`, `/contact/merci` | Confirmation sans délai chiffré (« nous vous recontactons ») | Ligne d'urgence, bouton « Voir nos réalisations » |
| `/mentions-legales`, `/confidentialite` | Complètes **si le bloc légal est fourni** | — |
| `/entreprise`, pages métiers, `/realisations` | **Non générées** (ni dans le menu, ni dans le sitemap) | — |
| `<head>` | `title` / `description` issus des modèles SEO, JSON-LD réduit (`name`, `telephone`, `email`, `areaServed` = ville, `@type` du preset) | `foundingDate`, `founder`, `geo`, horaires, `contactPoint` |

### 2.3 Niveau 1 : ce que le site ajoute

- Pages métiers (une par famille de services déclarée), avec prestations et points.
- Section zones : ville, secteurs, communes, rayon, délais **s'ils sont déclarés**.
- Horaires (pied de page, contact, JSON-LD `openingHoursSpecification`).
- Adresse, plan d'accès (si l'adresse est publique et géolocalisée), JSON-LD `address` + `geo`.
- Bandeau et bloc urgence, `contactPoint` d'urgence **si le service existe et ses plages sont
  connues**.
- Surtitre « depuis {année} » si `anneeCreation` est fourni.
- Qualifications vérifiées (puces du pied de page, section certifications).
- Arguments **cochés et confirmés** par le client.

### 2.4 Niveau 2 : ce que le site ajoute

- Page `/entreprise` (histoire, citation, valeurs, effectif, photo du dirigeant).
- Avis (section accueil, pages métiers, réalisations), avec mention de collecte (§ 4.3).
- Bande de chiffres (si au moins 2 chiffres justifiés, décision D11).
- Page `/realisations` (si au moins 3 réalisations avec vraies photos, § 6).
- FAQ et méthode propres au client.
- Charte du client (logo, couleurs, polices), image de partage dédiée.

### 2.5 Bloc légal : condition de mise en ligne

| Donnée | Pourquoi | Bloquant en production |
| :-- | :-- | :-- |
| Raison sociale, forme juridique (+ capital pour une société) | Mentions légales (LCEN, art. 6) | Oui |
| SIRET + immatriculation (RCS, RM ou RNE : ville, numéro) | Mentions légales | Oui |
| Adresse du siège ou de domiciliation | Mentions légales, même si l'adresse n'est pas affichée ailleurs | Oui |
| Directeur de la publication | Mentions légales | Oui |
| Hébergeur (nom, adresse, téléphone) | Mentions légales — **donnée du gabarit**, pas du client | Oui |
| Médiateur de la consommation | Obligation d'information des consommateurs (C. conso., L. 612-1 et L. 616-1) | Oui si clientèle de particuliers |
| TVA intracommunautaire | Si assujetti | Non (masqué si absent) |
| Assurance décennale / RC pro (assureur, zone) | Recommandé sur le site, obligatoire sur devis et factures | Non (masqué si absent) |
| Durées de conservation, personnes ayant accès aux demandes | Politique de confidentialité (RGPD) | Non : le modèle par défaut s'applique, à faire valider |

> Ces obligations sont celles relevées pour un artisan ; elles **doivent être confirmées par un
> professionnel du droit** avant la première mise en ligne réelle. Le SIRET permet de pré-remplir
> raison sociale, forme, adresse du siège et dirigeant depuis l'annuaire officiel des entreprises,
> mais le client doit valider ces valeurs.

### 2.6 Seuil minimum de publication proposé

| Mode | Seuil |
| :-- | :-- |
| `demo` (maquette montrée au prospect, non indexée) | **N0 complet.** Le bloc légal peut contenir des `[À compléter]` visibles. Aucune affirmation sensible non vérifiée. |
| `production` (site réel) | **N0 complet + bloc légal complet + destinataire des formulaires testé + `PUBLIC_SITE_URL` renseignée.** Recommandé en plus : services (N1) et horaires, sans quoi le site reste une carte de visite d'une page. |

Recommandation : accepter un site N0 + légal en production (« carte de visite »), mais le vendre
et le présenter comme tel ; viser N1 pour un vrai site vitrine. Voir décision D1.

---

## 3. Tableau des champs

Colonnes : **Clé** (cible) · **Type** · **O/F** (obligatoire / facultatif) · **Niv.** ·
**Question** · **Utilisé par** · **Si absent**.

« Build » = le build échoue (validation, cf. `PROPOSITIONS.md` § 3.5). « Prod » = bloquant
seulement en mode `production`.

### 3.1 Entreprise et dirigeant

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `entreprise.nom` ✓ | texte | O | N0 | Q 1.1 | Header, Footer, `Layout` (`og:site_name`), JSON-LD `name`, `TexteLegal` `{nom}`, modèles SEO, sujets d'e-mail des formulaires | Build |
| `entreprise.nomAffiche` ✚ | `{ ligne1, ligne2? }` | F | N0 | Q 1.1 | Logo texte du Header et du Footer (aujourd'hui « AquaTherm » / « Marseille » en dur) | `entreprise.nom` sur une ligne |
| `entreprise.raisonSociale` ✚ | texte | O (prod) | légal | Q 8.1 | Mentions légales, confidentialité | `entreprise.nom` (si identique) — à confirmer |
| `entreprise.slogan` ✓ | texte | F | N1 | Q 1.2 | `h1` de l'accueil (`Hero`), JSON-LD `slogan` | `h1` = modèle « {Métier} à {ville} » ; `slogan` omis |
| `entreprise.accroche` ✓ | texte | F | N1 | Q 1.3 | Paragraphe du Hero d'accueil | Paragraphe masqué |
| `entreprise.descriptionCourte` ✓ | texte | F | N1 | Q 1.3 | Footer, JSON-LD `description` | Paragraphe masqué, `description` omis |
| `entreprise.descriptionLongue` ✓ | texte | F | N2 | Q 1.4 | `sections/Histoire` | Section Histoire masquée |
| `entreprise.anneeCreation` ✓ | entier (AAAA) | F | N1 | Q 1.5 | Surtitre du Hero, JSON-LD `foundingDate`, textes « depuis » | Surtitre sans « depuis », `foundingDate` omis. **Sensible** (§ 4.1) |
| `entreprise.fondateur` → `dirigeant` | objet | F | N1 | Q 1.6 | Histoire, JSON-LD `founder`, `TexteLegal` | Voir lignes suivantes |
| `dirigeant.nom` | texte | O (prod) | légal | Q 1.6, 8.5 | Directeur de la publication, responsable de traitement | Prod (mentions légales) |
| `dirigeant.role` | texte | F | N1 | Q 1.6 | Histoire, mentions légales | Rôle omis |
| `dirigeant.affichageAutorise` ✚ | booléen | O si nom | N1 | Q 1.6 | Histoire, JSON-LD `founder` | `false` : nom absent de la vitrine (reste dans les mentions légales) |
| `dirigeant.estFondateur` ✚ | booléen | F | N1 | Q 1.6 | JSON-LD `founder` (seulement si vrai) | `founder` omis |
| `dirigeant.experienceDepuis` ✚ | entier (AAAA) | F | N2 | Q 1.5b+ | Texte « X ans d'expérience » calculé au build | Rien n'est affiché. **Sensible**, distinct de `anneeCreation` |
| `dirigeant.citation` ✓ | texte exact | F | N2 | Q 1.7 | Histoire (`blockquote`) | Citation masquée |
| `dirigeant.photo` ✚ | photo (§ 6) | F | N2 | Q 7.1 | Histoire (aujourd'hui `pages.entreprise.histoire.photo`) | Mise en page sans photo. **Jamais générique** |
| `entreprise.effectif` ✓ | entier | F | N2 | Q 1.8 | JSON-LD `numberOfEmployees`, textes | Omis. **Sensible** |
| `entreprise.valeurs` ✓ | liste `{ titre, texte, icone }` | F | N2 | Q 1.9 | `/entreprise` (`Arguments`) | Section masquée |

### 3.2 Métier (preset)

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `metier.preset` ✚ | énum (`plombier`, `chauffagiste`, `plombier-chauffagiste`, `electricien`, `couvreur`, `serrurier`, `peintre`, `menuisier`, `macon`, `multiservice`…) | O | N0 | Q 2.0+ | Modèles SEO, type schema.org, jeu d'icônes, suggestions de prestations / arguments / FAQ, libellés par défaut | Build |
| `metier.libelle` ✚ | texte (« Plombier chauffagiste ») | F | N0 | Q 2.0+ | `{metier}` des modèles, `h1` de repli | Libellé du preset |
| `metier.secondaires` ✚ | liste de presets | F | N1 | Q 2.1 | Type schema.org multiple, suggestions | Aucun |
| `metier.clientele` ✚ | liste (`particuliers`, `professionnels`, `syndics`, `collectivites`) | F | N1 | Q 2.4 | Arguments, obligation médiateur (particuliers) | Considéré « particuliers » pour le légal (prudence) ; rien affiché |

Ce que contient un **preset** (fichier du gabarit, pas du client) : libellé, type(s) schema.org,
icônes, modèles SEO, libellés d'interface propres au métier (« Urgence plomberie »), et des
**catalogues de suggestions** (prestations, arguments, questions de FAQ) marqués
`suggestion: true`, jamais publiés sans coche du client.

| Preset | `@type` schema.org proposé |
| :-- | :-- |
| plombier | `Plumber` |
| chauffagiste, climaticien | `HVACBusiness` |
| plombier-chauffagiste | `["Plumber", "HVACBusiness"]` |
| électricien | `Electrician` |
| couvreur | `RoofingContractor` |
| serrurier | `Locksmith` |
| peintre | `HousePainter` |
| maçon, menuisier, multiservice | `GeneralContractor` (ou `HomeAndConstructionBusiness`) |

### 3.3 Ville(s) et zone d'intervention

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `zone.villePrincipale` ✚ | texte | O | N0 | Q 3.1 | `{ville}` des modèles SEO et des textes, `h1` de repli, JSON-LD `areaServed` | Build. Par défaut = `coordonnees.adresse.ville` si l'adresse est fournie |
| `ui.footer.zonesMarseille` → `zone.libelleVille` | texte (« Lyon, tous arrondissements ») | F | N1 | Q 3.1 | Footer, titre de bloc de `Zones` | `zone.villePrincipale` |
| `zones.marseille` → `zone.secteurs` | liste (quartiers, arrondissements) | F | N1 | Q 3.1 | `Zones` | Sous-bloc masqué |
| `zones.communes` → `zone.communes` | liste | F | N1 | Q 3.2 | `Zones`, Footer, JSON-LD `areaServed` | Bloc masqué ; `areaServed` = ville seule |
| `zone.rayonKm` ✚ | entier | F | N1 | Q 3.6+ | Phrase « dans un rayon de {rayon} km », JSON-LD `GeoCircle` (si `geo`) | Phrase et `GeoCircle` omis |
| `zones.intro` → `zone.intro` | texte | F | N1 | Q 3.1 | `Zones` | Phrase générée depuis ville + rayon, sinon masquée |
| `zones.delais` → `delais.urgence`, `delais.devis` | texte | F | N1 | Q 3.3, 3.4 | Hero (bloc urgence), `Zones` (aside « Nos délais »), FAQ | Ligne masquée ; aside masqué si les deux manquent. **Sensible** (promesse) |
| `delais.rappel` ✚ | texte (« sous 24 h ouvrées ») | F | N1 | Q 3.5 | `devis.intro`, `pages.devisMerci.texte`, `pages.contactMerci.texte`, `pages.contact.rappel.intro` | Texte sans délai (« nous vous recontactons ») |

Plusieurs villes : le contrat prévoit **une ville principale + des communes desservies**. Pas de
pages par ville sans contenu propre à chaque ville (décision D10).

### 3.4 Services

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `services.plomberie` / `services.chauffageClimatisation` → `services.familles[]` | liste | F | N1 | Q 2.1 | Accueil (`accueil/Services`), une page par famille, menu, filtres de la galerie, filtre des avis | Aucune page métier, section Services masquée, menu réduit |
| `familles[].cle` ✚ | identifiant ASCII | O | N1 | Q 2.1 | Liens avis / réalisations / page | — |
| `familles[].slug` ✚ | slug d'URL (`electricite`) | O | N1 | Q 2.1 | Route de la page métier | — |
| `familles[].titre`, `.intro` ✓ | texte | O / F | N1 | Q 2.1 | Accueil, page métier | Intro masquée |
| `familles[].photo` ✚ (aujourd'hui `accueil.services.photos.*`) | photo (§ 6) | F | N1 | Q 7.1 | Accueil | Carte sans photo |
| `familles[].page` ✚ (aujourd'hui `pages.plomberie`, `pages.chauffageClimatisation`) | objet `{ hero, prestations, methode?, faq?, avis?, ctaFinal }` | F | N1/N2 | Q 2.5, 2.6 | Page métier | Titres générés depuis les modèles ; méthode et FAQ masquées |
| `familles[].items[]` ✓ | liste | O si famille | N1 | Q 2.2 | `Prestations`, accueil, `devis.typesProjet` par défaut | Famille sans prestation = famille non publiée |
| `items[].slug` ✓ | slug | O | N1 | Q 2.2 | Ancre, liens | — |
| `items[].titre` ✓ | texte | O | N1 | Q 2.2 | Partout | — |
| `items[].description` ✓ | texte | F | N1 | Q 2.2 | `Prestations`, accueil | Titre seul |
| `items[].icone` ✓ | nom d'icône du jeu du preset | F | N1 | — | `Prestations`, accueil | Icône par défaut du preset |
| `items[].points` ✓ | liste de textes | F | N1 | Q 2.2 | `Prestations` | Liste masquée |
| `items[].photo` ✚ | photo (§ 6) | F | N2 | Q 7.1 | (futur) | Rien |
| `items[].prix` ✚ | texte (« à partir de … TTC ») | F | N2 | Q 2.7 | (futur, `PROPOSITIONS.md` § 2.5) | Rien. **Sensible** |
| `devis.typesProjet` ✓ | liste | F | N1 | Q 2.3 | `FormulaireDevis` | Titres des prestations + « Autre » ; liste masquée en N0 |
| `devis.typesLogement` ✓ | liste | F | N1 | Q 2.4 | **Aucun composant** aujourd'hui | — |
| `arguments` ✓ | liste `{ titre, texte, icone, dependDe? }` | F | N1 | Q 6.5 | `Arguments` (accueil, pages métiers) | Section masquée. Chaque argument est **sensible** (promesse) |

### 3.5 Coordonnées et horaires

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `coordonnees.telephone` ✓ | texte affiché | O | N0 | Q 5.3 | Header, Hero, CtaDevis, Coordonnees, Footer, JSON-LD | Build |
| `coordonnees.telephoneLien` ✓ | `+33…` | O | N0 | Q 5.3 | Liens `tel:` | À **calculer** depuis `telephone` (supprime une double saisie) |
| `coordonnees.email` ✓ | e-mail | O | N0 | Q 5.4 | Footer, Coordonnees, JSON-LD, `TexteLegal` | Build |
| `coordonnees.emailDevis` ✓ | e-mail | F | N1 | Q 5.5 | Coordonnees | Ligne masquée |
| `coordonnees.adresse` ✓ (`rue`, `codePostal`, `ville`, `region`, `pays`) | objet | O (prod, légal) | N1 | Q 5.1 | Footer, Coordonnees, JSON-LD `address`, `TexteLegal` `{adresse}` | Prod (siège requis par les mentions légales) |
| `coordonnees.adresse.publique` ✚ | booléen | F | N1 | Q 5.1 | Footer, Coordonnees, Carte, JSON-LD | `false` : seuls code postal et ville affichés, pas de plan, pas de `streetAddress` ; l'adresse reste dans les mentions légales |
| `coordonnees.geo` ✓ | `{ latitude, longitude }` | F | N1 | Q 5.1 | `Carte`, JSON-LD `geo`, `GeoCircle` | Carte masquée, `geo` omis |
| `pages.contact.carte` ✓ (`image`, `tuiles`, `description`, `acces`) | objet | F | N1 | Q 5.1, 5.2 | `Carte` | Carte masquée ; `acces` masqué. `attribution` et `attributionHref` restent **obligatoires** si la carte existe |
| `pages.contact.coordonnees.intro` ✓ | texte | F | N1 | Q 5.2 | Coordonnees | Masqué (aujourd'hui « boulevard Baille… ») |
| `coordonnees.horaires[]` ✓ (`jours`, `heures`, `joursSchema`, `ouverture`, `fermeture`) | liste | F | N1 | Q 4.1 | Footer, Coordonnees, JSON-LD `openingHoursSpecification` | Blocs horaires masqués, propriété omise |
| `coordonnees.fermetures` ✚ | liste `{ du, au, texte }` | F | N2 | Q 4.3 | (futur) mention sous les horaires | Rien |
| `coordonnees.reseaux[]` ✓ | `{ nom, url }` | F | N2 | Q 5.7 | **Aucun composant** aujourd'hui ; futur pied de page, JSON-LD `sameAs` | Rien ; une URL `#` est refusée au build |

### 3.6 Urgence

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `urgence.active` ✚ | booléen | F | N1 | Q 4.2 | Tous les éléments ci-dessous | `false` |
| `coordonnees.urgence`, `urgenceLien` → `urgence.telephone`, `urgence.telephoneLien` | texte | O si active | N1 | Q 4.2 | Header (bandeau), Hero (bloc), Coordonnees, `devis/merci`, `contact/merci`, JSON-LD `contactPoint` | Tout masqué : bandeau, bloc du Hero, ligne « Urgence », paragraphe des pages merci, `contactPoint` |
| `urgence.plages` ✚ | liste `{ joursSchema, ouverture, fermeture }` | O si active | N1 | Q 4.2 | Libellés (« 7j/7 » seulement si vrai), JSON-LD `hoursAvailable` | Urgence non publiée (on ne présume pas un 24 h/24) |
| `coordonnees.urgenceTexte` → `urgence.texte` | texte | F | N1 | Q 3.3, 4.2 | Hero, Footer, Coordonnees | Masqué. **Sensible** si délai chiffré |
| `ui.bandeauUrgence`, `ui.bandeauUrgenceCourt`, `accueil.hero.libelleNumeroUrgence`, `pages.contact.coordonnees.libelleUrgence` | texte | — | — | — | Libellés | Générés depuis `urgence.plages` + preset (« Urgence plomberie », « 7j/7 » seulement si les 7 jours sont couverts) |

### 3.7 Certifications et assurances

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `entreprise.certifications[]` ✓ (étendu) | liste | F | N1/N2 | Q 6.1 | `Certifications` (`/entreprise`), puces du Footer, arguments et FAQ dépendants | Section et puces masquées, textes dépendants retirés |
| `…nom` ✓ | texte (« RGE QualiPAC ») | O | | Q 6.1 | idem | — |
| `…organisme` ✚ | texte (« Qualit'EnR ») | O | | Q 6.1 | Section certifications | Non publiée |
| `…numero` ✚ | texte | O | | Q 6.1 | Section certifications | Non publiée |
| `…domaine` (← `description`) | texte | F | | Q 6.1 | Section certifications | Masqué |
| `…dateFin` ✚ | date AAAA-MM-JJ | O | | Q 6.1 | Filtrage au build | Non publiée ; expirée au build = non publiée |
| `…urlVerification` ✚ | URL (annuaire officiel) | F | | — | Lien « vérifier » (facultatif) | Pas de lien |
| `…ref` ✚ | id du registre (§ 5) | O | | — | Contrôle du statut | Non publiée |
| `entreprise.assurances` ✓ → `assurances.decennale`, `assurances.rcPro` | `{ assureur, adresse, zone, ref }` | F | N1 | Q 6.2 | `Certifications` (ligne bouclier), mentions légales, argument « Garantie décennale » | Ligne masquée, section légale « Assurance » masquée, argument retiré. **Sensible** |

### 3.8 Avis, chiffres, réalisations

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `avis[]` ✓ (étendu) | liste | F | N2 | Q 6.3 | `Avis` (accueil, pages métiers, réalisations) | Section masquée sur la page concernée (y compris quand le filtre par famille ne laisse rien) |
| `…auteur` ✓ | « Prénom I. » | O | | Q 6.3 | `Avis` | — |
| `…quartier` → `…commune` | texte | F | | Q 6.3 | `Avis` | Masqué |
| `…date` ✓ | AAAA-MM | O | | Q 6.3 | `Avis` | Non publié |
| `…source` ✚ | énum (`google`, `email`, `papier`, `sms`, `autre`) + `url?` | O | | Q 6.3 | `Avis` (mention de la source) | Non publié |
| `…consentement` ✚ | date | O | | Q 6.3 | Registre seulement | Non publié |
| `…service` ✓, `…famille` ✓ (→ clé de `services.familles`) | texte / clé | F | | Q 6.3 | `Avis` (filtre, légende) | Affiché sans filtre |
| `…note` ✓ | 1–5 | F | | Q 6.3 | Étoiles | Étoiles masquées (seulement si la source comporte une note) |
| `…texte` ✓ | texte exact | O | | Q 6.3 | `Avis` | — |
| `avis.mentionCollecte` ✚ (texte d'interface) | texte | O si avis | N2 | — | Sous la section `Avis` | Avis non publiés (§ 4.3) |
| `chiffres[]` ✓ (étendu `{ valeur, unite, libelle, ref, au }`) | liste | F | N2 | Q 6.4 | `accueil/Chiffres` (accueil, `/entreprise`) | Bande masquée. **Sensible** |
| `noteExterne` ✚ (remplace la note tirée de `chiffres`) | `{ valeur, nombreAvis, plateforme, url, date }` | F | N2 | Q 6.3+ | Hero (étoiles) | Ligne masquée. Jamais dans le JSON-LD |
| `realisations[]` ✓ (étendu `{ …, date, photo, accordClient, ref }`) | liste | F | N2 | Q 7.2 | `Galerie` (`/realisations`) | **Moins de 3 entrées avec photo réelle : page non générée**, retirée du menu, du sitemap et des boutons « Voir nos réalisations » des pages merci |
| `pages.realisations.galerie.categories` ✓ | liste `{ cle, label, icone }` | F | N2 | Q 7.2 | Filtres de la galerie | Générées depuis `services.familles` ; filtre masqué s'il n'y a qu'une catégorie |

### 3.9 Identité visuelle

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `identite.logo` ✚ | `{ src, srcSurFonce?, alt }` (SVG de préférence) | F | N2 | Q 7.4 | Header, Footer, `og-image` | Nom en texte (`entreprise.nomAffiche`) |
| `identite.couleurs` ✚ | `{ principale, accent, lien? }` (hex) | F | N2 | Q 7.4 | Tokens `@theme` (`nuit`, `appel`, `lien`, `focus`…) via un fichier de charte généré (`PROPOSITIONS.md` § 2.3) | Charte neutre du gabarit. Toute couleur doit passer le contrôle AA, sinon ajustée et signalée |
| `identite.polices` ✚ | `{ titre, texte }` choisies dans une liste fermée de polices auto-hébergées | F | N2 | Q 10.5+ | `--font-titre`, `--font-texte` | Archivo / Inter |
| `identite.favicon` ✚ | SVG | F | N2 | Q 7.4 | `public/favicon.svg` | Favicon généré (initiale + couleur principale) |
| `partage.image` ✓, `partage.imageAlt` ✓ | photo 1200 × 630 | F | N2 | Q 7.4 | `Layout` (`og:image`) | Balises `og:image` non émises (comportement actuel) |

### 3.10 SEO

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `seo.modeles` ✚ | `{ [page]: { title, description } }` avec jetons `{nom}`, `{metier}`, `{ville}`, `{famille}`, `{rayon}` | O (fourni par le preset) | N0 | — | `Layout` | Modèles du preset |
| `seo.<page>` ✓ | `{ title, description }` | F | N1 | Q 10.1 | `Layout` | Modèle appliqué. Une description ne peut citer qu'un fait présent dans les données |
| `schema.type` ✚ | `@type` ou liste | F | N0 | — | `DonneesStructurees` | Type du preset |
| `schema.areaServed` | dérivé | — | N1 | — | `DonneesStructurees` | Ville seule ; `GeoCircle` si `rayonKm` + `geo` |
| `donneesStructurees` (prop de `Layout`) | — | — | — | — | Accueil, contact | Propriétés omises une à une selon les absences ; jamais de `aggregateRating` |

Exemples de modèles (preset `electricien`) :

| Page | `title` | `description` |
| :-- | :-- | :-- |
| accueil | `{Métier} à {ville} — {nom}` | `{nom}, {metier} à {ville}. Contactez-nous au {telephone} ou demandez un devis en ligne.` |
| famille | `{famille} à {ville} — {nom}` | Première phrase de `famille.intro`, sinon `{famille} à {ville} et alentours.` |
| contact | `Contact — {nom}, {metier} à {ville}` | `Téléphone, e-mail{, horaires}{ et plan d'accès} de {nom}.` (segments entre accolades présents seulement si la donnée existe) |

### 3.11 Légal

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `entreprise.siret` ✓ | 14 chiffres | O (prod) | légal | Q 8.2 | Mentions légales `{siret}` | Prod |
| `entreprise.formeJuridique` ✓ (→ `forme` + `capital`) | texte / montant | O (prod) | légal | Q 8.1 | Mentions, confidentialité | Prod |
| `legal.immatriculation` ✚ | `{ registre: RCS \| RM \| RNE, ville?, numero }` | O (prod) | légal | Q 8.3 | Mentions légales (aujourd'hui « RCS Marseille » écrit dans le texte) | Prod |
| `legal.tva` ✚ | texte | F | légal | Q 8.4 | Mentions légales | Ligne masquée |
| `legal.directeurPublication` ✚ | texte | O (prod) | légal | Q 8.5 | Mentions légales | `dirigeant.nom` |
| `legal.mediateur` ✚ | `{ nom, adresse, url }` | O si particuliers | légal | Q 8.6 | Mentions légales | Prod |
| `legal.hebergeur` ✚ | `{ nom, adresse, telephone }` | O | légal | — (gabarit) | Mentions légales | Valeur par défaut du gabarit (Cloudflare), à vérifier |
| `legal.conservation` ✚ | textes | F | légal | Q 8.7 | Confidentialité | Modèle par défaut |
| `legal.miseAJour` ✚ | date | O (prod) | légal | — | Les deux pages légales | Prod |
| `legal.valide` ✚ | `{ par, date }` | O (prod) | légal | — | Masque l'encart « Modèle à adapter » | Encart affiché ; prod refusée |
| `legal.credits` | dérivé du registre d'images (§ 6) | — | — | Q 7.3 | Mentions légales, section Crédits | Généré |

### 3.12 Intégrations

| Donnée | Où | O/F | Question | Si absent |
| :-- | :-- | :-- | :-- | :-- |
| Clé Web3Forms **dédiée au client** | `PUBLIC_WEB3FORMS_ACCESS_KEY` (`.env` / hébergeur), jamais dans `site.json` | O | Q 5.6 | Build (déjà le cas) |
| Adresse qui reçoit les formulaires | Compte Web3Forms ; tracée dans le registre (pas dans le dépôt) | O | Q 5.6 | Prod : un envoi de test reçu est exigé |
| URL publique | `PUBLIC_SITE_URL` | O (prod) | Q 9.1 | Aujourd'hui `http://localhost:4321` silencieusement : devrait bloquer en prod |
| Domaine et titulaire | Registre (`domaine`, `titulaire`, `registrar`) | O (prod) | Q 9.1 | Site servi sur l'adresse de l'hébergeur |
| Mode | `PUBLIC_SITE_MODE` | F | — | `production` |

### 3.13 Objectifs du site

| Clé | Type | O/F | Niv. | Question | Utilisé par | Si absent |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `objectifs.actionPrincipale` ✚ | énum `appel` \| `devis` \| `rappel` | F | N0 | Q 11.1+ | Bouton du Header, ordre et variante des boutons du Hero, `CtaDevis` | Défaut du preset (`appel` pour serrurier/plombier avec urgence, `devis` sinon) |
| `objectifs.actionSecondaire` ✚ | même énum | F | N0 | Q 11.1+ | Second bouton | L'autre action disponible |
| `objectifs.pagesMasquees` ✚ | liste de pages | F | N1 | Q 11.2+ | Génération des pages, menu | Toutes les pages dont les données existent |

---

## 4. Règles sur les affirmations sensibles

| Affirmation | Règle d'affichage | Preuve exigée | Statut initial |
| :-- | :-- | :-- | :-- |
| Année de création de l'entreprise | Affichée seulement si fournie | Extrait SIRENE / Kbis (date de création de l'établissement ou de l'entreprise, à préciser) | à vérifier |
| Années d'expérience du dirigeant | Champ **distinct** (`dirigeant.experienceDepuis`), affiché seulement si fourni ; calculé au build | Déclaration écrite du client | déclaratif (voir D3) |
| Certification, qualification | Nom **et** numéro (ou justificatif) **et** statut `verifie` **et** date de fin future au moment du build | Attestation + vérification dans l'annuaire de l'organisme | à vérifier |
| Assurance décennale / RC pro | Affichée seulement avec attestation en cours | Attestation de l'assureur | à vérifier |
| Avis client | Réel, texte exact, auteur d'accord, date et source | Capture ou lien de la source + accord écrit | à vérifier |
| Chiffre (chantiers, clients, %) | Seulement si fourni **et** justifié, avec date de référence | Document du client (registre de factures, export logiciel…) | à vérifier |
| Note moyenne | Seulement depuis une plateforme externe, avec nombre d'avis, plateforme, date et lien ; jamais dans le JSON-LD | Lien public | à vérifier |
| Délai (urgence, devis, rappel) | Seulement s'il est réellement tenu, formulé tel que le client l'a validé | Confirmation écrite du client | déclaratif |
| Garantie, engagement (« prix annoncé = prix facturé ») | Seulement s'il est coché et confirmé | Confirmation écrite du client | déclaratif |
| Réalisation | Seulement avec de **vraies photos du client** et l'accord du client final | Photos originales + accord | à vérifier |
| Effectif | Seulement si fourni | Déclaration | déclaratif |

### 4.1 Ancienneté : deux champs distincts

- `entreprise.anneeCreation` : l'**entreprise** existe depuis… (« Depuis 2009 »).
- `dirigeant.experienceDepuis` : le **dirigeant** exerce le métier depuis… (« 20 ans
  d'expérience »).
- Ne jamais déduire l'un de l'autre : une entreprise créée en 2023 par un artisan qui exerce depuis
  2005 affiche « Entreprise créée en 2023 » et, seulement si fourni, « 20 ans de métier ».
- Les durées sont **calculées au build** à partir de l'année (et non saisies en dur comme
  aujourd'hui « 17 ans » dans `chiffres`), pour ne pas devenir fausses avec le temps.

### 4.2 Certifications et qualifications

- Affichées seulement si `nom` + `numero` (ou justificatif rattaché) existent **et** si l'entrée du
  registre est au statut `verifie`.
- Statut par défaut à la saisie : **« à vérifier avant publication »** (`a-verifier`), jamais
  publié dans cet état.
- `dateFin` dépassée au moment du build → non publiée, avertissement de build. Le site étant
  statique, une expiration ne prend effet qu'au build suivant : prévoir un rappel (décision D8).
- Les textes qui en dépendent (argument « Artisans certifiés », FAQ « Notre qualification RGE
  permet… », puces du pied de page) portent `dependDe: ["cert-…"]` et disparaissent avec elle.

### 4.3 Avis

- Uniquement des avis **réels**, au texte exact (corrections orthographiques mineures seulement,
  sans changement de sens), avec **accord de l'auteur**, **date** et **source**.
- Auteur sous la forme « Prénom I. » ; commune facultative ; jamais d'adresse précise.
- Afficher sous la section une **mention de collecte** (`avis.mentionCollecte`) : d'où viennent
  les avis, s'ils ont fait l'objet d'un contrôle, s'ils sont tous publiés ou sélectionnés. Cette
  information est exigée pour toute publication d'avis de consommateurs (C. conso., L. 111-7-2 et
  D. 111-17) — à faire confirmer.
- Pas de note moyenne calculée sur des avis sélectionnés ; pas d'`aggregateRating` dans le JSON-LD.
- Un avis repris d'une plateforme (Google…) : vérifier que ses conditions d'utilisation autorisent
  la reprise ; à défaut, publier un lien vers la plateforme plutôt que le texte.

### 4.4 Chiffres

- Seulement si fournis **et** justifiés ; chaque chiffre a une date de référence (`au`) et une
  entrée au registre.
- Pas de chiffre arrondi « vers le haut » ni de « plus de » non justifié.
- Bande masquée en dessous de 2 chiffres (décision D11).

### 4.5 Réalisations

- Seulement avec de **vraies photos du client** (§ 6), jamais de photo générique, jamais d'image
  générée par IA.
- Accord du client final pour la photo et pour la mention du lieu (commune ou quartier, jamais
  l'adresse).
- Section et page masquées en dessous de **3** réalisations avec photo réelle.

---

## 5. Registre des affirmations

### 5.1 Proposition

Un fichier **versionné dans le dépôt du client**, séparé du contenu :
`src/content/registre.json` (lu au build, **jamais affiché**). Chaque donnée sensible de
`site.json` porte un identifiant `ref` qui pointe vers une entrée du registre.

- Le registre ne contient **aucune pièce justificative** ni donnée personnelle superflue : il
  référence un emplacement dans le dossier client **hors dépôt** (décision D9).
- En mode `production`, le build refuse de publier une donnée sensible dont l'entrée est absente
  ou n'est pas au statut `verifie` (décision D4). En mode `demo`, il la masque et avertit.

### 5.2 Format d'une entrée

| Champ | Type | Exemple | Rôle |
| :-- | :-- | :-- | :-- |
| `id` | texte | `cert-qualipac` | Identifiant cité par `ref` dans `site.json` |
| `type` | énum | `certification`, `assurance`, `anciennete`, `experience`, `avis`, `chiffre`, `note-externe`, `delai`, `engagement`, `realisation`, `photo`, `legal`, `integration` | Règle applicable (§ 4) |
| `affirmation` | texte | « Qualification RGE QualiPAC n° … valable jusqu'au 2027-06-30 » | Ce qui est publié, en clair |
| `source` | énum | `questionnaire`, `appel`, `email`, `justificatif`, `annuaire-officiel`, `plateforme` | Origine de l'information |
| `sourceDetail` | texte | « Questionnaire du 2026-12-10, Q 6.1 » ; « Appel du 2026-12-11, noté par K. » | Traçabilité |
| `justificatif` | texte | `Dossier client/attestations/qualipac-2026.pdf` | Emplacement **hors dépôt** |
| `urlVerification` | URL | annuaire de l'organisme | Vérification rejouable |
| `recueilleLe` | date | `2026-12-10` | Date de la réponse du client |
| `verifieLe` | date | `2026-12-12` | Date de la vérification |
| `verifiePar` | texte | `Kais` | Qui a vérifié |
| `statut` | énum | `a-verifier`, `verifie`, `refuse`, `expire`, `retire` | Seul `verifie` est publiable |
| `valableJusquau` | date | `2027-06-30` | Expiration (certifications, assurances) |
| `validationClient` | `{ moyen, date }` | `{ "moyen": "email", "date": "2026-12-12" }` | Validation écrite du texte publié |
| `notes` | texte | | Libre |

### 5.3 Exemple

```json
{
  "entrees": [
    {
      "id": "cert-qualipac",
      "type": "certification",
      "affirmation": "RGE QualiPAC n° [numéro], valable jusqu'au 2027-06-30",
      "source": "justificatif",
      "sourceDetail": "Attestation envoyée par e-mail le 2026-12-10",
      "justificatif": "Dossier client/attestations/qualipac.pdf",
      "urlVerification": "[annuaire officiel de l'organisme]",
      "recueilleLe": "2026-12-10",
      "verifieLe": "2026-12-12",
      "verifiePar": "Kais",
      "statut": "verifie",
      "valableJusquau": "2027-06-30",
      "validationClient": { "moyen": "email", "date": "2026-12-12" }
    },
    {
      "id": "delai-devis",
      "type": "delai",
      "affirmation": "Devis sous 72 h après la visite",
      "source": "appel",
      "sourceDetail": "Appel du 2026-12-11, noté par Kais, reformulé et confirmé par e-mail",
      "recueilleLe": "2026-12-11",
      "statut": "a-verifier"
    }
  ]
}
```

Côté `site.json` : `{ "nom": "RGE QualiPAC", "organisme": "…", "numero": "…", "dateFin": "2027-06-30", "ref": "cert-qualipac" }`.

### 5.4 Alternatives écartées

| Option | Pourquoi pas |
| :-- | :-- |
| Champs `_source` directement dans `site.json` | Mélange contenu publié et preuve ; `site.json` devient illisible ; les sources se copient d'un client à l'autre par erreur. |
| Tableur hors dépôt seul | Non vérifiable au build ; se désynchronise du site. |
| Pointeurs JSON (`/entreprise/certifications/0`) au lieu d'identifiants | Cassés dès qu'on réordonne une liste. |

---

## 6. Politique d'images

### 6.1 Trois niveaux

| Niveau | Définition | Autorisé dans | Interdit dans |
| :-- | :-- | :-- | :-- |
| **A — Photos du client** | Prises par le client ou pour lui, droits cédés | Partout | — |
| **B — Photos génériques d'ambiance** | Banque d'images sous licence permettant l'usage commercial, marquées `origine: "generique"` | Héros des pages, cartes des familles de services, image de partage (avec logo) | **Réalisations**, **équipe / dirigeant / entreprise** (`entreprise-hero`, `entreprise-fondateur`, `dirigeant.photo`), toute image laissant croire à un chantier, un local, un véhicule ou une personne du client |
| **C — Sans photo** | Aucune image | Partout : la mise en page se resserre (le `Hero` sait déjà fonctionner sans `photo`) | — |

### 6.2 Règles

1. **Chaque image est décrite** par un objet photo commun :

   | Champ | Type | O/F | Rôle |
   | :-- | :-- | :-- | :-- |
   | `src` | chemin dans `public/` | O | Fichier |
   | `alt` | texte | O | Texte alternatif **descriptif et vrai** (pas de nom d'entreprise sur une image générique) ; vide (`""`) seulement pour une image purement décorative, déclarée comme telle |
   | `origine` | `client` \| `generique` | O | Contrôle des emplacements interdits |
   | `auteur` | texte | O | Crédits (mentions légales) |
   | `source` | URL ou « client » | O si générique | Traçabilité |
   | `licence` | texte (nom + URL) | O si générique | Traçabilité |
   | `personnesIdentifiables` | booléen | O | Si vrai : `accordImage` requis |
   | `accordImage` | `ref` registre | O si personnes | Droit à l'image |
   | `accordClientFinal` | `ref` registre | O pour une réalisation | Accord du propriétaire du lieu |

2. Une image `generique` placée dans une zone interdite **fait échouer le build**.
3. **Pas d'image générée par IA** pour un chantier, une réalisation, l'équipe, les locaux ou les
   véhicules. Pour l'ambiance : interdite aussi par défaut (décision D7).
4. **Réalisations** : section et page masquées tant qu'il y a **moins de 3** réalisations avec une
   photo `origine: "client"` présente dans `public/`.
5. **Résolution minimale** (largeur × hauteur, avant compression) :

   | Emplacement | Ratio affiché | Minimum |
   | :-- | :-- | :-- |
   | Héros (`aspect-[16/10]`) | 16:10 | 1600 × 1000 |
   | Familles de services (`aspect-[2/1]`) | 2:1 | 1400 × 700 |
   | Réalisations, Histoire (`aspect-[4/3]`) | 4:3 | 1200 × 900 |
   | Image de partage | 1,91:1 | 1200 × 630 exactement |
   | Logo | — | SVG, ou PNG ≥ 512 px de haut |

   En dessous : image refusée (mode C) plutôt qu'agrandie. Les photos des téléphones récents
   suffisent ; les captures d'écran de réseaux sociaux non.
6. **`alt` obligatoire** sur toute image informative, écrit pour la photo réelle (pas recopié de
   la démonstration).
7. **Aplat « Photo à venir »** : seulement en mode `demo` ; en production, une photo absente
   bascule en mode C (décision D6).
8. **Crédits** générés depuis les objets photo dans la section « Crédits » des mentions légales.

---

## 7. Écarts avec l'existant (constat mis à jour)

Constat initial du 2026-12-13 sur `2897abd` ; mis à jour sur `163fb6f` (+ jeton `{anneeCreation}`), après vérification dans le code. Les lignes de code citées sont indicatives (à re-vérifier avant d'agir).

### 7.0 Écarts résolus depuis le constat initial

| Écart initial | Résolution (commit) |
| :-- | :-- |
| Logo en dur (`Header`, `Footer`) | `entreprise.nomAffiche` + jeton `{nomCourt}` (`598a476`, `0ed67e4`) |
| `contactPoint` d'urgence toujours émis en JSON-LD (24 h/24) ; `foundingDate`, `founder`, `numberOfEmployees` avec `String(undefined)` | Émis seulement si renseignés ; urgence via `urgencePubliee` (`b2f6d0b`, `9ec8c2f`) |
| `@type: 'Plumber'` en dur | `site.schema.type` (repli `LocalBusiness`) — la clé existe, mais sa valeur dans `site.json` reste `Plumber` (donnée client, pas du code) |
| Nom et ville en dur dans les libellés (sujets d'e-mail, expéditeur, « Deux métiers » exclu, voir 7.2) | Jetons `{nom}`, `{nomCourt}`, `{ville}` via `src/lib/jetons.ts` (`0ed67e4`) |
| Ancienneté saisie deux fois (« 17 ans ») ; `String(undefined)` / « depuis undefined » | Chiffre `calcul: "anciennete"` calculé au build ; surtitre sans « depuis » si absent (`acf6534`) |
| Crédits de police « Fraunces » | Corrigés (Archivo et Inter) (`acf6534`) |
| Bandeau d'urgence, bloc urgence du Hero, lignes « Urgence 7j/7 », horaire « Urgences uniquement » toujours affichés | Conditionnés à `urgencePubliee` (`9ec8c2f`) |
| Éléments facultatifs affichés sans condition (citation, `emailDevis`, avis hors filtre, chiffres vides, certifications non vérifiées) | Masqués s'ils manquent ; certifications via `certificationsPubliees` ; seuil d'avis à 2 (`8f8954b`, `67bc758`) |
| `mentionFictive`, encart de démonstration, section « Site de démonstration » | Réservés au mode `demo` (`d3aa278`) |
| Arguments et FAQ affirmant urgence / RGE / décennale sans donnée | `dependDe` + variantes de repli, clés `urgence`, `certifications`, `anneeCreation`, `assurances` (`bc53d76`) |
| Aplat « Photo à venir » en production ; `width`/`height` fixes | Mode sans photo, dimensions selon le ratio (`66fe9bc`) |
| `/realisations` générée sans seuil | Absente en production sous 3 photos réelles ; navigation, pied de page, sitemap et pages merci dynamiques (`b5d16e1`) |
| « fondée en 2009 » / « depuis 2009 » en dur dans `descriptionCourte`, `descriptionLongue`, `pages.entreprise.hero.accroche`, `seo.entreprise.description` | Jeton `{anneeCreation}` (voir 7.1) |

### 7.1 Écarts réels restants

| Fichier | Constat | Cible |
| :-- | :-- | :-- |
| `src/content/site.json` (`entreprise.descriptionCourte` / `descriptionLongue`) | Le jeton `{anneeCreation}` est rempli, mais ces deux textes n'ont ni `dependDe` ni repli : sans `anneeCreation`, le jeton resterait visible. Ils citent aussi le fondateur et « douze techniciens » en dur | `dependDe` + repli, ou textes sans année ; effectif et fondateur en jetons ou conditionnés |
| `src/content/site.json` (`ui.footer.zonesMarseille`, utilisé par `Footer.astro` et `sections/Zones.astro`) | Clé nommée d'après la ville ; valeur `{ville}, tous arrondissements` : « tous arrondissements » n'est vrai que pour Paris, Lyon et Marseille | Clé neutre (`zone.libelleVille`) ; mention des arrondissements seulement si la ville en a |
| `src/content/site.json` (mentions légales, « RCS Marseille [À compléter] ») | Ville du registre en dur | `legal.immatriculation` |
| `src/components/Header.astro`, `Footer.astro` | Logo texte en deux lignes (`nomAffiche`) ; `{nomCourt}` désigne la 1ʳᵉ ligne du logo texte : sans, ou avec un logo image, il n'a pas de sens | Jeton `{nomCourt}` défini aussi pour un logo image (ex. nom sans forme juridique) |
| `public/favicon.svg` | Couleurs et goutte en dur | `identite.favicon` ou favicon généré |
| `src/styles/global.css` | Charte (valeurs) dans le CSS, hors configuration client | Fichier de charte généré depuis `identite` |
| `package.json` (`name`) | « aquatherm-marseille » | Nom du client |
| `src/components/accueil/Services.astro:30-31`, `sections/Avis.astro:12`, `src/pages/plomberie.astro`, `chauffage-climatisation.astro`, `navigation` de `site.json` | Deux familles `plomberie` / `chauffageClimatisation` câblées (pages, URL, clés, filtre d'avis, menu) | `services.familles[]`, route dynamique (`PROPOSITIONS.md` § 2.1) |
| `src/components/Icone.astro` | Jeu d'icônes plomberie / chauffage | Jeu par preset |
| `site.json` : `ui.bandeauUrgence` (« plomberie ou chauffage 7j/7 »), `accueil.hero.surtitre` (« Plombier chauffagiste à Marseille »), « Deux métiers complémentaires », catégories de galerie, `devis.typesProjet`, textes d'accueil avec « AquaTherm » | Métier, plage ou nom écrits en dur dans les libellés | Libellés générés (preset + `urgence.plages`) ou jetons |
| `site.json` : tous les `seo.*` (titre et description) et `partage.imageAlt` | Nom, ville, métier écrits à la main (seule l'année est tokenisée) | `seo.modeles` + surcharges |
| `site.json` : `zones.marseille`, `zones.intro` (« rayon de 30 km »), `pages.contact.coordonnees.intro` (boulevard Baille, métro) | Secteurs, rayon et accès en texte libre | `zone.secteurs`, `zone.rayonKm`, donnée client facultative |
| `src/components/DonneesStructurees.astro` | `areaServed` : ville + communes, pas de rayon | + `GeoCircle` si `rayonKm` |
| `src/components/sections/Hero.astro:10` | Note « 4,9/5 » cherchée dans `chiffres` par `unite === '/5'`, affichée avec 5 étoiles pleines | `noteExterne` sourcée, ou rien |

### 7.2 Structure des données (restant)

| Fichier | Constat | Cible |
| :-- | :-- | :-- |
| `site.json` : `entreprise.fondateur` | Suppose que le dirigeant est le fondateur | `dirigeant` + `estFondateur` |
| `site.json` : numéros | Chaque numéro saisi deux fois (affiché + `…Lien`) | Lien calculé |
| `site.json` : `ui.reseaux` | URL `#`, aucun composant ne les affiche | Validation d'URL ; affichage ou suppression |
| `site.json` : `devis.typesLogement` | Aucun composant ne l'utilise | Utiliser ou retirer |
| `site.json` : avis | Sans `source` ni `consentement` | § 3.8 |
| `site.json` : photos | Nommées par page, sans `origine`, `auteur`, `licence` ; crédits non générés | Objet photo du § 6.2 ; crédits générés |
| `site.json` : `entreprise.assurances` | Texte libre réinjecté dans les mentions légales | `assurances.decennale` / `rcPro` |
| `astro.config.mjs:16` | `site` retombe sur `http://localhost:4321` sans erreur, y compris en production | Erreur de build si production et URL absente |
| `site.json` | Mélange données client, textes du preset et libellés d'interface | Séparer `client.json`, preset et textes d'interface (décision D12) |

---

## 8. Propositions pour `QUESTIONNAIRE-CLIENT.md` (non appliquées)

### 8.1 Modifications du questionnaire complet

| # | Proposition |
| :-- | :-- |
| 1 | Ajouter en tête une **case par section « Je n'ai pas cette information / ne souhaite pas l'afficher »**, pour que l'absence soit une réponse explicite (et non un oubli). |
| 2 | Retirer l'astérisque de **1.5 (année de création)** : ce n'est pas indispensable pour démarrer ; le remplacer par la mention « justificatif : extrait SIRENE ou Kbis ». |
| 3 | Ajouter **1.5b+** : « Depuis quelle année exercez-vous ce métier (vous personnellement) ? » — distincte de 1.5. |
| 4 | Préciser **1.6** : dirigeant actuel, est-il le fondateur (oui / non), accepte-t-il que son nom et sa photo apparaissent ailleurs que dans les mentions légales. |
| 5 | Ajouter **2.0+** : « Votre métier principal » (liste fermée des presets) et « métiers secondaires ». |
| 6 | Transformer **2.2** en **liste de prestations du preset à cocher**, plus des lignes libres ; rien de non coché n'est publié. |
| 7 | Transformer **6.5** (garanties) en **liste d'engagements à cocher**, chacun avec « je le tiens systématiquement : oui / non ». |
| 8 | Préciser **3.1-3.2** : ville principale, secteurs, communes **et** ajouter **3.6+** « rayon d'intervention en km (facultatif) ». |
| 9 | Préciser **3.3-3.5** : « délai que vous tenez **dans 9 cas sur 10** » ; laisser vide = pas de délai affiché. |
| 10 | Scinder **4.2** : service d'urgence oui / non ; jours et heures exacts ; numéro ; délai réel. Ne plus parler de « 7j/7 » dans la question. |
| 11 | Ajouter à **5.1** : « Votre adresse peut-elle être affichée sur le site et sur un plan ? » (oui / ville seulement). |
| 12 | Ajouter à **5.6** : « Qui est titulaire de cette boîte ? » et prévoir un envoi de test avec accusé du client. |
| 13 | Compléter **6.1** par les colonnes **organisme, numéro, date de fin, attestation jointe (oui/non)** et la phrase « non affichée tant que nous ne l'avons pas vérifiée ». |
| 14 | Compléter **6.3** : **source** de chaque avis (Google, e-mail, papier…), lien, date, **accord écrit** de l'auteur ; question « Avez-vous une note moyenne sur une plateforme publique ? (lien) ». |
| 15 | Compléter **6.4** : pour chaque chiffre, « comment le justifiez-vous ? » et « à quelle date ». |
| 16 | Compléter **7.1-7.3** : pour chaque photo, auteur, personnes reconnaissables (accord), lieu ; accepter ou refuser des **photos génériques d'ambiance** (oui / non) ; rappeler « pas d'image générée par IA ». |
| 17 | Ajouter **7.5+** : résolution minimale (« photos originales, pas de captures d'écran ni de photos reçues par messagerie compressées »). |
| 18 | Ajouter **8.0+** : clientèle (particuliers / professionnels) — conditionne l'obligation de médiateur. Et à **8.3** : registre (RCS, RM, RNE). |
| 19 | Ajouter **10.5+** : préférence de police (parmi 3 propositions) et logo existant (fichier source). |
| 20 | Ajouter une section **11 « Objectif du site »** : **11.1+** « Que voulez-vous que le visiteur fasse en premier ? (vous appeler / demander un devis / être rappelé) » ; **11.2+** « Pages que vous ne voulez pas ». |
| 21 | Remplacer la colonne « Champ `site.json` » par les clés cibles de ce contrat et ajouter une colonne **« Si vide »** (ce qui disparaît). |
| 22 | Ajouter en fin de questionnaire : « Ces réponses seront consignées dans un registre ; chaque affirmation vous sera soumise par écrit avant publication. » |

### 8.2 Questionnaire léger en 5 champs (niveau 0)

Pour une maquette ou un premier contact. Tout le reste est facultatif et peut venir plus tard.

| # | Question | Clé |
| :-- | :-- | :-- |
| 1 | Nom de votre entreprise, tel qu'il doit apparaître | `entreprise.nom` |
| 2 | Votre métier principal (liste) | `metier.preset` |
| 3 | Votre ville | `zone.villePrincipale` |
| 4 | Le téléphone à afficher | `coordonnees.telephone` |
| 5 | L'e-mail à afficher **et** qui recevra les demandes (si c'est le même) | `coordonnees.email` + destinataire Web3Forms |

Phrase d'accompagnement : « Avec ces cinq informations, nous pouvons vous montrer une première
version. Rien d'autre ne sera inventé : pas d'avis, pas de chiffres, pas de certifications. »

Avant toute mise en production, le **bloc légal** (§ 2.5) reste à recueillir ; le SIRET seul
permet de préremplir une grande partie, à faire valider.

### 8.3 Canal par appel téléphonique

| Étape | Ce qu'on fait | Trace |
| :-- | :-- | :-- |
| 1. Préparer | Questionnaire léger ou complet ouvert ; pour un SIRET déjà connu, préremplir le bloc légal depuis l'annuaire officiel | — |
| 2. Annoncer | « Je note vos réponses ; je vous enverrai un récapitulatif écrit à valider. Rien n'est publié sans votre accord écrit. » | — |
| 3. Poser | Les questions dans l'ordre ; pour chaque affirmation sensible, demander la preuve (« pouvez-vous m'envoyer l'attestation ? ») | Notes horodatées |
| 4. Reformuler | Relire à voix haute chaque délai, engagement, chiffre tel qu'il sera publié | — |
| 5. Consigner | Saisir dans le registre : `source: "appel"`, `sourceDetail: "Appel du AAAA-MM-JJ, noté par …"`, `statut: "a-verifier"` | Registre |
| 6. Récapituler | Envoyer le jour même un e-mail récapitulatif (textes exacts à publier + pièces manquantes) | E-mail envoyé |
| 7. Valider | La réponse écrite du client fait passer `validationClient` ; les justificatifs reçus et contrôlés font passer `statut: "verifie"` | Registre |

Règle : **une affirmation recueillie uniquement à l'oral n'est jamais publiée** tant qu'elle n'a
pas été confirmée par écrit.

---

## 9. Questions ouvertes et décisions à prendre

| # | Question | Options | Recommandation |
| :-- | :-- | :-- | :-- |
| D1 | Seuil de mise en ligne en production | (a) N0 + légal ; (b) N1 + légal | **(a)**, présenté comme « site carte de visite » ; viser N1 pour le site vitrine vendu comme tel. |
| D2 | Le preset peut-il proposer des prestations, arguments et FAQ ? | (a) non, tout vient du client ; (b) suggestions à cocher | **(b)** : gain de temps énorme, sans affirmation tant que rien n'est coché. Les réponses de FAQ restent à valider une par une. |
| D3 | Les données « déclaratives » (expérience du dirigeant, délais, engagements, effectif) exigent-elles un justificatif ? | (a) justificatif ; (b) validation écrite du client suffit | **(b)** : validation écrite (e-mail) tracée au registre ; justificatif exigé seulement pour certifications, assurances, ancienneté de l'entreprise, chiffres, avis. |
| D4 | Le build doit-il échouer en production si une donnée sensible n'est pas `verifie` ? | (a) échec ; (b) masquage silencieux ; (c) masquage + avertissement | **(a)** en production (on corrige la donnée ou on la retire volontairement) ; **(c)** en `demo`. |
| D5 | Afficher des affirmations « à vérifier » dans une maquette `demo` ? | oui / non | **Non** : une maquette porte le vrai nom du prospect et peut circuler. |
| D6 | Aplats « Photo à venir » en production ? | oui / non | **Non** : mode sans photo en production, aplats en `demo` seulement. |
| D7 | Images générées par IA pour l'ambiance ? | autoriser / interdire | **Interdire** partout : règle simple, aucun risque de confusion avec un vrai chantier. |
| D8 | Expiration des certifications sur un site statique | (a) rappel manuel ; (b) rebuild planifié | **(a)** rappel au calendrier 1 mois avant `dateFin` + contrôle au build ; (b) plus tard si plusieurs clients. |
| D9 | Où stocker les justificatifs (attestations, accords d'avis, accords photo) ? | (a) dépôt Git ; (b) dossier client hors dépôt | **(b)** : données personnelles, rien dans Git ; le registre ne contient que la référence. Durée de conservation à fixer. |
| D10 | Plusieurs villes : pages par ville pour le référencement local ? | (a) non ; (b) oui | **(a)** tant qu'il n'y a pas de contenu réellement propre à chaque ville (pages répétitives = risque d'être vues comme des pages satellites). |
| D11 | Seuils d'affichage des listes | avis ≥ ?, chiffres ≥ ?, réalisations ≥ 3 | **Avis ≥ 2, chiffres ≥ 2, réalisations ≥ 3** (photos réelles). |
| D12 | Séparer `site.json` en `client.json` (ce contrat) + preset métier + textes d'interface ? | oui / non / plus tard | **Oui — fait** (`client.json`, `preset-metier.json`, `interface.json`, fusionnés par `src/lib/site.ts`, mêmes clés), en même temps que `PROPOSITIONS.md` § 1.2 (modèle vide) : c'est ce qui sépare réellement moteur et configuration. |
| D13 | Note moyenne d'une plateforme externe dans le Hero ? | autoriser sourcée / interdire | **Autoriser** seulement avec plateforme, nombre d'avis, date et lien ; jamais dans le JSON-LD. |
| D14 | Qui crée et détient le compte Web3Forms et le domaine ? | Kais / le client | **Le client est titulaire** (domaine et boîte de réception à son nom) ; Kais peut créer le compte avec l'adresse du client, accès documentés au registre. |
| D15 | Validation juridique des pages légales et des obligations du § 2.5 et § 4.3 | maintenant / au premier vrai client | **Avant le premier vrai client**, une fois, sur le modèle ; puis seulement les champs variables par client. |
| D16 | Action principale par défaut | appel / devis | **Selon preset** : `appel` si urgence active (plombier, serrurier), `devis` sinon. |
| D17 | Adresse non publique (artisan domicilié chez lui) | autoriser / non | **Autoriser** : ville seule sur le site, sans plan ; l'adresse de siège ou de domiciliation reste dans les mentions légales (à confirmer juridiquement). |

---

## Résumé

1. Principe : pas de donnée, pas d'affirmation ; un champ absent fait disparaître son élément, seul repli permis = phrases construites depuis nom, métier, ville.
2. Niveaux : N0 (5 champs) = carte de visite ; N1 = vitrine complète sans réassurance invérifiable ; N2 = avis, chiffres, réalisations, charte.
3. Mise en ligne : N0 + bloc légal + formulaires testés + URL ; `demo` tolère les `[À compléter]` mais jamais d'affirmation non vérifiée.
4. Tableau des champs : clés existantes, à créer (`metier`, `zone`, `urgence`, `services.familles`, `legal`, `identite`, `objectifs`, `seo.modeles`) et comportement si absent.
5. Sensibles : création ≠ expérience du dirigeant ; certifications = nom + numéro + vérification + date ; avis sourcés, consentis, avec mention de collecte.
6. Registre `registre.json` (identifiants `ref`, source, vérification, statut), justificatifs hors dépôt.
7. Images : client / générique marquée (interdite en réalisations et équipe) / sans photo ; pas d'IA ; réalisations masquées sous 3 vraies photos.
8. Écarts : la plupart des affirmations câblées sont résolues (urgence, ancienneté, mode sans photo, réalisations) ; restent les familles de métier câblées, les textes `seo.*` et d'accueil en dur, la ville dans quelques clés (§ 7).
9. Questionnaire : 22 modifications, version légère en 5 champs, procédure d'appel avec validation écrite.
10. Décisions ouvertes pour Kais : D1 à D17 (seuil, preset à cocher, build bloquant, IA, villes, titulaire des comptes, validation juridique…).
