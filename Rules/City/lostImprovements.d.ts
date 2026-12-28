import { RefusedBuildsGame } from '../../lib/refusedBuilds';
import CitySabotaged from '@civ-clone/base-unit-action-industrial-sabotage/Rules/CitySabotaged';
import ProcessYield from '@civ-clone/core-city/Rules/ProcessYield';
import Sold from '@civ-clone/core-treasury/Rules/Sold';
/**
 * A build that needs an improvement its city has lost is dropped, and its player chooses again: a Bank once the
 *  Marketplace is sold, sabotaged or can't be paid for. The original asks only when an item is chosen
 *  (`city_can_build_improvement`), and completes the Bank without its Marketplace.
 *
 * These are the ways a standing city loses an improvement, but for its capture, which is `CAPTURED_CITY_BUILD`'s. Each
 *  runs at `Low`, after the rule that takes the improvement, whatever order the packages load in.
 */
export declare const getRules: (
  game: RefusedBuildsGame
) => (CitySabotaged | ProcessYield | Sold)[];
export default getRules;
