/**
 * Thème (palette) actif : choisi dans client.json (`theme.id`), valeurs dans themes.json.
 * Les jetons de rôle sont injectés en variables CSS par Layout.astro ; les valeurs de repli
 * de src/styles/global.css (@theme) reprennent la palette « cote-marine ».
 */
import themes from '../content/themes.json';
import { donnees as site } from './site';

type Jetons = Record<string, string>;
const COULEUR = /^#[0-9a-fA-F]{6}$/;

const choix = (site as { theme?: { id?: string; surcharges?: Jetons } }).theme ?? {};
const id = choix.id ?? themes.defaut;
const preset = themes.themes.find((t) => t.id === id);
if (!preset) {
	throw new Error(
		`Thème « ${id} » inconnu (client.json › theme.id). Thèmes disponibles : ${themes.themes.map((t) => t.id).join(', ')}`,
	);
}

/** Surcharges propres au client (logo, couleur imposée) : mêmes noms de jetons, couleur #rrggbb */
const surcharges = choix.surcharges ?? {};
const base = preset.jetons as Jetons;
for (const [cle, valeur] of Object.entries(surcharges)) {
	if (!(cle in base)) throw new Error(`theme.surcharges : jeton « ${cle} » inconnu`);
	if (!COULEUR.test(valeur)) throw new Error(`theme.surcharges : « ${cle} » doit être une couleur #rrggbb`);
}

export const themeId = id;
export const jetons: Jetons = { ...base, ...surcharges };

/** Bloc CSS injecté dans le <head> (:root:root l'emporte sur la déclaration @theme) */
export const cssTheme = `:root:root{${Object.entries(jetons)
	.map(([cle, valeur]) => `--color-${cle}:${valeur}`)
	.join(';')}}`;
