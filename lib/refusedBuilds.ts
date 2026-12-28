import {
  Relation,
  Requirement,
  Target,
} from '@civ-clone/core-requirement/Requirement';
import Build from '@civ-clone/core-city-build/Rules/Build';
import City from '@civ-clone/core-city/City';
import CityBuild from '@civ-clone/core-city-build/CityBuild';
import CityImprovement from '@civ-clone/core-city-improvement/CityImprovement';
import { Game } from '@civ-clone/core-game';
import { IBuildable as Buildable } from '@civ-clone/core-city-build/Buildable';
import Wonder from '@civ-clone/core-wonder/Wonder';
import buildRulesFor from '@civ-clone/core-city-build/lib/buildRulesFor';

// What `OBSOLETE_BUILDS`' rules share: each drops what a city is building where, once something has just happened, a
//  `Build` rule of the kind it bears on refuses it (an advance makes it obsolete, a Wonder stands in for it, an
//  improvement it needs is gone). One refused for any other reason is left alone, such as a Wonder of the sea begun
//  inland before `COASTAL_WONDERS`. The reason is the id of the rule that refuses it, which an entry of the game's
//  `requirements` shares, so an add-on's own entries count and a switched-off rule's don't. A build a city was captured
//  with, kept while `CAPTURED_CITY_BUILD` is off, goes on whatever its new owner had already: only what they gain or the
//  city loses from then on drops it, and an improvement it needs that the city hasn't got.

/** The game slots these rules read. */
export type RefusedBuildsGame = Pick<
  Game,
  'cities' | 'cityBuilds' | 'cityImprovements' | 'requirements' | 'rules'
>;

/** What `city` is building, or `null`: also for a city that has no build at all. */
const buildingIn = (
  game: Pick<Game, 'cityBuilds'>,
  city: City
): { cityBuild: CityBuild; Item: Buildable } | null => {
  try {
    const cityBuild = game.cityBuilds.getByCity(city),
      building = cityBuild.building();

    return building === null ? null : { cityBuild, Item: building.item() };
  } catch (e) {
    return null;
  }
};

/** Whether a rule whose id `isReason` accepts refuses `Item` to `city` now. */
const refusedFor = (
  game: Pick<Game, 'rules'>,
  city: City,
  Item: Buildable,
  isReason: (id: string) => boolean
): boolean =>
  buildRulesFor(game.rules.get(Build), Item).some((rule: Build): boolean => {
    const id = rule.id();

    return (
      id !== null &&
      isReason(id) &&
      rule.validate(city, Item) &&
      !rule.process(city, Item).validate()
    );
  });

/**
 * Whether `city` can't be given `Item` any more, other than because it's built already: its player lost it, and didn't
 *  choose to change from it.
 */
export const isRefused = (
  game: Pick<Game, 'cityImprovements' | 'rules' | 'wonders'>,
  city: City,
  Item: Buildable
): boolean =>
  ![...game.cityImprovements.getByCity(city), ...game.wonders.entries()].some(
    (built): boolean => built instanceof (Item as unknown as new () => object)
  ) && refusedFor(game, city, Item, (): boolean => true);

/** The ids of the entries of `relation` that name something `thing` is an instance of. */
export const idsNaming = (
  game: Pick<Game, 'requirements'>,
  relation: Relation,
  thing: object
): string[] =>
  game.requirements
    .filter(
      (entry: Requirement): boolean =>
        entry.relation === relation &&
        entry.targets.some(
          (target: Target): boolean =>
            typeof target === 'function' && thing instanceof target
        )
    )
    .map((entry: Requirement): string => entry.id);

/**
 * Drops what each of `cities` is building where a rule whose id `isReason` accepts refuses it, through
 *  `CityBuild#cancel('unavailable')`: the shields are kept, whatever is chosen next (`Rules/City/productionChanged`), the city's player is told why, and a city on Auto goes on to
 *  its queue and chooses again.
 */
export const dropRefusedBuilds = (
  game: Pick<Game, 'cityBuilds' | 'rules'>,
  cities: City[],
  isReason: (id: string) => boolean
): void =>
  cities.forEach((city: City): void => {
    if (city.destroyed()) {
      return;
    }

    const building = buildingIn(game, city);

    if (building !== null && refusedFor(game, city, building.Item, isReason)) {
      building.cityBuild.cancel('unavailable');
    }
  });

/** Whether `target` is a class of improvement a standing city can lose: a Wonder isn't sold, sabotaged or left unpaid. */
const isLosable = (target: Target): boolean =>
  typeof target === 'function' &&
  Object.prototype.isPrototypeOf.call(CityImprovement, target) &&
  target !== (Wonder as Target) &&
  !Object.prototype.isPrototypeOf.call(Wonder, target);

/**
 * Drops what `city` is building where it needs an improvement the city hasn't got (a `requires` entry naming one). The
 *  item could only be chosen while the city had it, so it has been lost since, or the city was captured building it.
 */
export const dropBuildLackingImprovement = (
  game: Pick<Game, 'cityBuilds' | 'requirements' | 'rules'>,
  city: City
): void => {
  const building = buildingIn(game, city);

  if (building === null) {
    return;
  }

  const ids = game.requirements
    .for(building.Item, 'requires')
    .filter((entry: Requirement): boolean => entry.targets.some(isLosable))
    .map((entry: Requirement): string => entry.id);

  if (ids.length > 0) {
    dropRefusedBuilds(game, [city], (id: string): boolean => ids.includes(id));
  }
};

export default dropRefusedBuilds;
