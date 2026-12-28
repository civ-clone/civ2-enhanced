"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const refusedBuilds_1 = require("../../lib/refusedBuilds");
const CitySabotaged_1 = require("@civ-clone/base-unit-action-industrial-sabotage/Rules/CitySabotaged");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Low_1 = require("@civ-clone/core-rule/Priorities/Low");
const ProcessYield_1 = require("@civ-clone/core-city/Rules/ProcessYield");
const Sold_1 = require("@civ-clone/core-treasury/Rules/Sold");
/**
 * A build that needs an improvement its city has lost is dropped, and its player chooses again: a Bank once the
 *  Marketplace is sold, sabotaged or can't be paid for. The original asks only when an item is chosen
 *  (`city_can_build_improvement`), and completes the Bank without its Marketplace.
 *
 * These are the ways a standing city loses an improvement, but for its capture, which is `CAPTURED_CITY_BUILD`'s. Each
 *  runs at `Low`, after the rule that takes the improvement, whatever order the packages load in.
 */
const getRules = (game) => [
    new Sold_1.default(RuleIds_1.DROP_BUILDS_NEEDING_SOLD_RULE, new Low_1.default(), new Effect_1.default((cityImprovement) => (0, refusedBuilds_1.dropBuildLackingImprovement)(game, cityImprovement.city()))),
    new CitySabotaged_1.default(RuleIds_1.DROP_BUILDS_NEEDING_SABOTAGED_RULE, new Low_1.default(), new Effect_1.default((unit, city) => (0, refusedBuilds_1.dropBuildLackingImprovement)(game, city))),
    new ProcessYield_1.default(RuleIds_1.DROP_BUILDS_NEEDING_UNSUPPORTED_RULE, new Low_1.default(), new Effect_1.default((cityYield, city) => (0, refusedBuilds_1.dropBuildLackingImprovement)(game, city))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=lostImprovements.js.map