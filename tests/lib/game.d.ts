import { Game, GameSlots } from '@civ-clone/core-game/Game';
import AIClient from '@civ-clone/core-ai-client/AIClient';
import City from '@civ-clone/core-city/City';
import CityBuild from '@civ-clone/core-city-build/CityBuild';
import CityImprovement from '@civ-clone/core-city-improvement/CityImprovement';
import Client from '@civ-clone/core-client/Client';
import Player from '@civ-clone/core-player/Player';
import Unit from '@civ-clone/core-unit/Unit';
import World from '@civ-clone/core-world/World';
export declare class Person extends Client {}
export declare class Computer extends AIClient {
  takeTurn(): Promise<void>;
}
/** A game with the packages these sets change, and this one, registered in the plugin loader's order: by name. */
export declare const loadGame: (slots?: Partial<GameSlots>) => Game;
/** `loadGame`'s game with `set` (every set as it starts, unless given) on or off, on a world, with ways to people it. */
export declare const setUp: (
  set?: string,
  on?: boolean
) => Promise<{
  game: Game;
  world: World;
  player: (person?: boolean) => Player;
  city: (owner: Player, [x, y]: [number, number], citizens?: number) => City;
  unit: (
    UnitType: typeof Unit,
    owner: Player,
    [x, y]: [number, number]
  ) => Unit;
  improve: (
    city: City,
    ...Improvements: (typeof CityImprovement)[]
  ) => CityImprovement[];
  build: (city: City) => CityBuild;
  building: (city: City) => unknown;
  start: (city: City, Item: unknown) => void;
}>;
