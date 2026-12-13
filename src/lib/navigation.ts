/**
 * Pages conditionnelles et navigation (CONTRAT-DE-DONNEES § 3.8, § 4.5, § 6.2).
 * La page /realisations n'existe, en production, qu'avec au moins 3 réalisations dotées d'une vraie photo ;
 * en démo elle reste présente (emplacements « Photo à venir »).
 */
import site, { modeDemo } from './site';
import { photoDisponible } from './photo';

/** Nombre minimal de réalisations avec photo réelle pour publier la page (contrat § 4.5) */
export const SEUIL_REALISATIONS = 3;

/** Réalisations dont le fichier photo existe dans `public/` */
export const realisationsAvecPhoto = (): number => site.realisations.filter((r) => photoDisponible(r.image)).length;

/** La page /realisations est-elle générée ? */
export const pageRealisationsActive: boolean = modeDemo || realisationsAvecPhoto() >= SEUIL_REALISATIONS;

/** Conditions reconnues pour une entrée de `navigation` (clé `condition`) ; une valeur inconnue fait échouer le build */
const conditions: Record<string, boolean> = { realisations: pageRealisationsActive };

/** Entrées du menu à afficher (Header, menu mobile, Footer) */
export const navigation = site.navigation.filter((item) => {
	const condition = (item as { condition?: string }).condition;
	if (condition === undefined) return true;
	if (!(condition in conditions)) throw new Error(`Condition de navigation inconnue : « ${condition} »`);
	return conditions[condition];
});
