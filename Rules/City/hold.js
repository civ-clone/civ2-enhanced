"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const Criterion_1 = require("@civ-clone/core-rule/Criterion");
const FoundsCities_1 = require("@civ-clone/base-unit-trait-founds-cities/FoundsCities");
const Hold_1 = require("@civ-clone/core-city-build/Rules/Hold");
const RuleIds_1 = require("../../RuleIds");
const traits_1 = require("@civ-clone/core-unit/traits");
/**
 * A city of size 1 doesn't complete Settlers or Engineers until it is size 2: the build stays, with its shields, and is
 *  completed the first turn the city is size 2, which they take it back to. A city that can never grow goes on adding
 *  shields to a build it can't finish, which is taken over the city removing itself.
 *
 * Only where they would remove the city: the original (`city_process_production_unit`) lets the player's only city keep
 *  its citizen, so that one builds them at once here too. For any other of a person's it asks first, and on Chieftain it
 *  waits as this does; civ2-unit does neither, and removes the city
 *  (`civ2-unit:city/building-complete/settlers-shrink-city`).
 */
const getRules = (game) => [
    new Hold_1.default(RuleIds_1.SETTLERS_WAIT_RULE, new Criterion_1.default((cityBuild, BuildItem) => (0, traits_1.hasTrait)(BuildItem, FoundsCities_1.default, game.rules)), new Criterion_1.default((cityBuild) => game.cityGrowth.getByCity(cityBuild.city()).size() === 1), new Criterion_1.default((cityBuild) => game.cities.getByPlayer(cityBuild.city().player()).length > 1)),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=hold.js.map