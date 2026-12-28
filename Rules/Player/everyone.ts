import {
  EVERYONE_PAYS_UPKEEP_RULE,
  EVERYONE_POLLUTES_RULE,
} from '../../RuleIds';
import Effect from '@civ-clone/core-rule/Effect';
import PaysUpkeep from '@civ-clone/civ2-city-improvement/Rules/PaysUpkeep';
import Pollutes from '@civ-clone/civ2-city-improvement/Rules/Pollutes';

/**
 * Computer players pay upkeep and pollute as a person does, each while its set is on. civ2-city-improvement asks these
 * of anyone but a person, and has no such rule of its own, so with both off only a person does either.
 */
export const getRules = (): (PaysUpkeep | Pollutes)[] => [
  new PaysUpkeep(EVERYONE_PAYS_UPKEEP_RULE, new Effect((): boolean => true)),
  new Pollutes(EVERYONE_POLLUTES_RULE, new Effect((): boolean => true)),
];

export default getRules;
