import { Game } from '@civ-clone/core-game';
import Meets from '@civ-clone/library-diplomacy/Rules/Unit/Meets';
/**
 * Any unit beside another player's city with no units in it, a ship or an aircraft too, meets the city's owner, so the
 *  two may talk before the city can be taken. Only when a person plays one of the two, and not while a ceasefire, peace
 *  or an alliance holds: nothing is taken from a treaty partner without the treaty being broken first. Never the
 *  barbarians, who talk to no one. How often the two may talk is still `civ2-diplomacy`'s to say.
 *
 * `civ2-diplomacy`, as the original (`unit_reveal_surroundings_adjacent`), has a land unit beside an empty city meet its
 *  owner too, but only if the two aren't in contact; after that only units meet, so an empty city falls without a word.
 */
export declare const getRules: (
  game: Pick<Game, 'cities' | 'clients' | 'interactions' | 'units'>
) => Meets[];
export default getRules;
