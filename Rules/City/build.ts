import { Build } from '@civ-clone/core-city-build/Rules/Build';
import { coastalWonders } from '../../lib/coastalWonders';
import { isCoastal } from '@civ-clone/civ2-city-improvement/lib/site';
import { siteRule } from '@civ-clone/base-city-improvement-rules/lib/build';

/**
 * Each of `coastalWonders` is built only in a coastal city, as `civ2-city-improvement` counts one for a Harbour. The
 *  original lets any city with the advance build them (`civ_can_build_wonder` never asks which city). A city already
 *  building one inland, in a game saved before these rules, finishes it: nothing here drops a build for its site.
 */
export const getRules = (): Build[] =>
  coastalWonders.map(([Wonder, id]): Build => siteRule(id, Wonder, isCoastal));

export default getRules;
