import {
  seeksSpaceshipAdvances,
  spaceshipAdvances,
} from '@civ-clone/civ2-unit/lib/spaceRaceTheft';
import Advance from '@civ-clone/core-science/Advance';
import { EVEN_THEFT_RULE } from '../../RuleIds';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import Player from '@civ-clone/core-player/Player';
import TheftAtRandom from '@civ-clone/civ2-unit/Rules/Unit/TheftAtRandom';
import dependenciesOf from '@civ-clone/civ2-diplomacy/lib/dependenciesOf';
import { stealableAdvances } from '@civ-clone/base-unit-action-steal-technology/lib/stealAdvance';

/**
 * A random theft takes any advance the victim knows and the thief doesn't, each as likely: one draw, and only when there
 * is something to take. In a space race it takes one of the spaceship's where it can, as the original does.
 */
export const getRules = (game: Game): TheftAtRandom[] => [
  new TheftAtRandom(
    EVEN_THEFT_RULE,
    new Effect((thief: Player, victim: Player): typeof Advance | null => {
      const stealable = stealableAdvances(thief, victim, game.playerResearch),
        wanted = seeksSpaceshipAdvances(thief, dependenciesOf(game))
          ? stealable.filter((AdvanceType: typeof Advance): boolean =>
              spaceshipAdvances.includes(AdvanceType)
            )
          : [],
        from = wanted.length > 0 ? wanted : stealable;

      return from.length === 0
        ? null
        : from[Math.floor(game.rng() * from.length)];
    })
  ),
];

export default getRules;
