/*
 * Runs — rules engine. No DOM access; works in the browser (window.RunsEngine)
 * and in Node (require) so the rules can be simulated and tested.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RunsEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MAX_VALUE = 14;
  var COPIES = 6;
  var DICE_CARDS = 14;
  var WILD_CARDS = 14;
  var DIE_SIDES = 8;
  var PENALTY = 20; // points for a Wild or Dice card left at the end

  function buildDeck() {
    var cards = [];
    var id = 0;
    for (var v = 1; v <= MAX_VALUE; v++) {
      for (var c = 0; c < COPIES; c++) cards.push({ id: id++, type: 'num', value: v });
    }
    for (var d = 0; d < DICE_CARDS; d++) cards.push({ id: id++, type: 'dice' });
    for (var w = 0; w < WILD_CARDS; w++) cards.push({ id: id++, type: 'wild' });
    return cards;
  }

  function shuffle(a, rng) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function rollDie(state) {
    return 1 + Math.floor(state.rng() * DIE_SIDES);
  }

  function log(state, msg) {
    state.log.push(msg);
  }

  /* ---------- setup ---------- */

  function newGame(config) {
    var rng = config.rng || Math.random;
    var n = config.players.length;
    if (n < 2 || n > 5) throw new Error('Runs is for 2-5 players');
    var state = {
      rng: rng,
      options: {
        // If every player draws in turn, the requirement resets to 2.
        // On by default; only the simulator turns it off, for comparison.
        freshStart: !(config.options && config.options.freshStart === false),
        // Demo variant: every pile card is dealt face up, but only the top card of a
        // pile can be played. Pass openPiles: false for the original face-down piles.
        openPiles: !(config.options && config.options.openPiles === false)
      },
      players: [],
      draw: shuffle(buildDeck(), rng),
      center: [], // list of plays, oldest first: {by, kind:'run'|'dice', cards, length, shown, roll}
      required: 2,
      current: 0,
      phase: 'turn', // 'turn' | 'flipped' | 'afterRoll' | 'over'
      flippedId: null,
      lastRoll: null,
      drawStreak: 0, // consecutive turns that ended in a draw / forced pass
      stuckStreak: 0, // consecutive forced passes (nothing left to draw)
      stuckResets: 0,
      winner: null,
      endedBy: null,
      turnCount: 0,
      log: []
    };

    var dealt = n === 2 ? 24 : 18;
    config.players.forEach(function (p, i) {
      var cards = state.draw.splice(0, dealt);
      var piles = [[], [], []];
      var k;
      for (k = 0; k < 6; k++) {
        var down = cards.shift();
        down.faceUp = state.options.openPiles;
        piles[k % 3].push(down);
      }
      for (k = 0; k < 3; k++) {
        var up = cards.shift();
        up.faceUp = true;
        piles[k].push(up);
      }
      state.players.push({
        name: p.name || 'Player ' + (i + 1),
        isBot: !!p.isBot,
        hand: cards,
        piles: piles
      });
    });

    // Highest d8 roll goes first; tied leaders re-roll.
    var contenders = state.players.map(function (_, i) { return i; });
    while (contenders.length > 1) {
      var rolls = contenders.map(function () { return rollDie(state); });
      var best = Math.max.apply(null, rolls);
      log(state, 'Roll for first player: ' + contenders.map(function (pi, k) {
        return state.players[pi].name + ' ' + rolls[k];
      }).join(', ') + '.');
      contenders = contenders.filter(function (_, k) { return rolls[k] === best; });
      if (contenders.length > 1) log(state, 'Tie for highest - re-roll.');
    }
    state.current = contenders[0];
    log(state, state.players[state.current].name + ' goes first and must lead a run of 2 or more.');
    return state;
  }

  /* ---------- helpers ---------- */

  function topCard(pile) {
    return pile.length ? pile[pile.length - 1] : null;
  }

  // Cards a player may currently play: hand + face-up card on top of each pile.
  function pool(player) {
    var cards = player.hand.slice();
    player.piles.forEach(function (pile) {
      var t = topCard(pile);
      if (t && t.faceUp) cards.push(t);
    });
    return cards;
  }

  function cardsLeft(player) {
    return player.hand.length + player.piles.reduce(function (s, p) { return s + p.length; }, 0);
  }

  function minLength(required) {
    // A single number is only a "run" while the requirement is 1 (set by rolling a 1).
    // Once a single is played the requirement goes back up to 2 (see playRun).
    return required <= 1 ? 1 : Math.max(2, required);
  }

  // Which run lengths can this set of number/wild cards be announced as?
  function runLengths(cards) {
    var wilds = 0;
    var seen = {};
    var lo = Infinity, hi = -Infinity, distinct = 0;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.type === 'wild') wilds++;
      else if (c.type === 'num') {
        if (!seen[c.value]) { seen[c.value] = true; distinct++; }
        if (c.value < lo) lo = c.value;
        if (c.value > hi) hi = c.value;
      } else return [];
    }
    var out = [];
    var L;
    if (!cards.length) return out;
    if (!distinct) {
      for (L = 1; L <= Math.min(wilds, MAX_VALUE); L++) out.push(L);
      return out;
    }
    var base = hi - lo + 1;
    var gaps = base - distinct;
    if (gaps > wilds) return out;
    var top = Math.min(MAX_VALUE, base + (wilds - gaps));
    for (L = base; L <= top; L++) out.push(L);
    return out;
  }

  // Lay a legal play out in order, deciding what each Wild stands for.
  function arrange(cards, length) {
    var nums = cards.filter(function (c) { return c.type === 'num'; })
      .sort(function (a, b) { return a.value - b.value; });
    var wilds = cards.filter(function (c) { return c.type === 'wild'; });
    var shown = nums.map(function (c) { return { card: c, as: c.value }; });
    var lo, hi, v;
    var w = 0;
    if (!nums.length) {
      lo = 1; hi = 0;
    } else {
      lo = nums[0].value;
      hi = nums[nums.length - 1].value;
      var have = {};
      nums.forEach(function (c) { have[c.value] = true; });
      for (v = lo; v <= hi; v++) if (!have[v]) shown.push({ card: wilds[w++], as: v });
    }
    while (hi - lo + 1 < length && w < wilds.length) {
      if (hi < MAX_VALUE) shown.push({ card: wilds[w++], as: ++hi });
      else shown.push({ card: wilds[w++], as: --lo });
    }
    while (w < wilds.length) shown.push({ card: wilds[w++], as: hi }); // stacked duplicates
    shown.sort(function (a, b) {
      return a.as - b.as || (a.card.type === 'wild') - (b.card.type === 'wild');
    });
    return shown;
  }

  function findOwned(player, id) {
    var i;
    for (i = 0; i < player.hand.length; i++) {
      if (player.hand[i].id === id) return { card: player.hand[i], from: 'hand', index: i };
    }
    for (i = 0; i < player.piles.length; i++) {
      var t = topCard(player.piles[i]);
      if (t && t.faceUp && t.id === id) return { card: t, from: 'pile', index: i };
    }
    return null;
  }

  function removeOwned(player, id) {
    var f = findOwned(player, id);
    if (f.from === 'hand') player.hand.splice(f.index, 1);
    else player.piles[f.index].pop();
    delete f.card.faceUp;
    return f.card;
  }

  function describeRun(shown) {
    var byValue = {};
    var order = [];
    shown.forEach(function (s) {
      if (!byValue[s.as]) { byValue[s.as] = 0; order.push(s.as); }
      byValue[s.as]++;
    });
    return order.map(function (v) {
      return byValue[v] > 1 ? v + 'x' + byValue[v] : String(v);
    }).join('-');
  }

  /* ---------- turn flow ---------- */

  function checkWin(state) {
    var p = state.players[state.current];
    if (cardsLeft(p) === 0) {
      state.phase = 'over';
      state.winner = state.current;
      state.endedBy = 'out';
      log(state, p.name + ' is out of cards and wins!');
      return true;
    }
    return false;
  }

  function endTurn(state) {
    if (state.phase === 'over') return;
    state.current = (state.current + 1) % state.players.length;
    state.phase = 'turn';
    state.flippedId = null;
    state.turnCount++;
  }

  function refillDraw(state) {
    if (state.draw.length || state.center.length < 2) return;
    var keep = state.center.pop();
    var cards = [];
    state.center.forEach(function (play) { cards = cards.concat(play.cards); });
    state.center = [keep];
    state.draw = shuffle(cards, state.rng);
    log(state, 'Draw Pile empty - the Center Pile (except the top play) is shuffled into a new Draw Pile.');
  }

  // Validate a run. Returns an error string, or null if legal.
  function checkRun(state, cardIds, length) {
    if (state.phase === 'over') return 'The game is over.';
    var p = state.players[state.current];
    if (!cardIds.length) return 'Select some cards first.';
    var cards = [];
    var seen = {};
    for (var i = 0; i < cardIds.length; i++) {
      if (seen[cardIds[i]]) return 'Duplicate card.';
      seen[cardIds[i]] = true;
      var f = findOwned(p, cardIds[i]);
      if (!f) return 'You can only play cards from your hand or the face-up tops of your piles.';
      if (f.card.type === 'dice') return 'A Dice Card cannot be part of a run - play it on its own.';
      cards.push(f.card);
    }
    if (state.phase === 'flipped' && !seen[state.flippedId]) return 'Your play must include the card you just flipped.';
    var lengths = runLengths(cards);
    if (!lengths.length) return 'Those cards do not form a run of consecutive numbers.';
    if (lengths.indexOf(length) < 0) return 'Those cards cannot be a run of ' + length + '.';
    var need = minLength(state.required);
    if (length < need) {
      return length === 1 && need === 2
        ? 'A single number is only allowed when the requirement is 1.'
        : 'You need a run of at least ' + need + '.';
    }
    return null;
  }

  function playRun(state, cardIds, length) {
    var err = checkRun(state, cardIds, length);
    if (err) return { ok: false, error: err };
    var p = state.players[state.current];
    var cards = cardIds.map(function (id) { return removeOwned(p, id); });
    var shown = arrange(cards, length);
    state.center.push({ by: state.current, kind: 'run', cards: cards, length: length, shown: shown });
    state.required = Math.max(2, length); // after a single, the next run must be 2+
    state.drawStreak = 0;
    state.stuckStreak = 0;
    state.stuckResets = 0;
    log(state, p.name + ' plays a run of ' + length + ': ' + describeRun(shown) + '.');
    if (!checkWin(state)) endTurn(state);
    return { ok: true };
  }

  function playDice(state, cardId) {
    if (state.phase !== 'turn' && state.phase !== 'flipped') {
      return { ok: false, error: 'You cannot play a Dice Card right now.' };
    }
    var p = state.players[state.current];
    var f = findOwned(p, cardId);
    if (!f || f.card.type !== 'dice') return { ok: false, error: 'That is not a Dice Card you can play.' };
    if (state.phase === 'flipped' && state.flippedId !== cardId) {
      return { ok: false, error: 'You must play the card you just flipped.' };
    }
    var card = removeOwned(p, cardId);
    var roll = rollDie(state);
    state.center.push({ by: state.current, kind: 'dice', cards: [card], roll: roll });
    state.lastRoll = roll;
    state.required = roll;
    state.drawStreak = 0;
    state.stuckStreak = 0;
    state.stuckResets = 0;
    state.flippedId = null;
    log(state, p.name + ' plays a Dice Card and rolls ' + roll + ' - runs must now be ' +
      (roll === 1 ? '1 or more (one single allowed)' : roll + ' or more') + '.');
    if (!checkWin(state)) state.phase = 'afterRoll';
    return { ok: true, roll: roll };
  }

  // After rolling, hand the new requirement to the next player without playing.
  function passAfterRoll(state) {
    if (state.phase !== 'afterRoll') return { ok: false, error: 'You can only pass right after rolling.' };
    log(state, state.players[state.current].name + ' passes the new requirement on.');
    endTurn(state);
    return { ok: true };
  }

  function canDraw(state) {
    return state.draw.length > 0 || state.center.length > 1;
  }

  // Draw one card and end the turn. If there is nothing to draw, the turn is a forced pass.
  function drawCard(state) {
    if (state.phase !== 'turn') return { ok: false, error: 'You cannot draw right now.' };
    var p = state.players[state.current];
    var n = state.players.length;
    refillDraw(state);
    var card = null;
    if (state.draw.length) {
      card = state.draw.pop();
      p.hand.push(card);
      state.stuckStreak = 0;
      log(state, p.name + ' draws a card.');
    } else {
      state.stuckStreak++;
      log(state, p.name + ' cannot play and there is nothing to draw - pass.');
    }
    state.drawStreak++;
    if (state.stuckStreak >= n) {
      state.stuckStreak = 0;
      state.stuckResets++;
      if (state.stuckResets >= 2 && state.required <= 2) {
        // Nobody can move at all: end the game on points.
        state.phase = 'over';
        state.endedBy = 'deadlock';
        var totals = scores(state);
        state.winner = totals[0].index;
        log(state, 'Nobody can play or draw - the game ends on points.');
        return { ok: true, card: card };
      }
      state.required = 2;
      state.drawStreak = 0;
      log(state, 'Everyone passed with nothing to draw - the requirement resets to 2.');
    } else if (state.options.freshStart && state.drawStreak >= n && state.required !== 2) {
      state.required = 2;
      state.drawStreak = 0;
      log(state, 'Everyone drew in turn - the requirement resets to 2.');
    }
    endTurn(state);
    return { ok: true, card: card };
  }

  // Is there any legal run for this player (optionally one that must include a given card)?
  function hasLegalRun(state, player, mustInclude) {
    return bestRun(state, player, mustInclude) !== null;
  }

  // Blind-flip the top face-down card of a pile. It must be played if it legally can be.
  function flip(state, pileIndex) {
    if (state.phase !== 'turn') return { ok: false, error: 'You can only flip a card as your whole turn.' };
    var p = state.players[state.current];
    var pile = p.piles[pileIndex];
    var card = pile && topCard(pile);
    if (!card || card.faceUp) return { ok: false, error: 'There is no face-down card on top of that pile.' };
    card.faceUp = true;
    var name = card.type === 'num' ? 'a ' + card.value : card.type === 'wild' ? 'a Wild' : 'a Dice Card';
    var playable = card.type === 'dice' || hasLegalRun(state, p, card);
    if (playable) {
      state.phase = 'flipped';
      state.flippedId = card.id;
      log(state, p.name + ' flips ' + name + ' and must play it.');
    } else {
      log(state, p.name + ' flips ' + name + ' but cannot play it - turn over. It stays face up.');
      endTurn(state);
    }
    return { ok: true, card: card, playable: playable };
  }

  /* ---------- scoring ---------- */

  function cardPoints(card) {
    return card.type === 'num' ? card.value : PENALTY;
  }

  function scores(state) {
    var out = state.players.map(function (p, i) {
      var all = p.hand.slice();
      p.piles.forEach(function (pile) { all = all.concat(pile); });
      return {
        index: i,
        name: p.name,
        cards: all.length,
        points: all.reduce(function (s, c) { return s + cardPoints(c); }, 0)
      };
    });
    out.sort(function (a, b) { return a.points - b.points || a.cards - b.cards; });
    return out;
  }

  /* ---------- move finder (used by bots, hints and "must play" checks) ---------- */

  function bestRun(state, player, mustInclude) {
    var need = minLength(state.required);
    var byValue = {};
    var wilds = [];
    var handIds = {};
    player.hand.forEach(function (c) { handIds[c.id] = true; });
    var cards = pool(player);
    // Pile cards first so they are preferred when listing copies.
    cards.sort(function (a, b) { return (handIds[a.id] ? 1 : 0) - (handIds[b.id] ? 1 : 0); });
    cards.forEach(function (c) {
      if (c.type === 'wild') wilds.push(c);
      else if (c.type === 'num') (byValue[c.value] = byValue[c.value] || []).push(c);
    });
    if (mustInclude && mustInclude.type === 'wild') {
      wilds.sort(function (a, b) { return (b.id === mustInclude.id) - (a.id === mustInclude.id); });
    }
    var total = cardsLeft(player);
    var best = null;
    for (var a = 1; a <= MAX_VALUE; a++) {
      for (var b = a; b <= MAX_VALUE; b++) {
        var L = b - a + 1;
        if (L < need) continue;
        if (mustInclude && mustInclude.type === 'num' && (mustInclude.value < a || mustInclude.value > b)) continue;
        var chosen = [];
        var missing = 0;
        for (var v = a; v <= b; v++) {
          if (byValue[v]) chosen = chosen.concat(byValue[v]);
          else missing++;
        }
        if (missing > wilds.length) continue;
        var usedWilds = missing;
        if (mustInclude && mustInclude.type === 'wild' && usedWilds === 0) usedWilds = 1;
        chosen = chosen.concat(wilds.slice(0, usedWilds));
        if (!chosen.length) continue;
        // If only Wilds would be left afterwards, stack them on and go out.
        var hasFaceDown = player.piles.some(function (pile) {
          return pile.some(function (c) { return !c.faceUp; });
        });
        if (!hasFaceDown && total - chosen.length === wilds.length - usedWilds) {
          chosen = chosen.concat(wilds.slice(usedWilds));
          usedWilds = wilds.length;
        }
        var fromPiles = chosen.filter(function (c) { return !handIds[c.id]; }).length;
        var score = chosen.length + 0.3 * fromPiles - 1.5 * usedWilds + 0.05 * L;
        if (chosen.length === total) score += 1000;
        if (!best || score > best.score) {
          best = { ids: chosen.map(function (c) { return c.id; }), length: L, score: score };
        }
      }
    }
    return best;
  }

  // Pick an action for the current player.
  function suggest(state) {
    var p = state.players[state.current];
    var run;
    if (state.phase === 'flipped') {
      var f = findOwned(p, state.flippedId);
      if (f.card.type === 'dice') return { type: 'dice', id: f.card.id };
      run = bestRun(state, p, f.card);
      return { type: 'play', ids: run.ids, length: run.length };
    }
    run = bestRun(state, p, null);
    if (state.phase === 'afterRoll') {
      return run ? { type: 'play', ids: run.ids, length: run.length } : { type: 'pass' };
    }
    if (run) return { type: 'play', ids: run.ids, length: run.length };
    for (var i = 0; i < p.piles.length; i++) {
      var t = topCard(p.piles[i]);
      if (t && !t.faceUp) return { type: 'flip', pile: i };
    }
    var dice = pool(p).filter(function (c) { return c.type === 'dice'; })[0];
    if (dice) return { type: 'dice', id: dice.id };
    return { type: 'draw' };
  }

  function apply(state, action) {
    switch (action.type) {
      case 'play': return playRun(state, action.ids, action.length);
      case 'dice': return playDice(state, action.id);
      case 'flip': return flip(state, action.pile);
      case 'draw': return drawCard(state);
      case 'pass': return passAfterRoll(state);
    }
    return { ok: false, error: 'Unknown action.' };
  }

  return {
    MAX_VALUE: MAX_VALUE,
    newGame: newGame,
    buildDeck: buildDeck,
    pool: pool,
    topCard: topCard,
    cardsLeft: cardsLeft,
    minLength: minLength,
    runLengths: runLengths,
    arrange: arrange,
    checkRun: checkRun,
    playRun: playRun,
    playDice: playDice,
    passAfterRoll: passAfterRoll,
    drawCard: drawCard,
    canDraw: canDraw,
    flip: flip,
    hasLegalRun: hasLegalRun,
    scores: scores,
    cardPoints: cardPoints,
    suggest: suggest,
    apply: apply
  };
});
