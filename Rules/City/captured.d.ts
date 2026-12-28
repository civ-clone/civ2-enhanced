import Captured from '@civ-clone/core-city/Rules/Captured';
import { Game } from '@civ-clone/core-game';
/**
 * A captured city stops building what it was, whoever takes it: the item was its previous owner's choice, one the new
 *  owner may not be able to build, or want. The original has a computer player choose again too, and leaves a person
 *  building an item they can build, or else the best defender (`city_capture_aftermath_rehome_units`); `civ2-city` keeps
 *  the item for both (`civ2-city:city/captured/keep-build`, which this takes the place of while `CAPTURED_CITY_BUILD` is
 *  on).
 *
 * It runs where that rule does, after `civ2-city` has emptied the shields and before `city:captured` is raised. The city
 *  is taken off Auto here as well, so that nothing chooses for the new owner as the build is cleared, whatever order the
 *  rules are in.
 */
export declare const getRules: (game: Pick<Game, 'cityBuilds'>) => Captured[];
export default getRules;
