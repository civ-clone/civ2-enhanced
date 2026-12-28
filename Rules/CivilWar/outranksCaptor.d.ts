import CivilWar from '@civ-clone/base-civil-war/Rules/CivilWar';
import { Game } from '@civ-clone/core-game';
/**
 * An empire splits when it outranks whoever took its capital, a person's too, as civ1-enhanced has it. In the place of
 * civ2-player's two rules, a computer player's only, and weaker than which player; its others still hold: the Palace
 * city, of more than 4. The barbarians have no rank, so any empire outranks them.
 */
export declare const getRules: (game: Game) => CivilWar[];
export default getRules;
