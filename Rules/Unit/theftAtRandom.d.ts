import { Game } from '@civ-clone/core-game';
import TheftAtRandom from '@civ-clone/civ2-unit/Rules/Unit/TheftAtRandom';
/**
 * A random theft takes any advance the victim knows and the thief doesn't, each as likely: one draw, and only when there
 * is something to take. In a space race it takes one of the spaceship's where it can, as the original does.
 */
export declare const getRules: (game: Game) => TheftAtRandom[];
export default getRules;
