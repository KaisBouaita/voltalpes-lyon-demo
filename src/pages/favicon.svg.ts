import type { APIRoute } from 'astro';
import { jetons } from '../lib/theme';

/** Favicon aux couleurs du thème actif (nuit, sur-nuit, appel) ; pictogramme éclair propre à VoltAlpes */
export const GET: APIRoute = () =>
	new Response(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="3" fill="${jetons.nuit}"/>
  <path d="M18.5 4 9 17.5h6L13 28l10-14.5h-6.2z" fill="${jetons['sur-nuit']}"/>
  <path d="M17.4 11.5 13.8 17h3.4l-.9 5 3.9-5.8h-3.2z" fill="${jetons.appel}"/>
</svg>
`,
		{ headers: { 'Content-Type': 'image/svg+xml' } },
	);
