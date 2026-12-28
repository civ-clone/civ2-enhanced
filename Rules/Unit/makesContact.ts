import { CONTACT_BY_ANY_UNIT_RULE } from '../../RuleIds';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import MakesContact from '@civ-clone/library-diplomacy/Rules/Unit/MakesContact';
import Player from '@civ-clone/core-player/Player';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';

/**
 * Any unit, a ship or an aircraft too, wherever it is, makes first contact with the owners of the units beside it and of
 * any city beside it, an empty one included. civ2-diplomacy asks this besides its own meetings, says when, and leaves
 * the barbarians out; two computer players still decide how they get on as they do when they meet on land.
 */
export const getRules = (
  game: Pick<Game, 'cities' | 'units'>
): MakesContact[] => [
  new MakesContact(
    CONTACT_BY_ANY_UNIT_RULE,
    new Effect((unit: Unit): Player[] =>
      unit
        .tile()
        .getNeighbours()
        .flatMap((tile: Tile): Player[] => {
          const city = game.cities.getByTile(tile);

          return [
            ...game.units.getByTile(tile).map((other: Unit) => other.player()),
            ...(city === null ? [] : [city.player()]),
          ];
        })
        .filter((player: Player): boolean => player !== unit.player())
    )
  ),
];

export default getRules;
