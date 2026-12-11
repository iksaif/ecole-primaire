// Le dessin des décompositions d'un nombre n : en tête le total (n en grand et n ronds), puis une rangée par façon de le faire (« 0 et n » à « n et 0 »
// en GS, sans les extrêmes en MS). Chaque rangée montre n ronds : les premiers pleins, les autres creux (lisible aussi en noir et blanc), la couleur
// redoublant la forme ; à gauche les deux chiffres, chacun dans un rond de sa sorte (plein ou creux), pour qu'on ne lise jamais « 33 ». De 7 à 10 : un
// petit espace après le cinquième rond (une main, puis le reste). Une seule colonne de rangées, ou deux en paysage pour que les ronds restent grands. Pur : lisible par node.
import { txt } from '../../impression/affiches/cadre.ts'
import type { Rendu } from '../types.ts'
import type { Reglages } from './definition.ts'

const COULEUR_A = '#d9480f'
const COULEUR_B = '#1d4e9e'
/** trait des ronds creux (mm) */
const EPAISSEUR_ANNEAU = 1.4

export const dessin: Rendu<Reglages>['dessin'] = (r, { W, H }, _T, ctx) => {
  // les façons de faire n : « 0 et n » à « n et 0 » ; sans le zéro : de 1 à n − 1
  const rangs = r.zero ? Array.from({ length: r.n + 1 }, (_, k) => k) : Array.from({ length: r.n - 1 }, (_, k) => k + 1)
  // le total en tête, au-dessus des rangées
  const hTete = H * 0.12
  const hRangees = H - hTete - 3
  // deux colonnes de rangées seulement en paysage et au-delà de 6 ; sinon une seule
  const colonnes = r.n > 6 && W > H ? 2 : 1
  const parColonne = Math.ceil(rangs.length / colonnes)
  const l = W / colonnes
  const h = hRangees / parColonne
  // la rangée : les chiffres à gauche (deux ronds), puis n ronds sur la largeur qui reste (de 7 à 10, un espace de plus après la première main)
  const rondChiffre = Math.min(h * 0.7, l * 0.12)
  const largeurChiffres = r.chiffres ? rondChiffre * 2 + 10 : 0
  const avecMain = r.n >= 7
  const unites = r.n + (avecMain ? 0.5 : 0)
  const pas = (l - largeurChiffres - 8) / unites
  const diametre = Math.min(h * 0.62, pas * 0.86)
  const centreRond = (x0: number, j: number): number => x0 + largeurChiffres + 5 + pas * (j + 0.5 + (avecMain && j >= 5 ? 0.5 : 0))

  // un nombre dans le rond de son groupe, centré sur la hauteur de ses chiffres (celle des majuscules) et non sur la ligne de texte, qui
  // le placerait trop bas. La taille se règle sur l'intérieur de l'anneau (le rond creux a un trait épais) : chiffres hauts d'environ la
  // moitié de cet intérieur, assez étroits pour garder une marge (10 : deux chiffres) ; le rond plein garde la même taille que son voisin
  const nomPolice = ctx.nomPolice()
  const hauteurChiffre = ctx.mesure.metriques(nomPolice).majuscule
  const interieur = rondChiffre - 2 * EPAISSEUR_ANNEAU
  const chiffreDansRond = (cx: number, cy: number, n: number, couleur: string): string => {
    const largeur = ctx.mesure.largeur(String(n), nomPolice, true)
    const taille = Math.min(interieur * 0.52 / hauteurChiffre, interieur * 0.72 / largeur)
    return txt(cx, cy + taille * hauteurChiffre / 2, n, taille, { gras: true, couleur, base: 'alphabetic' })
  }

  // un rond : plein (groupe A) ou creux (groupe B), dans la couleur de son groupe
  const rond = (cx: number, cy: number, rayon: number, plein: boolean, couleur: string): string => (plein
    ? `<circle cx="${cx}" cy="${cy}" r="${rayon}" fill="${couleur}"/>`
    : `<circle cx="${cx}" cy="${cy}" r="${rayon - EPAISSEUR_ANNEAU / 2}" fill="#fff" stroke="${couleur}" stroke-width="${EPAISSEUR_ANNEAU}"/>`)

  const rangee = (k: number, i: number): string => {
    const colonne = Math.floor(i / parColonne), ligne = i % parColonne
    const x0 = colonne * l, yc = hTete + ligne * h + h / 2
    let s = `<rect x="${x0 + 1}" y="${hTete + ligne * h + 1}" width="${l - 2}" height="${h - 2}" rx="3" fill="${ligne % 2 ? '#fff' : '#f6f8fb'}" stroke="#d5dbe5" stroke-width="0.4"/>`
    if (r.chiffres) {
      const cA = x0 + 5 + rondChiffre / 2, cB = cA + rondChiffre + 4
      s += rond(cA, yc, rondChiffre / 2, true, COULEUR_A) + chiffreDansRond(cA, yc, k, '#fff')
      s += rond(cB, yc, rondChiffre / 2, false, COULEUR_B) + chiffreDansRond(cB, yc, r.n - k, COULEUR_B)
    }
    for (let j = 0; j < r.n; j++) s += rond(centreRond(x0, j), yc, diametre / 2, j < k, j < k ? COULEUR_A : COULEUR_B)
    return s
  }

  // l'en-tête : le total en grand, puis n ronds noirs
  const tailleTete = hTete * 0.62
  const diamTete = Math.min(hTete * 0.5, (W - 3 * tailleTete) / (r.n * 1.4))
  let tete = txt(W / 2 - (r.n * diamTete * 1.4) / 2 - tailleTete * 0.4, hTete / 2, r.n, tailleTete, { gras: true, couleur: '#222' })
  for (let j = 0; j < r.n; j++) tete += `<circle cx="${W / 2 + tailleTete * 0.3 - (r.n * diamTete * 1.4) / 2 + diamTete * 1.4 * (j + 0.5)}" cy="${hTete / 2}" r="${diamTete / 2}" fill="#222"/>`

  return [`<svg width="${W}mm" height="${H}mm" viewBox="0 0 ${W} ${H}">${tete}${rangs.map(rangee).join('')}</svg>`]
}

// CSS propre à l'affiche (ajouté après celui du cadre) : le SVG hérite la police du texte
export const css = 'svg { display: block; flex: none; } svg text { font-family: inherit; }'
