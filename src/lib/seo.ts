/**
 * Pages exclues des moteurs de recherche (confirmations d'envoi, balise noindex) :
 * retirées du sitemap (astro.config.mjs). Non bloquées dans robots.txt, pour que la balise noindex reste lisible.
 */
export const pagesNonIndexees = ['/devis/merci', '/contact/merci'];
