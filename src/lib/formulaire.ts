/**
 * Éléments partagés par les formulaires (devis, rappel).
 */

/**
 * Numéro français : 0X XX XX XX XX ou +33 / 0033, séparateurs espace, point ou tiret facultatifs.
 * Tirets échappés dans les classes : l'attribut pattern est compilé avec le drapeau « v ».
 */
export const motifTelephone = String.raw`(?:(?:\+|00)33\s?|0)[1-9](?:[\s.\-]?\d{2}){4}`;

/** Valeur d'aria-describedby : texte d'aide éventuel puis message d'erreur du champ. */
export const decrit = (champ: string, aide = false) =>
	aide ? `${champ}-aide ${champ}-erreur` : `${champ}-erreur`;

/** Classes communes des champs de saisie (input, select, textarea). */
export const classeControle =
	'peer min-h-12 w-full rounded-bouton border border-bordure-champ bg-fond px-4 py-3 text-nuit transition-colors focus-visible:border-lien user-invalid:border-2 user-invalid:border-erreur';

/** Classes du bouton d'envoi. */
export const classeBoutonEnvoi =
	'inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-bouton bg-appel px-6 py-3 text-base font-semibold text-appel-texte transition-colors hover:bg-appel-survol sm:w-auto';
