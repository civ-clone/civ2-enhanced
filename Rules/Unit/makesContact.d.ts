import { Game } from '@civ-clone/core-game';
import MakesContact from '@civ-clone/library-diplomacy/Rules/Unit/MakesContact';
/**
 * Any unit, a ship or an aircraft too, wherever it is, makes first contact with the owners of the units beside it and of
 * any city beside it, an empty one included. civ2-diplomacy asks this besides its own meetings, says when, and leaves
 * the barbarians out; two computer players still decide how they get on as they do when they meet on land.
 */
export declare const getRules: (
  game: Pick<Game, 'cities' | 'units'>
) => MakesContact[];
export default getRules;
