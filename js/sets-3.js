/* Scenery for the two months, November, the trial and the epilogue. Chapter numbers mark what the book describes. */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, rect, seeded } = KT;
  const { open, boards, logs, branch, folds, icon, hangingLamp, chair, pot, paper, window_, door, table, candlestick, flames, sofa, stove, mirror, picture, beamTop, skyFlat, tree, fence, house, glowFlat, wheel, horse, FL, put, FULL, bushAt, dome, samovar, bottle, cup, plate } = KT.KIT;
  const NIGHTBLUE = '#7fa6c9';

  /* ---------- pieces ---------- */
  /* One head in a crowd, in profile. m = 1 looks right. */
  function bust(p, x, y, s, m, kind = 'short', tone = 0.5) {
    const q = (u, v, c) => [x + u * s * m, y + v * s, c], B = a => blob(a.map(z => q(...z))), at = (u, v) => q(u, v).slice(0, 2), ln = (a, w, t = 0) => p.line(open(a.map(z => at(...z))), w * s, t, 0);
    p.piece(B([[-0.95, -0.7, 1], [-0.88, 0.02], [-0.42, 0.32], [0.28, 0.34], [0.62, 0.0], [0.72, -0.7, 1]]), { tone, dir: 84, puff: 0.3 * s, edge: 0.07 * s });
    p.piece(B([[-0.24, 0.16], [-0.24, 0.6], [0.2, 0.6], [0.26, 0.2]]), { tone: 0.75, dir: 10, edge: 0.05 * s });
    p.piece(B([[-0.42, 0.95], [-0.38, 1.35], [0.0, 1.52], [0.36, 1.4], [0.42, 1.14], [0.64, 0.94, 1], [0.46, 0.87], [0.47, 0.7], [0.34, 0.5], [0.0, 0.48], [-0.3, 0.62]]), { tone: 1, dir: 12, puff: 0.2 * s, edge: 0.06 * s });
    p.cut(oval(...at(0.27, 1.1), 0.07 * s, 0.05 * s), { tone: 0 }); ln([[0.14, 1.23], [0.42, 1.24]], 0.06); ln([[0.26, 0.69], [0.45, 0.71]], 0.05); ln([[-0.12, 1.08], [-0.02, 1.0], [-0.1, 0.9]], 0.05);
    if (kind === 'kerchief' || kind === 'bonnet') { p.piece(B([[0.34, 1.42], [0.12, 1.2], [0.04, 0.8], [0.2, 0.46], [-0.2, 0.36], [-0.5, 0.6], [-0.56, 1.2], [-0.2, 1.62], [0.2, 1.6]]), { tone: kind === 'bonnet' ? 0.95 : 0.6, dir: 100, puff: 0.16 * s, edge: 0.06 * s }); if (kind === 'bonnet') for (let i = 0; i < 4; i++) p.piece(oval(...at(-0.5 + i * 0.22, 1.62 + (i % 2) * 0.1), 0.15 * s), { tone: 1, dir: i * 50, puff: 0.07 * s, edge: 0.04 * s }); return; }
    if (kind !== 'bald') p.piece(B([[0.38, 1.34], [0.12, 1.28], [-0.06, 1.06], [-0.2, 0.8], [-0.44, 0.76], [-0.5, 1.2], [-0.3, 1.52], [0.06, 1.62], [0.36, 1.52]]), { tone: kind === 'grey' ? 0.9 : 0.28, dir: 130, puff: 0.1 * s, edge: 0.06 * s });
    if (kind === 'bald') p.piece(B([[-0.44, 1.12], [-0.2, 1.1], [-0.16, 0.8], [-0.44, 0.76]]), { tone: 0.8, dir: 100, edge: 0.05 * s });
    if (kind === 'beard' || kind === 'grey') p.piece(B([[-0.08, 0.92], [0.18, 0.78], [0.5, 0.78], [0.54, 0.5], [0.3, 0.08], [0.08, 0.3]]), { tone: kind === 'grey' ? 0.9 : 0.35, dir: 80, puff: 0.1 * s, edge: 0.06 * s });
  }
  /* One head from behind: the public, sitting between you and the court. */
  function nape(p, x, y, s, kind, tone = 0.25) {
    const q = (u, v, c) => [x + u * s, y + v * s, c], B = a => blob(a.map(z => q(...z)));
    p.piece(B([[-1.0, -0.9, 1], [-0.95, 0.0], [-0.42, 0.34], [0.42, 0.34], [0.95, 0.0], [1.0, -0.9, 1]]), { tone, dir: 90, puff: 0.3 * s, edge: 0.08 * s });
    p.piece(oval(x, y + 0.86 * s, 0.42 * s, 0.54 * s), { tone: kind === 'bald' ? 0.8 : kind === 'grey' ? 0.7 : 0.3, dir: 95, puff: 0.24 * s, edge: 0.08 * s });
    for (const a of [-0.24, -0.08, 0.08, 0.24]) p.line(open([[x + a * s, y + 1.3 * s], [x + a * 1.3 * s, y + 0.5 * s]]), 0.03 * s, kind === 'bald' ? 0 : 0.8, 90);
    if (kind === 'bun') { p.piece(oval(x, y + 1.32 * s, 0.26 * s, 0.22 * s), { tone: 0.45, dir: 30, puff: 0.12 * s, edge: 0.07 * s }); p.piece(oval(x + 0.2 * s, y + 1.2 * s, 0.1 * s), { tone: 1, puff: 0.05 * s, edge: 0.05 * s }); }
    if (kind === 'hat') { p.piece(B([[-0.62, 1.1], [-0.2, 1.0], [0.3, 1.02], [0.66, 1.16], [0.46, 1.5], [0, 1.62], [-0.44, 1.48]]), { tone: 0.6, dir: 10, puff: 0.18 * s, edge: 0.08 * s }); p.piece(B([[-0.5, 1.2], [-0.3, 1.36], [0.3, 1.36], [0.54, 1.22], [0.3, 1.2], [-0.3, 1.18]]), { tone: 1, dir: 0, puff: 0.06 * s, edge: 0.05 * s }); }
    if (kind === 'bonnet') p.piece(B([[-0.5, 0.5], [-0.6, 1.0], [-0.34, 1.5], [0.34, 1.5], [0.6, 1.0], [0.5, 0.5], [0, 0.4]]), { tone: 0.75, dir: 92, puff: 0.24 * s, edge: 0.08 * s });
  }
  function eagle(p, x, y, s, tone = 1) {
    const q = (u, v, c) => [x + u * s, y + v * s, c], B = a => blob(a.map(z => q(...z))), o = (dir, puff = 0.1) => ({ tone, dir, puff: puff * s, edge: 0.05 * s });
    for (const m of [-1, 1]) {
      for (let i = 0; i < 6; i++) { // long flight feathers, spread and pointing down, the outermost highest
        const a = 1.02 - i * 0.43, x0 = 0.62 - i * 0.07, y0 = 0.98 - i * 0.13, l = 0.86 - i * 0.07, c = Math.cos(a), n = Math.sin(a), w = 0.115;
        p.piece(B([[(x0 - n * w) * m, y0 + c * w], [(x0 + c * l * 0.6 - n * w * 1.2) * m, y0 + n * l * 0.6 + c * w * 1.2], [(x0 + c * l) * m, y0 + n * l, 1], [(x0 + c * l * 0.6 + n * w * 1.2) * m, y0 + n * l * 0.6 - c * w * 1.2], [(x0 + n * w) * m, y0 - c * w]]), o(a * 57 * m, 0.05));
      }
      p.piece(B([[0.06 * m, 0.72], [0.34 * m, 1.06], [0.7 * m, 1.2], [0.82 * m, 1.02], [0.6 * m, 0.66], [0.36 * m, 0.22], [0.1 * m, 0.16]]), o(50 * m)); // the shoulder
      p.piece(B([[0.02 * m, 0.7], [0.06 * m, 1.06], [0.2 * m, 1.34], [0.4 * m, 1.42], [0.54 * m, 1.32], [0.74 * m, 1.18, 1], [0.52 * m, 1.18], [0.4 * m, 1.12], [0.3 * m, 0.94], [0.28 * m, 0.66]]), o(90, 0.08)); p.cut(oval(x + 0.42 * m * s, y + 1.3 * s, 0.045 * s), { tone: 0 });
      p.piece(B([[0.1 * m, -0.18], [0.34 * m, -0.34], [0.52 * m, -0.62, 1], [0.36 * m, -0.56, 1], [0.32 * m, -0.7, 1], [0.22 * m, -0.52], [0.04 * m, -0.36]]), o(60 * m, 0.05));
    }
    p.piece(B([[-0.32, 0.74], [0, 0.88], [0.32, 0.74], [0.3, 0.1], [0, -0.3], [-0.3, 0.1]]), o(90, 0.18)); p.piece(B([[-0.12, -0.2], [-0.26, -0.82, 1], [0, -0.96, 1], [0.26, -0.82, 1], [0.12, -0.2]]), o(90, 0.05));
    p.piece(B([[-0.17, 0.62, 1], [0.17, 0.62, 1], [0.17, 0.26], [0, 0.08, 1], [-0.17, 0.26]]), { tone: 0.1, dir: 0, edge: 0.05 * s });
    p.piece(poly([q(-0.2, 1.5), q(0.2, 1.5), q(0.3, 1.8), q(0.12, 1.66), q(0, 1.88), q(-0.12, 1.66), q(-0.3, 1.8)].map(z => z.slice(0, 2))), { tone, dir: 0, edge: 0.05 * s });
  }
  /* A horse at full stretch, cut as one dark shape with the light caught along its back. */
  function steed(p, x, y, s, { tone = 0.1, phase = 0, dip = 0, bow = false } = {}) {
    const h = (u, v) => v - dip * Math.max(0, u - 0.4) * 0.55, q = (u, v, c) => [x + u * s, y + h(u, v) * s, c], B = a => blob(a.map(z => q(...z))), o = { tone, dir: 12, edge: 0.05 }, w = Math.sin(phase) * 0.22;
    const leg = pts => { branch(p, pts.map(a => [x + a[0] * s, y + a[1] * s]), 0.15 * s, 0.05 * s, o); const e = pts[pts.length - 1], d = pts[pts.length - 2], a = Math.atan2(e[1] - d[1], e[0] - d[0]); p.piece(blob([[-0.03, 0.07], [0.14, 0.1, 1], [0.14, -0.1, 1], [-0.03, -0.07]].map(([u, v, c]) => [x + (e[0] + u * Math.cos(a) - v * Math.sin(a)) * s, y + (e[1] + u * Math.sin(a) + v * Math.cos(a)) * s, c])), o); };
    leg([[0.75, 1.25], [1.3 + w, 1.0], [1.72 + w, 1.12]]); leg([[-0.85, 1.35], [-1.25 - w, 0.95], [-1.95 - w, 0.86]]);
    p.piece(B([[-1.05, 1.62], [-1.5, 1.86], [-2.1, 1.7], [-2.75, 1.86, 1], [-2.3, 1.5], [-2.55, 1.36, 1], [-1.9, 1.38], [-1.4, 1.46], [-1.05, 1.36]]), { ...o, dir: 170 });
    p.piece(B([[-1.16, 1.5], [-0.98, 1.8], [-0.4, 1.74], [0.2, 1.72], [0.62, 1.92], [0.98, 2.34], [1.28, 2.66], [1.34, 2.94, 1], [1.46, 2.68], [1.74, 2.46], [2.06, 2.16], [2.04, 2.0], [1.84, 1.97], [1.56, 2.16], [1.36, 2.12], [1.18, 1.72], [1.1, 1.32], [0.8, 1.04], [0.2, 1.06], [-0.44, 1.2], [-0.84, 1.14]]), { ...o, puff: 0.3 * s });
    p.piece(B([[1.34, 2.74], [1.02, 2.72], [0.6, 2.98, 1], [0.78, 2.6], [0.3, 2.72, 1], [0.56, 2.36], [0.02, 2.36, 1], [0.42, 2.02], [0.72, 1.98], [1.04, 2.36]]), { ...o, tone: tone * 0.6, dir: 165 });
    leg([[0.92, 1.3], [1.46 - w, 1.36], [1.78 - w, 0.86]]); leg([[-0.74, 1.35], [-0.96 + w, 0.8], [-1.6 + w, 0.5]]);
    const hi = (a, k = 0.045) => p.line(open(a.map(z => q(...z).slice(0, 2))), k * s, 1, 0); hi([[-1.12, 1.6], [-0.96, 1.78], [-0.4, 1.72], [0.2, 1.7], [0.5, 1.82]]); hi([[1.46, 2.66], [1.74, 2.44], [2.04, 2.15]]); hi([[1.1, 1.4], [1.2, 1.76], [1.36, 2.1]], 0.035); p.cut(oval(...q(1.52, 2.44).slice(0, 2), 0.05 * s), { tone: 1 });
    hi([[1.66, 2.5], [1.58, 2.16]], 0.03); hi([[0.62, 1.88], [0.7, 1.4], [0.62, 1.06]], 0.05); hi([[2.0, 2.08], [1.2, 1.9], [0.2, 1.62], [-1.0, 1.5], [-2.6, 1.7]], 0.025);
    if (bow) { const c = [[0.62, 1.5], [0.42, 2.5], [0.62, 3.3], [1.05, 3.62], [1.5, 3.3], [1.68, 2.5], [1.4, 1.5]].map(z => q(...z).slice(0, 2)); p.line(open(c), 0.17 * s, 0); p.line(open(c), 0.1 * s, 1, 30); const b = q(1.05, 3.4); p.piece(blob([[b[0], b[1] + 0.14, 1], [b[0] + 0.14 * s, b[1] - 0.1], [b[0] + 0.17 * s, b[1] - 0.3, 1], [b[0] - 0.17 * s, b[1] - 0.3, 1], [b[0] - 0.14 * s, b[1] - 0.1]]), { tone: 1, dir: 0, edge: 0.04 }); }
  }
  const paned = (p, x, y, w, h, night) => { p.piece(blob([[x - 0.25, y - 0.2, 1], [x - 0.25, y + h * 0.86], [x + w / 2, y + h + 0.3], [x + w + 0.25, y + h * 0.86], [x + w + 0.25, y - 0.2, 1]]), { tone: 0.9, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(blob([[x, y, 1], [x, y + h * 0.84], [x + w / 2, y + h], [x + w, y + h * 0.84], [x + w, y, 1]]), { tone: night ? 0.06 : 1, dir: 118, edge: 0.05 }); for (let i = 1; i < 3; i++) p.piece(rect(x + w * i / 3 - 0.05, y, 0.1, h * 0.93), { tone: 0.5, dir: 90 }); for (let i = 1; i < 5; i++) p.piece(rect(x, y + h * i / 5 - 0.05, w, 0.1), { tone: 0.5, dir: 0 }); };
  const balusters = (p, x0, x1, y, h, tone = 0.8, step = 0.62) => { for (let x = x0 + step / 2; x < x1; x += step) p.piece(blob([[x - 0.09, y, 1], [x - 0.07, y + h * 0.14], [x - 0.17, y + h * 0.38], [x - 0.06, y + h * 0.66], [x - 0.09, y + h * 0.86, 1], [x + 0.09, y + h * 0.86, 1], [x + 0.06, y + h * 0.66], [x + 0.17, y + h * 0.38], [x + 0.07, y + h * 0.14], [x + 0.09, y, 1]]), { tone, dir: 0, puff: 0.1, edge: 0.05 }); p.piece(rect(x0, y + h * 0.84, x1 - x0, h * 0.18), { tone: 1, dir: 0, puff: 0.08, edge: 0.06 }); p.piece(rect(x0, y, x1 - x0, h * 0.1), { tone: 0.8, dir: 0, edge: 0.05 }); };
  const fringe = (p, x0, x1, y, h) => { p.piece(rect(x0, y, x1 - x0, 0.14), { tone: 1, dir: 0, edge: 0.04 }); for (let x = x0 + 0.08; x < x1; x += 0.17) p.line(open([[x, y], [x, y - h]]), 0.07, 1, 90); };
  /* wind made visible: long white cuts that blow across */
  const gusts = (z, sd, v, k = 1, every = 30) => put(z, [-34, 0.4, 64, 10.6], p => { const r = seeded(sd); for (let i = 0; i < 26 * k; i++) { const x0 = r() * 26, y = 0.9 + r() * 9.2, w = 1.6 + r() * 3.4, c = r() * 0.6 - 0.1; for (const o of [-34, -4]) p.line(open([[x0 + o, y], [x0 + o + w * 0.5, y + c], [x0 + o + w, y + c * 0.4]]), 0.05 + r() * 0.05, 1, 0); } }, { self: 0.55, drift: { v, every }, ppu: 34, from: 'left' });
  const cover = (p, x0, x1, y, h, tone = 0.95, r = seeded(5)) => { p.piece(blob([[x0, y, 1], [x0 + 0.05, y + h * 0.9], [x0 + (x1 - x0) * 0.3, y + h * 1.04], [x0 + (x1 - x0) * 0.66, y + h], [x1 - 0.1, y + h * 1.08], [x1 + 0.1, y + h * 0.7], [x1, y, 1]]), { tone, dir: 84, puff: 0.35, edge: 0.06, folds: g => { g.lineWidth = 0.1; g.strokeStyle = '#000'; for (let i = 0; i < 7; i++) { const a = x0 + (x1 - x0) * (i + 0.5) / 7; g.stroke(open([[a, y + h], [a + 0.15, y + h * 0.5], [a - 0.05, y]])); } } }); for (let i = 0; i < Math.floor((x1 - x0) / 0.62); i++) for (let j = 0; j < Math.floor(h / 0.4); j++) if ((i + j) % 2) p.cut(blob([[x0 + 0.35 + i * 0.62, y + 0.35 + j * 0.4, 1], [x0 + 0.47 + i * 0.62, y + 0.22 + j * 0.4], [x0 + 0.35 + i * 0.62, y + 0.09 + j * 0.4, 1], [x0 + 0.23 + i * 0.62, y + 0.22 + j * 0.4]]), { tone: 0.03 }); };
  const pillow = (p, x, y, w, h) => { p.piece(blob([[x, y + 0.05], [x - 0.08, y + h * 0.6], [x + w * 0.2, y + h], [x + w * 0.8, y + h * 0.95], [x + w + 0.08, y + h * 0.55], [x + w * 0.95, y]]), { tone: 1, dir: 30, puff: 0.22, edge: 0.06 }); };
  const crow = (p, x, y, s, m = 1) => { p.piece(blob([[x - 0.5 * s * m, y + 0.05 * s, 1], [x - 0.1 * s * m, y + 0.34 * s], [x + 0.2 * s * m, y + 0.5 * s], [x + 0.36 * s * m, y + 0.44 * s], [x + 0.56 * s * m, y + 0.34 * s, 1], [x + 0.32 * s * m, y + 0.26 * s], [x + 0.14 * s * m, y + 0.02 * s]]), { tone: 0.06, dir: 0, edge: 0.05 }); p.line(open([[x - 0.3 * s * m, y + 0.14 * s], [x + 0.06 * s * m, y + 0.28 * s]]), 0.035 * s, 0.9, 0); };

  /* ===================================================================== The two months ===================================================================== */
  /* Grushenka's bedroom in the sleet: Maximov "sat down on the sofa, drenched and scared" (XI.1). */
  function sickbed() {
    const f = [];
    f.push(put(-6.5, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.34, motif: 'diamond', dado: 1.4, step: 1.1 }); window_(p, -6.0, 2.9, 3.6, 5.0, { night: false, panes: [2, 3] }); p.cut(rect(-6.0, 2.9, 3.6, 5.0), { tone: 0.42, dir: 118 }); for (const x of [-4.2]) p.piece(rect(x - 0.06, 2.9, 0.12, 5.0), { tone: 0.8, dir: 90, edge: 0.04 }); for (const y of [4.6, 6.2]) p.piece(rect(-6.0, y, 3.6, 0.1), { tone: 0.8, dir: 0, edge: 0.04 }); const r = seeded(9); for (let i = 0; i < 46; i++) { const x = -5.9 + r() * 3.2, y = 3.3 + r() * 4.4; p.line(open([[x, y], [x + 0.28, y - 0.5]]), 0.045, 1, 60); } icon(p, 0.2, 5.4, 1.3, 1.8); }));
    f.push(put(-6.0, [-0.4, 3.4, 2.6, 5], p => hangingLamp(p, 0.85, 4.9, 8.4), { self: 0.5, spot: '#ffc766', spotK: 0.8 }));
    f.push(put(-5.6, [-9.8, 0, 6.6, 3.8], p => sofa(p, -9.3, 0, 5.6, { h: 1.6, tone: 0.5 }), { from: 'left' }));
    f.push(put(-3.0, [-8.6, 0, 4.6, 0.9], p => { p.piece(blob([[-8.2, 0.06], [-7.4, 0.3], [-6.0, 0.34], [-4.9, 0.22], [-4.4, 0.06], [-6, 0]]), { tone: 0.95, dir: 0, edge: 0.05 }); for (const [x, w] of [[-7.2, 0.5], [-5.8, 0.6]]) p.line(oval(x, 0.17, w, 0.08), 0.04); }, { from: 'down', self: 0.35 })); // what ran off him
    f.push(put(-5.2, [0.6, 0, 8.4, 5.6], p => { p.piece(blob([[1.0, 0, 1], [0.9, 3.0], [1.15, 3.6, 1], [1.4, 3.0], [1.4, 0, 1]]), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(7.7, 0, 0.36, 2.5), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(1.2, 0.5, 6.7, 0.8), { tone: 0.7, dir: 0, puff: 0.2, edge: 0.05 }); pillow(p, 1.5, 1.2, 1.9, 1.1); pillow(p, 1.55, 1.75, 1.7, 0.9); }, { from: 'right' }));
    f.push(put(-4.3, [2.4, 0, 6.2, 2.6], p => cover(p, 3.0, 7.9, 0.35, 1.62, 0.95), { from: 'right' }));
    f.push(put(-4.9, [5.2, 0, 4.4, 10], p => { p.piece(rect(5.3, 8.6, 4.2, 0.2), { tone: 1, dir: 0, edge: 0.05 }); folds(p, 6.9, 9.4, 0.05, 8.6, 6, { tone: 0.75, sway: 0.4 }); }, { from: 'right' }));
    f.push(put(-3.0, [-1.6, 0, 2.4, 4.2], p => { table(p, -0.4, 0, 1.6, 1.75, { tone: 0.9 }); bottle(p, -0.85, 1.85, 0.9, 0.5); bottle(p, -0.5, 1.85, 0.65, 0.8); cup(p, 0.1, 1.85, 0.9); }, { from: 'down' }));
    f.push(beamTop(8.9, 0.5));
    return { flats: f, floor: FL.wood(71, 0.42) };
  }
  /* The burial has half a sentence in the book (XI.6): "the funeral took place the day before he came back". The wire is what the chapter talks about. */
  function burial() {
    const f = [skyFlat('grey', { seed: 41 })];
    f.push(put(-10.4, [-15, 0, 30, 9.4], p => { p.piece(blob([[-15, 0, 1], [-15, 2.6, 1], [-9, 3.3], [-3, 2.4], [4, 2.9], [10, 2.2], [15, 2.9, 1], [15, 0, 1]]), { tone: 0.5, dir: 6, puff: 0.7, edge: 0.05 }); p.piece(rect(4.4, 2.4, 3.2, 2.4), { tone: 0.95, dir: 0, puff: 0.2, edge: 0.05 }); p.piece(rect(4.2, 4.66, 3.6, 0.24), { tone: 1, dir: 0, edge: 0.05 }); for (const x of [4.9, 6.0, 7.1]) p.piece(blob([[x - 0.22, 3.1, 1], [x - 0.22, 3.9], [x, 4.2], [x + 0.22, 3.9], [x + 0.22, 3.1, 1]]), { tone: 0.03, edge: 0.05 }); dome(p, 4.8, 4.8, 0.8, 1.2, 0.7); dome(p, 7.2, 4.8, 0.8, 1.2, 0.7); dome(p, 6.0, 4.7, 1.7, 2.4, 0.7); p.line(open([[6.0, 7.0], [6.0, 7.9]]), 0.09, 1, 90); p.line(open([[5.7, 7.6], [6.3, 7.6]]), 0.08, 1, 0); const r = seeded(6); for (let i = 0; i < 15; i++) { const x = -13 + i * 1.15 + r() * 0.5, h = 0.8 + r() * 0.7, y = 2.5 + Math.sin(i) * 0.2; p.line(open([[x, y], [x + 0.05, y + h]]), 0.1, 0.9, 90); p.line(open([[x - 0.26, y + h * 0.72], [x + 0.3, y + h * 0.74]]), 0.08, 0.9, 0); } }, { from: 'left' }));
    const poles = [[-11.5, 9.4], [-5.2, 9.1], [1.4, 8.9], [8.2, 9.2]], sag = (a, b, u, y) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.sin(u * 3.14) * 0.75 + y];
    f.push(put(-7.2, [-14, 0, 28, 10.6], p => {
      for (const [x, h] of poles) { p.piece(rect(x - 0.13, 0, 0.26, h + 0.5), { tone: 0.85, dir: 90, puff: 0.1, edge: 0.06 }); for (const y of [0.1, -0.5]) { p.piece(rect(x - 0.75, h + y, 1.5, 0.15), { tone: 0.85, dir: 0, edge: 0.05 }); for (const d of [-0.6, 0.6]) p.piece(blob([[x + d - 0.1, h + y + 0.15, 1], [x + d - 0.1, h + y + 0.4], [x + d + 0.1, h + y + 0.4], [x + d + 0.1, h + y + 0.15, 1]]), { tone: 1, dir: 0, edge: 0.04 }); } }
      const E = [[-18, 9.4], ...poles, [15, 9.2]]; for (const y of [0.32, -0.28]) for (let i = 0; i < E.length - 1; i++) p.line(open([0, 0.2, 0.4, 0.6, 0.8, 1].map(u => sag(E[i], E[i + 1], u, y))), 0.07, 0.02);
      for (const [i, u, m] of [[1, 0.3, 1], [1, 0.42, -1], [2, 0.55, 1], [2, 0.66, 1], [2, 0.76, -1], [3, 0.4, -1]]) crow(p, ...sag(E[i], E[i + 1], u, 0.34), 1.1, m);
    }, { from: 'right', self: 0.1 }));
    f.push(put(-7.1, [-16.4, 8.0, 3, 1.6], p => p.piece(oval(-15, 8.75, 0.2, 0.14), { tone: 1 }), { self: 1.3, spot: '#ffd070', spotK: 1, id: 'pulse' }));
    f.push(put(-4.2, [-3.6, 2.6, 7.6, 2.4], p => { p.piece(poly([[-2.9, 3.0], [2.9, 3.0], [3.35, 3.55], [2.8, 4.2], [-2.8, 4.2], [-3.1, 3.5]]), { tone: 0.85, dir: 0, puff: 0.3, edge: 0.07 }); p.piece(poly([[-3.0, 3.86], [3.0, 3.86], [2.6, 4.42], [-2.6, 4.42]]), { tone: 1, dir: 0, puff: 0.16, edge: 0.06 }); p.line(open([[-1.2, 4.2], [0.8, 4.2]]), 0.1); p.line(open([[-0.6, 4.02], [-0.6, 4.38]]), 0.1); for (const x of [-2.2, 0, 2.2]) p.piece(rect(x - 0.1, 3.02, 0.2, 0.8), { tone: 0.3, dir: 90, edge: 0.04 }); }, { from: 'left', id: 'coffin', self: 0.12 }));
    f.push(put(-2.2, [2.6, 0, 6.6, 3.8], p => { p.piece(blob([[2.9, 0, 1], [3.5, 0.8], [4.5, 1.5], [5.8, 1.7], [7.4, 1.2], [8.6, 0.4], [9, 0, 1]]), { tone: 0.42, dir: 30, puff: 0.5, edge: 0.07 }); const r = seeded(18); for (let i = 0; i < 40; i++) { const u = r(), x = 3.4 + u * 4.8; p.piece(oval(x, r() * 1.3 * Math.sin(u * 3), 0.14 + r() * 0.12, 0.1), { tone: 0.3 + r() * 0.5, dir: r() * 180, puff: 0.05, edge: 0.04 }); } p.piece(rect(6.0, 1.1, 0.16, 2.2), { tone: 0.95, dir: 90, edge: 0.05 }); p.piece(rect(5.75, 3.2, 0.66, 0.15), { tone: 0.95, dir: 0, edge: 0.05 }); }, { from: 'right' }));
    f.push(put(-1.7, [1.0, 0, 3.4, 0.9], p => p.piece(blob([[1.2, 0.05, 1], [1.7, 0.5, 1], [3.9, 0.5, 1], [3.5, 0.05, 1]]), { tone: 0.01, edge: 0.09 }), { from: 'down' }));
    return { flats: f, floor: FL.road(73) };
  }
  /* The town hospital (XI.6); and, small, the prison ward with "a grating over the window" (Epilogue, 2) */
  function ward({ small = false } = {}) {
    const f = [], bedEnd = (p, x) => { p.line(open([[x, 0], [x, 2.6], [x + 0.12, 2.86], [x + 0.24, 2.6], [x + 0.24, 0]]), 0.12, 0.95, 90); };
    if (!small) {
      f.push(put(-6.8, FULL, p => { p.piece(rect(-13, 0, 26, 12.4), { tone: 0.86, dir: 0 }); p.piece(rect(-13, 0, 26, 3.0), { tone: 0.5, dir: 90, edge: 0.06 }); p.piece(rect(-13, 2.95, 26, 0.16), { tone: 1, dir: 0, edge: 0.05 }); const r = seeded(4); for (let i = 0; i < 26; i++) { const x = -12 + r() * 24, y = 3.6 + r() * 6; p.line(open([[x, y], [x + 0.6 + r(), y + (r() - 0.5) * 0.4]]), 0.035); } for (const x of [-7.2, -1.2, 4.8]) paned(p, x, 3.8, 2.3, 4.6); }));
      f.push(put(-5.6, [1.8, 0, 7.8, 4.8], p => { // "a tradesman of the town, swollen with dropsy"
        bedEnd(p, 2.3); bedEnd(p, 8.9); p.piece(rect(2.4, 0.6, 6.6, 0.55), { tone: 0.8, dir: 0, edge: 0.05 }); pillow(p, 7.3, 1.1, 1.6, 1.0);
        p.piece(oval(7.45, 2.2, 0.66, 0.6), { tone: 1, dir: 10, puff: 0.35, edge: 0.07 }); p.piece(blob([[7.0, 1.7], [7.1, 1.2], [7.8, 1.1], [7.9, 1.7]]), { tone: 0.55, dir: 80, edge: 0.05 }); p.piece(blob([[7.3, 2.5], [7.26, 2.74], [7.44, 2.84], [7.5, 2.52]]), { tone: 1, dir: 0, puff: 0.08, edge: 0.05 }); p.line(open([[7.0, 2.44], [7.14, 2.38], [7.2, 2.46]]), 0.05); p.line(open([[6.86, 2.18], [7.0, 2.06]]), 0.05);
        p.piece(blob([[2.6, 0.7, 1], [2.7, 1.9], [3.5, 2.6], [4.4, 3.9], [5.7, 4.3], [6.6, 3.4], [7.0, 1.9], [7.1, 0.7, 1]]), { tone: 0.95, dir: 82, puff: 1.1, edge: 0.07, folds: g => { g.lineWidth = 0.12; g.strokeStyle = '#000'; for (const a of [[3.4, 2.2, 3.3], [4.6, 3.8, 4.2], [5.6, 4.0, 5.8], [6.4, 3.0, 6.7]]) g.stroke(open([[a[0], a[1]], [a[2], 0.8]])); } });
      }, { from: 'right' }));
      f.push(put(-4.4, [-7.4, 0, 6.6, 3.4], p => { bedEnd(p, -7.0); bedEnd(p, -1.6); p.piece(rect(-6.9, 0.55, 5.5, 0.6), { tone: 0.8, dir: 0, edge: 0.05 }); pillow(p, -6.8, 1.1, 1.5, 1.2); }, { from: 'left' }));
      f.push(put(-3.4, [-6.0, 0, 5.0, 2.4], p => { p.piece(blob([[-5.4, 0.55, 1], [-5.3, 1.5], [-4.0, 1.75], [-2.6, 1.68], [-1.7, 1.75], [-1.45, 1.3], [-1.6, 0.55, 1]]), { tone: 0.62, dir: 88, puff: 0.35, edge: 0.06 }); for (const y of [0.85, 1.15]) p.line(open([[-5.35, y], [-3.4, y + 0.12], [-1.55, y]]), 0.09, 1, 0); }, { from: 'left' }));
      f.push(put(-3.0, [-0.9, 0, 1.8, 3.2], p => { p.piece(rect(-0.6, 0, 1.1, 1.7), { tone: 0.6, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(rect(-0.75, 1.66, 1.4, 0.16), { tone: 1, dir: 0, edge: 0.05 }); bottle(p, -0.3, 1.82, 0.9, 0.6); cup(p, 0.25, 1.82, 0.9); }, { from: 'down' }));
      return { flats: f, floor: FL.wood(75, 0.8) };
    }
    f.push(put(-6.2, FULL, p => { const r = seeded(14); for (let i = 0; i < 18; i++) for (let j = 0; j < 14; j++) p.piece(rect(-13 + j * 1.9 + (i % 2) * 0.95, i * 0.7, 1.86, 0.66), { tone: 0.3 + r() * 0.14, dir: (r() - 0.5) * 8, puff: 0.1, edge: 0.04 });
      p.piece(rect(-4.6, 4.7, 3.6, 3.3), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(-4.2, 5.05, 2.8, 2.6), { tone: 1, dir: 118, edge: 0.05 }); for (let i = 1; i < 6; i++) p.piece(rect(-4.2 + i * 0.467 - 0.06, 5.05, 0.12, 2.6), { tone: 0.03 }); for (let i = 1; i < 5; i++) p.piece(rect(-4.2, 5.05 + i * 0.52 - 0.06, 2.8, 0.12), { tone: 0.03 });
      p.piece(rect(4.6, 0, 3.0, 6.0), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(4.9, 0, 2.4, 5.7), { tone: 0.02, edge: 0.05 }); }));
    f.push(put(-6.1, [-1.6, 0, 6.6, 7.0], p => { for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const x = -1.0 + i * 0.62 + j * 0.42, y = 4.6 - j * 0.78 + i * 0.02; p.piece(poly([[x, y], [x + 0.46, y - 0.02], [x + 0.82, y - 0.64], [x + 0.36, y - 0.62]]), { tone: 1, dir: 118 }); } }, { self: 0.2, spot: '#ffe9b8', spotK: 0.5 })); // the grating's light, thrown on the wall
    f.push(put(-4.6, [-6.4, 0, 7.6, 3.4], p => { bedEnd(p, -5.9); bedEnd(p, 0.3); p.piece(rect(-5.8, 0.55, 6.2, 0.6), { tone: 0.8, dir: 0, edge: 0.05 }); p.piece(rect(-5.75, 0.98, 6.1, 0.24), { tone: 1, dir: 84, puff: 0.1, edge: 0.05 }); pillow(p, -5.7, 1.15, 1.4, 1.0); }, { from: 'left' }));
    f.push(put(-3.2, [-7.6, 0, 2.6, 3.4], p => { p.piece(rect(-7.2, 1.4, 1.7, 0.18), { tone: 1, dir: 0, edge: 0.05 }); for (const x of [-7.05, -5.8]) p.piece(rect(x, 0, 0.16, 1.4), { tone: 0.7, dir: 90, edge: 0.04 }); p.piece(blob([[-6.8, 1.58, 1], [-7.0, 2.0], [-5.7, 2.0], [-5.9, 1.58, 1]]), { tone: 1, dir: 0, puff: 0.14, edge: 0.05 }); }, { from: 'left' }));
    f.push(beamTop(8.7, 0.35));
    return { flats: f, floor: FL.wood(77, 0.45) };
  }
  /* Marya Kondratyevna's cottage: "The walls were gay with blue paper ... and in the cracks under it cockroaches swarmed" (XI.7).
     state: 'visit' (the second time), 'sofa' (the third: table drawn up, a bed made on it), 'after' */
  function cottage({ state = 'visit' } = {}) {
    const f = [], after = state === 'after', sofaIn = state !== 'visit';
    f.push(put(-6.2, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: after ? 0.34 : 0.62, motif: 'flower', step: 0.92 }); for (const x of [-2.9, 3.9]) { window_(p, x, 3.7, 1.8, 2.4, { panes: [2, 2] }); } icon(p, 6.6, 5.7, 1.3, 1.8); icon(p, 8.0, 5.9, 0.9, 1.3, { child: false }); for (const [x, y, w] of [[-0.6, 6.6, 1.7], [1.4, 2.9, 1.3], [-5.0, 7.0, 1.4]]) { p.cut(blob([[x, y, 1], [x + w * 0.4, y + 0.16, 1], [x + w, y - 0.05, 1], [x + w * 0.8, y - 0.55, 1], [x + w * 0.5, y - 0.38, 1], [x + w * 0.2, y - 0.8, 1]]), { tone: 0.03 }); } }, { spot: NIGHTBLUE, spotK: after ? 0.25 : 0.55 }));
    if (!after) for (const [k, x, y, w, n, sd] of [[0, -0.6, 6.0, 2.2, 16, 5], [1, 1.2, 2.3, 1.8, 12, 9], [2, -5.2, 6.2, 1.8, 12, 13]]) f.push(put(-6.12, [x - 0.4, y - 0.8, w + 0.8, 2.2], p => { const r = seeded(sd); for (let i = 0; i < n; i++) { const a = x + r() * w, b = y - 0.5 + r() * 1.5, t = r() * 6.28, c = Math.cos(t), s = Math.sin(t); p.piece(oval(a, b, 0.12, 0.085), { tone: 0.02, edge: 0.06 }); for (const d of [-0.07, 0.03]) p.line(open([[a + c * d - s * 0.2, b + s * d + c * 0.2], [a + c * d + s * 0.2, b + s * d - c * 0.2]]), 0.035); p.line(open([[a, b + 0.03], [a + 0.06, b + 0.03]]), 0.03, 1); } }, { jog: { rate: 3.2 + k, up: 0.07, phase: k * 2, tip: 0.02 } }));
    f.push(put(-5.4, [-9.6, 0, 4.4, 9.4], p => { stove(p, -9.0, 0, 3.2, 6.6); p.piece(rect(-8.0, 6.85, 1.2, 2.5), { tone: 0.9, dir: 0, puff: 0.2, edge: 0.05 }); }, { from: 'left' }));
    f.push(put(-5.35, [-8.6, 0.2, 2.6, 1.4], p => { if (after) return; p.piece(blob([[-8.1, 0.36, 1], [-8.1, 0.95], [-7.4, 1.2], [-6.7, 0.95], [-6.7, 0.36, 1]]), { tone: 1, dir: 20 }); for (let i = 0; i < 9; i++) p.cut(oval(-7.95 + i * 0.15, 0.55 + (i % 3) * 0.13, 0.07), { tone: 0.1 }); }, { self: after ? 0 : 0.8, spot: '#ff7a38', spotK: 1, from: 'left' }));
    f.push(put(-5.9, [-3.6, 2.9, 9.8, 2.3], p => { const r = seeded(21); pot(p, -2.0, 3.45, 0.95, r); pot(p, 4.8, 3.45, 0.95, r); }));
    if (sofaIn) f.push(put(-4.9, [-4.4, 0, 9.2, 4.2], p => { sofa(p, -3.7, 0, 7.4, { h: 1.75, tone: 0.45 }); if (!after) { p.piece(blob([[-3.3, 1.1, 1], [-3.2, 1.5], [0, 1.62], [3.2, 1.5], [3.4, 1.1, 1]]), { tone: 1, dir: 6, puff: 0.2, edge: 0.05 }); } pillow(p, 1.9, 1.35, 1.6, 1.15); }, { from: 'right' }));
    else f.push(put(-5.0, [-4.6, 0, 11, 1.6], p => { for (const [a, b] of [[-4.2, 0.2], [2.4, 6.0]]) { p.piece(rect(a, 0.95, b - a, 0.24), { tone: 0.9, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [a + 0.3, b - 0.5]) p.piece(rect(x, 0, 0.22, 0.95), { tone: 0.6, dir: 90, edge: 0.05 }); } }, { from: 'right' }));
    const tx = sofaIn ? 0.2 : 0.9, tz = sofaIn ? -2.9 : -3.1;
    f.push(put(tz, [tx - 2.4, 0, 4.8, 4.2], p => { table(p, tx, 0, 3.4, 1.55, { tone: 1 }); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) p.cut(blob([[tx - 1.4 + i * 0.55, 0.34 + j * 0.45, 1], [tx - 1.26 + i * 0.55, 0.22 + j * 0.45], [tx - 1.4 + i * 0.55, 0.1 + j * 0.45, 1], [tx - 1.54 + i * 0.55, 0.22 + j * 0.45]]), { tone: 0.15 }); }, { from: 'down', spot: '#f2a8bd', spotK: after ? 0.2 : 0.45 }));
    f.push(put(tz + 0.05, [tx - 2.2, 1.4, 4.4, 3.2], p => {
      if (state === 'visit') { samovar(p, tx + 1.0, 1.62, 0.95); cup(p, tx - 1.25, 1.62, 1); candlestick(p, tx + 0.1, 1.62, 1.0); }
      if (state === 'sofa') { candlestick(p, tx + 1.35, 1.62, 0.9); }
      if (after) { samovar(p, tx + 1.05, 1.62, 1.0); candlestick(p, tx + 0.1, 1.62, 0.95); p.line(oval(tx - 1.25, 1.72, 0.18, 0.09), 0.06, 1, 0); p.line(oval(tx - 0.86, 1.72, 0.18, 0.09), 0.06, 1, 0); }
    }, { from: 'down' }));
    if (state === 'sofa') f.push(put(tz + 0.09, [tx - 1.8, 1.5, 2.6, 1.4], p => { p.piece(poly([[tx - 1.5, 1.62], [tx + 0.1, 1.62], [tx + 0.1, 2.02], [tx - 1.5, 2.02]]), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.06 }); p.piece(poly([[tx - 1.55, 2.0], [tx + 0.12, 2.0], [tx - 0.1, 2.24], [tx - 1.3, 2.24]]), { tone: 1, dir: 12, edge: 0.05 }); }, { spot: '#e8c23a', spotK: 0.9, id: 'book' })); // "a thick book in yellow cover"
    if (after) f.push(put(tz + 0.09, [tx - 0.9, 1.4, 1.6, 1.4], p => { p.piece(poly([[tx - 0.55, 1.66], [tx - 0.4, 2.42], [tx + 0.42, 2.36], [tx + 0.3, 1.62]]), { tone: 1, dir: 0, edge: 0.06 }); for (let i = 0; i < 4; i++) p.line(open([[tx - 0.38 + i * 0.02, 2.24 - i * 0.13], [tx + 0.24 - (i % 2) * 0.12, 2.2 - i * 0.13]]), 0.045); }, { self: 0.85, id: 'note' }));
    f.push(flames([[tx + (sofaIn && !after ? 1.35 : 0.1), 2.6 + (after ? -0.05 : 0), 1]], tz + 0.12));
    if (after) f.push(put(-5.7, [-4.9, 3.6, 2.6, 4.6], p => { p.g.save(); p.g.translate(1.5, -1.8); p.piece(oval(-5.2, 8.5, 0.16), { tone: 1, dir: 45, puff: 0.1, edge: 0.06 }); p.line(open([[-5.2, 8.5], [-5.22, 7.7], [-5.16, 6.9], [-5.2, 6.35]]), 0.13, 1, 90); for (const d of [-0.12, 0.02, 0.13]) p.line(open([[-5.2, 6.4], [-5.2 + d, 6.08]]), 0.05, 1, 90); p.g.restore(); }, { self: 0.6, spot: '#46ad46', spotK: 1, id: 'cord' })); // the nail, and a thread cut through
    if (state === 'sofa') f.push(put(-6.0, [-1.2, 2.0, 5.2, 6.6], p => { const S = { tone: 0.02, edge: 0.05 }; // "he leaned right out of the window. I snatched up that iron paper-weight"
      p.piece(rect(2.5, 2.4, 0.22, 5.4), S); p.piece(rect(2.5, 4.1, 1.3, 0.2), S); p.piece(blob([[1.5, 2.4, 1], [1.4, 4.2], [1.9, 5.0], [2.7, 5.2], [3.2, 4.9], [2.9, 4.4], [2.3, 4.0], [2.3, 2.4, 1]]), S); p.piece(blob([[2.7, 4.8], [2.8, 5.5], [3.3, 5.75], [3.7, 5.5], [3.96, 5.2, 1], [3.7, 5.0], [3.5, 4.7]]), S);
      p.piece(blob([[-0.6, 2.4, 1], [-0.7, 4.6], [-0.3, 5.9], [0.3, 6.1], [0.75, 5.6], [0.6, 4.4], [0.7, 2.4, 1]]), S); p.piece(blob([[-0.2, 6.0], [-0.24, 6.7], [0.1, 7.1], [0.56, 6.95], [0.86, 6.62, 1], [0.6, 6.4], [0.5, 6.05]]), S); p.line(open([[0.4, 5.6], [1.05, 6.6], [1.5, 7.4]]), 0.34); p.line(open([[0.4, 5.6], [1.05, 6.6], [1.5, 7.4]]), 0.3, 0.02); p.piece(poly([[1.2, 7.3], [1.9, 7.3], [2.0, 7.9], [1.7, 8.2], [1.4, 8.2], [1.1, 7.9]]), S);
    }, { id: 'shadow', from: 'up' }));
    f.push(beamTop(8.9, 0.4));
    return { flats: f, floor: FL.wood(79, after ? 0.32 : 0.5) };
  }
  /* The drunken letter as big as a wall: "a dirty piece of ordinary paper ... figures scrawled on the back of it" (XI.7) */
  function proof() {
    const f = [put(-10, FULL, p => p.piece(rect(-13, 0, 26, 12.4), { tone: 0.12, dir: 0 }))];
    f.push(put(-7.4, [-9.4, -0.4, 19.4, 13], p => {
      p.piece(blob([[-8.4, 0, 1], [-8.8, 4.2, 1], [-8.3, 11.6, 1], [-2, 11.9, 1], [5.6, 11.5, 1], [9.3, 11.9, 1], [8.9, 6, 1], [9.4, 0.2, 1]]), { tone: 0.98, dir: 3, edge: 0.1 });
      const r = seeded(12), g = p.g; for (let i = 0; i < 9; i++) { let x = -7.6 + r() * 0.8; const y = 10.6 - i * 0.98 - r() * 0.14, sl = 0.02 + r() * 0.04; while (x < 7.6 - r() * 2.4) { const n = 2 + Math.floor(r() * 5), pts = []; for (let k = 0; k <= n * 2; k++) pts.push([x + k * 0.15, y + (x + 7) * sl + (k % 2 ? 0.2 + r() * 0.24 : -0.06 - (r() > 0.85 ? 0.34 : 0))]); p.line(open(pts), 0.055 + r() * 0.05); x += n * 0.3 + 0.32; } }
      p.line(oval(5.2, 8.3, 1.15, 1.1), 0.12, 0.5, 30); p.line(oval(5.3, 8.35, 1.02, 0.96), 0.05, 0.4); // where a glass stood
      for (const [x, y, s] of [[-5.2, 7.2, 0.34], [2.4, 9.9, 0.24], [-0.8, 5.2, 0.2]]) { p.cut(oval(x, y, s, s * 0.9), { tone: 0 }); p.cut(oval(x + s * 1.5, y - s * 1.1, s * 0.3), { tone: 0 }); }
      g.save(); for (const [x, y] of [[6.6, 5.6], [6.7, 5.0], [6.5, 4.4]]) for (let k = 0; k < 4; k++) p.line(open([[x + k * 0.36, y], [x + 0.16 + k * 0.36, y + 0.32], [x + 0.2 + k * 0.36, y - 0.04]]), 0.05, 0.4); g.restore();
    }, { from: 'up', self: 0.14 }));
    f.push(put(-7.0, [-3.0, 0, 9.6, 7.0], p => { // him, at the Metropolis, as a shape cut out of the letter
      const S = { tone: 0.03, edge: 0.06 }; p.piece(rect(-0.8, 0.9, 6.6, 0.4), S); for (const x of [-0.4, 5.1]) p.piece(rect(x, 0, 0.35, 1.0), S);
      p.piece(blob([[-2.4, 0, 1], [-2.7, 1.8], [-2.5, 3.6], [-1.5, 4.5], [-0.3, 4.3], [0.4, 3.2], [1.6, 2.3], [2.8, 1.9], [3.0, 1.3, 1], [0.6, 1.3], [-0.6, 0.9], [-0.8, 0, 1]]), S);
      p.piece(blob([[-0.7, 4.0], [-0.95, 4.9], [-0.5, 5.6], [0.35, 5.6], [0.72, 5.1], [1.02, 4.72, 1], [0.76, 4.56], [0.8, 4.2], [0.4, 3.75], [-0.2, 3.7]]), S); p.line(open([[0.2, 4.4], [0.62, 4.5], [0.86, 4.34]]), 0.1, 1); p.cut(oval(0.4, 5.0, 0.08), { tone: 1 });
      p.line(open([[2.8, 1.5], [3.3, 2.5], [3.75, 3.5]]), 0.16); p.piece(blob([[3.2, 2.4], [3.4, 3.4], [3.95, 4.0, 1], [3.8, 3.0], [3.3, 2.3]]), S);
      for (const [x, h] of [[4.4, 2.1], [5.1, 1.7]]) p.piece(blob([[x - 0.3, 1.3, 1], [x - 0.32, 1.3 + h * 0.5], [x - 0.12, 1.3 + h * 0.7], [x - 0.12, 1.3 + h, 1], [x + 0.12, 1.3 + h, 1], [x + 0.12, 1.3 + h * 0.7], [x + 0.32, 1.3 + h * 0.5], [x + 0.3, 1.3, 1]]), S); for (const x of [4.28, 4.98]) p.line(open([[x, 1.6], [x, 2.3]]), 0.05, 1, 90);
    }, { from: 'up', jog: { rate: 1.4, up: 0.05, tip: 0.004 } }));
    f.push(put(-3.4, [-6.2, 0, 4.6, 4.8], p => { // "opened a box standing on it"
      p.piece(rect(-5.7, 1.9, 3.7, 0.24), { tone: 1, dir: 0, puff: 0.08, edge: 0.06 }); for (const x of [-5.5, -2.5]) p.piece(blob([[x, 0, 1], [x + 0.06, 1.0], [x - 0.02, 1.9, 1], [x + 0.32, 1.9, 1], [x + 0.24, 1.0], [x + 0.24, 0, 1]]), { tone: 0.7, dir: 90, edge: 0.05 }); p.piece(rect(-5.4, 1.3, 3.1, 0.62), { tone: 0.6, dir: 0, puff: 0.1, edge: 0.05 }); for (const x of [-4.7, -3.0]) p.piece(oval(x, 1.6, 0.08), { tone: 1, edge: 0.04 });
      p.piece(rect(-4.6, 2.14, 1.5, 0.66), { tone: 0.85, dir: 0, puff: 0.08, edge: 0.06 }); p.piece(poly([[-4.6, 2.8], [-3.1, 2.8], [-3.3, 3.6], [-4.75, 3.6]]), { tone: 0.7, dir: 60, puff: 0.08, edge: 0.06 }); candlestick(p, -5.25, 2.14, 1.0); }, { from: 'left' }), flames([[-5.25, 3.16, 1]], -3.35));
    return { flats: f, floor: FL.wood(81, 0.6) };
  }

  /* ===================================================================== November ===================================================================== */
  /* "a keen dry wind ... especially about the market-place" (X.1); wagons, and "that cursed goose" (X.5) */
  function market() {
    const f = [skyFlat('day', { seed: 43 })];
    f.push(put(-9.8, [-15, 0, 30, 11.4], p => {
      p.piece(rect(-7.6, 0, 3.0, 7.0), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.06 }); dome(p, -6.1, 6.9, 2.6, 3.0, 0.75); p.line(open([[-6.1, 9.8], [-6.1, 10.8]]), 0.1, 1, 90); p.line(open([[-6.45, 10.4], [-5.75, 10.4]]), 0.09, 1, 0);
      p.piece(oval(-6.1, 5.6, 0.85), { tone: 1, dir: 0, edge: 0.09 }); for (let i = 0; i < 12; i++) { const a = i * 0.5236; p.line(open([[-6.1 + Math.cos(a) * 0.62, 5.6 + Math.sin(a) * 0.62], [-6.1 + Math.cos(a) * 0.76, 5.6 + Math.sin(a) * 0.76]]), 0.06); } p.line(open([[-6.1, 5.6], [-6.36, 6.05]]), 0.12); p.line(open([[-6.1, 5.6], [-6.1, 6.26]]), 0.08); // eleven o'clock
      house(p, -14, 5.6, 3.6, { cols: 3, rows: 1, roof: 1.5, r: seeded(2) }); house(p, -3.6, 8.0, 4.0, { cols: 5, rows: 1, stone: true, roof: 1.2, tone: 0.65, r: seeded(3) }); house(p, 5.0, 7.6, 4.6, { cols: 3, rows: 2, roof: 1.5, r: seeded(7) });
      for (const [a, b, y] of [[-14.3, -8.2, 3.75], [-3.9, 4.7, 5.2], [4.7, 13, 6.1]]) p.piece(blob([[a, y - 0.05, 1], [a + 0.3, y + 0.3], [(a + b) / 2, y + 0.42], [b - 0.3, y + 0.3], [b, y - 0.05, 1], [(a + b) / 2, y - 0.14]]), { tone: 1, dir: 0, puff: 0.16, edge: 0.05 });
    }, { from: 'left', self: 0.14 }));
    f.push(put(-7.4, [-10, 0, 8.4, 5.4], p => { for (const [x, k] of [[-9.0, 1], [-5.6, 0]]) { for (const d of [0, 2.7]) p.piece(rect(x + d, 0, 0.16, 3.5), { tone: 0.8, dir: 90, edge: 0.05 }); p.piece(rect(x - 0.1, 1.3, 3.1, 0.3), { tone: 0.9, dir: 0, puff: 0.08, edge: 0.05 }); p.piece(rect(x, 0, 2.86, 1.3), { tone: 0.5, dir: 90, puff: 0.1, edge: 0.05 }); for (let i = 0; i < 6; i++) p.piece(poly([[x - 0.3 + i * 0.58, 3.5], [x + 0.28 + i * 0.58, 3.5], [x + 0.3 + i * 0.48, 4.5], [x - 0.1 + i * 0.48, 4.5]]), { tone: (i + k) % 2 ? 0.95 : 0.35, dir: 90, edge: 0.05 }); const r = seeded(5 + k); for (let i = 0; i < 11; i++) p.piece(oval(x + 0.25 + i * 0.24, 1.72 + (i % 2) * 0.16, 0.18, 0.16), { tone: 0.5 + r() * 0.5, dir: r() * 90, puff: 0.1, edge: 0.05 }); } }, { from: 'left' }));
    f.push(put(-5.2, [1.6, 0, 11.4, 5.6], p => { horse(p, 10.0, 0.1, 1.45, { m: 1, tone: 0.6, bow: true }); p.line(open([[8.3, 1.9], [4.6, 1.6]]), 0.16, 0.9, 5); p.piece(blob([[2.6, 1.4, 1], [2.3, 2.7, 1], [4.4, 2.5], [7.8, 2.6, 1], [7.4, 1.35, 1]]), { tone: 0.75, dir: 6, puff: 0.25, edge: 0.07 }); for (let i = 0; i < 9; i++) p.line(open([[2.9 + i * 0.53, 1.45], [2.8 + i * 0.55, 2.55]]), 0.06); for (const [x, y, w] of [[3.4, 2.5, 1.5], [5.0, 2.55, 1.6], [6.5, 2.5, 1.3]]) p.piece(blob([[x - w / 2, y], [x - w * 0.4, y + 0.9], [x, y + 1.15], [x + w * 0.4, y + 0.9], [x + w / 2, y]]), { tone: 0.9, dir: 70, puff: 0.35, edge: 0.06 }); wheel(p, 3.5, 0.95, 0.95); wheel(p, 6.6, 0.95, 0.95); }, { from: 'right' }));
    f.push(put(-4.3, [3.9, 0, 3.4, 2.4], p => { // the goose, eating oats that trickle from a sack, neck across the wheel's path
      p.piece(blob([[5.0, 0.55], [5.4, 1.15], [6.2, 1.2], [6.85, 0.9, 1], [6.5, 0.45], [5.7, 0.25]]), { tone: 1, dir: 10, puff: 0.35, edge: 0.07 }); for (const y of [0.62, 0.82]) p.line(open([[5.6, y], [6.1, y - 0.08], [6.6, y + 0.06]]), 0.05); p.line(open([[5.2, 0.8], [4.8, 1.0], [4.55, 0.66], [4.4, 0.32]]), 0.3); p.line(open([[5.2, 0.8], [4.8, 1.0], [4.55, 0.66], [4.42, 0.36]]), 0.2, 1, 40); p.piece(oval(4.4, 0.3, 0.18, 0.14), { tone: 1, edge: 0.05 }); p.piece(poly([[4.26, 0.36], [4.0, 0.16], [4.3, 0.18]]), { tone: 0.5, edge: 0.04 }); p.cut(oval(4.38, 0.34, 0.035), { tone: 0 }); for (const x of [5.6, 6.0]) p.line(open([[x, 0.3], [x, 0.04], [x - 0.22, 0.02]]), 0.06, 0.8, 0); const r = seeded(2); for (let i = 0; i < 16; i++) p.piece(oval(3.98 + r() * 0.7, 0.06 + r() * 0.12, 0.05, 0.03), { tone: 0.3, edge: 0.03 }); }, { from: 'right', jog: { rate: 2.6, up: 0.05, tip: 0.012 } }));
    f.push(put(-1.0, [-13, -0.2, 26, 1.8], p => { for (const [x, w] of [[-10.4, 5], [9.6, 5.6]]) p.piece(blob([[x - w / 2, 0, 1], [x - w * 0.3, 0.7], [x, 1.1], [x + w * 0.3, 0.6], [x + w / 2, 0, 1]]), { tone: 1, dir: 8, puff: 0.4, edge: 0.06 }); }, { from: 'down' }));
    return { flats: f, floor: FL.snow(14) };
  }
  /* The captain's room: "On the left was a large Russian stove ... a string running across the room, and on it there were rags hanging" (IV.6); "his little bed under the ikons in the corner" (X.5) */
  function captainroom({ empty = false } = {}) {
    const f = [];
    f.push(put(-6.4, FULL, p => { logs(p, -13, 0, 26, 12.4, { size: 0.6, tone: empty ? 0.34 : 0.5, r: seeded(83) }); window_(p, -3.6, 3.6, 2.4, 3.0, { night: false, panes: [2, 3] }); icon(p, 4.6, 5.6, 1.7, 2.3); icon(p, 3.3, 5.9, 1.05, 1.4, { child: false }); icon(p, 6.6, 5.9, 1.05, 1.4, { child: false }); p.piece(rect(3.0, 5.36, 5.0, 0.2), { tone: 0.95, dir: 0, edge: 0.05 }); }));
    f.push(put(-6.0, [4.3, 3.6, 2.4, 5.2], p => hangingLamp(p, 5.5, 5.1, 8.7), { self: 0.5, spot: '#ffc766', spotK: 0.8 }));
    f.push(put(-5.7, [-10, 0, 5.0, 10], p => { p.piece(rect(-9.6, 0, 4.0, 5.2), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.06 }); p.piece(rect(-9.8, 5.1, 4.4, 0.3), { tone: 1, dir: 0, puff: 0.1, edge: 0.06 }); p.piece(rect(-8.8, 5.4, 1.8, 4.6), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.06 }); p.piece(blob([[-8.8, 1.5, 1], [-8.8, 3.0], [-7.6, 3.9], [-6.4, 3.0], [-6.4, 1.5, 1]]), { tone: 0.03, edge: 0.07 }); for (const [x, y] of [[-9.2, 4.4], [-6.0, 4.4], [-6.0, 0.6]]) p.line(open([[x, y], [x + 0.4, y - 0.3]]), 0.04); }, { from: 'left' }));
    f.push(put(-5.0, [-6.4, 5.0, 5.4, 3.4], p => { const Y = x => 7.7 - Math.sin((x + 6.2) / 5 * 3.14) * 0.4; p.line(open([-6.2, -4.9, -3.7, -2.4, -1.2].map(x => [x, Y(x)])), 0.06, 1, 0); for (const [x, w, h, t] of [[-5.6, 0.8, 1.5, 0.9], [-4.5, 0.6, 1.1, 0.5], [-3.5, 0.9, 1.7, 1], [-2.3, 0.6, 1.0, 0.7]]) p.piece(blob([[x - w / 2, Y(x), 1], [x + w / 2, Y(x), 1], [x + w * 0.55, Y(x) - h * 0.7], [x + w * 0.2, Y(x) - h, 1], [x, Y(x) - h * 0.8, 1], [x - w * 0.4, Y(x) - h * 0.95, 1]]), { tone: t, dir: 88, puff: 0.12, edge: 0.05 }); }, { from: 'up', jog: { rate: 0.7, up: 0.03, tip: 0.006 } }));
    f.push(put(-5.1, [1.2, 0, 7.0, 3.2], p => { for (const [x, h] of [[1.6, 1.9], [7.2, 2.7]]) p.piece(rect(x, 0, 0.26, h), { tone: 0.8, dir: 90, puff: 0.08, edge: 0.06 }); p.piece(rect(1.7, 0.45, 5.6, 0.6), { tone: 0.6, dir: 0, puff: 0.12, edge: 0.05 }); if (empty) { p.piece(blob([[1.9, 0.95, 1], [1.9, 1.35], [4.4, 1.42], [7.1, 1.35], [7.1, 0.95, 1]]), { tone: 1, dir: 4, puff: 0.16, edge: 0.06 }); p.piece(blob([[5.75, 1.3], [5.7, 1.8], [6.4, 1.95], [7.05, 1.8], [7.05, 1.3]]), { tone: 1, dir: 30, puff: 0.24, edge: 0.06 }); p.line(open([[6.1, 1.78], [6.4, 1.6], [6.74, 1.78]]), 0.05); } else pillow(p, 5.7, 1.0, 1.4, 1.4); }, { from: 'right' }));
    if (!empty) f.push(put(-4.0, [1.4, 0, 5.6, 2.2], p => cover(p, 1.9, 6.0, 0.4, 1.25, 0.9), { from: 'right' }));
    if (empty) { // "Ilusha's little boots, which the landlady had put tidily side by side"
      f.push(put(-3.4, [2.0, 0, 3.0, 2.0], p => { for (const x of [2.75, 3.75]) { p.piece(blob([[x - 0.3, 1.42, 1], [x + 0.3, 1.42, 1], [x + 0.26, 0.75], [x + 0.62, 0.5], [x + 0.72, 0.12, 1], [x - 0.32, 0.12, 1], [x - 0.26, 0.7]]), { tone: 0.75, dir: 88, puff: 0.2, edge: 0.07 }); p.piece(rect(x - 0.36, 0, 1.12, 0.15), { tone: 0.95, dir: 0, edge: 0.05 }); p.piece(poly([[x - 0.12, 0.66], [x + 0.2, 0.62], [x + 0.22, 0.32], [x - 0.1, 0.34]]), { tone: 1, dir: 45, edge: 0.05 }); p.line(oval(x, 1.42, 0.27, 0.08), 0.06, 1, 0); } }, { from: 'down', self: 0.4, id: 'boots' }));
      f.push(put(-2.6, [-3.4, 0, 3.6, 1.8], p => { p.piece(rect(-3.0, 0.95, 2.9, 0.22), { tone: 0.9, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [-2.7, -0.7]) p.piece(rect(x, 0, 0.22, 0.95), { tone: 0.6, dir: 90, edge: 0.05 }); }, { from: 'left' }));
    } else f.push(put(-3.0, [-5.4, 0, 3.6, 3.0], p => { p.piece(rect(-5.0, 1.0, 2.7, 0.24), { tone: 0.95, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [-4.7, -2.8]) p.piece(rect(x, 0, 0.22, 1.0), { tone: 0.6, dir: 90, edge: 0.05 }); }, { from: 'left' }));
    f.push(beamTop(8.7, 0.4));
    return { flats: f, floor: FL.wood(85, empty ? 0.36 : 0.52) };
  }
  /* Grushenka's parlour in November: "A pack of cards dealt for a game of 'fools' lay on the table" (XI.1) */
  function cardroom() {
    const s = KT.SETS.parlour({ sick: true });
    s.flats.push(put(-2.0, [-2.9, 0, 5.8, 4.8], p => { p.piece(blob([[-0.5, 0, 1], [-0.7, 0.2], [-0.2, 0.5], [-0.18, 1.6, 1], [0.18, 1.6, 1], [0.2, 0.5], [0.7, 0.2], [0.5, 0, 1]]), { tone: 0.6, dir: 90, puff: 0.14, edge: 0.05 }); p.piece(blob([[-2.6, 1.62], [0, 1.92], [2.6, 1.62], [0, 1.34]]), { tone: 0.3, dir: 0, puff: 0.1, edge: 0.07 });
      const r = seeded(6); for (const [x, y, a, n] of [[-1.5, 1.62, 0.35, 5], [1.5, 1.62, -0.35, 5]]) for (let i = 0; i < n; i++) { const t = a + (i - 2) * 0.26, c = Math.cos(t), z = Math.sin(t), q = (u, v) => [x + u * c - v * z, y + u * z + v * c]; p.piece(poly([q(-0.36, 0), q(0.36, 0), q(0.36, 1.12), q(-0.36, 1.12)]), { tone: 1, dir: 0, edge: 0.07 }); if (r() > 0.5) p.cut(blob([[...q(0, 0.92), 1], q(0.18, 0.62), [...q(0, 0.32), 1], q(-0.18, 0.62)]), { tone: 0 }); else for (const v of [0.28, 0.58, 0.88]) p.cut(oval(...q(0, v), 0.1), { tone: 0 }); }
      candlestick(p, 0, 1.78, 1.25); }, { from: 'down' }), flames([[0, 3.06, 1.1]], -2.45));
    return s;
  }
  /* Above, the prison; below, the place he sings about: "from the bowels of the earth a glorious hymn to God" (XI.4) */
  function underground() {
    const f = [], stoneTone = r => 0.24 + r() * 0.24;
    f.push(put(-9.4, FULL, p => p.piece(rect(-13, 0, 26, 12.4), { tone: 0.1, dir: 30 })));
    f.push(put(-7.6, [-9, 4.6, 18, 7.6], p => { const r = seeded(7); for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) p.piece(rect(-9 + j * 1.6 + (i % 2) * 0.8, 4.7 + i * 0.62, 1.56, 0.58), { tone: 0.4 + r() * 0.2, dir: (r() - 0.5) * 10, puff: 0.1, edge: 0.05 }); p.piece(rect(1.1, 7.6, 2.4, 1.7), { tone: 0.9, dir: 90, puff: 0.1, edge: 0.06 }); p.piece(rect(1.35, 7.8, 1.9, 1.3), { tone: 1, dir: 118, edge: 0.04 }); for (let i = 1; i < 5; i++) p.piece(rect(1.35 + i * 0.38 - 0.05, 7.8, 0.1, 1.3), { tone: 0.02 }); }, { from: 'up' }));
    f.push(put(-6.9, [-5.6, 4.8, 11, 2.2], p => { p.piece(rect(-5.0, 6.05, 3.4, 0.2), { tone: 1, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [-4.7, -2.2]) p.piece(rect(x, 5.0, 0.2, 1.06), { tone: 0.7, dir: 90, edge: 0.05 }); }, { from: 'left' }));
    f.push(put(-8.2, [-10, 0, 20, 5], p => { const r = seeded(17); for (let i = 0; i < 90; i++) { const x = -10 + r() * 20, y = r() * 4.6, s = 0.5 + r() * 0.8; p.piece(blob([[x - s, y, 1], [x - s * 0.4, y + s * 0.5, 1], [x + s * 0.6, y + s * 0.4, 1], [x + s, y - s * 0.1, 1], [x + s * 0.1, y - s * 0.4, 1]]), { tone: 0.16 + r() * 0.3, dir: r() * 180, puff: 0.14, edge: 0.05 }); } }, { from: 'down' }));
    f.push(put(-6.0, [-9.4, 0, 19, 5], p => { for (const x of [-6.6, -0.4, 5.8]) { p.piece(rect(x, 0, 0.42, 4.1), { tone: 0.85, dir: 90, puff: 0.18, edge: 0.07 }); p.piece(rect(x - 0.6, 3.95, 1.6, 0.36), { tone: 0.95, dir: 0, puff: 0.12, edge: 0.06 }); } }, { from: 'down' }));
    f.push(put(-4.9, [-13, -0.6, 26, 13.4], p => { // the earth, cut through
      const r = seeded(29); p.piece(rect(-13, -0.6, 26, 13.4), { tone: 0.2, dir: 0 });
      for (let i = 0; i < 230; i++) { const x = -13 + r() * 26, y = -0.4 + r() * 12.8, s = 0.45 + r() * 0.75; p.piece(blob([[x - s, y + r() * 0.2, 1], [x - s * 0.4, y + s * 0.55, 1], [x + s * 0.5, y + s * 0.5, 1], [x + s, y, 1], [x + s * 0.3, y - s * 0.45, 1], [x - s * 0.6, y - s * 0.4, 1]]), { tone: stoneTone(r), dir: r() * 180, puff: 0.16, edge: 0.06 }); }
      p.hole(poly([[-6.6, 5.0], [6.6, 5.0], [6.6, 9.9], [-6.6, 9.9]])); p.hole(blob([[-9.4, -0.8, 1], [-9.6, 1.4], [-8.4, 3.2], [-6.2, 3.7], [-3.4, 4.05], [0, 3.8], [3.4, 4.08], [6.4, 3.7], [8.6, 3.1], [9.6, 1.2], [9.4, -0.8, 1]]));
      p.piece(rect(-7.1, 4.62, 14.2, 0.42), { tone: 0.95, dir: 0, puff: 0.12, edge: 0.07 }); for (const x of [-7.1, 6.6]) p.piece(rect(x, 4.7, 0.5, 5.4), { tone: 0.8, dir: 90, puff: 0.14, edge: 0.07 }); p.piece(rect(-7.4, 9.8, 14.8, 0.5), { tone: 0.95, dir: 0, puff: 0.14, edge: 0.07 });
    }, { from: 'up' }));
    f.push(put(-4.8, [-4.2, 3.4, 8.4, 2.2], p => { for (let i = 0; i < 9; i++) { const a = 2.1 - i * 0.26; p.piece(poly([[Math.cos(a) * 0.5, 3.6 + Math.sin(a) * 0.1], [Math.cos(a) * 3.0 - 0.12, 3.7 + Math.sin(a) * 1.4], [Math.cos(a) * 3.0 + 0.12, 3.7 + Math.sin(a) * 1.4]]), { tone: 1, dir: a * 57 }); } }, { self: 0.9, spot: '#ffd98a', spotK: 0.8, id: 'hymn', from: 'down' }));
    f.push(put(-2.6, [-12, -0.4, 24, 2.0], p => { const r = seeded(31); for (let i = 0; i < 70; i++) { const s = i % 2 ? 1 : -1, x = s * (4.6 + r() * 6), y = r() * 0.5 * (Math.abs(x) - 3) * 0.3, w = 0.3 + r() * 0.4; p.piece(blob([[x - w, y, 1], [x - w * 0.5, y + w * 0.8, 1], [x + w * 0.6, y + w * 0.7, 1], [x + w, y, 1]]), { tone: 0.3 + r() * 0.4, dir: r() * 180, puff: 0.12, edge: 0.06 }); } }, { from: 'down' }));
    return { flats: f, floor: FL.wood(87, 0.2) };
  }
  /* "They were just under a lamp-post ... The bits were scattered by the wind." (XI.5) */
  function lamppost() {
    const f = [skyFlat('night', { seed: 45, stars: 26 })], glow = [];
    f.push(put(-9.4, [-14, 0, 28, 9.6], p => { const r = seeded(3); for (const [x, w, h, o] of [[-13, 5, 4.0, {}], [-7.6, 4.6, 5.4, { rows: 2 }], [-2.4, 3.8, 3.4, { rows: 1 }], [2.0, 4.8, 4.6, { rows: 2 }], [7.4, 6, 3.8, { rows: 1 }]]) house(p, x, w, h, { cols: 3, rows: 2, roof: 1.4, tone: 0.3, stone: w < 5, r, ...o }); }, { from: 'left' }));
    f.push(put(-6.6, [-10.6, 0, 6.6, 10.4], p => { house(p, -10.2, 5.6, 7.4, { cols: 2, rows: 2, stone: true, tone: 0.5, roof: 1.9, r: seeded(16) }); p.piece(rect(-7.7, 3.55, 2.3, 3.0), { tone: 0.95, dir: 90, puff: 0.1, edge: 0.07 }); p.hole(rect(-7.4, 3.8, 1.7, 2.5)); p.piece(rect(-7.9, 3.35, 2.7, 0.24), { tone: 1, dir: 0, edge: 0.05 }); door(p, -9.7, 0.2, 1.4, 2.9, { tone: 0.35 }); }, { from: 'left' }));
    f.push(put(-7.3, [-8.2, 3.2, 3.6, 3.8], p => p.piece(rect(-7.9, 3.4, 2.8, 3.4), { tone: 0.95, dir: 90 }), { self: 0.62, spot: '#ffc766', spotK: 0.8, from: 'left' })); // Katerina's window
    f.push(put(-5.4, [2.8, 0, 9.4, 11.4], p => { tree(p, 7.2, 10.6, { lean: 2.4, tone: 0.42, r: seeded(11) }); }, { from: 'right' }));
    f.push(put(-3.9, [-1.8, 0, 3.6, 10.6], p => { p.piece(blob([[-0.6, 0, 1], [-0.5, 0.5], [-0.2, 0.9], [-0.16, 5.9, 1], [0.16, 5.9, 1], [0.2, 0.9], [0.5, 0.5], [0.6, 0, 1]]), { tone: 0.85, dir: 90, puff: 0.14, edge: 0.07 }); for (const y of [1.6, 5.3]) p.piece(rect(-0.34, y, 0.68, 0.24), { tone: 1, dir: 0, puff: 0.08, edge: 0.05 }); p.line(open([[-0.9, 5.0], [0.9, 5.0]]), 0.14, 0.95, 0); p.piece(poly([[-0.62, 5.9], [0.62, 5.9], [0.95, 7.4], [-0.95, 7.4]]), { tone: 0.95, dir: 90, edge: 0.08 }); p.line(open([[-0.2, 5.9], [-0.32, 7.4]]), 0.07); p.line(open([[0.2, 5.9], [0.32, 7.4]]), 0.07); p.piece(poly([[-1.2, 7.4], [1.2, 7.4], [0.34, 8.05], [0, 8.5], [-0.34, 8.05]]), { tone: 0.75, dir: 0, puff: 0.12, edge: 0.07 }); }, { from: 'up', self: 0.1 }));
    f.push(flames([[0, 6.05, 2.7]], -3.85));
    f.push(put(-3.8, [-7.4, -0.6, 14.8, 3], p => { for (let i = 0; i < 5; i++) p.piece(oval(0, 0.85, 6.6 - i * 1.2, 0.95 - i * 0.17), { tone: 0.3 + i * 0.16, dir: 0 }); }, { floor: 0.03, self: 0.3, spot: '#ffc766', spotK: 0.4, from: 'down' })); // the light it throws
    const bits = (id, z, sd, n) => put(z, [-1.6, -1.6, 3.2, 3.2], p => { const r = seeded(sd); for (let i = 0; i < n; i++) { const x = (r() - 0.5) * 2.6, y = (r() - 0.5) * 2.6, a = r() * 3, c = Math.cos(a), s = Math.sin(a), w = 0.12 + r() * 0.14; p.piece(poly([[-w, -w * 0.8], [w, -w], [w * 0.8, w], [-w * 0.7, w * 0.7]].map(([u, v]) => [x + u * c - v * s, y + u * s + v * c])), { tone: 1, dir: a * 57, edge: 0.04 }); } }, { id, self: 0.7, from: 'up' });
    f.push(bits('bitsA', -2.9, 5, 9), bits('bitsB', -2.6, 8, 8), bits('bitsC', -2.3, 12, 7));
    return { flats: f, floor: FL.road(89) };
  }
  /* Smerdyakov's room again, seen from the same side: cottage({ state: 'sofa' }) and ({ state: 'after' }).
     The road there and back: "fine dry snow began falling thickly ... There were scarcely any lamp-posts" (XI.8) */
  function blizzard() {
    const f = [skyFlat('storm', { seed: 47 })], glow = [];
    f.push(put(-9.0, [2.0, 0, 9, 7.6], p => { house(p, 4.4, 4.6, 3.0, { cols: 2, rows: 1, roof: 2.0, tone: 0.34, r: seeded(21) }); p.piece(blob([[3.9, 2.95, 1], [4.8, 4.9], [6.7, 5.35], [8.5, 4.9], [9.5, 2.95, 1], [6.7, 3.4]]), { tone: 1, dir: 8, puff: 0.4, edge: 0.06 }); }, { from: 'right' }));
    f.push(put(-8.9, [5.0, 0.8, 2, 2], p => { for (const x of [5.55, 5.8, 6.05]) p.piece(rect(x, 1.35, 0.1, 1.0), { tone: 1 }); }, { self: 0.9, spot: '#ffc766', spotK: 1, from: 'right' })); // a light behind shutters
    f.push(put(-7.8, [-14, 0, 28, 4.4], p => { p.piece(blob([[-14, 0, 1], [-14, 2.0, 1], [-9, 2.9], [-4, 1.9], [2, 2.4], [7, 1.5], [14, 2.6, 1], [14, 0, 1]]), { tone: 0.95, dir: 8, puff: 0.8, edge: 0.06 }); for (const [x, h] of [[-10.4, 3.6], [-7.6, 3.5], [-4.8, 2.9], [-2.0, 2.9], [0.8, 3.1], [3.6, 2.7]]) p.piece(rect(x, h - 1.3, 0.2, 1.3), { tone: 0.3, dir: 90, edge: 0.06 }); p.line(open([[-10.4, 3.2], [-7.6, 3.1], [-4.8, 2.5], [-2, 2.55], [0.8, 2.75], [3.7, 2.3]]), 0.12, 0.3, 0); }, { from: 'left' }));
    f.push(put(-6.2, [-12, 0, 6, 10], p => tree(p, -8.6, 9.0, { lean: 2.2, tone: 0.25, r: seeded(5) }), { from: 'left' }));
    f.push(gusts(-6.8, 5, 5.5), gusts(-4.6, 11, 8.5), gusts(-1.4, 19, 12, 0.6));
    f.push(put(-3.6, [-14, -0.3, 28, 2.4], p => { p.piece(blob([[-14, -0.3, 1], [-14, 1.0, 1], [-8, 1.3], [-4, 0.7], [0, 0.5], [4, 0.9], [9, 1.5], [14, 0.9, 1], [14, -0.3, 1]]), { tone: 1, dir: 6, puff: 0.6, edge: 0.06 }); }, { from: 'down' }));
    f.push(put(-1.3, [-14, -0.6, 28, 2.2], p => { p.piece(blob([[-14, -0.6, 1], [-14, 0.9, 1], [-9, 1.2], [-5, 0.4], [0, 0.12], [5, 0.3], [9, 1.1], [14, 0.8, 1], [14, -0.6, 1]]), { tone: 1, dir: 5, puff: 0.6, edge: 0.06 }); }, { from: 'down' }));
    return { flats: f, floor: FL.snow(16) };
  }
  /* Ivan's lodging, the sofa "against the opposite wall", two candles nearly burnt out, and the window (XI.9-10) */
  function ivanroom() {
    const f = [skyFlat('night', { seed: 49, stars: 0 })], W = [-2.0, 3.0, 3.4, 4.7];
    f.push(gusts(-9.6, 23, 3.2, 1.2));
    f.push(put(-6.6, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.3, motif: 'diamond', dado: 1.6, step: 1.3 }); window_(p, ...W, { shut: false }); p.piece(rect(W[0] + W[2] / 2 - 0.07, W[1], 0.14, W[3]), { tone: 0.7, dir: 90, edge: 0.04 }); for (const k of [1, 2]) p.piece(rect(W[0], W[1] + W[3] * k / 3 - 0.06, W[2], 0.12), { tone: 0.7, dir: 0, edge: 0.04 }); p.piece(blob([[W[0], W[1], 1], [W[0], W[1] + 0.6], [W[0] + 1.0, W[1] + 0.34], [W[0] + 2.4, W[1] + 0.42], [W[0] + W[2], W[1] + 0.7], [W[0] + W[2], W[1], 1]]), { tone: 1, dir: 8, puff: 0.2, edge: 0.04 }); door(p, -8.6, 0, 2.0, 5.2, { tone: 0.3 }); }));
    f.push(put(-6.2, [6.6, 0, 3.8, 10], p => { folds(p, 7.0, 10, 0, 9.6, 5, { tone: 0.3 }); }, { from: 'right' }));
    f.push(put(-4.9, [1.8, 0, 7.4, 3.8], p => { sofa(p, 2.3, 0, 6.2, { h: 1.75, tone: 0.55 }); }, { from: 'right' }));
    f.push(put(-3.0, [-4.6, 0, 5.6, 4.6], p => { table(p, -1.9, 0, 3.8, 1.8, { cloth: false, tone: 0.6 }); p.piece(rect(-3.8, 1.42, 3.8, 0.4), { tone: 0.55, dir: 0, puff: 0.1, edge: 0.05 }); for (const [x, y] of [[-3.0, 1.88], [-0.9, 1.88]]) { p.piece(blob([[x - 0.3, y, 1], [x - 0.12, y + 0.14], [x - 0.1, y + 0.62], [x + 0.1, y + 0.62], [x + 0.14, y + 0.12], [x + 0.32, y, 1]]), { tone: 1, dir: 90, puff: 0.1, edge: 0.05 }); p.line(open([[x - 0.12, y + 0.5], [x - 0.24, y + 0.2], [x - 0.2, y + 0.04]]), 0.07, 1, 90); } for (const [x, a] of [[-2.2, 0.1], [-1.8, -0.15]]) p.piece(poly([[x - 0.5, 1.9 + a], [x + 0.4, 1.86], [x + 0.5, 2.04], [x - 0.4, 2.1 + a * 0.3]]), { tone: 1, dir: 0, edge: 0.04 }); cup(p, -1.4, 1.9, 0.8); }, { from: 'left' }), flames([[-3.0, 2.5, 0.8], [-0.9, 2.5, 0.8]], -2.95));
    f.push(put(-2.7, [-0.6, -0.6, 1.2, 1.2], p => { p.piece(poly([[-0.2, 0.3], [0.2, 0.3], [0.14, -0.26], [-0.14, -0.26]]), { tone: 1, dir: 90, edge: 0.05 }); for (const [x, y] of [[0.34, 0.36], [0.44, 0.16], [0.24, 0.5]]) p.piece(oval(x, y, 0.06, 0.09), { tone: 1, edge: 0.03 }); }, { id: 'glass', self: 0.6 }));
    f.push(put(-2.0, [-0.9, -0.9, 1.8, 1.8], p => { for (let i = 0; i < 9; i++) { const a = i * 0.7, d = 0.3 + (i % 3) * 0.2; p.piece(poly([[Math.cos(a) * d, Math.sin(a) * d], [Math.cos(a + 0.2) * (d + 0.24), Math.sin(a + 0.2) * (d + 0.24)], [Math.cos(a + 0.5) * d, Math.sin(a + 0.5) * d]]), { tone: 1, dir: a * 57, edge: 0.03 }); } }, { id: 'shards', self: 0.6 }));
    f.push(beamTop(8.9, 0.35));
    return { flats: f, floor: FL.wood(91, 0.34) };
  }

  /* ===================================================================== The trial ===================================================================== */
  /* One court, six ways of looking at it. "Our court is the best hall in the town" (XII.1). */
  const KINDS = ['beard', 'short', 'grey', 'bald', 'beard', 'short', 'beard', 'grey', 'short', 'beard', 'bald', 'beard'];
  const jury = (z, x, y, rows, s, o = {}) => put(z, [x - 0.4, 0, 6.6, 7.4], p => { for (let j = rows - 1; j >= 0; j--) { const yy = y + j * 1.35; for (let i = 0; i < 6; i++) bust(p, x + 0.6 + i * 0.96 + (j % 2) * 0.3, yy + 1.0, s, 1, KINDS[i + j * 6], 0.35 + ((i * 7 + j) % 4) * 0.12); p.piece(rect(x - 0.2, j ? yy : 0, 6.2, j ? 1.05 : yy + 1.05), { tone: 0.55, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(x - 0.3, yy + 1.0, 6.4, 0.2), { tone: 1, dir: 0, puff: 0.07, edge: 0.05 }); for (let i = 0; i < 5 && !j; i++) p.piece(rect(x + 0.1 + i * 1.18, 0.3, 0.96, yy + 0.4), { tone: 0.4, dir: 90, puff: 0.1, edge: 0.05 }); } }, { from: 'left', ...o });
  const publicRow = (sd = 3, n = 13, y = 0.42, z = -0.9) => put(z, [-10, -1.0, 20, 4.4], p => { const r = seeded(sd), K = ['bun', 'bald', 'hat', 'short', 'bonnet', 'grey', 'bun', 'short', 'hat', 'bald', 'bun', 'bonnet', 'short', 'grey']; for (let i = 0; i < n; i++) { const x = -9.0 + i * 18 / (n - 1) + (r() - 0.5) * 0.3, e = Math.abs(x) / 9; nape(p, x, y - 0.6 + e * 0.9 + r() * 0.16, 1.0, K[i % K.length], 0.16 + r() * 0.12); } }, { from: 'down' });
  const dock = (z, x0, x1, h = 1.7) => put(z, [x0 - 0.3, 0, x1 - x0 + 0.6, h + 0.5], p => balusters(p, x0, x1, 0, h, 0.7, 0.5), { from: 'right' });
  const highTable = (z, y, w = 9.4, o = {}) => put(z, [-w / 2 - 0.8, 0, w + 1.6, y + 4.6], p => { p.piece(rect(-w / 2 - 0.6, 0, w + 1.2, y), { tone: 0.5, dir: 0, puff: 0.1, edge: 0.06 }); for (let i = 1; i < y / 0.5; i++) p.line(open([[-w / 2 - 0.6, i * 0.5], [w / 2 + 0.6, i * 0.5]]), 0.06); p.piece(rect(-w / 2, y, w, 1.7), { tone: 0.42, dir: 90, puff: 0.2, edge: 0.06, folds: g => { g.lineWidth = 0.12; g.strokeStyle = '#000'; for (let i = 0; i < 9; i++) g.stroke(open([[-w / 2 + 0.5 + i * w / 9, y + 1.6], [-w / 2 + 0.6 + i * w / 9, y]])); } }); fringe(p, -w / 2, w / 2, y + 0.32, 0.26); p.piece(rect(-w / 2 - 0.15, y + 1.62, w + 0.3, 0.18), { tone: 1, dir: 0, edge: 0.05 });
    if (o.mirror !== false) { const m = o.mx ?? 0; p.piece(poly([[m - 0.62, y + 1.8], [m + 0.62, y + 1.8], [m + 0.5, y + 3.0], [m - 0.5, y + 3.0]]), { tone: 0.95, dir: 45, puff: 0.08, edge: 0.06 }); p.piece(poly([[m - 0.42, y + 1.96], [m + 0.42, y + 1.96], [m + 0.34, y + 2.84], [m - 0.34, y + 2.84]]), { tone: 1, dir: 0, edge: 0.04 }); for (let i = 0; i < 4; i++) p.line(open([[m - 0.28, y + 2.66 - i * 0.18], [m + 0.26, y + 2.66 - i * 0.18]]), 0.04); eagle(p, m, y + 3.36, 0.42); } }, { from: 'up', spot: '#8f2f33', spotK: 0.35, ...o.flat });
  const hall = (z, { night = false, tone = 0.72, wins = [-10.2, -5.6, 3.4, 8.0], tsar = true } = {}) => put(z, FULL, p => { p.piece(rect(-13, 0, 26, 12.4), { tone, dir: 0 }); for (let i = 0; i < 12; i++) p.line(open([[-13, i * 1.05], [13, i * 1.05]]), 0.03); for (const x of wins) paned(p, x, 3.4, 2.4, 6.4, night); for (const x of [-7.0, 6.6, -2.6, 2.2]) { p.piece(rect(x, 0, 0.62, 11.4), { tone: Math.min(1, tone * 1.35), dir: 90, puff: 0.25, edge: 0.06 }); p.piece(rect(x - 0.2, 10.9, 1.02, 0.4), { tone: 1, dir: 0, edge: 0.05 }); } if (tsar) picture(p, -1.45, 5.0, 2.9, 4.4, 2); p.piece(rect(-13, 0, 26, 1.7), { tone: tone * 0.5, dir: 90, edge: 0.05 }); });

  function court({ view = 'wide' } = {}) {
    const f = [];
    if (view === 'wide') { // XII.1
      f.push(hall(-9.6), highTable(-7.0, 1.5, 9.4, { mx: -1.9 }), jury(-5.6, -9.4, 0.7, 2, 0.8));
      f.push(put(-3.7, [-3.4, 0, 6.8, 3.6], p => { table(p, 0, 0, 5.2, 1.6, { tone: 0.4 }); // the table with the "material proofs"
        p.piece(blob([[-2.4, 1.66, 1], [-2.3, 2.3], [-1.5, 2.55], [-0.6, 2.2], [-0.4, 1.66], [-0.5, 0.9], [-0.8, 0.36, 1], [-1.4, 0.6], [-2.0, 0.3, 1], [-2.3, 0.9]]), { tone: 1, dir: 84, puff: 0.3, edge: 0.07, folds: g => { g.lineWidth = 0.12; g.strokeStyle = '#000'; for (const x of [-1.9, -1.4, -0.9]) g.stroke(open([[x, 2.2], [x + 0.05, 0.6]])); } });
        p.piece(blob([[1.5, 1.68, 1], [1.5, 2.1], [2.4, 2.1], [2.4, 1.68, 1]]), { tone: 1, dir: 4, puff: 0.14, edge: 0.05 }); p.piece(rect(0.3, 1.7, 0.9, 0.5), { tone: 0.9, dir: 0, edge: 0.05 }); p.line(open([[0.3, 2.2], [0.75, 1.95], [1.2, 2.2]]), 0.05); }, { from: 'down' }));
      f.push(put(-3.65, [-3.0, 0.4, 6.0, 2.4], p => { for (const [x, y, w, h] of [[-1.5, 1.5, 0.42, 0.36], [-1.05, 0.95, 0.26, 0.3], [-1.9, 1.0, 0.16, 0.2], [1.95, 1.9, 0.26, 0.12]]) p.piece(blob([[x - w, y], [x - w * 0.3, y + h, 1], [x + w * 0.5, y + h * 0.7], [x + w, y - h * 0.2, 1], [x + w * 0.1, y - h], [x - w * 0.6, y - h * 0.6, 1]]), { tone: 1, dir: 30, edge: 0.03 }); p.line(open([[0.2, 1.72], [-0.1, 1.5], [0.15, 1.2], [-0.05, 0.95]]), 0.09, 1, 90); }, { spot: '#b8262c', spotK: 1, self: 0.35 }));
      f.push(put(-3.6, [-0.6, 1.4, 2.4, 1.6], p => { p.g.save(); p.g.translate(0.0, 2.35); p.g.rotate(-0.14); p.piece(blob([[-0.1, -0.12], [0.9, -0.09], [1.0, -0.2, 1], [1.5, -0.2, 1], [1.5, 0.24, 1], [1.0, 0.24, 1], [0.9, 0.12], [-0.1, 0.14]]), { tone: 1, dir: 0, edge: 0.06 }); p.g.restore(); }, { spot: '#e2b04c', spotK: 1, self: 0.3 }));
      f.push(dock(-2.9, 4.4, 7.7), publicRow(3)); return { flats: f, floor: FL.wood(93, 0.6) };
    }
    if (view === 'nuts') { // XII.3: what the old doctor sees while he talks
      f.push(put(-9.2, [-8, 2.0, 18, 10], p => p.piece(rect(-8, 2, 18, 10), { tone: 1, dir: 0 }), { self: 0.55, spot: '#ffe2a6', spotK: 0.45 }));
      f.push(put(-8.2, [-7, 2.4, 17, 9], p => { const r = seeded(13); logs(p, 3.4, 3.4, 6, 4.4, { size: 0.5, tone: 0.55, r, ends: 3.4 }); p.piece(poly([[2.8, 7.7], [6.4, 9.6], [9.8, 7.7]]), { tone: 0.7, dir: 60, puff: 0.2, edge: 0.06 }); p.piece(rect(4.6, 3.4, 1.4, 2.7), { tone: 0.03, edge: 0.07 }); for (let x = -4.4; x < 3.2; x += 0.7) p.piece(poly([[x, 3.2], [x + 0.62, 3.2], [x + 0.62, 5.3], [x + 0.31, 5.65], [x, 5.3]]), { tone: 0.6 + r() * 0.3, dir: 90, puff: 0.12, edge: 0.05 }); p.piece(rect(-7, 2.2, 17, 1.3), { tone: 0.7, dir: 0, puff: 0.1, edge: 0.05 }); }, { from: 'up' }));
      f.push(put(-6.6, FULL, p => { p.piece(rect(-13, 0, 26, 12.4), { tone: 0.22, dir: 0 }); for (const x of [-9.4, 7.8]) paned(p, x, 3.4, 2.4, 6.4, true); const C = [[-3.9, 5.2], [-3.4, 7.2], [-1.6, 8.3], [0.6, 8.9], [3.0, 8.6], [4.9, 7.8], [5.9, 6.0], [5.3, 4.2], [3.4, 3.3], [0.8, 3.0], [-2.0, 3.4]]; for (let i = 0; i < 44; i++) { const a = i / 44 * 6.283, x = 1.0 + Math.cos(a) * 4.95, y = 5.95 + Math.sin(a) * 3.0; p.line(open([[x, y], [x + Math.cos(a) * (0.5 + (i % 2) * 0.5), y + Math.sin(a) * (0.5 + (i % 2) * 0.5)]]), 0.07, 1, a * 57); } p.piece(blob(C.map(([x, y]) => [1 + (x - 1) * 1.05, 5.95 + (y - 5.95) * 1.06])), { tone: 1, dir: 30, edge: 0.05 }); p.hole(blob(C)); }, { from: 'up' }));
      f.push(put(-3.4, [-5.8, 0, 3.8, 2.4], p => { balusters(p, -5.4, -2.4, 0, 1.6, 0.8, 0.5); }, { from: 'left' }), dock(-2.9, 4.4, 7.7), publicRow(5, 12, 0.34)); return { flats: f, floor: FL.wood(95, 0.35) };
    }
    if (view === 'stand') { // XII.5: from the side, afternoon sun in the tall windows
      f.push(put(-8.8, FULL, p => { p.piece(rect(-13, 0, 26, 12.4), { tone: 0.5, dir: 0 }); for (const x of [-8.6, -4.6, -0.6, 3.4, 7.4]) paned(p, x, 2.6, 2.6, 7.4); p.piece(rect(-13, 0, 26, 1.8), { tone: 0.3, dir: 90, edge: 0.05 }); }));
      f.push(put(-6.0, [-10, 0, 5.6, 7.6], p => { p.piece(rect(-10, 0, 4.6, 2.2), { tone: 0.5, dir: 0, puff: 0.12, edge: 0.06 }); for (const y of [0.7, 1.4]) p.line(open([[-10, y], [-5.4, y]]), 0.06); p.piece(rect(-5.4, 0, 0.7, 1.5), { tone: 0.6, dir: 0, edge: 0.05 }); p.piece(rect(-4.75, 0, 0.6, 0.8), { tone: 0.6, dir: 0, edge: 0.05 }); }, { from: 'left' }));
      f.push(put(-4.9, [-9.0, 2.0, 4.2, 5.2], p => { p.piece(rect(-8.0, 2.2, 2.5, 1.7), { tone: 0.42, dir: 90, puff: 0.2, edge: 0.06 }); fringe(p, -8.0, -5.5, 2.5, 0.22); p.piece(rect(-8.15, 3.84, 2.8, 0.18), { tone: 1, dir: 0, edge: 0.05 }); p.piece(poly([[-6.5, 4.0], [-5.7, 4.0], [-5.8, 4.9], [-6.4, 4.9]]), { tone: 0.95, dir: 45, edge: 0.05 }); eagle(p, -6.1, 5.2, 0.34); }, { from: 'left', spot: '#8f2f33', spotK: 0.35 }));
      f.push(put(-3.6, [-2.4, 0, 3.2, 2.2], p => { table(p, -0.9, 0, 2.6, 1.5, { tone: 0.5 }); p.piece(blob([[-1.9, 1.56, 1], [-1.8, 1.95], [-1.2, 2.05], [-0.8, 1.56, 1]]), { tone: 1, dir: 60, puff: 0.14, edge: 0.05 }); }, { from: 'down' }));
      f.push(put(-3.55, [-1.0, 1.4, 1.8, 0.9], p => { for (const [x, a] of [[-0.2, 0], [0, 0.12], [-0.1, 0.24]]) p.piece(poly([[x - 0.5, 1.56 + a], [x + 0.45, 1.6 + a], [x + 0.5, 1.7 + a], [x - 0.45, 1.7 + a]]), { tone: 1, dir: 0, edge: 0.04 }); }, { id: 'notes', spot: '#f2c8d4', spotK: 1, self: 0.5 }));
      f.push(dock(-5.6, 3.8, 7.4, 1.5), publicRow(9, 12, 0.3)); return { flats: f, floor: FL.wood(97, 0.7) };
    }
    if (view === 'letter') { // XII.5: under the bench, looking up
      f.push(put(-9.0, FULL, p => { p.piece(rect(-13, 0, 26, 12.4), { tone: 0.2, dir: 90 }); folds(p, -13, -6.4, 0, 12.4, 7, { tone: 0.42 }); folds(p, 6.4, 13, 0, 12.4, 7, { tone: 0.42, r: seeded(8) }); }, { spot: '#8f2f33', spotK: 0.4 }));
      f.push(put(-8.4, [-3, 5.6, 6, 5], p => eagle(p, 0, 7.55, 1.35, 1), { from: 'up', spot: '#e2b04c', spotK: 0.5 }));
      f.push(put(-6.0, [-9.4, 0, 18.8, 6], p => { p.piece(rect(-8.8, 0, 17.6, 4.7), { tone: 0.42, dir: 90, puff: 0.2, edge: 0.07 }); for (let i = 0; i < 7; i++) { p.piece(rect(-8.4 + i * 2.44, 0.5, 2.04, 3.2), { tone: 0.6, dir: 90, puff: 0.2, edge: 0.06 }); p.piece(rect(-8.1 + i * 2.44, 0.8, 1.44, 2.6), { tone: 0.3, dir: 0, puff: 0.12, edge: 0.05 }); } fringe(p, -8.8, 8.8, 4.2, 0.36); p.piece(rect(-9.1, 4.6, 18.2, 0.32), { tone: 1, dir: 0, puff: 0.1, edge: 0.06 }); }, { from: 'up' }));
      f.push(dock(-3.0, 4.0, 7.8), publicRow(11, 12, 0.24)); return { flats: f, floor: FL.wood(99, 0.4) };
    }
    if (view === 'troika') { // XII.9: "Our fatal troika dashes on in her headlong flight"
      f.push(skyFlat('dusk', { seed: 51 }));
      f.push(put(-10.6, [-15, 0, 30, 4], p => p.piece(blob([[-15, 0, 1], [-15, 3.0, 1], [-6, 3.4], [3, 2.9], [10, 3.3], [15, 2.8, 1], [15, 0, 1]]), { tone: 0.3, dir: 4, puff: 0.6, edge: 0.06 })));
      f.push(put(-8.8, [-12, 2.4, 24, 8.6], p => { steed(p, 5.0, 3.5, 1.5, { tone: 0.34, phase: 0.6 }); steed(p, 2.5, 3.2, 1.7, { tone: 0.2, phase: 2.6, bow: true }); steed(p, -0.2, 2.6, 1.8, { tone: 0.05, phase: 4.4, dip: 0.34 });
        p.piece(blob([[-8.6, 3.5, 1], [-9.2, 5.6, 1], [-8.2, 5.3], [-7.4, 4.6], [-4.6, 4.5], [-3.6, 5.2, 1], [-3.4, 3.8], [-4.6, 3.2]]), { tone: 0.1, dir: 0, edge: 0.08 }); p.line(open([[-9.4, 3.0], [-6, 2.84], [-3.2, 2.9], [-2.4, 3.5]]), 0.18, 0.1); p.line(open([[-3.6, 4.2], [-1.2, 4.9]]), 0.12, 0.05); p.piece(blob([[-5.4, 4.5, 1], [-5.6, 6.0], [-5.1, 6.9], [-4.5, 6.6], [-4.4, 5.6], [-4.2, 4.6, 1]]), { tone: 0.08, edge: 0.08 }); p.line(open([[-4.8, 6.2], [-3.6, 6.8], [-2.6, 8.2]]), 0.16, 0.05); p.line(open([[-2.6, 8.2], [-0.6, 9.0], [1.4, 8.2]]), 0.07);  // no one is sitting in it
      }, { from: 'left', jog: { rate: 6.2, up: 0.2, tip: 0.02 } }));
      f.push(gusts(-8.2, 31, 13, 0.8)); // ground flying past
      f.push(put(-6.6, [-14, 0, 28, 3.6], p => { p.piece(rect(-14, 0, 28, 2.4), { tone: 0.45, dir: 90, edge: 0.06 }); for (let i = 0; i < 14; i++) p.piece(rect(-13.8 + i * 2, 0.4, 1.7, 1.6), { tone: 0.3, dir: 90, puff: 0.12, edge: 0.05 }); p.piece(rect(-14, 2.3, 28, 0.26), { tone: 1, dir: 0, puff: 0.08, edge: 0.06 }); }, { from: 'down' }));
      const lectern = (x, m) => put(-3.2, [x - 1.2, 0, 2.4, 3], p => { p.piece(rect(x - 0.75, 0, 1.5, 1.95), { tone: 0.6, dir: 90, puff: 0.16, edge: 0.06 }); p.piece(poly([[x - 0.95, 1.95 + 0.3 * (m < 0)], [x + 0.95, 1.95 + 0.3 * (m > 0)], [x + 0.95, 2.15 + 0.3 * (m > 0)], [x - 0.95, 2.15 + 0.3 * (m < 0)]]), { tone: 1, dir: 0, edge: 0.05 }); }, { from: 'down' });
      f.push(lectern(-3.8, 1), lectern(4.1, -1), dock(-2.2, -1.2, 1.4, 1.3), publicRow(13, 13, 0.2)); return { flats: f, floor: FL.wood(101, 0.4) };
    }
    /* XII.14: "It was almost one o'clock in the night"; the gallery at the back, the jury on its feet */
    f.push(hall(-9.6, { night: true, tone: 0.34, tsar: false }));
    f.push(put(-8.0, [-6.2, 4.6, 15.4, 5.6], p => { for (let i = 0; i < 12; i++) if (i !== 10) bust(p, -4.8 + i * 1.12, 6.7 + (i % 2) * 0.16, 0.72, i < 8 ? 1 : -1, ['kerchief', 'beard', 'bonnet', 'short', 'grey', 'kerchief', 'bald', 'bonnet'][i % 8], 0.4); balusters(p, -5.8, 9.0, 5.2, 1.4, 0.75, 0.5); p.piece(rect(-6.0, 4.8, 15.2, 0.46), { tone: 0.9, dir: 0, puff: 0.14, edge: 0.06 }); }, { from: 'up' }));
    f.push(put(-7.9, [-1.2, 8.0, 2.6, 3.0], p => { p.piece(oval(0.1, 9.3, 1.0), { tone: 1, dir: 0, edge: 0.12 }); for (let i = 0; i < 12; i++) { const a = i * 0.5236; p.line(open([[0.1 + Math.cos(a) * 0.72, 9.3 + Math.sin(a) * 0.72], [0.1 + Math.cos(a) * 0.88, 9.3 + Math.sin(a) * 0.88]]), 0.07); } p.line(open([[0.1, 9.3], [0.34, 9.72]]), 0.14); p.line(open([[0.1, 9.3], [-0.06, 9.96]]), 0.09); }, { self: 0.4 }));
    f.push(highTable(-7.0, 1.0, 7.6, { mx: -2.2 }));
    f.push(jury(-5.0, -10.0, 1.7, 2, 0.94, { self: 0.05 }));
    f.push(put(-2.0, [-6.6, 6.6, 13.2, 5], p => { for (const c of [-4.6, 4.8]) { p.line(open([[c, 8.0], [c, 11.6]]), 0.07, 0.9, 90); p.piece(blob([[c - 1.2, 7.9], [c, 7.6], [c + 1.2, 7.9], [c, 8.1]]), { tone: 0.95, dir: 0, puff: 0.1, edge: 0.05 }); for (const d of [-1.1, -0.4, 0.4, 1.1]) p.piece(rect(c + d - 0.06, 7.95, 0.12, 0.42), { tone: 1, dir: 90, edge: 0.03 }); } }, { from: 'up' }));
    f.push(flames([-4.6, 4.8].flatMap(c => [-1.1, -0.4, 0.4, 1.1].map(d => [c + d, 8.4, 0.85])), -1.95));
    f.push(dock(-2.9, 3.6, 7.6), publicRow(17, 12, 0.26)); return { flats: f, floor: FL.wood(103, 0.42) };
  }
  /* Katerina's drawing-room by day: "In the next room Ivan Fyodorovitch lay unconscious in a high fever" (Epilogue, 1) */
  function nextroom() {
    const s = KT.SETS.katroom({ night: false, candle: false, drawn: true });
    s.flats.push(put(-6.75, [-2.6, 0, 4.4, 8], p => { p.piece(rect(-2.6, 0, 4.4, 8), { tone: 0.36, dir: 90 }); p.piece(rect(-2.3, 0, 0.24, 3.0), { tone: 0.8, dir: 90, puff: 0.08, edge: 0.06 }); p.piece(rect(-2.2, 0.9, 4, 0.5), { tone: 0.7, dir: 0, edge: 0.05 }); pillow(p, -2.05, 1.35, 1.4, 1.0); }));
    s.flats.push(put(-6.55, [-1.4, 0, 3.0, 2.8], p => cover(p, -0.7, 1.5, 0.9, 1.45, 1), {}));
    return s;
  }
  Object.assign(KT.SETS, { sickbed, burial, ward, cottage, proof, market, captainroom, cardroom, underground, lamppost, blizzard, ivanroom, court, nextroom });
  Object.assign(KT.KIT, { steed, bust, nape, eagle, paned, balusters, gusts, cover, pillow, crow });
})();
