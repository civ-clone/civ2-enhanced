import {
  DROP_EXCLUDED_BUILDS_CAPTURED_RULE,
  DROP_EXCLUDED_BUILDS_COMPLETE_RULE,
} from '../../RuleIds';
import {
  RefusedBuildsGame,
  dropRefusedBuilds,
  idsNaming,
} from '../../lib/refusedBuilds';
import { BuildableInstance } from '@civ-clone/core-city-build/Buildable';
import BuildingComplete from '@civ-clone/core-city-build/Rules/BulidingComplete';
import Captured from '@civ-clone/core-city/Rules/Captured';
import City from '@civ-clone/core-city/City';
import CityBuild from '@civ-clone/core-city-build/CityBuild';
import CityImprovement from '@civ-clone/core-city-improvement/CityImprovement';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import Low from '@civ-clone/core-rule/Priorities/Low';
import Player from '@civ-clone/core-player/Player';
import { wonderExclusions } from '@civ-clone/civ2-city-improvement/Rules/City/build';

/**
 * The ids of the rules `gained` may now make refuse a build: the `excludedBy` entries that name it, and
 *  `civ2-city-improvement`'s rules for the improvements a Wonder stands in for, which are written by hand.
 */
const excluding = (
  game: Pick<Game, 'requirements'>,
  gained: object
): string[] => [
  ...idsNaming(game, 'excludedBy', gained),
  ...wonderExclusions
    .filter(([, WonderType]): boolean => gained instanceof WonderType)
    .map(
      ([Improvement]): string =>
        `civ2-city-improvement:city/build/excluded-by-wonder/${Improvement.name}`
    ),
];

/**
 * A build that something its player has just gained stands in for is dropped, and its player chooses again: a Granary
 *  under way when its player completes the Pyramids, or takes the city that holds them. The original asks only when an
 *  item is chosen (`city_can_build_improvement`), and completes it for nothing.
 *
 * At `Low`, after the rules that put what was gained in its registry, whatever order the packages load in. The captured
 *  city's own build is left to `CAPTURED_CITY_BUILD`.
 */
export const getRules = (
  game: RefusedBuildsGame & Pick<Game, 'wonders'>
): (BuildingComplete | Captured)[] => [
  new BuildingComplete(
    DROP_EXCLUDED_BUILDS_COMPLETE_RULE,
    new Low(),
    new Effect((cityBuild: CityBuild, built: BuildableInstance): void => {
      const ids = excluding(game, built);

      if (ids.length === 0) {
        return;
      }

      const city = cityBuild.city();

      // A city that starved to nothing before its build completed has gained its player nothing.
      if (city.destroyed()) {
        return;
      }

      dropRefusedBuilds(
        game,
        game.cities.getByPlayer(city.player()),
        (id: string): boolean => ids.includes(id)
      );
    })
  ),
  new Captured(
    DROP_EXCLUDED_BUILDS_CAPTURED_RULE,
    new Low(),
    new Effect((capturedCity: City, capturingPlayer: Player): void => {
      const ids = [
        ...game.cityImprovements.getByCity(capturedCity),
        ...game.wonders.getByCity(capturedCity),
      ].flatMap((improvement: CityImprovement): string[] =>
        excluding(game, improvement)
      );

      if (ids.length > 0) {
        dropRefusedBuilds(
          game,
          game.cities
            .getByPlayer(capturingPlayer)
            .filter((city: City): boolean => city !== capturedCity),
          (id: string): boolean => ids.includes(id)
        );
      }
    })
  ),
];

export default getRules;
