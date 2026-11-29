# Runs

A shedding card game for **2–5 players**.

**Object of the game:** be the first player to get rid of every card in your hand *and* in your three table piles.

---

## Components

| Item | Count | Notes |
| --- | ---: | --- |
| Number Cards | 90 | 6 copies each of the numbers 1–15 |
| Dice Cards | 7 | Let you roll to change the required run length |
| Wild Cards | 5 | Stand in for any number 1–15 |
| Eight-sided die (d8) | 1 | |

**Total: 102 cards and one die.**

---

## Setup

1. **Deal.** Shuffle the deck and deal **18 cards** to each player (**24 each** in a 2-player game).
2. **Build your piles.** Without looking at your cards, place 3 face down in a row in front of you, then 3 more face down on top of them. You now have 3 piles of 2 face-down cards.
3. **Top the piles.** Still without looking, place 1 card **face up** on top of each pile. Each pile now holds 3 cards.
4. **Form your hand.** Pick up your remaining cards (9, or 15 in a 2-player game). This is your hand; you may look at it.
5. **Draw Pile.** Place the undealt cards face down in the center of the table.
6. **First player.** Everyone rolls the d8. The highest roll goes first. Tied players re-roll until the tie is broken. Play proceeds clockwise.

---

## Core concepts

### Runs

A **run** is a sequence of **2 or more consecutive ascending numbers**, such as 2‑3 or 8‑9‑10‑11.

- Runs cannot wrap around from 15 back to 1.
- A run's **length** is the number of *different* numbers in it.

### Stacking

You may play several copies of the same number in a run. Stacked copies do not add to the length.

> Two 2s and four 3s is a run of **2** (it spans the numbers 2 and 3) — but it gets six cards out of your hand.

### Wild Cards

A Wild Card stands for any number from 1 to 15. You say what it is when you play it. A Wild can:

- fill a gap (5‑**W**‑7 is a run of 3),
- extend a run at either end (5‑6‑**W** is a run of 3), or
- stack as a duplicate (5‑6‑**W** with the Wild as a second 6 is a run of 2).

A run may contain any number of Wilds, and may be made entirely of Wilds.

### The requirement

The **requirement** is the length a run must match or beat. It starts at **2**.

- Whenever a run is played, its length becomes the new requirement.
- Whenever a Dice Card is played, the number rolled becomes the new requirement.

Your run never has to connect to the numbers played before it — only its length matters.

---

## On your turn

Take **one** of these four actions.

### 1. Play a run

Play a run whose length is **equal to or greater than** the requirement, using cards from your hand, the face-up cards on your piles, or both.

Fan the cards so everyone can see them, announce the length (and what any Wilds stand for), then square them up on the **Center Pile**. Your run's length is the new requirement.

### 2. Play a Dice Card

Discard a Dice Card onto the Center Pile and roll the d8. **The number rolled is the new requirement** — it can go down as well as up.

Then choose one:

- **Play** a run of at least the rolled length yourself, or
- **Pass** the new requirement to the next player. You do not draw.

**Rolling a 1:** while the requirement is 1, a single number (or a stack of one number, such as three 7s) counts as a run. Singles stay legal until someone plays a longer run or another Dice Card is rolled.

A Dice Card is always played on its own; it can never be part of a run.

### 3. Flip a face-down pile card

If the top card of one of your piles is face down, you may turn it face up as your action. This is a gamble — you don't know what it is.

- **If it can be legally played, you must play it** this turn, alone or combined with other cards from your hand and face-up pile cards. A flipped Dice Card is played and rolled as normal.
- **If it cannot be legally played**, your turn ends. You do not draw. The card stays face up on its pile and can be played on a later turn like any other face-up pile card.

You may flip only one card per turn.

### 4. Draw

Draw 1 card from the Draw Pile and end your turn.

You may always choose to draw, even if you could have played.

---

## Table piles

- The **face-up card on top of a pile** may be played on any of your turns, exactly as if it were in your hand.
- You may not look at a face-down card. It becomes available only once the card on top of it has been played, and only by flipping it (action 3).
- Playing the top card of a pile does **not** reveal the card beneath it.

---

## Stalled runs and reshuffling

- **Stalled run.** If nobody can meet the requirement, players keep drawing 1 card per turn until someone can meet it or plays a Dice Card to change it.
- **Empty Draw Pile.** Leave the most recent play on the Center Pile, shuffle the rest of the Center Pile, and place it face down as the new Draw Pile.
- **Nothing left to draw.** If the Draw Pile is empty and cannot be re-formed, a player who cannot or will not play simply passes. If every player passes in a row, the requirement resets to 2. If that happens twice with no play in between, the game ends and is scored on points.

### Recommended variant: Fresh Start

If **every player draws in turn** — a full trip around the table with no run and no Dice Card played — the requirement resets to **2**.

This stops a long run from freezing the table. In simulated games it roughly halves the playing time (see *Notes for the designer*).

---

## Winning and scoring

The first player to empty their hand **and** all three table piles wins immediately. You may go out on any action, including by playing a Dice Card as your last card.

To rank the other players, either keep playing until everyone has finished, or count up the cards each player still holds — hand and piles, including face-down cards. **Lowest score is best.**

| Card | Points |
| --- | ---: |
| Number Card (1–15) | Face value |
| Wild Card | 20 |
| Dice Card | 20 |

---

## Notes for the designer

The original rules sheet is kept in [instructions.original.md](instructions.original.md). Everything above follows it; the points below are where it was silent or ambiguous and a ruling had to be made. Each one is a suggestion — change any you disagree with.

| # | Question the original left open | Ruling used here |
| ---: | --- | --- |
| 1 | The title was cut off ("uns"). | Assumed to be **Runs**. |
| 2 | When exactly is a face-down card "uncovered", and what happens to it if it can't be played? | Flipping is an action you choose on a later turn. A card that can't be played stays face up on its pile. This is the only reading where "your turn is skipped" makes sense. |
| 3 | "If you cannot play" — but nobody can check a hidden hand. | Drawing and playing a Dice Card are always allowed, whether or not you could have played a run. |
| 4 | After a Dice Card roll, must your run be exactly the rolled length? | No — equal or greater, the same as every other run. |
| 5 | After a 1 is rolled and a single is played, can the next player also play a single? | Yes. Singles are legal for as long as the requirement is 1. |
| 6 | Do you draw if you roll and then pass? | No. |
| 7 | Can a Wild be a stacked duplicate? Can a run be all Wilds? Who decides its value? | Yes, yes, and the player announces it. |
| 8 | Can Dice Cards be in a run, be the opening play, or be your last card? | Never in a run; yes to the other two. |
| 9 | What is the requirement if the first player can't open? | It stays at 2 until someone plays. |
| 10 | Does the requirement ever come back down on its own? | Not in the original — only a Dice Card lowers it. See the Fresh Start variant. |
| 11 | What if the Draw Pile is empty and there is nothing to reshuffle? | Players pass; a full round of passes resets the requirement to 2. |
| 12 | Do face-down cards count when scoring? | Yes. |
| 13 | Is turn order clockwise from the first player, and are the face-up pile cards chosen? | Clockwise; the face-up cards are dealt blind, as written. |

### Playtest numbers

Computer players were run through 300 games at each player count (`node tools/simulate.js`). Every game finished and no game deadlocked. A "turn" is one player's go.

| Players | Median turns, rules as written | Median turns, with Fresh Start |
| ---: | ---: | ---: |
| 2 | 157 | 63 |
| 3 | 187 | 81 |
| 4 | 211 | 100 |
| 5 | 226 | 113 |

Without Fresh Start, the slowest one-in-ten games ran past 370–470 turns, because the requirement only ever ratchets upward between Dice Cards and the table spends long stretches drawing. These figures come from simple computer players, so treat them as a comparison between the two rule sets rather than a prediction of how long people will take.

Two other things worth a look at the table:

- **Flipping costs nothing.** A failed flip ends your turn without a draw, so when you can't play, flipping is always better than drawing. If that feels too generous, make a failed flip also draw a card.
- **The 5-player deal is tight.** Dealing 18 each uses 90 of the 102 cards, leaving a 12-card Draw Pile that runs out within a few rounds.
