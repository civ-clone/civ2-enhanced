"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const MakesContact_1 = require("@civ-clone/library-diplomacy/Rules/Unit/MakesContact");
/**
 * Any unit, a ship or an aircraft too, wherever it is, makes first contact with the owners of the units beside it and of
 * any city beside it, an empty one included. civ2-diplomacy asks this besides its own meetings, says when, and leaves
 * the barbarians out; two computer players still decide how they get on as they do when they meet on land.
 */
const getRules = (game) => [
    new MakesContact_1.default(RuleIds_1.CONTACT_BY_ANY_UNIT_RULE, new Effect_1.default((unit) => unit
        .tile()
        .getNeighbours()
        .flatMap((tile) => {
        const city = game.cities.getByTile(tile);
        return [
            ...game.units.getByTile(tile).map((other) => other.player()),
            ...(city === null ? [] : [city.player()]),
        ];
    })
        .filter((player) => player !== unit.player()))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=makesContact.js.map