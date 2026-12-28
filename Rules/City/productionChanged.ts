import { IBuildable as Buildable } from '@civ-clone/core-city-build/Buildable';
import CityBuild from '@civ-clone/core-city-build/CityBuild';
import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import High from '@civ-clone/core-rule/Priorities/High';
import { KEEP_REFUSED_BUILD_SHIELDS_RULE } from '../../RuleIds';
import ProductionChanged from '@civ-clone/core-city-build/Rules/ProductionChanged';
import { isRefused } from '../../lib/refusedBuilds';

/**
 * A city whose build was dropped keeps all its shields, whatever its player chooses next: `civ2-city` takes half of them
 *  for a change to another kind of item, which this one wasn't asked for. The first answer is the one that counts, so
 *  it's at `High`. A Wonder another city built first still costs what it does in the original.
 */
export const getRules = (
  game: Pick<Game, 'cityImprovements' | 'rules' | 'wonders'>
): ProductionChanged[] => [
  new ProductionChanged(
    KEEP_REFUSED_BUILD_SHIELDS_RULE,
    new High(),
    new Criterion(
      (cityBuild: CityBuild, from: Buildable | null): boolean =>
        from !== null && isRefused(game, cityBuild.city(), from)
    ),
    new Effect(
      (
        cityBuild: CityBuild,
        from: Buildable | null,
        to: Buildable,
        progress: number
      ): number => progress
    )
  ),
];

export default getRules;
