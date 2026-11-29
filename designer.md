# Runs — thoughts for the designer

Ideas that could add to the game, written after building the digital version and running a few thousand computer-played games. The current rules are in [instructions.md](instructions.md).

None of these have been tested with people. The ones marked **(seen in play)** come from something that showed up in the simulated games; the rest are suggestions to try at the table.

---

## Things the current rules do that you may want to tune

### Flipping is free **(seen in play)**

When you can't play, flipping a face-down card is always better than drawing: a failed flip ends your turn but costs you nothing, and you learn what the card is. Drawing only ever happens once your piles are fully face up.

Options, from gentlest to harshest:

- Leave it. It keeps the game moving and makes the piles feel like a resource.
- A failed flip also draws a card.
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
| 1 | Singles allowed (as now) |
| 2–6 | New requirement (as now) |
| 7 | Reverse the direction of play, requirement resets to 2 |
| 8 | The next player must play a run of 8 or draw **two** cards |

This keeps the roll exciting without adding any cards.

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
