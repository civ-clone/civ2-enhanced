"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const PaysUpkeep_1 = require("@civ-clone/civ2-city-improvement/Rules/PaysUpkeep");
const Pollutes_1 = require("@civ-clone/civ2-city-improvement/Rules/Pollutes");
/**
 * Computer players pay upkeep and pollute as a person does, each while its set is on. civ2-city-improvement asks these
 * of anyone but a person, and has no such rule of its own, so with both off only a person does either.
 */
const getRules = () => [
    new PaysUpkeep_1.default(RuleIds_1.EVERYONE_PAYS_UPKEEP_RULE, new Effect_1.default(() => true)),
    new Pollutes_1.default(RuleIds_1.EVERYONE_POLLUTES_RULE, new Effect_1.default(() => true)),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=everyone.js.map