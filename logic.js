export const THINGS = [...'Chidiya,Kauwa,Tota,Kabootar,Mor,Machhar,Makkhi,Titli,Hawai jahaz,Helicopter,Patang,Cheel,Ullu,Chamgadar,Rocket,Drone,Madhumakkhi,Hans'.split(',').map((n) => [n, true]), ...'Gaay,Bhains,Haathi,Sher,Kursi,Chappal,Samosa,Gadha,Machhli,Saanp,Auto,Tractor,Bakri,Kachhua,Aloo,Principal,Scooter,Oont,Cooler,Takiya'.split(',').map((n) => [n, false])];
export const LIVES = 3, gap = (n) => Math.max(0.85, 2 - n * 0.045), WINDOW = (n) => Math.max(0.62, 1.15 - n * 0.02);
export const newGame = (n) => ({ p: Array.from({ length: n }, (_, id) => ({ id, lives: LIVES, down: false, up: false, good: 0 })), n: 0, t: 0, call: null, stage: 'wait', last: '', end: null, events: [] });
export const alive = (g) => g.p.filter((p) => p.lives > 0);
export function press(g, id, down) { const p = g.p[id]; if (!p || !p.lives) return; p.down = down; if (!down && g.stage === 'call') p.up = true; }
export function step(g, dt, rand = Math.random) {
  g.events = []; if (g.end) return g; const live = alive(g);
  if (g.stage === 'wait') { if (live.every((p) => p.down)) { g.t += dt; if (g.t > gap(g.n) * (0.55 + g.jit * 0.45 || 0.8)) { let c; do { const fly = rand() < 0.5; const l = THINGS.filter((x) => x[1] === fly); c = l[Math.floor(rand() * l.length)]; } while (c[0] === g.last); g.last = c[0]; g.call = { name: c[0], flies: c[1] }; g.stage = 'call'; g.t = 0; g.n++; for (const p of live) p.up = false; g.events.push('call'); } } else g.t = 0; return g; }
  if (g.stage === 'call') { g.t += dt; if (g.t >= WINDOW(g.n)) { g.out = []; for (const p of live) { if (p.up !== g.call.flies) { p.lives--; g.out.push(p.id); } else p.good++; } g.stage = 'judge'; g.t = 0; g.jit = rand(); g.events.push(g.out.length ? 'wrong' : 'right'); const l = alive(g); if (g.p.length > 1 ? l.length <= 1 : !l.length) g.end = { win: l[0]?.id ?? null }; } return g; }
  g.t += dt; if (g.t > (g.out.length ? 1.5 : 0.55)) { g.stage = 'wait'; g.t = 0; g.call = null; } return g;
}
