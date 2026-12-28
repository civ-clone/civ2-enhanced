"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dropBuildLackingImprovement = exports.dropRefusedBuilds = exports.idsNaming = exports.isRefused = void 0;
const Build_1 = require("@civ-clone/core-city-build/Rules/Build");
const CityImprovement_1 = require("@civ-clone/core-city-improvement/CityImprovement");
const Wonder_1 = require("@civ-clone/core-wonder/Wonder");
const buildRulesFor_1 = require("@civ-clone/core-city-build/lib/buildRulesFor");
/** What `city` is building, or `null`: also for a city that has no build at all. */
const buildingIn = (game, city) => {
    try {
        const cityBuild = game.cityBuilds.getByCity(city), building = cityBuild.building();
        return building === null ? null : { cityBuild, Item: building.item() };
    }
    catch (e) {
        return null;
    }
};
/** Whether a rule whose id `isReason` accepts refuses `Item` to `city` now. */
const refusedFor = (game, city, Item, isReason) => (0, buildRulesFor_1.default)(game.rules.get(Build_1.default), Item).some((rule) => {
    const id = rule.id();
    return (id !== null &&
        isReason(id) &&
        rule.validate(city, Item) &&
        !rule.process(city, Item).validate());
});
/**
 * Whether `city` can't be given `Item` any more, other than because it's built already: its player lost it, and didn't
 *  choose to change from it.
 */
const isRefused = (game, city, Item) => ![...game.cityImprovements.getByCity(city), ...game.wonders.entries()].some((built) => built instanceof Item) && refusedFor(game, city, Item, () => true);
exports.isRefused = isRefused;
/** The ids of the entries of `relation` that name something `thing` is an instance of. */
const idsNaming = (game, relation, thing) => game.requirements
    .filter((entry) => entry.relation === relation &&
    entry.targets.some((target) => typeof target === 'function' && thing instanceof target))
    .map((entry) => entry.id);
exports.idsNaming = idsNaming;
/**
 * Drops what each of `cities` is building where a rule whose id `isReason` accepts refuses it, through
 *  `CityBuild#cancel('unavailable')`: the shields are kept, whatever is chosen next (`Rules/City/productionChanged`), the city's player is told why, and a city on Auto goes on to
 *  its queue and chooses again.
 */
const dropRefusedBuilds = (game, cities, isReason) => cities.forEach((city) => {
    if (city.destroyed()) {
        return;
    }
    const building = buildingIn(game, city);
    if (building !== null && refusedFor(game, city, building.Item, isReason)) {
        building.cityBuild.cancel('unavailable');
    }
});
exports.dropRefusedBuilds = dropRefusedBuilds;
/** Whether `target` is a class of improvement a standing city can lose: a Wonder isn't sold, sabotaged or left unpaid. */
const isLosable = (target) => typeof target === 'function' &&
    Object.prototype.isPrototypeOf.call(CityImprovement_1.default, target) &&
    target !== Wonder_1.default &&
    !Object.prototype.isPrototypeOf.call(Wonder_1.default, target);
/**
 * Drops what `city` is building where it needs an improvement the city hasn't got (a `requires` entry naming one). The
 *  item could only be chosen while the city had it, so it has been lost since, or the city was captured building it.
 */
const dropBuildLackingImprovement = (game, city) => {
    const building = buildingIn(game, city);
    if (building === null) {
        return;
    }
    const ids = game.requirements
        .for(building.Item, 'requires')
        .filter((entry) => entry.targets.some(isLosable))
        .map((entry) => entry.id);
    if (ids.length > 0) {
        (0, exports.dropRefusedBuilds)(game, [city], (id) => ids.includes(id));
    }
};
exports.dropBuildLackingImprovement = dropBuildLackingImprovement;
exports.default = exports.dropRefusedBuilds;
//# sourceMappingURL=refusedBuilds.js.map