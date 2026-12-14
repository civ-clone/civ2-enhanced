"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = exports.conditionalPromotionDefence = void 0;
const Yields_1 = require("@civ-clone/core-unit/Yields");
const promotionDefence_1 = require("@civ-clone/civ2-unit/lib/promotionDefence");
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const UnitImprovementRegistry_1 = require("@civ-clone/core-unit-improvement/UnitImprovementRegistry");
const RuleIds_1 = require("../../RuleIds");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Strength_1 = require("@civ-clone/core-unit/Rules/Strength");
/**
 * The share of `candidate`'s defence its promotions add against `attacker`, conditional ones included: Civilization
 *  II's (`unconditionalPromotionDefence`, a veteran's half), and each enabled core-unit `Strength` rule described as a
 *  promotion's strength (`promotion_strength`, core-unit-promotion's `promotionStrength`) on `Defence`, for a promotion
 *  the candidate has, whose criteria hold for this battle (a Garrison in a city). Only promotions' rules are asked,
 *  never the other `Strength` rules, so the Pikemen's bonus and the like stay out of it, as in Civilization II.
 */
const conditionalPromotionDefence = ({ ruleRegistry = RuleRegistry_1.instance, unitImprovementRegistry = UnitImprovementRegistry_1.instance, } = {}) => {
    const unconditional = (0, promotionDefence_1.unconditionalPromotionDefence)({
        ruleRegistry,
        unitImprovementRegistry,
    });
    return (attacker, candidate) => {
        let share = unconditional(attacker, candidate);
        for (const [rule, descriptions] of (0, promotionDefence_1.describedRules)(ruleRegistry.get(Strength_1.default), 'promotion_strength')) {
            if (rule.validate(attacker, candidate, new Yields_1.Attack(), new Yields_1.Defence())) {
                share += (0, promotionDefence_1.shareOf)(descriptions, candidate, unitImprovementRegistry);
            }
        }
        return share;
    };
};
exports.conditionalPromotionDefence = conditionalPromotionDefence;
/**
 * `civ2-enhanced:unit/defender-rank/promotion-share`: Civilization II's choice of defender (`defenderScore`) counts a
 *  candidate's conditional promotion defence too (`conditionalPromotionDefence`). civ2-unit registers no
 *  `DefenderPromotionShare` rule, so this takes the place of its own share, which counts only what is always added.
 *  While `Veteran` is the only promotion, as it is without an add-on, the two are the same.
 */
const getRules = (dependencies = {}) => {
    const share = (0, exports.conditionalPromotionDefence)(dependencies);
    return [
        new promotionDefence_1.DefenderPromotionShare(RuleIds_1.DEFENDER_PROMOTION_SHARE_RULE, new Effect_1.default((attacker, candidate) => share(attacker, candidate))),
    ];
};
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=defenderPromotionShare.js.map