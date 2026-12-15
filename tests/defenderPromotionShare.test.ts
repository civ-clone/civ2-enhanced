import { Attack, Defence, Movement } from '@civ-clone/core-unit/Yields';
import { BaseYield } from '@civ-clone/core-unit/Rules/Yield';
import {
  DefenderPromotionShare,
  promotionDefence,
} from '@civ-clone/civ2-unit/lib/promotionDefence';
import { DEFENDER_PROMOTION_SHARE_RULE } from '../RuleIds';
import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game/Game';
import Generator from '@civ-clone/core-world-generator/Generator';
import Player from '@civ-clone/core-player/Player';
import Promotion from '@civ-clone/core-unit-promotion/Promotion';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Strength from '@civ-clone/core-unit/Rules/Strength';
import Terrain from '@civ-clone/core-terrain/Terrain';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
import UnitImprovementRegistry from '@civ-clone/core-unit-improvement/UnitImprovementRegistry';
import Veteran from '@civ-clone/base-unit-improvement-veteran/UnitImprovements/Veteran';
import World from '@civ-clone/core-world/World';
import YieldValue from '@civ-clone/core-yield/Yield';
import defenderPromotionShare from '../Rules/Unit/defenderPromotionShare';
import { expect } from 'chai';
import { promotionStrength } from '@civ-clone/core-unit-promotion/effects';
import register from '../registerRules';
import { register as registerDiplomacy } from '@civ-clone/civ2-diplomacy/registerRules';
import veteranRules from '@civ-clone/base-unit-improvement-veteran/veteranRules';

class Garrison extends Promotion {}
class Musketeers extends Unit {}

describe('civ2-enhanced:unit/defender-rank/promotion-share', (): void => {
  const setUp = () => {
    const ruleRegistry = new RuleRegistry(),
      unitImprovementRegistry = new UnitImprovementRegistry(),
      tile = new Tile(0, 0, new Terrain(), new World(new Generator(1, 1))),
      player = new Player(),
      inCity = new Set<Unit>();

    ruleRegistry.register(
      ...[Attack, Defence, Movement].map(
        (YieldType: typeof YieldValue) =>
          new BaseYield(
            new Criterion(
              (UnitType: typeof Unit, unitYield: YieldValue): boolean =>
                unitYield instanceof YieldType
            ),
            new Effect((UnitType: typeof Unit, unitYield: YieldValue): void =>
              unitYield.set(3)
            )
          )
      ),
      ...veteranRules(
        { share: 0.5 },
        { ruleRegistry, unitImprovementRegistry }
      ),
      // A conditional promotion: +20% defending in a city.
      promotionStrength(
        {
          Promotion: Garrison,
          share: 0.2,
          side: 'defence',
          when: (unit: Unit): boolean => inCity.has(unit),
        },
        { ruleRegistry, unitImprovementRegistry }
      ),
      // A conditional bonus that isn't a promotion's (as the Pikemen's), which is never counted.
      new Strength(
        new Effect(
          (attacker: Unit, defender: Unit, attack: Attack, defence: Defence) =>
            defence.add(100)
        )
      ),
      ...defenderPromotionShare({ ruleRegistry, unitImprovementRegistry })
    );

    const unit = (...Promotions: (typeof Promotion)[]): Unit => {
      const created = new Musketeers(null, player, tile, ruleRegistry);

      Promotions.forEach((PromotionType) =>
        unitImprovementRegistry.register(new PromotionType(created))
      );

      return created;
    };

    return {
      attacker: unit(),
      inCity,
      share: promotionDefence({ ruleRegistry, unitImprovementRegistry }),
      unit,
    };
  };

  it("counts a veteran's half, as Civilization II does", (): void => {
    const { attacker, share, unit } = setUp();

    expect(share(attacker, unit(Veteran))).equal(0.5);
    expect(share(attacker, unit())).equal(0);
  });

  it("counts a promotion's defence that holds in this battle, and not otherwise", (): void => {
    const { attacker, inCity, share, unit } = setUp(),
      garrisoned = unit(Veteran, Garrison),
      outside = unit(Veteran, Garrison);

    inCity.add(garrisoned);

    expect(share(attacker, garrisoned)).closeTo(0.7, 1e-9);
    expect(share(attacker, outside)).equal(0.5);
  });

  it('is registered under its id as the only DefenderPromotionShare rule', (): void => {
    const game = new Game();

    // The plugin loader's order: by name.
    registerDiplomacy(game);
    register(game);

    expect(
      game.rules
        .get(DefenderPromotionShare)
        .map((rule: DefenderPromotionShare) => rule.id())
    ).eql([DEFENDER_PROMOTION_SHARE_RULE]);
  });
});
