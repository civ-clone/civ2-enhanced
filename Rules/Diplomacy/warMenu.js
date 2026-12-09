"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const Criterion_1 = require("@civ-clone/core-rule/Criterion");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const JoinWar_1 = require("@civ-clone/library-diplomacy/Proposals/JoinWar");
const ProposalAvailable_1 = require("@civ-clone/base-diplomacy/Rules/ProposalAvailable");
const RuleIds_1 = require("../../RuleIds");
const registerRules_1 = require("@civ-clone/civ2-diplomacy/registerRules");
const standing_1 = require("@civ-clone/civ2-diplomacy/lib/standing");
const talks_1 = require("@civ-clone/civ2-diplomacy/lib/talks");
/**
 * The person's favours menu offers war only on a civilization the person is in contact with
 *  (civ-clone/web-renderer#1085). Takes the place of `civ2-diplomacy`'s rule, which, as the original, offers war on
 *  every other civilization, met or not.
 */
const getRules = (game) => {
    const dependencies = (0, registerRules_1.dependenciesOf)(game);
    return [
        new ProposalAvailable_1.default(RuleIds_1.WAR_MENU_MET_RULE, new Criterion_1.default((proposal) => {
            var _a;
            return proposal instanceof JoinWar_1.default &&
                ((_a = (0, talks_1.sidesOf)(dependencies, proposal.negotiation())) === null || _a === void 0 ? void 0 : _a.person) ===
                    proposal.by();
        }), new Effect_1.default((proposal) => (0, standing_1.inContact)(dependencies, proposal.by(), proposal.against()))),
    ];
};
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=warMenu.js.map