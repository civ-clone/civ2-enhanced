import { CIVIL_WAR_OUTRANKS_CAPTOR_RULE } from '../../RuleIds';
import City from '@civ-clone/core-city/City';
import CivilWar from '@civ-clone/base-civil-war/Rules/CivilWar';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import Player from '@civ-clone/core-player/Player';
import { captureRanks } from '@civ-clone/civ2-player/lib/civilWar';
import isBarbarian from '@civ-clone/base-civilization-barbarian/isBarbarian';

/**
 * An empire splits when it outranks whoever took its capital, a person's too, as civ1-enhanced has it. In the place of
 * civ2-player's two rules, a computer player's only, and weaker than which player; its others still hold: the Palace
 * city, of more than 4. The barbarians have no rank, so any empire outranks them.
 */
export const getRules = (game: Game): CivilWar[] => [
  new CivilWar(
    CIVIL_WAR_OUTRANKS_CAPTOR_RULE,
    new Effect((city: City, captor: Player, loser: Player): boolean => {
      if (isBarbarian(loser)) {
        return false;
      }

      if (isBarbarian(captor)) {
        return true;
      }

      const ranks = captureRanks(game, city, loser),
        [captors, losers] = [ranks.get(captor), ranks.get(loser)];

      return captors !== undefined && losers !== undefined && captors < losers;
    })
  ),
];

export default getRules;
