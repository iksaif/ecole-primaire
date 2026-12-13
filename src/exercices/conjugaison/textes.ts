// Conjugaison — textes de CONTENU, toujours en français (`contenu: 'fr'` : la fiche n'a pas de breton) : titre, noms des temps et des
// groupes, consignes de la fiche. « corrige » vient de `communs`. Les textes de l'INTERFACE (réglages, jeu, et les mêmes noms de temps et
// de groupes, traduits) sont dans src/langues/<langue>/textes/conjugaison.ts. Formes : src/data/conjugaison.js.
import { catalogue } from '../../langues/catalogue.ts'

export const CONTENU = catalogue({
  titre: 'Conjugaison',
  groupe: { aux: 'auxiliaire', g1: '1er groupe', g2: '2e groupe', g3: '3e groupe' },
  temps: {
    present: 'Présent', imparfait: 'Imparfait', futur: 'Futur', 'passe-compose': 'Passé composé', 'passe-simple': 'Passé simple',
    'plus-que-parfait': 'Plus-que-parfait',
  },
  ficheLacunes: 'Complète les terminaisons',
  ficheComplet: 'Écris les formes complètes',
  // titres des fiches publiées (pages /telechargements/) : un par temps, la classe en `{niveau}` (la même fiche existe du CE1 au CM2)
  fiche: {
    present: {
      court: 'Le présent',
      titre: 'Conjugaison {niveau} : le présent',
      description: 'Conjuguer au présent les verbes du programme du {niveau}, en tableaux, avec corrigé. Fiche de conjugaison à imprimer.',
    },
    imparfait: {
      court: "L'imparfait",
      titre: "Conjugaison {niveau} : l'imparfait",
      description: "Conjuguer à l'imparfait les verbes du programme du {niveau}, en tableaux, avec corrigé. Fiche de conjugaison à imprimer.",
    },
    futur: {
      court: 'Le futur',
      titre: 'Conjugaison {niveau} : le futur',
      description: 'Conjuguer au futur les verbes du programme du {niveau}, en tableaux, avec corrigé. Fiche de conjugaison à imprimer.',
    },
    'passe-compose': {
      court: 'Le passé composé',
      titre: 'Conjugaison {niveau} : le passé composé',
      description: 'Conjuguer au passé composé les verbes du programme du {niveau}, en tableaux, avec corrigé. Fiche de conjugaison à imprimer.',
    },
    'radical-variable': {
      court: 'Verbes à radical variable',
      titre: 'Conjugaison {niveau} : les verbes en -cer, -ger, -eler, -eter, -yer',
      description: 'Commencer, manger, appeler, jeter, acheter, nettoyer au présent, à l’imparfait et au futur : les verbes dont le radical change. Fiche {niveau} avec corrigé.',
    },
    'passe-simple': {
      court: 'Le passé simple',
      titre: 'Conjugaison {niveau} : le passé simple',
      description: 'Conjuguer au passé simple les verbes du programme du {niveau}, en tableaux, avec corrigé. Fiche de conjugaison à imprimer.',
    },
    'plus-que-parfait': {
      court: 'Le plus-que-parfait',
      titre: 'Conjugaison {niveau} : le plus-que-parfait',
      description: 'Conjuguer au plus-que-parfait les verbes du programme du {niveau}, en tableaux, avec corrigé. Fiche de conjugaison à imprimer.',
    },
  },
})
