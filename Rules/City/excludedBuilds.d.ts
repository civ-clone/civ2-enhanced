import { RefusedBuildsGame } from '../../lib/refusedBuilds';
import BuildingComplete from '@civ-clone/core-city-build/Rules/BulidingComplete';
import Captured from '@civ-clone/core-city/Rules/Captured';
import { Game } from '@civ-clone/core-game';
/**
 * A build that something its player has just gained stands in for is dropped, and its player chooses again: a Granary
 *  under way when its player completes the Pyramids, or takes the city that holds them. The original asks only when an
 *  item is chosen (`city_can_build_improvement`), and completes it for nothing.
 *
 * At `Low`, after the rules that put what was gained in its registry, whatever order the packages load in. The captured
 *  city's own build is left to `CAPTURED_CITY_BUILD`.
 */
export declare const getRules: (
  game: RefusedBuildsGame & Pick<Game, 'wonders'>
) => (BuildingComplete | Captured)[];
export default getRules;
