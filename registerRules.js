"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const RuleSets_1 = require("./RuleSets");
const RuleIds_1 = require("./RuleIds");
const RuleIds_2 = require("@civ-clone/civ2-barbarians/RuleIds");
const RuleIds_3 = require("@civ-clone/civ2-unit/RuleIds");
const RuleIds_4 = require("@civ-clone/simple-ai-client/RuleIds");
const RuleIds_5 = require("@civ-clone/civ2-city/RuleIds");
const captured_1 = require("./Rules/City/captured");
const build_1 = require("./Rules/City/build");
const settles_here_1 = require("@civ-clone/simple-ai-client/Rules/Player/settles-here");
const Requirements_1 = require("./Requirements");
const excludedBuilds_1 = require("./Rules/City/excludedBuilds");
const destroyed_1 = require("./Rules/Unit/destroyed");
const lostImprovements_1 = require("./Rules/City/lostImprovements");
const productionChanged_1 = require("./Rules/City/productionChanged");
const researchComplete_1 = require("./Rules/Player/researchComplete");
const hold_1 = require("./Rules/City/hold");
const meets_1 = require("./Rules/Unit/meets");
const buildRules_1 = require("./Rules/City/buildRules");
const RuleIds_6 = require("@civ-clone/civ2-score/RuleIds");
const RuleIds_7 = require("@civ-clone/civ2-spaceship/RuleIds");
const computerLaunch_1 = require("./Rules/Spaceship/computerLaunch");
const defenderPromotionShare_1 = require("./Rules/Unit/defenderPromotionShare");
const cityBuild_1 = require("./Rules/Barbarians/cityBuild");
const pollution_1 = require("./Rules/Score/pollution");
const uprising_1 = require("./Rules/Barbarians/uprising");
const RuleIds_8 = require("@civ-clone/civ2-science/RuleIds");
const age_1 = require("./Rules/Research/age");
const cost_1 = require("./Rules/Research/cost");
const rateByAge_1 = require("./Rules/Research/rateByAge");
const RuleIds_9 = require("@civ-clone/civ2-diplomacy/RuleIds");
const core_game_1 = require("@civ-clone/core-game");
const RuleSet_1 = require("@civ-clone/core-rule/RuleSet");
const turnStart_1 = require("./Rules/Player/turnStart");
const warMenu_1 = require("./Rules/Diplomacy/warMenu");
const RuleIds_10 = require("@civ-clone/civ2-player/RuleIds");
const mayRise_1 = require("./Rules/Barbarians/mayRise");
const outranksCaptor_1 = require("./Rules/CivilWar/outranksCaptor");
const leavesACity_1 = require("./Rules/CivilWar/leavesACity");
const makesContact_1 = require("./Rules/Unit/makesContact");
const theftAtRandom_1 = require("./Rules/Unit/theftAtRandom");
const everyone_1 = require("./Rules/Player/everyone");
const ruleSetStarts_1 = require("./ruleSetStarts");
const register = (game) => {
    // The ids superseded are imported from their packages, so renaming one breaks this build rather than leaving both
    //  rules running. The sets before their rules, so each rule is switched as it arrives. A set of its own for each
    //  game, as a game may add to its sets.
    game.ruleSets.register(new RuleSet_1.default(RuleSets_1.ENHANCED, new RuleSet_1.default(RuleSets_1.ATTITUDE_DRIFT, { supersedes: [RuleIds_9.ATTITUDE_DRIFT_RULE] }, RuleIds_1.ATTITUDE_DRIFT_RULE), new RuleSet_1.default(RuleSets_1.BORDER_INTRUDERS, { supersedes: [RuleIds_9.BORDER_INTRUDERS_RULE] }, RuleIds_1.BORDER_INTRUDERS_RULE), new RuleSet_1.default(RuleSets_1.TREATY_BREAKING, { supersedes: [RuleIds_9.TREATY_BREAKING_RULE] }, RuleIds_1.TREATY_BREAKING_RULE), 
    // civ-clone/web-renderer#1072
    new RuleSet_1.default(RuleSets_1.FIXED_RESEARCH_COSTS, { supersedes: [RuleIds_8.COST_RULE] }, RuleIds_1.TIERED_COST_RULE), 
    // civ-clone/web-renderer#1076: rules added to Civilization II's, so nothing to supersede.
    new RuleSet_1.default(RuleSets_1.AGES, RuleIds_1.AGE_BY_EPOCH_RULE, RuleIds_1.AGES_JOINED_RULE, RuleIds_1.AGES_SETTLED_RULE, RuleIds_1.REACH_AGE_RULE, RuleIds_1.AGE_REACHED_RULE), 
    // civ-clone/web-renderer#1077: a multiplier Civilization II's cost asks for and has none of its own.
    new RuleSet_1.default(RuleSets_1.RESEARCH_COST_BY_AGE, RuleIds_1.RATE_MULTIPLIER_BY_AGE_RULE), new RuleSet_1.default(RuleSets_1.BARBARIAN_UPRISINGS, { enabled: false, supersedes: [RuleIds_2.LAND_UPRISING_RULE] }, RuleIds_1.UPRISING_RULE), new RuleSet_1.default(RuleSets_1.BARBARIAN_CITIES, { enabled: false, supersedes: [RuleIds_2.CITY_BUILD_RULE] }, RuleIds_1.BARBARIAN_CITY_BUILD_RULE), new RuleSet_1.default(RuleSets_1.POLLUTION_SCORE, { enabled: false, supersedes: [RuleIds_6.default.pollution] }, RuleIds_1.POLLUTION_SCORE_RULE), new RuleSet_1.default(RuleSets_1.COMPUTER_LAUNCH_WAIT, {
        enabled: false,
        supersedes: [RuleIds_7.default.computerLaunch],
    }, RuleIds_1.COMPUTER_LAUNCH_WAIT_RULE), 
    // civ-clone/web-renderer#1828: the build options that were a browser's, as rules saved with the game, as
    //  Civilization's are. A new city starts on a defender, as the original's does, unless this is switched on.
    new RuleSet_1.default(RuleSets_1.NEW_CITIES_BUILD_NOTHING, { enabled: false, supersedes: [RuleIds_3.FIRST_BUILD_DEFENDER_RULE] }, RuleIds_1.NO_FIRST_BUILD_RULE), 
    // And a city asks after each unit unless this is switched off, when it builds the same unit again, as the
    //  original's does.
    new RuleSet_1.default(RuleSets_1.UNITS_DONT_REPEAT, { supersedes: [RuleIds_3.REPEAT_UNIT_RULE] }, RuleIds_1.NO_REPEAT_RULE), 
    // civ-clone/web-renderer#1085
    new RuleSet_1.default(RuleSets_1.WAR_MENU_MET, { supersedes: [RuleIds_9.JOIN_WAR_AVAILABLE_RULE] }, RuleIds_1.WAR_MENU_MET_RULE), 
    // These seven are civ1-enhanced's fixes that Civilization II's rules need too, on to start with as they are there.
    // The rule is simple-ai-client's own, which it leaves for a rule set to register.
    new RuleSet_1.default(RuleSets_1.CROWDING_KEEPS_CITY_SPACING, { supersedes: [RuleIds_4.CROWDS_PERSON_RULE] }, RuleIds_4.CROWDS_PERSON_SPACED_RULE), new RuleSet_1.default(RuleSets_1.SETTLERS_WAIT_FOR_SIZE_TWO, RuleIds_1.SETTLERS_WAIT_RULE), new RuleSet_1.default(RuleSets_1.OBSOLETE_BUILDS, RuleIds_1.DROP_OBSOLETE_BUILDS_RULE, RuleIds_1.DROP_EXCLUDED_BUILDS_COMPLETE_RULE, RuleIds_1.DROP_EXCLUDED_BUILDS_CAPTURED_RULE, RuleIds_1.DROP_BUILDS_NEEDING_SOLD_RULE, RuleIds_1.DROP_BUILDS_NEEDING_SABOTAGED_RULE, RuleIds_1.DROP_BUILDS_NEEDING_UNSUPPORTED_RULE, RuleIds_1.KEEP_REFUSED_BUILD_SHIELDS_RULE), new RuleSet_1.default(RuleSets_1.CAPTURED_CITY_BUILD, { supersedes: [RuleIds_5.KEEP_CAPTURED_BUILD_RULE] }, RuleIds_1.CLEAR_CAPTURED_BUILD_RULE), new RuleSet_1.default(RuleSets_1.COASTAL_WONDERS, ...Object.values(RuleIds_1.COASTAL_WONDER_RULES)), new RuleSet_1.default(RuleSets_1.BARBARIAN_LEADER_RANSOM, { supersedes: [RuleIds_2.RANSOM_RULE] }, RuleIds_1.RANSOM_RULE), new RuleSet_1.default(RuleSets_1.TALKS_BEFORE_AN_EMPTY_CITY, RuleIds_1.TALKS_BEFORE_AN_EMPTY_CITY_RULE), 
    // And these six (Dom, 2026-12-28), most of them rules the packages ask for and have none of, so nothing to
    //  supersede. Upkeep is off to start with (Dom, 2026-12-29): paying it left the computer players too poor to
    //  build a spaceship before the game ends (civ-clone/web-renderer#1133).
    new RuleSet_1.default(RuleSets_1.COMPUTER_PLAYERS_PAY_UPKEEP, { enabled: false }, RuleIds_1.EVERYONE_PAYS_UPKEEP_RULE), new RuleSet_1.default(RuleSets_1.POLLUTION_IN_EVERY_CITY, RuleIds_1.EVERYONE_POLLUTES_RULE), new RuleSet_1.default(RuleSets_1.CIVIL_WAR_BY_CAPTOR, {
        supersedes: [
            RuleIds_10.CIVIL_WAR_COMPUTER_RULE,
            RuleIds_10.CIVIL_WAR_WEAKER_RULE,
            RuleIds_10.REBEL_CITIES_RULE,
        ],
    }, RuleIds_1.CIVIL_WAR_OUTRANKS_CAPTOR_RULE, RuleIds_1.CIVIL_WAR_LEAVES_A_CITY_RULE), new RuleSet_1.default(RuleSets_1.UPRISINGS_IN_EVERY_CITY, RuleIds_1.ANY_CITY_MAY_RISE_RULE), new RuleSet_1.default(RuleSets_1.EVEN_ADVANCE_STEALING, RuleIds_1.EVEN_THEFT_RULE), new RuleSet_1.default(RuleSets_1.CONTACT_BY_ANY_UNIT, RuleIds_1.CONTACT_BY_ANY_UNIT_RULE)));
    // For saves made before a game with all of these off said so (civ-clone/web-renderer#2432).
    game.ruleSets.recordStarts(RuleSets_1.ENHANCED, '@civ-clone/civ2-enhanced', ruleSetStarts_1.ruleSetStarts);
    // Each where the rule it replaces runs, to keep Civilization II's order. civ2-diplomacy must be loaded first: `after`
    //  throws when the rule named isn't there, so a load-order mistake fails loudly.
    const replaced = {
        [RuleIds_1.TREATY_BREAKING_RULE]: RuleIds_9.TREATY_BREAKING_RULE,
        [RuleIds_1.BORDER_INTRUDERS_RULE]: RuleIds_9.BORDER_INTRUDERS_RULE,
        [RuleIds_1.ATTITUDE_DRIFT_RULE]: RuleIds_9.ATTITUDE_DRIFT_RULE,
    };
    (0, turnStart_1.default)(game).forEach((rule) => game.rules.after(replaced[rule.id()], rule));
    // civ2-barbarians and civ2-city load before this package (by name): each fix where the rule it replaces runs, as
    //  above. A game without them has nothing to replace, so the fix is registered where it falls.
    [
        [RuleIds_2.LAND_UPRISING_RULE, (0, uprising_1.default)(game)],
        [RuleIds_2.CITY_BUILD_RULE, (0, cityBuild_1.default)(game)],
        [RuleIds_5.KEEP_CAPTURED_BUILD_RULE, (0, captured_1.default)(game)],
    ].forEach(([replaces, rules]) => {
        if (game.rules.getById(replaces)) {
            game.rules.after(replaces, ...rules);
            return;
        }
        game.rules.register(...rules);
    });
    // civ-clone/web-renderer#1072: civ2-science is loaded after this, so its cost rule isn't there to be placed after;
    //  only one of the two is ever on.
    game.rules.register(...(0, cost_1.default)(game));
    // civ-clone/web-renderer#1076, #1077: rules of their own, which replace none of civ2-science's.
    game.rules.register(...(0, age_1.default)(game), ...(0, rateByAge_1.default)());
    // civ2-score loads after this, too: only one of the two pollution terms is ever on.
    game.rules.register(...(0, pollution_1.default)(game));
    // civ2-spaceship loads after this, too: only one of the two launches is ever on.
    game.rules.register(...(0, computerLaunch_1.default)(game));
    // civ-clone/web-renderer#1828: rules that do nothing, in place of civ2-unit's, which loads after this.
    game.rules.register(...(0, buildRules_1.getNoFirstBuildRules)(), ...(0, buildRules_1.getNoRepeatRules)());
    // civ-clone/web-renderer#1085: one of the menu's answers, which every one of must allow, so its place doesn't matter.
    game.rules.register(...(0, warMenu_1.default)(game));
    // Rules of their own, or in place of one whose order doesn't matter: simple-ai-client loads after this, and the ransom
    //  is paid as a unit is destroyed rather than defeated.
    game.rules.register(...(0, settles_here_1.getSpacedRules)(game.difficulty, game.clients, game.playerResearch, game.rules, game.cities, game.terrainFeatures), ...(0, hold_1.default)(game), ...(0, researchComplete_1.default)(game), ...(0, excludedBuilds_1.default)(game), ...(0, lostImprovements_1.default)(game), ...(0, productionChanged_1.default)(game), ...(0, build_1.default)(), ...(0, destroyed_1.default)(game), ...(0, meets_1.default)(game), ...(0, everyone_1.default)(), ...(0, outranksCaptor_1.default)(game), ...(0, leavesACity_1.default)(game), ...(0, mayRise_1.default)(), ...(0, theftAtRandom_1.default)(game), ...(0, makesContact_1.default)(game));
    // What the coastal Wonders' rules need, for the Civilopedia and the reasons a city can't build something: each entry is
    //  in force while the rule with its id is on.
    game.requirements.add(null, ...Requirements_1.describedRequirements);
    // Promotions (web-renderer docs/promotions-plan.md, answer 14): the choice of defender counts a promotion's defence
    //  that depends on the battle as well as what it always adds. civ2-unit asks the first answer, and registers none.
    game.rules.register(...(0, defenderPromotionShare_1.default)({
        ruleRegistry: game.rules,
        unitImprovementRegistry: game.unitImprovements,
    }));
};
exports.register = register;
// The plugin loader imports each package for this side effect, as it does `registerRules` elsewhere.
(0, exports.register)(core_game_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map