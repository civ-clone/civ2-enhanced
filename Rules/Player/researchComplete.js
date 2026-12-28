"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const refusedBuilds_1 = require("../../lib/refusedBuilds");
const Complete_1 = require("@civ-clone/core-science/Rules/Complete");
const RuleIds_1 = require("../../RuleIds");
const Effect_1 = require("@civ-clone/core-rule/Effect");
/**
 * The start of the ids of civ2-unit's rules that refuse a unit an advance has outclassed, written by hand there and so
 *  named by no `obsoletedBy` entry: a weak defender once Gunpowder is known, a weak mounted attacker once Chivalry is,
 *  and, for a computer player, any unit a better one of its role replaces. They are asked at every discovery, as only
 *  a discovery makes them refuse what a city could build before.
 */
const outclassed = /^civ2-unit:city\/build\/(outclassed-defender|outclassed-mounted|computer-outclassed)\//;
/**
 * A discovery can make what a city is building obsolete, as Feudalism does Warriors: the city stops and its player
 *  chooses again. `civ2-unit` goes on building it. The original does too, but completes it as the unit that replaced it,
 *  where one of the same role comes with that advance (`city_process_production_unit`), which `civ2-unit` doesn't do.
 *
 * Only the discoverer's cities: another player's discovery makes nothing obsolete in Civilization II but a Wonder, whose
 *  building it never stops.
 */
const getRules = (game) => [
    new Complete_1.default(RuleIds_1.DROP_OBSOLETE_BUILDS_RULE, new Effect_1.default((playerResearch, advance) => {
        const ids = (0, refusedBuilds_1.idsNaming)(game, 'obsoletedBy', advance);
        (0, refusedBuilds_1.dropRefusedBuilds)(game, game.cities.getByPlayer(playerResearch.player()), (id) => ids.includes(id) || outclassed.test(id));
    })),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=researchComplete.js.map