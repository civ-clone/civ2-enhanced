"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const refusedBuilds_1 = require("../../lib/refusedBuilds");
const BulidingComplete_1 = require("@civ-clone/core-city-build/Rules/BulidingComplete");
const Captured_1 = require("@civ-clone/core-city/Rules/Captured");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Low_1 = require("@civ-clone/core-rule/Priorities/Low");
const build_1 = require("@civ-clone/civ2-city-improvement/Rules/City/build");
/**
 * The ids of the rules `gained` may now make refuse a build: the `excludedBy` entries that name it, and
 *  `civ2-city-improvement`'s rules for the improvements a Wonder stands in for, which are written by hand.
 */
const excluding = (game, gained) => [
    ...(0, refusedBuilds_1.idsNaming)(game, 'excludedBy', gained),
    ...build_1.wonderExclusions
        .filter(([, WonderType]) => gained instanceof WonderType)
        .map(([Improvement]) => `civ2-city-improvement:city/build/excluded-by-wonder/${Improvement.name}`),
];
/**
 * A build that something its player has just gained stands in for is dropped, and its player chooses again: a Granary
 *  under way when its player completes the Pyramids, or takes the city that holds them. The original asks only when an
 *  item is chosen (`city_can_build_improvement`), and completes it for nothing.
 *
 * At `Low`, after the rules that put what was gained in its registry, whatever order the packages load in. The captured
 *  city's own build is left to `CAPTURED_CITY_BUILD`.
 */
const getRules = (game) => [
    new BulidingComplete_1.default(RuleIds_1.DROP_EXCLUDED_BUILDS_COMPLETE_RULE, new Low_1.default(), new Effect_1.default((cityBuild, built) => {
        const ids = excluding(game, built);
        if (ids.length === 0) {
            return;
        }
        const city = cityBuild.city();
        // A city that starved to nothing before its build completed has gained its player nothing.
        if (city.destroyed()) {
            return;
        }
        (0, refusedBuilds_1.dropRefusedBuilds)(game, game.cities.getByPlayer(city.player()), (id) => ids.includes(id));
    })),
    new Captured_1.default(RuleIds_1.DROP_EXCLUDED_BUILDS_CAPTURED_RULE, new Low_1.default(), new Effect_1.default((capturedCity, capturingPlayer) => {
        const ids = [
            ...game.cityImprovements.getByCity(capturedCity),
            ...game.wonders.getByCity(capturedCity),
        ].flatMap((improvement) => excluding(game, improvement));
        if (ids.length > 0) {
            (0, refusedBuilds_1.dropRefusedBuilds)(game, game.cities
                .getByPlayer(capturingPlayer)
                .filter((city) => city !== capturedCity), (id) => ids.includes(id));
        }
    })),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=excludedBuilds.js.map