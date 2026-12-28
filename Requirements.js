"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.describedRequirements = exports.coastalCity = void 0;
const Requirement_1 = require("@civ-clone/core-requirement/Requirement");
const coastalWonders_1 = require("./lib/coastalWonders");
// What this package's rules need, as entries in the game's `requirements`, for the Civilopedia and for saying why a city
//  can't build something. An entry shares its rule's id, so it is in force exactly while that rule is switched on.
/** A city with water on its tile or next to it, which `Rules/City/build`'s own rules decide. */
exports.coastalCity = new Requirement_1.Condition('civ2-enhanced:coastal-city');
/** The entries that only describe: no rule is made from them. */
exports.describedRequirements = coastalWonders_1.coastalWonders.map(([Wonder, id]) => new Requirement_1.Requirement({
    id,
    subject: Wonder,
    relation: 'requires',
    targets: [exports.coastalCity],
    range: 'city',
}));
exports.default = exports.describedRequirements;
//# sourceMappingURL=Requirements.js.map