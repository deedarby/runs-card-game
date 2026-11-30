# Runs

A shedding card game for **2–5 players**.

**Object of the game:** be the first player to get rid of every card in your hand *and* in your three table piles.

---

## Components

| Item | Count | Notes |
| --- | ---: | --- |
| Number Cards | 84 | 6 copies each of the numbers 1–14 |
| Dice Cards | 14 | Let you roll to change the required run length |
| Wild Cards | 14 | Stand in for any number 1–14 |
| Eight-sided die (d8) | 1 | |

**Total: 112 cards and one die.**

---

## Setup

1. **Deal.** Shuffle the deck and deal **18 cards** to each player (**24 each** in a 2-player game).
2. **Build your piles.** Without looking at your cards or choosing between them, take the first 9 and lay them **face up** in front of you as 3 piles of 3 cards. Overlap the cards in each pile so that all three can be seen and it is clear which one is on top.
3. **Form your hand.** Pick up your remaining cards (9, or 15 in a 2-player game). This is your hand; keep it hidden from the other players.
4. **Draw Pile.** Place the undealt cards face down in the center of the table.
5. **First player.** Everyone rolls the d8. The highest roll goes first. Tied players re-roll until the tie is broken. Play proceeds clockwise.

---

## Core concepts

### Runs

A **run** is a sequence of **2 or more consecutive ascending numbers**, such as 2‑3 or 8‑9‑10‑11.

- Runs cannot wrap around from 14 back to 1.
- A run's **length** is the number of *different* numbers in it.

### Stacking

You may play several copies of the same number in a run. Stacked copies do not add to the length.

> Two 2s and four 3s is a run of **2** (it spans the numbers 2 and 3) — but it gets six cards out of your hand.

### Wild Cards

A Wild Card stands for any number from 1 to 14. You say what it is when you play it. A Wild can:

- fill a gap (5‑**W**‑7 is a run of 3),
- extend a run at either end (5‑6‑**W** is a run of 3), or
- stack as a duplicate (5‑6‑**W** with the Wild as a second 6 is a run of 2).

A run may contain any number of Wilds, each standing for a different number or the same one, and may be made entirely of Wilds.

### The requirement

The **requirement** is the length a run must match or beat. It starts at **2**.

- Whenever a run is played, its length becomes the new requirement.
- If every player draws in turn, the requirement resets to 2 (see *Stalled runs and reshuffling*).
- Whenever a Dice Card is played, the number rolled becomes the new requirement.

Your run never has to connect to the numbers played before it — only its length matters.

---

## On your turn

Take **one** of these three actions.

### 1. Play a run

Play a run whose length is **equal to or greater than** the requirement, using cards from your hand, the top cards of your piles, or both.

Fan the cards so everyone can see them, announce the length (and what any Wilds stand for), then square them up on the **Center Pile**. Your run's length is the new requirement.

### 2. Play a Dice Card

Discard a Dice Card onto the Center Pile and roll the d8. **The number rolled is the new requirement** — it can go down as well as up.

Then choose one:

- **Play** a run of at least the rolled length yourself, or
- **Pass** the new requirement to the next player.

Once you have rolled, you may **not** draw a card this turn.

**Rolling a 1:** this is the only time a single number (or a stack of one number, such as three 7s) counts as a run. Once a single has been played, the requirement goes straight back to **2** — the next player needs a run of 2 or more. If the roller passes instead, the requirement of 1 passes to the next player.

A Dice Card is always played on its own; it can never be part of a run.

### 3. Draw

Draw 1 card from the Draw Pile and end your turn.

You may always choose to draw, even if you could have played.

---

## Table piles

- Every pile card is face up, so all players can see what is in every pile and the order the cards will come up.
- Only the **top card** of each pile may be played. Play it on any of your turns, exactly as if it were in your hand.
- Playing a top card uncovers the card beneath it. That card becomes the new top card and may be played **from your next turn** — never in the same play as the card that was covering it.
- You may play the top cards of two or three different piles in the same run.

---

## Stalled runs and reshuffling

- **Stalled run.** If **every player draws in turn** — a full trip around the table with no run and no Dice Card played — the run requirement resets to **2**.
- **Empty Draw Pile.** Leave the most recent play on the Center Pile, shuffle the rest of the Center Pile, and place it face down as the new Draw Pile.
- **Nothing left to draw.** If the Draw Pile is empty and cannot be re-formed, a player who cannot or will not play simply passes. If every player passes in a row, the requirement resets to 2. If that happens twice with no play in between, the game ends and is scored on points.

---

## Winning and scoring

The first player to empty their hand **and** all three table piles wins immediately. You may go out on any action, including by playing a Dice Card as your last card.

To rank the other players, either keep playing until everyone has finished, or count up the cards each player still holds — hand and piles, including pile cards that are still covered. **Lowest score is best.**

| Card | Points |
| --- | ---: |
| Number Card (1–14) | Face value |
| Wild Card | 20 |
| Dice Card | 20 |

---

## FAQ

**Can I play a pile's top card and the card under it in the same run?**
No. Only the card that is on top at the start of your turn can be played. The card beneath it is available from your next turn.

**Can I use top cards from more than one pile in a single run?**
Yes. Each pile's top card is available, and you may combine them with each other and with cards from your hand.

**Do I get to choose which cards go in my piles?**
No. The pile cards are dealt without looking or choosing.

**Can I play a pile card when my hand is empty?**
Yes. Top cards can always be played, whether or not you have a hand.

**Can I draw even though I could have played a run?**
Yes. You may always draw, or play a Dice Card, instead of playing a run.

**Someone rolled a 1 and passed. What do I need to play?**
The requirement of 1 passes to you, so you may play a single number. Once anyone plays a single, the requirement goes back to 2.

**Can a Wild be a duplicate of a number already in my run?**
Yes. It stacks like any other copy and does not add to the run's length.

**Can a run be made entirely of Wilds?**
Yes.

**Can a Dice Card be the first play of the game?**
Yes.

**Can I go out by playing a Dice Card as my last card?**
Yes. You win as soon as you have no cards left.

**The Draw Pile is empty and there is nothing to reshuffle. What now?**
A player who can't or won't play passes. If everyone passes in a row, the requirement resets to 2.

---

## Playtest notes

Computer players were run through 300 games at each player count with the 112-card deck (`node tools/simulate.js`). Every game finished and none deadlocked. A "turn" is one player's go.

| Players | Median turns | Slowest 1 in 10 games ran past |
| ---: | ---: | ---: |
| 2 | 26 | 71 |
| 3 | 41 | 81 |
| 4 | 46 | 97 |
| 5 | 56 | 104 |

These figures come from simple computer players, so treat them as a rough guide rather than a prediction of how long people will take.

Two things worth watching at the table:

- **Open piles make the game faster and less of a gamble.** An earlier version dealt two cards of each pile face down and made players flip them blind. With every pile card face up, games ran about 30% shorter in simulation and nobody loses a turn to a bad flip.
- **The 5-player deal is tight.** Dealing 18 each uses 90 of the 112 cards, leaving a 22-card Draw Pile that runs out within a few rounds.
