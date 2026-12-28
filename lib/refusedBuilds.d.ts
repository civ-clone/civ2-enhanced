import { Relation } from '@civ-clone/core-requirement/Requirement';
import City from '@civ-clone/core-city/City';
import { Game } from '@civ-clone/core-game';
import { IBuildable as Buildable } from '@civ-clone/core-city-build/Buildable';
/** The game slots these rules read. */
export type RefusedBuildsGame = Pick<
  Game,
  'cities' | 'cityBuilds' | 'cityImprovements' | 'requirements' | 'rules'
>;
/**
 * Whether `city` can't be given `Item` any more, other than because it's built already: its player lost it, and didn't
 *  choose to change from it.
 */
export declare const isRefused: (
  game: Pick<Game, 'cityImprovements' | 'rules' | 'wonders'>,
  city: City,
  Item: Buildable
) => boolean;
/** The ids of the entries of `relation` that name something `thing` is an instance of. */
export declare const idsNaming: (
  game: Pick<Game, 'requirements'>,
  relation: Relation,
  thing: object
) => string[];
/**
 * Drops what each of `cities` is building where a rule whose id `isReason` accepts refuses it, through
 *  `CityBuild#cancel('unavailable')`: the shields are kept, whatever is chosen next (`Rules/City/productionChanged`), the city's player is told why, and a city on Auto goes on to
 *  its queue and chooses again.
 */
export declare const dropRefusedBuilds: (
  game: Pick<Game, 'cityBuilds' | 'rules'>,
  cities: City[],
  isReason: (id: string) => boolean
) => void;
/**
 * Drops what `city` is building where it needs an improvement the city hasn't got (a `requires` entry naming one). The
 *  item could only be chosen while the city had it, so it has been lost since, or the city was captured building it.
 */
export declare const dropBuildLackingImprovement: (
  game: Pick<Game, 'cityBuilds' | 'requirements' | 'rules'>,
  city: City
) => void;
export default dropRefusedBuilds;
