"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const treatyLevel_1 = require("@civ-clone/base-diplomacy/lib/treatyLevel");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Meets_1 = require("@civ-clone/library-diplomacy/Rules/Unit/Meets");
const RuleIds_1 = require("../../RuleIds");
const isBarbarian_1 = require("@civ-clone/base-civilization-barbarian/isBarbarian");
const isHuman_1 = require("@civ-clone/civ2-difficulty/isHuman");
/**
 * Any unit beside another player's city with no units in it, a ship or an aircraft too, meets the city's owner, so the
 *  two may talk before the city can be taken. Only when a person plays one of the two, and not while a ceasefire, peace
 *  or an alliance holds: nothing is taken from a treaty partner without the treaty being broken first. Never the
 *  barbarians, who talk to no one. How often the two may talk is still `civ2-diplomacy`'s to say.
 *
 * The original has a land unit beside an empty city meet its owner too, but only if the two have never been in contact
 *  (`unit_reveal_surroundings_adjacent`); after that only units meet, so an empty city falls without a word.
 *  `civ2-diplomacy` has only units meet, even the first time.
 */
const getRules = (game) => {
    const mayMeet = (player, owner) => owner !== player &&
        !(0, isBarbarian_1.default)(owner) &&
        !(0, isBarbarian_1.default)(player) &&
        ((0, isHuman_1.default)(owner, game.clients) || (0, isHuman_1.default)(player, game.clients)) &&
        !(0, treatyLevel_1.hasTreatyLevel)({ interactionRegistry: game.interactions }, owner, player, treatyLevel_1.TreatyLevel.Ceasefire);
    return [
        new Meets_1.default(RuleIds_1.TALKS_BEFORE_AN_EMPTY_CITY_RULE, new Effect_1.default((unit) => unit
            .tile()
            .getNeighbours()
            .flatMap((tile) => {
            const city = game.cities.getByTile(tile);
            return city !== null && game.units.getByTile(tile).length === 0
                ? [city.player()]
                : [];
        })
            .filter((owner) => mayMeet(unit.player(), owner)))),
    ];
};
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=meets.js.map