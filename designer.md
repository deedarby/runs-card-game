# Runs — thoughts for the designer

Ideas that could add to the game, written after building the digital version and running a few thousand computer-played games. The current rules are in [instructions.md](instructions.md).

None of these have been tested with people. The ones marked **(seen in play)** come from something that showed up in the simulated games; the rest are suggestions to try at the table.

---

## Things the current rules do that you may want to tune

### Flipping is free **(seen in play)**

When you can't play, flipping a face-down card is always better than drawing: a failed flip ends your turn but costs you nothing, and you learn what the card is. Drawing only ever happens once your piles are fully face up.

Options, from gentlest to harshest:

- Leave it. It keeps the game moving and makes the piles feel like a resource.
- A failed flip also draws a card. I simulated this over 1,000 games per player count: it adds 0–7% to game length (median 39→41 turns with 2 players, 81→84 with 5), so it is safe on length grounds.
- A failed flip goes back face down, so you have to remember it.

### Dice Cards are now very common

With 14 Dice Cards in 112, about one card in eight is a Dice Card. The requirement can now be re-rolled most times around the table, which makes long runs less threatening than they used to be. Simulated games got 20–30% shorter with the 112-card deck, though that change also added Wilds and dropped the 15s, so I can't say how much of it is down to the Dice Cards alone.

If you want long runs to matter more:

- Count how often the table actually stalls in real play before changing anything.
- Try 10 Dice Cards as a middle setting.
- Let a player answer a Dice Card with their own Dice Card *before* the roll to cancel it.

### Wilds are cheap to hold until the very end

A Wild costs 20 points if you're caught with it, but it is also the safest card to keep, because it fits any run. With 14 in the deck, most hands will have one or two.

- Consider scoring Wilds at 25 or 30 so holding them is a real risk.
- Or cap a run at two Wilds, so a hand of Wilds can't go out in one play.

### The 5-player deal leaves a small Draw Pile **(seen in play)**

Dealing 18 each to five players uses 90 of the 112 cards, leaving 22. The Draw Pile runs out within a few rounds and the Center Pile is reshuffled often.

- Deal 15 each at 5 players (9 in piles, 6 in hand), or
- accept it: frequent reshuffles are not a problem in themselves, just more handling.

---

## New rules to try

### Give the die more to do

Right now the die only sets a length. A few of its eight faces could do something else:

| Roll | Effect |
| ---: | --- |
| ★ (replaces the 1) | The roller **chooses** the new requirement, anything from 1 to 8 |
| 2–6 | New requirement (as now) |
| 7 | Reverse the direction of play, requirement resets to 2 |
| 8 | The next player must play a run of 8 or draw **two** cards |

This keeps the roll exciting without adding any cards.

**The star face.** Printing a star in place of the 1 turns the weakest-feeling roll into the best one. Choosing 1 keeps today's "a single is allowed" rule alive, so nothing is lost. One thing to know: the choice only really matters when the roller *passes*, because a played run sets the requirement to its own length anyway. So in practice the star means "play anything you like, including a single, or name a length and hand it on".

### Reward long runs

At the moment a long run mostly hurts the next player. A direct reward would make players build toward one:

- **Run of 5 or more:** every other player draws a card.
- **Run of 7 or more:** take another turn.

### Connecting runs

Runs don't have to connect to the previous one. An optional bonus for connecting would add a second thing to think about:

- If your run **starts on the number after** the previous run ended (they played 4‑5‑6, you start on 7), you may also turn one of your face-down cards face up, with no obligation to play it.

### Matching the top card

- If you play the **exact same run** as the previous player (same numbers, any stacking), the player after you is skipped.

### Let players choose their face-up cards

Setup currently deals the three face-up pile cards blind. Letting each player look at their hand first and choose which three cards go face up adds a decision before the first turn: do you park high cards there to shed later, or keep them in hand to build runs?

### A reason to stack

Stacking already sheds cards faster. A small extra could make big stacks a goal:

- **Four or more copies of one number** in a single run lets you give one card from your hand to any player.

### Descending runs

Runs must go up today. Allowing a run to be announced as going **down** changes nothing about which cards make a run, but it could matter if combined with *Connecting runs*: a descending run would connect from its low end.

### Bridge the wrap

Let a Wild — and only a Wild — bridge the gap from 14 back to 1 (13‑14‑**W**‑1‑2 is a run of 5). It gives the 1s and 14s, which are the hardest numbers to build around, a little more use.

### Give the lowest and highest cards a job

1s and 14s can only extend a run in one direction, so they tend to get stuck in hands. Two ways to help them:

- A stack of **three or more 1s or 14s** may be played as a run of 2.
- Or lean into it: a leftover 14 is already the costliest number card to be caught with, which may be enough.

### Steal the lead

If you play a run **at least two longer** than the requirement, you may immediately give one face-up card from your piles to another player's hand. It rewards overshooting the requirement, which today gains you nothing beyond making the next player's turn harder.

### Call the bluff on a pass

Drawing is allowed even when you could play. To put some risk on it: any player may challenge a draw. The drawer shows their hand to the challenger only. If they could have met the requirement, they draw two more; if not, the challenger draws two.

### Partnerships

With 4 players, sit across from a partner. A team wins when **both** partners are out. Once you are out, your partner may turn one of their face-down cards face up at the start of each of their turns without it costing their action. This keeps the first partner out invested in the rest of the hand.

---

## Card swapping

Nothing in the game lets you touch another player's cards or rearrange your own. A swap mechanic would add that, and the table piles give it several natural targets. These are alternatives — pick one or two, not all of them.

### What gets swapped

| Swap | What it does to the game |
| --- | --- |
| **Hand card ↔ your own face-up pile card** | Low conflict. Lets you park an awkward card on a pile and pull a useful one into your hand. Mostly a planning tool. |
| **Hand card ↔ your own face-down pile card** (unseen) | A gamble, like flipping, but you keep your turn's options open. You learn what the card was; nobody else does. |
| **Your face-up pile card ↔ an opponent's face-up pile card** | Open information, direct interaction. You can take the 7 you need and leave them a 14. |
| **One random card from your hand ↔ one random card from an opponent's hand** | Chaotic and light. Good for a family game, frustrating for planners. |
| **Whole hands** | Very swingy. Only worth it as a rare event (see triggers below). |
| **Whole pile ↔ whole pile**, face-down cards included | Moves hidden cards between players without revealing them. Strong late in the game, when one player's piles are nearly gone. |

### What triggers a swap

- **A die face.** Fits the *Give the die more to do* idea above: one face (the 7, say) means "swap, then the requirement resets to 2". No new cards needed.
- **Stacking.** Playing three or more copies of one number in a run earns a swap. This gives stacking a purpose beyond shedding.
- **Meeting the requirement exactly.** A run of exactly the required length earns a swap; a longer run does not. It sets up a real choice between pressure and position.
- **Instead of drawing.** When you can't play, you may swap instead of drawing a card. This softens a stalled table.
- **Swap Cards.** Turn some of the 14 Wilds or 14 Dice Cards into Swap Cards (4 would be plenty). Played on its own like a Dice Card, and worth 20 points if you're caught holding it.
- **Once per game.** Each player gets one swap token to spend whenever they like. Simple to teach, and it creates a "when do I use it" decision.

### Three versions I'd try first

1. **Tidy-up swap (gentle).** Once per turn, before your action, you may swap one card from your hand with the face-up card on one of your own piles. No interaction, but it makes the piles part of your planning from turn one.
2. **Pile raid (interactive).** Whenever you meet the requirement exactly, swap one of your face-up pile cards with any opponent's face-up pile card.
3. **Swap face on the die (swingy).** Rolling a 7 lets the roller swap hands with any player, or pass that choice to the next player.

### Things to watch for

- **Dumping penalty cards.** If Wilds and Dice Cards can be swapped away, players will hand their 20-point cards to whoever is about to lose. Decide whether that is fun or unfair; the simple fix is that Wilds and Dice Cards can't be swapped.
- **Picking on the leader.** Any swap that targets a chosen opponent will mostly be aimed at whoever is closest to going out. That is a catch-up rule in disguise, and it can make games longer.
- **Going out by swap.** A swap should never reduce your card count. Keep every swap one-for-one so nobody wins without playing their last card.
- **Empty piles.** Say what happens when someone wants to swap with a pile that has no cards, or whose top card is face down. Easiest ruling: face-up cards only, and an empty pile can't be chosen.
- **Hidden information.** Swapping face-down cards unseen keeps the gamble. Letting a player look first makes the swap far stronger.

---

## Other ways to use the same deck

- **Short game.** Deal piles only two cards high (one face down, one face up) for a 15-minute version.
- **Solo.** Deal yourself the 2-player setup and play against the die: before each of your turns, roll to set the requirement. Count how many turns it takes to go out and try to beat your record.
- **Open piles.** Deal all pile cards face up. No luck from flips, more planning — a good teaching mode for new players.

---

## Scoring and structure

### Play to a target score

One hand is quick (around 40–80 turns in simulation). A match format gives the 20-point cards more weight:

- Play several hands, adding up each player's leftover points.
- The game ends when someone reaches 100. Lowest total wins.

### Going out with a flourish

- Going out on a run of 4 or more doubles everyone else's points for that hand.
- Going out on a Dice Card is allowed today; you could forbid it, so the last card must be part of a run.

### A catch-up rule

A player with a large hand can fall far behind once others start on their piles. One option:

- Whoever holds the most cards at the start of their turn may play a run **one shorter** than the requirement (never below 2).

---

## Questions to settle by playing

These are in the FAQ as rulings, but only real play will tell you if they feel right.

1. Should you be allowed to draw when you could have played? Allowing it lets players hold back cards on purpose.
2. Should a face-down card be flipped on the same turn the card above it is played, instead of on a later turn? It would speed up the end of the game.
3. When a 1 is rolled and passed along, should the next player still be allowed a single?
4. Is a hand of 9 (or 15 with two players) the right size for a first turn, or do openings feel forced?

---

## How I'd test these

Change one thing at a time and play at least three hands at two different player counts before judging it. For anything that changes numbers — card counts, deal size, point values — the simulator in `tools/simulate.js` can give a quick before-and-after on game length, though it says nothing about whether a rule is fun.
