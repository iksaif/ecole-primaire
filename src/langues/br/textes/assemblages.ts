// Textes de l'interface — Assemblages de formes (breton). Traduction automatique : les passages marqués
// « br: à relire » sont à faire vérifier par un brittophone (`npm run i18n:relecture`).
import type { Traductions } from '../../types.ts'
import type fr from '../../fr/textes/assemblages.ts'

export default {
  titre: 'Strollad stummoù', // br: à relire
  description: "Follenn da droc'hañ : lakaat pe adkrouiñ ur strollad stummoù", // br: à relire
  intro: "Troc'hañ a reer karrezioù, skouergornegoù ha tric'hornioù, goude lakaat anezho war ur skouer (derez bihan) pe adkrouiñ ar skouer er framm (derez krenn ha bras).", // br: à relire
  nbModeles: 'Pet skouer ?', // br: à relire
  modele: 'Ar skouer', // br: à relire
  modele_couleur: 'E liv, da adober', // br: à relire
  modele_ombre: 'E skeud, da leuniañ', // br: à relire
} satisfies Traductions<typeof fr>
