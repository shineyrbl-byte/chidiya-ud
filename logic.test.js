import test from 'node:test'; import assert from 'node:assert/strict'; import * as L from './logic.js';
const play = (n, skill, max = 60) => { const g = L.newGame(n); for (let i = 0; i < 60000 && !g.end && g.n < max; i++) { L.step(g, 0.02); for (const p of g.p) { if (g.events.includes('call')) p.plan = Math.random() < skill[p.id] ? g.call.flies : !g.call.flies; L.press(g, p.id, g.stage === 'call' ? !(p.plan && g.t > 0.3) : true); } } return g; };
test('perfect players never lose a life', () => { const g = play(3, [1, 1, 1]); assert.ok(g.p.every((p) => p.lives === 3)); assert.ok(g.n >= 60); });
test('the careful player usually wins', () => { let w = 0; for (let i = 0; i < 60; i++) w += play(3, [0.97, 0.6, 0.6], 999).end.win === 0; assert.ok(w > 48, String(w)); });
test('nothing is called until every finger is down', () => { const g = L.newGame(2); L.press(g, 0, true); for (let i = 0; i < 500; i++) L.step(g, 0.02); assert.equal(g.n, 0); });
test('names are not repeated between the two lists', () => assert.equal(new Set(L.THINGS.map((t) => t[0])).size, L.THINGS.length));
