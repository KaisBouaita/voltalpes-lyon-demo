# Questionnaire client (v1)

Aligné sur [`CONTRAT-DE-DONNEES.md`](CONTRAT-DE-DONNEES.md) (§ 2 niveaux, § 3 champs, § 4 affirmations
sensibles, § 5 registre, § 6 images, § 8 propositions, décisions D1-D17).

| Partie | Pour qui | Durée | Donne |
| :-- | :-- | :-- | :-- |
| **A. Questionnaire léger** | Le client, par écrit ou au téléphone | 3 minutes | Niveau **N0** : une première version (maquette) |
| **B. Fiche complète** | Appel ou second envoi | ~30 min + pièces | **N1**, **N2** et **bloc légal** : le site réel |
| Préremplissage par sources publiques | Nous, avant l'appel | 10 min | Bloc légal prérempli, **à faire valider** |
| Textes à envoyer au client | Nous | — | Messages prêts à copier |

**Convention des clés.** `clé` ✓ = existe dans `src/content/*.json` (ancien `site.json`, scindé en client / preset-metier / interface : mêmes chemins) (vérifié sur `79ec0b8`).
`clé` ✚ = **à créer** (cible du contrat, pas encore dans `site.json`). Quand une clé cible remplace
une clé existante, l'ancienne est indiquée entre parenthèses (« ← »). Les clés de la partie B sont
destinées à la personne qui construit le site ; **elles ne figurent pas dans la version envoyée au
client** (voir « Textes à envoyer »).

> **Principe (à dire au client).** Pas de donnée, pas d'affirmation : nous n'inventons ni avis, ni
> chiffre, ni certification, ni ancienneté, ni délai. Ce que vous ne fournissez pas n'est pas
> publié, et la section correspondante disparaît du site.

---

## A. Questionnaire léger : 5 champs (niveau N0)

Pour une maquette ou un premier contact. Tout le reste est facultatif et peut venir plus tard.

| # | Question | Clé | Si absent |
| :-- | :-- | :-- | :-- |
| A1 | Nom de votre entreprise, tel qu'il doit apparaître sur le site | `entreprise.nom` ✓ | Pas de site (bloquant) |
| A2 | Votre métier principal (à choisir dans une liste : plombier, chauffagiste, électricien, couvreur, serrurier, peintre, menuisier, maçon, multiservice…) | `metier.preset` ✚ (libellé libre : `metier.libelle` ✚) | Pas de site (bloquant) |
| A3 | Votre ville | `zone.villePrincipale` ✓ | Pas de site (bloquant) ; par défaut = ville de l'adresse si elle est fournie |
| A4 | Le téléphone à afficher | `coordonnees.telephone` ✓ (`telephoneLien` ✓ : à calculer, ne pas le demander) | Pas de site (bloquant) |
| A5 | L'e-mail à afficher, et celui qui recevra les demandes si c'est le même | `coordonnees.email` ✓ + destinataire du formulaire (compte Web3Forms, hors `site.json`) | Pas de site (bloquant) |

**Phrase d'accompagnement.** « Avec ces cinq informations, nous pouvons vous montrer une première
version. Rien d'autre ne sera inventé : pas d'avis, pas de chiffres, pas de certifications. »

**Ce que donne le N0** (contrat § 2.2) : accueil court (`h1` « {Métier} à {ville} », boutons appel et
demande), page contact avec formulaire de rappel, page devis, pages légales, JSON-LD réduit. Pas de
pages métiers, de preuves de sérieux, de photos ni de plan.

**Par téléphone.** Poser les cinq questions dans l'ordre, relire les réponses à voix haute, puis
envoyer le jour même un e-mail récapitulatif (voir « Textes à envoyer », message 3).

**Avant toute mise en production**, le bloc légal (partie B, section L) reste à recueillir. En
`demo`, il peut rester en `[À compléter]` visible ; jamais en production.

---

## B. Fiche complète (appel ou second envoi)

### Comment lire les tableaux

| Colonne | Sens |
| :-- | :-- |
| **O / F** | **O** obligatoire pour le niveau visé ; **F** facultatif. « O (prod) » : bloquant seulement en production. |
| **Si absent** | Ce qui disparaît du site (« pas de donnée, pas d'affirmation »). Un champ vide n'est jamais remplacé par un texte inventé ; le seul repli permis est une phrase construite depuis le nom, le métier et la ville. |
| **Justificatif** | Pièce à joindre ou preuve à fournir. Rangée **hors dépôt** (dossier client), jamais dans Git (D9). |
| ⚠ **Sensible** | Affirmation soumise au registre (`registre.json`, contrat § 5) : publiée seulement au statut `verifie`. |

**Case par section** (modification n° 1 du contrat) : en tête de chaque section, le client peut cocher
☐ **« Je n'ai pas cette information / je ne souhaite pas l'afficher »**. L'absence est alors une
réponse explicite et non un oubli.

**Règle d'or de l'appel.** Une affirmation recueillie uniquement à l'oral n'est **jamais publiée**
tant qu'elle n'a pas été confirmée par écrit (e-mail du client reprenant le texte exact).

---

### N1 — Essentiel (site vitrine complet, sans réassurance invérifiable)

#### 1. Identité et dirigeant

☐ Je n'ai pas cette information / ne souhaite pas l'afficher

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 1.1 | Le nom en deux lignes du logo texte, si vous le souhaitez (ex. « AquaTherm » / « Marseille ») | `entreprise.nomAffiche` ✓ (`ligne1`, `ligne2`) | F | Nom sur une ligne | — |
| 1.2 | En une phrase, comment présentez-vous votre activité ? | `entreprise.slogan` ✓ | F | `h1` = « {Métier} à {ville} » | — |
| 1.3 | Qu'est-ce qui vous distingue, en deux ou trois phrases ? (uniquement des faits que vous pouvez tenir) | `entreprise.accroche` ✓, `entreprise.descriptionCourte` ✓ | F | Paragraphes masqués | Confirmation écrite du texte |
| 1.4 | **Année de création de l'entreprise** ⚠ | `entreprise.anneeCreation` ✓ | F | Pas de « depuis… », pas de `foundingDate` | **Extrait SIRENE ou Kbis** (date de création) |
| 1.5 | Dirigeant actuel : nom, rôle ; est-il le fondateur (oui / non) ? | `dirigeant.nom` ✚, `dirigeant.role` ✚, `dirigeant.estFondateur` ✚ (← `entreprise.fondateur.nom`, `.role`) | F (nom O en prod, voir L) | Vitrine sans dirigeant ; nom conservé dans les mentions légales | — |
| 1.6 | Acceptez-vous que son **nom et sa photo** apparaissent ailleurs que dans les mentions légales ? (oui / non) | `dirigeant.affichageAutorise` ✚ | O si un nom est fourni | `false` : nom absent de la vitrine | Réponse écrite |

> **Ne jamais confondre** (contrat § 4.1) : l'année de création de **l'entreprise** (1.4) et
> l'ancienneté du **dirigeant dans le métier** (2.3 ci-dessous) sont deux champs distincts. On ne
> déduit jamais l'un de l'autre.

#### 2. Métiers et services

☐ Je n'ai pas cette information / ne souhaite pas l'afficher

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 2.1 | Métiers secondaires, le cas échéant (même liste que A2) | `metier.secondaires` ✚ | F | Aucun | — |
| 2.2 | **Prestations** : cochez dans la liste proposée pour votre métier celles que vous réalisez vraiment, et ajoutez les vôtres (titre, une phrase, 2-3 détails). **Rien de non coché n'est publié.** | `services.familles[].items[]` ✚ (← `services.plomberie.items`, `services.chauffageClimatisation.items` ✓ : `slug`, `titre`, `description`, `icone`, `points`) | O pour N1 | Aucune page métier, section Services masquée, menu réduit | — |
| 2.3 | **Depuis quelle année exercez-vous ce métier (vous personnellement) ?** ⚠ | `dirigeant.experienceDepuis` ✚ | F (N2) | Aucune mention d'expérience | Déclaration écrite du client (D3) |
| 2.4 | Clientèle : particuliers, professionnels, syndics, collectivités | `metier.clientele` ✚ | F | Traité comme « particuliers » pour le légal (prudence) ; rien d'affiché | — |
| 2.5 | Types de demande à proposer dans le formulaire de devis | `devis.typesProjet` ✓ | F | Titres des prestations + « Autre » ; liste masquée en N0 | — |
| 2.6 | Types de logement concernés (maison, appartement…) | `devis.typesLogement` ✓ | F | Aucun effet aujourd'hui (aucun composant ne l'utilise) | — |
| 2.7 | **Engagements** : cochez ceux que vous tenez **systématiquement** (liste proposée : devis gratuit, propreté du chantier, respect des horaires…). Pour chacun : « je le tiens toujours : oui / non ». | `arguments` ✓ (`titre`, `texte`, `icone`, `dependDe?`) | F | Section masquée ; tout engagement non coché est retiré. ⚠ Sensible (promesse) | Confirmation écrite de chaque engagement |

#### 3. Zone d'intervention et délais

☐ Je n'ai pas cette information / ne souhaite pas l'afficher

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 3.1 | Quartiers, arrondissements ou secteurs de votre ville où vous intervenez | `zone.secteurs` ✚ (← `zones.marseille` ✓) | F | Sous-bloc masqué | — |
| 3.2 | **Communes alentour** où vous intervenez réellement | `zone.communes` ✚ (← `zones.communes` ✓) | F | Bloc masqué ; zone = ville seule | — |
| 3.3 | Rayon d'intervention en km | `zone.rayonKm` ✚ | F | Phrase « dans un rayon de… » omise | — |
| 3.4 | **Délai d'urgence** que vous tenez dans 9 cas sur 10 (laisser vide = aucun délai affiché) ⚠ | `delais.urgence` ✚ (← `zones.delais.urgence` ✓) | F | Ligne masquée | Confirmation écrite (D3) |
| 3.5 | **Délai de visite et de remise du devis** que vous tenez dans 9 cas sur 10 ⚠ | `delais.devis` ✚ (← `zones.delais.devis` ✓) | F | Ligne masquée ; encart « Nos délais » masqué si 3.4 et 3.5 sont vides | Confirmation écrite (D3) |
| 3.6 | **Délai de rappel** après une demande en ligne (ex. « sous 24 h ouvrées ») ⚠ | `delais.rappel` ✚ | F | Pages de confirmation sans délai (« nous vous recontactons ») | Confirmation écrite (D3) |

#### 4. Horaires et urgence

☐ Je n'ai pas cette information / ne souhaite pas l'afficher

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 4.1 | Horaires d'ouverture, jour par jour | `coordonnees.horaires` ✓ (`jours`, `heures`, `joursSchema`, `ouverture`, `fermeture`) | O pour N1 | Blocs horaires et `openingHoursSpecification` omis | — |
| 4.2 | Assurez-vous un **service d'urgence** ? (oui / non) | `urgence.active` ✓ | F | `false` : aucun bandeau, bloc ni ligne d'urgence | — |
| 4.3 | Si oui : jours et heures **exacts** de l'urgence | `urgence.plages` ✓ | O si 4.2 = oui | Urgence non publiée (on ne présume jamais un 24 h/24) | Confirmation écrite |
| 4.4 | Si oui : numéro d'urgence | `urgence.telephone` ✓, `urgence.telephoneLien` ✓ (à calculer) | O si 4.2 = oui | Urgence non publiée | — |
| 4.5 | Si oui : texte d'urgence, **sans délai chiffré** sauf s'il est tenu ⚠ | `urgence.texte` ✚ (← `coordonnees.urgenceTexte` ✓) | F | Masqué | Confirmation écrite si délai chiffré |
| 4.6 | Congés annuels ou fermetures à signaler (dates) | `coordonnees.fermetures` ✚ | F | Rien | — |

> La question ne mentionne jamais « 7j/7 » : le libellé est généré **seulement** si les plages
> couvrent les sept jours.

#### 5. Coordonnées et réception des demandes

☐ Je n'ai pas cette information / ne souhaite pas l'afficher

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 5.1 | Adresse du siège ou de l'atelier | `coordonnees.adresse` ✓ (`rue`, `codePostal`, `ville`, `region`, `pays`) | O (prod, légal) | Bloquant en production (mentions légales) | Extrait SIRENE ou Kbis |
| 5.2 | Cette adresse peut-elle être affichée sur le site **et sur un plan** ? (oui / ville seulement) | `coordonnees.adresse.publique` ✚ | O si adresse | `false` : code postal et ville seuls, pas de plan ; l'adresse reste dans les mentions légales (D17) | Réponse écrite |
| 5.3 | Comment venir : transports, stationnement (si plan) | `pages.contact.carte.acces` ✓ | F | Masqué | — |
| 5.4 | E-mail dédié aux devis, si différent | `coordonnees.emailDevis` ✓ | F | Ligne masquée | — |
| 5.5 | **Adresse e-mail qui reçoit les formulaires** et **titulaire** de cette boîte (vous ou nous ?) | Compte Web3Forms + `PUBLIC_WEB3FORMS_ACCESS_KEY` (hors `site.json`, jamais dans le dépôt) | O | Bloquant (prod : un envoi de test reçu et confirmé par le client est exigé) | Accusé du client sur l'envoi de test (D14) |
| 5.6 | Pages réseaux sociaux (Facebook, Instagram, fiche Google…) | `coordonnees.reseaux` ✓ (`nom`, `url`) | F | Rien (une URL `#` est refusée) | — |

> Latitude et longitude (`coordonnees.geo` ✓), tuiles de la carte et attribution OSM sont fixées par
> nous (voir `CLAUDE.md`, « Plan d'accès ») ; ne pas les demander au client.

#### 6. Qualifications et assurances ⚠

☐ Je n'ai pas cette information / ne souhaite pas l'afficher

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 6.1 | **Qualifications / certifications en cours de validité** (RGE, Qualibat, Qualigaz, QualiPAC…) : intitulé, **organisme**, **numéro**, **date de fin**. *Non affichée tant que nous ne l'avons pas vérifiée.* | `entreprise.certifications[]` ✓ (`nom`, `numero`, `dateFin` ✓ ; `organisme`, `ref`, `urlVerification` ✚ ; `domaine` ← `description`) | F | Section, puces du pied de page et textes dépendants (`dependDe`) retirés. Une certification sans organisme, numéro, date de fin ou `ref` n'est pas publiée ; expirée au build : non publiée | **Attestation en cours de validité** + vérification dans l'annuaire de l'organisme ; statut `verifie` au registre |
| 6.2 | **Assurance décennale** : assureur, adresse, zone couverte | `assurances.decennale` ✚ (`assureur`, `adresse`, `zone`, `ref`) (← `entreprise.assurances` ✓, texte libre) | F (N1) | Ligne masquée, argument « Garantie décennale » retiré, section légale masquée | **Attestation de l'assureur en cours** |
| 6.3 | **Responsabilité civile professionnelle** : mêmes informations | `assurances.rcPro` ✚ | F (N1) | Idem | **Attestation de l'assureur en cours** |

#### 7. Photos (niveau N1)

☐ Je n'ai pas cette information / ne souhaite pas l'afficher

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 7.1 | Photo pour chaque famille de métier (page d'accueil) : photo **originale** de vos travaux ou de votre équipe | `services.familles[].photo` ✚ (← `accueil.services.photos` ✓) | F | Carte sans photo ; jamais d'aplat « Photo à venir » en production (D6) | Auteur, droits |
| 7.2 | **Acceptez-vous des photos génériques d'ambiance** (banque d'images sous licence, marquées comme telles) pour les bandeaux de page ? (oui / non) | `origine: "generique"` dans l'objet photo (contrat § 6.2) | F | « Non » ou pas de réponse : pages sans photo | Réponse écrite |

Règles images à rappeler : **jamais** de photo générique pour les réalisations, l'équipe, le dirigeant
ou les locaux ; **jamais** d'image générée par IA (D7) ; photos originales, pas de captures d'écran ni
de photos compressées par messagerie (minimums au contrat § 6.2 : héros 1600 × 1000, familles
1400 × 700, réalisations et histoire 1200 × 900).

---

### N2 — Complet (histoire, preuves sociales, charte du client)

#### 8. Histoire et valeurs

☐ Je n'ai pas cette information / ne souhaite pas l'afficher

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 8.1 | Votre histoire : création, parcours, évolution | `entreprise.descriptionLongue` ✓ | F | Page `/entreprise` sans section Histoire | Confirmation écrite |
| 8.2 | Une phrase de vous que nous pouvons **citer** (texte exact) | `dirigeant.citation` ✚ (← `entreprise.fondateur.citation` ✓) | F | Citation masquée | Validation du texte exact |
| 8.3 | Nombre de personnes dans l'équipe (à afficher ou non) ⚠ | `entreprise.effectif` ✓ | F | Omis | Déclaration écrite |
| 8.4 | Trois valeurs ou engagements qui vous tiennent à cœur | `entreprise.valeurs` ✓ (`titre`, `texte`, `icone`) | F | Section masquée | — |
| 8.5 | Étapes d'un chantier chez vous | `services.familles[].page.methode` ✚ (← `pages.plomberie.methode` ✓, `pages.chauffageClimatisation.methode` ✓) | F | Section masquée | — |
| 8.6 | Questions fréquentes de vos clients **avec vos réponses** (chaque réponse est validée une par une) | `services.familles[].page.faq` ✚ (← `pages.plomberie.faq` ✓, `pages.chauffageClimatisation.faq` ✓) | F | Section masquée ; une réponse qui s'appuie sur une donnée absente (RGE, urgence…) est retirée | Validation écrite |
| 8.7 | **Tarifs indicatifs** : souhaitez-vous en afficher ? lesquels, TTC, à quelles conditions ? Sinon : seulement « devis gratuit ». ⚠ | `items[].prix` ✚ | F | Aucun prix affiché | Confirmation écrite de chaque tarif |

#### 9. Avis clients ⚠

☐ Je n'ai pas d'avis à publier

Seuls des avis **réels**, au texte exact, sont publiés (corrections d'orthographe mineures, sans
changement de sens), avec une **mention de collecte** sous la section. Seuil : au moins **2 avis**
(D11). Aucune note moyenne n'est calculée, aucun `aggregateRating` n'est émis.

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 9.1 | Pour chaque avis : **texte exact**, auteur sous la forme « Prénom I. », date (AAAA-MM), prestation | `avis[]` ✓ (`texte`, `auteur`, `date`, `service`, `famille`, `note`) | F | Avis non publié (section masquée sous 2 avis) | — |
| 9.2 | Commune de l'auteur (jamais d'adresse précise) | `avis[].commune` ✚ (← `quartier` ✓) | F | Masquée | — |
| 9.3 | **Source** de chaque avis : Google, e-mail, papier, SMS, autre + lien si public | `avis[].source` ✚ (`url?`) | O par avis | Avis non publié | Lien ou capture de la source |
| 9.4 | **Accord écrit de l'auteur** et sa date | `avis[].consentement` ✚ (date ; registre seulement, non affiché) | O par avis | Avis non publié | **Accord écrit de l'auteur** |
| 9.5 | Comment avez-vous recueilli ces avis ? Sont-ils tous publiés ou sélectionnés ? Contrôlés ? | `avis.mentionCollecte` ✚ | O si avis | Avis non publiés | Réponse écrite (C. conso., L. 111-7-2 : à faire confirmer) |
| 9.6 | Avez-vous une **note moyenne sur une plateforme publique** ? (note, nombre d'avis, plateforme, date, lien) | `noteExterne` ✚ (`valeur`, `nombreAvis`, `plateforme`, `url`, `date`) | F | Ligne d'étoiles masquée ; jamais dans le JSON-LD (D13) | **Lien public** |

Un avis repris d'une plateforme : nous vérifions que ses conditions d'utilisation autorisent la
reprise ; sinon nous publions un lien vers la plateforme plutôt que le texte.

#### 10. Chiffres ⚠

☐ Je n'ai pas de chiffre justifiable

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 10.1 | Chiffres que vous pouvez **justifier** (chantiers réalisés, clients…) : valeur, unité, libellé, **comment vous le justifiez**, **à quelle date** | `chiffres[]` ✓ (`valeur`, `unite`, `libelle`) + `ref`, `au` ✚ | F | Bande masquée ; **au moins 2 chiffres justifiés** sinon rien (D11). Pas de « plus de » ni d'arrondi vers le haut | **Document du client** (registre de factures, export logiciel…) ; date de référence |

L'ancienneté n'est **pas** un chiffre à saisir : elle est calculée au build depuis 1.4
(`chiffres[].calcul: "anciennete"` ✓) ; l'expérience du dirigeant depuis 2.3.

#### 11. Réalisations et photos de l'équipe ⚠

☐ Je n'ai pas de photos de chantier

La page `/realisations` n'est générée, listée au menu et au sitemap qu'avec **au moins 3
réalisations ayant une vraie photo du client** (D11, `SEUIL_REALISATIONS`).

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 11.1 | Pour chaque chantier : photo originale, type de travaux, commune ou quartier (jamais l'adresse), durée, une phrase de description et un **texte alternatif** décrivant la photo | `realisations[]` ✓ (`titre`, `quartier`, `categorie`, `description`, `duree`, `image`, `alt`) + `date`, `photo`, `accordClient`, `ref` ✚ | F | Moins de 3 : page non générée, retirée du menu, du sitemap et des boutons « Voir nos réalisations » | Photos originales ; **accord du client final** (photo + lieu) |
| 11.2 | Qui est l'**auteur** de chaque photo ? Avez-vous le droit de l'utiliser ? Des personnes y sont-elles reconnaissables (accord de chacune) ? | `photo.auteur`, `photo.personnesIdentifiables`, `photo.accordImage` ✚ (contrat § 6.2) | O par photo | Photo refusée | Accord de droit à l'image |
| 11.3 | Photos de vous, de l'équipe, des véhicules, de l'atelier (personnes d'accord pour apparaître ?) | `dirigeant.photo` ✚, `pages.entreprise.*.photo` ✓ | F | Mise en page sans photo. **Jamais une photo générique à la place** | Accord de droit à l'image |
| 11.4 | Catégories de filtre de la galerie | `pages.realisations.galerie.categories` ✓ | F | Générées depuis les familles ; filtre masqué si une seule catégorie | — |

#### 12. Identité visuelle

☐ Je n'ai pas de charte ni de logo

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 12.1 | Logo (fichier vectoriel SVG si possible ; sinon PNG d'au moins 512 px de haut) | `identite.logo` ✚ (`src`, `srcSurFonce?`, `alt`) | F | Nom en texte | Fichier source |
| 12.2 | Couleurs habituelles (véhicules, cartes de visite, logo). **Si le client a un logo ou une couleur, elle prime** : on part du preset le plus proche et on la reprend en `theme.surcharges` | `theme.id` + `theme.surcharges` (`client.json`) ; `identite.couleurs` ✚ | F | Preset de `themes.json` choisi selon le métier et la région ; toute couleur est contrôlée AA (texte ≥ 4,5:1, éléments graphiques ≥ 3:1), sinon ajustée et signalée | — |
| 12.3 | Préférence de police (parmi 3 propositions) | `identite.polices` ✚ | F | Archivo / Inter | — |
| 12.4 | Image de partage (1200 × 630 exactement) ou accord pour la générer à partir du logo | `partage.image` ✓, `partage.imageAlt` ✓ | F | Balises `og:image` non émises | Auteur, droits |
| 12.5 | Ton souhaité : sobre et technique, chaleureux et proche, haut de gamme… ; mots à éviter ou à utiliser ; sites que vous aimez ou non | (tous les textes, charte) | F | Ton neutre, vouvoiement (règle du gabarit) | — |

#### 13. Objectifs du site

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| 13.1 | Que voulez-vous que le visiteur fasse **en premier** : vous appeler, demander un devis, être rappelé ? Et en second ? | `objectifs.actionPrincipale` ✚, `objectifs.actionSecondaire` ✚ | F | Défaut du métier (`appel` si urgence active, `devis` sinon, D16) | — |
| 13.2 | Pages que vous **ne voulez pas** | `objectifs.pagesMasquees` ✚ | F | Toutes les pages dont les données existent | — |

---

### L — Bloc légal (condition de mise en ligne, quel que soit le niveau)

☐ Je n'ai pas cette information (le site reste en démonstration)

Bloquant en production, toléré en `[À compléter]` en `demo` (contrat § 2.5). Ces obligations sont à
confirmer par un professionnel du droit avant la première mise en ligne réelle (D15).

| # | Question | Clé | O/F | Si absent | Justificatif |
| :-- | :-- | :-- | :-- | :-- | :-- |
| L1 | Raison sociale | `entreprise.raisonSociale` ✚ | O (prod) | Nom commercial si identique, **à confirmer** ; sinon bloquant | Extrait SIRENE ou Kbis |
| L2 | Forme juridique et, pour une société, capital | `entreprise.formeJuridique` ✓ | O (prod) | Bloquant | Extrait SIRENE ou Kbis |
| L3 | SIRET (14 chiffres) | `entreprise.siret` ✓ | O (prod) | Bloquant | Extrait SIRENE ou Kbis |
| L4 | Immatriculation : **RCS, Répertoire des métiers (RM) ou RNE**, ville et numéro | `legal.immatriculation` ✚ (`registre`, `ville?`, `numero`) | O (prod) | Bloquant | Extrait d'immatriculation |
| L5 | Numéro de TVA intracommunautaire, si assujetti | `legal.tva` ✚ | F | Ligne masquée | Avis d'imposition ou attestation |
| L6 | **Directeur de la publication** (nom) | `legal.directeurPublication` ✚ | O (prod) | Nom du dirigeant, à confirmer | — |
| L7 | **Médiateur de la consommation** auquel vous adhérez (nom, adresse, site) — obligatoire si vous avez des clients particuliers | `legal.mediateur` ✚ (`nom`, `adresse`, `url`) | O si particuliers | Bloquant en production | Attestation d'adhésion |
| L8 | Combien de temps conservez-vous les demandes reçues ? Qui y a accès ? | `legal.conservation` ✚ | F | Modèle par défaut, à faire valider | — |
| L9 | Domaine : en avez-vous un ? chez quel prestataire ? qui y a accès ? (le domaine et la boîte de réception sont à **votre nom**, D14) | `PUBLIC_SITE_URL` (hors `site.json`), registre (`domaine`, `titulaire`, `registrar`) | O (prod) | Site servi sur l'adresse de l'hébergeur | Accès documentés au registre |
| L10 | Avez-vous un site actuel (à remplacer ou non), une fiche Google, une Search Console ? Qui demandera les modifications ensuite ? | (redirections, livraison, maintenance) | F | — | — |

Données **du gabarit**, pas du client : hébergeur (`legal.hebergeur` ✚), date de mise à jour
(`legal.miseAJour` ✚), validation juridique (`legal.valide` ✚), crédits photos (générés).

---

### Clôture de la fiche

> Ces réponses seront consignées dans un registre ; **chaque affirmation vous sera soumise par écrit
> avant publication**, et rien n'est publié sans votre accord écrit. Les pièces justificatives sont
> conservées dans un dossier client privé, hors du code du site.

Rempli par : ______________________ · Date : ____________

Je certifie que les informations fournies sont exactes et que je dispose des droits et accords
nécessaires pour les photos et avis transmis.

Signature : ______________________

---

## Préremplissage par sources publiques

Avant l'appel, on peut préremplir une partie du **bloc légal** et de l'identité à partir de
l'annuaire officiel des entreprises (base Sirene) et des annuaires publics. Tout est présenté au
client comme **« à valider »** : rien n'est publié sans sa confirmation (statut `a-verifier` au
registre, source `annuaire-officiel`).

### Ce qu'on peut vérifier

| Donnée | Source | Rempli dans | Remarque |
| :-- | :-- | :-- | :-- |
| Raison sociale, forme juridique | Annuaire officiel des entreprises (Sirene) | L1, L2 | Capital : à confirmer auprès du client |
| SIRET, activité principale (code APE/NAF) | Sirene | L3 | Le code d'activité ne dit pas ce que le client fait réellement |
| Adresse du siège | Sirene | 5.1 | Peut être une domiciliation : ne pas la publier sans l'accord (5.2, D17) |
| Dirigeant(s) | Annuaire des entreprises (sociétés) | 1.5, L6 | À valider ; ne se déduit pas pour un entrepreneur individuel |
| Date de création de l'entreprise (ou de l'établissement) | Sirene | 1.4 | À préciser : entreprise ou établissement ; ne vaut que si le client le confirme |
| Registre d'immatriculation (RCS, RM, RNE) | Annuaire officiel, extrait d'immatriculation | L4 | Le client confirme |
| Qualifications (RGE, Qualibat, Qualigaz…) | **Annuaire de l'organisme** concerné | 6.1 | Sert à **contrôler** une attestation fournie, pas à en trouver une : on n'attribue pas une qualification qu'on aurait « trouvée » sans l'accord du client |
| Médiateur de la consommation | Liste officielle des médiateurs référencés | L7 | Seulement pour proposer un choix ; l'adhésion réelle vient du client |
| Fiche d'établissement Google, annuaires (adresse, horaires, téléphone) | Page publique | 4.1, 5.x | **Indices** à faire confirmer : jamais copiés tels quels |

### Ce qu'on ne doit jamais déduire

- **L'ancienneté dans le métier** (2.3) à partir de la date de création de l'entreprise, ni
  l'inverse : une entreprise créée en 2023 par un artisan qui exerce depuis 2005 reste « créée en 2023 ».
- **Des qualifications, assurances, médiateur ou garanties** à partir d'une activité, d'un code APE
  ou d'un concurrent : seule une attestation fournie par le client, vérifiée, fait foi.
- **Des avis** repris d'un annuaire ou de Google sans l'accord de l'auteur et sans vérifier les
  conditions d'utilisation de la plateforme ; **jamais de note moyenne** calculée par nous.
- **Des chiffres** (chantiers, clients, effectif), **des délais** ou **des engagements** tirés de
  sites de concurrents ou d'annuaires.
- **Des photos** d'un site existant, d'une fiche Google ou de réseaux sociaux : droits non cédés.
- **Des zones d'intervention** déduites de l'adresse du siège : on ne publie que ce que le client
  déclare.
- **Un nom de dirigeant** pour la vitrine : même public au registre, son affichage hors mentions
  légales exige l'accord (1.6).
- **Une adresse** comme adresse publique : un siège peut être une domiciliation ou un domicile.

Règle : une donnée publique sert à **préremplir et à contrôler**, jamais à **affirmer à la place du
client**.

---

## Textes à envoyer au client

À adapter (prénom, nom de l'entreprise, adresse de contact). Langage simple, vouvoiement, sans
jargon ; ne pas envoyer les clés techniques des tableaux ci-dessus.

### 1. Message d'invitation (questionnaire léger)

> **Objet : Votre site internet : cinq informations suffisent pour commencer**
>
> Bonjour [Prénom],
>
> Pour vous montrer une première version de votre site, j'ai seulement besoin de cinq informations :
>
> 1. le nom de votre entreprise, tel que vous voulez le voir écrit ;
> 2. votre métier principal ;
> 3. votre ville ;
> 4. votre numéro de téléphone ;
> 5. votre adresse e-mail (et celle qui doit recevoir les demandes de vos clients, si ce n'est pas la
>    même).
>
> Vous pouvez simplement répondre à ce message, ou je peux vous appeler : cela prend 3 minutes.
>
> Une chose importante : je n'invente rien. Pas d'avis, pas de chiffres, pas de certifications que
> vous ne m'avez pas fournis. Ce que vous ne souhaitez pas ou ne pouvez pas indiquer n'apparaîtra
> tout simplement pas.
>
> Bien cordialement,
> [Signature]

### 2. Message pour la fiche complète (second envoi)

> **Objet : Votre site internet : pour aller plus loin**
>
> Bonjour [Prénom],
>
> Merci pour vos premières informations. Pour finaliser un site à votre image, je vous propose une
> fiche un peu plus complète (environ 30 minutes), à remplir seul(e) ou avec moi par téléphone.
>
> Vous pouvez laisser vide tout ce que vous n'avez pas ou ne voulez pas afficher : la partie
> correspondante du site sera retirée. Pour certains éléments, je vous demanderai une pièce :
>
> - **une qualification ou une assurance** : l'attestation en cours de validité ;
> - **l'année de création** : un extrait Sirene ou Kbis ;
> - **un avis client** : son texte exact et l'accord écrit de la personne ;
> - **une photo de chantier** : l'original, avec l'accord du client concerné.
>
> Rien n'est publié sans votre accord écrit : je vous enverrai les textes exacts à valider avant la
> mise en ligne. Les pièces que vous m'envoyez restent dans un dossier privé, hors du site.
>
> Bien cordialement,
> [Signature]

### 3. Récapitulatif après un appel

> **Objet : Récapitulatif de notre échange du [date]**
>
> Bonjour [Prénom],
>
> Merci pour notre échange. Voici ce que j'ai noté, que vous retrouverez sur le site :
>
> [liste des textes exacts à publier : délais, engagements, chiffres…]
>
> Pour que je puisse les publier, merci de **répondre à ce message** en confirmant chaque point (ou
> en me disant ce qu'il faut corriger). Ce qui a été dit seulement à l'oral ne sera pas publié tant
> que vous ne l'avez pas confirmé par écrit.
>
> Pièces encore attendues : [attestation décennale] · [qualification RGE] · [accord de l'auteur d'un avis]…
>
> Bien cordialement,
> [Signature]

### 4. Relance courte

> Bonjour [Prénom], je me permets de revenir vers vous : il me manque [élément] pour avancer sur votre
> site. Un simple message ou un appel de 5 minutes suffit. Si vous préférez ne pas l'afficher, dites-
> le-moi : la section sera simplement retirée.

### 5. Avant la mise en ligne

> **Objet : Votre site est prêt : dernière validation**
>
> Bonjour [Prénom],
>
> Votre site est prêt. Avant de le mettre en ligne, merci de vérifier [le lien de la maquette] et de
> me confirmer par écrit : 1) que les informations affichées sont exactes ; 2) que vous avez bien reçu
> l'e-mail de test envoyé depuis le formulaire de contact ; 3) vos informations légales (raison
> sociale, SIRET, médiateur…), qu'il vous appartient de valider.
>
> Bien cordialement,
> [Signature]
