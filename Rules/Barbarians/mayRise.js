"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const MayRise_1 = require("@civ-clone/civ2-barbarians/Rules/MayRise");
const isBarbarian_1 = require("@civ-clone/base-civilization-barbarian/isBarbarian");
/** An uprising may gather near any city drawn but the barbarians' own: civ2-barbarians asks this of any but a person's. */
const getRules = () => [
    new MayRise_1.default(RuleIds_1.ANY_CITY_MAY_RISE_RULE, new Effect_1.default((city) => !(0, isBarbarian_1.default)(city.player()))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=mayRise.js.map