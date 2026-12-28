import {
  RefusedBuildsGame,
  dropRefusedBuilds,
  idsNaming,
} from '../../lib/refusedBuilds';
import Advance from '@civ-clone/core-science/Advance';
import Complete from '@civ-clone/core-science/Rules/Complete';
import { DROP_OBSOLETE_BUILDS_RULE } from '../../RuleIds';
import Effect from '@civ-clone/core-rule/Effect';
import PlayerResearch from '@civ-clone/core-science/PlayerResearch';

/**
 * The start of the ids of civ2-unit's rules that refuse a unit an advance has outclassed, written by hand there and so
 *  named by no `obsoletedBy` entry: a weak defender once Gunpowder is known, a weak mounted attacker once Chivalry is,
 *  and, for a computer player, any unit a better one of its role replaces. They are asked at every discovery, as only
 *  a discovery makes them refuse what a city could build before.
 */
const outclassed =
  /^civ2-unit:city\/build\/(outclassed-defender|outclassed-mounted|computer-outclassed)\//;

/**
 * A discovery can make what a city is building obsolete, as Feudalism does Warriors: the city stops and its player
 *  chooses again. `civ2-unit` goes on building it. The original does too, but completes it as the unit that replaced it,
 *  where one of the same role comes with that advance (`city_process_production_unit`), which `civ2-unit` doesn't do.
 *
 * Only the discoverer's cities: another player's discovery makes nothing obsolete in Civilization II but a Wonder, whose
 *  building it never stops.
 */
export const getRules = (game: RefusedBuildsGame): Complete[] => [
  new Complete(
    DROP_OBSOLETE_BUILDS_RULE,
    new Effect((playerResearch: PlayerResearch, advance: Advance): void => {
      const ids = idsNaming(game, 'obsoletedBy', advance);

      dropRefusedBuilds(
        game,
        game.cities.getByPlayer(playerResearch.player()),
        (id: string): boolean => ids.includes(id) || outclassed.test(id)
      );
    })
  ),
];

export default getRules;
