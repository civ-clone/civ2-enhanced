import {
  distanceBetween,
  rebelCitiesOf,
} from '@civ-clone/civ2-player/lib/civilWar';
import { CIVIL_WAR_LEAVES_A_CITY_RULE } from '../../RuleIds';
import City from '@civ-clone/core-city/City';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import Player from '@civ-clone/core-player/Player';
import RebelCities from '@civ-clone/base-civil-war/Rules/RebelCities';

/**
 * The rebels take the cities civ2-player's rule gives them, in whose place this runs, but never the loser's last: with
 * them all chosen, the one nearest the capital, the earliest of two as near, stays, as Civilization's civil war has it.
 * The original lets them all go, as when the capital outgrew the rest or stood alone on its island, which would leave a
 * person out of the game.
 */
export const getRules = (game: Game): RebelCities[] => [
  new RebelCities(
    CIVIL_WAR_LEAVES_A_CITY_RULE,
    new Effect((loser: Player, lost: City): City[] => {
      const rebels = rebelCitiesOf(game, loser, lost),
        cities = game.cities
          .getByPlayer(loser)
          .filter((city: City): boolean => city !== lost && !city.destroyed());

      if (rebels.length < cities.length) {
        return rebels;
      }

      const distance = (city: City): number =>
          distanceBetween(lost.tile(), city.tile()),
        nearest = Math.min(...cities.map(distance)),
        kept = cities.find((city: City): boolean => distance(city) === nearest);

      return rebels.filter((city: City): boolean => city !== kept);
    })
  ),
];

export default getRules;
