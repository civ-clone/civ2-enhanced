import {
  ActivityGame,
  activityLevel,
} from '@civ-clone/civ2-barbarians/lib/activity';
import payRansom, { RansomGame } from '@civ-clone/base-barbarians/lib/ransom';
import Criterion from '@civ-clone/core-rule/Criterion';
import Destroyed from '@civ-clone/core-unit/Rules/Destroyed';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import Player from '@civ-clone/core-player/Player';
import { RANSOM_RULE } from '../../RuleIds';
import Unit from '@civ-clone/core-unit/Unit';
import isBarbarian from '@civ-clone/base-civilization-barbarian/isBarbarian';
import { isLeader } from '@civ-clone/civ2-barbarians/lib/units';
import ransom from '@civ-clone/civ2-barbarians/lib/ransom';

/**
 * A barbarian leader killed by a civilization pays it his ransom however he dies, so one killed in a stack that another
 *  unit defended pays too. The original pays only for a leader who defends and loses (`unit_combat.cpp` 1080:
 *  `civ2-barbarians:unit/defeated/ransom`, which this takes the place of while `BARBARIAN_LEADER_RANSOM` is on), and as
 *  much: 50 gold for each level of barbarian activity. On `Destroyed` rather than `Defeated`, as the units dying with a
 *  defender are only destroyed. Disbanding passes no player, so a leader who gives up pays nothing.
 */
export const getRules = (
  game: ActivityGame & RansomGame & Pick<Game, 'cities' | 'units'>
): Destroyed[] => [
  new Destroyed(
    RANSOM_RULE,
    new Criterion(
      (unit: Unit): boolean => isBarbarian(unit.player()) && isLeader(unit)
    ),
    new Criterion(
      (unit: Unit, player: Player | null): boolean =>
        player !== null && !isBarbarian(player)
    ),
    // A returning civilization's place is cleared of barbarians in its name (`civ2-game-end`), before it has a city or
    //  anything to fight with.
    new Criterion(
      (unit: Unit, player: Player | null): boolean =>
        game.cities.getByPlayer(player as Player).length > 0 ||
        game.units
          .getByPlayer(player as Player)
          .some((own: Unit): boolean => own.attack().value() > 0)
    ),
    // Once: a leader aboard a ship goes down with it, and then comes up again in the defeated stack.
    new Criterion((unit: Unit): boolean => !unit.destroyed()),
    new Effect((unit: Unit, player: Player | null): void =>
      payRansom(game, player as Player, unit, ransom(activityLevel(game)))
    )
  ),
];

export default getRules;
