import {
  AGES,
  ATTITUDE_DRIFT,
  BARBARIAN_CITIES,
  BARBARIAN_LEADER_RANSOM,
  BARBARIAN_UPRISINGS,
  BORDER_INTRUDERS,
  CAPTURED_CITY_BUILD,
  COASTAL_WONDERS,
  COMPUTER_LAUNCH_WAIT,
  CROWDING_KEEPS_CITY_SPACING,
  ENHANCED,
  POLLUTION_SCORE,
  FIXED_RESEARCH_COSTS,
  NEW_CITIES_BUILD_NOTHING,
  OBSOLETE_BUILDS,
  RESEARCH_COST_BY_AGE,
  SETTLERS_WAIT_FOR_SIZE_TWO,
  TALKS_BEFORE_AN_EMPTY_CITY,
  TREATY_BREAKING,
  UNITS_DONT_REPEAT,
  WAR_MENU_MET,
  CIVIL_WAR_BY_CAPTOR,
  COMPUTER_PLAYERS_PAY_UPKEEP,
  CONTACT_BY_ANY_UNIT,
  EVEN_ADVANCE_STEALING,
  POLLUTION_IN_EVERY_CITY,
  UPRISINGS_IN_EVERY_CITY,
} from './RuleSets';
import {
  AGE_BY_EPOCH_RULE,
  AGE_REACHED_RULE,
  AGES_JOINED_RULE,
  AGES_SETTLED_RULE,
  ATTITUDE_DRIFT_RULE,
  BARBARIAN_CITY_BUILD_RULE,
  BORDER_INTRUDERS_RULE,
  CLEAR_CAPTURED_BUILD_RULE,
  COASTAL_WONDER_RULES,
  COMPUTER_LAUNCH_WAIT_RULE,
  DROP_BUILDS_NEEDING_SABOTAGED_RULE,
  DROP_BUILDS_NEEDING_SOLD_RULE,
  DROP_BUILDS_NEEDING_UNSUPPORTED_RULE,
  DROP_EXCLUDED_BUILDS_CAPTURED_RULE,
  DROP_EXCLUDED_BUILDS_COMPLETE_RULE,
  DROP_OBSOLETE_BUILDS_RULE,
  KEEP_REFUSED_BUILD_SHIELDS_RULE,
  NO_FIRST_BUILD_RULE,
  NO_REPEAT_RULE,
  POLLUTION_SCORE_RULE,
  RANSOM_RULE,
  RATE_MULTIPLIER_BY_AGE_RULE,
  REACH_AGE_RULE,
  SETTLERS_WAIT_RULE,
  TALKS_BEFORE_AN_EMPTY_CITY_RULE,
  TIERED_COST_RULE,
  TREATY_BREAKING_RULE,
  UPRISING_RULE,
  WAR_MENU_MET_RULE,
  ANY_CITY_MAY_RISE_RULE,
  CIVIL_WAR_LEAVES_A_CITY_RULE,
  CIVIL_WAR_OUTRANKS_CAPTOR_RULE,
  CONTACT_BY_ANY_UNIT_RULE,
  EVEN_THEFT_RULE,
  EVERYONE_PAYS_UPKEEP_RULE,
  EVERYONE_POLLUTES_RULE,
} from './RuleIds';
import {
  CITY_BUILD_RULE as CIV2_CITY_BUILD_RULE,
  LAND_UPRISING_RULE as CIV2_LAND_UPRISING_RULE,
  RANSOM_RULE as CIV2_RANSOM_RULE,
} from '@civ-clone/civ2-barbarians/RuleIds';
import {
  FIRST_BUILD_DEFENDER_RULE as CIV2_FIRST_BUILD_DEFENDER_RULE,
  REPEAT_UNIT_RULE as CIV2_REPEAT_UNIT_RULE,
} from '@civ-clone/civ2-unit/RuleIds';
import {
  CROWDS_PERSON_RULE,
  CROWDS_PERSON_SPACED_RULE,
} from '@civ-clone/simple-ai-client/RuleIds';
import { KEEP_CAPTURED_BUILD_RULE as CIV2_KEEP_CAPTURED_BUILD_RULE } from '@civ-clone/civ2-city/RuleIds';
import capturedBuild from './Rules/City/captured';
import coastalWonderSites from './Rules/City/build';
import { getSpacedRules as crowdingKeepsSpacing } from '@civ-clone/simple-ai-client/Rules/Player/settles-here';
import { describedRequirements } from './Requirements';
import excludedBuilds from './Rules/City/excludedBuilds';
import leaderRansom from './Rules/Unit/destroyed';
import lostImprovements from './Rules/City/lostImprovements';
import productionChanged from './Rules/City/productionChanged';
import obsoleteBuilds from './Rules/Player/researchComplete';
import settlersWait from './Rules/City/hold';
import talksBeforeAnEmptyCity from './Rules/Unit/meets';
import {
  getNoFirstBuildRules,
  getNoRepeatRules,
} from './Rules/City/buildRules';
import CIV2_SCORE_RULE_IDS from '@civ-clone/civ2-score/RuleIds';
import CIV2_SPACESHIP_RULE_IDS from '@civ-clone/civ2-spaceship/RuleIds';
import computerLaunch from './Rules/Spaceship/computerLaunch';
import defenderPromotionShare from './Rules/Unit/defenderPromotionShare';
import barbarianCityBuild from './Rules/Barbarians/cityBuild';
import pollutionScore from './Rules/Score/pollution';
import barbarianUprising from './Rules/Barbarians/uprising';
import { COST_RULE as CIV2_COST_RULE } from '@civ-clone/civ2-science/RuleIds';
import researchAge from './Rules/Research/age';
import researchCost from './Rules/Research/cost';
import rateByAge from './Rules/Research/rateByAge';
import {
  ATTITUDE_DRIFT_RULE as CIV2_ATTITUDE_DRIFT_RULE,
  BORDER_INTRUDERS_RULE as CIV2_BORDER_INTRUDERS_RULE,
  JOIN_WAR_AVAILABLE_RULE as CIV2_JOIN_WAR_AVAILABLE_RULE,
  TREATY_BREAKING_RULE as CIV2_TREATY_BREAKING_RULE,
} from '@civ-clone/civ2-diplomacy/RuleIds';
import { Game, defaultGame } from '@civ-clone/core-game';
import Rule from '@civ-clone/core-rule/Rule';
import RuleSet from '@civ-clone/core-rule/RuleSet';
import playerTurnStart from './Rules/Player/turnStart';
import warMenu from './Rules/Diplomacy/warMenu';
import {
  CIVIL_WAR_COMPUTER_RULE as CIV2_CIVIL_WAR_COMPUTER_RULE,
  CIVIL_WAR_WEAKER_RULE as CIV2_CIVIL_WAR_WEAKER_RULE,
  REBEL_CITIES_RULE as CIV2_REBEL_CITIES_RULE,
} from '@civ-clone/civ2-player/RuleIds';
import anyCityMayRise from './Rules/Barbarians/mayRise';
import civilWarOutranksCaptor from './Rules/CivilWar/outranksCaptor';
import leavesACity from './Rules/CivilWar/leavesACity';
import contactByAnyUnit from './Rules/Unit/makesContact';
import evenTheft from './Rules/Unit/theftAtRandom';
import everyone from './Rules/Player/everyone';
import { ruleSetStarts } from './ruleSetStarts';

export const register = (game: Game): void => {
  // The ids superseded are imported from their packages, so renaming one breaks this build rather than leaving both
  //  rules running. The sets before their rules, so each rule is switched as it arrives. A set of its own for each
  //  game, as a game may add to its sets.
  game.ruleSets.register(
    new RuleSet(
      ENHANCED,
      new RuleSet(
        ATTITUDE_DRIFT,
        { supersedes: [CIV2_ATTITUDE_DRIFT_RULE] },
        ATTITUDE_DRIFT_RULE
      ),
      new RuleSet(
        BORDER_INTRUDERS,
        { supersedes: [CIV2_BORDER_INTRUDERS_RULE] },
        BORDER_INTRUDERS_RULE
      ),
      new RuleSet(
        TREATY_BREAKING,
        { supersedes: [CIV2_TREATY_BREAKING_RULE] },
        TREATY_BREAKING_RULE
      ),
      // civ-clone/web-renderer#1072
      new RuleSet(
        FIXED_RESEARCH_COSTS,
        { supersedes: [CIV2_COST_RULE] },
        TIERED_COST_RULE
      ),
      // civ-clone/web-renderer#1076: rules added to Civilization II's, so nothing to supersede.
      new RuleSet(
        AGES,
        AGE_BY_EPOCH_RULE,
        AGES_JOINED_RULE,
        AGES_SETTLED_RULE,
        REACH_AGE_RULE,
        AGE_REACHED_RULE
      ),
      // civ-clone/web-renderer#1077: a multiplier Civilization II's cost asks for and has none of its own.
      new RuleSet(RESEARCH_COST_BY_AGE, RATE_MULTIPLIER_BY_AGE_RULE),
      new RuleSet(
        BARBARIAN_UPRISINGS,
        { enabled: false, supersedes: [CIV2_LAND_UPRISING_RULE] },
        UPRISING_RULE
      ),
      new RuleSet(
        BARBARIAN_CITIES,
        { enabled: false, supersedes: [CIV2_CITY_BUILD_RULE] },
        BARBARIAN_CITY_BUILD_RULE
      ),
      new RuleSet(
        POLLUTION_SCORE,
        { enabled: false, supersedes: [CIV2_SCORE_RULE_IDS.pollution] },
        POLLUTION_SCORE_RULE
      ),
      new RuleSet(
        COMPUTER_LAUNCH_WAIT,
        {
          enabled: false,
          supersedes: [CIV2_SPACESHIP_RULE_IDS.computerLaunch],
        },
        COMPUTER_LAUNCH_WAIT_RULE
      ),
      // civ-clone/web-renderer#1828: the build options that were a browser's, as rules saved with the game, as
      //  Civilization's are. A new city starts on a defender, as the original's does, unless this is switched on.
      new RuleSet(
        NEW_CITIES_BUILD_NOTHING,
        { enabled: false, supersedes: [CIV2_FIRST_BUILD_DEFENDER_RULE] },
        NO_FIRST_BUILD_RULE
      ),
      // And a city asks after each unit unless this is switched off, when it builds the same unit again, as the
      //  original's does.
      new RuleSet(
        UNITS_DONT_REPEAT,
        { supersedes: [CIV2_REPEAT_UNIT_RULE] },
        NO_REPEAT_RULE
      ),
      // civ-clone/web-renderer#1085
      new RuleSet(
        WAR_MENU_MET,
        { supersedes: [CIV2_JOIN_WAR_AVAILABLE_RULE] },
        WAR_MENU_MET_RULE
      ),
      // These seven are civ1-enhanced's fixes that Civilization II's rules need too, on to start with as they are there.
      // The rule is simple-ai-client's own, which it leaves for a rule set to register.
      new RuleSet(
        CROWDING_KEEPS_CITY_SPACING,
        { supersedes: [CROWDS_PERSON_RULE] },
        CROWDS_PERSON_SPACED_RULE
      ),
      new RuleSet(SETTLERS_WAIT_FOR_SIZE_TWO, SETTLERS_WAIT_RULE),
      new RuleSet(
        OBSOLETE_BUILDS,
        DROP_OBSOLETE_BUILDS_RULE,
        DROP_EXCLUDED_BUILDS_COMPLETE_RULE,
        DROP_EXCLUDED_BUILDS_CAPTURED_RULE,
        DROP_BUILDS_NEEDING_SOLD_RULE,
        DROP_BUILDS_NEEDING_SABOTAGED_RULE,
        DROP_BUILDS_NEEDING_UNSUPPORTED_RULE,
        KEEP_REFUSED_BUILD_SHIELDS_RULE
      ),
      new RuleSet(
        CAPTURED_CITY_BUILD,
        { supersedes: [CIV2_KEEP_CAPTURED_BUILD_RULE] },
        CLEAR_CAPTURED_BUILD_RULE
      ),
      new RuleSet(COASTAL_WONDERS, ...Object.values(COASTAL_WONDER_RULES)),
      new RuleSet(
        BARBARIAN_LEADER_RANSOM,
        { supersedes: [CIV2_RANSOM_RULE] },
        RANSOM_RULE
      ),
      new RuleSet(TALKS_BEFORE_AN_EMPTY_CITY, TALKS_BEFORE_AN_EMPTY_CITY_RULE),
      // And these six (Dom, 2026-12-28), most of them rules the packages ask for and have none of, so nothing to
      //  supersede. Upkeep is off to start with (Dom, 2026-12-29): paying it left the computer players too poor to
      //  build a spaceship before the game ends (civ-clone/web-renderer#1133).
      new RuleSet(
        COMPUTER_PLAYERS_PAY_UPKEEP,
        { enabled: false },
        EVERYONE_PAYS_UPKEEP_RULE
      ),
      new RuleSet(POLLUTION_IN_EVERY_CITY, EVERYONE_POLLUTES_RULE),
      new RuleSet(
        CIVIL_WAR_BY_CAPTOR,
        {
          supersedes: [
            CIV2_CIVIL_WAR_COMPUTER_RULE,
            CIV2_CIVIL_WAR_WEAKER_RULE,
            CIV2_REBEL_CITIES_RULE,
          ],
        },
        CIVIL_WAR_OUTRANKS_CAPTOR_RULE,
        CIVIL_WAR_LEAVES_A_CITY_RULE
      ),
      new RuleSet(UPRISINGS_IN_EVERY_CITY, ANY_CITY_MAY_RISE_RULE),
      new RuleSet(EVEN_ADVANCE_STEALING, EVEN_THEFT_RULE),
      new RuleSet(CONTACT_BY_ANY_UNIT, CONTACT_BY_ANY_UNIT_RULE)
    )
  );

  // For saves made before a game with all of these off said so (civ-clone/web-renderer#2432).
  game.ruleSets.recordStarts(
    ENHANCED,
    '@civ-clone/civ2-enhanced',
    ruleSetStarts
  );

  // Each where the rule it replaces runs, to keep Civilization II's order. civ2-diplomacy must be loaded first: `after`
  //  throws when the rule named isn't there, so a load-order mistake fails loudly.
  const replaced: { [id: string]: string } = {
    [TREATY_BREAKING_RULE]: CIV2_TREATY_BREAKING_RULE,
    [BORDER_INTRUDERS_RULE]: CIV2_BORDER_INTRUDERS_RULE,
    [ATTITUDE_DRIFT_RULE]: CIV2_ATTITUDE_DRIFT_RULE,
  };

  playerTurnStart(game).forEach((rule) =>
    game.rules.after(replaced[rule.id()!], rule)
  );

  // civ2-barbarians and civ2-city load before this package (by name): each fix where the rule it replaces runs, as
  //  above. A game without them has nothing to replace, so the fix is registered where it falls.
  (
    [
      [CIV2_LAND_UPRISING_RULE, barbarianUprising(game)],
      [CIV2_CITY_BUILD_RULE, barbarianCityBuild(game)],
      [CIV2_KEEP_CAPTURED_BUILD_RULE, capturedBuild(game)],
    ] as [string, Rule<any, any>[]][]
  ).forEach(([replaces, rules]) => {
    if (game.rules.getById(replaces)) {
      game.rules.after(replaces, ...rules);

      return;
    }

    game.rules.register(...rules);
  });

  // civ-clone/web-renderer#1072: civ2-science is loaded after this, so its cost rule isn't there to be placed after;
  //  only one of the two is ever on.
  game.rules.register(...researchCost(game));

  // civ-clone/web-renderer#1076, #1077: rules of their own, which replace none of civ2-science's.
  game.rules.register(...researchAge(game), ...rateByAge());

  // civ2-score loads after this, too: only one of the two pollution terms is ever on.
  game.rules.register(...pollutionScore(game));

  // civ2-spaceship loads after this, too: only one of the two launches is ever on.
  game.rules.register(...computerLaunch(game));

  // civ-clone/web-renderer#1828: rules that do nothing, in place of civ2-unit's, which loads after this.
  game.rules.register(...getNoFirstBuildRules(), ...getNoRepeatRules());

  // civ-clone/web-renderer#1085: one of the menu's answers, which every one of must allow, so its place doesn't matter.
  game.rules.register(...warMenu(game));

  // Rules of their own, or in place of one whose order doesn't matter: simple-ai-client loads after this, and the ransom
  //  is paid as a unit is destroyed rather than defeated.
  game.rules.register(
    ...crowdingKeepsSpacing(
      game.difficulty,
      game.clients,
      game.playerResearch,
      game.rules,
      game.cities,
      game.terrainFeatures
    ),
    ...settlersWait(game),
    ...obsoleteBuilds(game),
    ...excludedBuilds(game),
    ...lostImprovements(game),
    ...productionChanged(game),
    ...coastalWonderSites(),
    ...leaderRansom(game),
    ...talksBeforeAnEmptyCity(game),
    ...everyone(),
    ...civilWarOutranksCaptor(game),
    ...leavesACity(game),
    ...anyCityMayRise(),
    ...evenTheft(game),
    ...contactByAnyUnit(game)
  );

  // What the coastal Wonders' rules need, for the Civilopedia and the reasons a city can't build something: each entry is
  //  in force while the rule with its id is on.
  game.requirements.add(null, ...describedRequirements);

  // Promotions (web-renderer docs/promotions-plan.md, answer 14): the choice of defender counts a promotion's defence
  //  that depends on the battle as well as what it always adds. civ2-unit asks the first answer, and registers none.
  game.rules.register(
    ...defenderPromotionShare({
      ruleRegistry: game.rules,
      unitImprovementRegistry: game.unitImprovements,
    })
  );
};

// The plugin loader imports each package for this side effect, as it does `registerRules` elsewhere.
register(defaultGame);

export default register;
