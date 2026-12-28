import { RefusedBuildsGame } from '../../lib/refusedBuilds';
import Complete from '@civ-clone/core-science/Rules/Complete';
/**
 * A discovery can make what a city is building obsolete, as Feudalism does Warriors: the city stops and its player
 *  chooses again. `civ2-unit` goes on building it. The original does too, but completes it as the unit that replaced it,
 *  where one of the same role comes with that advance (`city_process_production_unit`), which `civ2-unit` doesn't do.
 *
 * Only the discoverer's cities: another player's discovery makes nothing obsolete in Civilization II but a Wonder, whose
 *  building it never stops.
 */
export declare const getRules: (game: RefusedBuildsGame) => Complete[];
export default getRules;
