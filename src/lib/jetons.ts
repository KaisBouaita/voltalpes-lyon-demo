/**
 * Jetons de texte : `{nom}`, `{ville}`… dans les textes de site.json, remplacés au build
 * par les données du client, pour qu'aucun nom ni aucune ville ne soit recopié dans les libellés.
 * Un jeton inconnu, ou dont la donnée manque, est laissé tel quel (visible, donc repérable).
 */
import site, { nomAffiche, villePrincipale } from './site';

const { entreprise, coordonnees } = site;
const { adresse } = coordonnees;

export const jetons: Record<string, string | undefined> = {
	/** Nom complet de l'entreprise */
	nom: entreprise.nom,
	/** Nom court (première ligne du logo texte), ex. « Pourquoi choisir {nomCourt} ? » */
	nomCourt: nomAffiche.ligne1,
	ville: villePrincipale,
	formeJuridique: entreprise.formeJuridique,
	siret: entreprise.siret,
	assurances: entreprise.assurances,
	/** Année de création (nombre) : ne jamais l'écrire en dur dans un texte */
	anneeCreation: entreprise.anneeCreation === undefined ? undefined : String(entreprise.anneeCreation),
	fondateur: entreprise.fondateur?.nom,
	fondateurRole: entreprise.fondateur?.role?.toLowerCase(),
	adresse: `${adresse.rue}, ${adresse.codePostal} ${adresse.ville}`,
	telephone: coordonnees.telephone,
	email: coordonnees.email,
};

/** Remplace les jetons `{cle}` d'un texte */
export const remplir = (texte: string): string =>
	texte.replace(/\{(\w+)\}/g, (brut, cle: string) => jetons[cle] ?? brut);
