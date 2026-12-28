"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const coastalWonders_1 = require("../../lib/coastalWonders");
const site_1 = require("@civ-clone/civ2-city-improvement/lib/site");
const build_1 = require("@civ-clone/base-city-improvement-rules/lib/build");
/**
 * Each of `coastalWonders` is built only in a coastal city, as `civ2-city-improvement` counts one for a Harbour. The
 *  original lets any city with the advance build them (`civ_can_build_wonder` never asks which city). A city already
 *  building one inland, in a game saved before these rules, finishes it: nothing here drops a build for its site.
 */
const getRules = () => coastalWonders_1.coastalWonders.map(([Wonder, id]) => (0, build_1.siteRule)(id, Wonder, site_1.isCoastal));
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=build.js.map