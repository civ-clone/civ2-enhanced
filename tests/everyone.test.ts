import {
  Alphabet,
  BronzeWorking,
  Pottery,
} from '@civ-clone/civ2-science/Advances';
import {
  CIVIL_WAR_BY_CAPTOR,
  COMPUTER_PLAYERS_PAY_UPKEEP,
  CONTACT_BY_ANY_UNIT,
  EVEN_ADVANCE_STEALING,
  POLLUTION_IN_EVERY_CITY,
  UPRISINGS_IN_EVERY_CITY,
} from '../RuleSets';
import {
  Library,
  Palace,
} from '@civ-clone/civ2-city-improvement/CityImprovements';
import { Sail, Warrior } from '@civ-clone/civ2-unit/Units';
import {
  isCharged,
  pollutes,
} from '@civ-clone/civ2-city-improvement/lib/everyone';
import Advance from '@civ-clone/core-science/Advance';
import Barbarian from '@civ-clone/base-civilization-barbarian/Barbarian';
import { CityImprovementMaintenanceGold } from '@civ-clone/civ2-city-improvement/Yields';
import City from '@civ-clone/core-city/City';
import CivilWar from '@civ-clone/base-civil-war/Rules/CivilWar';
import Gold from '@civ-clone/base-city-yield-gold/Gold';
import MakesContact from '@civ-clone/library-diplomacy/Rules/Unit/MakesContact';
import Player from '@civ-clone/core-player/Player';
import { Suite } from 'mocha';
import TheftAtRandom from '@civ-clone/civ2-unit/Rules/Unit/TheftAtRandom';
import { breaksOut, rebelCities } from '@civ-clone/base-civil-war/lib/civilWar';
import { expect } from 'chai';
import registerPlayer from '@civ-clone/civ2-player/registerRules';
import { setUp } from './lib/game';
import { uprisingCity } from '@civ-clone/civ2-barbarians/lib/uprising';

describe('computer players and people alike', function (this: Suite): void {
  this.timeout(20000);

  it('charges a computer player upkeep, and only a person with the set off', async (): Promise<void> => {
    for (const on of [true, false]) {
      const { city, game, improve, player } = await setUp(
          COMPUTER_PLAYERS_PAY_UPKEEP,
          on
        ),
        person = player(),
        computer = player(false),
        paid = [person, computer].map((owner, index): number => {
          const home = city(owner, [2 + index * 5, 5]);

          improve(home, Library);

          return home
            .yields()
            .filter((item) => item instanceof CityImprovementMaintenanceGold)
            .reduce((total, item) => total + item.value(), 0);
        });

      expect(paid).eql([-1, on ? -1 : 0].map((value) => value || 0));
      expect(isCharged(computer, game.clients, game.rules)).equal(on);
    }
  });

  it("has a computer player's cities pollute, and only a person's with the set off", async (): Promise<void> => {
    for (const on of [true, false]) {
      const { game, player } = await setUp(POLLUTION_IN_EVERY_CITY, on);

      expect(
        [player(), player(false)].map((owner) =>
          pollutes(owner, game.clients, game.rules)
        )
      ).eql([true, on]);
    }
  });

  it("lets an uprising gather near a computer player's city, and only a person's with the set off", async (): Promise<void> => {
    for (const on of [true, false]) {
      const { city, game, player } = await setUp(UPRISINGS_IN_EVERY_CITY, on),
        theirs = city(player(false), [5, 5]);

      expect(uprisingCity(game, () => 0) === (on ? theirs : null)).true;

      // Never near the barbarians' own.
      theirs.player().setCivilization(new Barbarian());
      expect(uprisingCity(game, () => 0) === null).true;
    }
  });
});

describe('a civil war by captor', function (this: Suite): void {
  this.timeout(20000);

  // An empire of `size` cities, its capital taken by a captor with `gold`: whether it splits.
  const splits = async (
    on: boolean,
    {
      barbarians = false,
      gold = 0,
      person = true,
      size = 5,
    }: {
      barbarians?: boolean;
      gold?: number;
      person?: boolean;
      size?: number;
    } = {}
  ): Promise<boolean> => {
    const { city, game, improve, player } = await setUp(
      CIVIL_WAR_BY_CAPTOR,
      on
    );

    registerPlayer(game);
    // civ2-player's rules arrive after the set, as they do when a game is loaded.
    expect(game.rules.get(CivilWar).length).equal(on ? 3 : 4);

    const loser = player(person),
      captor = player(false),
      cities = Array.from({ length: size }, (value, index) =>
        city(loser, [1 + (index % 4) * 3, 2 + Math.floor(index / 4) * 4])
      );

    // A person who outranks everyone, so that the original's own reading, by the weakest person, says no.
    if (!person) {
      game.playerTreasuries.getByPlayerAndType(player(), Gold).add(32 * 100000);
    }

    if (barbarians) {
      captor.setCivilization(new Barbarian());
    }

    improve(cities[0], Palace);
    game.playerTreasuries.getByPlayerAndType(captor, Gold).add(gold);
    // As a capture's rules see it, the city has changed hands already.
    cities[0].transfer(captor);

    return breaksOut(cities[0], captor, loser, game.rules);
  };

  it("splits a person's empire that outranks its captor, where the original splits none", async (): Promise<void> => {
    expect(await splits(true)).true;
    expect(await splits(false)).false;
  });

  it("goes by the captor's rank for a computer player's too, not the weakest person's", async (): Promise<void> => {
    expect(await splits(true, { person: false })).true;
    expect(await splits(false, { person: false })).false;
  });

  it('splits none that its captor outranks, nor one of 4 cities, and any the barbarians take', async (): Promise<void> => {
    expect(await splits(true, { gold: 32 * 100000 })).false;
    expect(await splits(true, { size: 4 })).false;
    expect(await splits(true, { barbarians: true })).true;
  });
});

describe('the cities that rebel', function (this: Suite): void {
  this.timeout(20000);

  // A capital of 8 citizens and four cities of 1: the original gives the rebels all four.
  const left = async (on: boolean, person: boolean): Promise<number[][]> => {
    const { city, game, player } = await setUp(CIVIL_WAR_BY_CAPTOR, on);

    registerPlayer(game);

    const loser = player(person),
      captor = player(false),
      capital = city(loser, [1, 2], 8),
      others = [
        [4, 2],
        [7, 2],
        [4, 6],
        [7, 6],
      ].map((at) => city(loser, at as [number, number], 1));

    expect(
      [capital, ...others].map((of) => game.cityGrowth.getByCity(of).size())
    ).eql([8, 1, 1, 1, 1]);

    capital.transfer(captor);

    const rebels = rebelCities(loser, capital, game.rules);

    return others
      .filter((other: City): boolean => !rebels.includes(other))
      .map((other) => [other.tile().x(), other.tile().y()]);
  };

  it('leave their empire the city nearest its capital, where the original can take them all', async (): Promise<void> => {
    for (const person of [true, false]) {
      expect(await left(true, person)).eql([[4, 2]]);
      expect(await left(false, person)).eql([]);
    }
  });
});

describe('a theft at random', function (this: Suite): void {
  this.timeout(20000);

  it('takes any advance it could, each as likely, and asks nothing with the set off', async (): Promise<void> => {
    const { game, player } = await setUp(EVEN_ADVANCE_STEALING),
      [thief, victim] = [player(), player(false)],
      learn = (who: Player, ...advances: (typeof Advance)[]): void =>
        advances.forEach((AdvanceType) =>
          game.playerResearch.getByPlayer(who).addAdvance(AdvanceType)
        ),
      steal = () => game.rules.process(TheftAtRandom, thief, victim);

    expect(steal()).eql([null]);

    learn(victim, Alphabet, BronzeWorking, Pottery);
    learn(thief, BronzeWorking);

    const taken = new Map<unknown, number>();

    for (let i = 0; i < 2000; i++) {
      const [AdvanceType] = steal();

      taken.set(AdvanceType, (taken.get(AdvanceType) ?? 0) + 1);
    }

    expect(new Set(taken.keys())).eql(new Set([Alphabet, Pottery]));
    taken.forEach((count) => expect(count).within(850, 1150));

    game.ruleSets.set(EVEN_ADVANCE_STEALING, false);
    expect(steal()).eql([]);
  });
});

describe('contact by any unit', function (this: Suite): void {
  this.timeout(20000);

  it("names the owners of the units and cities beside a ship, an empty city's too, and no one with the set off", async (): Promise<void> => {
    for (const on of [true, false]) {
      const { city, game, player, unit } = await setUp(CONTACT_BY_ANY_UNIT, on),
        [sailor, settled, landed] = [player(), player(false), player(false)];

      city(settled, [11, 5]);
      unit(Warrior, landed, [11, 7]);

      const ship = unit(Sail, sailor, [12, 6]);

      expect(game.rules.process(MakesContact, ship).flat()).members(
        on ? [settled, landed] : []
      );
    }
  });
});
