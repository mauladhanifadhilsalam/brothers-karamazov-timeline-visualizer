/* Scenery for Days 1 and 2. Chapter numbers mark what the book describes. */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, rect, seeded } = KT;
  const { open, boards, logs, leaf, branch, folds, icon, hangingLamp, chair, pot, paper, window_, door, table, candlestick, flames, sofa, stove, bed, mirror, picture, curtain, beamTop, skyFlat, tree, fence, house, wheel, horse, carriage, flip, FL, put, FULL } = KT.KIT;

  /* ---------- pieces ---------- */
  function bush(p, x, w, h, r, { tone = 0.5, n = 60, berries = 0 } = {}) { for (let i = 0; i < n; i++) { const u = r() * 2 - 1, v = r(); leaf(p, x + u * w / 2 * Math.sqrt(1 - v * v * 0.8), v * h, 0.34 + r() * 0.3, 0.3 + r() * 2.5, { tone: tone * (0.6 + r() * 0.9) }); } for (let i = 0; i < berries; i++) { const u = r() * 2 - 1, v = r() * 0.8 + 0.1; p.piece(oval(x + u * w * 0.4, v * h, 0.07), { tone: 1, puff: 0.04, edge: 0.03 }); } }
  function lattice(p, x, y, w, h, s = 0.5) {
    p.g.save(); p.g.beginPath(); p.g.rect(x, y, w, h); p.g.clip();
    for (let d = -h; d < w; d += s) { p.piece(poly([[x + d - 0.045, y], [x + d + 0.045, y], [x + d + h + 0.045, y + h], [x + d + h - 0.045, y + h]]), { tone: 0.72, dir: 45, edge: 0.025 }); p.piece(poly([[x + d + h - 0.045, y], [x + d + h + 0.045, y], [x + d + 0.045, y + h], [x + d - 0.045, y + h]]), { tone: 0.72, dir: 135, edge: 0.025 }); }
    p.g.restore();
    for (const [a, b, c, d] of [[x, y, w, 0.14], [x, y + h - 0.14, w, 0.14], [x, y, 0.14, h], [x + w - 0.14, y, 0.14, h]]) p.piece(rect(a, b, c, d), { tone: 0.85, dir: c > d ? 0 : 90, puff: 0.05, edge: 0.04 });
  }
  function dome(p, x, y, w, h, tone = 0.7) { p.piece(rect(x - w * 0.32, y, w * 0.64, h * 0.45), { tone, dir: 90, puff: w * 0.2, edge: 0.05 }); p.piece(blob([[x - w * 0.3, y + h * 0.45, 1], [x - w * 0.56, y + h * 0.66], [x - w * 0.36, y + h * 0.95], [x, y + h * 1.35, 1], [x + w * 0.36, y + h * 0.95], [x + w * 0.56, y + h * 0.66], [x + w * 0.3, y + h * 0.45, 1]]), { tone: tone * 1.1, dir: 88, puff: w * 0.4, edge: 0.05 }); p.line(open([[x, y + h * 1.3], [x, y + h * 1.7]]), 0.07, 1, 90); p.line(open([[x - w * 0.14, y + h * 1.56], [x + w * 0.14, y + h * 1.56]]), 0.06, 1, 0); }
  function armchair(p, x, y, s = 1, m = 1, tone = 0.45) { // m = 1 faces right
    const q = (u, v, k) => [x + u * s * m, y + v * s, k], B = a => blob(a.map(z => q(...z)));
    for (const u of [-0.7, 0.6]) { const a = q(u, 0); p.piece(rect(a[0] - 0.08 * s, a[1], 0.17 * s, 0.6 * s), { tone: 0.7, dir: 90, edge: 0.04 }); }
    p.piece(B([[-0.95, 0.5, 1], [-1.12, 2.0], [-0.98, 3.0], [-0.6, 3.1], [-0.42, 2.2], [-0.42, 1.1, 1]]), { tone, dir: 80, puff: 0.3 * s, edge: 0.05 });
    p.piece(B([[-0.9, 0.5, 1], [-0.86, 1.16], [0.9, 1.16], [0.98, 0.86], [0.88, 0.5, 1]]), { tone: tone * 1.2, dir: 0, puff: 0.2 * s, edge: 0.05 });
  }
  const armrest = (p, x, y, s = 1, m = 1) => { const q = (u, v, k) => [x + u * s * m, y + v * s, k], B = a => blob(a.map(z => q(...z))); p.piece(B([[-0.8, 1.62], [-0.76, 1.84], [0.78, 1.84], [0.94, 1.66], [0.8, 1.54], [-0.7, 1.52]]), { tone: 0.95, dir: 0, puff: 0.1, edge: 0.05 }); p.piece(B([[0.6, 1.58, 1], [0.76, 1.58, 1], [0.72, 1.0, 1], [0.58, 1.0, 1]]), { tone: 0.8, dir: 90, edge: 0.04 }); };
  /* "a long reclining chair" on wheels (II.3): `back` stands behind her, `front` hides her feet */
  function invalid(p, x, y, part) {
    if (part === 'back') { p.piece(blob([[x - 1.25, y + 1.0, 1], [x - 1.75, y + 3.1], [x - 1.4, y + 3.35], [x - 0.9, y + 3.1], [x - 0.35, y + 1.2, 1]]), { tone: 0.55, dir: 70, puff: 0.3, edge: 0.06 }); p.piece(blob([[x - 1.35, y + 2.5], [x - 1.4, y + 3.1], [x - 0.95, y + 3.0], [x - 0.75, y + 2.3]]), { tone: 1, dir: 30, puff: 0.18, edge: 0.05 }); return; }
    p.piece(blob([[x - 1.35, y + 0.75, 1], [x - 1.3, y + 1.3], [x + 0.2, y + 1.36], [x + 1.6, y + 1.62], [x + 2.4, y + 1.28], [x + 2.5, y + 0.75, 1]]), { tone: 0.9, dir: 82, puff: 0.35, edge: 0.06, folds: g => { g.lineWidth = 0.1; g.strokeStyle = '#000'; for (let i = 0; i < 6; i++) g.stroke(open([[x - 0.4 + i * 0.5, y + 1.35], [x - 0.5 + i * 0.52, y + 0.76]])); } });
    p.piece(rect(x - 1.4, y + 0.62, 4.0, 0.2), { tone: 0.8, dir: 0, edge: 0.05 }); wheel(p, x - 0.8, y + 0.52, 0.52); wheel(p, x + 1.9, y + 0.4, 0.4);
  }
  function samovar(p, x, y, s = 1) { p.piece(blob([[x - 0.3 * s, y, 1], [x - 0.2 * s, y + 0.25 * s], [x - 0.46 * s, y + 0.6 * s], [x - 0.4 * s, y + 1.15 * s], [x + 0.4 * s, y + 1.15 * s], [x + 0.46 * s, y + 0.6 * s], [x + 0.2 * s, y + 0.25 * s], [x + 0.3 * s, y, 1]]), { tone: 0.95, dir: 0, puff: 0.35 * s, edge: 0.05 }); p.piece(rect(x - 0.22 * s, y + 1.15 * s, 0.44 * s, 0.2 * s), { tone: 0.7, dir: 0, edge: 0.04 }); p.piece(oval(x, y + 1.44 * s, 0.24 * s, 0.14 * s), { tone: 1, dir: 0, puff: 0.08, edge: 0.04 }); p.line(open([[x + 0.4 * s, y + 0.5 * s], [x + 0.66 * s, y + 0.46 * s], [x + 0.68 * s, y + 0.34 * s]]), 0.07 * s, 1, 0); for (const m of [-1, 1]) p.line(open([[x + m * 0.4 * s, y + 1.0 * s], [x + m * 0.6 * s, y + 0.9 * s], [x + m * 0.44 * s, y + 0.72 * s]]), 0.06 * s, 1, 0); }
  function bottle(p, x, y, h, tone = 0.6) { p.piece(blob([[x - h * 0.17, y, 1], [x - h * 0.18, y + h * 0.5], [x - h * 0.06, y + h * 0.7], [x - h * 0.06, y + h, 1], [x + h * 0.06, y + h, 1], [x + h * 0.06, y + h * 0.7], [x + h * 0.18, y + h * 0.5], [x + h * 0.17, y, 1]]), { tone, dir: 90, puff: h * 0.12, edge: 0.04 }); }
  const cup = (p, x, y, s = 1) => { p.piece(blob([[x - 0.2 * s, y + 0.3 * s, 1], [x + 0.2 * s, y + 0.3 * s, 1], [x + 0.12 * s, y + 0.03 * s], [x - 0.12 * s, y + 0.03 * s]]), { tone: 1, dir: 0, puff: 0.08, edge: 0.04 }); p.piece(oval(x, y + 0.03, 0.3 * s, 0.06), { tone: 1, dir: 0, edge: 0.03 }); p.line(oval(x + 0.24 * s, y + 0.18 * s, 0.07 * s), 0.04, 1, 0); };
  const plate = (p, x, y, w = 0.5) => p.piece(oval(x, y + 0.05, w, 0.09), { tone: 1, dir: 0, edge: 0.04 });

  /* =====================================================================  Day 1  ===================================================================== */
  /* The elder's cell cut open (II.2), and beside it "the wooden portico below, built on to the outer wall of the precinct", with its "crowd of about twenty peasant women" (II.3) */
  function portico() {
    const f = [skyFlat('day', { seed: 61 })];
    f.push(put(-10, [2, 0, 14, 12.5], p => { p.piece(rect(4.0, 0, 8.4, 5.2), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.05 }); for (const [x, y, w, h] of [[8.2, 5.2, 2.6, 3.0], [5.4, 5.2, 1.6, 2.0], [11.0, 5.2, 1.6, 2.0]]) dome(p, x, y, w, h, 0.85); for (const x of [5.2, 7.2, 9.2, 11.2]) p.piece(blob([[x - 0.32, 1.6, 1], [x - 0.32, 3.2], [x, 3.8], [x + 0.32, 3.2], [x + 0.32, 1.6, 1]]), { tone: 0.12, edge: 0.05 }); }, { self: 0.22, from: 'right' }));
    f.push(put(-7.4, [0, 0, 16, 5.4], p => { const r = seeded(9); p.piece(rect(0, 0, 16, 4.1), { tone: 0.8, dir: 0, edge: 0.06 }); for (let i = 0; i < 8; i++) for (let j = 0; j < 14; j++) if (r() > 0.5) p.line(open([[j * 1.2 + (i % 2) * 0.6, i * 0.5], [0.7 + j * 1.2 + (i % 2) * 0.6, i * 0.5]]), 0.035); p.piece(rect(0, 4.05, 16, 0.3), { tone: 0.5, dir: 0, puff: 0.1, edge: 0.05 }); for (let i = 0; i < 8; i++) p.piece(poly([[i * 2, 4.3], [1 + i * 2, 4.9], [2 + i * 2, 4.3]]), { tone: 0.6, dir: 60, edge: 0.05 }); }, { from: 'right' }));
    f.push(put(-5.4, [1.0, 0, 7.8, 4.6], p => flip(p, 0, () => { // the crowd, looking up at him
      const r = seeded(7); for (const [row, y, n] of [[0, 1.05, 6], [1, 0.35, 6], [2, -0.35, 5]]) for (let i = 0; i < n; i++) { const x = -7.9 + i * 1.12 + row * 0.42, s = 0.95 + r() * 0.14, t = 0.35 + r() * 0.5; p.piece(blob([[x - 0.62, 0, 1], [x - 0.6, y + 1.0], [x - 0.42, y + 1.9], [x + 0.42, y + 1.9], [x + 0.62, y + 1.0], [x + 0.62, 0, 1]]), { tone: t * 0.8, dir: 86, puff: 0.35, edge: 0.06 }); p.piece(blob([[x - 0.4 * s, y + 1.75], [x - 0.42 * s, y + 2.4], [x, y + 2.75], [x + 0.4 * s, y + 2.45], [x + 0.3 * s, y + 2.05], [x + 0.28 * s, y + 1.7]]), { tone: Math.min(1, t * 1.4), dir: 110, puff: 0.25, edge: 0.06 }); p.piece(blob([[x + 0.1, y + 2.4], [x + 0.36, y + 2.32], [x + 0.46, y + 2.12], [x + 0.34, y + 1.85], [x + 0.1, y + 1.85]]), { tone: 1, dir: 20, puff: 0.08, edge: 0.04 }); p.cut(oval(x + 0.28, y + 2.2, 0.035), { tone: 0 }); }
    }), { from: 'right', shift: 4.2 }));
    // the cell, cut open
    f.push(put(-6.0, [-14, 0, 11.4, 9.4], p => {
      boards(p, -14, 1.3, 11.3, 7.0, { n: 11, tone: 0.42, r: seeded(19) });
      p.g.save(); p.g.clip(poly([[-8.9, 7.0], [-7.3, 7.0], [-3.4, 1.3], [-6.6, 1.3]])); const q = seeded(4); for (let i = 0; i < 11; i++) p.cut(rect(-14, 1.3 + i * 7 / 11, 11.3, 7 / 11 - 0.03), { tone: 0.78 + q() * 0.14, dir: (q() - 0.5) * 3 }); p.g.restore();
      p.piece(rect(-14, 0, 11.3, 1.34), { tone: 0.6, dir: 0, edge: 0.05 });
      icon(p, -5.5, 4.0, 2.1, 2.9); icon(p, -3.25, 4.9, 0.9, 1.2, { child: false }); icon(p, -6.55, 4.9, 0.9, 1.2, { child: false });
      window_(p, -9.5, 3.7, 1.8, 2.7, { night: false, panes: [2, 3] });
    }, { from: 'left' }));
    f.push(put(-5.8, [-5.4, 3.6, 2, 4], p => hangingLamp(p, -4.4, 4.05, 7.2), { from: 'left', self: 0.6, spot: '#ffc766', spotK: 0.8 }));
    f.push(put(-4.9, [-6.2, 1.2, 4, 3.4], p => sofa(p, -5.5, 1.3, 2.7, { tone: 0.34, h: 1.45 }), { from: 'left' }));
    f.push(put(-4.7, [-9.6, 1.2, 4.4, 2.8], p => { for (const x of [-8.5, -7.45, -6.4]) chair(p, x, 1.32, 1.06); }, { from: 'left' }));
    // the portico
    f.push(put(-5.0, [-3.2, 0, 9, 10.4], p => {
      boards(p, -2.6, 1.3, 6.9, 5.6, { n: 9, vertical: true, dir: 90, tone: 0.34, r: seeded(5) }); icon(p, 2.3, 4.0, 1.3, 1.75);
      p.piece(poly([[-3.1, 6.9], [-2.3, 9.0], [4.2, 9.0], [5.3, 6.9]]), { tone: 0.5, dir: 78, puff: 0.2, edge: 0.06 }); p.piece(rect(-3.1, 6.65, 8.5, 0.36), { tone: 0.95, dir: 0, puff: 0.12, edge: 0.05 }); for (let i = 0; i < 16; i++) p.piece(poly([[-3.0 + i * 0.52, 6.66], [-2.5 + i * 0.52, 6.66], [-2.75 + i * 0.52, 6.2]]), { tone: 0.95, dir: 90, edge: 0.035 });
      p.piece(rect(-2.6, 0, 7.0, 1.36), { tone: 0.6, dir: 0, puff: 0.12, edge: 0.06 });
    }, { from: 'up' }));
    f.push(put(-4.7, [0, 1.2, 5, 5.7], p => { for (const x of [0.4, 4.05]) { p.piece(rect(x, 1.3, 0.34, 5.4), { tone: 0.9, dir: 90, puff: 0.14, edge: 0.05 }); for (const y of [2.6, 4.6, 5.9]) p.piece(oval(x + 0.17, y, 0.29, 0.18), { tone: 1, dir: 0, puff: 0.1, edge: 0.04 }); } }, { from: 'up' }));
    f.push(put(-4.35, [-2.6, 1.2, 4, 3.8], p => invalid(p, -0.3, 1.3, 'back'), { from: 'up' }), put(-3.75, [-2.4, 1.2, 5.4, 2.4], p => invalid(p, -0.3, 1.3, 'front'), { from: 'up' }));
    // the roof of the house, the end of the wall between the two, the floor they share, the steps
    f.push(put(-3.7, [-14, 1.2, 12.4, 9.6], p => { p.piece(poly([[-14, 7.45], [-14, 10.6], [-3.6, 10.6], [-1.9, 7.45]]), { tone: 0.42, dir: 80, puff: 0.2, edge: 0.06 }); for (let j = 0; j < 4; j++) p.line(open([[-14, 8.1 + j * 0.62], [-2.3 - j * 0.34, 8.1 + j * 0.62]]), 0.05); p.piece(rect(-14, 7.1, 12.1, 0.42), { tone: 0.9, dir: 0, puff: 0.12, edge: 0.05 }); p.piece(rect(-2.62, 1.3, 0.38, 5.9), { tone: 0.85, dir: 90, puff: 0.14, edge: 0.05 }); }, { from: 'left' }));
    f.push(put(-2.7, [-14, 0, 17.2, 1.4], p => { p.piece(rect(-14, 0, 17.1, 1.36), { tone: 0.66, dir: 0, puff: 0.12, edge: 0.06 }); for (let i = 0; i < 13; i++) p.line(open([[-13.2 + i * 1.3, 0], [-13.2 + i * 1.3, 1.3]]), 0.05); }, { from: 'down' }));
    f.push(put(-2.6, [2.6, 0, 2.8, 1.3], p => { for (let i = 0; i < 3; i++) p.piece(rect(2.8, 0, 2.3 - i * 0.7, 0.42 * (i + 1)), { tone: 0.9, dir: 0, puff: 0.07, edge: 0.05 }); }, { from: 'down' }));
    return { flats: f, floor: FL.road(12) };
  }
  /* The elder's cell from its other side, facing "one huge ancient ikon of the Virgin" with the lamp before it (II.2) */
  function ikonwall({ night = false } = {}) {
    const f = [];
    f.push(put(-6.4, FULL, p => {
      boards(p, -13, 0, 26, 12.4, { n: 17, tone: night ? 0.3 : 0.4, r: seeded(19) });
      if (!night) { p.g.save(); p.g.clip(poly([[7.6, 9.4], [4.9, 9.4], [-4.4, 0], [1.6, 0]])); const q = seeded(4); for (let i = 0; i < 17; i++) p.cut(rect(-13, i * 0.73, 26, 0.7), { tone: 0.75 + q() * 0.14, dir: (q() - 0.5) * 3 }); p.g.restore(); }
      icon(p, -1.75, 3.55, 3.5, 4.7); icon(p, -3.55, 5.0, 1.35, 1.8, { child: false }); icon(p, 2.2, 5.0, 1.35, 1.8, { child: false }); icon(p, -3.3, 7.1, 0.9, 1.2, { child: false }); icon(p, 2.4, 7.1, 0.9, 1.2, { child: false });
      picture(p, -6.8, 4.9, 1.7, 1.4, 1); picture(p, -6.6, 6.7, 1.3, 1.1, 0); // "engravings from the great Italian artists" and "the roughest Russian prints"
      window_(p, night ? 4.6 : 5.2, 3.9, 2.2, 3.4, { night, panes: [2, 3] });
      if (night) { p.piece(rect(7.7, 0, 2.5, 5.7), { tone: 0.85, dir: 90, puff: 0.12, edge: 0.06 }); p.hole(rect(8.0, 0, 1.9, 5.4)); }
    }));
    if (night) f.push(put(-7.6, [6.6, -0.1, 5, 7], p => p.piece(rect(6.7, 0, 4.8, 6.8), { tone: 0.05, dir: 90 })));
    f.push(put(-6.0, [-1.2, 3.2, 2.4, 7], p => hangingLamp(p, 0, 3.75, 9.6), { self: 0.6, spot: '#ffc766', spotK: 0.8 }));
    f.push(put(-5.9, [night ? 3.8 : 4.4, 3.4, 4, 2.6], p => pot(p, night ? 5.7 : 6.3, 3.72, 1.1, seeded(3)), {}));
    if (night) { // the bedroom, "very small, so that there was scarcely room for the four of them … to sit round Father Zossima on chairs brought from the sitting-room" (VI.1)
      f.push(put(-5.7, [-11.6, 0, 4.4, 3], p => bed(p, -11.3, 0, 3.7, { tone: 0.8 }), { from: 'left' }));
      f.push(put(-5.3, [-8.4, 0, 2.8, 5], p => { table(p, -7.0, 0, 1.7, 2.1, { tone: 0.6 }); candlestick(p, -7.4, 2.15, 1.1); p.piece(poly([[-7.0, 2.15], [-6.3, 2.15], [-6.35, 2.45], [-6.95, 2.45]]), { tone: 0.35, dir: 0, edge: 0.05 }); }, { from: 'left' }), flames([[-7.4, 3.27, 1.2]], -5.25));
      f.push(put(-5.2, [-5.4, 0, 12, 3], p => { for (const x of [-4.5, -2.75, 3.0, 4.75]) chair(p, x, 0.02, 1.08); }, { from: 'down' }));
      f.push(put(-4.2, [-1.4, 0, 3, 3.6], p => armchair(p, 0.1, 0, 1.08, 1, 0.5), { from: 'down' }));
    } else {
      f.push(put(-4.9, [-2.4, 0, 6.4, 3.6], p => sofa(p, -1.6, 0, 4.6, { tone: 0.34, h: 1.55 }), { from: 'down' }));
      f.push(put(-4.6, [-8.6, 0, 5.4, 3], p => { for (const x of [-7.7, -6.5, -5.3, -4.1]) chair(p, x, 0.02, 1.1); }, { from: 'left' })); // "in a row along the opposite wall on four mahogany chairs" (II.2)
      f.push(put(-4.6, [5, 0, 3.6, 3], p => { for (const x of [5.9, 7.35]) chair(p, x, 0.02, 1.1); }, { from: 'right' })); // by the window: "the only empty chair, near Father Païssy" (II.6)
    }
    f.push(beamTop(8.9, 0.45));
    return { flats: f, floor: FL.wood(23, night ? 0.35 : 0.62) };
  }
  /* The Father Superior's room: mahogany, "many choice flowers in the windows", the "beautifully decorated table", kvas in "a large glass jug" (II.8) */
  function refectory() {
    const f = [skyFlat('day', { seed: 66 })];
    // outside, to the right: the monastery wall and a church
    f.push(put(-9.6, [0, 0, 15, 12.6], p => { p.piece(rect(4.4, 0, 6.4, 5.0), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.05 }); for (const [x, y, w, h] of [[7.6, 5.0, 2.4, 2.8], [5.3, 5.0, 1.4, 1.8], [9.9, 5.0, 1.4, 1.8]]) dome(p, x, y, w, h, 0.85); p.piece(rect(0, 0, 15, 3.6), { tone: 0.75, dir: 0, edge: 0.06 }); p.piece(rect(0, 3.55, 15, 0.28), { tone: 0.5, dir: 0, puff: 0.1, edge: 0.05 }); }, { self: 0.2, from: 'right' }));
    f.push(put(-8.2, [0.6, 0, 5, 9.4], p => tree(p, 2.6, 8.2, { lean: 0.3, leaves: 3, r: seeded(13) }), { self: 0.08, from: 'right' }));
    // the Father Superior's room
    f.push(put(-7.2, [-14, 0, 14.8, 12.4], p => { paper(p, -14, 0, 14.7, 12.4, { tone: 0.66, motif: 'diamond', dado: 1.5, step: 1.35 }); window_(p, -9.4, 3.3, 2.2, 4.0, { night: false, panes: [2, 3] }); window_(p, -3.3, 3.3, 2.2, 4.0, { night: false, panes: [2, 3] }); icon(p, -6.55, 4.3, 2.2, 3.0); picture(p, -0.75, 4.6, 1.2, 1.6, 1); }, { from: 'left' }));
    f.push(put(-6.8, [-9.6, 2.6, 9.2, 3.4], p => { const r = seeded(8); for (const x of [-9.0, -8.1, -7.3, -3.0, -2.1, -1.3]) pot(p, x, 2.95, 1.1, r); }, { from: 'left' }));
    f.push(put(-4.1, [-8.2, 0, 7.4, 5.0], p => {
      table(p, -4.5, 0, 6.2, 2.25, { tone: 1 });
      for (const [x, w, h] of [[-6.75, 0.6, 0.4], [-3.7, 0.45, 0.46], [-2.75, 0.5, 0.36]]) { p.piece(blob([[x - w, 2.32, 1], [x - w * 0.9, 2.32 + h * 0.8], [x, 2.32 + h * 1.15], [x + w * 0.9, 2.32 + h * 0.8], [x + w, 2.32, 1]]), { tone: 0.62, dir: 20, puff: 0.25, edge: 0.05 }); for (const k of [-0.4, 0, 0.4]) p.line(open([[x + k * w - 0.1, 2.36 + h * 0.75], [x + k * w + 0.12, 2.36 + h * 1.05]]), 0.05, 1, 0); }
      for (const [x, t] of [[-6.0, 0.35], [-5.65, 0.35], [-2.05, 0.7]]) bottle(p, x, 2.32, 1.2, t); p.g.save(); p.g.translate(-6.45, 0.42); p.g.scale(0.82, 0.82);
      p.piece(blob([[1.75, 2.32, 1], [1.6, 3.1], [1.85, 3.6], [1.8, 4.05, 1], [2.75, 4.05, 1], [2.7, 3.6], [2.95, 3.1], [2.8, 2.32, 1]]), { tone: 0.85, dir: 90, puff: 0.35, edge: 0.05 }); p.cut(blob([[1.72, 2.42], [1.72, 3.1], [2.28, 3.24], [2.84, 3.1], [2.8, 2.42]]), { tone: 0.4, dir: 0 }); p.line(open([[2.85, 3.75], [3.25, 3.55], [3.2, 3.0], [2.92, 2.86]]), 0.09, 1, 90); p.g.restore();
    }, { from: 'down' }));
    f.push(put(-3.4, [-14, 0, 14.9, 12], p => { p.piece(rect(-14, 8.6, 14.8, 0.5), { tone: 0.6, dir: 0, puff: 0.2, edge: 0.06 }); p.piece(rect(-14, 9.05, 14.8, 2.9), { tone: 0.2, dir: 0, edge: 0.05 }); p.piece(rect(0.36, 0, 0.44, 8.7), { tone: 0.85, dir: 90, puff: 0.16, edge: 0.06 }); }, { from: 'left' })); // the wall between, seen from its end: the door is in it
    { const p = new Plate(-14, 0, 14.4, 7.4, 60), r = seeded(43); for (let i = 0; i < 14; i++) p.piece(rect(-14 + i * 14.4 / 14, 0, 14.4 / 14 - 0.04, 7.4), { tone: 0.8 * (0.75 + r() * 0.5), dir: 90 + (r() - 0.5) * 2, edge: 0.04 }); f.push({ p, z: -7.2, floor: 0.03, from: 'down' }); }
    // "an ancient, jolting, but roomy, hired carriage, with a pair of old pinkish-gray horses" (II.1)
    const [back, horseA, ...rest] = carriage(6.2, 1.06, { z: -3.4, tone: 0.72, bow: false });
    f.push(back, put(-3.95, [8.2, 0, 5.4, 4.4], p => horse(p, 6.2 + 3.75 * 1.06 + 0.4, 0, 1.06, { m: 1, tone: 0.55, bow: false }), { from: 'right', id: 'horseB' }), horseA, ...rest);
    return { flats: f, floor: FL.road(14) };
  }
  /* "a tumble-down green summer-house ... Its walls were of lattice-work ... a green wooden table fixed in the ground" (III.3) */
  function summerhouse() {
    const f = [skyFlat('dusk', { seed: 71 })];
    f.push(put(-9.6, [-14, 0, 28, 10], p => { const r = seeded(13); house(p, 5.0, 6.6, 4.6, { cols: 3, rows: 1, roof: 2.6, tone: 0.45, r }); tree(p, -9.4, 9.0, { lean: 0.5, leaves: 3, r }); tree(p, -3.2, 8.0, { lean: -0.3, leaves: 3, r }); tree(p, 2.4, 8.6, { lean: 0.3, leaves: 3, r }); }, { self: 0.15, from: 'left' }));
    f.push(put(-7.8, [-14, 0, 28, 4], p => { fence(p, -14, 14, 2.9, { tone: 0.4, r: seeded(2) }); const r = seeded(40); for (const x of [-10, -6.8, 7.4, 10.4]) bush(p, x, 3.6, 2.6, r, { tone: 0.5, berries: 14 }); }, { from: 'right', self: 0.08 }));
    f.push(put(-5.6, [-6.8, 0, 13.6, 10.2], p => {
      lattice(p, -5.2, 0.5, 3.4, 5.1); lattice(p, -1.7, 0.5, 3.4, 5.1); lattice(p, 1.8, 0.5, 3.4, 5.1);
      for (const x of [-5.45, -1.85, 1.6, 5.1]) p.piece(poly([[x, 0], [x + 0.34, 0], [x + 0.38, 6.1], [x + 0.04, 6.1]]), { tone: 0.6, dir: 90, puff: 0.12, edge: 0.05 });
      p.piece(poly([[-6.6, 5.75], [-4.4, 8.5], [0.2, 9.7], [4.3, 8.3], [6.5, 5.55], [6.4, 5.25], [-6.5, 5.45]]), { tone: 0.42, dir: 80, puff: 0.35, edge: 0.07 });
      const r = seeded(4); for (let j = 0; j < 4; j++) for (let i = 0; i < 17 - j * 3; i++) { const x = -6.0 + j * 1.05 + i * 0.72, y = 6.0 + j * 0.82; if (r() > 0.12) p.piece(rect(x, y, 0.68, 0.86), { tone: 0.28 + r() * 0.34, dir: 86 + r() * 8, edge: 0.05 }); else p.hole(rect(x + 0.1, y + 0.1, 0.42, 0.5)); }
    }, { from: 'up', shift: 2.1 }));
    f.push(put(-4.4, [-4.8, 0, 9.6, 1.5], p => { for (const [a, b] of [[-4.4, 2.6], [1.9, 2.6]]) { p.piece(rect(a, 0.92, b, 0.24), { tone: 0.8, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [a + 0.25, a + b - 0.45]) p.piece(rect(x, 0, 0.2, 0.95), { tone: 0.6, dir: 90, edge: 0.04 }); } }, { from: 'down', shift: 2.1 }));
    f.push(put(-3.0, [-1.4, 0, 3.4, 4], p => { p.piece(rect(0.05, 0, 0.4, 1.9), { tone: 0.55, dir: 90, puff: 0.12, edge: 0.05 }); p.piece(rect(-1.0, 1.85, 2.5, 0.24), { tone: 0.85, dir: 0, puff: 0.07, edge: 0.05 }); bottle(p, 0.75, 2.1, 1.35, 0.55); p.cut(rect(0.55, 2.16, 0.4, 0.42), { tone: 0.12, dir: 0 }); }, { from: 'down', shift: 2.1 }));
    f.push(put(-4.0, [-7.6, 0, 3.4, 4], p => { // the hurdle between the lane and the garden, seen along its length, and the log Dmitri stands on
      const q = [[-7.1, 0], [-7.0, 3.3], [-6.0, 2.75], [-6.05, 0]]; p.piece(poly(q), { tone: 0.3, dir: 0, edge: 0.05 }); for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) { const u = i / 3, v = (j + 0.2) / 9, w = 1 / 3, h0 = 3.3 - 0.55 * u, h1 = 3.3 - 0.55 * (u + w); p.piece(blob([[-7.1 + u, v * h0], [-7.1 + u + w / 2, v * h0 + ((i + j) % 2 ? 0.16 : -0.02)], [-7.1 + u + w, v * h1], [-7.1 + u + w, v * h1 + 0.24], [-7.1 + u + w / 2, v * h0 + 0.24 + ((i + j) % 2 ? 0.16 : -0.02)], [-7.1 + u, v * h0 + 0.26]]), { tone: 0.75, dir: 0, puff: 0.06, edge: 0.04 }); }
      for (const [x, h] of [[-7.15, 3.7], [-6.05, 3.05]]) p.piece(poly([[x - 0.09, 0], [x + 0.09, 0], [x + 0.07, h], [x, h + 0.16], [x - 0.07, h]]), { tone: 0.95, dir: 90, puff: 0.06, edge: 0.05 });
      p.piece(blob([[-5.75, 0.0, 1], [-5.8, 0.62], [-4.6, 0.66], [-4.55, 0.0, 1]]), { tone: 0.7, dir: 0, puff: 0.2, edge: 0.05 }); p.piece(oval(-4.62, 0.32, 0.14, 0.32), { tone: 1, dir: 20, edge: 0.05 });
    }, { from: 'left' }));
    f.push(put(-1.2, [-12, -0.5, 24, 3.4], p => { const r = seeded(3); for (const [x, w, h] of [[-8.6, 5, 2.6], [8.6, 5, 2.4], [-5.4, 2.4, 1.0], [5.6, 2.4, 0.9]]) bush(p, x, w, h, r, { tone: 0.36, n: 90, berries: 10 }); }, { from: 'down' }));
    return { flats: f, floor: FL.grass(31) };
  }
  /* Fyodor's drawing-room: white furniture "upholstered in old, red, silky material", mirrors "in elaborate white and gilt frames",
     white paper "torn in many places", a prince, a bishop (III.6). `side` turns to the corner with the ikons and their lamp. */
  function dining({ state = 'dinner', night = true, side = false } = {}) {
    const f = [], r = seeded(17), doors = state === 'doors';
    f.push(put(-6.8, FULL, p => {
      p.piece(rect(-13, 0, 26, 12.4), { tone: 0.92, dir: 90 }); for (let i = 0; i < 21; i++) p.line(open([[-13 + i * 1.3, 1.5], [-13 + i * 1.3, 12.4]]), 0.03);
      const tear = (x, y, s, m) => { // a corner of the paper has come away and folded over itself
        const q = seeded(x * 7 + 90), A = [x, y + 1.1 * s], B = [x + 1.35 * s, y + 1.2 * s], C = [x + (0.1 + m) * s, y - 0.7 * s], ux = C[0] - B[0], uy = C[1] - B[1], k = ((A[0] - B[0]) * ux + (A[1] - B[1]) * uy) / (ux * ux + uy * uy), D = [2 * (B[0] + k * ux) - A[0], 2 * (B[1] + k * uy) - A[1]];
        const jag = (P, Q, n) => Array.from({ length: n }, (_, i) => [P[0] + (Q[0] - P[0]) * i / n + (q() - 0.5) * 0.14 * s, P[1] + (Q[1] - P[1]) * i / n + (q() - 0.5) * 0.14 * s]);
        p.piece(poly([C, ...jag(A, B, 6), B]), { tone: 0.32, dir: 20, edge: 0.04 }); for (let i = 1; i < 6; i++) { const t = i / 6; p.line(open([[A[0] + (C[0] - A[0]) * t + 0.04, A[1] + (C[1] - A[1]) * t], [B[0] + (C[0] - B[0]) * t - 0.06, B[1] + (C[1] - B[1]) * t]]), 0.03); }
        p.piece(poly([B, ...jag(D, C, 5), C]), { tone: 0.72, dir: 120, puff: 0.16, edge: 0.05 }); };
      p.piece(rect(-13, 0, 26, 1.4), { tone: 0.75, dir: 90, edge: 0.05 }); p.piece(rect(-13, 1.35, 26, 0.18), { tone: 1, dir: 0, edge: 0.05 });
      if (side) { icon(p, -0.2, 3.7, 3.2, 4.2); icon(p, 3.5, 5.0, 1.5, 2.0, { child: false }); icon(p, -2.0, 5.0, 1.5, 2.0, { child: false }); picture(p, -7.2, 4.0, 2.7, 3.5, 2); window_(p, 6.6, 3.2, 2.3, 4.4, { night, drapes: 0.5 }); tear(-3.9, 6.8, 0.9, 0.2); tear(5.6, 3.4, 0.7, -0.1); }
      else { window_(p, -8.4, 3.0, 2.3, 4.4, { night, panes: [2, 3], drapes: 0.5 }); if (state !== 'coffee') window_(p, 6.0, 3.0, 2.3, 4.4, { night, panes: [2, 3], drapes: 0.5 }); mirror(p, doors ? -2.0 : 3.2, 3.6, 1.7, 3.2); picture(p, -4.7, 4.0, 2.2, 3.0, 2); if (!doors) picture(p, -0.5, 4.0, 2.2, 3.0, 3); tear(-2.1, 6.9, 0.8, 0.15); tear(5.1, 7.2, 0.7, -0.15); }
      if (doors) { p.piece(rect(0.62, 0, 3.96, 6.75), { tone: 1, dir: 90, puff: 0.12, edge: 0.07 }); p.piece(rect(0.4, 6.7, 4.4, 0.24), { tone: 1, dir: 0, puff: 0.1, edge: 0.06 }); p.hole(rect(0.92, 0, 3.36, 6.45)); }
    }));
    const redChair = (p, x, y, s, rot = 0) => { p.g.save(); p.g.translate(x, y); p.g.rotate(rot); chair(p, 0, 0, s); p.piece(blob([[-0.3 * s, 1.15 * s], [-0.29 * s, 2.0 * s], [0.29 * s, 2.0 * s], [0.3 * s, 1.15 * s]]), { tone: 1, dir: 20, puff: 0.12, edge: 0.04 }); p.g.restore(); };
    if (side) f.push(put(-6.2, [0.2, 3.0, 2.4, 7], p => hangingLamp(p, 1.35, 3.9, 9.8), night ? { self: 0.7, spot: '#ffc766', spotK: 0.85 } : {}));
    if (doors) { // the double doors to the inner rooms, and what is behind them: "a large glass vase—not an expensive one—on a marble pedestal" (III.9)
      f.push(put(-10.4, [-3.5, 0, 14, 9], p => { p.piece(rect(-3.5, 0, 14, 9), { tone: 0.3, dir: 90 }); for (let i = 0; i < 12; i++) p.line(open([[-3.4 + i * 1.2, 1.4], [-3.4 + i * 1.2, 9]]), 0.04); p.piece(rect(-3.5, 0, 14, 1.3), { tone: 0.22, dir: 90, edge: 0.05 }); p.piece(rect(-3.5, 1.3, 14, 0.16), { tone: 0.6, dir: 0, edge: 0.05 }); }));
      f.push(put(-9.3, [3.1, 0, 1.8, 2.4], p => { p.piece(rect(3.5, 0.3, 1.0, 1.75), { tone: 0.85, dir: 90, puff: 0.3, edge: 0.05 }); for (const y of [0, 2.0]) p.piece(rect(3.3, y, 1.4, 0.32), { tone: 1, dir: 0, puff: 0.08, edge: 0.05 }); }, { from: 'down' }));
      f.push(put(-9.25, [3.0, 2.2, 2.0, 2.6], p => { p.piece(blob([[3.72, 2.32, 1], [3.55, 2.7], [3.4, 3.3], [3.62, 3.85], [3.74, 4.2], [3.5, 4.6, 1], [4.5, 4.6, 1], [4.26, 4.2], [4.38, 3.85], [4.6, 3.3], [4.45, 2.7], [4.28, 2.32, 1]]), { tone: 1, dir: 14, puff: 0.35, edge: 0.06 }); p.line(open([[3.62, 3.0], [3.66, 3.5]]), 0.08); p.line(open([[4.32, 2.8], [4.38, 3.4]]), 0.05); }, { id: 'vase', self: 0.35 }));
      f.push(put(-9.0, [1.0, 0, 3.4, 1.1], p => { const q = seeded(9); for (let i = 0; i < 10; i++) { const x = 1.2 + i * 0.28 + q() * 0.1, k = 0.24 + q() * 0.34; p.piece(poly([[x, 0.03], [x + k, 0.06], [x + k * (0.3 + q() * 0.5), 0.05 + k * 1.5]]), { tone: 1, dir: q() * 180, edge: 0.04 }); } }, { id: 'shards', self: 0.35 }));
      for (const [id, x, m] of [['leafL', 0.92, 1], ['leafR', 4.28, -1]]) { const X = u => x + m * u, R = (u, y, w, h) => rect(Math.min(X(u), X(u + w)), y, w, h);
        f.push(put(-6.6, [Math.min(x, X(1.68)) - 0.1, 0, 1.88, 6.6], p => { p.piece(R(0, 0, 1.68, 6.45), { tone: 0.5, dir: 90, puff: 0.08, edge: 0.07 }); for (const [y, h] of [[0.4, 1.7], [2.55, 3.4]]) { p.piece(R(0.26, y, 1.16, h), { tone: 0.85, dir: 0, puff: 0.07, edge: 0.06 }); p.piece(R(0.4, y + 0.14, 0.88, h - 0.28), { tone: 0.42, dir: 90, puff: 0.09, edge: 0.05 }); } p.piece(oval(X(1.54), 2.35, 0.1), { tone: 1, dir: 0, edge: 0.04 }); }, { id, hinge: x })); }
      f.push(put(-5.6, [-8, 0, 15.6, 3.8], p => { redChair(p, -6.6, 0.02, 1.15); redChair(p, 6.7, 0.02, 1.2); }, { from: 'down', spot: '#c23a3f', spotK: 0.55 }));
      f.push(put(-5.3, [-6.9, 0, 5.4, 4.6], p => { table(p, -4.2, 0, 4.6, 2.05, { tone: 1 }); const y = 2.12; bottle(p, -3.5, y, 1.5, 0.5); for (const x of [-4.4, -2.7]) cup(p, x, y); candlestick(p, -5.4, y, 1.15); }, { from: 'down' }));
      if (night) f.push(flames([[-5.4, 3.29, 1.1]], -5.25));
    } else {
      const X = side ? -2.2 : 0.6, cw = side ? 4.4 : 6.2;
      f.push(put(-4.9, [-8.2, 0, 16, 3.8], p => { for (const x of side ? [-6.4, 1.65] : state === 'coffee' ? [-4.2, 1.3] : [-7.6, 4.7]) redChair(p, x, 0.02, 1.2); }, { from: 'down', spot: '#c23a3f', spotK: 0.55 }));
      f.push(put(-3.3, [X - cw / 2 - 0.5, 0, cw + 1, 4.8], p => {
        table(p, X, 0, cw, 2.05, { tone: 1 }); const y = 2.12;
        if (state === 'coffee') { { const z = X + 1.6; p.piece(blob([[z + 0.5, y, 1], [z + 0.3, y + 0.5], [z + 0.52, y + 0.95], [z + 0.98, y + 0.95], [z + 1.2, y + 0.5], [z + 1.0, y, 1]]), { tone: 0.6, dir: 0, puff: 0.25, edge: 0.05 }); p.piece(oval(z + 0.75, y + 1.02, 0.12, 0.09), { tone: 1, edge: 0.04 }); p.line(open([[z + 0.36, y + 0.4], [z + 0.02, y + 0.6], [z - 0.08, y + 0.9]]), 0.1, 1, 0); p.line(open([[z + 1.1, y + 0.75], [z + 1.45, y + 0.62], [z + 1.16, y + 0.3]]), 0.07, 1, 0); } cup(p, X - 0.35, y); for (const [a, k] of [[-1.7, 0.1], [-1.2, -0.1]]) p.piece(poly([[X + a - 0.5, y], [X + a + 0.4, y], [X + a + 0.4 + k, y + 0.16], [X + a - 0.4 + k, y + 0.18]]), { tone: 1, dir: 0, edge: 0.04 }); plate(p, X - 2.55, y, 0.42); }
        else { if (state !== 'brandy') bottle(p, X - 0.35, y, 1.5, 0.5); for (const d of [-1.5, 0.45, 1.5]) cup(p, X + d, y); p.piece(blob([[X + 0.85, y, 1], [X + 0.8, y + 0.4], [X + 1.05, y + 0.52], [X + 1.3, y + 0.4], [X + 1.25, y, 1]]), { tone: 0.3, dir: 0, puff: 0.1, edge: 0.04 }); candlestick(p, X - 1.0, y, 1.15); if (!side) candlestick(p, X + 2.1, y, 1.15); }
      }, { from: 'down' }));
      if (state === 'brandy') f.push(put(-3.28, [X - 0.9, 2, 1.2, 1.9], p => bottle(p, X - 0.35, 2.12, 1.5, 0.5), { from: 'down', id: 'brandy' }));
      if (state === 'coffee') {
        const roll = (p, x, y) => { p.piece(blob([[x - 0.32, y + 0.05], [x - 0.2, y + 0.27], [x + 0.2, y + 0.27], [x + 0.32, y + 0.05], [x, y]]), { tone: 0.8, dir: 10, puff: 0.14, edge: 0.05 }); for (const d of [-0.12, 0.08]) p.line(open([[x + d - 0.05, y + 0.12], [x + d + 0.06, y + 0.25]]), 0.04, 1, 0); };
        f.push(put(-3.29, [X - 3.1, 2, 1.2, 0.7], p => roll(p, X - 2.68, 2.18), { from: 'down' }), put(-3.28, [X - 3.1, 2, 1.2, 0.8], p => roll(p, X - 2.42, 2.24), { from: 'down', id: 'roll' }));
        // "He unlocked the cupboard, poured out a glass, drank it, then locked the cupboard" (IV.2)
        f.push(put(-6.3, [5.5, 0, 3.8, 6.6], p => { p.piece(rect(5.8, 0, 3.0, 5.9), { tone: 0.6, dir: 90, puff: 0.12, edge: 0.07 }); p.piece(rect(5.6, 5.85, 3.4, 0.34), { tone: 1, dir: 0, puff: 0.1, edge: 0.06 }); p.piece(rect(6.0, 2.5, 2.6, 3.1), { tone: 0.05, edge: 0.05 }); p.piece(rect(6.0, 4.1, 2.6, 0.12), { tone: 0.9, dir: 0, edge: 0.04 }); bottle(p, 6.35, 2.55, 1.35, 0.7); bottle(p, 6.95, 2.55, 1.05, 0.85); for (const x of [6.3, 6.75, 7.2]) cup(p, x, 4.25, 0.9);
          for (const y of [0.25, 1.35]) { p.piece(rect(6.05, y, 2.5, 0.95), { tone: 0.8, dir: 0, puff: 0.08, edge: 0.05 }); p.piece(oval(7.3, y + 0.47, 0.1), { tone: 1, edge: 0.04 }); } p.piece(rect(7.32, 2.5, 1.28, 3.1), { tone: 0.72, dir: 90, puff: 0.08, edge: 0.06 }); p.piece(rect(7.52, 2.72, 0.88, 2.66), { tone: 0.9, dir: 0, puff: 0.07, edge: 0.05 }); }, { from: 'right' }));
        f.push(put(-6.25, [5.9, 2.4, 1.5, 3.3], p => { p.piece(rect(6.0, 2.5, 1.3, 3.1), { tone: 0.72, dir: 90, puff: 0.08, edge: 0.06 }); p.piece(rect(6.2, 2.72, 0.88, 2.66), { tone: 0.9, dir: 0, puff: 0.07, edge: 0.05 }); p.piece(oval(7.18, 4.0, 0.07), { tone: 1, edge: 0.04 }); }, { from: 'right', id: 'cupdoor', hinge: 6.0 }));
      }
      if (state !== 'coffee' && night) f.push(flames(side ? [[X - 1.0, 3.29, 1.1]] : [[X - 1.0, 3.29, 1.1], [X + 2.1, 3.29, 1.1]], -3.25));
    }
    f.push(beamTop(9.0, 0.7));
    return { flats: f, floor: FL.wood(47, 0.6) };
  }
  /* Katerina's drawing-room: "vases and lamps on the tables, masses of flowers, and even an aquarium in the window",
     a silk mantle on the sofa, "two unfinished cups of chocolate" (III.10) */
  function katroom({ night = true, candle = true, drawn = false } = {}) {
    const f = [];
    f.push(put(-6.9, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.5, motif: 'flower', dado: 1.3, step: 1.0 }); window_(p, 4.0, 2.6, 3.7, 5.4, { night, panes: [3, 3], drapes: 0.9 }); picture(p, -7.4, 4.8, 2.4, 1.8, 0); picture(p, -4.3, 5.2, 1.3, 1.6, 1); p.piece(rect(-2.3, 0, 3.4, 7.0), { tone: 0.06, edge: 0.06 }); }));
    f.push(put(-6.5, [-3.6, 7, 6.2, 1], p => p.piece(rect(-3.1, 7.3, 5.0, 0.22), { tone: 1, dir: 0, puff: 0.08, edge: 0.05 })), put(-6.45, [-3.6, 0, 3.4, 7.6], p => folds(p, -2.9, drawn ? -2.1 : -0.7, 0.05, 7.3, drawn ? 3 : 6, { tone: 0.62, sway: drawn ? -0.2 : -0.3 }), { id: 'portL', hinge: -2.9 }), put(-6.4, [-1.2, 0, 3.6, 7.6], p => folds(p, drawn ? 1.2 : -0.6, drawn ? 1.9 : 1.7, 0.05, 7.3, drawn ? 3 : 6, { tone: 0.62, sway: drawn ? 0.2 : 0.3, r: seeded(12) }), { id: 'portR', hinge: 1.8 }));
    f.push(put(-6.0, [3.7, 0, 4.4, 5.2], p => { p.piece(rect(4.1, 0, 3.5, 2.3), { tone: 0.55, dir: 90, puff: 0.1, edge: 0.05 }); p.piece(rect(3.95, 2.25, 3.8, 0.2), { tone: 1, dir: 0, edge: 0.05 }); }));
    f.push(put(-5.95, [3.9, 2.3, 4, 2.6], p => { // the aquarium
      p.piece(rect(4.2, 2.45, 3.3, 2.1), { tone: 0.62, dir: 0, edge: 0.07 }); p.line(open([[4.25, 4.25], [5.3, 4.32], [6.4, 4.22], [7.45, 4.3]]), 0.06, 1, 0);
      for (const [x, y, m, s] of [[5.0, 3.6, 1, 1], [6.5, 3.15, -1, 1.2], [6.1, 3.95, 1, 0.75], [5.2, 2.95, -1, 0.7]]) { p.piece(blob([[x + 0.3 * m * s, y], [x + 0.08 * m * s, y + 0.14 * s], [x - 0.2 * m * s, y + 0.03], [x - 0.42 * m * s, y + 0.16 * s, 1], [x - 0.42 * m * s, y - 0.16 * s, 1], [x - 0.2 * m * s, y - 0.03], [x + 0.08 * m * s, y - 0.14 * s]]), { tone: 1, dir: 20, edge: 0.05 }); p.cut(oval(x + 0.17 * m * s, y + 0.03, 0.03), { tone: 0 }); }
      const r = seeded(6); for (const x of [4.5, 4.75, 7.0, 7.2]) p.line(open([[x, 2.5], [x + 0.1, 2.9], [x - 0.08, 3.3], [x + 0.05, 3.6 + r() * 0.3]]), 0.07, 0.95, 90);
    }, { self: 0.5, spot: '#a9d8d0', spotK: 0.5 }));
    f.push(put(-4.8, [-9.2, 0, 7.4, 3.6], p => { sofa(p, -8.4, 0, 5.2, { tone: 0.66 }); }, { from: 'left' }), put(-4.75, [-6.4, 0, 3.6, 3.4], p => p.piece(blob([[-5.6, 1.2], [-5.9, 2.4], [-5.2, 3.0], [-4.2, 2.8], [-3.5, 1.9], [-3.3, 0.6], [-4.0, 0.2, 1], [-4.6, 0.9]]), { tone: 0.24, dir: 70, puff: 0.3, edge: 0.06 }), { from: 'left', id: 'mantle' }));
    if (!drawn) f.push(put(-3.9, [-3.6, 0, 3, 3.4], p => { p.piece(blob([[-3.2, 0.5, 1], [-3.35, 1.6], [-3.1, 2.6], [-2.7, 2.7], [-2.55, 1.6], [-2.5, 1.1], [-1.2, 1.15], [-1.05, 0.9], [-1.1, 0.5, 1]]), { tone: 0.6, dir: 84, puff: 0.25, edge: 0.06 }); for (const x of [-3.1, -1.35]) p.piece(rect(x, 0, 0.18, 0.55), { tone: 1, dir: 90, edge: 0.05 }); }, { from: 'left' })); // "She sank softly into a low chair" (III.10)
    f.push(put(-2.6, [-7.9, 0, 4.4, 4.4], p => { table(p, -5.7, 0, 2.8, 1.7, { tone: 0.9 }); cup(p, -6.5, 1.78, 1.1); cup(p, -5.0, 1.78, 1.1); p.piece(blob([[-6.1, 1.78, 1], [-6.0, 2.08], [-5.75, 2.2], [-5.5, 2.08], [-5.42, 1.78, 1]]), { tone: 1, dir: 0, puff: 0.12, edge: 0.04 }); }, { from: 'left' }), ...(candle ? [put(-2.58, [-6.4, 2, 1.3, 1.6], p => candlestick(p, -5.75, 2.2, 1.0), { from: 'left', id: 'candles' }), { ...flames([[-5.75, 3.22, 1.1]], -2.55), id: 'flame' }] : []));
    f.push(put(-3.6, [5.2, 0, 4.4, 6.2], p => { p.piece(blob([[6.7, 0, 1], [6.55, 0.3], [6.95, 0.6], [6.95, 1.9], [6.6, 2.1], [7.7, 2.1], [7.35, 1.9], [7.35, 0.6], [7.75, 0.3], [7.6, 0, 1]]), { tone: 0.9, dir: 0, puff: 0.15, edge: 0.05 }); p.piece(blob([[6.85, 2.1, 1], [6.6, 2.7], [6.85, 3.2], [7.45, 3.2], [7.7, 2.7], [7.45, 2.1, 1]]), { tone: 0.8, dir: 0, puff: 0.25, edge: 0.05 }); const r = seeded(15); bushAt(p, 7.15, 3.1, r); }, { from: 'right' }));
    f.push(beamTop(9.0, 0.6));
    return { flats: f, floor: FL.wood(51, 0.7) };
  }
  const bushAt = (p, x, y, r, n = 44) => { for (let i = 0; i < n; i++) { const a = r() * 3.14, d = r() * 1.35; leaf(p, x + Math.cos(a) * d, y + Math.sin(a) * d * 1.25, 0.4 + r() * 0.3, a + (r() - 0.5), { tone: 0.35 + r() * 0.5 }); } for (let i = 0; i < 9; i++) { const a = 0.3 + r() * 2.5, d = 0.5 + r() * 0.8, u = x + Math.cos(a) * d, v = y + Math.sin(a) * d * 1.25; for (let k = 0; k < 6; k++) p.piece(oval(u + Math.cos(k * 1.05) * 0.13, v + Math.sin(k * 1.05) * 0.13, 0.1), { tone: 1, dir: k * 60, puff: 0.04, edge: 0.03 }); p.piece(oval(u, v, 0.07), { tone: 0.3, edge: 0.03 }); } };
  /* "a solitary willow at the cross-roads ... what clouds, what a wind has risen" (III.11) */
  function crossroads() {
    const f = [skyFlat('storm', { seed: 77 })];
    f.push(put(-11.2, [-20, 5.6, 60, 6.5], p => { for (const o of [0, 20, 40]) { const r = seeded(21); for (let i = 0; i < 7; i++) { const x = -19 + o + i * 2.7, y = 6.4 + r() * 4, w = 1.6 + r() * 1.2; p.piece(blob([[x - w, y], [x - w * 0.5, y + 0.55], [x, y + 0.4], [x + w * 0.45, y + 0.7], [x + w, y + 0.12], [x + w * 0.3, y - 0.22], [x - w * 0.5, y - 0.18]]), { tone: 0.2, dir: 4, puff: 0.4, edge: 0.05 }); } } }, { self: 0.3, drift: { v: -0.9, every: 20 }, ppu: 34, from: 'up' }));
    f.push(put(-10.4, [-15, 0, 30, 7.4], p => { p.piece(blob([[-15, 0, 1], [-15, 1.4, 1], [-6, 1.9], [3, 1.5], [15, 2.1, 1], [15, 0, 1]]), { tone: 0.35, dir: 3, puff: 0.5, edge: 0.05 }); p.piece(rect(5.6, 1.6, 5.4, 1.3), { tone: 0.75, dir: 0, edge: 0.05 }); for (const [x, w, h] of [[8.3, 1.5, 2.0], [6.7, 0.9, 1.2], [9.9, 0.9, 1.2]]) dome(p, x, 2.9, w, h, 0.6); const r = seeded(4); for (let i = 0; i < 7; i++) { const x = -12.5 + i * 1.3, h = 0.8 + r() * 0.8; p.piece(poly([[x - 0.55, 1.7], [x - 0.55, 1.7 + h], [x, 2.1 + h], [x + 0.55, 1.7 + h], [x + 0.55, 1.7]]), { tone: 0.3, dir: 0, edge: 0.05 }); } }, { self: 0.22, from: 'right' }));
    f.push(put(-6.4, [-10.5, 0, 14.5, 11.6], p => {
      const r = seeded(29); branch(p, [[-4.0, 0], [-3.7, 1.8], [-3.0, 3.6], [-2.9, 5.2]], 0.72, 0.42, { tone: 0.55, dir: 84 }); for (let i = 0; i < 9; i++) p.line(open([[-4.3 + i * 0.13, 0.3 + r() * 2], [-3.9 + i * 0.12, 1.6 + r() * 2.2]]), 0.05);
      const limbs = [[[-3.0, 4.6], [-5.2, 7.4], [-7.6, 8.4]], [[-2.9, 5.0], [-3.6, 8.0], [-4.6, 9.8]], [[-2.9, 5.0], [-1.6, 8.0], [-0.4, 9.6]], [[-2.8, 4.6], [-0.4, 7.0], [2.2, 7.9]]]; for (const l of limbs) branch(p, l, 0.34, 0.06, { tone: 0.5, dir: 60 });
      for (const l of limbs) for (let i = 0; i < 17; i++) { const u = 0.3 + i * 0.042, a = l[0], b = l[1], c = l[2], x = (1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], y = (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1], L = 2.4 + r() * 2.7, w = -0.9 - r() * 1.0; const at = v => [x + w * v * v, y + 0.25 * Math.sin(v * 3.1) - L * v * v * 0.95]; p.line(open([at(0), at(0.35), at(0.7), at(1)]), 0.045, 0.8, 90); for (let k = 2; k < 11; k++) { const q = at(k / 10); leaf(p, q[0], q[1], 0.36, -1.5 + (k % 2 ? 0.5 : -0.75) - 0.3, { tone: 0.45 + r() * 0.45 }); } }
    }, { from: 'left', self: 0.1, shift: 3 }));
    f.push(put(-4.9, [4.2, 0, 2.4, 5.4], p => { p.piece(rect(5.1, 0, 0.26, 4.6), { tone: 0.75, dir: 90, puff: 0.1, edge: 0.05 }); for (const [y, m] of [[3.9, 1], [3.2, -1]]) p.piece(poly([[5.2 - m * 0.2, y], [5.2 + m * 0.95, y + 0.05], [5.2 + m * 1.2, y + 0.3], [5.2 + m * 0.95, y + 0.52], [5.2 - m * 0.2, y + 0.5]]), { tone: 0.95, dir: 0, edge: 0.05 }); }, { from: 'right' }));
    f.push(put(-0.9, [-12.6, -0.6, 25, 2.6], p => { const r = seeded(63); for (let i = 0; i < 210; i++) { const x = -12.6 + r() * 25, e = Math.abs(x) / 12; leaf(p, x, -0.55 + r() * 0.3, 0.5 + r() * 0.5 + e * 0.9, 2.1 + (r() - 0.5) * 0.9, { tone: 0.2 + r() * 0.35 }); } }, { from: 'down' }));
    return { flats: f, floor: FL.road(37) };
  }

  /* =====================================================================  Day 2  ===================================================================== */
  function imp(p, x, y, s, m = 1) { // "with a thick long gray tail"; "only his horns poked out" (IV.1)
    const q = (u, v, k) => [x + u * s * m, y + v * s, k], B = a => blob(a.map(z => q(...z)));
    p.line(open([[-0.3, 0.5], [-0.9, 0.3], [-1.3, 0.9], [-1.05, 1.5], [-1.4, 1.9]].map(z => q(...z).slice(0, 2))), 0.13 * s, 0.6, 40); p.piece(B([[-1.4, 1.75], [-1.75, 2.0, 1], [-1.5, 2.25], [-1.2, 2.25, 1], [-1.25, 1.95]]), { tone: 0.6, dir: 40, edge: 0.05 });
    p.piece(B([[-0.35, 0, 1], [-0.42, 0.7], [-0.26, 1.35], [0.2, 1.4], [0.36, 0.75], [0.3, 0, 1], [0.08, 0, 1], [0.02, 0.5], [-0.08, 0, 1]]), { tone: 0.4, dir: 70, puff: 0.2 * s, edge: 0.06 });
    p.piece(B([[0.1, 1.15], [0.6, 1.35], [0.92, 1.72], [1.02, 1.62], [0.72, 1.12], [0.2, 0.9]]), { tone: 0.5, dir: 30, edge: 0.05 });
    p.piece(B([[-0.34, 1.4], [-0.4, 1.95], [-0.5, 2.45, 1], [-0.18, 2.12], [0.1, 2.14], [0.34, 2.5, 1], [0.32, 1.95], [0.62, 1.72, 1], [0.34, 1.56], [0.2, 1.3], [-0.1, 1.24]]), { tone: 0.55, dir: 20, puff: 0.2 * s, edge: 0.06 });
    p.cut(oval(...q(0.12, 1.82).slice(0, 2), 0.13 * s, 0.1 * s), { tone: 1 }); p.cut(oval(...q(0.17, 1.82).slice(0, 2), 0.05 * s), { tone: 0 }); p.line(open([[0.12, 1.5], [0.36, 1.6]].map(z => q(...z).slice(0, 2))), 0.05 * s, 1, 0);
  }
  /* Two holy men, two corners of one monastery: the elder in his chair, and Ferapont on "a low bench. A huge old elm was lightly rustling overhead" (IV.1) */
  function hermits() {
    const f = [skyFlat('dusk', { seed: 83 }), { ...skyFlat('day', { seed: 84 }), z: -11.8, id: 'morning' }];
    f.push(put(-10, [-14, 0, 28, 8.4], p => { p.piece(rect(-14, 0, 28, 3.0), { tone: 0.7, dir: 0, puff: 0.2, edge: 0.05 }); for (const [x, w, h] of [[-1.2, 1.8, 2.4], [-3.0, 1.1, 1.5], [0.6, 1.1, 1.5]]) dome(p, x, 3.0, w, h, 0.8); }, { self: 0.2, from: 'left' }));
    f.push(put(-6.4, [-14.4, 0, 12.6, 9.6], p => { // the elder's cell, cut open
      boards(p, -14, 0, 11.0, 7.4, { n: 12, tone: 0.42, r: seeded(19) });
      p.piece(poly([[-14.4, 7.3], [-2.3, 7.3], [-4.4, 9.3], [-14.4, 9.3]]), { tone: 0.42, dir: 72, puff: 0.2, edge: 0.06 });
      p.piece(rect(-3.3, 0, 0.42, 7.4), { tone: 0.9, dir: 90, puff: 0.12, edge: 0.06 });
      icon(p, -5.9, 4.0, 1.6, 2.2); icon(p, -4.15, 4.6, 0.7, 1.0, { child: false }); icon(p, -6.95, 4.6, 0.7, 1.0, { child: false });
      window_(p, -9.8, 3.0, 1.7, 2.6, { night: false, panes: [2, 3] });
    }, { from: 'left' }));
    f.push(put(-6.2, [-6.2, 3.6, 2.2, 4], p => hangingLamp(p, -5.1, 3.7, 7.1), { from: 'left', self: 0.6, spot: '#ffc766', spotK: 0.8 }));
    f.push(put(-5.6, [-10.4, 0, 4.6, 3.0], p => bed(p, -9.9, 0, 3.9, { tone: 0.8 }), { from: 'left' }));
    f.push(put(-4.35, [-9.6, 0.2, 3.6, 2.2], p => { p.piece(blob([[-8.9, 0.75, 1], [-8.85, 1.35], [-8.2, 1.72], [-7.2, 1.62], [-6.3, 1.44], [-6.05, 1.0], [-6.1, 0.5, 1], [-8.8, 0.5, 1]]), { tone: 0.62, dir: 84, puff: 0.35, edge: 0.06, folds: g => { g.lineWidth = 0.09; g.strokeStyle = '#000'; for (let i = 0; i < 6; i++) g.stroke(open([[-8.5 + i * 0.42, 1.5], [-8.6 + i * 0.44, 0.6]])); } }); }, { from: 'left', id: 'quilt' }));
    f.push(put(-4.9, [-6.2, 0, 3.4, 3.6], p => armchair(p, -4.7, 0, 1.0, 1, 0.55), { from: 'left' }));
    f.push(put(-7.4, [-2.6, 0, 6, 3], p => { for (const x of [-1.6, 0.2, 1.9]) { p.piece(blob([[x - 0.5, 0, 1], [x - 0.55, 1.4], [x - 0.35, 1.9], [x + 0.35, 1.9], [x + 0.55, 1.4], [x + 0.5, 0, 1]]), { tone: 0.6, dir: 90, puff: 0.35, edge: 0.05 }); p.piece(poly([[x - 0.75, 1.85], [x, 2.5], [x + 0.75, 1.85]]), { tone: 0.8, dir: 30, edge: 0.05 }); p.cut(rect(x - 0.14, 0.7, 0.28, 0.1), { tone: 0 }); } }, { from: 'down' })); // the apiary
    f.push(put(-5.4, [4.4, 0, 8, 7.4], p => { const r = seeded(25); logs(p, 5.0, 0, 7, 4.7, { size: 0.55, tone: 0.42, r, ends: 5.0 }); p.piece(poly([[4.4, 4.5], [6.2, 6.8], [12, 6.8], [12, 4.5]]), { tone: 0.32, dir: 70, puff: 0.3, edge: 0.07 }); for (let i = 0; i < 40; i++) leaf(p, 4.8 + r() * 6, 4.6 + r() * 2, 0.5, -1.2 + r() * 0.8, { tone: 0.45 }); p.piece(rect(6.75, 0, 1.9, 3.7), { tone: 0.9, dir: 90, puff: 0.08, edge: 0.06 }); p.piece(rect(6.95, 0, 1.5, 3.5), { tone: 0.03 }); p.line(open([[6.75, 6.8], [6.75, 7.3]]), 0.1, 1, 90); p.line(open([[6.5, 7.1], [7.0, 7.1]]), 0.08, 1, 0); }, { from: 'right' }));
    f.push(put(-5.3, [6.8, 0, 1.8, 3.6], p => { for (let i = 0; i < 4; i++) p.piece(rect(6.95 + i * 0.375, 0.04, 0.36, 3.42), { tone: 0.7 + (i % 2) * 0.14, dir: 90, puff: 0.06, edge: 0.05 }); for (const y of [0.6, 2.6]) p.piece(rect(6.95, y, 1.5, 0.24), { tone: 1, dir: 0, edge: 0.05 }); }, { from: 'right', id: 'door', hinge: 8.45 }));
    f.push(put(-4.7, [-4.6, 0, 13, 12], p => { // the elm: "You see those two branches? In the night it is Christ holding out His arms to me"
      const r = seeded(35); branch(p, [[2.6, 0], [2.5, 2.6], [2.65, 5.0], [2.6, 7.4], [2.5, 9.4]], 0.62, 0.3, { tone: 0.5, dir: 88 }); for (let i = 0; i < 14; i++) p.line(open([[2.1 + r() * 0.95, 0.2 + r() * 5], [2.1 + r() * 0.95, 1.4 + r() * 5]]), 0.045);
      branch(p, [[2.6, 5.4], [0.8, 6.3], [-1.2, 6.5], [-3.0, 7.0]], 0.34, 0.1, { tone: 0.55, dir: 4 }); branch(p, [[2.6, 5.4], [4.4, 6.3], [6.4, 6.5], [8.0, 7.0]], 0.34, 0.1, { tone: 0.55, dir: 176 }); for (const [x, y, m] of [[-3.0, 7.0, -1], [8.0, 7.0, 1]]) for (const a of [-0.5, -0.1, 0.3, 0.7]) branch(p, [[x, y], [x + m * 0.6 * Math.cos(a), y + 0.6 * Math.sin(a)]], 0.06, 0.02, { tone: 0.5 });
      for (let i = 0; i < 190; i++) { const a = r() * 6.28, d = Math.sqrt(r()); leaf(p, 2.5 + Math.cos(a) * d * 4.6, 9.6 + Math.sin(a) * d * 2.0, 0.42 + r() * 0.25, r() * 6.28, { tone: 0.3 + r() * 0.55 }); }
    }, { from: 'up' }));
    f.push(put(-4.0, [3.4, 0, 3.4, 1.4], p => { p.piece(rect(3.7, 0.72, 2.7, 0.24), { tone: 0.8, dir: 0, puff: 0.08, edge: 0.05 }); for (const x of [3.95, 6.0]) p.piece(rect(x, 0, 0.2, 0.75), { tone: 0.6, dir: 90, edge: 0.04 }); }, { from: 'down' }));
    f.push(put(-5.2, [5.4, 0, 4, 3.4], p => imp(p, 7.6, 0, 1.05, -1), { id: 'imp1', self: 0.35, from: 'down' }), put(-4.9, [-0.2, 0, 4, 3.4], p => imp(p, 1.8, 0, 1.0, 1), { id: 'imp2', self: 0.35, from: 'down' }), put(-1.9, [-1.4, -0.6, 3.4, 3.0], p => imp(p, 0.3, -0.5, 0.95, 1), { id: 'imp3', self: 0.35, from: 'down' }));
    return { flats: f, floor: FL.grass(45) };
  }
  /* "Mihailovsky Street, which is divided by a small ditch from the High Street ... a group of schoolboys ... at the bridge" (IV.3) */
  function ditch() {
    const f = [skyFlat('grey', { seed: 91 })];
    f.push(put(-10, [-15, 0, 30, 9], p => { house(p, -13, 5, 3.8, { cols: 3, rows: 1, roof: 1.8, r: seeded(2) }); house(p, -7.2, 4.2, 4.6, { cols: 2, rows: 2, stone: true, roof: 1.3, r: seeded(3) }); house(p, -2.4, 4.6, 3.4, { cols: 3, rows: 1, roof: 1.9, r: seeded(5) }); house(p, 9.0, 5, 3.6, { cols: 3, rows: 1, roof: 1.8, r: seeded(8) }); const r = seeded(6); tree(p, 4.4, 7.6, { lean: 0.4, leaves: 1, r }); tree(p, 7.2, 6.8, { lean: -0.3, leaves: 1, r }); }, { self: 0.16, from: 'left' }));
    f.push(put(-6.2, [1.6, 0, 12, 6.4], p => { p.g.save(); p.g.transform(1, 0.13, 0, 1, 0, -0.32); fence(p, 2.6, 13, 3.9, { tone: 0.95, r: seeded(11), w: 0.62 }); p.g.restore(); }, { from: 'right' }));
    f.push(put(-5.2, [3.0, 0, 9.4, 2.2], p => { p.piece(blob([[3.2, 0, 1], [5.2, 0.32], [7.4, 0.72], [9.8, 1.2], [12.2, 1.6, 1], [12.2, 0, 1]]), { tone: 0.5, dir: 6, puff: 0.3, edge: 0.05 }); const r = seeded(14); for (let i = 0; i < 22; i++) { const x = 4.2 + r() * 7.6, y = (x - 3.2) * 0.17 * (0.3 + r() * 0.6); p.line(open([[x, y], [x + 0.3 + r() * 0.4, y + 0.04]]), 0.045); } }, { from: 'right' })); // the street goes uphill
    f.push({ p: (() => { const p = new Plate(-2.2, 0, 5.4, 9.6, 70), r = seeded(3); p.piece(blob([[-1.2, 0, 1], [-0.9, 3], [-1.1, 6], [-0.7, 9.6, 1], [1.3, 9.6, 1], [1.2, 6], [1.7, 3], [1.5, 0, 1]]), { tone: 0.42, dir: 60, puff: 0.3, edge: 0.07 }); p.piece(blob([[-0.8, 0, 1], [-0.5, 3], [-0.7, 6], [-0.4, 9.6, 1], [1.0, 9.6, 1], [0.85, 6], [1.3, 3], [1.1, 0, 1]]), { tone: 0.12, dir: 0, edge: 0.08 }); for (let i = 0; i < 40; i++) { const y = r() * 9.4, x = -0.3 + r() * 1.0; p.cut(blob([[x - 0.45, y], [x, y + 0.06], [x + 0.45, y], [x, y - 0.04]]), { tone: 0.85, dir: 0 }); } return p; })(), z: -9.6, floor: 0.03, self: 0.25, from: 'down' });
    // the bridge: a rail behind, the planks, and the beam in front
    f.push(put(-4.7, [-2.8, 0, 6, 2.4], p => { for (const x of [-2.1, -0.6, 0.9, 2.3]) p.piece(rect(x, 0.1, 0.17, 1.6), { tone: 0.75, dir: 90, edge: 0.04 }); p.piece(rect(-2.4, 1.6, 5.2, 0.2), { tone: 0.95, dir: 0, edge: 0.05 }); p.piece(rect(-2.2, 0.85, 4.8, 0.12), { tone: 0.8, dir: 0, edge: 0.04 }); }, { from: 'down' }));
    f.push({ p: (() => { const p = new Plate(-2.5, 0, 5.4, 2.2, 90); for (let i = 0; i < 13; i++) p.piece(rect(-2.4 + i * 0.4, 0.04, 0.38, 2.1), { tone: 0.72 + (i % 3) * 0.12, dir: 90, puff: 0.05, edge: 0.045 }); return p; })(), z: -4.7, floor: 0.24, from: 'down' });
    f.push(put(-2.48, [-2.6, 0, 5.8, 0.6], p => { p.piece(poly([[-2.4, 0.03], [2.8, 0.03], [2.8, 0.26], [-2.4, 0.26]]), { tone: 0.85, dir: 0, edge: 0.05 }); }, { from: 'down' }));
    for (let i = 1; i < 8; i++) f.push(put(-3.0 + i * 0.01, [-0.4, -0.4, 0.8, 0.8], p => p.piece(blob([[-0.2, -0.1], [-0.1, 0.16], [0.14, 0.2], [0.24, -0.06], [0.04, -0.2]]), { tone: 1, dir: 30, puff: 0.12, edge: 0.05 }), { id: 's' + i, self: 0.4, from: 'down' }));
    f.push(put(-1.0, [-12, -0.4, 24, 1.4], p => { const r = seeded(6); for (let i = 0; i < 34; i++) { const x = -12 + r() * 24; if (x > -2.4 && x < 2.6) continue; for (let k = 0; k < 7; k++) { const h = 0.3 + r() * 0.36, b = (r() - 0.5) * 0.5; p.line(open([[x + k * 0.05, -0.12], [x + k * 0.05 + b * 0.3, -0.12 + h * 0.6], [x + k * 0.05 + b, -0.12 + h]]), 0.045, 0.5 + r() * 0.4, 90); } } }, { from: 'down' }));
    return { flats: f, floor: FL.road(27) };
  }
  function kite(p, x, y, s, a, t) { const c = Math.cos(a), n = Math.sin(a), q = (u, v, k) => [x + (u * c - v * n) * s, y + (u * n + v * c) * s, k]; p.piece(blob([q(0, 1, 1), q(0.62, 0.2, 1), q(0, -1, 1), q(-0.62, 0.2, 1)]), { tone: t, dir: a * 57 + 40, edge: 0.05 }); p.line(open([q(0, 1), q(0, -1)].map(z => z.slice(0, 2))), 0.04); p.line(open([q(-0.62, 0.2), q(0.62, 0.2)].map(z => z.slice(0, 2))), 0.04); const T = [0, 1, 2, 3, 4, 5].map(i => q(Math.sin(i * 1.7) * 0.24, -1 - i * 0.5).slice(0, 2)); p.line(open(T), 0.045, 1, 90); for (const z of T.slice(1)) p.piece(poly([[z[0] - 0.13 * s, z[1] - 0.07 * s], [z[0] + 0.13 * s, z[1] + 0.07 * s], [z[0] + 0.13 * s, z[1] - 0.07 * s], [z[0] - 0.13 * s, z[1] + 0.07 * s]]), { tone: 1, dir: 0 }); }
  /* "that great stone which lies alone in the road under the hurdle, which marks the beginning of the town pasture"; "in the air there were lots of kites" (IV.7) */
  function stone({ kites = true, snow = false, time = 'day' } = {}) {
    const f = [skyFlat(time, { seed: 95 })];
    if (kites) for (const [k, z, sd] of [[0, -11.2, 5], [1, -10.4, 9], [2, -9.6, 14]]) f.push(put(z, [-13, 3.6, 26, 9], p => { const r = seeded(sd); for (let i = 0; i < 5; i++) kite(p, -9.4 + i * 4.4 + (r() - 0.5) * 2.0 + k * 0.9, 6.1 + r() * 3.6, 0.55 + k * 0.16 + r() * 0.2, (r() - 0.5) * 0.9 + 0.3, 0.55 + r() * 0.45); }, { id: 'kite' + k, self: 0.5, jog: { rate: 0.9 + k * 0.35, up: 0.4, phase: k * 1.3, tip: 0.012 }, from: 'up' }));
    f.push(put(-9.2, [-15, 0, 30, 6], p => { p.piece(blob([[-15, 0, 1], [-15, 1.8, 1], [-8, 2.4], [0, 1.9], [8, 2.3], [15, 1.9, 1], [15, 0, 1]]), { tone: snow ? 1 : 0.62, dir: 4, puff: 0.6, edge: 0.05 }); const r = seeded(5); for (let i = 0; i < 9; i++) { const x = -13.6 + i * 1.2, h = 0.7 + r() * 0.7; p.piece(poly([[x - 0.5, 2.1], [x - 0.5, 2.1 + h], [x, 2.6 + h], [x + 0.5, 2.1 + h], [x + 0.5, 2.1]]), { tone: 0.4, dir: 0, edge: 0.05 }); } dome(p, -8.0, 3.0, 0.9, 1.3, 0.8); for (const x of [6, 7.4, 9.4]) { p.piece(blob([[x - 0.6, 2.0], [x - 0.5, 2.5], [x + 0.3, 2.6], [x + 0.62, 2.9], [x + 0.8, 2.6], [x + 0.5, 2.0]]), { tone: 0.8, dir: 0, puff: 0.2, edge: 0.05 }); } }, { self: 0.15, from: 'left' }));
    f.push(put(-6.0, [-13, 0, 26, 3.8], p => { // the hurdle
      const r = seeded(16); for (let x = -13; x < 13; x += 1.05) p.piece(rect(x, 0, 0.17, 2.5 + r() * 0.6), { tone: 0.7, dir: 90, puff: 0.05, edge: 0.04 }); for (let y = 0.25; y < 2.4; y += 0.24) p.line(open(Array.from({ length: 27 }, (_, i) => [-13 + i, y + Math.sin(i * 3.14 + (y * 13 % 2 > 1 ? 1.57 : 0)) * 0.07 + (r() - 0.5) * 0.08])), 0.13, 0.55 + r() * 0.3, 0);
    }, { from: 'right' }));
    f.push(put(-4.4, [0.6, 0, 7.4, 3.2], p => { p.piece(blob([[1.1, 0, 1], [0.95, 0.8, 1], [1.5, 1.75, 1], [2.3, 2.5, 1], [3.9, 2.95, 1], [5.3, 2.5, 1], [6.3, 1.5, 1], [6.95, 0.9, 1], [6.9, 0, 1]]), { tone: snow ? 0.95 : 0.5, dir: 24, puff: 0.4, edge: 0.09 }); p.piece(poly([[1.55, 1.75], [2.35, 2.5], [3.9, 2.93], [4.6, 2.0], [2.9, 1.5]]), { tone: snow ? 1 : 0.85, dir: 8, puff: 0.2, edge: 0.05 }); p.piece(poly([[4.6, 2.0], [3.9, 2.93], [5.3, 2.48], [6.25, 1.5], [5.7, 1.1]]), { tone: snow ? 0.95 : 0.62, dir: 60, puff: 0.2, edge: 0.05 }); p.piece(poly([[1.0, 0.8], [1.5, 1.72], [2.9, 1.5], [2.6, 0.05], [1.15, 0.02]]), { tone: 0.38, dir: 100, puff: 0.15, edge: 0.05 }); for (const l of [[[3.4, 1.5], [3.7, 0.9], [3.5, 0.3]], [[5.0, 1.7], [4.9, 1.0], [5.3, 0.5]]]) p.line(open(l), 0.06); if (snow) p.piece(blob([[1.6, 1.8], [3.1, 2.7], [4.9, 2.6], [6.3, 1.7], [5.2, 2.0], [3.6, 2.1]]), { tone: 1, dir: 0, puff: 0.2, edge: 0.05 }); }, { from: 'down' }));
    const note = (id, x) => put(-1.9, [x - 0.8, 0, 1.6, 1.0], p => { p.piece(blob([[x - 0.6, 0.06, 1], [x - 0.5, 0.42, 1], [x - 0.12, 0.3, 1], [x + 0.16, 0.6, 1], [x + 0.62, 0.34, 1], [x + 0.52, 0.05, 1], [x, 0.12, 1]]), { tone: 1, dir: 30, puff: 0.1, edge: 0.05 }); p.line(oval(x + 0.05, 0.27, 0.12, 0.08), 0.04); p.line(open([[x - 0.4, 0.2], [x - 0.18, 0.18]]), 0.04); }, { id, self: 0.55, spot: '#f2a8bd', spotK: 0.7, from: 'down' });
    if (kites) f.push(note('n1', -0.9), note('n2', 0.35));
    return { flats: f, floor: snow ? FL.snow(8) : FL.road(48) };
  }
  /* The forester's hut: samovar gone out, "an empty rum bottle", a candle, and "the room was full of charcoal fumes from the stove" (VIII.2) */
  function forester() {
    const f = [];
    f.push(put(-6.4, FULL, p => { logs(p, -13, 0, 26, 12.4, { size: 0.66, tone: 0.36, r: seeded(52) }); window_(p, -2.1, 4.3, 1.6, 1.7, { panes: [2, 2] }); icon(p, 5.9, 6.0, 1.2, 1.6); p.piece(rect(2.0, 3.9, 4, 0.2), { tone: 0.8, dir: 0, edge: 0.05 }); for (const x of [2.5, 3.2, 4.1]) p.piece(blob([[x - 0.25, 4.1, 1], [x - 0.3, 4.6], [x + 0.3, 4.6], [x + 0.25, 4.1, 1]]), { tone: 0.6, dir: 0, puff: 0.15, edge: 0.05 }); p.line(open([[-0.2, 7.5], [-0.2, 5.4]]), 0.08, 0.9, 90); p.piece(blob([[-0.6, 5.5], [-0.5, 4.4, 1], [0.1, 4.4, 1], [0.2, 5.5]]), { tone: 0.4, dir: 90, edge: 0.05 }); }));
    f.push(put(-5.6, [-8.4, 0, 4.6, 9.4], p => { stove(p, -7.8, 0, 3.4, 5.4); p.piece(rect(-6.8, 5.6, 1.2, 3.8), { tone: 0.8, dir: 0, puff: 0.2, edge: 0.05 }); }, { from: 'left' }));
    f.push(put(-5.5, [-7.6, 0.2, 3, 1.6], p => { p.piece(blob([[-6.9, 0.4, 1], [-6.9, 0.95], [-6.1, 1.2], [-5.3, 0.95], [-5.3, 0.4, 1]]), { tone: 1, dir: 20 }); for (let i = 0; i < 9; i++) p.cut(oval(-6.7 + i * 0.16, 0.55 + (i % 3) * 0.13, 0.07), { tone: 0.1 }); }, { self: 0.8, spot: '#ff7a38', spotK: 1, from: 'left' }));
    f.push(put(-4.9, [1.0, 0, 8, 2.2], p => { p.piece(rect(1.4, 1.05, 7.2, 0.3), { tone: 0.75, dir: 0, puff: 0.1, edge: 0.05 }); for (const x of [1.8, 5.0, 7.9]) p.piece(rect(x, 0, 0.26, 1.1), { tone: 0.6, dir: 90, edge: 0.05 }); p.piece(blob([[1.5, 1.35], [1.45, 1.8], [2.2, 2.1], [3.1, 1.95], [3.4, 1.35]]), { tone: 0.3, dir: 40, puff: 0.3, edge: 0.06 }); }, { from: 'right' }));
    f.push(put(-3.0, [-2.9, 0, 4.8, 4.6], p => { table(p, -0.5, 0, 3.8, 1.9, { cloth: false, tone: 0.7 }); p.piece(rect(-2.4, 1.82, 3.8, 0.2), { tone: 0.8, dir: 0, edge: 0.05 }); samovar(p, -1.6, 2.02, 1.05); bottle(p, -0.55, 2.02, 1.25, 0.7); p.g.save(); p.g.translate(0.05, 2.2); p.g.rotate(-1.5); bottle(p, 0, 0, 1.1, 0.5); p.g.restore(); candlestick(p, 0.95, 2.02, 0.55); }, { from: 'down' }), flames([[0.95, 2.58, 0.9]], -2.95));
    const smoke = (z, y, sd, v) => put(z, [-16, y, 44, 4.4], p => { for (const o of [0, 14, 28]) { const r = seeded(sd); for (let i = 0; i < 9; i++) { const x = -16 + o + r() * 12, h = y + 0.4 + r() * 3.4, w = 2 + r() * 2.6; p.line(open([[x - w * 0.5, h], [x - w * 0.2, h + 0.28], [x + w * 0.15, h - 0.14], [x + w * 0.42, h + 0.22], [x + w * 0.62, h + 0.08], [x + w * 0.56, h - 0.14], [x + w * 0.46, h - 0.02]]), 0.07 + r() * 0.05, 0.95, 0); } } }, { self: 0.35, drift: { v, every: 14 }, ppu: 44, from: 'left' });
    f.push(smoke(-4.5, 3.3, 8, 0.55), smoke(-3.6, 4.9, 17, 0.8), smoke(-1.7, 6.0, 26, 1.1));
    f.push(beamTop(8.4, 0.4));
    return { flats: f, floor: FL.wood(55, 0.4) };
  }
  /* Lise's room, cut away so you can see who is behind the door */
  function liseroom({ night = false } = {}) {
    const f = [];
    f.push(put(-6.4, [-13, 0, 15.6, 12.4], p => { paper(p, -13, 0, 15.6, 12.4, { tone: 0.8, motif: 'flower', step: 0.95, dado: 1.2 }); window_(p, -5.3, 3.0, 3.2, 4.6, { night, panes: [3, 3], drapes: 0.95 }); picture(p, -0.7, 5.4, 1.5, 1.2, 0); icon(p, -7.8, 6.0, 1.1, 1.5); }, { from: 'left' }));
    f.push(put(-6.4, [2.6, 0, 10.4, 12.4], p => { boards(p, 2.6, 0, 10.4, 12.4, { n: 12, vertical: true, dir: 90, tone: 0.24, r: seeded(5) }); for (let i = 0; i < 8; i++) { p.piece(rect(5.4 + i * 0.75, 0, 0.8, 0.6 + i * 0.62), { tone: 0.42, dir: 90, edge: 0.05 }); p.piece(rect(5.3 + i * 0.75, 0.55 + i * 0.62, 0.95, 0.16), { tone: 0.85, dir: 0, edge: 0.04 }); } }, { from: 'right' }));
    f.push(put(-4.35, [-5.4, 0, 4.6, 3.8], p => invalid(p, -3.0, 0, 'back'), { from: 'left' }), put(-3.65, [-5.2, 0, 6, 2.2], p => invalid(p, -3.0, 0, 'front'), { from: 'left' }));
    f.push(put(-4.7, [-8.6, 0, 3, 5.2], p => { table(p, -7.1, 0, 1.6, 2.1, { tone: 1 }); bushAt(p, -7.1, 2.9, seeded(8), 26); p.piece(blob([[-7.4, 2.16, 1], [-7.5, 2.7], [-7.3, 3.0], [-6.9, 3.0], [-6.7, 2.7], [-6.8, 2.16, 1]]), { tone: 0.9, dir: 0, puff: 0.15, edge: 0.05 }); }, { from: 'left' }));
    if (!night) f.push(put(-5.0, [-1.0, 0, 3.2, 3.4], p => { table(p, -0.1, 0, 1.3, 2.0, { tone: 1 }); p.piece(rect(-0.5, 2.07, 0.7, 0.14), { tone: 0.5, dir: 0, edge: 0.04 }); p.piece(rect(-0.42, 2.2, 0.6, 0.12), { tone: 0.95, dir: 0, edge: 0.04 }); chair(p, 1.25, 0, 1.06); }, { from: 'down' })); // "Alyosha sat down to the table and began to tell his story" (V.1)
    f.push(put(-3.95, [0.9, 0, 2.0, 5.8], p => { p.piece(rect(1.06, 0.05, 1.58, 5.5), { tone: 0.95, dir: 90, puff: 0.08, edge: 0.06 }); for (const [y, h] of [[0.4, 1.9], [2.7, 2.4]]) for (const x of [1.24, 1.92]) { p.piece(rect(x, y, 0.54, h), { tone: 0.75, dir: 90, puff: 0.1, edge: 0.05 }); } p.piece(oval(1.2, 2.5, 0.11), { tone: 0.3, puff: 0.08, edge: 0.05 }); }, { id: 'door', hinge: 2.66, from: 'up' }));
    f.push(put(-3.2, [1.9, 0, 1.8, 9.6], p => { p.piece(rect(2.35, 5.6, 0.7, 4), { tone: 0.7, dir: 90, puff: 0.2, edge: 0.06 }); p.piece(rect(2.5, 0, 0.32, 5.6), { tone: 0.95, dir: 90, puff: 0.1, edge: 0.06 }); }, { from: 'up' }));
    f.push(put(-3.15, [5.2, 0, 4.4, 3.2], p => { for (let i = 0; i < 6; i++) { const x = 6.1 + i * 0.5, y = 2.3 - i * 0.42; if (y > 0.1) p.piece(rect(x - 0.05, 0, 0.1, y), { tone: 0.8, dir: 90, edge: 0.03 }); } p.piece(poly([[5.6, 2.62], [5.6, 2.4], [8.6, -0.1], [8.9, -0.1]]), { tone: 0.95, dir: 40, puff: 0.06, edge: 0.05 }); p.piece(rect(5.42, 0, 0.3, 2.85), { tone: 0.9, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(oval(5.57, 2.98, 0.22), { tone: 1, puff: 0.12, edge: 0.05 }); }, { from: 'right' })); // the banister of the stairs down to the street
    f.push(beamTop(9.1, 0.6));
    return { flats: f, floor: FL.wood(57, 0.65) };
  }
  /* "an old green low garden-seat among the bushes on the left, by the fence" (V.2) */
  function gardenseat() {
    const f = [skyFlat('day', { seed: 99 })];
    f.push(put(-9, [-14, 0, 28, 10], p => { const r = seeded(3); fence(p, -14, 14, 3.6, { tone: 0.45, r: seeded(4) }); tree(p, -0.4, 8.8, { lean: 0.4, leaves: 4, r }); tree(p, 9.6, 8.2, { lean: -0.4, leaves: 4, r }); }, { self: 0.14, from: 'left' }));
    f.push(put(-7.5, [-10, 0, 7.6, 3], p => { p.piece(rect(-7.2, 1.0, 3.4, 0.22), { tone: 0.8, dir: 0, edge: 0.05 }); p.piece(rect(-5.3, 0, 0.3, 2.0), { tone: 0.5, dir: 90, edge: 0.05 }); p.piece(rect(-6.1, 2.0, 1.9, 0.2), { tone: 0.95, dir: 0, edge: 0.05 }); }, { from: 'left', shift: 1.6 }));
    f.push(put(-6.6, [-10, 0, 7.6, 8], p => { lattice(p, -8.6, 0.4, 2.2, 4.0, 0.42); for (const x of [-8.75, -6.45, -4.1]) p.piece(rect(x, 0, 0.3, 4.9), { tone: 0.65, dir: 90, puff: 0.1, edge: 0.05 }); lattice(p, -6.2, 0.4, 2.1, 1.3, 0.42); p.piece(poly([[-9.4, 4.7], [-7.4, 6.7], [-5.3, 6.9], [-3.2, 4.7], [-3.2, 4.4], [-9.4, 4.4]]), { tone: 0.45, dir: 76, puff: 0.3, edge: 0.06 }); }, { from: 'left', shift: 1.6 }));
    f.push(put(-5.6, [-7.6, 0, 3.4, 4], p => { // the hurdle he climbed the day before, seen along its length
      const q = [[-7.1, 0], [-7.0, 3.3], [-6.0, 2.75], [-6.05, 0]]; p.piece(poly(q), { tone: 0.3, dir: 0, edge: 0.05 }); for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) { const u = i / 3, v = (j + 0.2) / 9, w = 1 / 3, h0 = 3.3 - 0.55 * u, h1 = 3.3 - 0.55 * (u + w); p.piece(blob([[-7.1 + u, v * h0], [-7.1 + u + w / 2, v * h0 + ((i + j) % 2 ? 0.16 : -0.02)], [-7.1 + u + w, v * h1], [-7.1 + u + w, v * h1 + 0.24], [-7.1 + u + w / 2, v * h0 + 0.24 + ((i + j) % 2 ? 0.16 : -0.02)], [-7.1 + u, v * h0 + 0.26]]), { tone: 0.75, dir: 0, puff: 0.06, edge: 0.04 }); }
      for (const [x, h] of [[-7.15, 3.7], [-6.05, 3.05]]) p.piece(poly([[x - 0.09, 0], [x + 0.09, 0], [x + 0.07, h], [x, h + 0.16], [x - 0.07, h]]), { tone: 0.95, dir: 90, puff: 0.06, edge: 0.05 });
    }, { from: 'left', shift: -2.2 }));
    f.push(put(-5.4, [-4.4, 0, 14, 5.6], p => { const r = seeded(11); for (const [x, w, h] of [[-2.7, 2.6, 2.6], [1.0, 3.6, 4.0], [4.4, 4, 4.4], [7.4, 3.6, 3.8]]) bush(p, x, w, h, r, { tone: 0.55, n: 110, berries: 22 }); }, { from: 'down', shift: 2.0 }));
    f.push(put(-3.9, [-0.4, 0, 6.2, 2.8], p => { for (let i = 0; i < 3; i++) p.piece(rect(0, 1.4 + i * 0.36, 5.4, 0.26), { tone: 0.85, dir: 0, puff: 0.07, edge: 0.05 }); p.piece(rect(-0.15, 0.95, 5.7, 0.25), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.05 }); for (const x of [0.2, 5.0]) p.piece(rect(x, 0, 0.22, 2.5), { tone: 0.7, dir: 90, edge: 0.05 }); }, { from: 'right', shift: 1.6 }));
    f.push(put(-3.72, [1.9, 0.9, 3.4, 1.7], p => { p.g.save(); p.g.translate(3.5, 1.58); p.g.rotate(-0.12); p.g.scale(0.0125, 0.0125); KT.CAST.smerdyakovGuitar().parts.guitar.draw(p); p.g.restore(); }, { id: 'guitar', from: 'down' })); // "The guitar lay on the garden-seat."
    f.push(put(-1.1, [-12, -0.5, 24, 3.6], p => { const r = seeded(33); for (const [x, w, h] of [[-10.2, 4, 2.0], [10.0, 4.2, 2.2], [-3.4, 2.2, 0.8]]) bush(p, x, w, h, r, { tone: 0.36, n: 80, berries: 8 }); }, { from: 'down' }));
    return { flats: f, floor: FL.grass(61) };
  }
  /* what somebody tells: a small picture on two strings, let down over the talk and drawn up again */
  const card = (x, y, w, h, id, draw, z = -5.0) => put(z, [x - 0.2, y - 0.2, w + 0.4, 7], p => { for (const u of [0.25, 0.75]) p.line(open([[x + w * u, y + h], [x + w * u, y + 6.6]]), 0.035, 0.9, 90); p.piece(rect(x - 0.06, y - 0.06, w + 0.12, h + 0.12), { tone: 1, dir: 0, puff: 0.03, edge: 0.06 }); draw(p, x, y, w, h); }, { id, from: 'up', self: 0.3 });
  /* The Metropolis: "a place shut off by a screen", "a buffet along the wall", "an old retired military man drinking tea in a corner" (V.3) */
  function tavern() {
    const f = [];
    f.push(put(-7.4, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.5, motif: 'diamond', dado: 1.8, step: 1.1 }); window_(p, 2.2, 2.9, 3.8, 5.0, { night: false, panes: [3, 3], drapes: 0.75 }); picture(p, 7.2, 4.8, 1.9, 1.5, 0); }));
    f.push(put(-7.0, [-9.6, 0, 7.4, 8.4], p => { p.piece(rect(-9.2, 0, 6.4, 3.0), { tone: 0.5, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(-9.4, 2.95, 6.8, 0.26), { tone: 1, dir: 0, edge: 0.05 }); for (const y of [4.6, 6.2]) p.piece(rect(-9.2, y, 6.4, 0.18), { tone: 0.9, dir: 0, edge: 0.05 }); p.piece(rect(-9.3, 3.2, 0.2, 4.8), { tone: 0.8, dir: 90, edge: 0.05 }); p.piece(rect(-2.95, 3.2, 0.2, 4.8), { tone: 0.8, dir: 90, edge: 0.05 }); const r = seeded(3); for (const y of [4.78, 6.38]) for (let i = 0; i < 11; i++) bottle(p, -8.8 + i * 0.56, y, 1.0 + r() * 0.3, 0.35 + r() * 0.55); samovar(p, -7.6, 3.2, 0.9); for (let i = 0; i < 5; i++) cup(p, -6.4 + i * 0.6, 3.22); }, { from: 'left' }));
    f.push(put(-6.0, [-9, 0, 4.4, 4.8], p => { // the old soldier at his tea
      table(p, -5.7, 0, 1.5, 1.8, { tone: 0.8 }); cup(p, -5.8, 1.88, 1.1); p.piece(blob([[-8.2, 0, 1], [-8.3, 1.8], [-8.0, 2.9], [-7.4, 3.25], [-6.9, 2.8], [-6.75, 1.5], [-6.3, 1.3], [-6.3, 0, 1]]), { tone: 0.5, dir: 80, puff: 0.35, edge: 0.06 }); p.piece(blob([[-7.0, 2.6], [-6.3, 2.3], [-6.0, 2.5], [-6.1, 2.1], [-6.9, 2.0]]), { tone: 0.6, dir: 10, puff: 0.1, edge: 0.05 }); p.piece(blob([[-7.9, 3.2], [-8.0, 3.9], [-7.5, 4.3], [-7.0, 4.0], [-6.9, 3.6], [-7.2, 3.1]]), { tone: 1, dir: 20, puff: 0.2, edge: 0.06 }); p.piece(blob([[-7.2, 3.55], [-6.8, 3.5], [-6.7, 3.2, 1], [-7.2, 3.3]]), { tone: 0.8, dir: 150, edge: 0.05 }); p.cut(oval(-7.15, 3.8, 0.05), { tone: 0 }); for (const y of [2.4, 2.0]) p.piece(oval(-7.2, y, 0.1), { tone: 1, puff: 0.05, edge: 0.04 });
    }, { from: 'left' }));
    f.push(put(-5.2, [-4.6, 0, 3.4, 6.4], p => { for (let i = 0; i < 3; i++) { const x = -4.2 + i * 0.95, o = i % 2 ? 0.18 : 0; p.piece(poly([[x, 0], [x + 0.93, 0], [x + 0.93, 5.6 + 0.18 - o], [x, 5.6 + o]]), { tone: i % 2 ? 0.6 : 0.92, dir: i % 2 ? 74 : 100, puff: 0.1, edge: 0.06 }); p.line(rect(x + 0.14, 0.5, 0.64, 4.6), 0.05); } }, { from: 'up' }));
    f.push(put(-4.3, [-1.6, 0, 7, 3], p => { chair(p, -0.6, 0, 1.12); chair(p, 4.4, 0, 1.12); }, { from: 'down' }));
    f.push(put(-2.9, [-0.2, 0, 4.4, 4], p => { table(p, 1.9, 0, 3.0, 2.0, { tone: 1 }); p.piece(blob([[1.35, 2.07, 1], [1.2, 2.45], [1.45, 2.8], [2.0, 2.8], [2.25, 2.45], [2.1, 2.07, 1]]), { tone: 0.95, dir: 0, puff: 0.2, edge: 0.05 }); p.piece(oval(1.72, 2.86, 0.14, 0.08), { tone: 1, edge: 0.04 }); p.line(open([[2.2, 2.4], [2.5, 2.55], [2.58, 2.76]]), 0.09, 1, 0); cup(p, 0.8, 2.07); }, { from: 'down' }));
    f.push(put(-2.86, [2.6, 1.9, 1.2, 1.4], p => { p.piece(blob([[2.72, 2.36, 1], [3.42, 2.36, 1], [3.28, 2.1], [2.86, 2.1]]), { tone: 1, dir: 0, puff: 0.12, edge: 0.05 }); p.piece(oval(3.07, 2.36, 0.35, 0.07), { tone: 0.6, dir: 0, edge: 0.04 }); for (const x of [2.95, 3.15]) p.line(open([[x, 2.5], [x + 0.06, 2.7], [x - 0.04, 2.9], [x + 0.05, 3.1]]), 0.035, 0.9, 90); }, { id: 'soup', from: 'down' }));
    f.push(put(-2.85, [2.0, 1.9, 1.2, 0.8], p => { p.piece(blob([[2.32, 2.07, 1], [2.3, 2.36], [2.5, 2.46], [2.7, 2.36], [2.68, 2.07, 1]]), { tone: 1, dir: 0, puff: 0.1, edge: 0.04 }); }, { id: 'jam', self: 0.4, spot: '#c2263a', spotK: 0.95, from: 'down' })); // "And cherry jam? They have it here."
    /* what he tells: small pictures on strings, each let down over the table and drawn up again */
    f.push(card(-1.2, 5.6, 2.7, 2.7, 'child', (p, x, y, w, h) => { // "shut her up all night in the cold and frost in a privy"
      p.piece(rect(x, y, w, h), { tone: 0.12, dir: 0, edge: 0.04 }); p.piece(oval(x + 2.2, y + 2.25, 0.2), { tone: 1, edge: 0.04 }); for (const [a, b] of [[0.3, 2.4], [0.7, 2.0], [1.7, 2.5], [2.45, 1.6]]) p.piece(oval(x + a, y + b, 0.035), { tone: 1 });
      p.piece(poly([[x, y], [x + w, y], [x + w, y + 0.5], [x + 1.6, y + 0.36], [x, y + 0.55]]), { tone: 1, dir: 2, edge: 0.04 });
      p.piece(poly([[x + 0.75, y + 0.35], [x + 1.95, y + 0.35], [x + 1.95, y + 1.95], [x + 0.75, y + 2.2]]), { tone: 0.6, dir: 90, puff: 0.06, edge: 0.05 }); p.piece(poly([[x + 0.6, y + 2.15], [x + 2.1, y + 1.85], [x + 2.1, y + 2.02], [x + 0.6, y + 2.34]]), { tone: 1, dir: 0, edge: 0.04 });
      p.piece(rect(x + 0.98, y + 0.4, 0.74, 1.42), { tone: 0.75, dir: 90, edge: 0.05 }); p.piece(rect(x + 1.12, y + 1.08, 0.46, 0.5), { tone: 0.02, edge: 0.05 }); p.piece(oval(x + 1.35, y + 1.28, 0.15, 0.17), { tone: 1, puff: 0.05, edge: 0.03 }); for (const u of [-0.05, 0.06]) p.cut(oval(x + 1.35 + u, y + 1.3, 0.022), { tone: 0 }); for (const u of [-0.17, 0.17]) p.piece(oval(x + 1.35 + u, y + 1.12, 0.05), { tone: 1, edge: 0.025 }); p.piece(rect(x + 0.94, y + 0.86, 0.82, 0.1), { tone: 1, dir: 0, edge: 0.03 });
    }));
    f.push(card(2.6, 5.6, 3.4, 2.7, 'hounds', (p, x, y, w, h) => { // "the hounds overtook him" on the general's hunt
      p.piece(rect(x, y, w, h), { tone: 0.85, dir: 2, edge: 0.04 }); p.piece(poly([[x, y], [x + w, y], [x + w, y + 0.55], [x + 1.8, y + 0.7], [x, y + 0.5]]), { tone: 0.35, dir: 3, edge: 0.04 });
      const T = { tone: 0.05, edge: 0.02 }, dog = (a, b, s) => { p.piece(blob([[a - 0.3 * s, b], [a - 0.26 * s, b + 0.18 * s], [a + 0.2 * s, b + 0.2 * s], [a + 0.42 * s, b + 0.34 * s], [a + 0.56 * s, b + 0.22 * s], [a + 0.34 * s, b + 0.12 * s], [a + 0.24 * s, b]]), T); for (const [u, v] of [[-0.24, -0.4], [-0.14, -0.26], [0.18, 0.34], [0.24, 0.46]]) p.line(open([[a + u * s, b + 0.06 * s], [a + v * s, b - 0.2 * s]]), 0.06 * s, 0.05, 0); p.line(open([[a - 0.28 * s, b + 0.14 * s], [a - 0.5 * s, b + 0.32 * s]]), 0.05 * s, 0.05, 0); };
      dog(x + 1.5, y + 0.95, 0.8); dog(x + 1.95, y + 0.8, 0.8); dog(x + 1.0, y + 0.8, 0.75);
      const a = x + 2.85, b = y + 0.75; p.piece(oval(a + 0.06, b + 0.78, 0.11, 0.12), T); p.piece(blob([[a - 0.1, b + 0.2], [a - 0.06, b + 0.62], [a + 0.12, b + 0.64], [a + 0.1, b + 0.2]]), { tone: 1, dir: 90, edge: 0.04 }); p.line(open([[a + 0.08, b + 0.56], [a + 0.34, b + 0.6]]), 0.06, 0.05, 0); p.line(open([[a, b + 0.22], [a + 0.2, b + 0.02], [a + 0.1, b - 0.16]]), 0.07, 0.05, 0); p.line(open([[a - 0.02, b + 0.22], [a - 0.2, b + 0.02], [a - 0.38, b + 0.04]]), 0.07, 0.05, 0); // the boy
      const c = x + 0.55, d = y + 0.85; p.piece(blob([[c - 0.35, d + 0.3], [c - 0.3, d + 0.62], [c + 0.2, d + 0.6], [c + 0.42, d + 0.95], [c + 0.62, d + 0.82], [c + 0.4, d + 0.5], [c + 0.3, d + 0.28]]), T); for (const u of [-0.28, -0.16, 0.18, 0.28]) p.line(open([[c + u, d + 0.36], [c + u + 0.03, d - 0.16]]), 0.07, 0.05, 90); p.piece(blob([[c - 0.14, d + 0.56], [c - 0.12, d + 1.1], [c + 0.1, d + 1.1], [c + 0.1, d + 0.56]]), T); p.piece(oval(c, d + 1.24, 0.12, 0.13), T); p.line(open([[c + 0.04, d + 0.98], [c + 0.5, d + 1.12]]), 0.08, 0.05, 0); // the general, pointing
    }));
    f.push(put(-3.4, [0.3, 5.0, 1.8, 7.4], p => { p.line(open([[1.0, 5.75], [1.0, 12.2]]), 0.03, 0.95, 90); p.piece(poly([[0.5, 5.1], [1.62, 5.26], [1.54, 5.82], [0.42, 5.66]]), { tone: 1, dir: 8, edge: 0.05 }); p.line(open([[0.66, 5.3], [1.4, 5.41]]), 0.04); p.line(open([[0.62, 5.5], [1.2, 5.59]]), 0.04); }, { id: 'ticket', self: 0.3, spot: '#ffd98a', spotK: 0.9, from: 'up' }));
    f.push(beamTop(8.9, 0.5));
    return { flats: f, floor: FL.wood(63, 0.55) };
  }
  /* The poem's "gloomy vaulted prison" (V.5) stands where the tavern wall was; the brothers keep their table. */
  function dungeon() {
    const f = [];
    f.push(put(-10.4, [-9.6, 0, 8, 7.4], p => { p.piece(rect(-9.6, 0, 8, 7.4), { tone: 0.12, dir: 0, edge: 0.04 }); const r = seeded(4); for (let i = 0; i < 22; i++) p.piece(oval(-9.2 + r() * 7, 3.4 + r() * 3.6, 0.045), { tone: 1 }); p.piece(poly([[-9.6, 0], [-9.6, 4.6], [-7.6, 4.0], [-7.6, 0]]), { tone: 0.5, dir: 0, edge: 0.06 }); p.piece(poly([[-4.6, 0], [-4.6, 3.4], [-1.6, 4.4], [-1.6, 0]]), { tone: 0.42, dir: 0, edge: 0.06 }); bushAt(p, -5.0, 1.2, seeded(6), 20); }, { from: 'left', self: 0.12 })); // the dark alleys of the town, "fragrant with laurel and lemon"
    f.push(put(-9.0, [-13, 0, 26, 12.4], p => { const r = seeded(5); for (let i = 0; i < 21; i++) for (let j = 0; j < 18; j++) p.piece(rect(-13 + j * 1.5 + (i % 2) * 0.75, i * 0.6, 1.46, 0.56), { tone: 0.2 + r() * 0.2, dir: (r() - 0.5) * 14, puff: 0.12, edge: 0.05 }); p.piece(blob([[-1.5, 6.4, 1], [-1.5, 7.9], [-0.9, 8.5], [-0.3, 7.9], [-0.3, 6.4, 1]]), { tone: 0.95, dir: 90, edge: 0.07 }); for (const x of [-1.2, -0.9, -0.6]) p.piece(rect(x - 0.04, 6.4, 0.08, 2.0), { tone: 0.03 }); p.piece(blob([[-7.0, 0, 1], [-7.0, 5.6, 1], [-4.2, 5.6, 1], [-4.2, 0, 1]]), { tone: 0.6, dir: 90, edge: 0.08 }); p.hole(rect(-6.8, -0.2, 2.4, 5.6)); }, { self: 0.1 }));
    f.push(put(-8.9, [-7.0, 0, 2.8, 5.8], p => { p.piece(rect(-6.84, 0.02, 2.5, 5.44), { tone: 0.46, dir: 90, puff: 0.1, edge: 0.07 }); for (const y of [0.8, 2.6, 4.4]) { p.piece(rect(-6.84, y, 2.5, 0.36), { tone: 0.95, dir: 0, puff: 0.04, edge: 0.05 }); for (const x of [-6.5, -5.9, -5.3, -4.7]) p.piece(oval(x, y + 0.18, 0.09), { tone: 1, puff: 0.06, edge: 0.04 }); } p.line(oval(-4.75, 2.25, 0.16, 0.2), 0.08, 1, 0); }, { id: 'door', hinge: -6.8, from: 'left' })); // the iron door
    f.push(put(-6.6, [-10, 0, 17.6, 12.4], p => { // the vault
      p.piece(rect(-10, 0, 17.6, 12.4), { tone: 0.4, dir: 0, edge: 0.05 }); const r = seeded(9); for (let i = 0; i < 21; i++) for (let j = 0; j < 14; j++) if (r() > 0.4) p.line(open([[-10 + j * 1.4 + (i % 2) * 0.7, i * 0.6], [-9.1 + j * 1.4 + (i % 2) * 0.7, i * 0.6]]), 0.05); p.hole(blob([[-7.2, -0.2, 1], [-7.2, 4.4], [-6.2, 7.2], [-3.2, 8.8], [-0.2, 7.2], [0.9, 4.4], [0.9, -0.2, 1]]));
      for (let i = 0; i < 15; i++) { const a = Math.PI * (i + 0.5) / 15, x = -3.15 - Math.cos(a) * 4.45, y = 4.4 + Math.sin(a) * 4.8, X = -3.15 - Math.cos(a) * 5.15, Y = 4.4 + Math.sin(a) * 5.55, d = 0.42; p.piece(poly([[x - Math.sin(a) * d, y - Math.cos(a) * d], [X - Math.sin(a) * d * 1.15, Y - Math.cos(a) * d * 1.15], [X + Math.sin(a) * d * 1.15, Y + Math.cos(a) * d * 1.15], [x + Math.sin(a) * d, y + Math.cos(a) * d]]), { tone: 0.7 + (i % 2) * 0.2, dir: 90 - a * 57, puff: 0.12, edge: 0.06 }); }
    }, { from: 'up' }));
    f.push(put(-7.9, [-4.6, 0, 2.6, 2.6], p => table(p, -3.4, 0, 1.4, 1.85, { cloth: false, tone: 0.6 }), { from: 'down' }));
    f.push(put(-7.85, [-4.0, 1.7, 1.2, 1.6], p => { p.g.save(); p.g.translate(-3.4, 2.82); p.g.scale(0.0142, 0.0142); KT.PROPS.lantern.draw(p); p.g.restore(); }, { id: 'light', self: 0.9, spot: '#ffc766', spotK: 0.9, from: 'down' })); // "sets the light on the table and speaks"
    f.push(put(-7.8, [-1.6, 0, 3, 7.6], p => { for (const [x, n] of [[-0.6, 9], [0.1, 7]]) for (let i = 0; i < n; i++) p.line(oval(x + (i % 2) * 0.05, 7.2 - i * 0.4, i % 2 ? 0.07 : 0.13, 0.22), 0.07, 0.95, 0); }, { from: 'up' }));
    // the tavern, where it is still afternoon
    f.push(put(-6.2, [1.9, 0, 11.4, 12.4], p => { paper(p, 2.1, 0, 11.2, 12.4, { tone: 0.5, motif: 'diamond', dado: 1.8, step: 1.1 }); window_(p, 5.0, 3.2, 3.2, 4.4, { night: false, panes: [3, 3], drapes: 0.7 }); p.piece(rect(1.95, 0, 0.36, 12.4), { tone: 0.95, dir: 90, puff: 0.1, edge: 0.06 }); }, { from: 'right' }));
    f.push(put(-4.3, [2.4, 0, 6.4, 3], p => { chair(p, 3.2, 0, 1.0); chair(p, 7.6, 0, 1.0); }, { from: 'right' }));
    f.push(put(-2.9, [3.8, 0, 3.4, 4.4], p => { table(p, 5.4, 0, 2.2, 1.85, { tone: 1 }); cup(p, 4.7, 1.92, 0.95); cup(p, 6.2, 1.92, 0.95); p.piece(blob([[5.1, 1.92, 1], [4.98, 2.26], [5.18, 2.56], [5.62, 2.56], [5.82, 2.26], [5.7, 1.92, 1]]), { tone: 0.95, dir: 0, puff: 0.18, edge: 0.05 }); p.piece(oval(5.4, 2.62, 0.12, 0.07), { tone: 1, edge: 0.04 }); p.line(open([[5.78, 2.2], [6.0, 2.32], [6.06, 2.5]]), 0.08, 1, 0); }, { from: 'right' }));
    return { flats: f, floor: FL.wood(65, 0.35) };
  }
  /* The gate from the street: "On a bench in the gateway the valet Smerdyakov was sitting enjoying the coolness of the evening" (V.6) */
  function gate() {
    const f = [skyFlat('dusk', { seed: 103 })];
    f.push(put(-9, [-14, 0, 28, 10.6], p => { const r = seeded(7); house(p, -9.4, 9.0, 5.2, { cols: 4, rows: 1, roof: 2.8, tone: 0.5, r }); tree(p, 3.4, 9.4, { lean: 0.4, leaves: 3, r }); tree(p, 7.6, 8.4, { lean: -0.3, leaves: 3, r }); }, { self: 0.16, from: 'left' }));
    f.push(put(-8.9, [-14, 0, 28, 6], p => { p.piece(rect(-6.3, 2.5, 0.9, 1.4), { tone: 1, dir: 90 }); p.cut(rect(-5.9, 2.5, 0.07, 1.4), { tone: 0 }); }, { self: 0.95, spot: '#ffc45a', spotK: 0.95, from: 'left' }));
    f.push(put(-6.6, [-2.6, 0, 4, 5.8], p => { p.piece(rect(-2.4, 0, 3.6, 5.7), { tone: 0.03, edge: 0.04 }); p.piece(poly([[-2.4, 0], [1.2, 0], [1.2, 1.2], [-2.4, 1.0]]), { tone: 0.16, dir: 0, edge: 0.04 }); }, { from: 'up' }));
    f.push(put(-5.4, [-13.4, 0, 26.8, 8.6], p => {
      fence(p, -13.4, -2.0, 4.4, { tone: 0.5, w: 0.66, r: seeded(3) }); fence(p, 5.4, 13.4, 4.4, { tone: 0.5, w: 0.66, r: seeded(4) });
      for (const x of [-2.1, 4.9]) p.piece(rect(x, 0, 0.62, 6.0), { tone: 0.78, dir: 90, puff: 0.24, edge: 0.06 });
      p.piece(poly([[-3.1, 5.85], [1.7, 8.0], [6.5, 5.85], [6.5, 5.5], [-3.1, 5.5]]), { tone: 0.5, dir: 74, puff: 0.3, edge: 0.07 }); for (let i = 0; i < 18; i++) p.piece(poly([[-3.0 + i * 0.52, 5.52], [-2.5 + i * 0.52, 5.52], [-2.75 + i * 0.52, 5.05]]), { tone: 0.95, dir: 90, edge: 0.04 });
      boards(p, 0.75, 0.1, 4.1, 5.3, { n: 7, vertical: true, dir: 90, tone: 0.44, r: seeded(8) }); for (const y of [1.2, 4.2]) p.piece(rect(0.75, y, 4.1, 0.26), { tone: 0.8, dir: 0, edge: 0.05 }); p.line(oval(1.2, 2.7, 0.22, 0.26), 0.1, 1, 0);
      p.hole(rect(-1.45, -0.2, 2.1, 5.6)); p.piece(poly([[-1.45, 0.1], [-2.0, 0], [-2.0, 5.1], [-1.45, 5.3]]), { tone: 0.6, dir: 90, edge: 0.05 }); // the wicket, open
    }, { from: 'up' }));
    f.push(put(-4.1, [0.8, 0, 5.2, 1.6], p => { p.piece(rect(1.2, 0.98, 4.2, 0.28), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.05 }); for (const x of [1.55, 4.8]) p.piece(rect(x, 0, 0.26, 1.0), { tone: 0.65, dir: 90, edge: 0.05 }); }, { from: 'down' }));
    // the same night, inside: "gone out on the staircase and listened to Fyodor Pavlovitch stirring down below" (V.7)
    f.push(put(-2.2, [-0.6, -0.1, 13.6, 12.5], p => {
      paper(p, -0.3, 0, 13.3, 12.5, { tone: 0.34, motif: 'stripe', dado: 1.4, step: 1.0 }); p.piece(rect(-0.4, 0, 0.42, 12.5), { tone: 0.7, dir: 90, puff: 0.1, edge: 0.06 });
      window_(p, 0.9, 2.1, 1.7, 2.5, { night: true, panes: [2, 3] }); picture(p, 3.3, 3.2, 1.0, 1.2, 0);
      p.piece(rect(5.9, 3.6, 7.1, 0.36), { tone: 0.85, dir: 0, puff: 0.1, edge: 0.06 }); p.piece(rect(-0.3, 9.0, 13.3, 0.4), { tone: 0.8, dir: 0, edge: 0.06 });
      p.piece(rect(7.6, 3.96, 1.7, 3.6), { tone: 0.8, dir: 90, edge: 0.06 }); p.piece(rect(7.8, 3.96, 1.3, 3.4), { tone: 0.04, edge: 0.05 });
      for (let i = 0; i < 10; i++) { const x = 5.6 - i * 0.25, y = 3.6 - i * 0.365; p.piece(rect(x, 0, 0.34, y), { tone: 0.42, dir: 90, edge: 0.04 }); p.piece(rect(x - 0.08, y - 0.02, 0.48, 0.14), { tone: 0.95, dir: 0, edge: 0.035 }); }
    }, { id: 'inside', from: 'up' }));
    f.push(put(-1.5, [2.9, 0, 4.4, 6.4], p => { for (let i = 0; i < 7; i++) { const x = 5.72 - i * 0.37, y = 3.6 - i * 0.54; p.piece(rect(x - 0.05, y, 0.1, 1.2), { tone: 0.9, dir: 90, edge: 0.03 }); } p.piece(poly([[5.95, 4.72], [5.95, 4.92], [3.4, 1.4], [3.4, 1.2]]), { tone: 0.95, dir: 60, puff: 0.05, edge: 0.05 }); p.piece(rect(3.24, 0, 0.26, 1.6), { tone: 0.9, dir: 90, puff: 0.06, edge: 0.05 }); }, { id: 'rail', from: 'up' }));
    return { flats: f, floor: FL.road(67) };
  }

  Object.assign(KT.SETS, { portico, ikonwall, refectory, summerhouse, dining, katroom, crossroads, hermits, ditch, stone, forester, liseroom, gardenseat, tavern, dungeon, gate });
  Object.assign(KT.KIT, { card, bush, bushAt, lattice, dome, armchair, armrest, invalid, samovar, bottle, cup, plate, imp, kite });
})();
