import { DefenderPromotionShare } from '@civ-clone/civ2-unit/lib/promotionDefence';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import { UnitImprovementRegistry } from '@civ-clone/core-unit-improvement/UnitImprovementRegistry';
import Unit from '@civ-clone/core-unit/Unit';
export interface DefenderPromotionShareDependencies {
  ruleRegistry?: RuleRegistry;
  unitImprovementRegistry?: UnitImprovementRegistry;
}
/**
 * The share of `candidate`'s defence its promotions add against `attacker`, conditional ones included: Civilization
 *  II's (`unconditionalPromotionDefence`, a veteran's half), and each enabled core-unit `Strength` rule described as a
 *  promotion's strength (`promotion_strength`, core-unit-promotion's `promotionStrength`) on `Defence`, for a promotion
 *  the candidate has, whose criteria hold for this battle (a Garrison in a city). Only promotions' rules are asked,
 *  never the other `Strength` rules, so the Pikemen's bonus and the like stay out of it, as in Civilization II.
 */
export declare const conditionalPromotionDefence: ({
  ruleRegistry,
  unitImprovementRegistry,
}?: DefenderPromotionShareDependencies) => (
  attacker: Unit,
  candidate: Unit
) => number;
/**
 * `civ2-enhanced:unit/defender-rank/promotion-share`: Civilization II's choice of defender (`defenderScore`) counts a
 *  candidate's conditional promotion defence too (`conditionalPromotionDefence`). civ2-unit registers no
 *  `DefenderPromotionShare` rule, so this takes the place of its own share, which counts only what is always added.
 *  While `Veteran` is the only promotion, as it is without an add-on, the two are the same.
 */
export declare const getRules: (
  dependencies?: DefenderPromotionShareDependencies
) => DefenderPromotionShare[];
export default getRules;
