"use strict";
// The ids of this package's rules that another package is expected to name: a host that switches or describes them.
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONTACT_BY_ANY_UNIT_RULE = exports.EVEN_THEFT_RULE = exports.ANY_CITY_MAY_RISE_RULE = exports.CIVIL_WAR_OUTRANKS_CAPTOR_RULE = exports.CIVIL_WAR_LEAVES_A_CITY_RULE = exports.EVERYONE_POLLUTES_RULE = exports.EVERYONE_PAYS_UPKEEP_RULE = exports.TALKS_BEFORE_AN_EMPTY_CITY_RULE = exports.RANSOM_RULE = exports.COASTAL_WONDER_RULES = exports.CLEAR_CAPTURED_BUILD_RULE = exports.KEEP_REFUSED_BUILD_SHIELDS_RULE = exports.DROP_BUILDS_NEEDING_UNSUPPORTED_RULE = exports.DROP_BUILDS_NEEDING_SABOTAGED_RULE = exports.DROP_BUILDS_NEEDING_SOLD_RULE = exports.DROP_EXCLUDED_BUILDS_CAPTURED_RULE = exports.DROP_EXCLUDED_BUILDS_COMPLETE_RULE = exports.DROP_OBSOLETE_BUILDS_RULE = exports.SETTLERS_WAIT_RULE = exports.DEFENDER_PROMOTION_SHARE_RULE = exports.WAR_MENU_MET_RULE = exports.NO_REPEAT_RULE = exports.NO_FIRST_BUILD_RULE = exports.COMPUTER_LAUNCH_WAIT_RULE = exports.POLLUTION_SCORE_RULE = exports.BARBARIAN_CITY_BUILD_RULE = exports.UPRISING_RULE = exports.RATE_MULTIPLIER_BY_AGE_RULE = exports.AGE_REACHED_RULE = exports.REACH_AGE_RULE = exports.AGES_SETTLED_RULE = exports.AGES_JOINED_RULE = exports.AGE_BY_EPOCH_RULE = exports.TIERED_COST_RULE = exports.TREATY_BREAKING_RULE = exports.BORDER_INTRUDERS_RULE = exports.ATTITUDE_DRIFT_RULE = void 0;
/** A computer player's attitude drifts each turn from 0. */
exports.ATTITUDE_DRIFT_RULE = 'civ2-enhanced:player/turn-start/attitude-drift';
/** A computer player counts every square its borders are intruded on. */
exports.BORDER_INTRUDERS_RULE = 'civ2-enhanced:player/turn-start/border-intruders';
/** A computer player breaks a treaty openly, on both sides. */
exports.TREATY_BREAKING_RULE = 'civ2-enhanced:player/turn-start/treaty-breaking';
/** An advance costs its tier's weight times Civilization II's ratio, whatever its player knows. */
exports.TIERED_COST_RULE = 'civ2-enhanced:research/cost/by-tier';
/** A civilization's age is that of the latest epoch it knows an advance of (civ-clone/web-renderer#1076). */
exports.AGE_BY_EPOCH_RULE = 'civ2-enhanced:research/age/by-epoch';
/** A civilization added tells of no age for what it is given, until the next turn starts. */
exports.AGES_JOINED_RULE = 'civ2-enhanced:player/added/hold-ages';
/** As a turn starts, the civilizations added before it tell of their ages. */
exports.AGES_SETTLED_RULE = 'civ2-enhanced:turn/start/settle-ages';
/** An advance gained that starts a new age for its player reaches it. */
exports.REACH_AGE_RULE = 'civ2-enhanced:research/complete/reach-age';
/** A player reaching an age is told to the engine's listeners (`player:age-reached`). */
exports.AGE_REACHED_RULE = 'civ2-enhanced:player/age-reached/emit';
/** The research cost is multiplied by the player's age's (civ-clone/web-renderer#1077). */
exports.RATE_MULTIPLIER_BY_AGE_RULE = 'civ2-enhanced:research/rate-multiplier/by-age';
/** A land uprising sited and sized by the city drawn for it, and announced when it finds no square. */
exports.UPRISING_RULE = 'civ2-enhanced:turn/start/land-uprising';
/** A barbarian city starts with the main unit of the barbarians' uprising table. */
exports.BARBARIAN_CITY_BUILD_RULE = 'civ2-enhanced:city/build/barbarian';
/** A civilization's score loses 10 for each polluted square in its own cities' radii, each once. */
exports.POLLUTION_SCORE_RULE = 'civ2-enhanced:player/score/pollution';
/** A computer player's launch, waiting above King for another computer player's ship that would arrive first. */
exports.COMPUTER_LAUNCH_WAIT_RULE = 'civ2-enhanced:spaceship/computer/launch';
/** A new city starts on nothing. */
exports.NO_FIRST_BUILD_RULE = 'civ2-enhanced:city/created/no-first-build';
/** A finished unit isn't built again. */
exports.NO_REPEAT_RULE = 'civ2-enhanced:city/building-complete/no-repeat';
/** The favours menu offers war only on a civilization the person is in contact with (civ-clone/web-renderer#1085). */
exports.WAR_MENU_MET_RULE = 'civ2-enhanced:proposal/available/join-war';
/**
 * Civilization II's choice of defender counts the defence a candidate's promotions add in this battle (a Garrison in a
 *  city), not only what they always add: civ2-unit's `DefenderPromotionShare` seam. Not part of a rule set: while
 *  `Veteran` is the only promotion, as it is without an add-on, it answers as Civilization II does.
 */
exports.DEFENDER_PROMOTION_SHARE_RULE = 'civ2-enhanced:unit/defender-rank/promotion-share';
/** A city of size 1 that Settlers or Engineers would remove doesn't complete them. */
exports.SETTLERS_WAIT_RULE = 'civ2-enhanced:city/hold/settlers-until-size-two';
/** A discovery drops the builds it makes obsolete. */
exports.DROP_OBSOLETE_BUILDS_RULE = 'civ2-enhanced:research/complete/drop-obsolete-builds';
/** A Wonder or improvement completed drops the builds it stands in for. */
exports.DROP_EXCLUDED_BUILDS_COMPLETE_RULE = 'civ2-enhanced:city/building-complete/drop-excluded-builds';
/** A Wonder captured drops its captor's builds it stands in for. */
exports.DROP_EXCLUDED_BUILDS_CAPTURED_RULE = 'civ2-enhanced:city/captured/drop-excluded-builds';
/** An improvement sold drops the build that needs it. */
exports.DROP_BUILDS_NEEDING_SOLD_RULE = 'civ2-enhanced:city-improvement/sold/drop-builds-needing-it';
/** An improvement sabotaged drops the build that needs it. */
exports.DROP_BUILDS_NEEDING_SABOTAGED_RULE = 'civ2-enhanced:unit/city-sabotaged/drop-builds-needing-it';
/** An improvement lost for want of its upkeep drops the build that needs it. */
exports.DROP_BUILDS_NEEDING_UNSUPPORTED_RULE = 'civ2-enhanced:city/process-yield/drop-builds-needing-lost';
/** Changing from a build the city can no longer have costs no shields. */
exports.KEEP_REFUSED_BUILD_SHIELDS_RULE = 'civ2-enhanced:city/production-changed/keep-refused-build-shields';
/** A captured city's build is cleared. */
exports.CLEAR_CAPTURED_BUILD_RULE = 'civ2-enhanced:city/captured/clear-build';
/** Each Wonder of the sea is built only in a coastal city. */
exports.COASTAL_WONDER_RULES = {
    Colossus: 'civ2-enhanced:city/build/coastal/Colossus',
    Lighthouse: 'civ2-enhanced:city/build/coastal/Lighthouse',
    MagellansExpedition: 'civ2-enhanced:city/build/coastal/MagellansExpedition',
    DarwinsVoyage: 'civ2-enhanced:city/build/coastal/DarwinsVoyage',
};
/** A barbarian leader killed by a civilization pays it his ransom, whoever defended. */
exports.RANSOM_RULE = 'civ2-enhanced:unit/destroyed/ransom';
/** A unit beside another player's empty city meets its owner. */
exports.TALKS_BEFORE_AN_EMPTY_CITY_RULE = 'civ2-enhanced:unit/meets/owner-of-empty-city';
/** Everyone pays their city improvements' upkeep. */
exports.EVERYONE_PAYS_UPKEEP_RULE = 'civ2-enhanced:player/pays-upkeep/everyone';
/** Everyone's cities pollute. */
exports.EVERYONE_POLLUTES_RULE = 'civ2-enhanced:player/pollutes/everyone';
/** The rebels never take their empire's last city: if all would go, the one nearest the capital stays. */
exports.CIVIL_WAR_LEAVES_A_CITY_RULE = 'civ2-enhanced:civil-war/rebel-cities/leaving-one';
/** An empire splits when it outranks whoever took its capital. */
exports.CIVIL_WAR_OUTRANKS_CAPTOR_RULE = 'civ2-enhanced:city/captured/civil-war/outranks-captor';
/** An uprising may gather near anyone's city. */
exports.ANY_CITY_MAY_RISE_RULE = 'civ2-enhanced:city/may-rise/anyone';
/** A random theft takes any advance it could, each as likely. */
exports.EVEN_THEFT_RULE = 'civ2-enhanced:unit/theft-at-random/even';
/** Any unit makes contact with the owners of the units and cities beside it. */
exports.CONTACT_BY_ANY_UNIT_RULE = 'civ2-enhanced:unit/makes-contact/any';
//# sourceMappingURL=RuleIds.js.map