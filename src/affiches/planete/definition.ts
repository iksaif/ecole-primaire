// Les gestes pour la planète : six gestes simples pour protéger l'environnement (lumière, eau, poubelle, tri, à pied ou à vélo, plantes et
// animaux), une carte par geste. Programme (protéger-environnement) : agir de manière autonome pour le respect de l'environnement en GS, « agir
// pour protéger l'environnement » du CP au CE2. Rien qui dépende des consignes de tri d'une commune (couleur des poubelles). Dessin : cartes.ts.
import { definirAffiche } from '../definir.ts'
import { D, K } from '../../noyau/ids.ts'
import { CODES } from '../../langues/registre.ts'
import type { ReglagesDeAffiche } from '../types.ts'

const definition = definirAffiche({
  id: 'planete',
  domaine: D.vivant,
  emoji: 'pousse',
  langues: CODES,
  bilingue: true,
  orientations: ['landscape', 'portrait'],
  formats: ['A4', 'A3'],
  competences: [K.protegerEnvironnement],
  variantes: {
    gestes: { classes: ['gs', 'cp', 'ce1', 'ce2'], slug: 'affiche-gestes-pour-la-planete' },
  },
})

export default definition
export type Reglages = ReglagesDeAffiche<typeof definition>
