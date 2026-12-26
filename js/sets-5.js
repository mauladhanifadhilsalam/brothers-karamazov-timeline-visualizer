/* The introductions: a printed sheet, as toy theatres were once sold, with the person on a named plinth and their things hung around them.
   See sets.js for the drawing helpers. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, seeded } = KT;
  const { open, leaf, hangingLamp, pot, house, dome, kite, bottle, icon, text, wheel, boards, invalid, FL, put, FULL } = KT.KIT;
  const HUE = { iv: '#3987e5', dm: '#d95926', al: '#199e70', zo: '#c98500', gr: '#d55181', sm: '#2f9a2f', ka: '#9085e9', fy: '#e66767', il: '#bdb5a7' };

  /* A drawing frame at (x, y), scaled by s and turned by a: q a point, b a closed shape, l an open line, o an oval, r a rectangle, at a frame inside it. */
  const frame = (x, y, s = 1, a = 0) => {
    const c = Math.cos(a), n = Math.sin(a), q = (u, v, k) => [x + (u * c - v * n) * s, y + (u * n + v * c) * s, k];
    return { x, y, s, a, q, b: l => blob(l.map(z => q(...z))), l: l => open(l.map(z => q(...z))), o: (u, v, rx, ry = rx, t = 0) => oval(...q(u, v).slice(0, 2), rx * s, ry * s, a + t), r: (u, v, w, h) => poly([q(u, v), q(u + w, v), q(u + w, v + h), q(u, v + h)]), at: (u, v, k = 1, t = 0) => frame(...q(u, v).slice(0, 2), s * k, a + t) };
  };
  const say = (p, K, s, u, v, size, o = {}) => { const [x, y] = K.q(u, v); text(p, s, x, y, size * K.s, { rot: K.a, ...o }); };
  const HEART = [[0, -1, 1], [-0.62, -0.32], [-1.02, 0.3], [-0.76, 0.86], [-0.3, 0.88], [0, 0.52, 1], [0.3, 0.88], [0.76, 0.86], [1.02, 0.3], [0.62, -0.32]];
  const scribble = (p, K, u, v, w, n, step = 0.2) => { const r = seeded(Math.round(Math.abs(u * 31 + v * 17)) + 5); for (let i = 0; i < n; i++) p.line(K.l([[u, v - i * step], [u + w * (0.72 + r() * 0.28), v - i * step]]), 0.05 * K.s); };
  const bookShape = (p, K, tone, dir = 90) => { p.piece(K.r(-1.0, -0.2, 2.0, 0.4), { tone, dir: dir + K.a * 57, puff: 0.08, edge: 0.07 }); p.piece(K.r(-0.92, -0.12, 1.94, 0.24), { tone: 1, dir: K.a * 57, edge: 0.04 }); p.piece(K.r(-1.04, -0.2, 0.2, 0.4), { tone: tone * 0.8, dir: dir + K.a * 57, puff: 0.05, edge: 0.06 }); };

  /* Each thing is drawn around the middle of its frame, about three units across. */
  const THINGS = {
    cap(p, K) { // he plays the fool
      for (const m of [-1, 1]) p.piece(K.b([[0.78, -0.7, 1], [0.8, 0.1], [1.2, 0.62], [1.62, -0.1, 1], [1.5, 1.0], [0.72, 1.25], [0.1, 0.5], [0, -0.7, 1]].map(([u, v, k]) => [u * m, v, k])), { tone: m > 0 ? 0.4 : 0.95, dir: 70 * m, puff: 0.28, edge: 0.08 });
      p.piece(K.b([[-0.5, -0.7, 1], [-0.56, 0.5], [-0.16, 1.1], [0.1, 1.7, 1], [0.36, 1.0], [0.62, 0.4], [0.5, -0.7, 1]]), { tone: 0.68, dir: 90, puff: 0.26, edge: 0.08 });
      p.piece(K.b([[-0.98, -0.98], [0, -1.14], [0.98, -0.98], [0.94, -0.56], [0, -0.7], [-0.94, -0.56]]), { tone: 1, dir: 0, puff: 0.14, edge: 0.08 });
      for (const [u, v] of [[-1.62, -0.28], [1.62, -0.28], [0.12, 1.86]]) { p.piece(K.o(u, v, 0.21), { tone: 1, dir: 30, puff: 0.12, edge: 0.07 }); p.line(K.l([[u - 0.12, v - 0.06], [u + 0.12, v - 0.06]]), 0.06); }
    },
    notes(p, K) { for (const [t, u, v] of [[0.42, -0.22, 0.62], [0.1, 0.16, 0.08], [-0.2, -0.08, -0.52]]) { const N = K.at(u, v, 1, t); p.piece(N.r(-1.4, -0.62, 2.8, 1.24), { tone: 1, dir: t * 57, edge: 0.09 }); p.line(N.r(-1.24, -0.48, 2.48, 0.96), 0.045); p.line(N.o(-0.86, 0, 0.24), 0.045); p.line(N.o(0.86, 0, 0.24), 0.045); say(p, N, '100', 0, -0.2, 0.58, { face: 'bold' }); } },
    spent(p, K) { // his money, on its way out
      for (const [u, v, t, k] of [[-0.35, 0.85, 0.3, 0.78], [0.2, -0.55, -0.16, 1]]) { const N = K.at(u, v, k, t); for (const m of [-1, 1]) for (let i = 0; i < 3; i++) p.piece(N.b([[1.0 * m, 0.12 - i * 0.1, 1], [1.5 * m, 0.95 - i * 0.34], [(2.1 - i * 0.16) * m, 1.1 - i * 0.44, 1], [1.8 * m, 0.42 - i * 0.3], [1.1 * m, -0.3, 1]]), { tone: 1, dir: 40 * m, puff: 0.06, edge: 0.06 }); p.piece(N.r(-1.15, -0.52, 2.3, 1.04), { tone: 1, dir: t * 57, edge: 0.09 }); p.line(N.r(-1.02, -0.4, 2.04, 0.8), 0.045); say(p, N, '100', 0, -0.19, 0.56, { face: 'bold' }); }
    },
    brandy(p, K) {
      const [x, y] = K.q(-0.5, -1.45); bottle(p, x, y, 2.9 * K.s, 0.3); p.piece(K.r(-0.9, -0.95, 0.8, 0.8), { tone: 1, dir: 0, edge: 0.05 }); scribble(p, K, -0.78, -0.36, 0.56, 3);
      p.piece(K.b([[0.42, 0.3, 1], [0.44, -0.3], [0.8, -0.62], [1.16, -0.3], [1.18, 0.3, 1]]), { tone: 0.95, dir: 90, puff: 0.16, edge: 0.07 }); p.cut(K.b([[0.46, -0.02, 1], [0.5, -0.3], [0.8, -0.55], [1.1, -0.3], [1.14, -0.02, 1]]), { tone: 0.35, dir: 0 });
      p.piece(K.r(0.75, -1.3, 0.1, 0.72), { tone: 1, dir: 90, edge: 0.05 }); p.piece(K.o(0.8, -1.36, 0.42, 0.1), { tone: 1, dir: 0, edge: 0.06 });
    },
    cottage(p, K) { const [x, y] = K.q(-1.35, -1.4); house(p, x, 2.7 * K.s, 1.5 * K.s, { cols: 2, rows: 1, roof: 1.2 * K.s, base: y, lit: [0] }); },
    cradle(p, K) {
      p.piece(K.b([[-1.62, 0.3, 1], [-1.6, 1.2], [-1.0, 1.42], [-0.5, 1.1], [-0.52, 0.3, 1]]), { tone: 0.42, dir: 90, puff: 0.24, edge: 0.08 });
      p.piece(K.o(-0.74, 0.62, 0.36), { tone: 1, dir: 20, puff: 0.2, edge: 0.07 }); for (const u of [-0.86, -0.62]) p.line(K.l([[u - 0.07, 0.62], [u, 0.58], [u + 0.07, 0.62]]), 0.045); p.line(K.l([[-0.8, 0.44], [-0.74, 0.41], [-0.68, 0.44]]), 0.04);
      p.piece(K.b([[-0.5, 0.3], [0, 0.86], [1.1, 0.66], [1.5, 0.3], [0.4, 0.14]]), { tone: 1, dir: 24, puff: 0.22, edge: 0.07 });
      p.piece(K.b([[-1.66, 0.42, 1], [-1.36, -0.62], [-1.1, -0.86, 1], [1.1, -0.86, 1], [1.36, -0.62], [1.66, 0.42, 1]]), { tone: 0.62, dir: 0, puff: 0.24, edge: 0.08 }); for (const v of [0.02, -0.42]) p.line(K.l([[-1.5, v], [1.5, v]]), 0.05);
      p.line(K.l([[-1.5, -0.94], [-0.9, -1.2], [0, -1.28], [0.9, -1.2], [1.5, -0.94]]), 0.26); p.line(K.l([[-1.46, -0.95], [-0.9, -1.19], [0, -1.27], [0.9, -1.19], [1.46, -0.95]]), 0.13, 1, 0);
    },
    coins(p, K) { for (const [u, n, t] of [[-0.95, 4, 0], [0, 8, 0], [0.95, 6, 0]]) for (let i = 0; i < n; i++) { p.piece(K.o(u + (i % 3 - 1) * 0.035, -1.2 + i * 0.27, 0.45, 0.17), { tone: 1, dir: 0, edge: 0.07 }); if (i === n - 1) p.line(K.o(u + (i % 3 - 1) * 0.035, -1.2 + i * 0.27, 0.27, 0.09), 0.04); } },
    tugged(p, K) { // a heart with a rope on each side
      for (const m of [-1, 1]) { p.line(K.l([[0.86 * m, 0.24], [1.3 * m, 0.34], [1.75 * m, 0.3]]), 0.2); p.line(K.l([[0.86 * m, 0.24], [1.3 * m, 0.34], [1.72 * m, 0.3]]), 0.1, 1, 70); }
      p.piece(K.b(HEART), { tone: 1, dir: 60, puff: 0.4, edge: 0.09 }); p.line(K.l([[0.02, 0.5], [-0.14, 0.18], [0.12, -0.1], [-0.06, -0.42]]), 0.07);
    },
    monastery(p, K) { p.piece(K.r(-1.6, -1.4, 3.2, 1.0), { tone: 0.95, dir: 0, edge: 0.08 }); for (const u of [-1.1, 1.1]) p.cut(K.b([[u - 0.16, -1.3, 1], [u - 0.16, -0.9], [u, -0.72], [u + 0.16, -0.9], [u + 0.16, -1.3, 1]]), { tone: 0 }); p.cut(K.b([[-0.26, -1.4, 1], [-0.26, -0.86], [0, -0.62], [0.26, -0.86], [0.26, -1.4, 1]]), { tone: 0 }); for (const [u, w, h] of [[-1.05, 0.85, 0.98], [1.05, 0.85, 0.98], [0, 1.15, 1.4]]) { const [x, y] = K.q(u, -0.42); dome(p, x, y, w * K.s, h * K.s, 0.8); } },
    glad(p, K) { for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, N = K.at(0, 0, 1, a); p.piece(N.b([[1.18, -0.09, 1], [i % 2 ? 1.5 : 1.7, 0, 1], [1.18, 0.09, 1]]), { tone: 1, dir: a * 57, edge: 0.05 }); } p.piece(K.at(0, -0.02, 0.86).b(HEART), { tone: 1, dir: 60, puff: 0.36, edge: 0.08 }); },
    bird(p, K) {
      p.piece(K.b([[-0.1, 0.1, 1], [-0.75, 0.9], [-1.75, 1.35, 1], [-1.2, 0.35], [-0.5, -0.25]]), { tone: 0.55, dir: 30, puff: 0.12, edge: 0.08 });
      p.piece(K.b([[-1.0, -0.62, 1], [-1.95, -0.95, 1], [-1.45, -1.02], [-1.8, -1.45, 1], [-0.7, -0.95]]), { tone: 0.35, dir: 20, puff: 0.08, edge: 0.07 });
      p.piece(K.b([[-1.1, -0.86], [-0.3, -0.3], [0.5, 0.18], [0.98, 0.5], [1.32, 0.36], [1.3, 0.05], [0.9, -0.4], [0.1, -0.86], [-0.7, -1.02]]), { tone: 1, dir: 28, puff: 0.3, edge: 0.09 }); p.piece(K.b([[1.26, 0.34, 1], [1.72, 0.2, 1], [1.26, 0.12, 1]]), { tone: 0.3, edge: 0.05 }); p.cut(K.o(1.08, 0.28, 0.07), { tone: 0 });
      p.piece(K.b([[-0.2, -0.3, 1], [-0.1, 0.8], [0.35, 1.75, 1], [0.75, 0.75], [0.6, -0.1, 1]]), { tone: 0.75, dir: 80, puff: 0.14, edge: 0.08 }); for (const [a, b] of [[0.05, 0.9], [0.25, 1.2], [0.45, 0.85]]) p.line(K.l([[a, -0.1], [a + 0.04, b]]), 0.05);
    },
    lamp(p, K) { const [x, y] = K.q(-0.8, -0.95); icon(p, x, y, 1.6 * K.s, 2.2 * K.s); hangingLamp(p, K.x, K.y - 1.2 * K.s, K.y - 0.1 * K.s); },
    flowers(p, K) { const [x, y] = K.q(0, -1.4); pot(p, x, y, 1.7 * K.s, seeded(12)); },
    cross(p, K) { for (const [u, v, w, h, t] of [[-0.17, -1.6, 0.34, 3.2, 0], [-0.98, 0.28, 1.96, 0.32, 0], [-0.52, 0.94, 1.04, 0.28, 0]]) p.piece(K.r(u, v, w, h), { tone: 1, dir: w > h ? 0 : 90, puff: 0.1, edge: 0.08 }); p.piece(K.at(0, -0.72, 1, -0.4).r(-0.6, -0.14, 1.2, 0.28), { tone: 1, dir: -20, puff: 0.1, edge: 0.08 }); },
    sabre(p, K) {
      const N = K.at(0, 0, 1, 0.72); p.piece(N.b([[-0.95, -0.12, 1], [0.4, -0.16], [1.5, 0.12], [2.05, 0.62, 1], [1.3, 0.3], [0.4, 0.12], [-0.95, 0.12, 1]]), { tone: 1, dir: 42, puff: 0.06, edge: 0.08 }); p.line(N.l([[-0.8, 0], [0.5, -0.02], [1.5, 0.22]]), 0.035);
      p.piece(N.r(-1.75, -0.13, 0.76, 0.26), { tone: 0.3, dir: 130, puff: 0.1, edge: 0.07 }); p.line(N.l([[-0.98, -0.2], [-1.3, -0.62], [-1.86, -0.3], [-1.76, 0.04]]), 0.2); p.line(N.l([[-0.98, -0.2], [-1.3, -0.62], [-1.86, -0.3], [-1.76, 0.04]]), 0.1, 1, 40); p.piece(N.r(-1.04, -0.4, 0.16, 0.74), { tone: 1, dir: 130, puff: 0.05, edge: 0.07 });
      p.line(N.l([[-1.78, 0.04], [-1.86, 0.4], [-1.6, 0.62]]), 0.07); p.piece(N.b([[-1.68, 0.58], [-1.5, 0.66], [-1.2, 1.02], [-1.5, 1.14], [-1.74, 0.82]]), { tone: 0.8, dir: 60, puff: 0.08, edge: 0.06 });
    },
    iou(p, K, sum = '3,000') { const N = K.at(0, 0, 1, -0.1); p.piece(N.b([[-1.3, 1.36, 1], [0, 1.42], [1.3, 1.34, 1], [1.24, 0], [1.32, -1.36, 1], [0, -1.28], [-1.28, -1.38, 1], [-1.34, 0]]), { tone: 1, dir: 0, edge: 0.09 }); say(p, N, 'I owe you', 0, 0.62, 0.56); say(p, N, sum, 0, -0.12, 0.78, { face: 'bold' }); scribble(p, N, -0.9, -0.52, 1.4, 2, 0.26); p.piece(N.o(0.72, -0.94, 0.26), { tone: 0.5, dir: 40, puff: 0.1, edge: 0.07 }); },
    ablaze(p, K) { p.piece(K.b([[-0.7, 0.4], [-0.86, 1.0], [-0.42, 1.0], [-0.5, 1.6, 1], [-0.06, 1.24], [0.12, 1.86, 1], [0.36, 1.2], [0.72, 1.5, 1], [0.74, 0.9], [0.6, 0.4]]), { tone: 0.55, dir: 84, edge: 0.08 }); p.piece(K.at(0, -0.36).b(HEART), { tone: 1, dir: 60, puff: 0.4, edge: 0.09 }); },
    book(p, K) { for (const m of [-1, 1]) { p.piece(K.b([[0, -0.86, 1], [0, 0.78, 1], [0.7, 1.0], [1.66, 0.8, 1], [1.7, -0.84, 1], [0.7, -0.66]].map(([u, v, k]) => [u * m, v, k])), { tone: 1, dir: 6 * m, puff: 0.14, edge: 0.09 }); for (let i = 0; i < 6; i++) p.line(K.l([[0.24 * m, 0.56 - i * 0.22], [0.8 * m, 0.68 - i * 0.22], [1.42 * m, 0.56 - i * 0.22]]), 0.045); } p.line(K.l([[0, 0.8], [0, -0.88]]), 0.08); p.piece(K.b([[0.1, -0.8, 1], [0.34, -0.74], [0.4, -1.5, 1], [0.24, -1.34], [0.1, -1.54, 1]]), { tone: 0.5, dir: 90, edge: 0.05 }); },
    mirror(p, K) { p.piece(K.r(-0.13, -1.7, 0.26, 1.4), { tone: 0.7, dir: 90, puff: 0.1, edge: 0.08 }); p.piece(K.o(0, -1.66, 0.22), { tone: 0.8, puff: 0.1, edge: 0.07 }); p.piece(K.o(0, 0.55, 0.94, 1.14), { tone: 0.75, dir: 45, puff: 0.14, edge: 0.09 }); p.piece(K.o(0, 0.55, 0.72, 0.92), { tone: 1, dir: 58, edge: 0.07 }); for (const [a, b] of [[-0.42, 0.9], [-0.18, 1.0]]) p.line(K.l([[a, b], [a + 0.5, b - 0.9]]), 0.05); },
    laurel(p, K) { for (const m of [-1, 1]) for (let i = 0; i < 9; i++) { const a = -1.4 + i * 0.3, x = Math.cos(a) * 1.16 * m, y = Math.sin(a) * 1.2; for (const o of [-0.5, 0.42]) { const [X, Y] = K.q(x, y); leaf(p, X, Y, 0.5 * K.s, (m > 0 ? a + 1.57 + o : 1.57 - a - o), { tone: 0.75 + (i % 2) * 0.2 }); } } p.piece(K.b([[-0.5, -1.5], [0, -1.22], [0.5, -1.5], [0.36, -1.06], [0, -1.14], [-0.36, -1.06]]), { tone: 0.5, dir: 60, puff: 0.08, edge: 0.07 }); },
    books(p, K) { for (const [u, v, k, t, e] of [[0, -1.1, 1.5, 0.02, 0.5], [0.1, -0.46, 1.35, -0.04, 0.85], [-0.1, 0.14, 1.42, 0.05, 0.3], [0.08, 0.72, 1.2, -0.12, 0.7]]) bookShape(p, K.at(u, v, k, t), e); },
    question(p, K) { p.piece(K.b([[-1.1, 1.5, 1], [1.12, 1.46, 1], [1.08, -1.48, 1], [-1.14, -1.44, 1]]), { tone: 1, dir: 0, edge: 0.09 }); p.line(K.r(-0.94, -1.28, 1.88, 2.58), 0.045); say(p, K, '?', 0, -0.92, 2.7, { face: 'bold' }); },
    worn(p, K) { // a boot that has been mended too often
      p.piece(K.b([[-0.7, 1.4, 1], [0.36, 1.46, 1], [0.34, 0.1], [0.62, -0.42], [1.4, -0.66], [1.56, -1.16], [1.2, -1.36, 1], [-0.72, -1.36, 1], [-0.78, -0.4], [-0.66, 0.4]]), { tone: 0.45, dir: 78, puff: 0.34, edge: 0.09 }); p.piece(K.b([[0.98, -0.92], [1.3, -0.8], [1.62, -1.06], [1.34, -1.24], [1.06, -1.16]]), { tone: 0.02, edge: 0.05 }); for (const [u, v] of [[1.22, -0.98], [1.38, -1.02]]) p.piece(K.o(u, v, 0.1), { tone: 1, edge: 0.04 });
      p.piece(K.at(-0.2, 0.4, 1, 0.15).r(-0.32, -0.32, 0.64, 0.64), { tone: 0.95, dir: 20, edge: 0.07 }); for (const [u, v] of [[-0.56, 0.6], [-0.5, 0.2], [0.16, 0.66], [0.12, 0.26], [-0.2, 0.78], [-0.14, 0.02]]) p.line(K.l([[u - 0.07, v], [u + 0.07, v + 0.03]]), 0.05); p.piece(K.r(-0.8, -1.5, 0.6, 0.2), { tone: 0.8, dir: 0, edge: 0.06 });
    },
    vodka(p, K) { const [x, y] = K.q(0, -1.5); bottle(p, x, y, 3.0 * K.s, 0.75); p.piece(K.r(-0.42, -1.0, 0.84, 0.8), { tone: 1, dir: 0, edge: 0.05 }); scribble(p, K, -0.3, -0.42, 0.6, 3); },
    kite(p, K) { kite(p, K.x, K.y + 0.3 * K.s, 1.35 * K.s, -0.35, 1); },
    pan(p, K) { p.piece(K.at(0.55, 0.52, 1, 0.72).r(0, -0.13, 1.7, 0.26), { tone: 0.4, dir: 42, puff: 0.1, edge: 0.08 }); p.piece(K.o(-0.3, -0.35, 1.18), { tone: 0.7, dir: 30, puff: 0.2, edge: 0.09 }); p.piece(K.o(-0.3, -0.35, 0.92), { tone: 0.3, dir: 60, edge: 0.07 }); p.piece(K.b([[-0.95, -0.4], [-0.6, 0.1], [0.0, 0.0], [0.3, -0.4], [0.0, -0.86], [-0.6, -0.86]]), { tone: 1, dir: 10, puff: 0.1, edge: 0.06 }); p.piece(K.o(-0.32, -0.4, 0.24), { tone: 0.75, dir: 70, puff: 0.14, edge: 0.05 }); },
    shine(p, K) { // boots "so that they shone like mirrors"
      for (const [u, v] of [[0.42, 0.14], [-0.5, -0.1]]) { const N = K.at(u, v, 0.86); p.piece(N.b([[-0.62, 1.4, 1], [0.34, 1.4, 1], [0.3, 0.1], [0.6, -0.5], [1.4, -0.8], [1.5, -1.2, 1], [-0.7, -1.2, 1], [-0.72, -0.4], [-0.56, 0.4]]), { tone: 0.16, dir: 80, puff: 0.34, edge: 0.09 }); p.cut(N.b([[-0.36, 1.1], [-0.24, 1.12], [-0.3, -0.5], [-0.44, -0.4]]), { tone: 1, dir: 88 }); p.cut(N.b([[0.6, -0.74], [1.2, -0.92], [1.1, -1.0], [0.6, -0.86]]), { tone: 1, dir: 0 }); }
      for (const [u, v, k] of [[1.35, 1.1, 0.42], [-1.4, 0.9, 0.3]]) p.piece(K.b([[u, v + k, 1], [u + k * 0.2, v + k * 0.2, 1], [u + k, v, 1], [u + k * 0.2, v - k * 0.2, 1], [u, v - k, 1], [u - k * 0.2, v - k * 0.2, 1], [u - k, v, 1], [u - k * 0.2, v + k * 0.2, 1]]), { tone: 1, dir: 45, edge: 0.06 });
    },
    scent(p, K) {
      p.piece(K.b([[-1.1, -1.3, 1], [-1.2, -0.4], [-0.9, 0.24], [-0.5, 0.36, 1], [-0.24, 0.36, 1], [0.16, 0.24], [0.44, -0.4], [0.34, -1.3, 1]]), { tone: 0.85, dir: 90, puff: 0.3, edge: 0.09 }); p.piece(K.r(-0.56, 0.36, 0.38, 0.34), { tone: 1, dir: 0, edge: 0.07 }); p.piece(K.o(-0.37, 0.98, 0.32), { tone: 0.4, dir: 40, puff: 0.18, edge: 0.08 }); p.piece(K.o(-0.38, -0.6, 0.46, 0.32), { tone: 1, dir: 0, edge: 0.06 });
      const N = K.at(1.02, 0.1, 1, 0.24); p.piece(N.r(-0.34, -1.3, 0.24, 2.6), { tone: 0.35, dir: 90, puff: 0.06, edge: 0.07 }); for (let i = 0; i < 13; i++) p.line(N.l([[-0.12, -1.16 + i * 0.193], [0.42, -1.16 + i * 0.193]]), 0.1); for (let i = 0; i < 13; i++) p.line(N.l([[-0.1, -1.16 + i * 0.193], [0.38, -1.16 + i * 0.193]]), 0.045, 1, 0);
    },
    chatter(p, K) { // a ribbon of talk that does not end
      const pts = [[-1.6, 1.3], [0.2, 1.62], [1.55, 1.05], [0.3, 0.6], [-1.45, 0.42], [-0.4, -0.02], [1.45, -0.12], [0.7, -0.62], [-1.3, -0.86], [-0.2, -1.3], [1.5, -1.2]]; p.line(K.l(pts), 0.52 * K.s); p.line(K.l(pts), 0.38 * K.s, 1, 0);
      for (const [u, v, w, t] of [[-1.2, 1.4, 1.0, 0.16], [-1.1, 0.5, 1.5, 0.05], [-0.3, 0.0, 1.5, -0.03], [-1.1, -0.82, 1.6, 0.1], [0.0, -1.28, 1.2, 0.02]]) { const N = K.at(u, v, 1, t), o = []; for (let i = 0; i <= 14; i++) o.push([i / 14 * w, (i % 2 ? 0.08 : -0.07)]); p.line(N.l(o), 0.045 * K.s); }
    },
    butterflies(p, K) { for (const [u, v, k, t] of [[-0.6, 0.5, 0.95, 0.3], [0.86, 0.95, 0.6, -0.4], [0.62, -0.75, 0.8, -0.15]]) { const N = K.at(u, v, k, t); for (const m of [-1, 1]) { p.piece(N.b([[0.04, 0.1, 1], [0.4, 0.86], [1.0, 0.9], [0.98, 0.3], [0.3, 0.0]].map(([a, b, c]) => [a * m, b, c])), { tone: 1, dir: 50 * m, puff: 0.1, edge: 0.08 }); p.piece(N.b([[0.04, 0, 1], [0.6, -0.1], [0.72, -0.62], [0.3, -0.7]].map(([a, b, c]) => [a * m, b, c])), { tone: 0.6, dir: -50 * m, puff: 0.1, edge: 0.07 }); p.cut(N.o(0.66 * m, 0.6, 0.14), { tone: 0 }); p.line(N.l([[0.02 * m, 0.36], [0.12 * m, 0.7], [0.26 * m, 0.84]]), 0.05); } p.piece(N.o(0, -0.06, 0.07, 0.44), { tone: 0.2, edge: 0.05 }); } },
    primer(p, K) { const N = K.at(0, 0, 1, 0.08); p.piece(N.r(-1.2, -1.45, 2.4, 2.9), { tone: 0.6, dir: 90, puff: 0.1, edge: 0.09 }); p.piece(N.r(-0.96, -1.2, 2.0, 2.4), { tone: 1, dir: 0, edge: 0.06 }); say(p, N, 'А', 0.04, 0.12, 1.15, { face: 'bold' }); say(p, N, 'Б  В', 0.04, -0.86, 0.86, { face: 'bold' }); },
    ladder(p, K) {
      const N = K.at(0, 0, 1, -0.16); for (const u of [-0.55, 0.42]) p.piece(N.r(u, -1.7, 0.16, 3.0), { tone: 0.85, dir: 80, puff: 0.05, edge: 0.07 }); for (let i = 0; i < 7; i++) p.piece(N.r(-0.62, -1.42 + i * 0.4, 1.28, 0.13), { tone: 1, dir: -9, edge: 0.06 });
      p.piece(K.b([...Array(10)].map((_, i) => { const a = 1.571 + i * 0.6283, R = i % 2 ? 0.22 : 0.52; return [0.22 + Math.cos(a) * R, 1.62 + Math.sin(a) * R, 1]; })), { tone: 1, dir: 30, puff: 0.08, edge: 0.08 });
    },
    keyhole(p, K) { p.piece(K.b([[-0.86, 1.5], [0, 1.72], [0.86, 1.5], [1.0, 0], [0.86, -1.5], [0, -1.72], [-0.86, -1.5], [-1.0, 0]]), { tone: 0.72, dir: 45, puff: 0.18, edge: 0.09 }); p.cut(K.b([[-0.3, -1.1, 1], [-0.24, 0.0], [-0.62, 0.5], [0, 1.14], [0.62, 0.5], [0.24, 0.0], [0.3, -1.1, 1]]), { tone: 0 }); p.piece(K.b([[-0.46, 0.5, 1], [0, 0.78], [0.46, 0.5, 1], [0, 0.24]]), { tone: 1, dir: 0, edge: 0.05 }); p.cut(K.o(0, 0.52, 0.17), { tone: 0 }); for (const v of [1.42, -1.42]) p.piece(K.o(0, v, 0.1), { tone: 1, edge: 0.05 }); },
    paper(p, K, word = 'KARAMAZOV') { const N = K.at(0, 0, 1, 0.07); p.piece(N.r(-1.55, -1.5, 3.1, 3.0), { tone: 1, dir: 0, edge: 0.09 }); say(p, N, word, 0, 0.92, Math.min(0.46, 3.6 / word.length), { face: 'bold' }); p.line(N.l([[-1.36, 0.74], [1.36, 0.74]]), 0.06); for (const u of [-1.36, -0.4, 0.56]) scribble(p, N, u, 0.5, 0.8, 9, 0.21); },
    engine(p, K) { // it ran over him, and he lay still
      for (const m of [-1, 1]) p.piece(K.b([[0.62 * m, -1.0, 1], [0.78 * m, -1.0, 1], [1.6 * m, -1.75, 1], [1.3 * m, -1.75, 1]]), { tone: 1, dir: 60 * m, edge: 0.06 }); for (const [v, w] of [[-1.2, 0.95], [-1.42, 1.2], [-1.66, 1.5]]) p.piece(K.r(-w, v, 2 * w, 0.1), { tone: 0.5, dir: 0, edge: 0.05 });
      p.piece(K.r(-0.3, 0.98, 0.6, 0.7), { tone: 0.3, dir: 90, puff: 0.14, edge: 0.08 }); p.piece(K.b([[-0.5, 1.62, 1], [0.5, 1.62, 1], [0.4, 1.84, 1], [-0.4, 1.84, 1]]), { tone: 0.6, dir: 0, edge: 0.07 }); p.piece(K.r(-1.2, -1.06, 2.4, 0.44), { tone: 0.6, dir: 0, puff: 0.1, edge: 0.08 }); p.piece(K.o(0, 0.22, 1.04), { tone: 0.24, dir: 45, puff: 0.2, edge: 0.09 }); p.piece(K.o(0, 0.22, 0.8), { tone: 0.42, dir: 20, puff: 0.12, edge: 0.07 }); p.piece(K.o(0, 0.3, 0.3), { tone: 1, dir: 0, puff: 0.1, edge: 0.08 }); for (const u of [-0.9, 0.9]) p.piece(K.o(u, -0.84, 0.22), { tone: 1, dir: 30, puff: 0.1, edge: 0.07 });
    },
    slate(p, K) { const N = K.at(0, 0, 1, -0.08); p.piece(N.r(-1.4, -1.25, 2.8, 2.5), { tone: 0.8, dir: 90, puff: 0.1, edge: 0.09 }); p.piece(N.r(-1.16, -1.0, 2.32, 2.0), { tone: 0.04, dir: 0, edge: 0.07 }); say(p, N, '13', -0.08, 0.14, 0.86, { col: '#f0f', face: 'bold' }); p.line(N.l([[-0.72, 0.28], [0.56, 0.6]]), 0.12, 1, 10); say(p, N, '14', 0.1, -0.86, 0.96, { col: '#f0f', face: 'bold' }); },
    cannon(p, K) { p.piece(K.at(0.1, 0.1, 1, 0.28).b([[-1.0, -0.42], [-1.24, 0], [-1.0, 0.42], [0.4, 0.3], [1.5, 0.27, 1], [1.5, -0.27, 1], [0.4, -0.3]]), { tone: 0.7, dir: 106, puff: 0.24, edge: 0.09 }); p.piece(K.at(0.1, 0.1, 1, 0.28).r(1.34, -0.34, 0.2, 0.68), { tone: 1, dir: 106, edge: 0.06 }); p.piece(K.b([[-1.5, -0.95, 1], [-1.2, -0.7], [0.3, -0.1], [0.5, -0.4], [-0.8, -1.1, 1]]), { tone: 0.5, dir: 20, puff: 0.12, edge: 0.08 }); const [x, y] = K.q(0, -0.6); wheel(p, x, y, 0.72 * K.s); for (const [u, v, k] of [[1.75, 0.95, 0.24], [1.45, 1.3, 0.18]]) p.piece(K.o(u, v, k), { tone: 1, dir: 30, puff: 0.14, edge: 0.06 }); },
    scales(p, K) {
      p.piece(K.r(-0.1, -1.4, 0.2, 2.8), { tone: 1, dir: 90, puff: 0.06, edge: 0.07 }); p.piece(K.b([[-0.7, -1.62, 1], [0.7, -1.62, 1], [0.4, -1.34], [-0.4, -1.34]]), { tone: 0.8, dir: 0, puff: 0.1, edge: 0.08 }); p.piece(K.o(0, 1.5, 0.2), { tone: 1, puff: 0.1, edge: 0.07 });
      const N = K.at(0, 1.12, 1, 0.1); p.piece(N.b([[-1.45, -0.05], [0, 0.16], [1.45, -0.05], [0, -0.1]]), { tone: 1, dir: 5, puff: 0.05, edge: 0.07 }); for (const m of [-1, 1]) { const y = 1.08 + m * 0.14; for (const d of [-0.52, 0.52]) p.line(K.l([[1.38 * m, y], [1.2 * m + d, y - 1.4]]), 0.05); p.piece(K.b([[1.2 * m - 0.62, y - 1.38, 1], [1.2 * m + 0.62, y - 1.38, 1], [1.2 * m + 0.4, y - 1.68], [1.2 * m, y - 1.76], [1.2 * m - 0.4, y - 1.68]]), { tone: 0.85, dir: 0, puff: 0.12, edge: 0.08 }); }
    },
  };

  /* Where the cord is tied, for things that have a gap in the middle. */
  const CORD = { brandy: [-0.5, 1.3], laurel: [0, 1.1], chatter: [-0.6, 1.4], butterflies: [-0.6, 0.6], scent: [-0.37, 1.1], spent: [-0.35, 1.1], bird: [0.3, 0.2], shine: [-0.4, 0.9], pan: [0.3, 0.5] };
  /* The sheet itself, pinned to boards, with a printed border. */
  const sheet = (x0, x1, y0, y1) => put(-6.5, FULL, p => {
    boards(p, -13, 0, 26, 12.4, { n: 17, tone: 0.2, r: seeded(3) });
    p.piece(poly([[x0, y0], [x1, y0 + 0.06], [x1 - 0.05, y1], [x0 + 0.06, y1 - 0.05]]), { tone: 1, dir: 0, edge: 0.12 });
    for (const [d, w] of [[0.28, 0.1], [0.46, 0.035]]) p.line(rect(x0 + d, y0 + d, x1 - x0 - 2 * d, y1 - y0 - 2 * d), w);
    for (const x of [x0 + 0.85, x1 - 0.85]) for (const y of [y0 + 0.85, y1 - 0.85]) for (let i = 0; i < 4; i++) leaf(p, x, y, 0.44, 0.785 + i * 1.5708, { tone: 0.35 });
  });
  /* Rays behind the person, printed in the colour of their string. */
  const rays = (cx, cy, a, b, col) => put(-6.42, [cx - b - 0.1, cy - b - 0.1, 2 * b + 0.2, 2 * b + 0.2], p => {
    for (let i = 0; i < 28; i++) { const t = (i + 0.5) / 28 * 6.2832, w = 0.055, P = (r, o) => [cx + Math.cos(t + o) * r, cy + Math.sin(t + o) * r]; p.piece(poly([P(a, -w), P(i % 2 ? b * 0.86 : b, -w * 0.5), P(i % 2 ? b * 0.86 : b, w * 0.5), P(a, w)]), { tone: 1, dir: t * 57.3 }); }
  }, { spot: col, spotK: 0.62, self: 0.3 });
  const plinth = (name, x, w, h, z = -2.95, most = 0.5) => put(z, [x - w / 2 - 0.3, 0, w + 0.6, h + 0.2], p => {
    p.piece(rect(x - w / 2, 0, w, h - 0.12), { tone: 1, dir: 0, edge: 0.08 }); p.piece(rect(x - w / 2 - 0.16, h - 0.2, w + 0.32, 0.22), { tone: 1, dir: 0, puff: 0.08, edge: 0.07 }); p.piece(rect(x - w / 2 - 0.1, 0, w + 0.2, 0.1), { tone: 0.6, dir: 0, edge: 0.05 });
    const s = Math.min(most, (w - 0.3) / (name.length * 0.72)); text(p, name, x, 0.1 + (h - 0.3 - s * 0.7) / 2, s, { face: 'bold' });
  }, { from: 'down', self: 0.45 });

  /* names: [word, x, width] of each plinth. hue: whose string colours the rays. things: [what, x, y, size, word]; each is a flat of its own (id t0, t1, …) hung on a cord, so that it can come in when its turn comes; on a phone they hang nearer. chair: where Lise's chair stands. bare: the paper alone, for the portraits. */
  function character({ names, hue, things, wide = false, chair, bare }) {
    const c = HUE[hue] || '#b79d62', R = wide ? 3.6 : 3.0, f = [sheet(-8.9, 8.9, 0.55, 10.2)];
    if (!bare) f.push(rays(0, 5.0, R + 0.25, R + 2.0, c), put(-6.35, [-4.2, 0.8, 8.4, 8.4], p => { p.piece(oval(0, 5.0, R), { tone: 1, dir: 45, edge: 0.1 }); p.hole(oval(0, 5.0, R - 0.4)); p.line(oval(0, 5.0, R - 0.36), 0.08); }, { spot: c, spotK: 0.95, self: 0.2 }));
    things.forEach(([what, x, y, s = 1, word], i) => f.push(put(-5.4 - i * 0.06, [x - 2.3, y - 2.2, 4.6, 13.2 - y], p => { const [u, v] = CORD[what] || [0, 0]; p.line(open([[x + u * s, y + v * s], [x + u * s, 14]]), 0.06); THINGS[what](p, frame(x, y, s), word); }, { id: 't' + i, ppu: 100, near: names.length > 1 ? 1.6 : 1.3 })));
    for (const [n, x, w] of names) f.push(plinth(n, x, w, 0.78));
    if (chair !== undefined) f.push(put(-3.5, [chair - 2.4, 0.7, 5.4, 3.9], p => invalid(p, chair, 0.78, 'back'), { from: 'right' }), put(-3.0, [chair - 2.4, 0.7, 5.4, 2.4], p => invalid(p, chair, 0.78, 'front'), { from: 'right' }));
    return { flats: f, floor: FL.wood(77, 0.5) };
  }

  /* Who loves whom, on ribbons that come down between the people. */
  const ROW = [['ALYOSHA', -6.4], ['IVAN', -3.9], ['KATERINA', -1.35], ['DMITRI', 1.25], ['GRUSHENKA', 3.8], ['FYODOR', 6.35]];
  function standing() {
    const f = [sheet(-10, 10, 0.55, 10.2)];
    /* from a to b, with the point at b */
    const ribbon = (id, a, b, y, word, col, off = 0) => { const t = b > a ? 1 : -1, l = Math.min(a, b), w = Math.abs(b - a); return put(-5.0, [l - 0.5, y - 0.9, w + 1, 1.8], p => { p.piece(poly([[a, y - 0.36], [b - 0.66 * t, y - 0.36], [b - 0.66 * t, y - 0.7], [b, y], [b - 0.66 * t, y + 0.7], [b - 0.66 * t, y + 0.36], [a, y + 0.36], [a + 0.24 * t, y]]), { tone: 1, dir: 0, edge: 0.1 }); const s = Math.min(0.5, (w - 1.0) / (word.length * 0.5)); text(p, word, (a + b) / 2 - 0.18 * t + off, y - s * 0.32, s, { face: 'bold italic' }); }, { id, spot: HUE[col] || col, spotK: 0.62, self: 0.3 }); };
    f.push(ribbon('r0', -1.5, 1.25, 7.0, 'engaged to', 'ka'), ribbon('r1', 1.4, 3.75, 5.9, 'loves', 'dm'), ribbon('r2', 6.35, 4.0, 5.9, 'wants', 'fy'), ribbon('r3', 1.4, 6.4, 7.0, 'wants money from', 'dm'), ribbon('r4', -4.0, -1.6, 5.9, 'loves', 'iv'), ribbon('r5', 6.4, -6.5, 8.15, 'they all trust', '#d8c48c', -2.2));
    for (const [n, x] of ROW) f.push(plinth(n, x, 2.34, 0.7, -3.3, 0.33));
    return { flats: f, floor: FL.wood(77, 0.5) };
  }
  KT.ROW = ROW;
  Object.assign(KT.SETS, { character, standing });
  KT.THINGS = Object.keys(THINGS);
})();
