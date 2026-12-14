#!/usr/bin/env node
// Contrôle automatique du site construit (dist/). Node natif uniquement, aucune dépendance.
// Usage : npm run build puis npm run controle [-- --mode=demo|production] [-- --dir=dist]
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { verifier } from './contrastes-theme.mjs';

const args = Object.fromEntries(
  process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => {
    const [k, v = 'true'] = a.slice(2).split('=');
    return [k, v];
  }),
);
const racine = args.dir ?? 'dist';
if (!existsSync(racine)) {
  console.error(`✗ Dossier « ${racine} » introuvable : lancez d'abord « npm run build ».`);
  process.exit(1);
}

const typesPublies = new Map(); // type d'affirmation -> pages
const sensibles = new Map(); // extrait -> pages
const echecs = new Map(); // fichier -> messages
const avertissements = [];
const echec = (fichier, msg) => {
  if (!echecs.has(fichier)) echecs.set(fichier, []);
  echecs.get(fichier).push(msg);
};

const lister = (dossier) =>
  readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom);
    return statSync(chemin).isDirectory() ? lister(chemin) : [chemin];
  });
const rel = (f) => relative(racine, f).split(sep).join('/');
const pagesHtml = lister(racine).filter((f) => f.endsWith('.html'));
const urlDe = (f) => {
  const r = rel(f);
  if (r === 'index.html') return '/';
  return '/' + r.replace(/index\.html$/, '').replace(/\.html$/, '');
};
const estMerci = (f) => /(^|\/)merci(\/|\.html|$)/.test(rel(f));

// Mode : option, sinon détection par noindex sur la page d'accueil
const accueil = join(racine, 'index.html');
const aNoindex = (html) => /<meta[^>]+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
let mode = args.mode;
if (!mode) mode = existsSync(accueil) && aNoindex(readFileSync(accueil, 'utf8')) ? 'demo' : 'production';
if (!['demo', 'production'].includes(mode)) {
  console.error('✗ --mode doit valoir « demo » ou « production ».');
  process.exit(1);
}

const decode = (s) =>
  s.replace(/&nbsp;|&#160;|&#xA0;/gi, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/\s+/g, ' ');
const texteVisible = (html) =>
  decode(
    html
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<head[\s\S]*?<\/head>/i, ' ')
      .replace(/<(script|style|template)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  );
const extrait = (texte, index, len = 60) =>
  '…' + texte.slice(Math.max(0, index - len), index + len).trim() + '…';

const idsCache = new Map();
const idsDe = (fichier) => {
  if (!idsCache.has(fichier)) {
    const html = readFileSync(fichier, 'utf8');
    idsCache.set(fichier, new Set([...html.matchAll(/\sid=["']([^"']+)["']/g)].map((m) => m[1])));
  }
  return idsCache.get(fichier);
};
const resoudre = (chemin) => {
  const p = join(racine, decodeURIComponent(chemin));
  const candidats = [p, join(p, 'index.html'), p + '.html'];
  return candidats.find((c) => existsSync(c) && statSync(c).isFile());
};

const MOTIFS_INTERDITS = [
  [/\bundefined\b/, '« undefined »'],
  [/\bnull\b/, '« null »'],
  [/\bNaN\b/, '« NaN »'],
  [/\[object Object\]/, '« [object Object] »'],
  [/\{[A-Za-zÀ-ÿ_][\w-]*\}/, 'jeton non remplacé'],
];
const TRACES_DEMO = ['[À compléter', 'EXEMPLE-', 'Photo à venir', 'Site de démonstration', 'Modèle à adapter'];
// Détection par type d'affirmation, rapprochée du registre (src/content/registre.json, contrat § 5)
const DETECTION_REGISTRE = [
  ['urgence', /24\s?h?\s?\/\s?24|7\s?j?\s?\/\s?7/i],
  ['certification', /\bRGE\b|Qualibat|Qualigaz|QualiPAC|certifi/i],
  ['assurance', /décennale|responsabilité civile/i],
  ['anciennete', /depuis\s+(le\s+)?(19|20)\d\d|ans\s+d['’]\s*(existence|expérience)/i],
  ['chiffre', /chantiers réalisés|clients qui nous recommandent|\d[\d\s.,]*\+?\s*(chantiers|interventions|installations|réalisations|clients?\s+satisfaits)|\d{2,3}\s?%\s*(de\s+)?(clients?\s+)?(satisf|recommand)/i],
  ['note-externe', /note moyenne|\d[,.]\d\s*\/\s*5/i],
  ['avis', /\bavis\b/i],
  ['delai', /(moins de|sous|en)\s+\d+\s*(h\b|heures?|jours?)/i],
  ['zone', /rayon de \d+\s*km/i],
  ['effectif', /\b(douze|\d+)\s+techniciens/i],
];
const SENSIBLES = [
  [/24\s?h?\s?\/\s?24/i, '24h/24'],
  [/7\s?j?\s?\/\s?7/i, '7j/7'],
  [/\bRGE\b/, 'RGE'],
  [/Qualibat/i, 'Qualibat'],
  [/certifi/i, 'certifié / certification'],
  [/décennale/i, 'décennale'],
  [/depuis\s+(le\s+)?(19|20)\d\d/i, '« depuis 20xx »'],
  [/\d+\s*ans\s+d['’]\s*(existence|expérience)|ans\s+d['’]existence/i, 'ancienneté'],
  [/\d[\d\s.,]*\+?\s*(chantiers|interventions|installations|réalisations|clients?\s+satisfaits)/i, 'chiffre de chantiers / clients'],
  [/\d{2,3}\s?%\s*(de\s+)?(clients?\s+)?(satisf|recommand)/i, 'taux de satisfaction'],
];

for (const f of pagesHtml) {
  const html = readFileSync(f, 'utf8');
  const nom = rel(f);
  const texte = texteVisible(html);

  // (1) valeurs techniques et jetons
  for (const [re, label] of MOTIFS_INTERDITS) {
    const m = re.exec(texte);
    if (m) echec(nom, `texte visible contenant ${label} : ${extrait(texte, m.index)}`);
  }
  // (2) h1
  const nbH1 = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (nbH1 !== 1) echec(nom, `${nbH1} balises h1 (1 attendue)`);
  // (3) liens et ancres
  const ids = idsDe(f);
  for (const m of html.matchAll(/\shref=["']([^"']*)["']/g)) {
    const href = decode(m[1]).trim();
    if (href.startsWith('#')) {
      if (href.length > 1 && !ids.has(decodeURIComponent(href.slice(1)))) echec(nom, `ancre ${href} sans id correspondant`);
    } else if (href.startsWith('/') && !href.startsWith('//')) {
      const [chemin, ancre] = href.split('#');
      const sansRequete = chemin.split('?')[0];
      const cible = resoudre(sansRequete);
      if (!cible) echec(nom, `lien interne cassé : ${href}`);
      else if (ancre && cible.endsWith('.html') && !idsDe(cible).has(decodeURIComponent(ancre)))
        echec(nom, `ancre introuvable dans la page cible : ${href}`);
    }
  }
  for (const m of html.matchAll(/\saria-(labelledby|describedby)=["']([^"']*)["']/g)) {
    for (const id of m[2].split(/\s+/).filter(Boolean))
      if (!ids.has(id)) echec(nom, `aria-${m[1]}="${id}" sans id correspondant`);
  }
  // (4) alt
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\salt\s*=|\salt(\s|>|\/)/i.test(m[0])) echec(nom, `img sans attribut alt : ${m[0].slice(0, 80)}`);
  }
  // (5) JSON-LD
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      echec(nom, `JSON-LD invalide : ${e.message}`);
    }
  }
  // (6)/(7) indexation et traces de démonstration
  if (mode === 'production') {
    for (const t of TRACES_DEMO) if (html.includes(t)) echec(nom, `trace de démonstration en production : « ${t} »`);
    if (aNoindex(html) && !estMerci(f)) echec(nom, 'balise noindex en production (autorisée seulement sur /merci)');
    if (estMerci(f) && !aNoindex(html)) avertissements.push(`${nom} : page de confirmation sans noindex`);
  } else {
    const robots = html.match(/<meta[^>]+name=["']robots["'][^>]*>/i)?.[0] ?? '';
    if (!/noindex/i.test(robots) || !/nofollow/i.test(robots)) echec(nom, 'noindex, nofollow absent (mode demo)');
  }
  for (const [type, re] of DETECTION_REGISTRE) {
    if (!re.test(texte)) continue;
    if (!typesPublies.has(type)) typesPublies.set(type, new Set());
    typesPublies.get(type).add(nom);
  }
  // Avertissements : affirmations sensibles
  for (const [re, label] of SENSIBLES) {
    const global = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
    for (const m of texte.matchAll(global)) {
      const cle = `[${label}] ${extrait(texte, m.index, 35)}`;
      if (!sensibles.has(cle)) sensibles.set(cle, new Set());
      sensibles.get(cle).add(nom);
    }
  }
}

for (const [cle, pages] of sensibles) {
  const liste = [...pages];
  const lieux = liste.length > 3 ? liste.slice(0, 3).join(', ') + `… +${liste.length - 3}` : liste.join(', ');
  avertissements.push(`${cle}  (${lieux})`);
}

// Registre des affirmations : toute affirmation sensible publiée doit y figurer (production : statut « verifie »)
const STATUTS = ['verifie', 'a-verifier', 'fictif-demo', 'refuse', 'expire', 'retire'];
const REG = 'registre.json';
let entrees = [];
let site = null;
try {
  const fusion = (a, b, chemin = '') => {
    const sortie = { ...a };
    for (const [k, v] of Object.entries(b)) {
      const ici = chemin ? chemin + '.' + k : k;
      const objet = (x) => typeof x === 'object' && x !== null && !Array.isArray(x);
      if (!(k in sortie)) sortie[k] = v;
      else if (objet(sortie[k]) && objet(v)) sortie[k] = fusion(sortie[k], v, ici);
      else throw new Error('conflit de clé ' + ici);
    }
    return sortie;
  };
  // Mêmes trois fichiers et même fusion que src/lib/site.ts (décision D12)
  site = ['client', 'preset-metier', 'interface']
    .map((f) => JSON.parse(readFileSync('src/content/' + f + '.json', 'utf8')))
    .reduce((a, b) => fusion(a, b));
} catch {}
const registrePath = 'src/content/registre.json';
if (!existsSync(registrePath)) {
  if (typesPublies.size) {
    const msg = 'src/content/registre.json absent alors que des affirmations sensibles sont publiées';
    if (mode === 'production') echec(REG, msg);
    else avertissements.push(msg);
  }
} else {
  try {
    entrees = JSON.parse(readFileSync(registrePath, 'utf8')).entrees ?? [];
  } catch (e) {
    echec(REG, `JSON invalide : ${e.message}`);
  }
}
const lire = (obj, chemin) =>
  chemin.split(/[.\[\]]+/).filter(Boolean).reduce((o, k) => (o == null ? undefined : o[k]), obj);
for (const e of entrees) {
  if (!STATUTS.includes(e.statut)) echec(REG, `entrée « ${e.id} » : statut « ${e.statut}» inconnu`);
  if (site && e.cle) {
    const v = lire(site, e.cle);
    if (v === undefined) echec(REG, `entrée « ${e.id} » : clé « ${e.cle} » introuvable dans les données du site (client / preset-metier / interface .json)`);
    else if (e.valeur !== undefined && typeof v !== 'object' && String(v) !== String(e.valeur))
      echec(REG, `entrée « ${e.id} » : valeur périmée (« ${e.valeur} » au registre, « ${v} » dans les données du site)`);
  }
}
for (const [type, pages] of typesPublies) {
  const lieux = [...pages].slice(0, 3).join(', ') + (pages.size > 3 ? `… +${pages.size - 3}` : '');
  const liees = entrees.filter((e) => e.type === type);
  if (!liees.length) {
    const msg = `affirmation « ${type} » publiée (${lieux}) sans entrée au registre`;
    if (mode === 'production') echec(REG, msg);
    else avertissements.push(msg);
    continue;
  }
  if (mode === 'production')
    for (const e of liees.filter((x) => x.statut !== 'verifie'))
      echec(REG, `« ${e.id} » (${type}) publiée mais au statut « ${e.statut} » (« verifie » exigé)`);
}

// robots.txt
const robotsPath = join(racine, 'robots.txt');
if (!existsSync(robotsPath)) echec('robots.txt', 'fichier absent');
else {
  const r = readFileSync(robotsPath, 'utf8');
  if (mode === 'production') {
    if (!/^Allow:\s*\//m.test(r)) echec('robots.txt', 'ligne « Allow: / » absente');
    if (!/^Sitemap:\s*\S+/m.test(r)) echec('robots.txt', 'ligne « Sitemap » absente');
    if (/^Disallow:\s*\/\s*$/m.test(r)) echec('robots.txt', '« Disallow: / » en production');
  } else {
    if (!/^Disallow:\s*\/\s*$/m.test(r)) echec('robots.txt', 'ligne « Disallow: / » absente');
    if (/^Sitemap:/mi.test(r)) echec('robots.txt', 'ligne « Sitemap » présente en mode demo');
  }
}

// (8) sitemap
const sitemaps = lister(racine).filter((f) => /sitemap.*\.xml$/.test(f));
let nbUrls = 0;
for (const s of sitemaps) {
  const xml = readFileSync(s, 'utf8');
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    nbUrls++;
    let chemin;
    try {
      chemin = new URL(m[1]).pathname;
    } catch {
      echec(rel(s), `URL invalide : ${m[1]}`);
      continue;
    }
    if (!resoudre(chemin)) echec(rel(s), `URL listée mais page absente : ${m[1]}`);
  }
}
if (mode === 'production' && sitemaps.length === 0) echec('sitemap', 'aucun sitemap en production');

// Thème actif : contrastes des paires texte/fond (jetons injectés par Layout.astro dans <style data-theme>)
let themeNote = '';
if (existsSync(accueil)) {
  const m = readFileSync(accueil, 'utf8').match(/<style data-theme="([^"]+)">:root:root\{([^}]*)\}<\/style>/);
  if (!m) echec('theme', 'bloc <style data-theme> absent de la page d\'accueil');
  else {
    const jetons = Object.fromEntries(m[2].split(';').filter(Boolean).map((d) => {
      const [k, v] = d.split(':');
      return [k.replace('--color-', ''), v];
    }));
    for (const r of verifier(jetons)) {
      if (Number.isNaN(r.r)) echec('theme', `thème « ${m[1]} » : jeton manquant pour ${r.fg}/${r.bg}`);
      else if (!r.ok) echec('theme', `thème « ${m[1]} » : contraste ${r.fg} / ${r.bg} = ${r.r.toFixed(2)}:1 < ${r.min}:1 (${r.desc})`);
    }
    themeNote = `, thème « ${m[1]} »`;
  }
}

// Cohérence source : les valeurs de repli de global.css (@theme) = preset par défaut de themes.json
if (existsSync('src/styles/global.css') && existsSync('src/content/themes.json')) {
  const css = readFileSync('src/styles/global.css', 'utf8');
  const th = JSON.parse(readFileSync('src/content/themes.json', 'utf8'));
  const defaut = th.themes.find((t) => t.id === th.defaut);
  if (!defaut) echec('themes.json', `thème par défaut « ${th.defaut} » introuvable`);
  else
    for (const [cle, val] of Object.entries(defaut.jetons)) {
      const m = css.match(new RegExp('--color-' + cle + ':\\s*(#[0-9a-fA-F]{6})'));
      if (!m || m[1].toLowerCase() !== val.toLowerCase())
        echec('themes.json', `jeton « ${cle} » : global.css (${m ? m[1] : 'absent'}) ≠ preset par défaut (${val})`);
    }
}

// Rapport
console.log(`Contrôle de « ${racine}/ » en mode ${mode}${args.mode ? '' : ' (détecté)'}\n`);
if (echecs.size) {
  console.log('ÉCHECS');
  for (const [f, msgs] of echecs) {
    console.log(`  ${f}`);
    for (const m of msgs) console.log(`    ✗ ${m}`);
  }
  console.log('');
}
if (avertissements.length) {
  console.log('AVERTISSEMENTS (à relire avant publication, sans échec)');
  for (const a of avertissements) console.log(`  ⚠ ${a}`);
  console.log('');
}
const nbEchecs = [...echecs.values()].reduce((n, m) => n + m.length, 0);
console.log(
  `Résumé : ${pagesHtml.length} pages contrôlées, ${nbUrls} URL de sitemap${themeNote}, ${nbEchecs} échec(s), ${avertissements.length} avertissement(s).`,
);
console.log(nbEchecs ? '✗ Contrôle en échec.' : '✓ Contrôle réussi.');
process.exit(nbEchecs ? 1 : 0);
