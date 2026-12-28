import { ActivityGame } from '@civ-clone/civ2-barbarians/lib/activity';
import { RansomGame } from '@civ-clone/base-barbarians/lib/ransom';
import Destroyed from '@civ-clone/core-unit/Rules/Destroyed';
import { Game } from '@civ-clone/core-game';
/**
 * A barbarian leader killed by a civilization pays it his ransom however he dies, so one killed in a stack that another
 *  unit defended pays too. The original pays only for a leader who defends and loses (`unit_combat.cpp` 1080:
 *  `civ2-barbarians:unit/defeated/ransom`, which this takes the place of while `BARBARIAN_LEADER_RANSOM` is on), and as
 *  much: 50 gold for each level of barbarian activity. On `Destroyed` rather than `Defeated`, as the units dying with a
 *  defender are only destroyed. Disbanding passes no player, so a leader who gives up pays nothing.
 */
export declare const getRules: (
  game: ActivityGame & RansomGame & Pick<Game, 'cities' | 'units'>
) => Destroyed[];
export default getRules;
