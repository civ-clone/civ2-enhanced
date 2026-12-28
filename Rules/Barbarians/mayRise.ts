import { ANY_CITY_MAY_RISE_RULE } from '../../RuleIds';
import Effect from '@civ-clone/core-rule/Effect';
import MayRise from '@civ-clone/civ2-barbarians/Rules/MayRise';

/** An uprising may gather near the city drawn, whoever's it is: civ2-barbarians asks this of any but a person's. */
export const getRules = (): MayRise[] => [
  new MayRise(ANY_CITY_MAY_RISE_RULE, new Effect((): boolean => true)),
];

export default getRules;
