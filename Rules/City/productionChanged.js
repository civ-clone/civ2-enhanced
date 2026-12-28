"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const Criterion_1 = require("@civ-clone/core-rule/Criterion");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const High_1 = require("@civ-clone/core-rule/Priorities/High");
const RuleIds_1 = require("../../RuleIds");
const ProductionChanged_1 = require("@civ-clone/core-city-build/Rules/ProductionChanged");
const refusedBuilds_1 = require("../../lib/refusedBuilds");
/**
 * A city whose build was dropped keeps all its shields, whatever its player chooses next: `civ2-city` takes half of them
 *  for a change to another kind of item, which this one wasn't asked for. The first answer is the one that counts, so
 *  it's at `High`. A Wonder another city built first still costs what it does in the original.
 */
const getRules = (game) => [
    new ProductionChanged_1.default(RuleIds_1.KEEP_REFUSED_BUILD_SHIELDS_RULE, new High_1.default(), new Criterion_1.default((cityBuild, from) => from !== null && (0, refusedBuilds_1.isRefused)(game, cityBuild.city(), from)), new Effect_1.default((cityBuild, from, to, progress) => progress)),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=productionChanged.js.map