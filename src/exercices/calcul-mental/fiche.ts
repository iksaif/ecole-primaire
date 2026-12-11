// Calcul mental — fiche imprimable : la mise en page des calculs que tire `questionsFiche`. Pure (lisible par node).
// Une seule mise en page pour toutes les fiches de l'exercice (bilan, par compétence, à la carte) : seuls les réglages changent.
import { documentFiche, ligneNomDate } from '../../impression/document.ts'
import type { ParamsFiche } from '../../noyau/types.ts'
import type { ReglagesDeDefinition } from '../../noyau/definir.ts'
import type DEFINITION from './definition.ts'
import type { CleContenu } from '../../langues/catalogue.ts'
import type { CONTENU } from './textes.ts'
import { libelleOp } from './generateur.ts'
import type { Question } from './generateur.ts'

type Cle = CleContenu<typeof CONTENU>

const CSS = `
      .infos { font-size: .85rem; color: #666; margin: 0 0 .3rem; }
      .question { display: flex; align-items: baseline; gap: .75rem; margin: .85rem 0; }
      .num { min-width: 1.8rem; font-weight: 700; color: #777; font-size: 1rem; }
      .calc { min-width: 180px; font-weight: 800; font-size: 1.3rem; font-family: monospace; }
      .ligne { flex: 1; border-bottom: 1.5px solid #aaa; min-width: 80px; }
      .deux-colonnes { columns: 2; column-gap: 2.5rem; }
      .deux-colonnes .question { break-inside: avoid; margin: .7rem 0; }
      .corrige li { margin: .3rem 0; font-family: monospace; font-size: 1.05rem; }
      .corrige ol { columns: 3; }
    `

// Les calculs longs, ajoutés au CSS seulement quand il le faut (les autres fiches publiées ne changent pas) :
// - sur deux colonnes, « 957 + ___ = 1000 » ou « Moitié de 1000 = » passerait à la ligne : il reste sur une ligne ;
// - dans le corrigé sur trois colonnes, « Moitié de 1000 = 500 » mordrait sur la colonne voisine : deux colonnes.
const LONGUEUR_CALCUL_LONG = 14
const LONGUEUR_CORRIGE_LONG = 18
const CSS_CALCULS_LONGS = '.deux-colonnes .calc { white-space: nowrap; } .deux-colonnes .ligne { min-width: 0; }'
const CSS_CORRIGE_LONG = '.corrige ol { columns: 2; }'

/** Une ligne du corrigé : le calcul avec sa réponse à la place du « ? ». */
const ligneCorrigee = (q: Question, gras: boolean): string => q.texte.replace('?', gras ? `<b>${q.attendu}</b>` : String(q.attendu))

/** Le CSS de la fiche : le commun, plus ce qu'il faut pour les calculs longs. */
function cssDe(questions: Question[], deuxColonnes: boolean): string {
  let css = CSS
  if (deuxColonnes && questions.some(q => q.texte.length >= LONGUEUR_CALCUL_LONG)) css += CSS_CALCULS_LONGS
  if (questions.some(q => ligneCorrigee(q, false).length >= LONGUEUR_CORRIGE_LONG)) css += CSS_CORRIGE_LONG
  return css
}

export function fiche({ questions, reglages, T, langue, police, cssPolices }: ParamsFiche<ReglagesDeDefinition<typeof DEFINITION>, Question[], Cle>): string {
  const niveau = reglages.niveau.toUpperCase()
  const ops = reglages.ops.map(o => libelleOp(o, reglages.niveau, T)).join(', ')
  // « 37 + ___ = 40 » : la case est au milieu du calcul, sans ligne de réponse ; « 7 + 5 = » : la ligne suit le calcul
  const lignes = questions.map((q, i) => `
      <div class="question">
        <span class="num">${i + 1}.</span>
        <span class="calc">${q.trou ? q.texte.replace('?', '___') : q.texte.replace(' = ?', ' =')}</span>
        <span class="ligne" style="${q.trou ? 'border-bottom: none;' : ''}"></span>
      </div>`).join('')
  const deuxColonnes = questions.length > 20
  return documentFiche({
    titre: `${T('titre')} — ${niveau}`, langue, police, cssPolices, css: cssDe(questions, deuxColonnes), largeur: '680px',
    corps: `<p class="infos">${T('pOperations', { ops })} &nbsp;|&nbsp; ${T('pNbQuestions', { n: questions.length })}</p>
    ${ligneNomDate(langue)}
    <div class="${deuxColonnes ? 'deux-colonnes' : ''}">${lignes}</div>
    <section class="corrige"><h2>${T('corrige')}</h2><ol>${questions.map(q => `<li>${ligneCorrigee(q, true)}</li>`).join('')}</ol></section>`,
  })
}
