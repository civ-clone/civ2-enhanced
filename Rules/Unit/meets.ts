import {
  TreatyLevel,
  hasTreatyLevel,
} from '@civ-clone/base-diplomacy/lib/treatyLevel';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import Meets from '@civ-clone/library-diplomacy/Rules/Unit/Meets';
import Player from '@civ-clone/core-player/Player';
import { TALKS_BEFORE_AN_EMPTY_CITY_RULE } from '../../RuleIds';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
import isBarbarian from '@civ-clone/base-civilization-barbarian/isBarbarian';
import isHuman from '@civ-clone/civ2-difficulty/isHuman';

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
export const getRules = (
  game: Pick<Game, 'cities' | 'clients' | 'interactions' | 'units'>
): Meets[] => {
  const mayMeet = (player: Player, owner: Player): boolean =>
    owner !== player &&
    !isBarbarian(owner) &&
    !isBarbarian(player) &&
    (isHuman(owner, game.clients) || isHuman(player, game.clients)) &&
    !hasTreatyLevel(
      { interactionRegistry: game.interactions },
      owner,
      player,
      TreatyLevel.Ceasefire
    );

  return [
    new Meets(
      TALKS_BEFORE_AN_EMPTY_CITY_RULE,
      new Effect((unit: Unit): Player[] =>
        unit
          .tile()
          .getNeighbours()
          .flatMap((tile: Tile): Player[] => {
            const city = game.cities.getByTile(tile);

            return city !== null && game.units.getByTile(tile).length === 0
              ? [city.player()]
              : [];
          })
          .filter((owner: Player): boolean => mayMeet(unit.player(), owner))
      )
    ),
  ];
};

export default getRules;
