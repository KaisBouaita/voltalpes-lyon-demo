// Paires texte/fond et éléments graphiques vérifiés pour une palette (jetons de rôle). Partagé : contrôle + test manuel.
export const PAIRES = [
  // [premier plan, arrière-plan, ratio minimal, description]
  ['texte', 'fond', 4.5, 'texte courant sur fond'],
  ['texte', 'surface', 4.5, 'texte courant sur surface'],
  ['texte-doux', 'fond', 4.5, 'texte secondaire sur fond'],
  ['texte-doux', 'surface', 4.5, 'texte secondaire sur surface'],
  ['texte-doux', 'emplacement', 4.5, 'texte sur emplacement photo'],
  ['nuit', 'fond', 4.5, 'titres sur fond'],
  ['nuit', 'surface', 4.5, 'titres sur surface'],
  ['lien', 'fond', 4.5, 'liens sur fond'],
  ['lien', 'surface', 4.5, 'liens sur surface'],
  ['sur-nuit', 'nuit', 4.5, 'texte sur bande sombre'],
  ['appel-texte', 'appel', 4.5, 'texte du bouton d\'appel'],
  ['appel-texte', 'appel-survol', 4.5, 'texte du bouton d\'appel au survol'],
  ['erreur', 'fond', 4.5, 'message d\'erreur sur fond'],
  ['erreur', 'surface', 4.5, 'message d\'erreur sur surface'],
  ['focus', 'fond', 3, 'contour de focus sur fond'],
  ['focus', 'surface', 3, 'contour de focus sur surface'],
  ['focus-sur-nuit', 'nuit', 3, 'contour de focus sur bande sombre'],
  ['bordure-champ', 'fond', 3, 'contour des champs sur fond'],
  ['bordure-champ', 'surface', 3, 'contour des champs sur surface'],
];
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (hex) => {
  const h = hex.replace('#', '');
  const n = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
export const verifier = (jetons) => PAIRES.map(([fg, bg, min, desc]) => {
  const r = jetons[fg] && jetons[bg] ? ratio(jetons[fg], jetons[bg]) : NaN;
  return { fg, bg, min, desc, r, ok: r >= min };
});
