// Trier les images — définition : QUI peut faire quoi (modèle : ../exemple/definition.ts, qui commente chaque mécanisme).
// Programme (src/data/programme.ts) : ranger des images par catégorie (PS-GS), reconnaître des matériaux (PS-GS), comment un animal se
// déplace et ce dont il a besoin, ici ce qu'il mange (MS-GS). Chaque thème travaille une compétence (corpus.ts). Pas de lecture ni
// d'écriture : l'enfant touche la bonne boîte, la consigne est dite. PS : deux boîtes et deux thèmes seulement (BO n° 19 : manipuler d'abord).
// CP : vivant, non vivant ou fabriqué par un être vivant (vivant-non-vivant). De la GS au CE2 : où va ce déchet (proteger-environnement), proposé
// sans être coché d'office en GS (les fiches déjà publiées de la GS ne changent pas).
// Les valeurs du réglage `themes` sont aussi celles des réglages mémorisés des visiteurs : elles ne changent pas.
import { definir, choix, cases, herite, NB_LIBRE } from '../../noyau/definir.ts'
import { K, D } from '../../noyau/ids.ts'
import type { CompetenceId } from '../../noyau/types.ts'

/** Les compétences d'une fiche de maternelle : la sienne d'abord, puis les autres de l'exercice en MS-GS (comme avant le tri des déchets). */
const maternelle = (k: CompetenceId): CompetenceId[] => [k, ...[K.categoriesMots, K.materiauxObjets, K.deplacementsAnimaux, K.besoinsVivants].filter(x => x !== k)]

export default definir({
  id: 'trier',
  route: '/maternelle/trier',
  domaine: D.vivant,
  autresDomaines: [D.oral, D.objetsTechniques],
  emoji: 'puzzle',
  niveauDefaut: 'ms',
  competences: [K.categoriesMots, K.materiauxObjets, K.deplacementsAnimaux, K.besoinsVivants, K.vivantNonVivant, K.protegerEnvironnement],

  reglages: { nbQ: choix([5, 10], { defaut: 10, libre: NB_LIBRE }) },

  niveaux: {
    ps: { reglages: { nbQ: choix([5, 10], { defaut: 5, libre: NB_LIBRE }), themes: cases(['groupes', 'matieres']) } },
    ms: { reglages: { themes: cases(['groupes', 'matieres', 'deplacements', 'mange']) } },
    gs: herite('ms', { reglages: { themes: cases(['groupes', 'matieres', 'deplacements', 'mange', 'dechets'], { defaut: ['groupes', 'matieres', 'deplacements', 'mange'] }) } }),
    cp: { reglages: { themes: cases(['vivant', 'dechets']) } },
    // au CE1 et au CE2, seul le tri des déchets : les autres compétences de l'exercice au programme de ces classes n'y sont pas travaillées
    ce1: { sauf: [K.besoinsVivants], reglages: { themes: cases(['dechets']) } },
    ce2: herite('ce1', { sauf: [K.deplacementsAnimaux] }),
  },

  // une fiche par thème, de la MS à la GS (la PS a peu de fiches : manipuler d'abord) ; le bilan d'une classe existe toujours. Les compétences de
  // chaque fiche sont écrites : sans elles, une fiche prend toutes celles de l'exercice au programme de ses classes (le tri des déchets ne
  // doit pas apparaître sous « catégories de mots »). Les quatre fiches de maternelle gardent celles qu'elles avaient avant le tri des déchets.
  fiches: [
    { id: 'groupes', competence: K.categoriesMots, niveau: 'ms', classes: ['ms', 'gs'], competences: maternelle(K.categoriesMots), reglages: { themes: ['groupes'] } },
    { id: 'matieres', competence: K.materiauxObjets, niveau: 'ms', classes: ['ms', 'gs'], competences: maternelle(K.materiauxObjets), reglages: { themes: ['matieres'] } },
    { id: 'deplacements', competence: K.deplacementsAnimaux, niveau: 'ms', classes: ['ms', 'gs'], competences: maternelle(K.deplacementsAnimaux), reglages: { themes: ['deplacements'] } },
    { id: 'mange', competence: K.besoinsVivants, niveau: 'ms', classes: ['ms', 'gs'], competences: maternelle(K.besoinsVivants), reglages: { themes: ['mange'] } },
    { id: 'vivant', competence: K.vivantNonVivant, niveau: 'cp', classes: ['cp'], competences: [K.vivantNonVivant], reglages: { themes: ['vivant'] } },
    { id: 'dechets', competence: K.protegerEnvironnement, niveau: 'cp', classes: ['gs', 'cp', 'ce1', 'ce2'], competences: [K.protegerEnvironnement], reglages: { themes: ['dechets'] } },
  ],
})
