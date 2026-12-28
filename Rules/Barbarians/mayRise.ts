import { ANY_CITY_MAY_RISE_RULE } from '../../RuleIds';
import Effect from '@civ-clone/core-rule/Effect';
import City from '@civ-clone/core-city/City';
import MayRise from '@civ-clone/civ2-barbarians/Rules/MayRise';
import isBarbarian from '@civ-clone/base-civilization-barbarian/isBarbarian';

/** An uprising may gather near any city drawn but the barbarians' own: civ2-barbarians asks this of any but a person's. */
export const getRules = (): MayRise[] => [
  new MayRise(
    ANY_CITY_MAY_RISE_RULE,
    new Effect((city: City): boolean => !isBarbarian(city.player()))
  ),
];

export default getRules;
