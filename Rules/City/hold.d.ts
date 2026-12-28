import { Game } from '@civ-clone/core-game';
import Hold from '@civ-clone/core-city-build/Rules/Hold';
/**
 * A city of size 1 doesn't complete Settlers or Engineers until it is size 2: the build stays, with its shields, and is
 *  completed the first turn the city is size 2, which they take it back to. A city that can never grow goes on adding
 *  shields to a build it can't finish, which is taken over the city removing itself.
 *
 * Only where they would remove the city: the original (`city_process_production_unit`) lets the player's only city keep
 *  its citizen, so that one builds them at once here too. For any other of a person's it asks first, and on Chieftain it
 *  waits as this does; civ2-unit does neither, and removes the city
 *  (`civ2-unit:city/building-complete/settlers-shrink-city`).
 */
export declare const getRules: (
  game: Pick<Game, 'cities' | 'cityGrowth' | 'rules'>
) => Hold[];
export default getRules;
