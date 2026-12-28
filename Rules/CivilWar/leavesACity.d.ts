import { Game } from '@civ-clone/core-game';
import RebelCities from '@civ-clone/base-civil-war/Rules/RebelCities';
/**
 * The rebels take the cities civ2-player's rule gives them, in whose place this runs, but never the loser's last: with
 * them all chosen, the one nearest the capital, the earliest of two as near, stays, as Civilization's civil war has it.
 * The original lets them all go, as when the capital outgrew the rest or stood alone on its island, which would leave a
 * person out of the game.
 */
export declare const getRules: (game: Game) => RebelCities[];
export default getRules;
