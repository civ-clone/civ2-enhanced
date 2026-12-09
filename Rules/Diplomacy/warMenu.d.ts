import { Game } from '@civ-clone/core-game';
import ProposalAvailable from '@civ-clone/base-diplomacy/Rules/ProposalAvailable';
/**
 * The person's favours menu offers war only on a civilization the person is in contact with
 *  (civ-clone/web-renderer#1085). Takes the place of `civ2-diplomacy`'s rule, which, as the original, offers war on
 *  every other civilization, met or not.
 */
export declare const getRules: (game: Game) => ProposalAvailable[];
export default getRules;
