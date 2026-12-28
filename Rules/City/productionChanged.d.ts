import { Game } from '@civ-clone/core-game';
import ProductionChanged from '@civ-clone/core-city-build/Rules/ProductionChanged';
/**
 * A city whose build was dropped keeps all its shields, whatever its player chooses next: `civ2-city` takes half of them
 *  for a change to another kind of item, which this one wasn't asked for. The first answer is the one that counts, so
 *  it's at `High`. A Wonder another city built first still costs what it does in the original.
 */
export declare const getRules: (
  game: Pick<Game, 'cityImprovements' | 'rules' | 'wonders'>
) => ProductionChanged[];
export default getRules;
