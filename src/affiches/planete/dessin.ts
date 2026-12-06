// Le dessin des gestes pour la planète : des cartes (image, geste dans chaque langue de la feuille), dessin commun : src/affiches/cartes.ts.
import type { Rendu } from '../types.ts'
import { CSS_CARTES, dessinerCartes, titreDeLaPage } from '../cartes.ts'
import type { Carte } from '../cartes.ts'
import type { NomEmoji } from '../../images/tables.ts'
import type { Reglages } from './definition.ts'

/** Un geste : son identifiant (le texte `mot.<id>`) et son image. */
interface Geste { id: string, emoji: NomEmoji }

const GESTES: readonly Geste[] = [
  { id: 'lumiere', emoji: 'ampoule' },
  { id: 'robinet', emoji: 'robinet' },
  { id: 'poubelle', emoji: 'poubelle' },
  { id: 'trier', emoji: 'recyclage' },
  { id: 'velo', emoji: 'velo' },
  { id: 'nature', emoji: 'pousse' },
]

export const dessin: Rendu<Reglages>['dessin'] = (r, zone, _T, ctx) => {
  const cartes: Carte[] = GESTES.map(g => ({ emoji: g.emoji, mot: langue => ctx.Tde(langue)(`mot.${g.id}`) }))
  return [{ corps: dessinerCartes(cartes, zone, ctx, { langues: r.langues, enchainement: 'grille' }), titre: titreDeLaPage(r, ctx) }]
}

export const css = CSS_CARTES
