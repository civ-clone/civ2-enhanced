// Which of this package's rule sets started on in each version a save could have been made with before `core-rule` said
//  a parent that is all off as a whole (civ-clone/web-renderer#2432): those saves list each set switched off, so what
//  started on is needed to tell a save with every set off, which keeps the sets added since off too, from one with only
//  some off. For no other use: a set added from now on isn't listed here.
//
// 0.1.4 was played as two builds, the second of which started on with three more. Every set either started on is
//  listed, so a save made with the first, all off, can't be told from the second's with only those off, and loads as it
//  says.
import {
  AGES,
  ATTITUDE_DRIFT,
  BARBARIAN_LEADER_RANSOM,
  BORDER_INTRUDERS,
  CAPTURED_CITY_BUILD,
  CIVIL_WAR_BY_CAPTOR,
  COASTAL_WONDERS,
  COMPUTER_PLAYERS_PAY_UPKEEP,
  CONTACT_BY_ANY_UNIT,
  CROWDING_KEEPS_CITY_SPACING,
  EVEN_ADVANCE_STEALING,
  FIXED_RESEARCH_COSTS,
  OBSOLETE_BUILDS,
  POLLUTION_IN_EVERY_CITY,
  RESEARCH_COST_BY_AGE,
  SETTLERS_WAIT_FOR_SIZE_TWO,
  TALKS_BEFORE_AN_EMPTY_CITY,
  TREATY_BREAKING,
  UNITS_DONT_REPEAT,
  UPRISINGS_IN_EVERY_CITY,
  WAR_MENU_MET,
} from './RuleSets';
import { RuleSetStarts } from '@civ-clone/core-rule/RuleSetRegistry';

/** The versions that first started each set on, oldest first. */
const added: [version: string, ids: string[]][] = [
  ['0.1.0', [ATTITUDE_DRIFT, BORDER_INTRUDERS, TREATY_BREAKING]],
  ['0.1.4', [AGES, FIXED_RESEARCH_COSTS, RESEARCH_COST_BY_AGE]],
  ['0.1.5', [UNITS_DONT_REPEAT]],
  ['0.1.6', [WAR_MENU_MET]],
  [
    '0.1.8',
    [
      BARBARIAN_LEADER_RANSOM,
      CAPTURED_CITY_BUILD,
      COASTAL_WONDERS,
      CROWDING_KEEPS_CITY_SPACING,
      OBSOLETE_BUILDS,
      SETTLERS_WAIT_FOR_SIZE_TWO,
      TALKS_BEFORE_AN_EMPTY_CITY,
    ],
  ],
  [
    '0.1.9',
    [
      CIVIL_WAR_BY_CAPTOR,
      COMPUTER_PLAYERS_PAY_UPKEEP,
      CONTACT_BY_ANY_UNIT,
      EVEN_ADVANCE_STEALING,
      POLLUTION_IN_EVERY_CITY,
      UPRISINGS_IN_EVERY_CITY,
    ],
  ],
];

/** Every version there was, oldest first. */
const versions: string[] = [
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
export const ruleSetStarts: RuleSetStarts = Object.fromEntries(
  versions.map((version, index): [string, string[]] => [
    version,
    added
      .filter(([since]) => versions.indexOf(since) <= index)
      .flatMap(([, ids]) => ids),
  ])
);

export default ruleSetStarts;
