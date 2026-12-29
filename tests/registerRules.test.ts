import {
  AGES,
  ATTITUDE_DRIFT,
  BARBARIAN_CITIES,
  BARBARIAN_LEADER_RANSOM,
  BARBARIAN_UPRISINGS,
  BORDER_INTRUDERS,
  CAPTURED_CITY_BUILD,
  CIVIL_WAR_BY_CAPTOR,
  COASTAL_WONDERS,
  COMPUTER_LAUNCH_WAIT,
  COMPUTER_PLAYERS_PAY_UPKEEP,
  CONTACT_BY_ANY_UNIT,
  CROWDING_KEEPS_CITY_SPACING,
  ENHANCED,
  EVEN_ADVANCE_STEALING,
  FIXED_RESEARCH_COSTS,
  NEW_CITIES_BUILD_NOTHING,
  OBSOLETE_BUILDS,
  POLLUTION_IN_EVERY_CITY,
  POLLUTION_SCORE,
  RESEARCH_COST_BY_AGE,
  SETTLERS_WAIT_FOR_SIZE_TWO,
  TALKS_BEFORE_AN_EMPTY_CITY,
  TREATY_BREAKING,
  UNITS_DONT_REPEAT,
  UPRISINGS_IN_EVERY_CITY,
  WAR_MENU_MET,
} from '../RuleSets';
import {
  ATTITUDE_DRIFT_RULE,
  BORDER_INTRUDERS_RULE,
  EVERYONE_PAYS_UPKEEP_RULE,
  NO_FIRST_BUILD_RULE,
  NO_REPEAT_RULE,
  TREATY_BREAKING_RULE,
  WAR_MENU_MET_RULE,
} from '../RuleIds';
import {
  FIRST_BUILD_DEFENDER_RULE as CIV2_FIRST_BUILD_DEFENDER,
  REPEAT_UNIT_RULE as CIV2_REPEAT_UNIT,
} from '@civ-clone/civ2-unit/RuleIds';
import {
  ATTITUDE_DRIFT_RULE as CIV2_ATTITUDE_DRIFT,
  BORDER_INTRUDERS_RULE as CIV2_BORDER_INTRUDERS,
  JOIN_WAR_AVAILABLE_RULE as CIV2_JOIN_WAR_AVAILABLE,
  TREATY_BREAKING_RULE as CIV2_TREATY_BREAKING,
} from '@civ-clone/civ2-diplomacy/RuleIds';
import { CROWDS_PERSON_RULE } from '@civ-clone/simple-ai-client/RuleIds';
import { KEEP_CAPTURED_BUILD_RULE } from '@civ-clone/civ2-city/RuleIds';
import { RANSOM_RULE as CIV2_RANSOM } from '@civ-clone/civ2-barbarians/RuleIds';
import { loadGame as loadEverything } from './lib/game';
import AIClient from '@civ-clone/core-ai-client/AIClient';
import Client from '@civ-clone/core-client/Client';
import { Game } from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import TurnStart from '@civ-clone/core-player/Rules/TurnStart';
import JoinWar from '@civ-clone/library-diplomacy/Proposals/JoinWar';
import Negotiation from '@civ-clone/core-diplomacy/Negotiation';
import ProposalAvailable from '@civ-clone/base-diplomacy/Rules/ProposalAvailable';
import { attitude } from '@civ-clone/civ2-diplomacy/lib/relations';
import { expect } from 'chai';
import makeContact from '@civ-clone/base-diplomacy-interaction-contact/makeContact';
import register from '../registerRules';
import { register as registerDiplomacy } from '@civ-clone/civ2-diplomacy/registerRules';
import { register as registerUnits } from '@civ-clone/civ2-unit/registerRules';

// The Civ2 rules this package's sets change, and the rules they change them with: all on to start with.
const replacements: [string, string, string][] = [
  [ATTITUDE_DRIFT, CIV2_ATTITUDE_DRIFT, ATTITUDE_DRIFT_RULE],
  [BORDER_INTRUDERS, CIV2_BORDER_INTRUDERS, BORDER_INTRUDERS_RULE],
  [TREATY_BREAKING, CIV2_TREATY_BREAKING, TREATY_BREAKING_RULE],
  [WAR_MENU_MET, CIV2_JOIN_WAR_AVAILABLE, WAR_MENU_MET_RULE],
];

const loadGame = (): Game => {
  const game = new Game();

  // The plugin loader's order: by name.
  registerDiplomacy(game);
  register(game);

  return game;
};

const enabled = (game: Game, id: string): boolean =>
  game.rules.getById(id)!.enabled();

describe('registerRules', (): void => {
  it('holds its sets under one parent: three superseding a civ2-diplomacy rule, the fixed research costs, the ages, the cost by age, the two barbarian fixes, the pollution score, the computer launch wait, the two build sets, the war menu and the thirteen civ1-enhanced has too', (): void => {
    const game = loadGame();

    expect(ENHANCED).equal('civ2-enhanced');
    expect(game.ruleSets.get(ENHANCED)!.memberIds()).eql([
      ATTITUDE_DRIFT,
      BORDER_INTRUDERS,
      TREATY_BREAKING,
      FIXED_RESEARCH_COSTS,
      AGES,
      RESEARCH_COST_BY_AGE,
      BARBARIAN_UPRISINGS,
      BARBARIAN_CITIES,
      POLLUTION_SCORE,
      COMPUTER_LAUNCH_WAIT,
      NEW_CITIES_BUILD_NOTHING,
      UNITS_DONT_REPEAT,
      WAR_MENU_MET,
      CROWDING_KEEPS_CITY_SPACING,
      SETTLERS_WAIT_FOR_SIZE_TWO,
      OBSOLETE_BUILDS,
      CAPTURED_CITY_BUILD,
      COASTAL_WONDERS,
      BARBARIAN_LEADER_RANSOM,
      TALKS_BEFORE_AN_EMPTY_CITY,
      COMPUTER_PLAYERS_PAY_UPKEEP,
      POLLUTION_IN_EVERY_CITY,
      CIVIL_WAR_BY_CAPTOR,
      UPRISINGS_IN_EVERY_CITY,
      EVEN_ADVANCE_STEALING,
      CONTACT_BY_ANY_UNIT,
    ]);
    expect(game.ruleSets.get(NEW_CITIES_BUILD_NOTHING)!.supersedes()).eql([
      CIV2_FIRST_BUILD_DEFENDER,
    ]);
    expect(game.ruleSets.get(NEW_CITIES_BUILD_NOTHING)!.memberIds()).eql([
      NO_FIRST_BUILD_RULE,
    ]);
    expect(game.ruleSets.get(UNITS_DONT_REPEAT)!.supersedes()).eql([
      CIV2_REPEAT_UNIT,
    ]);
    expect(game.ruleSets.get(UNITS_DONT_REPEAT)!.memberIds()).eql([
      NO_REPEAT_RULE,
    ]);
    replacements.forEach(([set, civ2Rule, rule]) => {
      expect(game.ruleSets.get(set)!.supersedes(), set).eql([civ2Rule]);
      expect(game.ruleSets.get(set)!.memberIds(), set).eql([rule]);
    });
  });

  it('starts with every fix on, the fixed research costs, the ages and the cost by age among them, and gives back the original rules when switched off', (): void => {
    const game = loadGame();

    expect(game.ruleSets.state(ENHANCED)).equal('mixed');
    expect(game.ruleSets.state(FIXED_RESEARCH_COSTS)).equal('on');
    expect(game.ruleSets.state(AGES)).equal('on');
    expect(game.ruleSets.state(RESEARCH_COST_BY_AGE)).equal('on');
    // A new city builds a defender to start with, and a city asks after each unit, as Civilization's do (#1828).
    expect(game.ruleSets.state(NEW_CITIES_BUILD_NOTHING)).equal('off');
    // Computer players pay no upkeep to start with, as the original's don't (civ-clone/web-renderer#1133).
    expect(game.ruleSets.state(COMPUTER_PLAYERS_PAY_UPKEEP)).equal('off');
    expect(enabled(game, EVERYONE_PAYS_UPKEEP_RULE)).false;
    expect(game.ruleSets.state(UNITS_DONT_REPEAT)).equal('on');
    expect(enabled(game, NO_FIRST_BUILD_RULE)).false;
    expect(enabled(game, NO_REPEAT_RULE)).true;
    replacements.forEach(([, civ2Rule, rule]) => {
      expect(enabled(game, civ2Rule), civ2Rule).false;
      expect(enabled(game, rule), rule).true;
    });
    expect(game.ruleSets.choices()).eql([]);

    game.ruleSets.set(ENHANCED, false);

    replacements.forEach(([, civ2Rule, rule]) => {
      expect(enabled(game, civ2Rule), civ2Rule).true;
      expect(enabled(game, rule), rule).false;
    });
  });

  it('starts with the seven sets civ1-enhanced has too on, each switched by itself or with the rest, and every rule they name registered', (): void => {
    const game = loadEverything();

    (
      [
        [CROWDING_KEEPS_CITY_SPACING, [CROWDS_PERSON_RULE]],
        [SETTLERS_WAIT_FOR_SIZE_TWO, []],
        [OBSOLETE_BUILDS, []],
        [CAPTURED_CITY_BUILD, [KEEP_CAPTURED_BUILD_RULE]],
        [COASTAL_WONDERS, []],
        [BARBARIAN_LEADER_RANSOM, [CIV2_RANSOM]],
        [TALKS_BEFORE_AN_EMPTY_CITY, []],
      ] as [string, string[]][]
    ).forEach(([id, superseded]) => {
      const set = game.ruleSets.get(id)!,
        check = (on: boolean): void => {
          set
            .memberIds()
            .forEach((rule) => expect(enabled(game, rule), rule).equal(on));
          superseded.forEach((rule) =>
            expect(enabled(game, rule), rule).equal(!on)
          );
        };

      expect(set.supersedes(), id).eql(superseded);
      expect(game.ruleSets.state(id), id).equal('on');
      check(true);

      game.ruleSets.set(id, false);
      check(false);

      game.ruleSets.set(id, true);
      game.ruleSets.set(ENHANCED, false);
      check(false);

      game.ruleSets.set(ENHANCED, true);
    });
  });

  it("switches civ2-unit's build rules, loaded after it as a game loads them: its first build on and its repeat off, to start with, and the other way round once the sets are", (): void => {
    const game = loadGame();

    registerUnits(game);

    const states = () => [
      enabled(game, CIV2_FIRST_BUILD_DEFENDER),
      enabled(game, NO_FIRST_BUILD_RULE),
      enabled(game, CIV2_REPEAT_UNIT),
      enabled(game, NO_REPEAT_RULE),
    ];

    expect(states()).eql([true, false, false, true]);

    game.ruleSets.set(NEW_CITIES_BUILD_NOTHING, true);
    game.ruleSets.set(UNITS_DONT_REPEAT, false);

    expect(states()).eql([false, true, true, false]);
  });

  it("drifts a computer player's attitude from 0 rather than pinning it at 100", (): void => {
    const run = (on: boolean): number => {
      const game = loadGame(),
        person = new Player(game.rules),
        computer = new Player(game.rules);

      game.players.register(person, computer);
      game.clients.register(
        Object.assign(Object.create(Client.prototype), {
          player: () => person,
        }),
        Object.assign(Object.create(AIClient.prototype), {
          player: () => computer,
        })
      );
      game.ruleSets.set(ENHANCED, on);
      makeContact(game.interactions, person, computer, game.rules);
      attitude({
        interactionRegistry: game.interactions,
        ruleRegistry: game.rules,
        turn: game.turn,
      }).set(computer, person, 40);

      game.rules.process(TurnStart, computer);

      return attitude({
        interactionRegistry: game.interactions,
        ruleRegistry: game.rules,
        turn: game.turn,
      }).get(computer, person)!;
    };

    expect(run(false)).equal(100);
    expect(run(true)).lessThan(100);
  });

  it('runs each fix where the rule it replaces would: treaties broken, borders counted, then the drift (`civ.cpp:7123`, `:7223`)', (): void => {
    const game = loadGame(),
      order = () =>
        game.rules
          .get(TurnStart)
          .map((rule) => rule.id())
          .filter((id): id is string => id !== null),
      fixed = order();

    expect(fixed.indexOf(TREATY_BREAKING_RULE)).lessThan(
      fixed.indexOf(BORDER_INTRUDERS_RULE)
    );
    expect(fixed.indexOf(BORDER_INTRUDERS_RULE)).lessThan(
      fixed.indexOf(ATTITUDE_DRIFT_RULE)
    );

    game.ruleSets.set(ENHANCED, false);

    const original = order();

    replacements.forEach(([, civ2Rule, rule]) =>
      expect(fixed.indexOf(rule), rule).equal(original.indexOf(civ2Rule))
    );
  });

  it('fails to load before civ2-diplomacy, rather than run its fixes out of order', (): void => {
    expect(() => register(new Game())).throw();
  });

  it('offers war in the favours menu only on a civilization the person is in contact with, or on any with the set off (civ-clone/web-renderer#1085)', (): void => {
    const answered = (
        on: boolean,
        met: boolean,
        byComputer: boolean = false
      ): boolean[] => {
        const game = loadGame(),
          person = new Player(game.rules),
          computer = new Player(game.rules),
          third = new Player(game.rules);

        game.players.register(person, computer, third);
        game.clients.register(
          Object.assign(Object.create(Client.prototype), {
            player: () => person,
          }),
          ...[computer, third].map((player) =>
            Object.assign(Object.create(AIClient.prototype), {
              player: () => player,
            })
          )
        );
        game.ruleSets.set(WAR_MENU_MET, on);
        makeContact(game.interactions, person, computer, game.rules);

        if (met) {
          makeContact(game.interactions, person, third, game.rules);
        }

        const negotiation = new Negotiation(person, computer, game.rules);

        return game.rules.process(
          ProposalAvailable,
          new JoinWar(
            third,
            byComputer ? computer : person,
            negotiation,
            game.rules
          )
        );
      },
      offered = (on: boolean, met: boolean): boolean => {
        const answers = answered(on, met);

        return answers.length > 0 && answers.every((answer) => answer === true);
      };

    expect(offered(true, false)).false;
    expect(offered(true, true)).true;
    expect(offered(false, false)).true;

    // A war the computer player proposes, on one the person hasn't met, is left as civ2-diplomacy has it: the set
    //  answers only for the person's own (civ-clone/web-renderer#1863).
    expect(answered(true, false, true)).eql([]);
    expect(answered(false, false, true)).eql([]);
  });
});
