import {
  Condition,
  Requirement,
} from '@civ-clone/core-requirement/Requirement';
import { coastalWonders } from './lib/coastalWonders';

// What this package's rules need, as entries in the game's `requirements`, for the Civilopedia and for saying why a city
//  can't build something. An entry shares its rule's id, so it is in force exactly while that rule is switched on.

/** A city with water on its tile or next to it, which `Rules/City/build`'s own rules decide. */
export const coastalCity = new Condition('civ2-enhanced:coastal-city');

/** The entries that only describe: no rule is made from them. */
export const describedRequirements: Requirement[] = coastalWonders.map(
  ([Wonder, id]): Requirement =>
    new Requirement({
      id,
      subject: Wonder,
      relation: 'requires',
      targets: [coastalCity],
      range: 'city',
    })
);

export default describedRequirements;
