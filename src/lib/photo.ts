/**
 * Politique d'images (docs/gabarit/CONTRAT-DE-DONNEES.md) : une photo n'est affichée que si son fichier existe.
 * Vérification au build, dans `public/`.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { modeDemo } from './site';

/** Le fichier existe-t-il dans `public/` ? (chemin public, ex. /images/photos/accueil-hero.jpg) */
export const photoDisponible = (src: string | undefined): boolean =>
	Boolean(src) && existsSync(join(process.cwd(), 'public', src as string));

/**
 * Faut-il réserver de la place à cette image ? Oui si la photo existe ; en démo, aussi pour l'aplat
 * « Photo à venir ». En production sans photo : non, la mise en page doit se passer d'image.
 */
export const imagePresente = (src: string | undefined): boolean => photoDisponible(src) || modeDemo;
