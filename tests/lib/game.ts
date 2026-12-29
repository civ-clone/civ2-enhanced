import { Game, GameSlots } from '@civ-clone/core-game/Game';
import { Grassland, Ocean } from '@civ-clone/civ2-world/Terrains';
import * as Improvements from '@civ-clone/civ2-city-improvement/CityImprovements';
import * as Units from '@civ-clone/civ2-unit/Units';
import * as Wonders from '@civ-clone/civ2-wonder/Wonders';
import AIClient from '@civ-clone/core-ai-client/AIClient';
import AdvanceRegistry from '@civ-clone/core-science/AdvanceRegistry';
import Buildable from '@civ-clone/core-city-build/Buildable';
import City from '@civ-clone/core-city/City';
import CityBuild from '@civ-clone/core-city-build/CityBuild';
import CityGrowth from '@civ-clone/core-city-growth/CityGrowth';
import CityImprovement from '@civ-clone/core-city-improvement/CityImprovement';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Client from '@civ-clone/core-client/Client';
import FillGenerator from '@civ-clone/simple-world-generator/tests/lib/FillGenerator';
import Gold from '@civ-clone/base-city-yield-gold/Gold';
import Player from '@civ-clone/core-player/Player';
import PlayerGovernment from '@civ-clone/core-government/PlayerGovernment';
import PlayerResearch from '@civ-clone/core-science/PlayerResearch';
import PlayerTreasury from '@civ-clone/core-treasury/PlayerTreasury';
import PlayerWorld from '@civ-clone/core-player-world/PlayerWorld';
import Terrain from '@civ-clone/core-terrain/Terrain';
import Unit from '@civ-clone/core-unit/Unit';
import World from '@civ-clone/core-world/World';
import registerAI from '@civ-clone/simple-ai-client/registerRules';
import registerBarbarians from '@civ-clone/civ2-barbarians/registerRules';
import registerCity from '@civ-clone/civ2-city/registerRules';
import registerCityImprovement from '@civ-clone/civ2-city-improvement/registerRules';
import registerDiplomacy from '@civ-clone/civ2-diplomacy/registerRules';
import registerEnhanced from '../../registerRules';
import registerUnit from '@civ-clone/civ2-unit/registerRules';
import registerWonder from '@civ-clone/civ2-wonder/registerRules';
import registerWorld from '@civ-clone/civ2-world/registerRules';

const size = 16;

/** Grassland, with Ocean from column 12 east, on a map that wraps, so columns 0 and 11 are on the coast. */
class CoastGenerator extends FillGenerator {
  constructor() {
    super(size, size, Grassland);
  }

  generate(): Promise<Terrain[]> {
    return Promise.resolve(
      new Array(size * size)
        .fill(0)
        .map(
          (value, index): Terrain =>
            new (this.indexToCoords(index)[0] >= 12 ? Ocean : Grassland)()
        )
    );
  }
}

export class Person extends Client {}

export class Computer extends AIClient {
  async takeTurn(): Promise<void> {}
}

/** A game with the packages these sets change, and this one, registered in the plugin loader's order: by name. */
export const loadGame = (slots: Partial<GameSlots> = {}): Game => {
  const game = new Game(slots);

  [
    registerBarbarians,
    registerCity,
    registerCityImprovement,
    registerDiplomacy,
    registerEnhanced,
    registerUnit,
    registerWonder,
    registerWorld,
    registerAI,
  ].forEach((register) => register(game));

  game.availableCityBuildItems.register(
    ...([
      ...Object.values(Units),
      ...Object.values(Improvements),
      ...Object.values(Wonders),
    ].filter(
      (Item) => typeof Item === 'function'
    ) as unknown as (typeof Buildable)[])
  );

  return game;
};

/** `loadGame`'s game with `set` (every set as it starts, unless given) on or off, on a world, with ways to people it. */
export const setUp = async (set?: string, on: boolean = true) => {
  const game = loadGame(),
    world = new World(new CoastGenerator(), game.rules, game.landMasses);

  if (set !== undefined) {
    game.ruleSets.set(set, on);
  }

  await world.build();

  return {
    game,
    world,
    player: (person: boolean = true): Player => {
      const player = new Player(game.rules);

      // civ2-city's trade goods ask whose a founded city is.
      player.setCivilization(new Civilization());

      game.players.register(player);
      game.playerWorlds.register(new PlayerWorld(player, world));
      game.playerGovernments.register(
        new PlayerGovernment(player, undefined, game.rules)
      );
      game.playerResearch.register(
        new PlayerResearch(player, new AdvanceRegistry(), game.rules)
      );
      game.playerTreasuries.register(
        new PlayerTreasury(player, Gold, game.cityBuilds, game.rules)
      );
      game.clients.register(person ? new Person(player) : new Computer(player));

      return player;
    },
    city: (
      owner: Player,
      [x, y]: [number, number],
      citizens: number = 3
    ): City => {
      const city = new City(owner, world.get(x, y), `${x}, ${y}`, game.rules);

      // civ2-city's own rules make a founded city's build and growth.
      while (game.cityGrowth.getByCity(city).size() < citizens) {
        game.cityGrowth.getByCity(city).grow();
      }

      return city;
    },
    unit: (
      UnitType: typeof Unit,
      owner: Player,
      [x, y]: [number, number]
    ): Unit =>
      new (UnitType as unknown as new (...args: unknown[]) => Unit)(
        null,
        owner,
        world.get(x, y),
        game.rules,
        game.transports
      ),
    improve: (
      city: City,
      ...Improvements: (typeof CityImprovement)[]
    ): CityImprovement[] =>
      Improvements.map(
        (Improvement): CityImprovement => new Improvement(city, game.rules)
      ),
    build: (city: City): CityBuild => game.cityBuilds.getByCity(city),
    building: (city: City): unknown =>
      game.cityBuilds.getByCity(city).building()?.item() ?? null,
    start: (city: City, Item: unknown): void =>
      game.cityBuilds.getByCity(city).build(Item as typeof Buildable),
  };
};
