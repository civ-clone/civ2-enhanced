"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const civilWar_1 = require("@civ-clone/civ2-player/lib/civilWar");
const RuleIds_1 = require("../../RuleIds");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const RebelCities_1 = require("@civ-clone/base-civil-war/Rules/RebelCities");
/**
 * The rebels take the cities civ2-player's rule gives them, in whose place this runs, but never the loser's last: with
 * them all chosen, the one nearest the capital, the earliest of two as near, stays, as Civilization's civil war has it.
 * The original lets them all go, as when the capital outgrew the rest or stood alone on its island, which would leave a
 * person out of the game.
 */
const getRules = (game) => [
    new RebelCities_1.default(RuleIds_1.CIVIL_WAR_LEAVES_A_CITY_RULE, new Effect_1.default((loser, lost) => {
        const rebels = (0, civilWar_1.rebelCitiesOf)(game, loser, lost), cities = game.cities
            .getByPlayer(loser)
            .filter((city) => city !== lost && !city.destroyed());
        if (rebels.length < cities.length) {
            return rebels;
        }
        const distance = (city) => (0, civilWar_1.distanceBetween)(lost.tile(), city.tile()), nearest = Math.min(...cities.map(distance)), kept = cities.find((city) => distance(city) === nearest);
        return rebels.filter((city) => city !== kept);
    })),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=leavesACity.js.map