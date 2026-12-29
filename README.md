# civ2-enhanced

Rules that change Civilization II's, each in a rule set a new game can switch. For the rules below, the `civ2-*`
packages play as the original does (OpenCiv2's Classic behaviour, bugs included) and this one holds the departures from
it, so that a game without it loaded, or with its sets switched off, plays them as the original. Each departure is the
fix OpenCiv2 makes by default; its `docs/BUGS.md` names them.

Every set is beneath `civ2-enhanced` (`RuleSets.ENHANCED`), which a setup window can draw as one three-state checkbox.
A set that `supersedes` a Civ2 rule takes its place while the set is on, and gives it back when switched off, without
the Civ2 package knowing (`@civ-clone/core-rule`'s `RuleSet`). One whose Civ2 package is not loaded is only an orphan,
which `validate()` shows and does not block on.

The ids it supersedes are imported from each Civ2 package's `RuleIds`, so a rule renamed there breaks this package's
build rather than leaving both rules running. Its own rule ids are exported the same way, from `RuleIds.ts`.

## Rule sets

Where a rule below says "a person", that is every player whose seat is not played by the computer (`civ2-difficulty`'s
`isHuman`: a player with a client, none of them an `AIClient`). In a game with no such seat these rules never act, as
the original reviews its relations only with the human.

- `civ2-enhanced:attitude-drift` (`ATTITUDE_DRIFT`), on to start with:
  `civ2-enhanced:player/turn-start/attitude-drift` moves a computer player's attitude toward each person it is in
  contact with by the original's terms each turn, starting from 0 when there is no border incident, through
  `civ2-diplomacy`'s `driftAttitude`. Supersedes `civ2-diplomacy:player/turn-start/attitude-drift`, which, as the
  original, starts from a stale value that the clamp turns into 100, so that every computer player in contact with a
  person sits at its coldest except on turns with a border incident (B3).
- `civ2-enhanced:border-intruders` (`BORDER_INTRUDERS`), on to start with:
  `civ2-enhanced:player/turn-start/border-intruders` counts a person's military units on every square of a computer
  player's cities' radius as a border incident, through `civ2-diplomacy`'s `countIncidents`. Supersedes
  `civ2-diplomacy:player/turn-start/border-intruders`, which, as the original, looks only at the first intruded square
  of each city (B4). Both count before the attitude drift, whichever drift is on.
- `civ2-enhanced:treaty-breaking` (`TREATY_BREAKING`), on to start with:
  `civ2-enhanced:player/turn-start/treaty-breaking` has a computer player that breaks a treaty it meant to break do it
  openly: the ceasefire or peace ends for both, it is announced (`diplomacy:declaration-expired`), and
  `civ2-diplomacy:treaty-broken` is emitted, through `civ2-diplomacy`'s `breakTreaties`. Supersedes
  `civ2-diplomacy:player/turn-start/treaty-breaking`, which, as the original, breaks it without a word (B37: the
  original ends it on the computer player's side only, so the person's side still reads the treaty; civ-clone keeps one
  treaty for both sides, so it ends for both, unannounced).

## Talks

- `civ2-enhanced:war-menu-met` (`WAR_MENU_MET`), on to start with: `civ2-enhanced:proposal/available/join-war`
  (`ProposalAvailable`) offers the person war, in the favours menu, only on a civilization the person is in contact
  with. It takes the place of `civ2-diplomacy:proposal/available/join-war`, which, as the original, offers war on every
  other civilization, met or not (civ-clone/web-renderer#1085). A war a computer player asks for is untouched.
- `civ2-enhanced:talks-before-an-empty-city` (`TALKS_BEFORE_AN_EMPTY_CITY`), on to start with:
  `civ2-enhanced:unit/meets/owner-of-empty-city` (`Meets`) has any unit next to another player's city with no units in
  it, a ship or an aircraft too, meet the city's owner, so the two may talk before the city can be taken. Only when a
  person plays one of the two, never the barbarians, and not while a ceasefire, peace or an alliance holds. How often
  they may talk is still `civ2-diplomacy`'s to say. A rule added, so it supersedes nothing. `civ2-diplomacy`,
  as the original, has a land unit meet the owner of an empty city only when the two aren't in contact.

## Fixed research costs

`civ2-enhanced:fixed-research-costs` (`FIXED_RESEARCH_COSTS`), on to start with: `civ2-enhanced:research/cost/by-tier`
costs each advance a fixed weight by its tier times Civilization II's ratio, however many advances its player knows
(civ-clone/web-renderer#1072), so a beeline that skips the dead ends costs what learning steadily does. The tiers
(`ResearchTiers.ts`) band the 88 advances that can be learnt once by how many advances each needs in its whole tree
(0, 1–3, 4–8, 9–15, 16–25, 26–36, 37–50, 51 or more), read from the game's `requires` entries when the first cost is
asked for, with weights 3, 12, 25, 36, 46, 56, 69 and 81. The ratio is `civ2-science`'s `researchRate` (difficulty, the
reference player, past 19 advances, the paradigm, the 89 advances and the map) with Civilization II's whole ramp, three
quarters more, as from the twentieth advance on, and without a person's floor of 11 − n; each weight is its tier's
mean cost in steps of that along a steady path (`civ2-science`'s `fullRampStep`, with
`@civ-clone/base-science-research-tiered-cost`). Learning every advance steadily then costs what it does
by Civilization II's own cost, within about 0.4% at every level and on every size of map, an all-computer game
included. Future Technology, Plumbing (which no one can research) and any advance that isn't Civilization II's have no
tier, and cost what they do by `civ2-science`'s rule. Supersedes `civ2-science:research/cost`.

## Ages

`civ2-enhanced:ages` (`AGES`), on to start with: each civilization moves through Civilization II's four epochs as
ages as it learns (civ-clone/web-renderer#1076), with `@civ-clone/base-science-age`, as `civ1-enhanced`'s eight do
by tier. An advance's epoch is RULES.TXT's @CIVILIZE column (`civ2-science`'s `data/advances`), which the original uses
only to choose the advance's picture: Ancient (25 advances), Renaissance (17, and Plumbing, which no one can learn),
Industrial (19) and Modern (27). No advance's epoch is earlier than one it needs. A civilization is in the age of the
latest epoch it knows an advance of, judged by its own advances, and in the Ancient knowing none; Future Technology,
which can be repeated, and an advance that isn't Civilization II's count for nothing. Nothing is saved, so a game loads
in the age it was saved in. The ages are named as `civ1-enhanced`'s of the same name, so an interface's words serve
both.

- `civ2-enhanced:research/age/by-epoch` (`AgeOf`): the age from the epochs (`lib/latestEpoch`).
- `civ2-enhanced:player/added/hold-ages` and `civ2-enhanced:turn/start/settle-ages`: a civilization added, as the game
  is set up or when a civil war splits one off with the advances it inherits, tells of no age until the next turn
  starts.
- `civ2-enhanced:research/complete/reach-age` (`Complete`, `Low`, after `civ2-science`'s): an advance gained, by any
  means, that starts a new age processes `AgeReached`, once, with the later age when it jumps over one. Nothing is told
  on turn 0, so the advances `civ2-player`'s start balancing gives tell of none.
- `civ2-enhanced:player/age-reached/emit` (`AgeReached`): emits `player:age-reached`.

## Research cost by age

`civ2-enhanced:research-cost-by-age` (`RESEARCH_COST_BY_AGE`), on to start with:
`civ2-enhanced:research/rate-multiplier/by-age` multiplies the research cost by the player's own age's multiplier
(civ-clone/web-renderer#1077), with either research cost: 0.5 in the Ancient, 0.66 in the Renaissance, 0.88 in the
Industrial and 1.17 in the Modern (`AgeResearchRates`), to the nearest whole bulb, then stopping at 32000 as
Civilization II's does. It is judged by the player's latest age, whether `AGES` is on or not, so a rush into a later age
makes every advance after it dearer, the ones left behind too, and the advance that starts an age costs what it does in
the age before. A person's floor of 11 − n stays with Civilization II's own cost, as today, and is multiplied with it;
the fixed research costs leave it out, as they do now.

It is a `civ2-science` `RateMultiplier` rule, which Civilization II's cost asks for and has none of its own, so it
supersedes nothing. Civilization II's cost has no catch-up by the calendar to move, as Civilization's has from AD: its
ratio rises for being ahead of the turn (up to 6) only past a player's own nineteenth advance.

The slide starts at half, as Civilization's first age does, and rises each age by the same factor, 1.328, chosen so that
learning every advance along the steady path (by prerequisites, as the fixed costs' tiers were set), each at its
player's age before it, costs what it does today: 0.998 times by Civilization II's cost and 0.996 by the fixed costs.
Along the computer players' own choices it costs about 1.04 times. A civilization enters the Modern only around its
fiftieth advance, so that age carries about three fifths of the cost: a slide as steep as Civilization's, to 3, would
make the whole about 2.3 times as dear, and one whose mean over the advances of each epoch is 1 about 1.3 times.

## Cities' builds

All on to start with, as civ1-enhanced's of the same names are.

- `civ2-enhanced:settlers-wait-for-size-two` (`SETTLERS_WAIT_FOR_SIZE_TWO`):
  `civ2-enhanced:city/hold/settlers-until-size-two` (`Hold`) has a city of size 1 wait until it is size 2 to complete
  Settlers or Engineers, keeping its shields up to their cost, rather than be removed. A city that can't grow waits until
  it's given something else to build. The player's only city isn't held, as Civilization
  II has it build them and keep its citizen. Supersedes nothing. The original asks a person first, and waits on
  Chieftain; `civ2-unit` does neither.
- `civ2-enhanced:obsolete-builds` (`OBSOLETE_BUILDS`): a city stops building what it can no longer build for one of the
  reasons below, and its player chooses again (`lib/refusedBuilds`), keeping its shields whatever they choose
  (`civ2-enhanced:city/production-changed/keep-refused-build-shields`). A build refused for any other
  reason is left alone. Supersedes nothing.
  - `civ2-enhanced:research/complete/drop-obsolete-builds`: what its player's discovery makes obsolete, by the
    `obsoletedBy` entries that name the advance or `civ2-unit`'s `outclassed-*` rules. `civ2-unit`, as the
    original, has the city build the one that replaced such a unit instead.
  - `civ2-enhanced:city/building-complete/drop-excluded-builds` and `civ2-enhanced:city/captured/drop-excluded-builds`:
    what a Wonder its player has just built or captured stands in for (a Granary with the Pyramids), by the `excludedBy`
    entries and `civ2-city-improvement`'s `wonderExclusions`. The original completes it for nothing.
  - `civ2-enhanced:city-improvement/sold/drop-builds-needing-it`,
    `civ2-enhanced:unit/city-sabotaged/drop-builds-needing-it` and
    `civ2-enhanced:city/process-yield/drop-builds-needing-lost`: what needs an improvement the city has lost (a Bank
    without its Marketplace), by the `requires` entries that name it.
- `civ2-enhanced:captured-city-build` (`CAPTURED_CITY_BUILD`): `civ2-enhanced:city/captured/clear-build` clears what a
  captured city was building, whoever takes it, and its new owner chooses; the barbarians, whose cities build
  only units, then start on one. Supersedes `civ2-city:city/captured/keep-build`, in whose place it runs. `civ2-city`,
  as the original, has a computer player choose again too, and leaves a person with an item they can build, or else the
  last defensive unit they can.
- `civ2-enhanced:coastal-wonders` (`COASTAL_WONDERS`): `civ2-enhanced:city/build/coastal/<Wonder>` has only a coastal
  city, as a Harbour needs, build the Colossus, the Lighthouse, Magellan's Expedition or Darwin's Voyage. Each has an
  entry in the game's `requirements` (`Requirements.ts`) for the Civilopedia. Supersedes nothing: the original asks a
  Wonder's city for nothing. A city already building one inland finishes it.

## Computer players

- `civ2-enhanced:crowding-keeps-city-spacing` (`CROWDING_KEEPS_CITY_SPACING`), on to start with: a computer player that
  knows fewer advances than a person settles near that person's cities, but no nearer than 4 tiles to any city
  (`simple-ai-client:player/settles-here/person-ahead-spaced`, simple-ai-client's own, registered here). Supersedes
  `simple-ai-client:player/settles-here/person-ahead`, which, as the original above Chieftain, has it settle as near
  as 2.

The next four are on or off to start with as civ1-enhanced's of the same purpose are: all on but the first. In each, the original treats a computer
player differently from a person.

- `civ2-enhanced:computer-players-pay-upkeep` (`COMPUTER_PLAYERS_PAY_UPKEEP`), off to start with:
  `civ2-enhanced:player/pays-upkeep/everyone` (`PaysUpkeep`) charges computer players their city improvements' upkeep. Supersedes nothing: `civ2-city-improvement`
  charges a person, and asks this of anyone else.
- `civ2-enhanced:pollution-in-every-city` (`POLLUTION_IN_EVERY_CITY`): `civ2-enhanced:player/pollutes/everyone`
  (`Pollutes`) has computer players' cities pollute, and their pollution count in full toward global warming, where the
  original halves what lies around a computer player's city; the barbarians' cities too, as in civ1-enhanced. Supersedes
  nothing. A computer player's Nuclear Plant still
  never melts down, as in civ1-enhanced.
- `civ2-enhanced:civil-war-by-captor` (`CIVIL_WAR_BY_CAPTOR`): `civ2-enhanced:city/captured/civil-war/outranks-captor`
  (`CivilWar`) splits any empire of more than 4 cities, a person's too, that loses its capital to someone it outranks
  by power, or to the barbarians, and `civ2-enhanced:civil-war/rebel-cities/leaving-one` (`RebelCities`) never takes
  the loser's last city: if all would go, the one nearest the capital stays. Supersedes `civ2-player`'s
  `…/civil-war/computer`, `…/civil-war/weaker` and `civil-war/rebel-cities`: the original splits only a computer
  player's, goes by the weakest person's rank unless a person took the capital, and can give the rebels every city
  left.
- `civ2-enhanced:contact-by-any-unit` (`CONTACT_BY_ANY_UNIT`): `civ2-enhanced:unit/makes-contact/any` (`MakesContact`)
  has any unit make first contact with the owners of the units and cities beside it, an empty city's too. Supersedes
  nothing: `civ2-diplomacy` asks it besides its own meetings, which are with the units beside a unit (between two computer
  players, land units on land only) and with the owner of an empty city beside a land unit.

## Espionage

- `civ2-enhanced:even-advance-stealing` (`EVEN_ADVANCE_STEALING`), on to start with:
  `civ2-enhanced:unit/theft-at-random/even` (`TheftAtRandom`) has a random theft take any advance it could, each as
  likely, where the original walks its table from a random row, so that one after a run the thief knows is likelier. In a
  space race the spaceship's advances still come first. Supersedes nothing: `civ2-unit` asks it before walking.

## Barbarians

- `civ2-enhanced:uprisings-in-every-city` (`UPRISINGS_IN_EVERY_CITY`), on to start with:
  `civ2-enhanced:city/may-rise/anyone` (`MayRise`) lets an uprising gather near any civilization's city, but not
  the barbarians' own, where the original has them near a person's only. Supersedes nothing, and works with `barbarian-uprisings` (below) on or off:
  `civ2-barbarians` still draws one city a turn.

- `civ2-enhanced:barbarian-leader-ransom` (`BARBARIAN_LEADER_RANSOM`), on to start with:
  `civ2-enhanced:unit/destroyed/ransom` pays a civilization the ransom of a barbarian leader it kills in any way, so one
  killed in a stack that another unit defended pays too. Supersedes `civ2-barbarians:unit/defeated/ransom`, which, as
  the original, pays only when the leader is the unit that defends and loses. The gold is the same: 50 for each level of
  barbarian activity.

The other two are off to start with, each superseding a `civ2-barbarians` rule (by the ids in its `RuleIds`) and
registered where that rule runs. Without `civ2-barbarians` loaded they are only orphans.

- `civ2-enhanced:barbarian-uprisings` (`BARBARIAN_UPRISINGS`): `civ2-enhanced:turn/start/land-uprising` runs the turn's
  land uprising with `civ2-barbarians`' `landUprising` and three corrections: the square's offset east runs −12 to 12
  half columns, as far east as west (the original's `(r % 13) × 2 − 6` runs −6 to 18); every try is centred on the
  city drawn for the uprising, which the square must share a land mass with and which sizes the horde (the original
  goes by whichever city is nearest each try, a computer player's perhaps); and an uprising that finds no square is
  announced, `barbarians:uprising-failed` with the city's player and the city (the original drops it without a word).
  Supersedes `civ2-barbarians:turn/start/land-uprising`.
- `civ2-enhanced:barbarian-cities` (`BARBARIAN_CITIES`): `civ2-enhanced:city/build/barbarian` has a barbarian city
  that isn't building a unit start with the main unit of the barbarians' own uprising table for what anyone knows
  (Chariots, then Archers with Gunpowder, Cannon with Industrialization, and so on), where the original starts it on the
  Legion, or Knights once anyone knows Explosives. It keeps and upgrades its unit as the original does. Supersedes
  `civ2-barbarians:city/build/units-only`. Barbarian cities still build no improvements: the barbarians know no
  advances, so only Barracks would be open to them; whether they should build any is left open.

## Spaceship

- `civ2-enhanced:computer-launch-wait` (`COMPUTER_LAUNCH_WAIT`), off to start with:
  `civ2-enhanced:spaceship/computer/launch`: above King, a computer player waits to launch while another computer
  player's ship in flight would arrive before its own would, as the original means to. Supersedes
  `civ2-spaceship:spaceship/computer/launch`, which, as the original, compares the other's arrival year with the
  barbarians' ship's, always 0, so it never waits (`spaceship_add_part`). Otherwise the launch is civ2-spaceship's
  (`computerLaunchRule(id, 'other-computers')`). civ2-spaceship loads after this package, so only one of the two is
  ever on.

## Score

- `civ2-enhanced:pollution-score` (`POLLUTION_SCORE`), off to start with: `civ2-enhanced:player/score/pollution`: each
  civilization pays for its own pollution, 10 for each polluted square in its own cities' radii, each counted once,
  with no discount (`civ2-score`'s `pollutionScore`). Supersedes `civ2-score:player/score/pollution`, which, as the
  original, costs every civilization the same for the whole world's pollution, less what lies near computer
  players' cities. civ2-score loads after this package, so the term comes first in the list while the set is on.

## Promotions

- `civ2-enhanced:unit/defender-rank/promotion-share` (`DEFENDER_PROMOTION_SHARE_RULE`), in no set, always on: the
  choice of defender (civ2-unit's `defenderScore`) counts the defence a candidate's promotions add in this battle (a
  Garrison in a city), as well as what they always add (a veteran's half). It answers civ2-unit's
  `DefenderPromotionShare`, of which civ2-unit registers none, and asks only promotions' `Strength` rules (described
  `promotion_strength`), never the others, so the Pikemen's bonus stays out of it as in the original. While `Veteran`
  is the only promotion, as it is without an add-on, it answers as Civilization II does.
