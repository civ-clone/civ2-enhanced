import { Attack, Defence } from '@civ-clone/core-unit/Yields';
import {
  DefenderPromotionShare,
  promotionDefenceDescriptions,
  promotionDefenceDescriptionsOf,
  unconditionalPromotionDefence,
} from '@civ-clone/civ2-unit/lib/promotionDefence';
import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import {
  UnitImprovementRegistry,
  instance as unitImprovementRegistryInstance,
} from '@civ-clone/core-unit-improvement/UnitImprovementRegistry';
import { DEFENDER_PROMOTION_SHARE_RULE } from '../../RuleIds';
import Effect from '@civ-clone/core-rule/Effect';
import Strength from '@civ-clone/core-unit/Rules/Strength';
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
export const conditionalPromotionDefence =
  ({
    ruleRegistry = ruleRegistryInstance,
    unitImprovementRegistry = unitImprovementRegistryInstance,
  }: DefenderPromotionShareDependencies = {}) =>
  (attacker: Unit, candidate: Unit): number =>
    unconditionalPromotionDefence({ ruleRegistry, unitImprovementRegistry })(
      attacker,
      candidate
    ) +
    ruleRegistry
      .get(Strength)
      .filter(
        (rule: Strength): boolean =>
          promotionDefenceDescriptionsOf(rule, 'promotion_strength').length >
            0 &&
          rule.enabled() &&
          rule.validate(attacker, candidate, new Attack(), new Defence())
      )
      .flatMap((rule: Strength) =>
        promotionDefenceDescriptions(
          rule,
          'promotion_strength',
          candidate,
          unitImprovementRegistry
        )
      )
      .reduce((share: number, { value }): number => share + value, 0);

/**
 * `civ2-enhanced:unit/defender-rank/promotion-share`: Civilization II's choice of defender (`defenderScore`) counts a
 *  candidate's conditional promotion defence too (`conditionalPromotionDefence`). civ2-unit registers no
 *  `DefenderPromotionShare` rule, so this takes the place of its own share, which counts only what is always added.
 *  While `Veteran` is the only promotion, as it is without an add-on, the two are the same.
 */
export const getRules = (
  dependencies: DefenderPromotionShareDependencies = {}
): DefenderPromotionShare[] => {
  const share = conditionalPromotionDefence(dependencies);

  return [
    new DefenderPromotionShare(
      DEFENDER_PROMOTION_SHARE_RULE,
      new Effect((attacker: Unit, candidate: Unit): number =>
        share(attacker, candidate)
      )
    ),
  ];
};

export default getRules;
