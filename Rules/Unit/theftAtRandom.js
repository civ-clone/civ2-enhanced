"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const spaceRaceTheft_1 = require("@civ-clone/civ2-unit/lib/spaceRaceTheft");
const RuleIds_1 = require("../../RuleIds");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const TheftAtRandom_1 = require("@civ-clone/civ2-unit/Rules/Unit/TheftAtRandom");
const dependenciesOf_1 = require("@civ-clone/civ2-diplomacy/lib/dependenciesOf");
const stealAdvance_1 = require("@civ-clone/base-unit-action-steal-technology/lib/stealAdvance");
/**
 * A random theft takes any advance the victim knows and the thief doesn't, each as likely: one draw, and only when there
 * is something to take. In a space race it takes one of the spaceship's where it can, as the original does.
 */
const getRules = (game) => [
    new TheftAtRandom_1.default(RuleIds_1.EVEN_THEFT_RULE, new Effect_1.default((thief, victim) => {
        const stealable = (0, stealAdvance_1.stealableAdvances)(thief, victim, game.playerResearch), wanted = (0, spaceRaceTheft_1.seeksSpaceshipAdvances)(thief, (0, dependenciesOf_1.default)(game))
            ? stealable.filter((AdvanceType) => spaceRaceTheft_1.spaceshipAdvances.includes(AdvanceType))
            : [], from = wanted.length > 0 ? wanted : stealable;
        return from.length === 0
            ? null
            : from[Math.floor(game.rng() * from.length)];
    })),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=theftAtRandom.js.map