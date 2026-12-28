import {
  Bank,
  Library,
  Granary,
  Marketplace,
  PowerPlant,
  Factory,
} from '@civ-clone/civ2-city-improvement/CityImprovements';
import {
  CAPTURED_CITY_BUILD,
  COASTAL_WONDERS,
  ENHANCED,
  OBSOLETE_BUILDS,
  SETTLERS_WAIT_FOR_SIZE_TWO,
} from '../RuleSets';
import {
  Chivalry,
  Feudalism,
  Monotheism,
  Pottery,
} from '@civ-clone/civ2-science/Advances';
import { COASTAL_WONDER_RULES, SETTLERS_WAIT_RULE } from '../RuleIds';
import {
  Colossus,
  DarwinsVoyage,
  HangingGardens,
  HooverDam,
  Lighthouse,
  MagellansExpedition,
  Pyramids,
} from '@civ-clone/civ2-wonder/Wonders';
import {
  Diplomat,
  Elephant,
  Engineer,
  Settlers,
  Swordman,
  Warrior,
} from '@civ-clone/civ2-unit/Units';
import { Warlord } from '@civ-clone/civ2-difficulty/Difficulties';
import { setUp } from './lib/game';
import Advance from '@civ-clone/core-science/Advance';
import City from '@civ-clone/core-city/City';
import CityImprovement from '@civ-clone/core-city-improvement/CityImprovement';
import CitySabotaged from '@civ-clone/base-unit-action-industrial-sabotage/Rules/CitySabotaged';
import Barbarian from '@civ-clone/base-civilization-barbarian/Barbarian';
import { CityImprovementMaintenanceGold } from '@civ-clone/civ2-treasury/Yields';
import Gold from '@civ-clone/base-city-yield-gold/Gold';
import Player from '@civ-clone/core-player/Player';
import ProcessYield from '@civ-clone/core-city/Rules/ProcessYield';
import sellRules from '@civ-clone/civ2-treasury/Rules/CityImprovement/sell';
import upkeepRules from '@civ-clone/civ2-treasury/Rules/City/process-yield';
import Wonder from '@civ-clone/core-wonder/Wonder';
import { Suite } from 'mocha';
import { expect } from 'chai';

type Setting = Awaited<ReturnType<typeof setUp>>;

const learn = (
    { game }: Setting,
    player: Player,
    ...Advances: (typeof Advance)[]
  ): void =>
    Advances.forEach((Learnt) =>
      game.playerResearch.getByPlayer(player).addAdvance(Learnt)
    ),
  // Learns the advances `Item` needs, and has `city` build it.
  begin = (setting: Setting, city: City, Item: unknown): void => {
    learn(setting, city.player(), ...advancesFor(setting, Item));
    setting.start(city, Item);
  },
  advancesFor = ({ game }: Setting, Item: unknown): (typeof Advance)[] =>
    game.requirements
      .for(Item as never, 'requires')
      .flatMap((entry) => entry.targets)
      .filter((target): target is typeof Advance =>
        Object.prototype.isPrototypeOf.call(Advance, target)
      ),
  // Finishes what `city` is building, as its shields come in.
  finish = ({ build }: Setting, city: City): unknown => {
    build(city).add(build(city).remaining());

    return build(city).check();
  };

describe('settlers wait for size two', function (this: Suite): void {
  this.timeout(20000);

  const sizeOne = async (on: boolean, Item: unknown = Settlers) => {
    const setting = await setUp(SETTLERS_WAIT_FOR_SIZE_TWO, on),
      player = setting.player(),
      city = (setting.city(player, [5, 5]), setting.city(player, [5, 10], 1));

    begin(setting, city, Item);

    return { ...setting, setting, city };
  };

  [Settlers, Engineer].forEach((Item) =>
    it(`holds ${Item.name} in a city of size 1 until it is size 2, keeping its shields, where Civilization II removes the city`, async (): Promise<void> => {
      const held = await sizeOne(true, Item);

      expect(held.build(held.city).held()).eql([SETTLERS_WAIT_RULE]);
      expect(finish(held.setting, held.city)).null;
      expect(held.city.destroyed()).false;
      expect(held.building(held.city)).equal(Item);
      expect(held.build(held.city).progress().value()).greaterThan(0);

      held.game.cityGrowth.getByCity(held.city).grow();

      expect(held.build(held.city).held()).eql([]);
      expect(held.build(held.city).check()).not.null;
      expect(held.city.destroyed()).false;
      expect(held.game.cityGrowth.getByCity(held.city).size()).equal(1);

      const original = await sizeOne(false, Item);

      expect(original.build(original.city).held()).eql([]);
      expect(finish(original.setting, original.city)).not.null;
      expect(original.city.destroyed()).true;
    })
  );

  it('holds nothing else, nor Settlers in the only city, which keeps its citizen', async (): Promise<void> => {
    const { city, build, start } = await sizeOne(true);

    build(city).cancel();
    start(city, Warrior);

    expect(build(city).held()).eql([]);

    const alone = await setUp(),
      only = alone.city(alone.player(), [5, 5], 1);

    alone.start(only, Settlers);

    expect(finish(alone, only)).not.null;
    expect(only.destroyed()).false;
    expect(alone.game.cityGrowth.getByCity(only).size()).equal(1);
  });
});

describe('obsolete builds', function (this: Suite): void {
  this.timeout(20000);

  // What a city is left building once `then` has happened, and its shields.
  const after = async (
    Item: unknown,
    then: (setting: Setting, player: Player, city: City) => void,
    {
      on = true,
      person = true,
      has = [],
    }: {
      on?: boolean;
      person?: boolean;
      has?: (typeof CityImprovement)[];
    } = {}
  ) => {
    const setting = await setUp(OBSOLETE_BUILDS, on),
      player = setting.player(person),
      city = setting.city(player, [5, 5]);

    setting.improve(city, ...has);
    begin(setting, city, Item);
    setting.build(city).add(5);

    then(setting, player, city);

    return {
      building: setting.building(city),
      shields: setting.build(city).progress().value(),
      cleared: setting.build(city).cleared()?.reason ?? null,
    };
  };

  it('stops a unit its player’s discovery makes obsolete, keeping the shields, where civ2-unit goes on', async (): Promise<void> => {
    const discover = (setting: Setting, player: Player): void =>
      learn(setting, player, Feudalism);

    expect(await after(Warrior, discover)).eql({
      building: null,
      shields: 5,
      cleared: 'unavailable',
    });
    expect((await after(Warrior, discover, { on: false })).building).equal(
      Warrior
    );
  });

  it('leaves what another player’s discovery makes obsolete, and what a discovery doesn’t', async (): Promise<void> => {
    expect(
      (
        await after(Warrior, (setting) =>
          learn(setting, setting.player(), Feudalism)
        )
      ).building
    ).equal(Warrior);
    expect(
      (
        await after(Warrior, (setting, player) =>
          learn(setting, player, Pottery)
        )
      ).building
    ).equal(Warrior);
  });

  it('stops a unit civ2-unit’s own rules say an advance has outclassed: Elephants once Chivalry is known', async (): Promise<void> => {
    const discover = (setting: Setting, player: Player): void =>
      learn(setting, player, Chivalry);

    expect((await after(Elephant, discover)).building).null;
    expect((await after(Elephant, discover, { on: false })).building).equal(
      Elephant
    );
  });

  it('stops a computer player’s mounted unit a better one replaces, but not a person’s', async (): Promise<void> => {
    // Crusaders (5, 1) outclass Elephants (4, 1), which Monotheism makes obsolete for everyone, so the obsolescence is
    //  switched off to see the computer player's rule alone.
    const discover = (setting: Setting, player: Player): void => {
      setting.game.rules
        .getById('civ2-unit:city/build/obsolete/Elephant')!
        .disable();
      learn(setting, player, Monotheism);
    };

    expect((await after(Elephant, discover, { person: false })).building).null;
    expect((await after(Elephant, discover)).building).equal(Elephant);
  });

  // `player` gains `WonderType` in another city of theirs, as a build completed there.
  const completes =
    (WonderType: typeof Wonder) =>
    (setting: Setting, player: Player): void => {
      const other = setting.city(player, [5, 10]);

      begin(setting, other, WonderType);
      finish(setting, other);

      expect(setting.game.wonders.getByCity(other).length).equal(1);
    };

  it('stops the improvements a Wonder its player completes stands in for: a Granary with the Pyramids, a Power Plant with the Hoover Dam', async (): Promise<void> => {
    const pyramids = completes(Pyramids);

    expect((await after(Granary, pyramids)).building).null;
    expect((await after(Granary, pyramids, { on: false })).building).equal(
      Granary
    );
    expect(
      (await after(PowerPlant, completes(HooverDam), { has: [Factory] }))
        .building
    ).null;
  });

  it('leaves another player’s build, and one the Wonder doesn’t stand in for', async (): Promise<void> => {
    const pyramids = completes(Pyramids);

    expect(
      (await after(Granary, (setting) => pyramids(setting, setting.player())))
        .building
    ).equal(Granary);
    expect((await after(Warrior, pyramids)).building).equal(Warrior);
  });

  it('stops them when the Wonder is captured, too', async (): Promise<void> => {
    const capture = (setting: Setting, player: Player): void => {
      const loser = setting.player(),
        city = setting.city(loser, [5, 10]);

      setting.city(loser, [9, 10]);
      begin(setting, city, Pyramids);
      finish(setting, city);

      city.capture(player);
      expect(setting.game.wonders.getByCity(city).length).equal(1);
    };

    expect((await after(Granary, capture)).building).null;
    expect((await after(Granary, capture, { on: false })).building).equal(
      Granary
    );
  });

  // The shields left once a Granary has gone and `next` is chosen, on a level that takes half for a change of kind.
  const changing = async (
    next: unknown,
    options: { on?: boolean; person?: boolean; gone?: boolean } = {}
  ): Promise<{ after: number; asked: number }> => {
    const { on = true, person = true, gone = true } = options,
      setting = await setUp(OBSOLETE_BUILDS, on),
      player = setting.player(person),
      city = setting.city(player, [5, 5]);

    setting.game.difficulty.set(Warlord);
    begin(setting, city, Granary);
    learn(setting, player, ...advancesFor(setting, next));
    setting.build(city).add(30);

    if (gone) {
      completes(Pyramids)(setting, player);
    }

    const asked = setting.build(city).progressAfter(next as never);

    setting.start(city, next);

    return { after: setting.build(city).progress().value(), asked };
  };

  it('keeps all the shields for whatever is chosen in place of what was dropped', async (): Promise<void> => {
    const all = { after: 30, asked: 30 };

    expect(await changing(Warrior)).eql(all);
    expect(await changing(HangingGardens)).eql(all);
    expect(await changing(HangingGardens, { person: false })).eql(all);
  });

  it('leaves what a change a player chooses costs, and the change after that', async (): Promise<void> => {
    const half = { after: 15, asked: 15 };

    expect(await changing(Warrior, { gone: false })).eql(half);
    expect(await changing(HangingGardens, { gone: false, person: false })).eql(
      half
    );
    // With the set off, the Granary goes on, so leaving it is the player's choice.
    expect(await changing(Warrior, { on: false })).eql(half);
  });

  it('leaves what a change costs from a Wonder another city built first, or an improvement just finished', async (): Promise<void> => {
    const setting = await setUp(OBSOLETE_BUILDS, true),
      player = setting.player(),
      city = setting.city(player, [5, 5]),
      rival = setting.player(),
      theirs = setting.city(rival, [5, 10]);

    setting.game.difficulty.set(Warlord);
    begin(setting, city, Pyramids);
    setting.build(city).add(30);
    begin(setting, theirs, Pyramids);
    finish(setting, theirs);

    expect(setting.build(city).progressAfter(Warrior as never)).equal(15);

    begin(setting, theirs, Library);
    setting.build(theirs).add(setting.build(theirs).remaining() + 10);
    setting.build(theirs).check();

    const left = setting.build(theirs).progress().value();

    expect(setting.build(theirs).progressAfter(Warrior as never)).equal(
      left - Math.trunc(left / 2)
    );
  });

  // Each by the rules that take the improvement in play: civ2-treasury's sale and upkeep, and civ2-unit's sabotage.
  (
    [
      [
        'sold',
        ({ game }, market) => {
          game.rules.register(
            ...sellRules(game.rules, game.turn, game.pendingEffects)
          );
          game.playerTreasuries
            .getByPlayerAndType(market.city().player(), Gold)
            .sell(market);
        },
      ],
      [
        'sabotaged',
        ({ game, unit, player }, market) => {
          game.rules.process(
            CitySabotaged,
            unit(Diplomat, player(), [6, 5]),
            market.city(),
            { chosenTarget: () => market } as never
          );
        },
      ],
      [
        'not paid for',
        ({ game }, market) => {
          const upkeep = new CityImprovementMaintenanceGold(1, market);

          game.rules.register(
            ...upkeepRules(
              game.playerTreasuries,
              game.rules,
              game.cityImprovements,
              game.engine
            )
          );
          game.rules.process(ProcessYield, upkeep, market.city(), [upkeep]);
        },
      ],
    ] as [string, (setting: Setting, market: CityImprovement) => void][]
  ).forEach(([how, lose]) =>
    it(`stops a Bank once its city’s Marketplace is ${how}`, async (): Promise<void> => {
      const lost = (setting: Setting, player: Player, city: City): void => {
          const [market] = setting.game.cityImprovements
            .getByCity(city)
            .filter((improvement) => improvement instanceof Marketplace);

          lose(setting, market);

          expect(setting.game.cityImprovements.getByCity(city).includes(market))
            .false;
        },
        options = { has: [Marketplace] };

      expect((await after(Bank, lost, options)).building).null;
      expect(
        (await after(Bank, lost, { ...options, on: false })).building
      ).equal(Bank);
      expect((await after(Library, lost, options)).building).equal(Library);
    })
  );
});

describe('captured city build', function (this: Suite): void {
  this.timeout(20000);

  const capture = async (on: boolean, person: boolean) => {
    const setting = await setUp(CAPTURED_CITY_BUILD, on),
      loser = setting.player(),
      captor = setting.player(person),
      city = setting.city(loser, [5, 5]),
      seen: unknown[] = [];

    setting.city(loser, [5, 10]);
    setting.start(city, Warrior);
    setting.build(city).add(5);
    setting.build(city).setAuto(true);
    setting.game.engine.on('city:captured', (captured: City): void => {
      seen.push(setting.building(captured));
    });

    city.capture(captor);

    return {
      building: setting.building(city),
      cleared: setting.build(city).cleared()?.reason ?? null,
      auto: setting.build(city).auto(),
      shields: setting.build(city).progress().value(),
      seen,
    };
  };

  [true, false].forEach((person) =>
    it(`clears what the city was building for ${
      person ? 'a person' : 'a computer player'
    }, who chooses, where civ2-city keeps it`, async (): Promise<void> => {
      expect(await capture(true, person)).eql({
        building: null,
        cleared: 'captured',
        auto: false,
        shields: 0,
        // Already cleared as listeners are told of the capture.
        seen: [null],
      });

      const original = await capture(false, person);

      expect(original.building).equal(Warrior);
      expect(original.shields).equal(0);
    })
  );
});

describe('a city the barbarians capture', function (this: Suite): void {
  this.timeout(20000);

  it('stops the improvement it was building and may start only on a unit, where civ2-city has it go on', async (): Promise<void> => {
    const captured = async (on: boolean) => {
      const setting = await setUp(CAPTURED_CITY_BUILD, on),
        loser = setting.player(),
        barbarians = setting.player(false),
        city = setting.city(loser, [5, 5]);

      barbarians.setCivilization(new Barbarian());
      setting.city(loser, [5, 10]);
      begin(setting, city, Granary);
      city.capture(barbarians);

      return {
        building: setting.building(city),
        available: setting
          .build(city)
          .available()
          .map((item): unknown => item.item()),
      };
    };

    expect(await captured(true)).eql({ building: null, available: [Swordman] });
    expect((await captured(false)).building).equal(Granary);
  });
});

describe('coastal Wonders', function (this: Suite): void {
  this.timeout(20000);

  const wonders: [typeof Wonder, string][] = [
      [Colossus, COASTAL_WONDER_RULES.Colossus],
      [Lighthouse, COASTAL_WONDER_RULES.Lighthouse],
      [MagellansExpedition, COASTAL_WONDER_RULES.MagellansExpedition],
      [DarwinsVoyage, COASTAL_WONDER_RULES.DarwinsVoyage],
    ],
    cities = async (on: boolean) => {
      const setting = await setUp(COASTAL_WONDERS, on),
        player = setting.player();

      learn(
        setting,
        player,
        ...[Pyramids, ...wonders.map(([WonderType]) => WonderType)].flatMap(
          (WonderType) => advancesFor(setting, WonderType)
        )
      );

      return {
        ...setting,
        setting,
        player,
        inland: setting.city(player, [5, 5]),
        coastal: setting.city(player, [11, 10]),
      };
    };

  wonders.forEach(([WonderType, id]) =>
    it(`builds ${WonderType.name} only in a coastal city, and says why, where the original builds it anywhere`, async (): Promise<void> => {
      const { game, build, inland, coastal } = await cities(true),
        refusal = build(inland)
          .unavailable()
          .find(({ item }) => (item as unknown) === WonderType);

      expect(build(coastal).getAvailable(WonderType as never)).not.undefined;
      expect(build(inland).getAvailable(WonderType as never)).undefined;
      expect(refusal!.refusedBy).eql([id]);
      expect(
        game.requirements
          .for(WonderType, 'requires')
          .filter((entry) => entry.id === id).length
      ).equal(1);

      const original = await cities(false);

      expect(original.build(original.inland).getAvailable(WonderType as never))
        .not.undefined;
    })
  );

  it('leaves the Pyramids to any city, and lets a Wonder already under way inland be finished', async (): Promise<void> => {
    const { game, setting, player, build, inland, start } = await cities(true);

    expect(build(inland).getAvailable(Pyramids as never)).not.undefined;

    // As in a game saved before the set.
    game.ruleSets.set(COASTAL_WONDERS, false);
    start(inland, Lighthouse);
    game.ruleSets.set(ENHANCED, true);
    learn(setting, player, Feudalism);

    expect(finish(setting, inland)).instanceOf(Lighthouse);
  });
});
