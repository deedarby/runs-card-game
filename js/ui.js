/* Runs — browser UI. All rules live in engine.js. */
(function () {
  'use strict';
  var E = window.RunsEngine;
  var BOT_DELAY = 950;
  var BOT_NAMES = ['Ada', 'Bram', 'Cleo', 'Dov', 'Esme'];

  var state = null;
  var selected = {}; // card id -> true
  var viewer = null; // index of the human whose cards are on screen
  var humans = [];
  var needHandoff = false;
  var message = '';
  var botTimer = null;
  var shownRollPlay = null;

  function $(id) { return document.getElementById(id); }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  /* ---------- setup screen ---------- */

  function buildSeats() {
    var n = parseInt($('player-count').value, 10);
    var box = $('seats');
    var old = Array.prototype.map.call(box.querySelectorAll('.seat'), function (row) {
      return { name: row.querySelector('input').value, type: row.querySelector('select').value };
    });
    box.textContent = '';
    for (var i = 0; i < n; i++) {
      var row = el('div', 'seat');
      var name = el('input');
      name.type = 'text';
      name.maxLength = 14;
      name.setAttribute('aria-label', 'Player ' + (i + 1) + ' name');
      var type = el('select');
      type.setAttribute('aria-label', 'Player ' + (i + 1) + ' type');
      [['human', 'Human'], ['bot', 'Computer']].forEach(function (o) {
        var opt = el('option', null, o[1]);
        opt.value = o[0];
        type.appendChild(opt);
      });
      if (old[i]) {
        name.value = old[i].name;
        type.value = old[i].type;
      } else {
        name.value = i === 0 ? 'Player 1' : BOT_NAMES[i];
        type.value = i === 0 ? 'human' : 'bot';
      }
      row.appendChild(name);
      row.appendChild(type);
      box.appendChild(row);
    }
  }

  function startGame() {
    var players = Array.prototype.map.call($('seats').querySelectorAll('.seat'), function (row, i) {
      return {
        name: row.querySelector('input').value.trim() || 'Player ' + (i + 1),
        isBot: row.querySelector('select').value === 'bot'
      };
    });
    clearTimeout(botTimer);
    state = E.newGame({ players: players });
    humans = [];
    players.forEach(function (p, i) { if (!p.isBot) humans.push(i); });
    viewer = humans.length ? humans[0] : null;
    selected = {};
    message = '';
    shownRollPlay = null;
    needHandoff = false;
    $('setup').hidden = true;
    $('table').hidden = false;
    closeOverlay();
    render();
  }

  function showSetup() {
    clearTimeout(botTimer);
    state = null;
    closeOverlay();
    $('table').hidden = true;
    $('setup').hidden = false;
  }

  /* ---------- cards ---------- */

  function cardEl(card, opts) {
    opts = opts || {};
    var e = el(opts.onClick ? 'button' : 'div', 'card');
    if (opts.onClick) {
      e.type = 'button';
      e.addEventListener('click', opts.onClick);
    }
    if (opts.small) e.classList.add('small');
    if (!card) {
      e.classList.add('empty');
      e.setAttribute('aria-label', 'Empty pile');
      return e;
    }
    if (opts.back) {
      e.classList.add('back');
      e.textContent = opts.backText || '';
      e.setAttribute('aria-label', opts.label || 'Face-down card');
      return e;
    }
    if (card.type === 'num') {
      e.classList.add('num', card.value <= 7 ? 'warm' : 'cool');
      e.textContent = card.value;
      e.appendChild(el('span', 'corner', card.value));
      e.setAttribute('aria-label', String(card.value));
    } else if (card.type === 'wild') {
      e.classList.add('wild');
      e.textContent = opts.small ? 'W' : 'WILD';
      e.setAttribute('aria-label', 'Wild');
      if (opts.as !== undefined) {
        e.appendChild(el('span', 'as', '= ' + opts.as));
        e.setAttribute('aria-label', 'Wild as ' + opts.as);
      }
    } else {
      e.classList.add('dice');
      e.appendChild(el('span', 'hex', 'd8'));
      e.setAttribute('aria-label', 'Dice Card');
    }
    if (opts.selected) {
      e.classList.add('selected');
      e.setAttribute('aria-pressed', 'true');
    }
    if (opts.locked) e.classList.add('locked');
    return e;
  }

  function sortHand(cards) {
    var rank = { num: 0, wild: 1, dice: 2 };
    return cards.slice().sort(function (a, b) {
      return rank[a.type] - rank[b.type] || (a.value || 0) - (b.value || 0) || a.id - b.id;
    });
  }

  /* ---------- actions ---------- */

  function isMyTurn() {
    return state && state.phase !== 'over' && !needHandoff &&
      viewer !== null && state.current === viewer && !state.players[viewer].isBot;
  }

  function act(action) {
    var res = E.apply(state, action);
    if (!res.ok) {
      message = res.error;
    } else {
      message = '';
      selected = {};
      if (state.phase === 'flipped') selected[state.flippedId] = true;
    }
    render();
  }

  function toggle(card) {
    if (!isMyTurn()) return;
    if (state.phase === 'flipped' && card.id === state.flippedId) return;
    if (selected[card.id]) delete selected[card.id];
    else selected[card.id] = true;
    message = '';
    render();
  }

  function selectedCards() {
    return E.pool(state.players[state.current]).filter(function (c) { return selected[c.id]; });
  }

  function hint() {
    var s = E.suggest(state);
    selected = {};
    if (state.phase === 'flipped') selected[state.flippedId] = true;
    if (s.type === 'play') {
      s.ids.forEach(function (id) { selected[id] = true; });
      message = 'Hint: play the selected cards as a run of ' + s.length + '.';
    } else if (s.type === 'dice') {
      selected[s.id] = true;
      message = 'Hint: play your Dice Card and roll.';
    } else if (s.type === 'flip') {
      message = 'Hint: you have no run - flip a face-down pile card.';
    } else if (s.type === 'pass') {
      message = 'Hint: you cannot make that run - pass it on.';
    } else {
      message = 'Hint: you have no run - draw a card.';
    }
    render();
  }

  function scheduleBot() {
    clearTimeout(botTimer);
    if (!state || state.phase === 'over' || needHandoff) return;
    if (!state.players[state.current].isBot) return;
    botTimer = setTimeout(function () {
      var res = E.apply(state, E.suggest(state));
      if (!res.ok) { // should never happen; keep the game moving
        if (state.phase === 'afterRoll') E.passAfterRoll(state);
        else E.drawCard(state);
      }
      render();
    }, BOT_DELAY);
  }

  /* ---------- rendering ---------- */

  function requirementText() {
    var r = state.required;
    return r <= 1 ? 'Any run, or one single number.' : 'A run of ' + r + ' or more different numbers.';
  }

  function renderOpponent(i) {
    var p = state.players[i];
    var box = el('div', 'opp');
    if (state.current === i && state.phase !== 'over') box.classList.add('active');
    var head = el('div', 'opp-head');
    head.appendChild(el('span', 'opp-name', p.name + (p.isBot ? '' : ' (human)')));
    head.appendChild(el('span', 'muted small', E.cardsLeft(p) + ' cards left'));
    box.appendChild(head);
    var row = el('div', 'opp-row');
    var handWrap = el('div');
    handWrap.appendChild(el('div', 'label', 'Hand'));
    handWrap.appendChild(cardEl({}, { small: true, back: true, backText: String(p.hand.length), label: p.hand.length + ' cards in hand' }));
    row.appendChild(handWrap);
    var pilesWrap = el('div');
    pilesWrap.appendChild(el('div', 'label', 'Piles'));
    var piles = el('div', 'piles');
    p.piles.forEach(function (pile) { piles.appendChild(renderPile(pile, true, null)); });
    pilesWrap.appendChild(piles);
    row.appendChild(pilesWrap);
    box.appendChild(row);
    return box;
  }

  function renderPile(pile, small, mine) {
    var wrap = el('div', 'pile');
    var top = E.topCard(pile);
    var card;
    if (!top) {
      card = cardEl(null, { small: small });
    } else if (!top.faceUp) {
      var canFlip = mine && isMyTurn() && state.phase === 'turn';
      card = cardEl(top, {
        small: small,
        back: true,
        backText: canFlip ? 'flip' : '',
        label: canFlip ? 'Flip this face-down card' : 'Face-down card',
        onClick: canFlip ? function () { act({ type: 'flip', pile: mine.index }); } : null
      });
      if (canFlip) card.classList.add('flippable');
    } else {
      var clickable = mine && isMyTurn();
      card = cardEl(top, {
        small: small,
        selected: mine && !!selected[top.id],
        locked: mine && state.phase === 'flipped' && state.flippedId === top.id && isMyTurn(),
        onClick: clickable ? function () { toggle(top); } : null
      });
    }
    wrap.appendChild(card);
    // Cards underneath, nearest the top first. Face-up ones are shown but can't be played yet.
    var underRow = el('div', 'pile-under');
    for (var u = pile.length - 2; u >= 0; u--) {
      underRow.appendChild(pile[u].faceUp
        ? cardEl(pile[u], { small: true })
        : cardEl(pile[u], { small: true, back: true }));
    }
    if (pile.length > 1) underRow.setAttribute('title', 'Underneath - playable once the card above is gone');
    wrap.appendChild(underRow);
    return wrap;
  }

  function renderCenter() {
    var draw = $('draw-pile');
    draw.textContent = '';
    draw.appendChild(state.draw.length
      ? cardEl({}, { back: true, backText: String(state.draw.length), label: state.draw.length + ' cards in the Draw Pile' })
      : cardEl(null));

    var fan = $('center-pile');
    fan.textContent = '';
    var last = state.center[state.center.length - 1];
    var total = state.center.reduce(function (s, p) { return s + p.cards.length; }, 0);
    if (!last) {
      $('center-label').textContent = 'Center Pile';
      fan.appendChild(el('span', 'muted', 'Nothing played yet.'));
    } else {
      var who = state.players[last.by].name;
      if (last.kind === 'run') {
        $('center-label').textContent = 'Center Pile (' + total + ') - ' + who + "'s run of " + last.length;
        last.shown.forEach(function (s) {
          fan.appendChild(cardEl(s.card, { as: s.card.type === 'wild' ? s.as : undefined }));
        });
      } else {
        $('center-label').textContent = 'Center Pile (' + total + ') - ' + who + ' rolled ' + last.roll;
        fan.appendChild(cardEl(last.cards[0]));
      }
    }

    var req = $('required');
    req.textContent = state.required + '+';
    req.appendChild(el('small', null, state.required <= 1 ? 'a single is allowed' : 'different numbers in a row'));

    var die = $('die');
    die.textContent = state.lastRoll || '';
    die.classList.toggle('empty', !state.lastRoll);
    if (last && last.kind === 'dice' && shownRollPlay !== last) {
      shownRollPlay = last;
      die.classList.remove('rolled');
      void die.offsetWidth; // restart the animation
      die.classList.add('rolled');
    }
  }

  function renderStatus() {
    var box = $('status');
    box.textContent = '';
    var p = state.players[state.current];
    var text;
    if (state.phase === 'over') {
      text = state.players[state.winner].name + ' wins!';
    } else if (isMyTurn()) {
      var prefix = humans.length > 1 ? p.name + ', your turn. ' : 'Your turn. ';
      if (state.phase === 'flipped') text = prefix + 'You must play the card you flipped. ' + requirementText();
      else if (state.phase === 'afterRoll') text = prefix + 'You rolled ' + state.lastRoll + '. Play a run that long, or pass it on.';
      else text = prefix + requirementText();
    } else {
      text = p.name + ' is thinking…';
    }
    box.appendChild(el('strong', null, text));
    if (state.log.length) box.appendChild(el('span', 'last', state.log[state.log.length - 1]));
  }

  function renderMe(seat) {
    var p = state.players[seat];
    var mine = viewer === seat;
    var showHand = mine && (humans.length === 1 || state.current === seat || state.phase === 'over');
    var section = document.querySelector('.me');
    section.classList.toggle('active', state.current === seat && state.phase !== 'over');
    $('me-name').textContent = p.name;
    $('me-count').textContent = E.cardsLeft(p) + ' cards left (' + p.hand.length + ' in hand)';

    var piles = $('my-piles');
    piles.textContent = '';
    p.piles.forEach(function (pile, i) {
      piles.appendChild(renderPile(pile, false, mine ? { index: i } : null));
    });

    var hand = $('my-hand');
    hand.textContent = '';
    if (!p.hand.length) {
      hand.appendChild(el('span', 'muted', 'No cards in hand.'));
    } else if (!showHand) {
      hand.appendChild(cardEl({}, { back: true, backText: String(p.hand.length), label: p.hand.length + ' cards in hand' }));
    } else {
      var clickable = isMyTurn();
      sortHand(p.hand).forEach(function (c) {
        hand.appendChild(cardEl(c, {
          selected: !!selected[c.id],
          onClick: clickable ? function () { toggle(c); } : null
        }));
      });
    }
  }

  function addButton(box, label, onClick, cls, disabled) {
    var b = el('button', cls || '', label);
    b.type = 'button';
    b.disabled = !!disabled;
    b.addEventListener('click', onClick);
    box.appendChild(b);
    return b;
  }

  function renderActions() {
    var box = $('actions');
    box.textContent = '';
    var note = message;
    if (isMyTurn()) {
      var cards = selectedCards();
      var ids = cards.map(function (c) { return c.id; });
      if (cards.length === 1 && cards[0].type === 'dice' && state.phase !== 'afterRoll') {
        addButton(box, 'Play Dice Card & roll', function () { act({ type: 'dice', id: ids[0] }); }, 'primary');
      } else if (cards.length) {
        var legal = E.runLengths(cards).filter(function (L) { return E.checkRun(state, ids, L) === null; });
        legal.forEach(function (L) {
          var label = L === 1 ? 'Play as a single' : 'Play as a run of ' + L;
          addButton(box, label, function () { act({ type: 'play', ids: ids, length: L }); }, 'primary');
        });
        if (!legal.length) {
          addButton(box, 'Play run', function () {}, 'primary', true);
          if (!note) {
            var lengths = E.runLengths(cards);
            note = E.checkRun(state, ids, lengths.length ? lengths[lengths.length - 1] : 0);
          }
        }
      } else {
        addButton(box, 'Play run', function () {}, 'primary', true);
      }
      if (state.phase === 'turn') {
        addButton(box, E.canDraw(state) ? 'Draw a card (ends turn)' : 'Pass (nothing to draw)', function () { act({ type: 'draw' }); });
      }
      if (state.phase === 'afterRoll') {
        addButton(box, 'Pass it on', function () { act({ type: 'pass' }); });
      }
      addButton(box, 'Hint', hint);
      if (cards.length > (state.phase === 'flipped' ? 1 : 0)) {
        addButton(box, 'Clear', function () {
          selected = {};
          if (state.phase === 'flipped') selected[state.flippedId] = true;
          message = '';
          render();
        });
      }
    }
    $('message').textContent = note || '';
  }

  function renderLog() {
    var list = $('log');
    list.textContent = '';
    var start = Math.max(0, state.log.length - 80);
    list.start = start + 1;
    for (var i = start; i < state.log.length; i++) list.appendChild(el('li', null, state.log[i]));
    list.scrollTop = list.scrollHeight;
  }

  function render() {
    if (!state) return;

    // Pass-and-play: hide everything while the device changes hands.
    var cur = state.current;
    if (state.phase !== 'over' && !state.players[cur].isBot && viewer !== cur) {
      if (humans.length > 1) needHandoff = true;
      else viewer = cur;
    }

    var bottom = viewer !== null ? viewer : 0;
    var opp = $('opponents');
    opp.textContent = '';
    for (var k = 1; k < state.players.length; k++) {
      opp.appendChild(renderOpponent((bottom + k) % state.players.length));
    }
    renderCenter();
    renderStatus();
    renderMe(bottom);
    renderActions();
    renderLog();

    if (state.phase === 'over') showGameOver();
    else if (needHandoff) showHandoff();
    scheduleBot();
  }

  /* ---------- overlays ---------- */

  function openOverlay(content) {
    var box = $('overlay-box');
    box.textContent = '';
    box.appendChild(content);
    $('overlay').hidden = false;
    var btn = box.querySelector('button');
    if (btn) btn.focus();
  }

  function closeOverlay() { $('overlay').hidden = true; }

  function showHandoff() {
    var name = state.players[state.current].name;
    var frag = document.createDocumentFragment();
    frag.appendChild(el('h2', null, 'Pass the device to ' + name));
    if (state.log.length) frag.appendChild(el('p', 'muted', state.log[state.log.length - 1]));
    var actions = el('div', 'overlay-actions');
    addButton(actions, "I'm " + name + ' - show my cards', function () {
      viewer = state.current;
      needHandoff = false;
      selected = {};
      message = '';
      closeOverlay();
      render();
    }, 'primary');
    frag.appendChild(actions);
    openOverlay(frag);
  }

  function showGameOver() {
    var frag = document.createDocumentFragment();
    frag.appendChild(el('h2', null, state.players[state.winner].name + ' wins!'));
    frag.appendChild(el('p', 'muted', state.endedBy === 'deadlock'
      ? 'Nobody could play or draw, so the game ended on points.'
      : 'Out of cards after ' + state.turnCount + ' turns. Everyone else scores the cards they still hold - lowest is best.'));
    var table = el('table', 'scores');
    var head = el('tr');
    ['Place', 'Player', 'Cards left', 'Points'].forEach(function (h, i) {
      head.appendChild(el('th', i > 1 ? 'num' : '', h));
    });
    table.appendChild(head);
    var place = 0, shownPlace = 0, prev = null;
    E.scores(state).forEach(function (s) {
      place++;
      if (prev === null || s.points !== prev.points || s.cards !== prev.cards) shownPlace = place;
      prev = s;
      var row = el('tr');
      row.appendChild(el('td', null, String(shownPlace)));
      row.appendChild(el('td', null, s.name));
      row.appendChild(el('td', 'num', String(s.cards)));
      row.appendChild(el('td', 'num', String(s.points)));
      table.appendChild(row);
    });
    frag.appendChild(table);
    var actions = el('div', 'overlay-actions');
    addButton(actions, 'Play again', startGame, 'primary');
    addButton(actions, 'Change players', showSetup);
    frag.appendChild(actions);
    openOverlay(frag);
  }

  function showRules() {
    var frag = document.importNode($('rules-template').content, true);
    var actions = el('div', 'overlay-actions');
    addButton(actions, 'Close', function () {
      closeOverlay();
      if (state) render(); // restores a hand-off or game-over overlay if one was showing
    }, 'primary');
    frag.appendChild(actions);
    openOverlay(frag);
  }

  /* ---------- wire up ---------- */

  $('player-count').addEventListener('change', buildSeats);
  $('btn-start').addEventListener('click', startGame);
  $('btn-rules').addEventListener('click', showRules);
  $('btn-new').addEventListener('click', showSetup);
  buildSeats();
})();
