"use strict";
// The ids of the rule sets this package registers, for whatever switches them. Each is a departure from Civilization
//  II as the original plays it (OpenCiv2's Classic behaviour), the fix OpenCiv2 makes by default; all are beneath
//  `ENHANCED`, so a game can switch them as one.
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONTACT_BY_ANY_UNIT = exports.EVEN_ADVANCE_STEALING = exports.UPRISINGS_IN_EVERY_CITY = exports.CIVIL_WAR_BY_CAPTOR = exports.POLLUTION_IN_EVERY_CITY = exports.COMPUTER_PLAYERS_PAY_UPKEEP = exports.TALKS_BEFORE_AN_EMPTY_CITY = exports.BARBARIAN_LEADER_RANSOM = exports.COASTAL_WONDERS = exports.CAPTURED_CITY_BUILD = exports.OBSOLETE_BUILDS = exports.SETTLERS_WAIT_FOR_SIZE_TWO = exports.CROWDING_KEEPS_CITY_SPACING = exports.WAR_MENU_MET = exports.UNITS_DONT_REPEAT = exports.NEW_CITIES_BUILD_NOTHING = exports.COMPUTER_LAUNCH_WAIT = exports.POLLUTION_SCORE = exports.BARBARIAN_CITIES = exports.BARBARIAN_UPRISINGS = exports.RESEARCH_COST_BY_AGE = exports.AGES = exports.FIXED_RESEARCH_COSTS = exports.TREATY_BREAKING = exports.BORDER_INTRUDERS = exports.ATTITUDE_DRIFT = exports.ENHANCED = void 0;
/** Every rule set of this package. */
exports.ENHANCED = 'civ2-enhanced';
/**
 * A computer player's attitude to a person drifts each turn by its own terms, starting from 0 (OpenCiv2's fix of
 * B3). Takes the place of `civ2-diplomacy`'s drift, which, as the original, starts from a stale value that pins the
 * attitude at 100 every turn without a border incident. On to start with.
 */
exports.ATTITUDE_DRIFT = 'civ2-enhanced:attitude-drift';
/**
 * Every square of a city's radius that a person's units intrude on counts as a border incident (OpenCiv2's fix of B4).
 * Takes the place of `civ2-diplomacy`'s count, which, as the original, looks only at the first intruded square of
 * each city. On to start with.
 */
exports.BORDER_INTRUDERS = 'civ2-enhanced:border-intruders';
/**
 * A computer player that breaks a treaty it meant to break does so openly, and the treaty ends on both sides
 * (OpenCiv2's fix of B37). Takes the place of `civ2-diplomacy`'s rule, which, as the original, breaks it without a
 * word. On to start with.
 */
exports.TREATY_BREAKING = 'civ2-enhanced:treaty-breaking';
/**
 * Each advance costs a fixed weight by its tier (`ResearchTiers`) times Civilization II's ratio, however many advances
 * its player knows, so a beeline costs what learning steadily does (civ-clone/web-renderer#1072). Takes the place of
 * `civ2-science`'s cost while it is on. On to start with (Dom, 2026-12-05).
 */
exports.FIXED_RESEARCH_COSTS = 'civ2-enhanced:fixed-research-costs';
/**
 * Each civilization moves through Civilization II's four epochs as ages as it learns (`Ages`): it enters an age with
 * the first advance it gains of that epoch, and is told so (civ-clone/web-renderer#1076). The original uses an
 * advance's epoch only to choose its picture. Rules added to Civilization II's, so nothing to supersede. On to start
 * with (Dom, 2026-12-05).
 */
exports.AGES = 'civ2-enhanced:ages';
/**
 * The research cost follows the player's age, from half in the Ancient to 1.17 times in the Modern, learning every
 * advance costing about what it does today (`AgeResearchRates`, civ-clone/web-renderer#1077). With either research
 * cost. Civilization II has no factor of its own to replace, so it adds a `civ2-science` `RateMultiplier` rule and
 * supersedes nothing. On to start with (Dom, 2026-12-05).
 */
exports.RESEARCH_COST_BY_AGE = 'civ2-enhanced:research-cost-by-age';
/**
 * A land uprising is sited around the city drawn for it, the same distance east as west, and sized by that city; one
 *  that finds no square is announced (`barbarians:uprising-failed`). Takes the place of `civ2-barbarians`' uprising,
 *  which, as the original, searches lopsided to the east, goes by whichever city is nearest each try (a computer
 *  player's, perhaps) and drops a failed uprising without a word. Off to start with.
 */
exports.BARBARIAN_UPRISINGS = 'civ2-enhanced:barbarian-uprisings';
/**
 * A barbarian city starts with the main unit of the barbarians' own uprising table for what anyone knows, rather than
 *  the original's Legion, or Knights once anyone knows Explosives. Takes the place of `civ2-barbarians`' city build.
 *  Off to start with.
 */
exports.BARBARIAN_CITIES = 'civ2-enhanced:barbarian-cities';
/**
 * Each civilization pays for its own pollution: its score loses 10 for each polluted square in its own cities' radii,
 *  each once, rather than for every polluted square in the world. Takes the place of `civ2-score`'s pollution
 *  term, which, as the original, gives every civilization the same, whole-world penalty. Off to start with.
 */
exports.POLLUTION_SCORE = 'civ2-enhanced:pollution-score';
/**
 * Above King, a computer player waits to launch while another computer player's ship in flight would arrive before its
 *  own. Takes the place of `civ2-spaceship`'s launch, which, as the original, compares the other's arrival with the
 *  barbarians' ship's, always 0, so it never waits. Off to start with.
 */
exports.COMPUTER_LAUNCH_WAIT = 'civ2-enhanced:computer-launch-wait';
/**
 * A new city starts on nothing and its player chooses (civ-clone/web-renderer#1828). The original starts a person's new
 *  city on the best defender it can build (`city_create`). Takes the place of civ2-unit's rule for that while it is on.
 *  Off to start with, as Civilization's is (Dom, 2026-12-09), so a new city builds a defender.
 */
exports.NEW_CITIES_BUILD_NOTHING = 'civ2-enhanced:new-cities-build-nothing';
/**
 * A city that finishes a unit asks its player what to build next (civ-clone/web-renderer#1828). The original keeps a
 *  person's city building the same unit, whatever it is (`city_process_production_unit`). Takes the place of
 *  civ2-unit's rule for that while it is on. On to start with, as Civilization's is (Dom, 2026-12-09).
 */
exports.UNITS_DONT_REPEAT = 'civ2-enhanced:units-dont-repeat';
/**
 * In talks, the favours menu offers war only on a civilization you're in contact with (civ-clone/web-renderer#1085).
 *  Takes the place of `civ2-diplomacy`'s rule, which, as the original, offers war on every other civilization, met or
 *  not. On to start with.
 */
exports.WAR_MENU_MET = 'civ2-enhanced:war-menu-met';
/**
 * A computer player settling up against a person's city keeps 4 tiles off, as its cities otherwise keep about that
 *  apart. Takes the place of `simple-ai-client`'s rule, which, as the original (`ai.cpp` 3500), has one that knows fewer
 *  advances than the person settle as near as 2, above Chieftain. On to start with, as Civilization's is.
 */
exports.CROWDING_KEEPS_CITY_SPACING = 'civ2-enhanced:crowding-keeps-city-spacing';
/**
 * A city of size 1 that finishing Settlers or Engineers would remove waits until it is size 2 to complete them. The
 *  player's only city isn't held, as the original has it keep its citizen. A rule added to Civilization II's, so nothing
 *  to supersede. On to start with, as Civilization's is.
 */
exports.SETTLERS_WAIT_FOR_SIZE_TWO = 'civ2-enhanced:settlers-wait-for-size-two';
/**
 * A city stops building what an advance has made obsolete, what a Wonder now stands in for, or what needs an improvement
 *  the city has lost, and its player chooses again, keeping the shields. Rules added to Civilization II's, so nothing to
 *  supersede. On to start with, as Civilization's is.
 */
exports.OBSOLETE_BUILDS = 'civ2-enhanced:obsolete-builds';
/**
 * A captured city stops building what it was, and its new owner chooses. Takes the place of `civ2-city`'s rule, which
 *  keeps the item. On to start with, as Civilization's is.
 */
exports.CAPTURED_CITY_BUILD = 'civ2-enhanced:captured-city-build';
/**
 * Only a coastal city builds the Colossus, the Lighthouse, Magellan's Expedition or Darwin's Voyage. The original asks a
 *  Wonder's city for nothing (`civ_can_build_wonder`), so the rules are added and supersede nothing. On to start with, as
 *  Civilization's is.
 */
exports.COASTAL_WONDERS = 'civ2-enhanced:coastal-wonders';
/**
 * A barbarian leader killed in any way by a civilization pays it his ransom. Takes the place of `civ2-barbarians`' rule,
 *  which, as the original, pays only when the leader is the unit that defends and loses. On to start with, as
 *  Civilization's is.
 */
exports.BARBARIAN_LEADER_RANSOM = 'civ2-enhanced:barbarian-leader-ransom';
/**
 * A unit next to another player's empty city meets the city's owner, so the two may talk before it is taken. A rule added
 *  to `civ2-diplomacy`'s meetings, so nothing to supersede. On to start with, as Civilization's is.
 */
exports.TALKS_BEFORE_AN_EMPTY_CITY = 'civ2-enhanced:talks-before-an-empty-city';
// These six are civ1-enhanced's too, where Civilization II has the same gap between a person and the computer players.
/**
 * Computer players pay their city improvements' upkeep, where the original charges only a person. A rule added to
 * civ2-city-improvement's, so nothing to supersede. Off to start with (Dom, 2026-12-29), so that they have the gold to
 * be a challenge.
 */
exports.COMPUTER_PLAYERS_PAY_UPKEEP = 'civ2-enhanced:computer-players-pay-upkeep';
/**
 * Computer players' cities pollute, and their pollution counts in full toward global warming, where the original has
 * only a person's pollute, and halves what lies around a computer player's city. A rule added to
 * civ2-city-improvement's, so nothing to supersede. On to start with.
 */
exports.POLLUTION_IN_EVERY_CITY = 'civ2-enhanced:pollution-in-every-city';
/**
 * An empire that loses its capital to someone weaker splits, a person's too, where the original splits only a computer
 * player's, and against another computer player goes by the weakest person's rank, not the captor's. Takes the place of
 * three of civ2-player's rules while it is on, and never lets the rebels take the last city. On to start with.
 */
exports.CIVIL_WAR_BY_CAPTOR = 'civ2-enhanced:civil-war-by-captor';
/**
 * An uprising may gather near any civilization's city, not only a person's. Apart from `BARBARIAN_UPRISINGS`, which
 * changes where one gathers and how large it is: either may be on without the other. On to start with.
 */
exports.UPRISINGS_IN_EVERY_CITY = 'civ2-enhanced:uprisings-in-every-city';
/**
 * A random theft takes any advance it could, each as likely, where the original walks its table from a random row and
 * takes the first, so one after a run the thief knows is likelier. In a space race, the spaceship's advances still
 * come first. On to start with.
 */
exports.EVEN_ADVANCE_STEALING = 'civ2-enhanced:even-advance-stealing';
/**
 * Any unit makes first contact with the owners of the units and cities beside it, an empty city's too, ships and
 * aircraft among them, where in the original a city alone makes none, and computer players' units meet only on land. On
 * to start with.
 */
exports.CONTACT_BY_ANY_UNIT = 'civ2-enhanced:contact-by-any-unit';
//# sourceMappingURL=RuleSets.js.map