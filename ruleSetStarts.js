"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ruleSetStarts = void 0;
// Which of this package's rule sets started on in each version a save could have been made with before `core-rule` said
//  a parent that is all off as a whole (civ-clone/web-renderer#2432): those saves list each set switched off, so what
//  started on is needed to tell a save with every set off, which keeps the sets added since off too, from one with only
//  some off. For no other use: a set added from now on isn't listed here.
//
// 0.1.4 was played as two builds, the second of which started on with three more. Every set either started on is
//  listed, so a save made with the first, all off, can't be told from the second's with only those off, and loads as it
//  says.
const RuleSets_1 = require("./RuleSets");
/** The versions that first started each set on, oldest first. */
const added = [
    ['0.1.0', [RuleSets_1.ATTITUDE_DRIFT, RuleSets_1.BORDER_INTRUDERS, RuleSets_1.TREATY_BREAKING]],
    ['0.1.4', [RuleSets_1.AGES, RuleSets_1.FIXED_RESEARCH_COSTS, RuleSets_1.RESEARCH_COST_BY_AGE]],
    ['0.1.5', [RuleSets_1.UNITS_DONT_REPEAT]],
    ['0.1.6', [RuleSets_1.WAR_MENU_MET]],
    [
        '0.1.8',
        [
            RuleSets_1.BARBARIAN_LEADER_RANSOM,
            RuleSets_1.CAPTURED_CITY_BUILD,
            RuleSets_1.COASTAL_WONDERS,
            RuleSets_1.CROWDING_KEEPS_CITY_SPACING,
            RuleSets_1.OBSOLETE_BUILDS,
            RuleSets_1.SETTLERS_WAIT_FOR_SIZE_TWO,
            RuleSets_1.TALKS_BEFORE_AN_EMPTY_CITY,
        ],
    ],
    [
        '0.1.9',
        [
            RuleSets_1.CIVIL_WAR_BY_CAPTOR,
            RuleSets_1.COMPUTER_PLAYERS_PAY_UPKEEP,
            RuleSets_1.CONTACT_BY_ANY_UNIT,
            RuleSets_1.EVEN_ADVANCE_STEALING,
            RuleSets_1.POLLUTION_IN_EVERY_CITY,
            RuleSets_1.UPRISINGS_IN_EVERY_CITY,
        ],
    ],
];
/** Every version there was, oldest first. */
const versions = [
    '0.1.0',
    '0.1.1',
    '0.1.2',
    '0.1.3',
    '0.1.4',
    '0.1.5',
    '0.1.6',
    '0.1.7',
    '0.1.8',
    '0.1.9',
];
/** The sets of `ENHANCED` that started on, by version: see `RuleSetRegistry.recordStarts`. */
exports.ruleSetStarts = Object.fromEntries(versions.map((version, index) => [
    version,
    added
        .filter(([since]) => versions.indexOf(since) <= index)
        .flatMap(([, ids]) => ids),
]));
exports.default = exports.ruleSetStarts;
//# sourceMappingURL=ruleSetStarts.js.map