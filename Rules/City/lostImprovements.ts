import {
  DROP_BUILDS_NEEDING_SABOTAGED_RULE,
  DROP_BUILDS_NEEDING_SOLD_RULE,
  DROP_BUILDS_NEEDING_UNSUPPORTED_RULE,
} from '../../RuleIds';
import {
  RefusedBuildsGame,
  dropBuildLackingImprovement,
} from '../../lib/refusedBuilds';
import City from '@civ-clone/core-city/City';
import CityImprovement from '@civ-clone/core-city-improvement/CityImprovement';
import CitySabotaged from '@civ-clone/base-unit-action-industrial-sabotage/Rules/CitySabotaged';
import Effect from '@civ-clone/core-rule/Effect';
import Low from '@civ-clone/core-rule/Priorities/Low';
import ProcessYield from '@civ-clone/core-city/Rules/ProcessYield';
import Sold from '@civ-clone/core-treasury/Rules/Sold';
import Unit from '@civ-clone/core-unit/Unit';

/**
 * A build that needs an improvement its city has lost is dropped, and its player chooses again: a Bank once the
 *  Marketplace is sold, sabotaged or can't be paid for. The original asks only when an item is chosen
 *  (`city_can_build_improvement`), and completes the Bank without its Marketplace.
 *
 * These are the ways a standing city loses an improvement, but for its capture, which is `CAPTURED_CITY_BUILD`'s. Each
 *  runs at `Low`, after the rule that takes the improvement, whatever order the packages load in.
 */
export const getRules = (
  game: RefusedBuildsGame
): (CitySabotaged | ProcessYield | Sold)[] => [
  new Sold(
    DROP_BUILDS_NEEDING_SOLD_RULE,
    new Low(),
    new Effect((cityImprovement: CityImprovement): void =>
      dropBuildLackingImprovement(game, cityImprovement.city())
    )
  ),
  new CitySabotaged(
    DROP_BUILDS_NEEDING_SABOTAGED_RULE,
    new Low(),
    new Effect((unit: Unit, city: City): void =>
      dropBuildLackingImprovement(game, city)
    )
  ),
  new ProcessYield(
    DROP_BUILDS_NEEDING_UNSUPPORTED_RULE,
    new Low(),
    new Effect((cityYield: unknown, city: City): void =>
      dropBuildLackingImprovement(game, city)
    )
  ),
];

export default getRules;
