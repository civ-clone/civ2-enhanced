import CityBuild from '@civ-clone/core-city-build/CityBuild';
import Criterion from '@civ-clone/core-rule/Criterion';
import FoundsCities from '@civ-clone/base-unit-trait-founds-cities/FoundsCities';
import { Game } from '@civ-clone/core-game';
import Hold from '@civ-clone/core-city-build/Rules/Hold';
import { IBuildable as Buildable } from '@civ-clone/core-city-build/Buildable';
import { SETTLERS_WAIT_RULE } from '../../RuleIds';
import Unit from '@civ-clone/core-unit/Unit';
import { hasTrait } from '@civ-clone/core-unit/traits';

/**
 * A city of size 1 doesn't complete Settlers or Engineers until it is size 2: the build stays, with its shields, and is
 *  completed the first turn the city is size 2, which they take it back to. A city that can never grow goes on adding
 *  shields to a build it can't finish, which is taken over the city removing itself.
 *
 * Only where they would remove the city: the original (`city_process_production_unit`) lets the player's only city keep
 *  its citizen, so that one builds them at once here too. For any other of a person's it asks first, and on Chieftain it
 *  waits as this does; civ2-unit does neither, and removes the city
 *  (`civ2-unit:city/building-complete/settlers-shrink-city`).
 */
export const getRules = (
  game: Pick<Game, 'cities' | 'cityGrowth' | 'rules'>
): Hold[] => [
  new Hold(
    SETTLERS_WAIT_RULE,
    new Criterion((cityBuild: CityBuild, BuildItem: Buildable): boolean =>
      hasTrait(BuildItem as unknown as typeof Unit, FoundsCities, game.rules)
    ),
    new Criterion(
      (cityBuild: CityBuild): boolean =>
        game.cityGrowth.getByCity(cityBuild.city()).size() === 1
    ),
    new Criterion(
      (cityBuild: CityBuild): boolean =>
        game.cities.getByPlayer(cityBuild.city().player()).length > 1
    )
  ),
];

export default getRules;
