"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const RuleSets_1 = require("./RuleSets");
const RuleIds_1 = require("./RuleIds");
const RuleIds_2 = require("@civ-clone/civ2-barbarians/RuleIds");
const RuleIds_3 = require("@civ-clone/civ2-unit/RuleIds");
const buildRules_1 = require("./Rules/City/buildRules");
const RuleIds_4 = require("@civ-clone/civ2-score/RuleIds");
const RuleIds_5 = require("@civ-clone/civ2-spaceship/RuleIds");
const computerLaunch_1 = require("./Rules/Spaceship/computerLaunch");
const defenderPromotionShare_1 = require("./Rules/Unit/defenderPromotionShare");
const cityBuild_1 = require("./Rules/Barbarians/cityBuild");
const pollution_1 = require("./Rules/Score/pollution");
const uprising_1 = require("./Rules/Barbarians/uprising");
const RuleIds_6 = require("@civ-clone/civ2-science/RuleIds");
const age_1 = require("./Rules/Research/age");
const cost_1 = require("./Rules/Research/cost");
const rateByAge_1 = require("./Rules/Research/rateByAge");
const RuleIds_7 = require("@civ-clone/civ2-diplomacy/RuleIds");
const core_game_1 = require("@civ-clone/core-game");
const RuleSet_1 = require("@civ-clone/core-rule/RuleSet");
const turnStart_1 = require("./Rules/Player/turnStart");
const warMenu_1 = require("./Rules/Diplomacy/warMenu");
const register = (game) => {
    // The ids superseded are imported from their packages, so renaming one breaks this build rather than leaving both
    //  rules running. The sets before their rules, so each rule is switched as it arrives. A set of its own for each
    //  game, as a game may add to its sets.
    game.ruleSets.register(new RuleSet_1.default(RuleSets_1.ENHANCED, new RuleSet_1.default(RuleSets_1.ATTITUDE_DRIFT, { supersedes: [RuleIds_7.ATTITUDE_DRIFT_RULE] }, RuleIds_1.ATTITUDE_DRIFT_RULE), new RuleSet_1.default(RuleSets_1.BORDER_INTRUDERS, { supersedes: [RuleIds_7.BORDER_INTRUDERS_RULE] }, RuleIds_1.BORDER_INTRUDERS_RULE), new RuleSet_1.default(RuleSets_1.TREATY_BREAKING, { supersedes: [RuleIds_7.TREATY_BREAKING_RULE] }, RuleIds_1.TREATY_BREAKING_RULE), 
    // civ-clone/web-renderer#1072
    new RuleSet_1.default(RuleSets_1.FIXED_RESEARCH_COSTS, { supersedes: [RuleIds_6.COST_RULE] }, RuleIds_1.TIERED_COST_RULE), 
    // civ-clone/web-renderer#1076: rules added to Civilization II's, so nothing to supersede.
    new RuleSet_1.default(RuleSets_1.AGES, RuleIds_1.AGE_BY_EPOCH_RULE, RuleIds_1.AGES_JOINED_RULE, RuleIds_1.AGES_SETTLED_RULE, RuleIds_1.REACH_AGE_RULE, RuleIds_1.AGE_REACHED_RULE), 
    // civ-clone/web-renderer#1077: a multiplier Civilization II's cost asks for and has none of its own.
    new RuleSet_1.default(RuleSets_1.RESEARCH_COST_BY_AGE, RuleIds_1.RATE_MULTIPLIER_BY_AGE_RULE), new RuleSet_1.default(RuleSets_1.BARBARIAN_UPRISINGS, { enabled: false, supersedes: [RuleIds_2.LAND_UPRISING_RULE] }, RuleIds_1.UPRISING_RULE), new RuleSet_1.default(RuleSets_1.BARBARIAN_CITIES, { enabled: false, supersedes: [RuleIds_2.CITY_BUILD_RULE] }, RuleIds_1.BARBARIAN_CITY_BUILD_RULE), new RuleSet_1.default(RuleSets_1.POLLUTION_SCORE, { enabled: false, supersedes: [RuleIds_4.default.pollution] }, RuleIds_1.POLLUTION_SCORE_RULE), new RuleSet_1.default(RuleSets_1.COMPUTER_LAUNCH_WAIT, {
        enabled: false,
        supersedes: [RuleIds_5.default.computerLaunch],
    }, RuleIds_1.COMPUTER_LAUNCH_WAIT_RULE), 
    // civ-clone/web-renderer#1828: the build options that were a browser's, as rules saved with the game, as
    //  Civilization's are. A new city starts on a defender, as the original's does, unless this is switched on.
    new RuleSet_1.default(RuleSets_1.NEW_CITIES_BUILD_NOTHING, { enabled: false, supersedes: [RuleIds_3.FIRST_BUILD_DEFENDER_RULE] }, RuleIds_1.NO_FIRST_BUILD_RULE), 
    // And a city asks after each unit unless this is switched off, when it builds the same unit again, as the
    //  original's does.
    new RuleSet_1.default(RuleSets_1.UNITS_DONT_REPEAT, { supersedes: [RuleIds_3.REPEAT_UNIT_RULE] }, RuleIds_1.NO_REPEAT_RULE), 
    // civ-clone/web-renderer#1085
    new RuleSet_1.default(RuleSets_1.WAR_MENU_MET, { supersedes: [RuleIds_7.JOIN_WAR_AVAILABLE_RULE] }, RuleIds_1.WAR_MENU_MET_RULE)));
    // Each where the rule it replaces runs, to keep Civilization II's order. civ2-diplomacy must be loaded first: `after`
    //  throws when the rule named isn't there, so a load-order mistake fails loudly.
    const replaced = {
        [RuleIds_1.TREATY_BREAKING_RULE]: RuleIds_7.TREATY_BREAKING_RULE,
        [RuleIds_1.BORDER_INTRUDERS_RULE]: RuleIds_7.BORDER_INTRUDERS_RULE,
        [RuleIds_1.ATTITUDE_DRIFT_RULE]: RuleIds_7.ATTITUDE_DRIFT_RULE,
    };
    (0, turnStart_1.default)(game).forEach((rule) => game.rules.after(replaced[rule.id()], rule));
    // civ2-barbarians loads before this package (by name): each fix where the rule it replaces runs, as above. A game
    //  without civ2-barbarians has nothing to replace, and the fix is only an orphan, never switched on by anything.
    [
        [RuleIds_2.LAND_UPRISING_RULE, (0, uprising_1.default)(game)],
        [RuleIds_2.CITY_BUILD_RULE, (0, cityBuild_1.default)(game)],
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