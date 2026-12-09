import { Game } from '@civ-clone/core-game';
import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import { IProposal } from '@civ-clone/core-diplomacy/Negotiation/Proposal';
import JoinWar from '@civ-clone/library-diplomacy/Proposals/JoinWar';
import ProposalAvailable from '@civ-clone/base-diplomacy/Rules/ProposalAvailable';
import { WAR_MENU_MET_RULE } from '../../RuleIds';
import { dependenciesOf } from '@civ-clone/civ2-diplomacy/registerRules';
import { inContact } from '@civ-clone/civ2-diplomacy/lib/standing';
import { sidesOf } from '@civ-clone/civ2-diplomacy/lib/talks';

/**
 * The person's favours menu offers war only on a civilization the person is in contact with
 *  (civ-clone/web-renderer#1085). Takes the place of `civ2-diplomacy`'s rule, which, as the original, offers war on
 *  every other civilization, met or not.
 */
export const getRules = (game: Game): ProposalAvailable[] => {
  const dependencies = dependenciesOf(game);

  return [
    new ProposalAvailable(
      WAR_MENU_MET_RULE,
      new Criterion(
        (proposal: IProposal): boolean =>
          proposal instanceof JoinWar &&
          sidesOf(dependencies, proposal.negotiation())?.person ===
            proposal.by()
      ),
      new Effect((proposal: IProposal): boolean =>
        inContact(dependencies, proposal.by(), (proposal as JoinWar).against())
      )
    ),
  ];
};

export default getRules;
