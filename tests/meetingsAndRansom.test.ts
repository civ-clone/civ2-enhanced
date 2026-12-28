import {
  CONTACT_BY_ANY_UNIT,
  BARBARIAN_LEADER_RANSOM,
  CROWDING_KEEPS_CITY_SPACING,
  TALKS_BEFORE_AN_EMPTY_CITY,
} from '../RuleSets';
import {
  CROWDS_PERSON_RULE,
  CROWDS_PERSON_SPACED_RULE,
} from '@civ-clone/simple-ai-client/RuleIds';
import { Diplomat, Horseman, Sail, Warrior } from '@civ-clone/civ2-unit/Units';
import { Pottery } from '@civ-clone/civ2-science/Advances';
import Action from '@civ-clone/core-unit/Action';
import Barbarian from '@civ-clone/base-civilization-barbarian/Barbarian';
import Ceasefire from '@civ-clone/base-diplomacy-declaration-ceasefire/Ceasefire';
import Defeated from '@civ-clone/core-unit/Rules/Defeated';
import Gold from '@civ-clone/base-city-yield-gold/Gold';
import { Peace } from '@civ-clone/base-diplomacy-declaration-peace/Peace';
import Player from '@civ-clone/core-player/Player';
import SettlesHere from '@civ-clone/simple-ai-client/Rules/Player/SettlesHere';
import Unit from '@civ-clone/core-unit/Unit';
import { Warlord } from '@civ-clone/civ2-difficulty/Difficulties';
import { Shield } from '@civ-clone/civ2-world/TerrainFeatures';
import { Suite } from 'mocha';
import { expect } from 'chai';
import Terminate from '@civ-clone/core-diplomacy/Negotiation/Terminate';
import { ChoiceMeta } from '@civ-clone/core-client/ChoiceMeta';
import { canNegotiate } from '@civ-clone/simple-ai-client/lib/Diplomacy/negotiate';
import { inContact } from '@civ-clone/civ2-diplomacy/lib/standing';
import mayNegotiate from '@civ-clone/library-diplomacy/lib/mayNegotiate';
import playersMet from '@civ-clone/library-diplomacy/lib/playersMet';
import { setUp } from './lib/game';

describe("a barbarian leader's ransom", function (this: Suite): void {
  this.timeout(20000);

  // A Horseman attacks a tile of barbarians, its `defender` beaten, and what its player is paid.
  const battle = async (
    on: boolean,
    defender: typeof Unit,
    ...others: (typeof Unit)[]
  ) => {
    const setting = await setUp(BARBARIAN_LEADER_RANSOM, on),
      { game, player, unit } = setting,
      attacker = player(),
      barbarians = player(false),
      paid: unknown[] = [];

    barbarians.setCivilization(new Barbarian());
    game.engine.on(
      'barbarians:ransom',
      (to: Player, leader: Unit, gold: number): void => {
        paid.push(gold);
      }
    );

    const by = unit(Horseman, attacker, [5, 5]),
      [beaten, ...rest] = [defender, ...others].map((UnitType) =>
        unit(UnitType, barbarians, [5, 6])
      );

    game.rules.process(Defeated, beaten, by, {
      from: () => by.tile(),
      to: () => beaten.tile(),
      unit: () => by,
    } as unknown as Action);

    expect(beaten.destroyed()).true;

    return {
      ...setting,
      paid,
      rest,
      gold: game.playerTreasuries.getByPlayerAndType(attacker, Gold).value(),
    };
  };

  it('is paid for a leader killed with the unit that defended, once, where the original pays nothing', async (): Promise<void> => {
    const enhanced = await battle(true, Warrior, Diplomat),
      original = await battle(false, Warrior, Diplomat);

    expect(enhanced.rest[0].destroyed()).true;
    expect(original.rest[0].destroyed()).true;
    expect(enhanced.paid.length).equal(1);
    expect(enhanced.gold).equal(enhanced.paid[0]);
    expect(original.paid).eql([]);
    expect(original.gold).equal(0);
  });

  it('is the same, once, for a leader who defends alone, whichever rule pays it', async (): Promise<void> => {
    const enhanced = await battle(true, Diplomat),
      original = await battle(false, Diplomat);

    expect(enhanced.paid.length).equal(1);
    expect(enhanced.gold).greaterThan(0);
    expect(enhanced.paid).eql(original.paid);
  });

  it('is not paid for other barbarians, nor for a leader who disbands', async (): Promise<void> => {
    const { paid, player, unit } = await battle(true, Warrior, Warrior),
      barbarians = player(false);

    barbarians.setCivilization(new Barbarian());
    unit(Diplomat, barbarians, [8, 8]).destroy();

    expect(paid).eql([]);
  });

  it('is not paid to a returning civilization whose place is cleared of barbarians, before it has a city or an army', async (): Promise<void> => {
    const { game, player, unit, city } = await setUp(
        BARBARIAN_LEADER_RANSOM,
        true
      ),
      returning = player(false),
      barbarians = player(false),
      gold = (): number =>
        game.playerTreasuries.getByPlayerAndType(returning, Gold).value();

    barbarians.setCivilization(new Barbarian());

    unit(Diplomat, barbarians, [8, 8]).destroy(returning);
    expect(gold()).equal(0);

    city(returning, [5, 5]);
    unit(Diplomat, barbarians, [8, 8]).destroy(returning);
    expect(gold()).greaterThan(0);
  });
});

describe('talks before an empty city', function (this: Suite): void {
  this.timeout(20000);

  const met = async ({
    on = true,
    mover = true,
    owner = false,
    UnitType = Warrior as typeof Unit,
    garrison = false,
    treaty,
    barbarian = false,
  }: {
    on?: boolean;
    mover?: boolean;
    owner?: boolean;
    UnitType?: typeof Unit;
    garrison?: boolean;
    treaty?: typeof Peace | typeof Ceasefire;
    barbarian?: boolean;
  } = {}): Promise<boolean> => {
    const { game, player, city, unit } = await setUp(
        TALKS_BEFORE_AN_EMPTY_CITY,
        on
      ),
      moving = player(mover),
      owning = player(owner);

    if (barbarian) {
      owning.setCivilization(new Barbarian());
    }

    city(owning, [11, 5]);

    if (garrison) {
      unit(Warrior, owning, [11, 5]);
    }

    if (treaty !== undefined) {
      game.interactions.register(
        treaty === Peace
          ? new Peace(moving, owning, game.rules)
          : new Ceasefire(
              moving,
              owning,
              { expired: () => false } as never,
              game.rules
            )
      );
    }

    const beside = unit(
        UnitType,
        moving,
        UnitType === Sail ? [12, 5] : [10, 5]
      ),
      players = playersMet(beside, game.units, game.rules);

    expect(players.every((other) => other === owning)).true;

    // Who is met may talk at once, never having met before.
    players.forEach(
      (other) =>
        expect(
          mayNegotiate(moving, other, game.rules, game.interactions, game.turn)
        ).true
    );

    return players.length === 1;
  };

  it('has a unit beside an empty city meet its owner when either is a person, where Civilization II’s rules have it meet no one', async (): Promise<void> => {
    expect(await met()).true;
    expect(await met({ mover: false, owner: true })).true;
    expect(await met({ UnitType: Sail })).true;
    expect(await met({ on: false })).false;
    expect(await met({ on: false, garrison: true })).true;
  });

  it('meets no one between computer players, while a ceasefire or peace holds, or beside a barbarian city', async (): Promise<void> => {
    expect(await met({ mover: false })).false;
    expect(await met({ treaty: Peace })).false;
    expect(await met({ treaty: Ceasefire })).false;
    expect(await met({ barbarian: true })).false;
  });
});

describe("a computer player's talks before an empty city", function (this: Suite): void {
  this.timeout(20000);

  [true, false].forEach((on) =>
    it(`${
      on ? 'opens' : "doesn't open"
    } talks with a person it has never met, beside their empty city, which ${
      on ? 'makes' : 'would make'
    } their contact`, async (): Promise<void> => {
      const { game, player, city, unit } = await setUp(
          TALKS_BEFORE_AN_EMPTY_CITY,
          on
        ),
        person = player(),
        computer = player(false),
        asked: string[] = [],
        dependencies = {
          clientRegistry: game.clients,
          engine: game.engine,
          interactionRegistry: game.interactions,
          playerRegistry: game.players,
          ruleRegistry: game.rules,
          turn: game.turn,
          unitRegistry: game.units,
        } as never;

      // Any unit makes contact beside a city with this on, talks or none.
      game.ruleSets.set(CONTACT_BY_ANY_UNIT, false);

      // The talks name the civilizations if a computer player is slow to answer.
      [person, computer].forEach((of) =>
        of.setCivilization({
          sourceClass: () => ({ name: 'Civilization' }),
        } as never)
      );
      Object.assign(game.clients.getByPlayer(person), {
        chooseFromList: async (meta: ChoiceMeta<any>) => {
          asked.push(meta.key());

          // The person ends the talks as soon as they can, however they are asked.
          const steps = meta.choices().map((choice: any) => choice.value());

          return steps.find((step) => step instanceof Terminate) ?? steps[0];
        },
      });
      city(person, [5, 5]);
      city(computer, [5, 10]);

      expect(inContact(dependencies, person, computer)).false;

      await canNegotiate(
        dependencies,
        computer,
        unit(Warrior, computer, [6, 5])
      );

      expect(asked.length > 0).equal(on);
      expect(inContact(dependencies, person, computer)).equal(on);
    })
  );
});

describe('crowding keeps city spacing', function (this: Suite): void {
  this.timeout(20000);

  it('has a computer player that knows less than a person settle no nearer than 4 tiles to their city, where simple-ai-client’s settles 2 away', async (): Promise<void> => {
    const settles = async (on: boolean): Promise<boolean[]> => {
      const { game, player, city, world } = await setUp(
          CROWDING_KEEPS_CITY_SPACING,
          on
        ),
        person = player(),
        computer = player(false);

      // Good enough land to crowd a person for: a shield on every tile of it.
      world
        .entries()
        .filter(
          (tile) =>
            tile.isLand() &&
            !game.terrainFeatures
              .getByTerrain(tile.terrain())
              .some((feature) => feature instanceof Shield)
        )
        .forEach((tile) =>
          game.terrainFeatures.register(new Shield(tile.terrain()))
        );
      game.difficulty.set(Warlord);
      city(person, [4, 5]);
      game.playerResearch.getByPlayer(person).addAdvance(Pottery);

      expect(game.rules.getById(CROWDS_PERSON_RULE)!.enabled()).equal(!on);
      expect(game.rules.getById(CROWDS_PERSON_SPACED_RULE)!.enabled()).equal(
        on
      );

      return [2, 3, 4].map((away) =>
        game.rules
          .process(SettlesHere, computer, world.get(4 + away, 5))
          .some((answer) => answer)
      );
    };

    expect(await settles(true)).eql([false, false, true]);
    expect((await settles(false))[0]).true;
  });
});
