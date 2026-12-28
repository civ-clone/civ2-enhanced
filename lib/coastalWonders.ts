import {
  Colossus,
  DarwinsVoyage,
  Lighthouse,
  MagellansExpedition,
} from '@civ-clone/civ2-wonder/Wonders';
import { COASTAL_WONDER_RULES } from '../RuleIds';
import Wonder from '@civ-clone/core-wonder/Wonder';

/**
 * The Wonders of the sea, which a city builds only on the coast while `COASTAL_WONDERS` is on, with their rules' ids:
 *  the same four as civ1-enhanced's.
 */
export const coastalWonders: [typeof Wonder, string][] = [
  [Colossus, COASTAL_WONDER_RULES.Colossus],
  [Lighthouse, COASTAL_WONDER_RULES.Lighthouse],
  [MagellansExpedition, COASTAL_WONDER_RULES.MagellansExpedition],
  [DarwinsVoyage, COASTAL_WONDER_RULES.DarwinsVoyage],
];

export default coastalWonders;
