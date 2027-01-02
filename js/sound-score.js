/* What is heard, and when.
   Everybody on this stage is made of paper, and paper makes a noise when it moves. So nearly all of it is read from the cues themselves: a rustle for every foot that comes down, for whoever turns, bows, sits down or lifts an arm, for doors, and for scenery that slides. It follows the acting wherever that goes.
   The two tables hold only what the cues cannot tell: what goes on in the background, and single noises such as a blow, a letter or a shot. */
(() => {
  const KT = (window.KT ||= {}), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* The background, "from this second on"; two at once where there are two, "-" for silence. A scene that is not named here has none: a room is quiet.
     storm: driving snow. wind: snow, night, empty places. breeze: a late summer day. indoors: the winter wind outside the wall. candle, embers, stove, blaze: fire, by its size. rain. */
  const AMB = {
    b1: 'breeze', b3: 'wind', b4: 'candle', b5: 'candle', b6: 'breeze', b9: 'breeze', b9b: 'candle; 10.6 blaze; 44.2 candle', b7: 'candle', b11: 'breeze; 3.8 candle', b10: 'candle; 26.8 rain', b12: 'breeze; 3 stove', b13: 'breeze',
    d1u: '-; 14 breeze; 20.6 -', d1p: 'breeze; 14 -; 35.6 breeze', d1q: 'breeze; 7.2 wind; 14.2 breeze; 16.6 candle; 35 -; 46.4 breeze', d1d: '-; 11 breeze', d1e: 'breeze; 36.6 -; 57.2 breeze', d1k: 'breeze; 14.6 -; 27.8 breeze; 57.6 wind; 64 breeze', d1l: 'breeze; 12.4 embers; 46 breeze', d1m: 'wind; 14.4 candle; 23 breeze', d1n: 'breeze', d1i: '-; 5.4 candle', d1j: 'wind',
    d2a: 'breeze; 9.6 -', d2c: 'breeze', d2d: 'candle', d2e: 'breeze', d2f: '-; 17 stove; 41.2 -', d2h: 'breeze', d2i: '-; 10.8 breeze; 30.4 -', d2p: '-; 7 breeze; 33 -', d2q: '-; 2.6 wind; 18.4 breeze; 37.6 -',
    d2qb: 'blaze; 27.4 -; 37.2 blaze; 48.2 -', d2qc: 'wind; 36 -; 44 wind; 47.4 -', d2qd: '-; 21.2 breeze; 40.8 -; 44.6 wind; 51.2 -', d2qe: 'wind; 21.2 -; 43.2 wind; 51.2 -',
    d2r: 'wind', d2s: 'breeze; 13 wind; 41.4 -', d2t: '-; 6 breeze; 21 wind', x4: 'embers', d2u: '-; 2.4 candle; 19 blaze; 27.4 candle', d2v: 'wind', d2w: 'wind', d2x: 'wind', d2j: 'candle; 18 -; 34.6 breeze', d2k: 'breeze; 23.6 -', d2y: 'candle',
    x1: 'breeze; 13.8 candle; 24.6 breeze', x6: '-; 13.8 wind; 16.6 breeze; 29.6 wind; 44.6 -; 51.4 wind; 56.6 breeze', x7: 'breeze; 36.2 wind; 49.8 breeze', x2: 'candle; 4.4 -; 6.9 breeze', x3: 'candle; 30.4 -', x8: 'breeze; 9 -; 57.8 wind; 62.4 breeze',
    z1: 'candle; 28.6 -; 41.6 candle', z2: '-; 23 breeze; 47 wind; 57.6 candle', z3: 'candle; 15.2 -; 28.2 wind; 45.6 candle', z4: 'candle; 7 breeze; 27.6 wind; 40.4 breeze; 54.4 wind; 60.4 breeze', z5: 'candle; 24.6 -; 40.6 wind; 53.4 candle', z7: 'wind; 17 breeze; 23.2 wind; 29.4 breeze; 43.2 candle; 51.2 breeze', z6: 'blaze; 16.6 -; 19 candle; 31 -; 33.8 wind; 53.6 candle', d2l: 'candle',
    d3a: 'breeze', d3c: 'breeze; 6 candle; 30 breeze', d3d: 'breeze', d3e: 'breeze; 9.7 -; 16.6 candle', x5: 'breeze; 8 blaze', d3f: 'candle; 10.8 breeze', d3g: 'candle; 26.6 wind', d3h: 'stove; 11.8 -', // "not the slightest breath of wind" (VIII.4)
    d3i: 'breeze', d3j: 'candle', d3k: 'stove; 19.2 candle; 46 breeze', d3l: 'wind', d3n: 'candle; 11.2 -; 42 candle', d3m: 'candle; 9.4 breeze',
    m1: 'candle', m2: 'candle; 22.6 wind; 38.4 candle', m3: '-; 10.8 wind; 36.8 candle; 72.8 wind', m4: '-; 8.2 candle', m5: 'breeze', m6: 'candle; 40 -', m7: '-; 26.8 breeze; 36.2 -; 47 rain; 55.6 -', m8: '-; 41.4 wind; 54.8 -', m9: '-; 21.8 wind',
    g1: 'rain; 26 -', g2: '-; 18.4 wind', g3: 'breeze; 9.4 -', g4: 'wind; 10.8 candle; 55 wind', g5: 'candle',
    n1: '-; 20.2 wind; 51.6 breeze; 77 wind', n2: 'candle', n2b: 'wind; 48.6 candle; 65.6 wind', n4: '-; 14.6 blaze; 18 -; 21.6 candle; 31 -', n5: 'wind; 6 -', n6: 'candle; 41 wind', n7: 'storm; 10 indoors candle', n7b: 'indoors candle', n8: 'storm; 32.6 indoors candle; 46.4 storm', n9: 'indoors candle; 43.2 wind', n10: 'indoors candle; 84 wind candle', n10b: 'indoors candle; 57.4 -',
    t2: '-; 36.8 breeze; 58.4 -', t2b: '-; 17 wind; 31.6 -', t5: 'candle; 25.8 wind; 44.4 candle; 84.2 breeze; 94.8 candle; 105.4 breeze; 122.4 candle', t6: 'candle; 62.4 -; 70 candle; 77.8 -; 89.4 candle',
    e1: 'candle; 20.8 breeze; 28.6 -', e2: '-; 14 wind; 32.2 -', e3: '-; 96 breeze', e3b: 'breeze; 14.2 candle; 42.8 breeze; 60.4 candle; 78.4 breeze', e3c: 'breeze; 32.4 candle; 48 breeze', e4: 'breeze',
    f2: 'breeze; 37.6 candle', f3: 'candle; 10.2 -', f4: 'wind; 33.4 -', f5: 'candle; 17 -; 26.4 candle; 42.2 -; 48.4 candle; 67.4 wind',
  };

  /* Single noises: name@strength, then the seconds. "blow" and "lash" fall with the arm that comes down nearest to that second; "hit" is a blow exactly on it.
     The sharp ones: shot (a pistol), pop (a toy cannon), blade (of the guillotine), lash (a whip), rod (strokes behind a door), glass, crash (a vase), slam (a door), iron (a prison door), sword, nail, tear (a letter, a coat), ring (a hand bell), clank (a pestle), anvil (a smith at work), splash (water), chime (a small clock strikes). */
  const HIT = {
    b2: 'page@.7 10.4',
    b6: 'blow 1.95 2.6; blow@.8 6.6; rustle@.9 7.8',
    b7: 'sword@.8 17.34; sword@.4 19.2; slide@.6 9.6',
    b9b: 'tap@.6 9.3; tear 10.3; anvil@.8 24.2 25.1 26 26.9; clank@.5 28.9 29.3; hit@.5 41.3 42.4; sweep@.45 52.95 53.55 54.15 54.75 55.35 55.95 56.55 57.15',
    b10: 'page@.5 9.4; thunder 36.6',
    b14: 'tap@.6 4.5 6.9; knock 12.8 13.3 13.75 13.95 14.15',
    d1a: 'chime 19.95 20.3 20.66 21 21.36 21.7 22.06 22.4 22.76 23.1 23.46 23.8',
    d1r: 'tap@.5 14.55 14.8; stir@.5 15 17.2; slam@.7 28.42; tear@.9 30.5; rod@.5 42.95 43.7 45.3',
    d1s: 'splash@.8 32.2 33.5',
    d1u: 'sword@.5 3.6; hit@.7 5.8; fall@.6 6.15',
    d1q: 'stir@.5 23.4',
    d1d: 'blow@.6 9.45 9.95 10.45; blow@.9 16.85; fall@.7 17.2',
    d1e: 'blow 24.1; fall@.9 37.05',
    d1n: 'blow 8.65',
    d1h: 'blow 4.28; slam@.7 5.3; crash@.9 6.4; hit@.55 11.22 11.72 12.22',
    d1i: 'rustle@.7 19.72',
    d2c: 'tap@.8 3.45; hit@.5 5.35; tap@.8 6.7; hit@.45 8.45 9.45; hit@.5 15.3; tap@.7 16.25',
    d2d: 'page@.8 21.5',
    d2e: 'page@.6 5.35; crumple 13.85; hit@.4 15.71 16.55; page@.5 23.1',
    d2h: 'tap 1.8 24.6',
    d2qb: 'nail@.8 1 1.9 2.8; shot 33.9',
    d2qc: 'hit@.5 32.45',
    d2qd: 'stir@.5 22.5; open@.6 31; slide 40.9; blade 41.7',
    d2qe: 'lash@.6 10.7 11.9; lash@.65 12.9; lash@.7 13.7 14.38; lash@.8 14.96 15.46; lash@.9 26.4 29.2; lash 31.6; open@.6 45.5; lash@.7 47.2',
    d2qf: 'rod@.45 17; rod@.5 18.1; rod@.55 19; rod@.6 19.8 20.5; rod@.65 21.1 21.6; rod@.7 22; stir@.9 37.8; stir@.7 41.5', // "for a minute, for five minutes, more often and more savagely" (V.4)
    d2r: 'slam@.55 7.6', // they lock her in
    d2s: 'tap@.6 2.56',
    d2t: 'open@.8 20.9',
    x4: 'tap@.8 9.8; stir@.5 13 17.6',
    d2u: 'iron@.7 7.26',
    d2v: 'fall@.8 34.85 35.4; tap@.6 38.1',
    d2k: 'knock@.7 12 12.45; knock@.8 12.9 13.1 13.3',
    x6: 'tap@.8 9.6; thunder@1.2 29.98; fall@.8 32.85; tear@.8 37; stir@.5 45.2 49.6',
    x2: 'hit 1.3 2.2; shot 21.2; tap@.7 25.1',
    x3: 'blow@.9 12.2; tap 15.6; page@.7 32.4',
    x8: 'stir@.35 0.6; hit@.7 24.28 25.58; rustle@.8 28.1',
    z1: 'iron@.5 15.4; iron@.7 29.4; rustle@.5 47 49.8',
    z2: 'fall@.8 18.15',
    z4: 'open@.6 36',
    z5: 'open@.6 13.6 45',
    z7: 'shut@.5 34.45 38.25; tap 61.95',
    d3e: 'page@.7 36.65; glass@.9 48.55',
    x5: 'rustle@.6 4; fall@.7 9; tear@.5 23.05',
    d3f: 'page@.7 2',
    d3g: 'slide@.6 13.6 14.8; blow 22.95',
    d3h: 'shut@.7 0.4; clank@.5 9.55; knock@.9 39 39.6 40.05 40.3 40.55',
    d3i: 'blow 17.4; clank@.6 20.72',
    d3k: 'shut@.7 0.25; rustle@.5 29.05',
    d3l: 'lash@.5 1.65 8.5 23; hit@.35 35.16 36.6; page@.5 55.4',
    d3n: 'stir@.4 12.5',
    m1: 'blow@.4 38.6; shut@.8 70.65',
    m3: 'rustle@.5 40.2; knock@.6 47.1 47.45 47.8; page@.5 66.8',
    m6: 'knock@.7 40 40.6 41 41.25 41.5; blow@.8 22.57 23.27; hit@.7 82.3; rustle@.7 88',
    m7: 'hit@.5 12; blow@.9 18.85; tear@.6 31.2',
    m8: 'page@.6 62.6',
    m9: 'page@.5 0.6',
    g2: 'tap 29.2; slide@.7 31.7',
    g4: 'knock@.8 11.8; blow@.9 32.62 33.12; blow 36.5',
    g5: 'open@.6 20.4; hit@.6 36.8 37.3',
    n1: 'tap@.6 6.32 75.35; blow@.5 73.6',
    n2: 'tap@.6 54.9; pop 58.2',
    n2b: 'rustle@.7 74.15',
    n3: 'tap@.6 11.6 13.75; page 63; page@.7 67.2',
    n4: 'stir@.5 22.6; slam 72.48',
    n6: 'tear 57',
    n7: 'knock 11.3 11.7; blow@.9 30.62; blow@.6 47; tap 50.85; page@.8 58.3 60.4',
    n7b: 'tap@.7 5.3; rustle@.6 7.4; knock@.45 27.12 27.42 27.68 27.82 27.96; open@.6 28.5; blow 39.2 40.05; blow@.9 40.75 62.75; page@.9 45.8',
    n8: 'tap 8.85; knock 17.7 18.2 18.7',
    n9: 'shut@.7 9.6',
    n10: 'tap@.6 60.9; glass@.8 81.86; knock@.6 85 85.4 85.8; knock@.8 86.8 87.2 87.6; knock 88.6 89 89.4; knock@.45 92 92.4 94 94.4',
    n10b: 'tap@.5 47.1; rustle@.5 61.2 72.4',
    t1: 'stir@.6 0.6 39 73; stir@.5 15 87.2',
    t1b: 'stir@.5 30.8 67.5; stir@.7 41; stir@.6 86',
    t2: 'stir@.5 9.2; stir@.6 23',
    t2b: 'stir@.7 41.8 82.6; stir@.5 101.8',
    t3: 'stir@.6 63.8; stir@.9 97.2; stir@.7 101.5',
    t4: 'stir@.5 3 44; stir@.7 83.5 90; stir@.8 97.4; page@.5 22.4 29.3; page@.6 39.4',
    t5: 'stir@.5 49.8; stir 95; ring@.7 95.8; stir@.8 98.4 123; stir@.7 127; page@.7 66.9',
    t6: 'stir@.5 2.6 43; ring@.6 54.1; stir@.7 70.2; stir@.9 90; rustle@.6 29.6',
    e2: 'page@.6 19.8',
    e3: 'bell@.8 100.9',
    e3b: 'bell 44.6; bell@.8 50.8; bell@.6 57; tap 38.9 82.8; tap@.6 63; shut@.8 76.3; tap@.5 86.2 87.6',
    e3c: 'rustle@.7 8.6; tap@.6 13.75',
    e4: 'stir@.6 56.2 72',
    f2: 'lash@.5 14.1; rustle@.6 66.9',
    f3: 'page@.6 22.5 74.5',
    f4: 'page@.6 14.6',
    f5: 'tap@.5 4.05; slide@.7 8.6; rustle@.4 26.2; tap@.6 38',
  };

  /* ---------- read from the cues ---------- */
  const DOOR = /door|gate$|leaf[AB]|^leaf[LR]|case[LR]$|pane|sash|shut|cover$|roomD$/, DRAPE = /cur[LRAB]$|port[LR]$|^cdrape|^vheav/, AIR = /sky|dawn|morning|day$|glow|sun|moon|light|night|dark|void|black|fog|mist|smoke|star|ray|beam|cloud|breath|floor|ember|flame|glory|bits/;
  const SHEETS = /^(notes|letter|paper|envelope|form|wire|issue|open|cards?|packB?|own|note|sheet|sheetsB|gospel|bigBook|volume|accounts|pamphlet|packet|steno|parcel|roll|fold)$/;
  const of = (o, k) => o[k] || 0, ARMS = ['armF', 'foreF', 'armB', 'foreB'], rigs = {}, rig = who => rigs[who = who.split('#')[0]] ??= KT.CAST?.[who]?.().rig || 'coat';

  function read(id) { // everything one hears in a scene: [second, name, strength, side, how long it lasts, how fast it is played]; the last two only where they matter
    const c = KT.CUES[id], own = [], blows = [], steps = [], walks = [], small = [], big = []; if (!c) return own;
    const people = c.cast.filter(a => !a.pin && !a.carry && !/^insect/.test(a.who)), back = Math.min(0, Math.max(-9, ...people.map(a => a.z || 0)) + 3.8) * 0.8, tall = 1.2 * Math.pow(clamp(Math.max(0, ...people.map(a => a.size || 1.2)), 0.6, 1.2) / 1.2, 0.7); // an insect makes no noise, nor does who is carried in somebody's arms. Where everybody is small and far back, the ear goes nearer to them
    const place = (t, x, z) => { const [cx, zoom] = sight(c, t), W = 7.4 / zoom * (1 - z * 0.03); return [clamp(1 + (z - back) * 0.055, 0.3, 1.1) * clamp(1 - (Math.abs(x - cx) - W) / 2.5, 0, 1), clamp((x - cx) / W, -1, 1) * 0.6]; }; // fainter in the depth, and past the edge of what is seen
    const add = (list, t, name, v, x = 0, z = 0, more) => { const [k, side] = place(t, x, z); if (t > 0.05 && t < c.length - 0.05 && k * v > 0.1) list.push({ t, name, v: v * k, side, ...more }); };
    for (const a of people) figure(a, tall, { add, blows, steps, walks, small, big });
    for (const [a, b, who, part, whom] of c.touch || []) { // a hand is laid on somebody, or strikes him
      const f = part !== 'lips' && c.cast.find(q => q.who === who); if (!f || hidden(f, a)) continue; const [x, z] = where(f, a);
      if (b - a < 0.45) blows.push([(a + b) / 2, x, z]); else add(small, a, 'arm', whom ? 0.75 : 0.5, x, z, { who });
    }
    scenery(c, (...e) => add(big, ...e));
    const hits = HIT[id] || [], falls = h => h[1] === 'blow' || h[1] === 'lash', M = match(hits.filter(falls).map(h => h[0]), blows.sort((p, q) => p[0] - q[0]));
    let n = 0; for (const h of hits) { const [t, name, v] = h, b = falls(h) ? M[n++] : null, [k, side] = b ? place(...b) : [1, 0]; own.push({ t: b ? b[0] : t, name: name === 'hit' ? 'blow' : name, v: name === 'blow' ? v * Math.max(0.5, k) : v, side }); }
    return calm(own, big, steps, walks, small).map(e => { const r = [e.t, e.name, e.v, e.side]; if (e.long || e.speed) r.push(e.long || 0); if (e.speed) r.push(e.speed); return r; });
  }
  function sight(c, t) { // where the audience is looking: [x, zoom]
    const m = c.cam; if (!m) return [0, 1]; const p = m.path || [[m.over[0], ...m.from], [m.over[1], ...m.to]]; let i = 1; while (i < p.length - 1 && p[i][0] < t) i++;
    const a = p[i - 1], b = p[i] || a, k = b[0] > a[0] ? clamp((t - a[0]) / (b[0] - a[0]), 0, 1) : 1; return [a[1] + (b[1] - a[1]) * k, Math.max(0.8, a[3] + (b[3] - a[3]) * k || 1)];
  }
  function match(T, B) { // the written seconds and the arms that come down, paired in order; at most a second apart
    const n = T.length, m = B.length, C = Array.from({ length: n + 1 }, () => new Float64Array(m + 1)), W = Array.from({ length: n + 1 }, () => []);
    for (let i = 1; i <= n; i++) { C[i][0] = i * 1.5; for (let j = 1; j <= m; j++) { const d = Math.abs(T[i - 1] - B[j - 1][0]), o = [C[i - 1][j] + 1.5, C[i][j - 1], d < 1 ? C[i - 1][j - 1] + d : 1e9], k = o.indexOf(Math.min(...o)); C[i][j] = o[k]; W[i][j] = k; } }
    const out = []; for (let i = n, j = m; i > 0;) { const k = j ? W[i][j] : 0; if (k === 1) { j--; continue; } out[--i] = k === 2 ? B[--j] : null; } return out;
  }
  const inside = (spans, t) => { for (let i = 0; i < (spans || []).length; i += 2) if (t >= spans[i] && t <= (spans[i + 1] ?? 1e6)) return true; return false; };
  const hidden = (a, t) => a.on && !inside(a.on, t) || inside(a.quiet, t); // not on the stage, or behind a door
  const spot = (a, p) => [(a.x || 0) + of(p, 'x') / 100 * a.size * (a.face || 1), (a.z || 0) + of(p, 'z')], where = (a, t) => spot(a, (a.play.findLast?.(k => k[0] <= t) || a.play.find(k => k[0] >= t) || a.play[0])[1]);

  /* One person. When his feet come down is known from their plan (feet.js). For the rest every key of his part is compared with the one before: does he turn, bow, sit down, fall, move his arms, or is he moved along? */
  function figure(a, tall, { add, blows, steps, walks, small, big }) {
    const P = a.play, s = a.size, kind = rig(a.who), beast = kind === 'beast' || kind === 'dog', gown = kind === 'robe', weight = clamp(Math.pow(s / tall, 1.1), 0.58, 1.12), pitch = +clamp(Math.pow(1.2 / s, 0.35), 0.86, 1.18).toFixed(3); // a child is light, and his paper small
    const seen = (t, p) => !hidden(a, t) && of(p, 'y') > -1500 && (a.y || 0) + of(p, 'y') / 100 * s < 8.5, face = p => ((p.turn ?? 1) < 0 ? -1 : 1);
    const apart = p => of(p, 'thF') - of(p, 'thB'), spread = p => Math.abs(apart(p)) >= 12 && of(p, 'shF') > -30 && of(p, 'shB') > -30 && Math.abs(of(p, 'y')) < 40; // all feet on the ground, one before the other
    const up = p => Math.abs(of(p, 'y')) > 40 || Math.abs(of(p, 'lean')) > 40 ? '' : ['FB', 'BF'].find(([h, o]) => of(p, 'sh' + h) < -20 && of(p, 'th' + h) > 4 && of(p, 'th' + h) < 60 && of(p, 'sh' + o) > -24)?.[0] || ''; // which leg is lifted, while the other bears him
    let walk = null, feet = 0, from = spot(a, P[0][1]), lead = 0, moved = -9, last = -9, tired = 0, glide = null, here = seen(...P[0]);
    const tread = (t, t0, foot, len, near, x, z) => { // t0: when it was lifted; foot: 1 walking, 2 running, 0 only put somewhere else; len: how far it came
      if (!walk || t - walk.end > 1.1) walks.push(walk = { from: 1e9, to: -1, end: t, force: 0, feet: [], x }); walk.end = t;
      const name = foot === 2 ? 'run' : gown || len < 0.45 ? 'sweep' : 'step', v = (foot ? 0.46 + 0.38 * Math.min(1.5, len) : 0.24 + 0.4 * Math.min(1, len)) * (near ? 1 : 0.74) * weight * (kind === 'dog' ? 0.5 : 1); // a long step is louder than a short one, and one foot heavier than the other
      const n = steps.length; add(steps, t, name, v, x, z, { walk, ...(pitch !== 1 && { speed: pitch }) });
      if (steps.length > n) { const f = steps[n].v / (near ? 1 : 0.74); if (foot) walk.feet.push([t, f]); walk.force = Math.max(walk.force, f); walk.from = Math.min(walk.from, t0); walk.to = t; walk.x = x; } // a walk lasts for as long as it is heard, and not while he is still outside
    };
    const known = KT.tread?.(a), plan = beast ? null : known, falls = known ? known.falls : []; falls.forEach(([t, foot, far, h], i) => { const k = P.findLast?.(k => k[0] <= t) || P.find(k => k[0] >= t) || P[0]; if (seen(t, k[1])) tread(t, Math.max(t - 0.45, i ? falls[i - 1][0] : -9), foot === 3 ? 2 : foot, foot === 3 ? 1 : far * s, h === 'F', ...spot(a, k[1])); });
    for (let i = 1; i < P.length; i++) {
      const [t0, p] = P[i - 1], [t1, q, flow, mark, way] = P[i], D = t1 - t0, [x, z] = spot(a, q), before = here; here = seen(t1, q); if (D < 0.02) continue; if (!here || !before) { from = [x, z]; walk = glide = null; continue; }
      if (known && (mark !== undefined || way?.n)) { from = [x, z]; continue; } // on his way
      /* a foot of somebody without a plan. Where the cue marks it, there it is. If not, it is a lifted leg that is put down; with a horse, a dog or somebody who only treads on the spot, the change of the foremost leg */
      const leg = beast || plan ? '' : up(p), on = beast || plan ? '' : up(q), side = Math.sign(apart(q)), landed = leg && on !== leg && D < 0.6 && of(q, 'sh' + leg) > of(p, 'sh' + leg) + 10 && Math.abs(of(q, 'y')) < 40, other = !known?.hauls && spread(q) && side !== lead && (beast || !a.ride && D < 0.9 && t1 - moved < 1.3 && moved > 0);
      const foot = plan ? 0 : mark || (flow ? 0 : landed ? (of(p, 'sh' + leg) < -70 ? 2 : 1) : other ? (beast && D < 0.3 ? 2 : 1) : 0); if (spread(q)) { if (!mark && side !== lead) moved = t1; lead = side; }
      if (foot) {
        const far = Math.hypot(x - from[0], z - from[1]); from = [x, z]; tread(t1, t0, foot, far < 0.05 || far > 4 ? 0.9 : far, ++feet % 2, x, z); continue;
      }
      if (on && !flow) continue; if (!flow) from = [x, z]; // in the middle of a step
      const dy = of(q, 'y') - of(p, 'y'), dt = of(q, 'torso') - of(p, 'torso') + of(q, 'lean') - of(p, 'lean'), [x0] = spot(a, p), far = Math.abs(x - x0), mid = (t0 + t1) / 2;
      if (D <= 0.42) for (const h of 'FB') if (of(p, 'arm' + h) >= 115 && of(q, 'arm' + h) >= 30 && of(q, 'arm' + h) <= 112 && of(p, 'arm' + h) - of(q, 'arm' + h) + 0.6 * (of(p, 'fore' + h) - of(q, 'fore' + h)) > 75) blows.push([t1, x, z]);
      if (Math.abs(dy) > 400) { add(big, mid - 0.2, 'slide', 0.6, x, z); continue; } // let down from above, or drawn up
      if (D < 0.95 && of(q, 'y') > -180 && (of(q, 'y') < -135 && dy < -45 || D < 0.6 && dy < -140 || D < 0.45 && dy < -80 && dt < -34)) { add(big, t0 + D * 0.85, 'fall', 0.8 * weight, x, z); last = t1; continue; }
      if (far >= 0.5 && !a.ride && (plan ? !falls.some(f => f[0] > t0 && f[0] < t1 + 0.12) : !flow || !walk || t0 - walk.end > 0.5)) { // moved along without a step: drawn, pushed, carried, or sliding
        if (glide && t0 - glide.end < 0.3) glide.long += t1 - glide.end; else { const n = small.length; add(small, t0 + 0.1, 'brush', (flow ? 0.45 : 0.7) * weight * clamp(far / D / 2, 0.6, 1.2), x, z, { who: a.who, long: D }); glide = small.length > n ? small[n] : null; } if (glide) glide.end = t1; continue;
      }
      if (flow || D < 0.045 || D > 4) continue;
      /* the rest of him: how much of the paper bends, and how quickly */
      const turns = face(q) !== face(p), arms = ARMS.reduce((m, j) => m + Math.abs(of(q, j) - of(p, j)), 0), body = Math.abs(dt) / 75 + Math.abs(dy) / 85 + (turns ? 0.6 : 0), much = body + arms / 480; if (much < 0.17) continue;
      tired = Math.max(0, tired - (t1 - Math.max(0, last)) * 0.14); const v = clamp(0.3 + 0.5 * much, 0.3, 1) * clamp(1.25 - 0.32 * D, 0.35, 1) * weight / (1 + tired), t = body > 0.35 && Math.abs(dy) > 30 ? t0 + D * 0.7 : mid; // who does the same thing again and again is soon hardly heard
      if (t - last < 0.42 && body < 0.5) continue; if (v * (body > 0.35 ? 1 : 0.8) > 0.2) { add(small, t, body > 0.35 ? (gown && turns ? 'sweep' : 'rustle') : 'arm', v, x, z, { who: a.who, ...(pitch !== 1 && { speed: pitch }) }); last = t; tired += 0.22; }
    }
    for (const k in a.when || {}) if (SHEETS.test(k)) for (const t of [].concat(a.when[k])) { const q = (P.find(e => e[0] >= t) || P[P.length - 1])[1]; if (seen(t, q)) add(big, t, 'page', 0.6, ...spot(a, q)); }
  }

  /* What stands on the stage: doors, curtains, and whatever slides in, is let down or folds away. It is bigger than a person, and louder. */
  function scenery(c, add) {
    const fly = [], roll = [];
    for (const id in c.moves || {}) {
      const K = c.moves[id], ajar = Math.abs(K[0][1].w ?? 1) <= 0.12; // this door is shut when it is seen edge on
      for (let i = 1; i < K.length; i++) {
        const [t0, a] = K[i - 1], [t1, b] = K[i], D = t1 - t0; if (D < 0.045) continue;
        const w0 = a.w ?? 1, w1 = b.w ?? 1, dy = of(b, 'y') - of(a, 'y'), far = Math.hypot(of(b, 'x') - of(a, 'x'), dy);
        if (Math.abs(of(a, 'x')) < 15 && Math.abs(of(a, 'y')) < 15 && Math.abs(w1 - w0) > 0.1) {
          if (DRAPE.test(id)) add(t0 + 0.1, 'slide', 0.75, of(b, 'x'), -3);
          else if (w0 * w1 < 0 && !/shut/.test(id)) add((t0 + t1) / 2, 'rustle', 0.6, 0, -2);
          else if (DOOR.test(id)) { const k = clamp(Math.abs(w1 - w0) / 0.8, 0.4, 1); if (Math.abs(w1) < Math.abs(w0) !== ajar) add(t0 + 0.1, 'open', 0.8 * k, 0, -1.5); else add(t1, 'shut', (ajar || w1 > 0.9 ? 0.8 : 0.45) * k * (D < 0.2 ? 1.25 : 1), 0, -1.5); } // it opens; or it falls shut at the end
        }
        if (far > 1.6 && D > 0.3 && D < 3.6 && !(AIR.test(id) && far < 11) && Math.abs(of(b, 'x')) < 40) fly.push([t0, t1, id, (of(a, 'x') + of(b, 'x')) / 2, dy, b]);
        else if (far > 2.5 && D >= 3.6 && !AIR.test(id) && Math.min(Math.abs(of(a, 'x')), Math.abs(of(b, 'x'))) < 12) roll.push([t0, t1, far / D]);
      }
    }
    let next = -9, since = 0; roll.sort((p, q) => p[0] - q[0]);
    for (const [t0, t1] of roll) for (let t = Math.max(next, t0 + 0.2); t < t1 - 1; t = next) { // a road or a coach that goes by, for as long as it does: one brush for all its pieces together, running into the next, so that it does not come and go like breath. The longer it lasts, the fainter it is
      if (t > next) since = t; const G = roll.filter(r => r[0] < t && r[1] > t + 1), k = (t * 7.3) % 1; add(t, 'brush', clamp(Math.max(...G.map(r => r[2])) / 3.4, 0.27, 0.54) * (0.94 + 0.06 * G.length) * (0.85 + 0.15 * k) * Math.max(0.45, 1 - (t - since) * 0.1), 0, -2, { long: Math.min(2.2, t1 - t), slow: 1 }); next = t + 1.1 + 0.45 * k;
    }
    fly.sort((p, q) => p[0] - q[0]);
    for (let i = 0, j; i < fly.length; i = j) {
      const [t0, t1] = fly[i]; j = i; while (j < fly.length && fly[j][0] - t0 < 0.45) j++; const G = fly.slice(i, j), solid = G.filter(g => !AIR.test(g[2]));
      if (G.length >= 4) add(t0 + 0.05, 'haul', clamp(0.7 + G.length * 0.03, 0.75, 1), 0, 0, { long: t1 - t0 + 0.2 }); // a whole room, as long as it moves
      else if (solid.length) { add(t0 + 0.15, 'slide', 0.6 + 0.1 * solid.length, clamp(solid[0][3], -6, 6), -1); for (const g of solid) if (g[4] < -1.5 && Math.abs(of(g[5], 'y')) < 0.5 && g[1] - g[0] < 2) add(g[1], 'tap', 0.75, clamp(g[3], -6, 6), -1); }
    }
  }

  /* Who is heard. Not a wall of noise: the ear is to follow the one who matters.
     Of several people who walk at the same time the foremost is heard clearly, and the next ones more and more faintly. Five or more are the soft shuffle of many sheets, with two or three pairs of feet in it. Of the small noises that come together the louder ones are kept, and round a sharp noise everything else holds its breath. */
  const NEXT = [1, 0.58, 0.36, 0.23], MANY = [0.8, 0.38, 0.23], CLEAR = { shot: [0.5, 2.4], blade: [0.7, 1.6], pop: [0.3, 0.9], slam: [0.3, 0.9], glass: [0.3, 0.8], crash: [0.3, 0.7], iron: [0.3, 0.8], lash: [0.35, 0.4], rod: [0.15, 0.25], thunder: [0.2, 1.2], sword: [0.2, 0.5], tear: [0.15, 0.5], anvil: [0.15, 0.4], splash: [0.3, 0.8] }; // seconds before it and after it
  const ROOM = { fall: 0.4, shut: 0.6, open: 0.8, haul: 2, page: 0.6, slide: 1, tap: 0.4, rustle: 0.5, brush: 0 }, RANK = { fall: 7, haul: 6, shut: 5, open: 4, page: 3, slide: 2, tap: 2, rustle: 1, brush: 0 };
  const shelf = (list = []) => { // noises, kept by their second, so that one need not look at all of them to know how many are less than w seconds away
    const B = new Map(), put = e => { const k = Math.floor(e.t); if (B.has(k)) B.get(k).push(e); else B.set(k, [e]); }; list.forEach(put);
    return { put, near: (t, w) => { let n = 0; for (let k = Math.floor(t - w); k <= t + w; k++) for (const o of B.get(k) || []) if (Math.abs(o.t - t) < w) n++; return n; } };
  };
  function calm(own, big, steps, walks, small) {
    const out = own.slice(), free = e => own.every(o => { const c = CLEAR[o.name]; return !c || e.t < o.t - c[0] * (e.long ? 2 : 1) || e.t > o.t + c[1]; });
    big.sort((p, q) => RANK[q.name] - RANK[p.name] || q.v - p.v || p.t - q.t); for (const e of big) if (free(e) && out.every(o => o.name === 'stir' || Math.abs(o.t - e.t) >= Math.min(ROOM[e.name], ROOM[o.name] ?? 0.3))) out.push(e);
    const moving = out.filter(e => e.name === 'haul'), crowd = walks.filter(w => w.force > 0.12).sort((p, q) => q.force - p.force), busy = t => crowd.filter(w => w.from - 0.2 < t && w.to + 0.2 > t), rank = (w, B) => B.indexOf(w), many = B => B.filter(w => w.feet.length).length > 4; // the foremost first; who only shifts his feet does not make a crowd
    const feet = steps.filter(free).map(e => { const B = busy(e.t), n = rank(e.walk, B); return { ...e, n, v: e.v * ((many(B) ? MANY : NEXT)[n] ?? 0) * (moving.some(h => e.t > h.t - 0.1 && e.t < h.t + h.long) ? 0.7 : 1) }; }).sort((p, q) => p.n - q.n || p.t - q.t), heard = shelf();
    for (const e of feet) if (e.v > 0.13 && (!e.n || e.t > 1.2 && !heard.near(e.t, 0.11) && heard.near(e.t, 0.5) < 5)) { heard.put(e); out.push(e); } // two feet at once are one noise
    const under = shelf(); for (const w of crowd) if (free({ t: w.from }) && w.to - w.from > 0.6 && !rank(w, busy((w.from + w.to) / 2))) for (let t = w.from; t < w.to - 0.3; t += 1.25) { const f = Math.max(0, ...w.feet.filter(q => q[0] > t - 0.2 && q[0] < t + 1.2).map(q => q[1])); if (f > 0.3 && !under.near(t, 0.9)) { const e = { t, name: 'walk', v: f * 0.65, side: clamp(w.x / 8, -0.6, 0.6), long: clamp(w.to - t + 0.2, 0.6, 1.6) }; under.put(e); out.push(e); } } // under the steps of the foremost the rest of his paper rustles softly on
    const end = Math.max(0, ...crowd.map(w => w.to)); for (let t = 0.8; t < end; t += 0.2) { const B = busy(t); if (many(B) && free({ t }) && !own.some(o => o.name === 'stir' && Math.abs(o.t - t) < 1.2)) { out.push({ t, name: 'stir', v: clamp(0.3 + B.length * 0.025, 0.4, 0.65) * clamp(Math.max(...B.map(w => w.force)) * 1.5, 0.5, 1), side: 0 }); t += 1.4; } }
    for (let i = out.length; i--;) if (out[i].slow && busy(out[i].t + 0.8).length) out.splice(i, 1); // the road goes by under the feet of those who walk on it, and they are heard already
    small.sort((p, q) => q.v - p.v || p.t - q.t); const kept = shelf(), solid = shelf(out.filter(o => !o.walk && o.name !== 'walk' && o.name !== 'stir'));
    for (const e of small) if (e.t > 1 && !kept.near(e.t, 0.17) && !solid.near(e.t, 0.25) && kept.near(e.t, 0.5) + heard.near(e.t, 0.5) < 4 && free(e) && !moving.some(h => e.t > h.t - 0.1 && e.t < h.t + h.long * 0.8 && e.v < 0.6)) { kept.put(e); out.push(e); }
    return out.sort((p, q) => p.t - q.t);
  }

  /* ---------- the tables, unpacked ---------- */
  for (const id in HIT) HIT[id] = HIT[id].split(';').flatMap(s => { const [head, ...T] = s.trim().split(' '), [name, v] = head.split('@'); return T.map(t => [+t, name, +(v || 1)]); }).sort((a, b) => a[0] - b[0]);
  for (const id in AMB) AMB[id] = AMB[id].split(';').map(s => { const m = /^([\d.]+ )?(.*)$/.exec(s.trim()); return [+(m[1] || 0), m[2] === '-' ? '' : m[2]]; });
  const bedAt = (id, t) => { let b = ''; for (const [at, names] of AMB[id] || []) if (t >= at) b = names; return b; };
  const known = new Map(), events = id => { if (!known.has(id)) known.set(id, read(id)); return known.get(id); };
  KT.Score = { AMB, HIT, bedAt, events };
})();
