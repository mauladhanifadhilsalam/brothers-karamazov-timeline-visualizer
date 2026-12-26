/* Sound, off until asked for. Every noise is drawn in code as a short sample, like the pictures: nothing is downloaded. */
(() => {
  const KT = (window.KT ||= {}), AC = window.AudioContext || window.webkitAudioContext, SR = 22050, TAU = Math.PI * 2;

  /* Each maker returns a function of time (seconds) giving one sample. */
  const rnd = () => Math.random() * 2 - 1;
  const low = hz => { const a = 1 - Math.exp(-TAU * hz / SR); let y = 0; return x => y += (x - y) * a; };
  const high = hz => { const l = low(hz); return x => x - l(x); };
  const band = (a, b) => { const l = low(b), h = high(a); return x => h(l(x)); };
  const hit = (t, at, decay) => t < at ? 0 : Math.exp(-(t - at) * decay) * Math.min(1, (t - at) * 900);
  const thump = (f0, f1, d) => { const n = low(500); return (t, at) => { const q = t - at; return q < 0 ? 0 : (Math.sin(TAU * (f1 * q + (f0 - f1) / 26 * (1 - Math.exp(-26 * q)))) + n(rnd()) * 1.6 * Math.exp(-q * 45)) * Math.exp(-q * d); }; };
  const chain = (list, one) => t => { let y = 0; for (const [at, v] of list) if (t >= at && t < at + 1) y += one(t, at) * v; return y; };
  const spread = (n, sec, seed) => { const r = KT.seeded(seed); return Array.from({ length: n }, () => [r() * sec, 0.35 + r() * 0.65, r()]); };
  const chimes = (t, at, fs, decay) => { const q = t - at; if (q < 0 || q > 0.6) return 0; let y = 0; for (const f of fs) y += Math.sin(TAU * f * q) * Math.exp(-q * decay * (f / fs[0])); return y / fs.length * Math.min(1, q * 1200); };

  const ONCE = {
    thud: [0.7, () => { const a = thump(130, 46, 8); return t => a(t, 0) * 0.8; }],
    knock: [0.2, () => { const a = thump(420, 210, 34), b = band(500, 1800); return t => a(t, 0) * 0.5 + b(rnd()) * hit(t, 0, 90) * 1.2; }],
    slap: [0.25, () => { const b = band(700, 4200); return t => b(rnd()) * hit(t, 0, 42) * 1.3; }],
    slam: [0.6, () => { const a = thump(170, 70, 13), b = band(300, 2600); return t => a(t, 0) * 0.7 + b(rnd()) * hit(t, 0, 28) * 0.9; }],
    shot: [1.6, () => { const l = low(900), c = high(800); return t => l(rnd()) * hit(t, 0, 4.2) * 1.9 + c(rnd()) * hit(t, 0, 60) * 0.7; }],
    glass: [0.9, () => { const s = spread(16, 0.32, 5).map(([a, v, r]) => [a * a * 3, v, 2400 + r * 5200]), h = high(3000); return t => { let y = h(rnd()) * hit(t, 0, 50) * 0.6; for (const [a, v, f] of s) y += chimes(t, a, [f, f * 1.47], 16) * v * 0.34; return y; }; }],
    thunder: [4.4, () => { const l = low(150), m = low(600), c = high(500); return t => c(rnd()) * hit(t, 0, 22) * 0.6 + m(rnd()) * hit(t, 0.02, 5) * 1.3 + l(rnd()) * (hit(t, 0.1, 1.1) + 0.7 * hit(t, 0.9, 1.4) + 0.5 * hit(t, 1.9, 1.3)) * 3.4; }],
    rustle: [0.5, () => { const h = high(2600), e = spread(7, 0.36, 9); return t => { let k = 0; for (const [a, v] of e) k += hit(t, a, 38) * v; return h(rnd()) * k * 0.45; }; }],
    creak: [0.9, () => { let ph = 0; return t => { ph += (70 + 60 * Math.sin(t * 5) + 90 * t) / SR; const s = (ph % 1) < 0.1 ? 1 : 0; return s * 0.34 * Math.sin(t / 0.9 * Math.PI); }; }],
    scenery: [1.7, () => { const b = band(160, 1100), a = thump(260, 120, 26), n = [[0.92, 0.7], [1.1, 0.45], [1.24, 0.9]]; const k = chain(n, a); return t => b(rnd()) * 0.42 * Math.pow(Math.sin(Math.min(1, t / 1.3) * Math.PI), 2) * (0.75 + 0.25 * Math.sin(t * 46)) + k(t) * 0.5; }],
    curtain: [3, () => { const b = band(120, 1500); return t => b(rnd()) * 0.5 * Math.pow(Math.sin(Math.min(1, t / 2.8) * Math.PI), 1.4) * (0.7 + 0.3 * Math.sin(t * 13)); }],
    bell: [6.5, () => { const P = [[0.5, 0.5, 0.45], [1, 1, 0.62], [1.19, 0.55, 0.8], [1.5, 0.32, 0.95], [2, 0.45, 1.2], [2.51, 0.2, 1.6], [2.99, 0.14, 2], [4.07, 0.08, 2.8]].map(([r, a, d]) => [TAU * 174 * r, a, d]); return t => { let y = 0; for (const [w, a, d] of P) y += Math.sin(w * t) * a * Math.exp(-t * d); return y * 0.24 * Math.min(1, t * 260) * Math.min(1, (6.5 - t) * 2); }; }],
  };
  const LOOP = {
    wind: [9, 0.5, () => { const a = low(520), b = high(140); return t => b(a(rnd())) * (1.1 + 0.6 * Math.sin(TAU * t / 9) + 0.35 * Math.sin(TAU * t / 4.5 + 1)); }],
    rain: [5, 0.34, () => { const b = band(900, 6500), d = spread(90, 5, 3), p = high(1800); let i = 0; d.sort((x, y) => x[0] - y[0]); return t => { while (i < d.length - 1 && d[i + 1][0] < t) i++; return b(rnd()) * 0.42 + p(rnd()) * hit(t, d[i][0], 160) * 0.5 * d[i][1]; }; }],
    fire: [6, 0.5, () => { const l = low(210), c = band(900, 5000), d = spread(46, 6, 8).sort((x, y) => x[0] - y[0]); let i = 0; return t => { while (i < d.length - 1 && d[i + 1][0] < t) i++; return l(rnd()) * 0.9 + c(rnd()) * hit(t, d[i][0], 120 + d[i][2] * 160) * d[i][1] * 1.3; }; }],
    birds: [7, 0.16, () => { const d = spread(15, 6.6, 21); return t => { let y = 0; for (const [a, v, r] of d) { const q = t - a; if (q < 0 || q > 0.42) continue; const n = (q * (7 + r * 7)) % 1, f = 2600 + r * 1900 + Math.sin(n * Math.PI) * (500 + r * 700); y += Math.sin(TAU * f * q) * Math.pow(Math.sin(n * Math.PI), 2) * Math.sin(q / 0.42 * Math.PI) * v; } return y * 0.5; }; }],
    crickets: [5, 0.1, () => t => { const s = (x, f, rate, on) => { const n = (x * rate) % 1; return n < on ? Math.sin(TAU * f * x) * Math.pow(Math.sin(n / on * Math.PI), 2) * (0.6 + 0.4 * Math.sin(TAU * x * 31)) : 0; }; return s(t, 4150, 2.4, 0.5) * 0.5 + s(t + 0.17, 4480, 1.8, 0.45) * 0.35; }],
    drip: [7, 0.4, () => { const d = [[0.6, 0.9, 620], [2.9, 0.6, 780], [4.4, 1, 560], [6.1, 0.5, 830]]; return t => { let y = 0; for (const [a, v, f] of d) { const q = t - a; if (q > 0 && q < 0.4) y += Math.sin(TAU * (f * q + 900 * q * q)) * Math.exp(-q * 22) * v; } return y * 0.6; }; }],
    troika: [3.36, 0.4, () => { const J = [], H = []; for (let i = 0; i < 8; i++) { J.push([i * 0.42 + 0.01, 1]); if (i % 2 === 0) J.push([i * 0.42 + 0.18, 0.6]); H.push([i * 0.42, 0.9], [i * 0.42 + 0.13, 0.6], [i * 0.42 + 0.21, 0.75]); } const h = thump(150, 80, 30), hoof = chain(H, h); return t => { let y = 0; for (const [a, v] of J) if (t >= a && t < a + 0.3) y += chimes(t, a, [2350, 3120, 4080, 5300], 15) * v; return y * 0.42 + hoof(t) * 0.34; }; }],
    band: [7.2, 0.3, () => { // "fiddles and zithers" (VIII.8): a little dance tune of our own
      const B = 0.225, hz = n => 220 * Math.pow(2, n / 12), T = [12, 15, 19, 19, 17, 15, 14, 15, 17, 17, 20, 19, 17, 15, 14, null, 19, 19, 17, 15, 14, 15, 17, 14, 15, 12, 14, 11, 12, 12, 12, null], G = [0, -5, 0, -5, -7, 0, -5, -1, 0, -5, -1, -5, -7, -5, 0, 0];
      const pluck = (q, f, d) => (Math.sin(TAU * f * q) + 0.5 * Math.sin(TAU * f * 2 * q) * Math.exp(-q * 5) + 0.3 * Math.sin(TAU * f * 3 * q) * Math.exp(-q * 9)) * Math.exp(-q * d) * Math.min(1, q * 700), bow = (q, f, len) => { let y = 0; for (let h = 1; h < 6; h++) y += Math.sin(TAU * f * h * q + 0.05 * h * Math.sin(TAU * 5.6 * q)) / h; return y * Math.min(1, q * 26) * Math.min(1, Math.max(0, (len - q) * 22)); };
      return t => { const i = Math.floor(t / B) % 32, k = Math.floor(t / (2 * B)) % 16; let y = 0; for (const j of [i, i - 1]) if (j >= 0 && T[j] != null) y += pluck(t - Math.floor(t / B) * B + (i - j) * B, hz(T[j]), 7) * 0.5; if (T[i] != null) y += bow(t % B, hz(T[i]), B) * 0.2; y += pluck(t % (2 * B), hz(G[k] - 12), 5) * 0.55 + (Math.floor(t / B) % 2 ? pluck(t % B, hz(G[k]), 14) + pluck(t % B, hz(G[k] + 3), 14) : 0) * 0.2; return y * 0.5; };
    }],
    train: [2.8, 0.55, () => { const l = low(170), c = chain([[0.1, 1], [0.26, 0.7], [1.5, 1], [1.66, 0.7]], thump(230, 110, 24)); return t => l(rnd()) * 1.1 + c(t) * 0.42; }],
    press: [1.4, 0.5, () => { const a = chain([[0.05, 1], [0.7, 0.55]], thump(190, 62, 11)), b = band(300, 1600); return t => a(t) * 0.7 + b(rnd()) * 0.14 * Math.max(0, Math.sin(TAU * t / 1.4 - 1)); }],
    room: [6, 0.2, () => { const c = [[0.02, 1], [1.02, 0.7], [2.02, 1], [3.02, 0.7], [4.02, 1], [5.02, 0.7]], b = band(1400, 4200); return t => { let k = 0; for (const [a, v] of c) k += hit(t, a, 130) * v; return b(rnd()) * k * 0.55; }; }], // a clock
  };

  /* What is heard, and when. Times are seconds into the scene and follow the acting in the cues. */
  const AMB = { b1: 'crickets', b3: 'crickets', b10: 'rain', b12: 'fire', d1c: 'room', d1e: 'birds', d1j: 'crickets', d2a: 'birds', d2c: 'birds', d2f: 'room', d2h: 'birds', d2i: 'room', d2j: 'drip', d2k: 'crickets', d3a: 'birds', d3c: 'room', d3f: 'crickets', d3h: 'crickets', d3i: 'crickets', d3l: [[0, 'troika'], [37.6, 'crickets']], d3m: 'crickets', m1: [[61.2, 'band']], m2: [[0, 'band'], [22.6, 'wind'], [38.4, 'band'], [70.6, null], [84.4, 'band']], m4: [[3, 'room']], m3: 'room', m5: 'train', m8: 'wind', g1: 'room', g5: 'room', n1: 'wind', n5: 'drip', n6: 'wind', n7: 'room', n8: 'wind', n9: 'room', n10: 'wind', e1: 'room', e4: 'wind', f1: 'room', f2: 'birds', f3: 'press', f5: 'wind', x1: 'birds', x4: 'fire', x5: 'fire' }; // or [[from second, name], ...]
  const bedAt = (id, t) => { const a = AMB[id]; if (!Array.isArray(a)) return a || null; let b = null; for (const [at, name] of a) if (t >= at) b = name; return b; };
  const HIT = {
    b2: [[8.9, 'rustle', 0.5], [10.4, 'rustle', 0.7]], b4: [[4.7, 'bell', 0.6]], b6: [[1.95, 'slap'], [2.6, 'slap'], [6.6, 'slap', 0.8], [7.8, 'rustle', 0.6], [11.58, 'slam', 0.5]], b10: [[6.72, 'thunder']], d1a: [[0.2, 'bell', 0.6]], d1d: [[9.43, 'thud'], [9.93, 'thud'], [10.43, 'thud'], [16.85, 'thud', 0.7]], d1h: [[1.95, 'slam', 0.45], [4.28, 'slap'], [4.72, 'thud'], [5.28, 'slam'], [6.4, 'glass'], [10.7, 'thud'], [11.22, 'thud', 0.5], [11.72, 'thud', 0.5], [12.22, 'thud', 0.5]],
    d2c: [[3.45, 'knock', 0.5], [4.45, 'thud', 0.3], [5.35, 'thud', 0.5], [6.65, 'knock', 0.7], [6.75, 'thud', 0.4], [6.85, 'knock', 0.4], [8.45, 'thud', 0.5], [9.45, 'thud', 0.6], [9.55, 'knock', 0.4], [15.3, 'thud', 0.6], [16.25, 'knock', 0.6]], d2l: [[24.8, 'bell'], [28.6, 'bell', 0.7]], d3b: [[1.75, 'thud', 0.7], [2.1, 'thud', 0.8], [2.45, 'thud', 0.8], [2.85, 'thud']], d3c: [[0.3, 'bell', 0.6], [15.55, 'slam', 0.8], [34.4, 'thud', 0.7], [37.1, 'bell', 0.7]], d3h: [[0.45, 'slam', 0.6], [8.8, 'creak', 0.7], [9.55, 'rustle', 0.5], [39, 'knock', 0.8], [39.6, 'knock', 0.8], [40.05, 'knock', 0.8], [40.3, 'knock', 0.8], [40.55, 'knock', 0.8], [42.1, 'creak', 0.8]], d3i: [[0.65, 'creak', 0.8], [17.42, 'thud', 0.8], [17.95, 'thud'], [20.72, 'thud', 0.4]],
    m1: [[9.9, 'rustle', 0.5], [20.3, 'glass', 0.35], [22.3, 'glass', 0.4], [24.1, 'glass', 0.4], [28.2, 'thud', 0.6], [38.4, 'slap', 0.8], [40.5, 'creak', 0.7], [47, 'rustle', 0.4], [70.3, 'thud', 0.8], [75.35, 'slam'], [76, 'knock', 0.4]], m2: [[3.3, 'rustle', 0.4], [14.8, 'slap', 0.45], [15.22, 'slap', 0.45], [15.64, 'slap', 0.45], [16.06, 'slap', 0.45], [16.48, 'slap', 0.45], [16.9, 'slap', 0.45], [17.32, 'slap', 0.45], [17.74, 'slap', 0.45], [22.2, 'creak', 0.5], [59.3, 'glass', 0.4], [64.3, 'knock', 0.8], [64.7, 'knock', 0.8], [65.1, 'knock', 0.8], [70.6, 'thud', 0.4], [84, 'slam', 0.5]], m3: [[1.5, 'creak', 0.8], [2.3, 'thud', 0.25], [3, 'thud', 0.25], [3.8, 'thud', 0.25]],
    g2: [[0.4, 'bell'], [3.4, 'bell', 0.7]], g4: [[2.3, 'slap']], n4: [[3.33, 'slam']], n6: [[2.0, 'rustle'], [2.3, 'rustle']], n7: [[2.6, 'rustle']], n8: [[3.5, 'thud', 0.8]], n9: [[1.2, 'creak', 0.7], [4.4, 'bell', 0.8]], n10: [[3, 'glass'], [4.5, 'knock'], [4.86, 'knock'], [5.22, 'knock']],
    t1: [[0.3, 'knock'], [0.6, 'knock']], t3: [[2.4, 'rustle']], t4: [[1.2, 'rustle']], t6: [[0.4, 'bell', 0.7]], e1: [[0.5, 'bell', 0.7]], e4: [[0.6, 'bell', 0.5]], f1: [[2.2, 'bell', 0.6]], f5: [[0.8, 'bell', 0.7]], x2: [[1.3, 'slap'], [2.2, 'slap'], [7, 'creak', 0.6], [14.8, 'thud', 0.4], [21.2, 'shot'], [25.1, 'rustle', 0.6]], x5: [[4, 'rustle', 0.5], [9.1, 'thud', 0.6], [23.08, 'creak', 0.8]],
    d1c: [[0.6, 'thud', 0.4], [1.2, 'thud', 0.4]],
    b3: [[1.65, 'thud', 0.4], [8.35, 'creak']],
    b7: [[1.02, 'creak'], [12.35, 'creak'], [17.2, 'rustle', 0.5]],
    b14: [[4.5, 'thud', 0.35], [4.9, 'thud', 0.35], [5.3, 'thud', 0.35], [5.7, 'thud', 0.35], [6.9, 'thud', 0.45], [12.8, 'knock'], [13.3, 'knock'], [13.75, 'knock'], [13.95, 'knock'], [14.15, 'knock']],
    d1e: [[12.6, 'thud']],
    d1i: [[2.5, 'rustle', 0.4], [17.95, 'rustle', 0.6]],
    b13: [[0.8, 'slam', 0.8]],
    d2a: [[5.75, 'slam', 0.6], [9, 'creak', 0.5], [10.2, 'thud', 0.4]],
    d2b: [[14.9, 'creak'], [15.25, 'glass'], [16.6, 'creak', 0.6], [22.05, 'creak'], [22.5, 'glass']],
    d2d: [[18.1, 'rustle', 0.5], [18.9, 'rustle', 0.4], [20.3, 'rustle', 0.5], [21.55, 'rustle', 0.7], [23.1, 'rustle', 0.4]],
    d2e: [[5.35, 'rustle', 0.6], [13.8, 'rustle'], [14.05, 'rustle'], [15.71, 'thud', 0.35], [16.13, 'thud', 0.35], [16.55, 'thud', 0.35], [16.97, 'thud', 0.35]],
    d2g: [[0.45, 'creak', 0.5], [2.45, 'thud', 0.3], [11.45, 'creak', 0.5], [12.7, 'thud', 0.3], [25.75, 'creak', 0.6]],
    d2h: [[1.9, 'thud', 0.4], [13.45, 'rustle', 0.7], [24.7, 'thud', 0.4]],
    d2i: [[5, 'bell', 0.5], [5.3, 'bell', 0.5], [7.1, 'glass', 0.5]],
    d2j: [[0.95, 'creak', 0.8], [3.05, 'slam', 0.6], [16.3, 'creak', 0.8]],
    d2k: [[12, 'knock', 0.6], [12.45, 'knock', 0.6], [12.9, 'knock', 0.7], [13.1, 'knock', 0.7], [13.3, 'knock', 0.7], [25.6, 'creak', 0.4]],
    d3a: [[13.7, 'creak', 0.5]],
    x4: [[5.4, 'bell', 0.5], [6.9, 'bell', 0.5], [8.4, 'bell', 0.5], [9.8, 'thud', 0.4]],
    x1: [[10.4, 'bell', 0.45], [11.9, 'bell', 0.45], [27, 'thud', 0.2]],
    x3: [[9.62, 'thud', 0.8], [9.76, 'glass', 0.5], [13.1, 'thud', 0.6], [14.2, 'creak', 0.5], [15.55, 'slam', 0.6], [18.3, 'creak', 0.7], [27.3, 'slam', 0.5], [29.8, 'rustle', 0.6], [31.7, 'glass', 0.4]],
    d3e: [[16.45, 'knock', 0.3], [24.1, 'knock', 0.3], [36.65, 'rustle', 0.6], [48.55, 'glass']],
    d3f: [[2.05, 'rustle', 0.6], [13.15, 'creak', 0.7], [18.72, 'slam', 0.8], [32.8, 'creak', 0.6]],
    d3m: [[0.8, 'creak', 0.5], [36.1, 'creak', 0.5], [44.3, 'thud', 0.4]],
    d2f: [[18, 'creak', 0.7], [34.55, 'slam', 0.6], [36.05, 'creak', 0.7]],
    d3d: [[1.2, 'creak', 0.6], [12.5, 'creak', 0.7], [18.3, 'creak', 0.6], [21.75, 'creak', 0.6]],
    d3g: [[13.6, 'creak', 0.5], [14.2, 'creak', 0.5], [14.8, 'creak', 0.5], [23, 'slam', 0.8], [31.8, 'creak', 0.6]],
    d3k: [[0.3, 'slam', 0.7], [17.6, 'creak', 0.6], [47.6, 'glass', 0.35], [52, 'thud', 0.4]],
    d3l: [[1.65, 'slap', 0.6], [8.5, 'slap', 0.6], [23, 'slap', 0.6], [39.75, 'thud', 0.6], [47, 'rustle', 0.5]],
    m4: [[0.6, 'bell', 0.25], [17.4, 'thud', 0.7], [26, 'rustle', 0.4], [32.7, 'thud', 0.5], [37.4, 'thud', 0.5], [57.6, 'thud', 0.4]],
  };
  for (const m of KT.MEET || []) HIT[m.id] = m.id === 'meet-now' ? [1.2, 2.3, 3.4, 4.5, 6.1, 7.4].map(t => [t, 'rustle', 0.7]) : [1.5, 2.9, 4.3].map(t => [t, 'thud', 0.35]); // ribbons drawn; things let down on their cords

  function desk(ctx) { // the mixing desk; also used by the test with an offline context
    const made = new Map(), out = ctx.createDynamicsCompressor(), bus = ctx.createGain(), wet = ctx.createGain(), room = ctx.createConvolver(), master = ctx.createGain();
    const imp = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 2.2), ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = imp.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = rnd() * Math.pow(1 - i / d.length, 3.4); }
    room.buffer = imp; wet.gain.value = 0.22; bus.connect(out); bus.connect(room); room.connect(wet); wet.connect(out); out.connect(master); master.connect(ctx.destination);
    const sample = name => {
      if (made.has(name)) return made.get(name);
      const loop = !!LOOP[name], sec = (LOOP[name] || ONCE[name])[0], f = (loop ? LOOP[name][2] : ONCE[name][1])(), n = Math.floor(sec * SR), x = loop ? Math.floor(SR * 0.25) : 0, raw = new Float32Array(n + x);
      for (let i = 0; i < n + x; i++) raw[i] = f(i / SR);
      for (let i = 0; i < x; i++) raw[i] = raw[i] * (i / x) + raw[n + i] * (1 - i / x); // the end runs into the beginning
      const b = ctx.createBuffer(1, n, SR); b.copyToChannel(raw.subarray(0, n), 0); made.set(name, b); return b;
    };
    let bed = null;
    return {
      master,
      hit(name, vel = 1, at = 0) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = sample(name); g.gain.value = 0.7 * vel; s.connect(g); g.connect(bus); s.start(ctx.currentTime + at); },
      loop(name) {
        if (bed?.name === name) return; const t = ctx.currentTime;
        if (bed) { bed.g.gain.setTargetAtTime(0, t, 0.35); bed.s.stop(t + 2); bed = null; }
        if (!name) return;
        const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = sample(name); s.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(LOOP[name][1], t, 0.6); s.connect(g); g.connect(bus); s.start(); bed = { name, s, g };
      },
    };
  }

  let ctx = null, d = null, on = false, now = { id: null, t: 0 };
  KT.Sound = {
    AMB, HIT, bedAt, desk, available: !!AC, get on() { return on; },
    toggle() {
      if (!AC) return false;
      if (!ctx) { ctx = new AC(); d = desk(ctx); d.master.gain.value = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend(); else if (on) ctx.resume(); }); }
      on = !on; if (on) ctx.resume(); d.master.gain.setTargetAtTime(on ? 0.85 : 0, ctx.currentTime, 0.1); d.loop(on ? bedAt(now.id, now.t) : null); return on;
    },
    scene(id, quiet) { const same = id === now.id; now = { id, t: 0 }; if (!on) return; if (id && !same && !quiet) d.hit('scenery', 0.5); d.loop(bedAt(id, 0)); },
    curtain() { if (on) d.hit('curtain', 0.7); },
    tick(t) { if (t < now.t) now.t = 0; if (on && now.id) { for (const [at, name, vel] of HIT[now.id] || []) if (at > now.t && at <= t) d.hit(name, vel); if (Array.isArray(AMB[now.id])) d.loop(bedAt(now.id, t)); } now.t = t; },
  };
})();
