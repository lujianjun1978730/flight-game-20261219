// LANTERN LINE flight model, rewritten for the resubmission:
// pitch/roll/throttle handling, stall behaviour, storm gusts, lightning
// strikes that wound one airframe surface at a time, gate scoring, and
// the soft-versus-hard arrival judgement at the water.
import { AIRCRAFT, SORTIES } from './data.js';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Small deterministic generator so a seed always lays the same gates.
export function rng(seed) {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function newCareer() {
  return {
    credits: 300, sortie: 0, aircraft: 0, refits: [], feats: [],
    score: 0, done: false,
    log: ['Lantern Line office: twelve sorties on the board.'],
  };
}

const has = (career, refit) => career.refits.includes(refit);

export function startSortie(career, seed = 7) {
  const sortie = SORTIES[career.sortie];
  const aircraft = AIRCRAFT[career.aircraft];
  const roll = rng(seed + career.sortie * 131);
  const gates = [];
  for (let i = 0; i < sortie.rings; i++) {
    gates.push({
      d: (i + 1) * (sortie.dist / (sortie.rings + 1)),
      x: (roll() - .5) * 1.1,
      y: .35 + roll() * .45,
      hit: false, missed: false,
    });
  }
  return {
    sortie, aircraft, gates, seed,
    dist: 0, x: 0, y: .55, pitch: 0, roll: 0,
    throttle: .62, speed: 110, alt: 420,
    fuel: aircraft.fuel + (has(career, 0) ? 18 : 0),
    hull: aircraft.hull + (has(career, 1) ? 20 : 0),
    dmg: { wing: 0, engine: 0, hull: 0, tail: 0 },
    wind: sortie.wind * (has(career, 7) ? .5 : 1),
    gust: 0, time: 0, score: 0, flash: 0, events: [],
    dropped: false, landed: false, crashed: false,
    finished: false, diverted: false,
  };
}

function readControls(st, keys, dt) {
  const agility = st.aircraft.agility;
  if (keys.ArrowUp || keys.KeyW) st.pitch = clamp(st.pitch + dt * 1.6, -1, 1);
  if (keys.ArrowDown || keys.KeyS) st.pitch = clamp(st.pitch - dt * 1.6, -1, 1);
  if (keys.ArrowLeft || keys.KeyA) st.roll = clamp(st.roll - dt * 2.2 * agility, -1, 1);
  if (keys.ArrowRight || keys.KeyD) st.roll = clamp(st.roll + dt * 2.2 * agility, -1, 1);
  if (keys.ShiftLeft) st.throttle = clamp(st.throttle + dt * .5, 0, 1);
  if (keys.ControlLeft) st.throttle = clamp(st.throttle - dt * .5, 0, 1);
  st.pitch *= Math.pow(.35, dt);
  st.roll *= Math.pow(.5, dt);
}

function burnFuel(st, dt, career) {
  const sip = has(career, 11) ? .82 : 1;
  st.fuel -= dt * (.55 + st.throttle * 1.15) * sip;
  if (st.fuel > 0) return;
  st.fuel = 0;
  st.throttle = 0;
  if (!st.events.includes('bingo')) {
    st.events.push('bingo');
    st.log = 'BINGO FUEL — divert or deadstick it home.';
  }
}

function maybeLightning(st, dt, career) {
  if (st.sortie.storm < 2 || Math.random() >= dt * .05) return;
  const surfaces = ['wing', 'engine', 'hull', 'tail'];
  const struck = surfaces[Math.floor(Math.random() * 4)];
  const wound = has(career, 8) ? 4 : 9;
  st.dmg[struck] += wound;
  st.hull -= wound;
  st.flash = 1;
  st.log = `Lightning strike — ${struck} damaged.`;
}

function judgeGates(st) {
  for (const gate of st.gates) {
    if (gate.hit || gate.missed || st.dist < gate.d) continue;
    const lined = Math.abs(st.x - gate.x) < .30 && Math.abs(st.y - gate.y) < .24;
    if (lined) {
      gate.hit = true;
      st.score += 100;
      st.log = 'Gate clean. The lantern line holds.';
    } else {
      gate.missed = true;
      st.score += 10;
      st.log = 'Gate missed — the wind took that one.';
    }
  }
}

function judgeArrival(st) {
  if (st.alt > 8) return;
  const gentle = st.speed < 105 && Math.abs(st.pitch) < .35;
  const nearHome = st.dist > st.sortie.dist * .82;
  if (gentle && nearHome) {
    st.landed = true;
    st.finished = true;
    st.log = 'Soft arrival. Mail delivered.';
  } else if (!gentle) {
    st.crashed = true;
    st.hull = 0;
    st.log = 'Hard arrival. The bay keeps the mail tonight.';
  } else {
    st.alt = 10;
  }
}

export function step(st, keys, dt, career) {
  if (st.finished || st.crashed) return st;
  st.time += dt;
  readControls(st, keys, dt);
  const stalled = st.speed < 62;
  const cruise = 46 + st.throttle * 118 * st.aircraft.speed;
  st.speed += (cruise - st.speed) * dt * .55 - (stalled ? 8 * dt : 0);
  st.alt += st.pitch * st.speed * dt * .55 - (stalled ? 46 * dt : 0);
  st.y = clamp(st.alt / 900, .06, .94);
  st.gust = Math.sin(st.time * .7 + st.seed) * st.wind * .006 * (1 + st.sortie.storm * .5);
  st.x = clamp(st.x + (st.roll * .55 + st.gust) * dt, -1.25, 1.25);
  st.dist += st.speed * dt * .62;
  burnFuel(st, dt, career);
  maybeLightning(st, dt, career);
  st.flash = Math.max(0, st.flash - dt * 3);
  judgeGates(st);
  judgeArrival(st);
  if (st.dist >= st.sortie.dist && !st.finished) {
    st.finished = true;
    st.landed = st.hull > 0;
    st.log = 'Sortie complete — over the home pier.';
  }
  if (st.hull <= 0) st.crashed = true;
  return st;
}

export function grade(st) {
  const gates = st.gates.filter(g => g.hit).length;
  const total = st.score + gates * 40 + Math.round(st.fuel) * 3
    + Math.round(st.hull) * 2 + (st.landed ? 250 : 0) - (st.crashed ? 400 : 0);
  const letter = st.crashed ? 'F'
    : total > 1500 ? 'S' : total > 1150 ? 'A'
    : total > 850 ? 'B' : total > 550 ? 'C' : 'D';
  const credits = st.crashed ? 40 : st.sortie.reward + Math.round(total / 8);
  return { gates, total, letter, credits };
}
