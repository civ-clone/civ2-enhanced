"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.coastalWonders = void 0;
const Wonders_1 = require("@civ-clone/civ2-wonder/Wonders");
const RuleIds_1 = require("../RuleIds");
/**
 * The Wonders of the sea, which a city builds only on the coast while `COASTAL_WONDERS` is on, with their rules' ids:
 *  the same four as civ1-enhanced's.
 */
exports.coastalWonders = [
    [Wonders_1.Colossus, RuleIds_1.COASTAL_WONDER_RULES.Colossus],
    [Wonders_1.Lighthouse, RuleIds_1.COASTAL_WONDER_RULES.Lighthouse],
    [Wonders_1.MagellansExpedition, RuleIds_1.COASTAL_WONDER_RULES.MagellansExpedition],
    [Wonders_1.DarwinsVoyage, RuleIds_1.COASTAL_WONDER_RULES.DarwinsVoyage],
];
exports.default = exports.coastalWonders;
//# sourceMappingURL=coastalWonders.js.map