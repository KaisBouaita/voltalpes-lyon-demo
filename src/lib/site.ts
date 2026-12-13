/**
 * Accès typé aux données du site (client.json + preset-metier.json + interface.json, fusionnés ici).
 *
 * L'import direct du JSON fait déduire à TypeScript que tous les champs présents sont obligatoires :
 * retirer un champ casserait alors `astro check` au lieu de masquer l'élément correspondant.
 * Ce module déclare comme facultatifs les champs qui peuvent manquer chez un client
 * (« pas de donnée, pas d'affirmation », docs/gabarit/CONTRAT-DE-DONNEES.md).
 * L'affectation typée ci-dessous vérifie aussi, à `astro check`, que site.json respecte cette forme.
 *
 * Introduit progressivement : seuls les composants déjà migrés l'importent.
 */
import { PUBLIC_SITE_MODE } from 'astro:env/server';
import client from '../content/client.json';
import presetMetier from '../content/preset-metier.json';
import interfaceUi from '../content/interface.json';

/** Forme finale : celle de l'ancien site.json unique (mêmes clés, aucune renommée) */
type Donnees = typeof client & typeof presetMetier & typeof interfaceUi;

const estObjet = (v: unknown): v is Record<string, unknown> =>
	typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Fusion profonde des trois fichiers de contenu (décision D12). Les objets se fusionnent clé à clé ;
 * une même clé feuille (valeur, tableau) présente dans deux fichiers est une erreur de build explicite.
 */
const fusionner = (a: Record<string, unknown>, b: Record<string, unknown>, chemin = ''): Record<string, unknown> => {
	const sortie: Record<string, unknown> = { ...a };
	for (const [cle, valeur] of Object.entries(b)) {
		const ici = chemin ? chemin + '.' + cle : cle;
		if (!(cle in sortie)) sortie[cle] = valeur;
		else if (estObjet(sortie[cle]) && estObjet(valeur)) sortie[cle] = fusionner(sortie[cle], valeur, ici);
		else throw new Error('Conflit de clé « ' + ici + ' » entre client.json, preset-metier.json et interface.json');
	}
	return sortie;
};

/** Données fusionnées, telles que les composants les lisaient dans site.json */
export const donnees = fusionner(
	fusionner(client, presetMetier),
	interfaceUi,
) as unknown as Donnees;

/** Plage horaire au format schema.org (jours en anglais, heures « HH:MM ») */
export interface PlageHoraire {
	joursSchema: string[];
	ouverture: string;
	fermeture: string;
}

/**
 * Service d'urgence : rien n'est publié si `active` est faux, s'il n'y a aucune plage
 * ou s'il n'y a aucun numéro. `telephone` / `telephoneLien` remplacent `coordonnees.urgence` /
 * `urgenceLien`, qui servent de repli tant que la migration n'est pas terminée.
 */
export interface Urgence {
	active: boolean;
	plages: PlageHoraire[];
	telephone?: string;
	telephoneLien?: string;
}

/** Ligne d'horaires : `urgenceSeule` = ligne qui n'a de sens que si l'urgence est publiée */
export interface Horaire {
	jours: string;
	heures: string;
	joursSchema?: string[];
	ouverture?: string;
	fermeture?: string;
	urgenceSeule?: boolean;
}

/** Nom tel qu'il apparaît dans le logo texte : une ou deux lignes */
export interface NomAffiche {
	ligne1: string;
	ligne2?: string;
}

/**
 * Certification. Publiable seulement avec un `numero` (ou justificatif) et, si `dateFin` est renseignée,
 * une date non dépassée au build (CONTRAT-DE-DONNEES § 4.2).
 */
export interface Certification {
	nom: string;
	description?: string;
	numero?: string;
	/** AAAA-MM-JJ */
	dateFin?: string;
}

export interface Entreprise
	extends Omit<
		Donnees['entreprise'],
		'nomAffiche' | 'anneeCreation' | 'fondateur' | 'effectif' | 'certifications'
	> {
	certifications: Certification[];
	/** Absent : `nom` sur une seule ligne */
	nomAffiche?: NomAffiche;
	anneeCreation?: number;
	fondateur?: { nom?: string; role?: string; citation?: string };
	effectif?: number;
}

/**
 * Chiffre clé. `calcul: "anciennete"` : valeur calculée au build depuis `entreprise.anneeCreation`
 * (années écoulées), pour ne jamais vieillir ; sans année de création, le chiffre n'est pas affiché.
 */
export interface Chiffre {
	valeur?: string;
	/** Seule valeur reconnue : "anciennete" (sinon le chiffre est ignoré s'il n'a pas de valeur) */
	calcul?: string;
	unite: string;
	libelle: string;
}

/** Avis client (pas de note moyenne calculée : CONTRAT-DE-DONNEES § 4.3) */
export interface Avis {
	auteur: string;
	quartier: string;
	note: number;
	date: string;
	service: string;
	famille?: string;
	texte: string;
}

export interface Site
	extends Omit<
		Donnees,
		'entreprise' | 'urgence' | 'schema' | 'zone' | 'chiffres' | 'coordonnees' | 'avis'
	> {
	avis: Avis[];
	entreprise: Entreprise;
	coordonnees: Omit<Donnees['coordonnees'], 'emailDevis'> & { emailDevis?: string };
	chiffres: Chiffre[];
	urgence?: Urgence;
	/** `@type` schema.org : un type (« Plumber ») ou une liste (« ["Plumber", "HVACBusiness"] ») */
	schema?: { type?: string | string[] };
	/** Bloc légal : `valide` (relecture juridique faite) masque l'encart « Modèle à adapter » */
	legal?: { valide?: { par: string; date: string } };
	/** Absent ou sans `villePrincipale` : ville de l'adresse */
	zone?: { villePrincipale?: string };
}

export const site: Site = donnees;

/** Lignes du logo texte : `nomAffiche`, sinon le nom complet sur une ligne */
export const nomAffiche: NomAffiche = site.entreprise.nomAffiche ?? { ligne1: site.entreprise.nom };

/**
 * Chiffres prêts à afficher : les valeurs calculées sont résolues au build
 * (le site doit donc être reconstruit au moins une fois par an).
 * Un chiffre calculé dont la donnée source manque est omis.
 */
export const chiffresAffiches = (): { valeur: string; unite: string; libelle: string }[] =>
	site.chiffres.flatMap((c) => {
		if (c.calcul === 'anciennete') {
			const annee = site.entreprise.anneeCreation;
			return annee === undefined ? [] : [{ ...c, valeur: String(new Date().getFullYear() - annee) }];
		}
		return c.valeur === undefined ? [] : [{ ...c, valeur: c.valeur }];
	});

/** Seuil d'affichage de la section Avis (CONTRAT-DE-DONNEES, D11) */
export const SEUIL_AVIS = 2;

/** Seuil d'affichage de la bande de chiffres (CONTRAT-DE-DONNEES, D11) */
export const SEUIL_CHIFFRES = 2;

/**
 * Certifications publiables : un numéro (ou justificatif) est exigé, et une `dateFin` éventuelle ne doit
 * pas être dépassée. Lecture prudente : le registre de vérification (statut `verifie`) n'existe pas encore,
 * donc sans numéro aucune certification n'est publiée.
 */
export const certificationsPubliees = (): Certification[] => {
	const aujourdhui = new Date().toISOString().slice(0, 10);
	return site.entreprise.certifications.filter(
		(c) => Boolean(c.numero?.trim()) && (c.dateFin === undefined || c.dateFin >= aujourdhui),
	);
};

/** Urgence publiable : numéro à afficher et plages réelles */
export interface UrgencePubliee {
	telephone: string;
	telephoneLien: string;
	plages: PlageHoraire[];
}

/**
 * Urgence à publier, ou `undefined` : il faut `urgence.active`, au moins une plage et un numéro
 * (`urgence.telephone`, sinon `coordonnees.urgence`). Tout élément visible d'urgence en dépend.
 */
export const urgencePubliee: UrgencePubliee | undefined = (() => {
	const u = site.urgence;
	if (!u?.active || u.plages.length === 0) return undefined;
	const telephone = u.telephone ?? site.coordonnees.urgence;
	const telephoneLien = u.telephoneLien ?? site.coordonnees.urgenceLien;
	if (!telephone || !telephoneLien) return undefined;
	return { telephone, telephoneLien, plages: u.plages };
})();

/** Horaires à afficher : sans urgence publiée, les lignes `urgenceSeule` (« Urgences uniquement ») sont retirées */
export const horairesAffiches: Horaire[] = (site.coordonnees.horaires as Horaire[]).filter(
	(h) => !h.urgenceSeule || urgencePubliee !== undefined,
);

/** Données dont un texte éditorial peut dépendre (`dependDe`) */
export type Dependance = 'urgence' | 'certifications' | 'anneeCreation' | 'assurances';

const dependancesDisponibles = (): Record<Dependance, boolean> => ({
	urgence: urgencePubliee !== undefined,
	certifications: certificationsPubliees().length > 0,
	anneeCreation: site.entreprise.anneeCreation !== undefined,
	assurances: Boolean(site.entreprise.assurances?.trim()),
});

/**
 * Vrai si toutes les données dont dépend un texte sont publiées (« pas de donnée, pas d'affirmation »).
 * Sans `dependDe`, le texte est toujours affiché ; une clé inconnue fait échouer le build (faute de frappe).
 */
export const dependancesSatisfaites = (dependDe?: readonly string[]): boolean => {
	if (!dependDe || dependDe.length === 0) return true;
	const dispo = dependancesDisponibles();
	return dependDe.every((cle) => {
		if (!(cle in dispo)) throw new Error(`dependDe inconnu : « ${cle} » (valeurs : ${Object.keys(dispo).join(', ')})`);
		return dispo[cle as Dependance];
	});
};

/**
 * Texte selon les données publiées : `texte` si `dependDe` est satisfait, sinon `repli` (obligatoire dans ce cas :
 * un texte conditionnel sans repli fait échouer le build plutôt que d'afficher une affirmation sans preuve).
 */
export const texteSelonDependance = (texte: string, dependDe?: readonly string[], repli?: string): string => {
	if (dependancesSatisfaites(dependDe)) return texte;
	if (repli === undefined) throw new Error(`Texte conditionnel sans variante de repli : « ${texte.slice(0, 60)}… »`);
	return repli;
};

/** Ne garde que les entrées dont les données sont publiées */
export const filtrerParDependance = <T extends { dependDe?: readonly string[] }>(entrees: readonly T[]): T[] =>
	entrees.filter((e) => dependancesSatisfaites(e.dependDe));

/** Ville principale du client (SEO, zone d'intervention) */
export const villePrincipale: string = site.zone?.villePrincipale ?? site.coordonnees.adresse.ville;
/** Mode du build : `demo` (maquette non indexée) ou `production` (défaut) */
export const modeDemo: boolean = PUBLIC_SITE_MODE === 'demo';

/**
 * Éléments réservés à la démonstration (mention fictive du pied de page, section « Site de démonstration »
 * des mentions légales) : jamais publiés en production.
 */
export const afficheMentionsDemo: boolean = modeDemo;

/** Encart « Modèle à adapter » : démo seulement, et masqué dès que `legal.valide` est renseigné */
export const afficheEncartModele: boolean = modeDemo && !site.legal?.valide;

export default site;
