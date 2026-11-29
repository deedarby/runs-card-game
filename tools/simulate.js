#!/usr/bin/env node
/*
 * Plays bot-vs-bot games to sanity-check the rules.
 *   node tools/simulate.js [gamesPerSetup]
 * Checks that every game ends, that no card is ever lost or duplicated,
 * and reports how long games run with and without the stalled-run reset.
 */
'use strict';
var E = require('../js/engine.js');
var DECK = E.buildDeck().length;

function rngFrom(seed) { // mulberry32
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function countCards(state) {
  var ids = {};
  var n = 0;
  function add(c) { if (ids[c.id]) throw new Error('duplicate card ' + c.id); ids[c.id] = true; n++; }
  state.draw.forEach(add);
  state.center.forEach(function (p) { p.cards.forEach(add); });
  state.players.forEach(function (p) {
    p.hand.forEach(add);
    p.piles.forEach(function (pile) { pile.forEach(add); });
  });
  return n;
}

function playGame(players, seed, freshStart) {
  var cfg = { players: [], rng: rngFrom(seed), options: { freshStart: freshStart } };
  for (var i = 0; i < players; i++) cfg.players.push({ name: 'P' + (i + 1), isBot: true });
  var state = E.newGame(cfg);
  var steps = 0;
  while (state.phase !== 'over') {
    var res = E.apply(state, E.suggest(state));
    if (!res.ok) throw new Error('bot made an illegal move: ' + res.error);
    if (countCards(state) !== DECK) throw new Error('card count is ' + countCards(state));
    if (++steps > 20000) return { turns: state.turnCount, unfinished: true };
  }
  return { turns: state.turnCount, endedBy: state.endedBy };
}

function pct(sorted, p) { return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))]; }

var games = parseInt(process.argv[2], 10) || 500;
console.log('players  stallReset  median  p90   max    rounds(median)  unfinished  deadlocks');
[2, 3, 4, 5].forEach(function (n) {
  [false, true].forEach(function (fresh) {
    var turns = [];
    var unfinished = 0, deadlocks = 0;
    for (var g = 0; g < games; g++) {
      var r = playGame(n, 1000 * n + g, fresh);
      if (r.unfinished) unfinished++;
      if (r.endedBy === 'deadlock') deadlocks++;
      turns.push(r.turns);
    }
    turns.sort(function (a, b) { return a - b; });
    var med = pct(turns, 0.5);
    console.log(
      String(n).padEnd(9) + String(fresh).padEnd(12) + String(med).padEnd(8) +
      String(pct(turns, 0.9)).padEnd(6) + String(turns[turns.length - 1]).padEnd(7) +
      String(Math.round(med / n)).padEnd(16) + String(unfinished).padEnd(12) + deadlocks
    );
  });
});
