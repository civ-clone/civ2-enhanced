"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setUp = exports.loadGame = exports.Computer = exports.Person = void 0;
const Game_1 = require("@civ-clone/core-game/Game");
const Terrains_1 = require("@civ-clone/civ2-world/Terrains");
const Improvements = require("@civ-clone/civ2-city-improvement/CityImprovements");
const Units = require("@civ-clone/civ2-unit/Units");
const Wonders = require("@civ-clone/civ2-wonder/Wonders");
const AIClient_1 = require("@civ-clone/core-ai-client/AIClient");
const AdvanceRegistry_1 = require("@civ-clone/core-science/AdvanceRegistry");
const City_1 = require("@civ-clone/core-city/City");
const Civilization_1 = require("@civ-clone/core-civilization/Civilization");
const Client_1 = require("@civ-clone/core-client/Client");
const FillGenerator_1 = require("@civ-clone/simple-world-generator/tests/lib/FillGenerator");
const Gold_1 = require("@civ-clone/base-city-yield-gold/Gold");
const Player_1 = require("@civ-clone/core-player/Player");
const PlayerGovernment_1 = require("@civ-clone/core-government/PlayerGovernment");
const PlayerResearch_1 = require("@civ-clone/core-science/PlayerResearch");
const PlayerTreasury_1 = require("@civ-clone/core-treasury/PlayerTreasury");
const PlayerWorld_1 = require("@civ-clone/core-player-world/PlayerWorld");
const World_1 = require("@civ-clone/core-world/World");
const registerRules_1 = require("@civ-clone/simple-ai-client/registerRules");
const registerRules_2 = require("@civ-clone/civ2-barbarians/registerRules");
const registerRules_3 = require("@civ-clone/civ2-city/registerRules");
const registerRules_4 = require("@civ-clone/civ2-city-improvement/registerRules");
const registerRules_5 = require("@civ-clone/civ2-diplomacy/registerRules");
const registerRules_6 = require("../../registerRules");
const registerRules_7 = require("@civ-clone/civ2-unit/registerRules");
const registerRules_8 = require("@civ-clone/civ2-wonder/registerRules");
const registerRules_9 = require("@civ-clone/civ2-world/registerRules");
const size = 16;
/** Grassland, with Ocean from column 12 east, on a map that wraps, so columns 0 and 11 are on the coast. */
class CoastGenerator extends FillGenerator_1.default {
    constructor() {
        super(size, size, Terrains_1.Grassland);
    }
    generate() {
        return Promise.resolve(new Array(size * size)
            .fill(0)
            .map((value, index) => new (this.indexToCoords(index)[0] >= 12 ? Terrains_1.Ocean : Terrains_1.Grassland)()));
    }
}
class Person extends Client_1.default {
}
exports.Person = Person;
class Computer extends AIClient_1.default {
    async takeTurn() { }
}
exports.Computer = Computer;
/** A game with the packages these sets change, and this one, registered in the plugin loader's order: by name. */
const loadGame = (slots = {}) => {
    const game = new Game_1.Game(slots);
    [
        registerRules_2.default,
        registerRules_3.default,
        registerRules_4.default,
        registerRules_5.default,
        registerRules_6.default,
        registerRules_7.default,
        registerRules_8.default,
        registerRules_9.default,
        registerRules_1.default,
    ].forEach((register) => register(game));
    game.availableCityBuildItems.register(...[
        ...Object.values(Units),
        ...Object.values(Improvements),
        ...Object.values(Wonders),
    ].filter((Item) => typeof Item === 'function'));
    return game;
};
exports.loadGame = loadGame;
/** `loadGame`'s game with `set` (every set as it starts, unless given) on or off, on a world, with ways to people it. */
const setUp = async (set, on = true) => {
    const game = (0, exports.loadGame)(), world = new World_1.default(new CoastGenerator(), game.rules, game.landMasses);
    if (set !== undefined) {
        game.ruleSets.set(set, on);
    }
    await world.build();
    return {
        game,
        world,
        player: (person = true) => {
            const player = new Player_1.default(game.rules);
            // civ2-city's trade goods ask whose a founded city is.
            player.setCivilization(new Civilization_1.default());
            game.players.register(player);
            game.playerWorlds.register(new PlayerWorld_1.default(player, world));
            game.playerGovernments.register(new PlayerGovernment_1.default(player, undefined, game.rules));
            game.playerResearch.register(new PlayerResearch_1.default(player, new AdvanceRegistry_1.default(), game.rules));
            game.playerTreasuries.register(new PlayerTreasury_1.default(player, Gold_1.default, game.cityBuilds, game.rules));
            game.clients.register(person ? new Person(player) : new Computer(player));
            return player;
        },
        city: (owner, [x, y], citizens = 3) => {
            const city = new City_1.default(owner, world.get(x, y), `${x}, ${y}`, game.rules);
            // civ2-city's own rules make a founded city's build and growth.
            while (game.cityGrowth.getByCity(city).size() < citizens) {
                game.cityGrowth.getByCity(city).grow();
            }
            return city;
        },
        unit: (UnitType, owner, [x, y]) => new UnitType(null, owner, world.get(x, y), game.rules, game.transports),
        improve: (city, ...Improvements) => Improvements.map((Improvement) => new Improvement(city, game.rules)),
        build: (city) => game.cityBuilds.getByCity(city),
        building: (city) => { var _a, _b; return (_b = (_a = game.cityBuilds.getByCity(city).building()) === null || _a === void 0 ? void 0 : _a.item()) !== null && _b !== void 0 ? _b : null; },
        start: (city, Item) => game.cityBuilds.getByCity(city).build(Item),
    };
};
exports.setUp = setUp;
//# sourceMappingURL=game.js.map