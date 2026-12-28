"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const activity_1 = require("@civ-clone/civ2-barbarians/lib/activity");
const ransom_1 = require("@civ-clone/base-barbarians/lib/ransom");
const Criterion_1 = require("@civ-clone/core-rule/Criterion");
const Destroyed_1 = require("@civ-clone/core-unit/Rules/Destroyed");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const RuleIds_1 = require("../../RuleIds");
const isBarbarian_1 = require("@civ-clone/base-civilization-barbarian/isBarbarian");
const units_1 = require("@civ-clone/civ2-barbarians/lib/units");
const ransom_2 = require("@civ-clone/civ2-barbarians/lib/ransom");
/**
 * A barbarian leader killed by a civilization pays it his ransom however he dies, so one killed in a stack that another
 *  unit defended pays too. The original pays only for a leader who defends and loses (`unit_combat.cpp` 1080:
 *  `civ2-barbarians:unit/defeated/ransom`, which this takes the place of while `BARBARIAN_LEADER_RANSOM` is on), and as
 *  much: 50 gold for each level of barbarian activity. On `Destroyed` rather than `Defeated`, as the units dying with a
 *  defender are only destroyed. Disbanding passes no player, so a leader who gives up pays nothing.
 */
const getRules = (game) => [
    new Destroyed_1.default(RuleIds_1.RANSOM_RULE, new Criterion_1.default((unit) => (0, isBarbarian_1.default)(unit.player()) && (0, units_1.isLeader)(unit)), new Criterion_1.default((unit, player) => player !== null && !(0, isBarbarian_1.default)(player)), 
    // A returning civilization's place is cleared of barbarians in its name (`civ2-game-end`), before it has a city or
    //  anything to fight with.
    new Criterion_1.default((unit, player) => game.cities.getByPlayer(player).length > 0 ||
        game.units
            .getByPlayer(player)
            .some((own) => own.attack().value() > 0)), 
    // Once: a leader aboard a ship goes down with it, and then comes up again in the defeated stack.
    new Criterion_1.default((unit) => !unit.destroyed()), new Effect_1.default((unit, player) => (0, ransom_1.default)(game, player, unit, (0, ransom_2.default)((0, activity_1.activityLevel)(game))))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=destroyed.js.map