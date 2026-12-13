import type { APIRoute } from 'astro';
import { PUBLIC_SITE_MODE } from 'astro:env/server';

/**
 * robots.txt généré au build : l'URL du sitemap suit `site` (PUBLIC_SITE_URL).
 * Les pages de confirmation ne sont pas bloquées ici (sinon les robots ne liraient pas
 * leur balise noindex) : elles sont seulement exclues du sitemap (voir src/lib/seo.ts).
 * En mode démonstration (PUBLIC_SITE_MODE=demo), tout est interdit et le sitemap n'est pas cité.
 */
export const GET: APIRoute = ({ site }) => {
	const lignes =
		PUBLIC_SITE_MODE === 'demo'
			? ['User-agent: *', 'Disallow: /']
			: ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('/sitemap-index.xml', site).href}`];
	const contenu = [...lignes, ''].join('\n');
	return new Response(contenu, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
