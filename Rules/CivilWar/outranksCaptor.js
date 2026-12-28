"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const CivilWar_1 = require("@civ-clone/base-civil-war/Rules/CivilWar");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const civilWar_1 = require("@civ-clone/civ2-player/lib/civilWar");
const isBarbarian_1 = require("@civ-clone/base-civilization-barbarian/isBarbarian");
/**
 * An empire splits when it outranks whoever took its capital, a person's too, as civ1-enhanced has it. In the place of
 * civ2-player's two rules, a computer player's only, and weaker than which player; its others still hold: the Palace
 * city, of more than 4. The barbarians have no rank, so any empire outranks them.
 */
const getRules = (game) => [
    new CivilWar_1.default(RuleIds_1.CIVIL_WAR_OUTRANKS_CAPTOR_RULE, new Effect_1.default((city, captor, loser) => {
        if ((0, isBarbarian_1.default)(loser)) {
            return false;
        }
        if ((0, isBarbarian_1.default)(captor)) {
            return true;
        }
        const ranks = (0, civilWar_1.captureRanks)(game, city, loser), [captors, losers] = [ranks.get(captor), ranks.get(loser)];
        return captors !== undefined && losers !== undefined && captors < losers;
    })),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=outranksCaptor.js.map