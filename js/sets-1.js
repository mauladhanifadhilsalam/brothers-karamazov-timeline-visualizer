/* Scenery for Day 3 and the night at Mokroye, and the furniture every later part borrows. */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, rect, seeded } = KT;
  const { open, boards, logs, leaf, branch, folds, icon, hangingLamp, chair, floorPlate, floorGrass } = KT.KIT;

  /* ---------- rooms ---------- */
  /* A papered wall: stripes with a small printed flower, over a wooden dado. */
  function paper(p, x, y, w, h, { tone = 0.5, motif = 'flower', dado = 0, step = 1.15, r = seeded(3) } = {}) {
    p.piece(rect(x, y, w, h), { tone, dir: 90 });
    for (let i = 0; i * step < w; i++) for (let j = 0; j * step * 0.9 < h; j++) {
      const a = x + 0.5 + i * step + (j % 2) * step / 2, b = y + dado + 0.5 + j * step * 0.9;
      if (b > y + h || a > x + w) continue;
      if (motif === 'flower') { for (let k = 0; k < 5; k++) p.cut(oval(a + Math.cos(k * 1.257) * 0.1, b + Math.sin(k * 1.257) * 0.1, 0.07), { tone: Math.min(1, tone * 1.7), dir: k * 40 }); p.cut(oval(a, b, 0.05), { tone: 0 }); }
      else if (motif === 'diamond') p.cut(blob([[a, b + 0.17, 1], [a + 0.1, b], [a, b - 0.17, 1], [a - 0.1, b]]), { tone: tone * 0.3, dir: 45 });
      else if (motif === 'stripe') p.cut(rect(a - 0.1, b - step * 0.45, 0.2, step * 0.9), { tone: tone * 0.35, dir: 90 });
    }
    if (dado) { boards(p, x, y, w, dado, { n: Math.round(w / 0.9), vertical: true, dir: 90, tone: tone * 0.8, r }); p.piece(rect(x, y + dado, w, 0.18), { tone: 0.85, dir: 0, puff: 0.06, edge: 0.05 }); }
  }
  function window_(p, x, y, w, h, { night = true, panes = [2, 3], drapes = 0, sill = true, shut = true } = {}) {
    p.piece(rect(x - 0.3, y - 0.25, w + 0.6, h + 0.55), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 });
    if (shut) p.piece(rect(x, y, w, h), { tone: night ? 0.1 : 1, dir: 118, edge: 0.05 }); else p.hole(rect(x, y, w, h));
    if (shut) { for (let i = 1; i < panes[0]; i++) p.piece(rect(x + w * i / panes[0] - 0.05, y, 0.1, h), { tone: 0.6, dir: 90, edge: 0.03 }); for (let i = 1; i < panes[1]; i++) p.piece(rect(x, y + h * i / panes[1] - 0.045, w, 0.09), { tone: 0.6, dir: 0, edge: 0.03 }); }
    if (sill) p.piece(rect(x - 0.5, y - 0.42, w + 1, 0.24), { tone: 0.95, dir: 0, puff: 0.09, edge: 0.05 });
    if (drapes) { folds(p, x - 0.9, x + w * 0.24, y - 0.6, y + h + 0.7, 5, { tone: drapes, sway: -0.5 }); folds(p, x + w * 0.76, x + w + 0.9, y - 0.6, y + h + 0.7, 5, { tone: drapes, sway: 0.5, r: seeded(8) }); p.piece(rect(x - 1.1, y + h + 0.6, w + 2.2, 0.2), { tone: 1, dir: 0, puff: 0.08, edge: 0.05 }); }
  }
  function door(p, x, y, w, h, { tone = 0.5, ajar = false } = {}) {
    p.piece(rect(x - 0.28, y, w + 0.56, h + 0.3), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 });
    p.piece(rect(x, y, w, h), { tone: ajar ? 0.05 : tone, dir: 90, edge: 0.05 });
    if (!ajar) { for (const [a, b] of [[0.12, 0.08], [0.12, 0.56]]) for (const c of [0.1, 0.54]) p.piece(rect(x + w * c, y + h * (b + a * 0), w * 0.36, h * 0.36), { tone: tone * 0.7, dir: 90, puff: 0.08, edge: 0.04 }); p.piece(oval(x + w * 0.9, y + h * 0.48, 0.08), { tone: 1, dir: 0, edge: 0.03 }); }
  }
  function table(p, x, y, w, h, { cloth = true, tone = 0.8 } = {}) {
    if (cloth) { p.piece(blob([[x - w / 2 - 0.05, y, 1], [x - w / 2 + 0.02, y + h, 1], [x + w / 2 - 0.02, y + h, 1], [x + w / 2 + 0.05, y, 1], [x + w * 0.2, y + 0.1], [x - w * 0.2, y + 0.04]]), { tone, dir: 90, puff: 0.35, edge: 0.05, folds: g => { g.lineWidth = 0.1; for (let i = 0; i < 8; i++) { g.strokeStyle = i % 2 ? '#fff' : '#000'; const a = x - w * 0.42 + i * w * 0.12; g.stroke(open([[a, y + h], [a + (i - 4) * 0.03, y]])); } } }); }
    else for (const s of [-1, 1]) p.piece(rect(x + s * (w / 2 - 0.2) - 0.1, y, 0.2, h), { tone: 0.6, dir: 90, puff: 0.07, edge: 0.04 });
    p.piece(blob([[x - w / 2 - 0.15, y + h], [x, y + h + 0.13], [x + w / 2 + 0.15, y + h], [x, y + h - 0.12]]), { tone: 1, dir: 0, edge: 0.05 });
  }
  function candlestick(p, x, y, h = 0.75) {
    p.piece(blob([[x - 0.2, y, 1], [x - 0.08, y + 0.1], [x - 0.06, y + h * 0.4], [x + 0.06, y + h * 0.4], [x + 0.08, y + 0.1], [x + 0.2, y, 1]]), { tone: 0.9, dir: 0, puff: 0.08, edge: 0.03 });
    p.piece(rect(x - 0.065, y + h * 0.4, 0.13, h * 0.6), { tone: 1, dir: 90, puff: 0.05, edge: 0.03 });
  }
  /* Flames go on a flat of their own, so they shine without being lit. */
  function flames(list, z, s = 1) {
    const xs = list.map(q => q[0]), ys = list.map(q => q[1]), a = Math.min(...xs) - 0.4, b = Math.min(...ys) - 0.3;
    const p = new Plate(a, b, Math.max(...xs) - a + 0.4, Math.max(...ys) - b + 0.8, 110);
    for (const [x, y, k = 1] of list) { const q = s * k; p.piece(blob([[x, y + 0.42 * q, 1], [x + 0.08 * q, y + 0.2 * q], [x, y + 0.02 * q], [x - 0.08 * q, y + 0.2 * q]]), { tone: 1, dir: 90 }); }
    return { p, z, self: 1.2, spot: '#ffd070', spotK: 1, from: 'up' };
  }
  function sofa(p, x, y, w, { tone = 0.42, h = 1.5 } = {}) {
    for (const a of [x + 0.2, x + w - 0.4]) p.piece(rect(a, y, 0.2, 0.55), { tone: 0.7, dir: 90, edge: 0.04 });
    p.piece(blob([[x, y + 0.6, 1], [x - 0.1, y + h * 1.25], [x + 0.4, y + h * 1.45], [x + w / 2, y + h * 1.75], [x + w - 0.4, y + h * 1.45], [x + w + 0.1, y + h * 1.25], [x + w, y + 0.6, 1]]), { tone: 0.7, dir: 0, puff: 0.14, edge: 0.05 });
    p.piece(blob([[x + 0.3, y + 1.0], [x + 0.3, y + h * 1.2], [x + w / 2, y + h * 1.52], [x + w - 0.3, y + h * 1.2], [x + w - 0.3, y + 1.0]]), { tone, dir: 24, puff: 0.35, edge: 0.04 });
    p.piece(blob([[x - 0.15, y + 0.55], [x, y + 1.05], [x + w / 2, y + 1.16], [x + w, y + 1.05], [x + w + 0.15, y + 0.55], [x + w / 2, y + 0.48]]), { tone: tone * 1.25, dir: 0, puff: 0.24, edge: 0.05 });
  }
  function stove(p, x, y, w, h) {
    p.piece(rect(x, y, w, h), { tone: 0.95, dir: 0, puff: 0.2, edge: 0.06 });
    const n = Math.round(w / 0.55), m = Math.round(h / 0.55);
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = x + i * w / n, b = y + j * h / m, cx = a + w / n / 2, cy = b + h / m / 2; p.piece(rect(a + 0.03, b + 0.03, w / n - 0.06, h / m - 0.06), { tone: 0.92, dir: (i + j) % 2 ? 0 : 90, puff: 0.06, edge: 0.03 }); if (j > 1) { p.cut(blob([[cx, cy + 0.16, 1], [cx + 0.09, cy], [cx, cy - 0.16, 1], [cx - 0.09, cy]]), { tone: 0.12, dir: 45 }); } }
    p.piece(rect(x - 0.12, y + h, w + 0.24, 0.25), { tone: 1, dir: 0, puff: 0.1, edge: 0.05 });
    p.piece(blob([[x + w * 0.25, y + 0.35, 1], [x + w * 0.25, y + 1.0], [x + w * 0.5, y + 1.25], [x + w * 0.75, y + 1.0], [x + w * 0.75, y + 0.35, 1]]), { tone: 0.03, edge: 0.05 });
  }
  function bed(p, x, y, w, { tone = 0.9, pillows = 2 } = {}) {
    for (const [a, h] of [[x, 2.3], [x + w - 0.18, 1.7]]) p.piece(rect(a, y, 0.2, h), { tone: 0.7, dir: 90, puff: 0.07, edge: 0.05 });
    p.piece(blob([[x + 0.1, y + 0.45, 1], [x + 0.1, y + 1.0], [x + w * 0.4, y + 1.2], [x + w - 0.1, y + 1.05], [x + w - 0.1, y + 0.4, 1]]), { tone, dir: 8, puff: 0.35, edge: 0.05 });
    for (let i = 0; i < pillows; i++) p.piece(blob([[x + 0.15, y + 1.0 + i * 0.32], [x + 0.25, y + 1.42 + i * 0.32], [x + 0.95, y + 1.5 + i * 0.32], [x + 1.25 - i * 0.12, y + 1.2 + i * 0.32], [x + 0.9, y + 0.98 + i * 0.32]]), { tone: 1, dir: 30, puff: 0.2, edge: 0.05 });
  }
  function mirror(p, x, y, w, h) { p.piece(blob([[x - 0.1, y, 1], [x - 0.1, y + h], [x + w / 2, y + h + 0.45], [x + w + 0.1, y + h], [x + w + 0.1, y, 1]]), { tone: 1, dir: 45, puff: 0.14, edge: 0.05 }); p.piece(blob([[x + 0.08, y + 0.15, 1], [x + 0.08, y + h - 0.05], [x + w / 2, y + h + 0.2], [x + w - 0.08, y + h - 0.05], [x + w - 0.08, y + 0.15, 1]]), { tone: 0.5, dir: 58, edge: 0.04 }); }
  function picture(p, x, y, w, h, kind = 0) {
    p.piece(rect(x, y, w, h), { tone: 1, dir: 45, puff: 0.1, edge: 0.05 }); const a = x + w * 0.12, b = y + h * 0.12, c = w * 0.76, d = h * 0.76; p.piece(rect(a, b, c, d), { tone: 0.6, dir: 0, edge: 0.03 });
    if (kind) {
      const X = u => a + c * u, Y = v => b + d * v, B = q => blob(q.map(([u, v, k]) => [X(u), Y(v), k])), l = (q, wd, t) => p.line(open(q.map(([u, v]) => [X(u), Y(v)])), wd * w / 2.2, t, 0), dot = (u, v, r, t) => p.piece(oval(X(u), Y(v), c * r), { tone: t, puff: 0.03, edge: 0.02 });
      p.cut(rect(a, b, c, d), { tone: kind === 2 ? 0.34 : 0.5, dir: kind === 2 ? 60 : 0 });
      p.piece(B([[0.04, 0, 1], [0.1, 0.24], [0.36, 0.38], [0.64, 0.38], [0.9, 0.24], [0.96, 0, 1]]), { tone: kind === 3 ? 0.75 : 0.16, dir: 80, puff: 0.12, edge: 0.03 });
      p.piece(B([[0.42, 0.3], [0.42, 0.46], [0.58, 0.46], [0.58, 0.3]]), { tone: 0.8, dir: 0, edge: 0.02 });
      p.piece(B([[0.33, 0.62], [0.34, 0.48], [0.44, 0.395], [0.54, 0.395], [0.64, 0.48], [0.66, 0.62], [0.62, 0.78], [0.5, 0.84], [0.37, 0.78]]), { tone: 1, dir: 20, puff: 0.09, edge: 0.03 });
      if (kind === 3) { p.piece(B([[0.33, 0.6], [0.3, 0.34], [0.42, 0.2], [0.5, 0.16, 1], [0.58, 0.2], [0.7, 0.34], [0.66, 0.6], [0.56, 0.52], [0.44, 0.52]]), { tone: 0.85, dir: 88, puff: 0.06, edge: 0.03 }); p.piece(B([[0.3, 0.68, 1], [0.24, 0.84], [0.36, 0.95], [0.5, 0.99], [0.64, 0.95], [0.76, 0.84], [0.7, 0.68, 1]]), { tone: 0.7, dir: 90, puff: 0.12, edge: 0.03 }); l([[0.5, 0.76], [0.5, 0.94]], 0.05, 0); l([[0.43, 0.87], [0.57, 0.87]], 0.05, 0); dot(0.5, 0.1, 0.06, 1); }
      else { p.piece(B([[0.31, 0.6], [0.28, 0.78], [0.38, 0.9], [0.56, 0.91], [0.7, 0.82], [0.69, 0.6], [0.64, 0.74], [0.5, 0.79], [0.37, 0.73]]), { tone: 0.25, dir: 40, puff: 0.06, edge: 0.03 }); if (kind === 2) { for (const u of [0.14, 0.86]) p.piece(oval(X(u), Y(0.23), c * 0.12, d * 0.045), { tone: 1, dir: 90, puff: 0.05, edge: 0.03 }); p.piece(B([[0.28, 0.3, 1], [0.4, 0.34, 1], [0.86, 0.02, 1], [0.7, 0, 1]]), { tone: 0.95, dir: 40, edge: 0.03 }); dot(0.3, 0.13, 0.06, 1); dot(0.44, 0.09, 0.05, 1); l([[0.36, 0.53], [0.5, 0.56], [0.64, 0.53]], 0.09, 0); } }
      for (const m of [-1, 1]) { l([[0.5 + m * 0.045, 0.68], [0.5 + m * 0.12, 0.685]], 0.05, 0); l([[0.5 + m * 0.035, 0.725], [0.5 + m * 0.13, 0.73]], 0.035, 0); } l([[0.505, 0.68], [0.52, 0.59], [0.475, 0.585]], 0.035, 0); if (kind !== 3) l([[0.45, 0.505], [0.55, 0.505]], 0.045, 0);
    }
    else { p.cut(blob([[a, b, 1], [a, b + d * 0.35, 1], [a + c * 0.3, b + d * 0.55], [a + c * 0.6, b + d * 0.36], [a + c, b + d * 0.5, 1], [a + c, b, 1]]), { tone: 0.25, dir: 30 }); p.cut(oval(a + c * 0.72, b + d * 0.76, c * 0.08), { tone: 1 }); }
  }
  /* A cotton curtain on a rail */
  const curtain = (p, x0, x1, y0, y1, o = {}) => { p.piece(rect(x0 - 0.2, y1 - 0.05, x1 - x0 + 0.4, 0.14), { tone: 0.9, dir: 0, puff: 0.05, edge: 0.04 }); folds(p, x0, x1, y0, y1, o.n || Math.round((x1 - x0) / 0.42), { tone: o.tone ?? 0.75, sway: o.sway || 0, r: seeded(o.seed || 4) }); };
  const beamTop = (y = 8.5, tone = 0.4) => { const p = new Plate(-13, y - 0.1, 26, 3.4, 70); p.piece(rect(-13, y, 26, 0.7), { tone, dir: 0, puff: 0.28, edge: 0.06 }); p.piece(rect(-13, y + 0.7, 26, 2.5), { tone: 0.14, dir: 0, edge: 0.05 }); return { p, z: -1.2, from: 'up' }; };

  /* ---------- out of doors ---------- */
  function skyFlat(kind, { seed = 5, stars = 0 } = {}) {
    const p = new Plate(-17, -1, 34, 19, 56), r = seeded(seed), g = p.g;
    const T = { night: [0.42, 0.24, 0.13], dusk: [0.9, 0.5, 0.2], dawn: [0.95, 0.62, 0.34], day: [0.95, 0.85, 0.7], grey: [0.8, 0.66, 0.5], storm: [0.62, 0.36, 0.2] }[kind];
    p.piece(rect(-17, -1, 34, 19), { tone: [0, 0, T[0], 0, 6, T[1], 0, 14, T[2]], dir: 0 });
    for (let i = 0; i < 16; i++) { const x = -17 + r() * 34, y = 3 + r() * 11, w = 2 + r() * 4; g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x, y, 0, x, y, w); gr.addColorStop(0, 'rgba(0,70,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = gr; g.fillRect(x - w, y - w, 2 * w, 2 * w); }
    if (kind !== 'night' || stars === 0) for (let i = 0; i < 7; i++) { const x = -15 + r() * 30, y = 6 + r() * 7, w = 2.5 + r() * 3.5; p.cut(blob([[x - w, y], [x - w * 0.4, y + 0.35], [x + w * 0.3, y + 0.28], [x + w, y + 0.05], [x + w * 0.2, y - 0.12], [x - w * 0.5, y - 0.1]]), { tone: kind === 'night' ? 0.05 : 0.25, dir: 0 }); }
    for (let i = 0; i < stars; i++) { const x = -16 + r() * 32, y = 5 + r() * 12, s = 0.03 + r() * 0.05; p.cut(blob([[x, y + s * 3, 1], [x + s * 0.7, y + s * 0.7], [x + s * 3, y, 1], [x + s * 0.7, y - s * 0.7], [x, y - s * 3, 1], [x - s * 0.7, y - s * 0.7], [x - s * 3, y, 1], [x - s * 0.7, y + s * 0.7]]), { tone: 1 }); }
    return { p, z: -12, from: 'up', self: { night: 0.55, dusk: 0.75, dawn: 0.72, day: 0.8, grey: 0.72, storm: 0.6 }[kind], curve: 8 };
  }
  function tree(p, x, h, { lean = 0.3, tone = 0.45, leaves = 0, r = seeded(5), birch = false } = {}) {
    branch(p, [[x, 0], [x + lean * 0.4, h * 0.35], [x + lean, h * 0.7], [x + lean * 1.3, h]], h * 0.028, 0.04, { tone: birch ? 1 : tone, dir: birch ? 0 : 90 });
    if (birch) for (let i = 0; i < 16; i++) { const y = h * (0.04 + i * 0.05), a = x + lean * y / h * 1.1; p.line(open([[a - h * 0.022, y], [a + h * 0.008, y + 0.03]]), 0.05); }
    for (let i = 0; i < 13; i++) {
      const t = 0.36 + i * 0.05, y = h * t, s = i % 2 ? 1 : -1, l = (1.14 - t) * h * 0.4 * (0.7 + r() * 0.5), b = x + lean * t * 1.2;
      branch(p, [[b, y], [b + s * l * 0.5, y + l * 0.22], [b + s * l, y + l * (0.5 + r() * 0.4)]], h * 0.01 * (1.2 - t), 0.015, { tone, dir: s > 0 ? 30 : 150 });
      for (let k = 0; k < 4; k++) { const m = 0.4 + k * 0.18, bx = b + s * l * m, by = y + l * m * 0.45; branch(p, [[bx, by], [bx + (r() - 0.5) * 0.6 + s * 0.2, by + 0.3 + r() * 0.5]], 0.025, 0.01, { tone: tone * 0.9 }); if (leaves) for (let q = 0; q < leaves; q++) leaf(p, bx + (r() - 0.5) * 0.9, by + r() * 0.8, 0.26 + r() * 0.2, r() * 6.28, { tone: 0.35 + r() * 0.5 }); }
    }
  }
  function fence(p, x0, x1, h, { tone = 0.45, r = seeded(9), w = 0.56, gap = null } = {}) {
    p.piece(rect(x0, h * 0.72, x1 - x0, 0.16), { tone: tone * 0.8, dir: 0, edge: 0.04 });
    for (let x = x0; x < x1 - 0.1; x += w) { if (gap && x > gap[0] && x < gap[1]) continue; p.piece(poly([[x, 0], [x + w - 0.03, 0], [x + w - 0.03, h * 0.92 + r() * 0.14], [x + w / 2, h + r() * 0.12], [x, h * 0.92 + r() * 0.14]]), { tone: tone * (0.8 + r() * 0.4), dir: 90, puff: w * 0.24, edge: 0.04 }); if (r() > 0.6) p.piece(oval(x + w / 2, h * (0.2 + r() * 0.5), 0.07, 0.1), { tone: tone * 0.5, dir: 0, edge: 0.03 }); }
  }
  /* A house front seen square on: stone or log, windows in a grid, some lit. */
  function house(p, x, w, h, { cols = 3, rows = 2, stone = false, roof = 1.6, tone = 0.55, lit = [], r = seeded(4), base = 0 } = {}) {
    if (stone) { p.piece(rect(x, base, w, h), { tone, dir: 0, edge: 0.06 }); for (let i = 0; i < h / 0.5; i++) for (let j = 0; j < w / 1.1; j++) if (r() > 0.45) p.line(open([[x + j * 1.1 + (i % 2) * 0.55, base + i * 0.5], [x + j * 1.1 + (i % 2) * 0.55 + 0.7, base + i * 0.5]]), 0.03); }
    else logs(p, x, base, w, h - 0.05, { size: 0.44, tone, r });
    p.piece(poly([[x - 0.35, base + h], [x + w * 0.12, base + h + roof], [x + w * 0.88, base + h + roof], [x + w + 0.35, base + h]]), { tone: tone * 0.7, dir: 60, puff: 0.2, edge: 0.06 });
    p.piece(rect(x - 0.35, base + h - 0.12, w + 0.7, 0.24), { tone: 0.9, dir: 0, puff: 0.08, edge: 0.05 });
    const glow = [];
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const ww = Math.min(0.85, w / cols * 0.45), wh = Math.min(1.25, h / rows * 0.5), a = x + (i + 0.5) * w / cols - ww / 2, b = base + (j + 0.42) * h / rows - wh * 0.2;
      p.piece(rect(a - 0.13, b - 0.13, ww + 0.26, wh + 0.32), { tone: 0.95, dir: 90, edge: 0.05 }); p.piece(rect(a, b, ww, wh), { tone: 0.08, dir: 45, edge: 0.03 });
      p.piece(rect(a + ww / 2 - 0.03, b, 0.06, wh), { tone: 0.7, dir: 90 }); p.piece(rect(a, b + wh * 0.6, ww, 0.06), { tone: 0.7, dir: 0 });
      if (lit.includes(j * cols + i)) glow.push([a, b, ww, wh]);
    }
    return glow;
  }
  const glowFlat = (rects, z) => { if (!rects.length) return []; const p = new Plate(-14, 0, 28, 11, 60); for (const [a, b, w, h] of rects) { p.piece(rect(a, b, w, h), { tone: 0.95, dir: 90 }); p.piece(rect(a + w / 2 - 0.03, b, 0.06, h), { tone: 0.05 }); p.piece(rect(a, b + h * 0.6, w, 0.06), { tone: 0.05 }); } return [{ p, z, self: 0.95, spot: '#ffc45a', spotK: 0.95, from: 'up' }]; };
  function wheel(p, x, y, R) { p.piece(oval(x, y, R), { tone: 0.75, dir: 45, edge: 0.05 }); p.hole(oval(x, y, R * 0.8)); for (let i = 0; i < 10; i++) { const a = i * 0.6283; p.piece(poly([[x - Math.sin(a) * 0.04, y + Math.cos(a) * 0.04], [x + Math.cos(a) * R * 0.86 - Math.sin(a) * 0.035, y + Math.sin(a) * R * 0.86 + Math.cos(a) * 0.035], [x + Math.cos(a) * R * 0.86 + Math.sin(a) * 0.035, y + Math.sin(a) * R * 0.86 - Math.cos(a) * 0.035], [x + Math.sin(a) * 0.04, y - Math.cos(a) * 0.04]]), { tone: 0.8, dir: a * 57 }); } p.piece(oval(x, y, R * 0.2), { tone: 1, dir: 0, puff: 0.08, edge: 0.04 }); }
  /* A horse facing right (m = 1) or left (m = -1), feet at y. */
  function horse(p, x, y, s, { m = 1, gallop = false, tone = 0.6, phase = 0, bow = false, r = seeded(6) } = {}) {
    const q = (u, v, k) => [x + u * s * m, y + v * s, k], B = pts => blob(pts.map(a => q(...a))), leg = (pts, t = tone) => { branch(p, pts.map(a => q(...a)), 0.15 * s, 0.055 * s, { tone: t, dir: 90 }); const e = pts[pts.length - 1]; p.piece(B([[e[0] - 0.09, e[1] + 0.05], [e[0] + 0.07, e[1] + 0.05], [e[0] + 0.13, e[1] - 0.1, 1], [e[0] - 0.11, e[1] - 0.1, 1]]), { tone: 0.2, dir: 0, edge: 0.03 }); };
    const far = tone * 0.6, w = Math.sin(phase) * 0.18;
    if (gallop) { leg([[0.62, 1.2], [1.05 + w, 0.95], [1.5 + w, 0.62]], far); leg([[-0.6, 1.2], [-0.8 - w, 0.7], [-1.35 - w, 0.62]], far); } else { leg([[0.5, 1.2], [0.52, 0.6], [0.5, 0.1]], far); leg([[-0.55, 1.2], [-0.62, 0.62], [-0.55, 0.1]], far); }
    p.piece(B([[-0.92, 1.6], [-1.3, 1.45], [-1.65, gallop ? 1.5 : 0.95], [-1.8, gallop ? 1.2 : 0.4, 1], [-1.4, gallop ? 1.1 : 0.5], [-1.1, 1.15]]), { tone: tone * 0.8, dir: 20 * m, puff: 0.15 * s, edge: 0.04 });
    p.piece(B([[-1.0, 1.35], [-0.88, 1.78], [-0.3, 1.76], [0.3, 1.8], [0.8, 1.8], [1.02, 1.35], [0.62, 1.0], [0, 0.96], [-0.6, 1.04]]), { tone, dir: 10, puff: 0.5 * s, edge: 0.05 });
    p.piece(B([[0.42, 1.72], [0.78, 2.2], [1.08, 2.62], [1.36, 2.52], [1.24, 2.0], [1.04, 1.4], [0.7, 1.16]]), { tone, dir: 60 * m, puff: 0.25 * s, edge: 0.05 });
    p.piece(B([[1.04, 2.6], [1.12, 2.92, 1], [1.24, 2.74], [1.32, 2.94, 1], [1.4, 2.7], [1.66, 2.44], [1.96, 2.06], [1.9, 1.88], [1.68, 1.9], [1.46, 2.14], [1.18, 2.3]]), { tone: tone * 1.15, dir: -35 * m, puff: 0.16 * s, edge: 0.05 });
    p.cut(oval(...q(1.46, 2.46).slice(0, 2), 0.045 * s), { tone: 0 }); p.cut(oval(...q(1.86, 2.02).slice(0, 2), 0.035 * s), { tone: 0 });
    for (let i = 0; i < 9; i++) { const u = i / 8, a = 0.5 + u * 0.62, b = 1.86 + u * 0.96; p.piece(B([[a, b], [a - 0.3 - (gallop ? 0.2 : 0), b - 0.05 + (gallop ? 0.12 : -0.2), 1], [a + 0.02, b - 0.18]]), { tone: tone * 0.6, dir: 160 * m, edge: 0.025 }); }
    if (gallop) { leg([[0.78, 1.18], [1.3 - w, 1.05], [1.62 - w, 1.32]]); leg([[-0.72, 1.24], [-1.1 + w, 0.85], [-1.6 + w, 0.92]]); } else { leg([[0.78, 1.2], [0.8, 0.62], [0.78, 0.1]]); leg([[-0.78, 1.25], [-0.86, 0.68], [-0.78, 0.1]]); }
    const line = (a, k = 0.05) => p.line(open(a.map(z => q(...z).slice(0, 2))), k * s, 0.02), hi = (a, k = 0.03) => p.line(open(a.map(z => q(...z).slice(0, 2))), k * s, 1, 0);
    line([[1.6, 2.5], [1.42, 2.2]]); line([[1.78, 2.28], [1.6, 2.02]]); line([[0.98, 1.95], [0.94, 1.5], [0.82, 1.1]], 0.12); hi([[0.98, 1.95], [0.94, 1.5], [0.82, 1.1]]); line([[0.1, 1.8], [0.08, 0.96]], 0.07);
    if (bow) { const c = [[0.55, 1.6], [0.5, 2.6], [0.82, 3.3], [1.2, 3.32], [1.5, 2.6], [1.42, 1.62]]; p.line(open(c.map(z => q(...z).slice(0, 2))), 0.15 * s, 1, 30); p.line(open(c.map(z => q(...z).slice(0, 2))), 0.04 * s, 0); const b = q(1.0, 3.12); p.piece(blob([[b[0], b[1] + 0.12, 1], [b[0] + 0.12 * s, b[1] - 0.1], [b[0] + 0.15 * s, b[1] - 0.24, 1], [b[0] - 0.15 * s, b[1] - 0.24, 1], [b[0] - 0.12 * s, b[1] - 0.1]]), { tone: 1, dir: 0, puff: 0.08, edge: 0.03 }); }
  }
  /* A light travelling carriage with its hood up: `back` stands behind the passenger, `front` hides his legs. */
  function coach(p, x, y, s, part) {
    const q = (u, v, k) => [x + u * s, y + v * s, k], B = a => blob(a.map(z => q(...z)));
    if (part === 'back') { p.piece(B([[-1.75, 1.1, 1], [-1.9, 2.2], [-1.5, 3.1], [-0.6, 3.45], [0.15, 3.3, 1], [-0.1, 2.5], [-0.3, 1.1, 1]]), { tone: 0.35, dir: 60, puff: 0.35, edge: 0.06 }); for (const a of [-1.3, -0.8, -0.35]) p.line(open([q(a, 1.1), q(a - 0.15, 2.4), q(a * 0.3 - 0.1, 3.32)].map(z => z.slice(0, 2))), 0.05, 0.9, 80); return; }
    p.piece(B([[-1.85, 1.75, 1], [-1.8, 0.95], [-1.3, 0.72], [1.2, 0.72], [1.75, 1.1], [2.0, 1.85, 1], [1.62, 1.8], [1.3, 1.35], [0.4, 1.3], [-0.2, 1.85, 1]]), { tone: 0.72, dir: 8, puff: 0.3, edge: 0.06 });
    p.line(open([q(-1.7, 1.2), q(-1.2, 0.92), q(1.1, 0.92), q(1.7, 1.4)].map(z => z.slice(0, 2))), 0.05); p.line(open([q(1.2, 0.95), q(3.6, 1.35)].map(z => z.slice(0, 2))), 0.1, 0.9, 10);
    if (part === 'front') { wheel(p, ...q(-1.05, 0.62).slice(0, 2), 0.62 * s); wheel(p, ...q(1.1, 0.5).slice(0, 2), 0.5 * s); }
  }
  const snowFloor = (seed = 3) => { const p = new Plate(-16, 0, 32, 12, 50), r = seeded(seed); p.piece(rect(-16, 0, 32, 12), { tone: 0.92, dir: 0 }); for (let i = 0; i < 90; i++) { const x = -16 + r() * 32, y = r() * 12, w = 0.6 + r() * 2.2; p.cut(blob([[x - w, y], [x, y + 0.16], [x + w, y], [x, y - 0.06]]), { tone: 0.35 + r() * 0.3, dir: 0 }); } return p; };
  const roadFloor = (seed = 6) => { const p = floorGrass(seed); p.cut(rect(-16, 5.2, 32, 3.4), { tone: 0.6, dir: 0 }); const r = seeded(seed); for (let i = 0; i < 46; i++) { const x = -16 + r() * 32, y = 5.4 + r() * 3; p.cut(blob([[x - 0.8, y], [x, y + 0.08], [x + 0.9, y], [x, y - 0.05]]), { tone: 0.15, dir: 0 }); } return p; };
  const FL = { wood: (s = 3, t = 0.55) => floorPlate(s, t), grass: s => floorGrass(s), snow: snowFloor, road: roadFloor };
  const put = (z, w, draw, o = {}) => { const p = new Plate(...w, o.ppu || Math.min(110, 2000 / Math.max(w[2], w[3]))); draw(p); const { ppu, ...rest } = o; return { p, z, from: 'up', ...rest }; };
  const FULL = [-13, 0, 26, 12.4];
  const flip = (p, x, draw) => { p.g.save(); p.g.translate(2 * x, 0); p.g.scale(-1, 1); draw(); p.g.restore(); };
  const wheelAt = (x, y, R, z, id, from) => put(z, [x - R - 0.2, y - R - 0.2, 2 * R + 0.4, 2 * R + 0.4], p => wheel(p, x, y, R), { from, id });
  /* The same carriage in pieces, so that people can get in and be driven away. It leaves to the right (m = 1) or to the left (m = -1). */
  function carriage(x, s, { m = 1, z = -3, tone = 0.6, from = m > 0 ? 'right' : 'left', y = 0, bow = true } = {}) {
    const side = (p, draw) => m > 0 ? draw() : flip(p, x, draw), box = (a, b, lo, hi) => m > 0 ? [x + a * s, lo, (b - a) * s, hi] : [x - b * s, lo, (b - a) * s, hi];
    return [
      put(z - 0.75, box(-2.1, 0.4, y + 0.3, 3.6 * s), p => side(p, () => coach(p, x, y + 0.2, s, 'back')), { from, id: 'coachBack' }),
      put(z - 0.2, box(1.7, 5.9, y, 4.0 * s), p => horse(p, x + m * 3.75 * s, y, s, { m, tone, bow }), { from, id: 'horse' }),
      put(z, box(-2.1, 3.8, y, 2.4 * s), p => side(p, () => coach(p, x, y, s, 'body')), { from, id: 'coach' }),
      wheelAt(x - m * 1.05 * s, y + 0.62 * s, 0.62 * s, z + 0.1, 'wheelA', from), wheelAt(x + m * 1.1 * s, y + 0.5 * s, 0.5 * s, z + 0.1, 'wheelB', from),
    ];
  }

  /* =====================================================================  Day 3  ===================================================================== */
  /* Fyodor's yard: the porch, the gate standing open, the carriage waiting. */
  function yard({ time = 'dawn', coachIn = true, snow = false } = {}) {
    const f = [skyFlat(time, { seed: 12, stars: time === 'night' ? 40 : 0 })];
    f.push(put(-9, [-14, 0, 28, 9.5], p => { const r = seeded(3); for (const [x, h] of [[-3.5, 7.4], [0.5, 8.4], [4.8, 7.2], [9.5, 8.6]]) tree(p, x, h, { lean: 0.3, leaves: time === 'night' ? 1 : 3, r }); }, { from: 'left', self: 0.12 }));
    f.push(put(-7, [-6.5, 0, 20, 6.4], p => {
      fence(p, -6, 0.9, 3.5); fence(p, 6.1, 13.4, 3.5, { r: seeded(21) });
      for (const x of [0.75, 5.75]) p.piece(rect(x, 0, 0.42, 4.6), { tone: 0.7, dir: 90, puff: 0.18, edge: 0.05 });
      p.piece(poly([[0.1, 4.55], [3.45, 5.95], [6.8, 4.55], [6.8, 4.25], [0.1, 4.25]]), { tone: 0.55, dir: 0, puff: 0.2, edge: 0.06 });
      for (const [a, b] of [[1.17, 1.95], [5.75, 4.95]]) p.piece(poly([[a, 0.05], [a, 4.1], [b, 3.75], [b, 0.35]]), { tone: 0.45, dir: 90, edge: 0.05, puff: 0.1 });
    }, { from: 'left', self: 0.1 }));
    f.push(put(-6.6, [-8.6, 0.8, 3.6, 4.6], p => { p.piece(rect(-8.5, 0.9, 3.4, 4.4), { tone: 0.06, edge: 0.04 }); p.piece(rect(-8.5, 0.9, 3.4, 0.3), { tone: 0.3, dir: 0, edge: 0.04 }); }, { from: 'left' }));
    f.push(put(-5.6, [-13.5, 0, 10.4, 10.5], p => {
      logs(p, -13.5, 0, 9.4, 8.2, { size: 0.55, tone: 0.62, r: seeded(5) });
      p.piece(poly([[-13.5, 8.1], [-3.4, 8.1], [-4.6, 10.4], [-13.5, 10.4]]), { tone: 0.4, dir: 70, puff: 0.2, edge: 0.06 });
      window_(p, -11.9, 3.2, 1.7, 2.6, { night: time === 'night' });
      door(p, -7.6, 1.0, 1.75, 3.7, { ajar: true }); p.hole(rect(-7.6, 1.0, 1.75, 3.7));
      p.piece(poly([[-8.9, 5.3], [-6.7, 6.5], [-4.5, 5.3], [-4.5, 5.0], [-8.9, 5.0]]), { tone: 0.8, dir: 30, puff: 0.14, edge: 0.06 });
      for (const x of [-8.75, -4.95]) { p.piece(rect(x, 0.9, 0.3, 4.15), { tone: 0.85, dir: 90, puff: 0.12, edge: 0.05 }); for (const y of [1.9, 3.4]) p.piece(oval(x + 0.15, y, 0.24, 0.16), { tone: 0.95, dir: 0, puff: 0.1, edge: 0.04 }); }
      for (let i = 0; i < 9; i++) p.piece(poly([[-8.8 + i * 0.49, 5.02], [-8.36 + i * 0.49, 5.02], [-8.58 + i * 0.49, 4.62]]), { tone: 0.95, dir: 90, edge: 0.03 });
    }, { from: 'left' }));
    f.push(put(-4.6, [-9.4, 0, 5.4, 1.2], p => { for (let i = 0; i < 4; i++) p.piece(rect(-9.2 - i * 0.02, 0.78 - i * 0.26, 4.4 + i * 0.32, 0.25), { tone: 0.85, dir: 0, puff: 0.06, edge: 0.04 }); }, { from: 'left' }));
    if (coachIn) f.push(...carriage(1.05, 1.15, { z: -3.0, y: 0.05 }));
    if (coachIn) f.push(put(-3.32, [0.1, 1.2, 3.0, 2.0], p => { p.piece(blob([[0.42, 1.5, 1], [0.4, 2.52], [0.9, 2.78], [1.6, 2.66], [2.1, 2.2], [2.2, 1.5, 1]]), { tone: 0.7, dir: 84, puff: 0.3, edge: 0.06, folds: g => { g.lineWidth = 0.08; for (let i = 0; i < 5; i++) { g.strokeStyle = i % 2 ? '#fff' : '#000'; g.stroke(open([[0.6 + i * 0.34, 2.6], [0.55 + i * 0.36, 1.5]])); } } }); for (const y of [1.8, 2.15]) p.line(open([[0.44, y], [1.2, y + 0.14], [2.12, y - 0.04]]), 0.07, 1, 0); }, { id: 'rug', from: 'down' })); // "Smerdyakov jumped up to arrange the rug" (V.7)
    return { flats: f, floor: snow ? FL.snow(4) : FL.road(4) };
  }
  /* "Smerdyakov went to the cellar for something and fell down from the top of the steps." (V.7) */
  function cellar() {
    const f = [];
    f.push(put(-7, FULL, p => {
      const r = seeded(15);
      for (let i = 0; i < 26; i++) for (let j = 0; j < 22; j++) { const x = -13 + j * 1.24 + (i % 2) * 0.62, y = i * 0.49; p.piece(rect(x, y, 1.2, 0.45), { tone: 0.24 + r() * 0.2, dir: (r() - 0.5) * 14, puff: 0.12, edge: 0.05 }); }
      p.piece(rect(-9.9, 6.2, 2.6, 4.6), { tone: 0.85, dir: 90, puff: 0.14, edge: 0.07 }); p.hole(rect(-9.6, 6.2, 2.0, 4.2));
    }, { from: 'left' }));
    f.push(put(-8.2, [-12.4, 5.6, 6.0, 6.0], p => p.piece(rect(-12.2, 5.8, 5.6, 5.4), { tone: 1, dir: 90 }), { self: 0.55, spot: '#ffd58a', spotK: 0.8, from: 'left' }));
    f.push(put(-5.2, [-9.8, 0, 12.6, 6.6], p => {
      for (let i = 0; i < 12; i++) { const x = -9.0 + i * 0.86, y = 5.85 - i * 0.5; p.piece(rect(x, 0, 0.9, y + 0.36), { tone: 0.36, dir: 90, edge: 0.05 }); p.piece(rect(x - 0.12, y + 0.18, 1.1, 0.24), { tone: 0.9, dir: 0, puff: 0.07, edge: 0.05 }); }
    }, { from: 'down' }));
    f.push(put(-4.2, [3.2, 0, 9, 5.6], p => {
      const r = seeded(8);
      for (const [x, y, w, h] of [[8.6, 0, 1.9, 2.5], [6.4, 0, 1.8, 2.3], [7.5, 2.3, 1.8, 2.2]]) { p.piece(blob([[x - w * 0.42, y, 1], [x - w * 0.56, y + h / 2], [x - w * 0.42, y + h, 1], [x + w * 0.42, y + h, 1], [x + w * 0.56, y + h / 2], [x + w * 0.42, y, 1]]), { tone: 0.6, dir: 90, puff: 0.5, edge: 0.06 }); for (const k of [0.16, 0.36, 0.64, 0.84]) p.line(open([[x - w * 0.52, y + h * k], [x, y + h * k - 0.09], [x + w * 0.52, y + h * k]]), 0.11, 0.95, 0); }
      for (let i = 0; i < 4; i++) p.piece(blob([[4.0 + i * 0.42 - 0.16, 0], [4.0 + i * 0.42 - 0.2, 0.5], [4.0 + i * 0.42 - 0.06, 0.85], [4.0 + i * 0.42 + 0.06, 0.85], [4.0 + i * 0.42 + 0.2, 0.5], [4.0 + i * 0.42 + 0.16, 0]]), { tone: 0.7, dir: 90, puff: 0.14, edge: 0.04 });
    }, { from: 'right' }));
    // the same evening, in the servants' lodge, cut open: he lies in "a room next to Grigory’s and Marfa Ignatyevna’s" (V.7)
    f.push(put(-3.6, [-3.6, -0.1, 16.6, 12.5], p => {
      logs(p, -3.2, 0, 16.2, 12.4, { size: 0.6, tone: 0.4, r: seeded(7) }); p.piece(rect(-3.4, 0, 0.5, 12.4), { tone: 0.75, dir: 90, puff: 0.14, edge: 0.06 });
      window_(p, -0.2, 3.6, 1.7, 2.3, { night: true, panes: [2, 2] }); icon(p, 2.6, 4.7, 1.1, 1.5); window_(p, 6.6, 3.8, 1.5, 2.0, { night: true, panes: [2, 2] });
      p.piece(rect(4.35, 0, 0.55, 12.4), { tone: 0.85, dir: 90, puff: 0.12, edge: 0.06 }); for (let i = 0; i < 7; i++) p.line(open([[4.38, 0.8 + i * 1.7], [4.88, 0.8 + i * 1.7]]), 0.05);
    }, { id: 'lodge', from: 'up' }));
    f.push(put(-3.4, [-2.8, 0, 6.6, 3.6], p => { bed(p, -2.5, 0, 5.4, { tone: 0.8, pillows: 1 }); }, { id: 'bedG', from: 'up' }));
    f.push(put(-3.4, [5.0, 0, 5.8, 3.6], p => { bed(p, 5.3, 0, 4.4, { tone: 0.85, pillows: 1 }); }, { id: 'bedS', from: 'up' }));
    f.push(put(-1.9, [5.4, 0.6, 5.0, 1.8], p => p.piece(blob([[6.1, 0.8, 1], [6.0, 1.7], [6.9, 2.0], [8.4, 2.05], [9.5, 1.7], [9.55, 0.8, 1]]), { tone: 0.75, dir: 86, puff: 0.35, edge: 0.06, folds: g => { g.lineWidth = 0.08; for (let i = 0; i < 6; i++) { g.strokeStyle = i % 2 ? '#fff' : '#000'; g.stroke(open([[6.4 + i * 0.55, 1.95], [6.3 + i * 0.58, 0.8]])); } } }), { id: 'cover', from: 'up' }));
    return { flats: f, floor: FL.wood(14, 0.3) };
  }
  /* The elder's larger room, the day after. Coffin, four tall candles, the Gospel desk, the window. (VII.1) */
  /* Rooms that hang in front of the open air and are hauled up to show it. Every piece has an id, so that a cue can move them together (KT.FRONT). */
  const frontFloor = (id, seed, tone = 0.55) => { const p = new Plate(-14, 0, 28, 3.9, 60), r = seeded(seed); for (let i = 0; i < 26; i++) p.piece(rect(-14 + i * 28 / 26, 0, 28 / 26 - 0.04, 3.9), { tone: tone * (0.75 + r() * 0.5), dir: 90 + (r() - 0.5) * 2, edge: 0.04 }); return { p, z: -3.65, floor: 0.03, id, from: 'down' }; };
  /* "The larger room in which the elder used to receive his visitors and fellow monks", with the coffin (VII.1, VII.4) */
  function cellFront({ night = false } = {}) {
    const f = [];
    f.push(put(-3.6, FULL, p => {
      boards(p, -13, 0, 26, 12.4, { n: 17, tone: 0.34, r: seeded(11) });
      window_(p, -5.7, 4.2, 2.6, 3.6, { night, panes: [2, 3], shut: !night });
      if (night) for (const [x, m] of [[-5.7, -1], [-3.1, 1]]) { p.piece(poly([[x, 4.2], [x + m * 1.0, 3.8], [x + m * 1.0, 8.2], [x, 7.8]]), { tone: 0.55, dir: 90, edge: 0.05 }); for (const y of [5.3, 6.5]) p.line(open([[x + m * 0.05, y + 0.1], [x + m * 0.95, y]]), 0.08); } // "The one window of the cell was open" (VII.4)
      icon(p, -0.9, 4.9, 2.1, 2.9); icon(p, -2.3, 5.8, 1.05, 1.45, { child: false }); icon(p, 1.6, 5.8, 1.05, 1.45, { child: false });
      if (night) { p.piece(rect(-9.5, 0, 2.5, 5.2), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 }); p.hole(rect(-9.2, 0, 1.9, 4.9)); } else door(p, -9.2, 0, 1.9, 4.9, { tone: 0.5 }); // the little bedroom
      p.piece(rect(5.95, 0, 2.9, 5.7), { tone: 0.85, dir: 90, puff: 0.12, edge: 0.06 }); p.hole(rect(6.25, 0, 2.3, 5.4));
    }, { id: 'cwall' }));
    if (night) f.push(put(-3.98, [-10.6, 0, 20.6, 6.4], p => { p.piece(rect(-10.6, 0, 4.4, 6.4), { tone: 0.12, dir: 0 }); p.piece(rect(5.6, 0, 4.4, 6.4), { tone: 0.05, dir: 90 }); }, { id: 'cdark' }));
    f.push(put(-3.55, [6.25, 0, 2.3, 5.4], p => door(p, 6.25, 0, 2.3, 5.4, { tone: 0.6 }), { id: 'cdoor', hinge: 8.55 }));
    f.push(put(-2.9, [-7.5, 0, 9.4, 4.7], p => flip(p, 0.15, () => {
      p.piece(rect(-0.9, 0, 7.6, 1.55), { tone: 0.32, dir: 90, puff: 0.12, edge: 0.05 }); folds(p, -1.0, 6.8, 0.02, 1.6, 15, { tone: 0.45 });
      p.piece(poly([[-1.25, 1.55], [-0.75, 2.75], [6.55, 2.75], [7.1, 1.55]]), { tone: 0.7, dir: 0, puff: 0.2, edge: 0.06 });
      p.line(open([[-0.95, 2.15], [6.8, 2.15]]), 0.06); for (const x of [0.4, 2.9, 5.4]) { p.line(open([[x, 1.75], [x, 2.6]]), 0.09, 1, 90); p.line(open([[x - 0.2, 2.32], [x + 0.2, 2.32]]), 0.08, 1, 0); }
      p.piece(blob([[-0.6, 2.72, 1], [-0.3, 3.15], [0.5, 3.35], [1.4, 3.2], [3.2, 3.32], [5.2, 3.05], [6.2, 2.72, 1]]), { tone: 0.9, dir: 4, puff: 0.3, edge: 0.05 });
      p.piece(blob([[-0.45, 2.95], [-0.2, 3.5], [0.35, 3.62], [0.7, 3.25], [0.55, 2.95]]), { tone: 0.06, dir: 20, edge: 0.05 }); // "covered with black gauze"
      p.piece(poly([[1.75, 3.2], [2.4, 3.28], [2.45, 4.1], [1.8, 4.02]]), { tone: 1, dir: 45, puff: 0.08, edge: 0.05 }); p.piece(oval(2.1, 3.72, 0.17), { tone: 0.35, dir: 0, edge: 0.03 }); // "In his hands was put an ikon of the Saviour"
      for (const x of [-1.35, 7.25]) candlestick(p, x, 0, 4.1);
    }), { id: 'cbox' }), { ...flames([[1.65, 4.12, 1.2], [-6.95, 4.12, 1.2]], -2.85), id: 'cflame' });
    f.push(put(-2.5, [1.9, 0, 2.4, 3.4], p => { p.piece(poly([[2.7, 0], [3.15, 0], [3.05, 2.2], [2.8, 2.2]]), { tone: 0.65, dir: 90, puff: 0.1, edge: 0.05 }); p.piece(poly([[2.1, 2.75], [3.8, 2.15], [3.9, 2.45], [2.2, 3.05]]), { tone: 0.95, dir: 160, puff: 0.06, edge: 0.05 }); }, { id: 'cdesk' }), frontFloor('cfloor', 3));
    return f;
  }
  /* Grushenka's drawing-room: "the big, hard, clumsy sofa, with a mahogany back"; "two white down pillows"; "furniture in the fashion of 1820" (VII.3) */
  function parlourFront() {
    const f = [];
    f.push(put(-3.6, FULL, p => {
      paper(p, -13, 0, 26, 12.4, { tone: 0.42, motif: 'flower', dado: 1.7, r: seeded(2) }); window_(p, -0.5, 3.2, 2.2, 3.7, { night: true, panes: [2, 3] }); p.piece(rect(-1.5, 7.5, 4.2, 0.2), { tone: 1, dir: 0, puff: 0.08, edge: 0.05 });
      mirror(p, 3.35, 3.7, 1.6, 2.4); picture(p, -5.0, 5.0, 1.6, 1.9, 1); icon(p, -7.9, 5.6, 1.1, 1.45);
      p.piece(rect(5.95, 0, 2.9, 5.7), { tone: 0.85, dir: 90, puff: 0.12, edge: 0.06 }); p.hole(rect(6.25, 0, 2.3, 5.4));
    }, { id: 'pwall' }), put(-3.98, [5.6, 0, 4.4, 6.4], p => p.piece(rect(5.6, 0, 4.4, 6.4), { tone: 0.05, dir: 90 }), { id: 'pdark' }));
    for (const [id, x, m] of [['pcurL', -1.4, 1], ['pcurR', 2.6, -1]]) f.push(put(-3.5, [Math.min(x, x + m * 2.05), 2.3, 2.05, 5.4], p => folds(p, Math.min(x, x + m * 2.05), Math.max(x, x + m * 2.05), 2.4, 7.6, 6, { tone: 0.62, r: seeded(12 + m) }), { id, hinge: x }));
    f.push(put(-2.95, [-8.0, 0, 7.6, 3.7], p => flip(p, -4.3, () => { sofa(p, -7.5, 0, 6.4, { h: 1.75 }); p.piece(blob([[-7.2, 1.2], [-7.3, 1.9], [-6.5, 2.3], [-5.8, 1.9], [-5.9, 1.2]]), { tone: 1, dir: 35, puff: 0.3, edge: 0.05 }); p.piece(blob([[-7.0, 1.8], [-6.9, 2.5], [-6.1, 2.65], [-5.7, 2.2], [-6.2, 1.8]]), { tone: 1, dir: 10, puff: 0.3, edge: 0.05 }); }), { id: 'psofa' }), put(-2.75, [0, 0, 2.6, 3.4], p => KT.KIT.armchair(p, 1.4, 0, 0.98, -1, 0.4), { id: 'pchair' }));
    f.push(put(-2.55, [1.9, 0, 3.6, 3.2], p => { table(p, 3.7, 0, 2.3, 1.85, { tone: 0.8 }); candlestick(p, 2.95, 1.9, 1.0); }, { id: 'ptable' }), { ...flames([[2.95, 2.92, 1.2]], -2.5), id: 'pflame' });
    f.push(put(-2.52, [3.0, 1.7, 2.0, 1.7], p => { p.piece(blob([[3.5, 1.9, 1], [3.46, 2.45], [3.58, 2.75], [3.58, 3.15, 1], [3.76, 3.15, 1], [3.76, 2.75], [3.88, 2.45], [3.84, 1.9, 1]]), { tone: 0.5, dir: 90, puff: 0.12, edge: 0.04 }); for (const x of [4.1, 4.36, 4.62]) { p.piece(poly([[x - 0.1, 2.42], [x + 0.1, 2.42], [x + 0.06, 2.14], [x - 0.06, 2.14]]), { tone: 1, dir: 90, edge: 0.03 }); p.line(open([[x, 2.14], [x, 1.94]]), 0.035, 1, 90); p.piece(rect(x - 0.08, 1.9, 0.16, 0.04), { tone: 1, dir: 0 }); } }, { id: 'pwine' })); // "a tray with an uncorked bottle and three glasses of champagne"
    const wineGlass = (p, x, y) => { p.piece(poly([[x - 0.12, y + 0.36], [x + 0.12, y + 0.36], [x + 0.07, y], [x - 0.07, y]]), { tone: 1, dir: 90, edge: 0.035 }); p.line(open([[x, y], [x, y - 0.24]]), 0.045, 1, 90); p.piece(rect(x - 0.1, y - 0.28, 0.2, 0.05), { tone: 1, dir: 0 }); };
    f.push(put(-1.7, [-0.5, -0.5, 1, 1], p => { p.piece(poly([[-0.36, -0.16], [0.34, -0.2], [0.36, 0.17], [-0.34, 0.2]]), { tone: 1, dir: 4, edge: 0.04 }); p.line(oval(0, 0, 0.1), 0.04, 0.8); for (const x of [-0.24, 0.24]) p.line(open([[x, -0.08], [x, 0.09]]), 0.04, 0.8); }, { id: 'pnote', self: 0.25 }), put(-1.6, [-0.4, -0.5, 0.8, 1.1], p => wineGlass(p, 0, 0), { id: 'pglass', self: 0.2 }), put(-1.55, [-1.0, 0, 2, 0.6], p => { for (const [x, y, w, a] of [[-0.6, 0.06, 0.2, 20], [-0.28, 0.04, 0.26, 80], [0.05, 0.06, 0.18, 140], [0.36, 0.04, 0.24, 40], [0.66, 0.05, 0.16, 100]]) p.piece(poly([[x - w / 2, y], [x + w / 2, y + 0.02], [x + (a - 80) * 0.002, y + w * 1.15]]), { tone: 1, dir: a, edge: 0.03 }); }, { id: 'pshards', self: 0.25 })); // the twenty-five roubles; the glass she flings on the floor
    f.push(frontFloor('pfloor', 5, 0.5));
    return f;
  }
  KT.FRONT = { cell: ['cwall', 'cdark', 'cbox', 'cflame', 'cdesk'], parlour: ['pwall', 'pdark', 'psofa', 'ptable', 'pchair'] };

  /* "Alyosha, lying face downwards on the ground under a tree" in "the pine copse", dusk; and the drawing-room that comes down in front of it (VII.2-3) */
  function copse() {
    const f = [skyFlat('dusk', { seed: 77 })], r = seeded(21), P2 = KT.KIT.pine;
    f.push(put(-10, [-14, 0, 28, 9], p => { p.piece(rect(-14, 0, 28, 2.5), { tone: 0.55, dir: 0, edge: 0.06 }); for (let i = 0; i < 15; i++) p.piece(rect(-13.8 + i * 1.9, 2.5, 0.9, 0.5), { tone: 0.55, dir: 0, edge: 0.05 }); p.piece(rect(-9.2, 0, 4.6, 3.9), { tone: 0.9, dir: 0, puff: 0.2, edge: 0.06 }); for (let i = 0; i < 4; i++) p.piece(blob([[-8.9 + i * 1.1, 2.9, 1], [-8.9 + i * 1.1, 3.4], [-8.7 + i * 1.1, 3.62], [-8.5 + i * 1.1, 3.4], [-8.5 + i * 1.1, 2.9, 1]]), { tone: 0.1, edge: 0.04 }); for (const [x, w, h] of [[-8.6, 0.9, 1.5], [-6.9, 1.3, 2.1], [-5.2, 0.9, 1.5], [7.4, 0.9, 1.5]]) { if (x > 0) p.piece(rect(x - 0.45, 0, 0.9, 3.9), { tone: 0.9, dir: 0, puff: 0.2, edge: 0.06 }); KT.KIT.dome(p, x, 3.9, w, h, 0.85); } }, { from: 'down', self: 0.3 })); // the monastery behind the trees
    f.push(put(-8.4, [-14, 0, 28, 13], p => { for (const [x, h] of [[-11.6, 11], [-8.2, 12.2], [-4.6, 10.4], [1.4, 12.4], [4.6, 11.2], [8.8, 12.4], [11.8, 10.8]]) P2(p, x, h, r, 0.3); }, { from: 'up' }));
    f.push(put(-6.2, [-14, 0, 28, 13.4], p => { for (const [x, h] of [[-9.8, 13], [6.6, 13.2], [10.6, 12.6]]) P2(p, x, h, r, 0.2); p.piece(blob([[-14, 0, 1], [-14, 0.9, 1], [-7, 0.6], [0, 0.35], [7, 0.55], [14, 0.95, 1], [14, 0, 1]]), { tone: 0.35, dir: 0, puff: 0.3, edge: 0.06 }); for (let i = 0; i < 46; i++) { const x = -13 + r() * 26; p.line(open([[x, 0.2], [x + (r() - 0.5) * 0.5, 0.7 + r() * 0.7]]), 0.05, 0.7, 90); } }, { from: 'left' }));
    f.push(put(-4.5, [-5.2, 0, 3.6, 13], p => { p.piece(blob([[-3.9, 0, 1], [-3.62, 1.2], [-3.55, 13, 1], [-2.75, 13, 1], [-2.7, 1.1], [-2.2, 0.1, 1], [-2.9, 0.25], [-3.3, 0.02, 1]]), { tone: 0.6, dir: 90, puff: 0.35, edge: 0.07 }); for (let i = 0; i < 26; i++) { const y = 0.5 + i * 0.48; p.line(open([[-3.5 + (i % 3) * 0.2, y], [-3.42 + (i % 3) * 0.2, y + 0.4]]), 0.07, 0.2, 90); } p.piece(blob([[-3.9, 0, 1], [-4.6, 0.12], [-5.1, 0.02, 1]]), { tone: 0.5, edge: 0.05 }); }, { from: 'up', id: 'trunk' })); // the tree he leans against
    return { flats: [...f, ...parlourFront()], floor: FL.grass(41) };
  }
  /* The town by day or night: Samsonov's "very large and gloomy" house on the right. */
  function street({ time = 'dusk', snow = false, lamp = true } = {}) {
    const f = [skyFlat(time, { seed: 31, stars: time === 'night' ? 50 : 0 })], glow = [];
    f.push(put(-9.6, [-14, 0, 28, 10.5], p => {
      house(p, -13, 4.6, 3.4, { cols: 2, rows: 1, roof: 1.7, r: seeded(2) }); house(p, -7.6, 4.0, 4.2, { cols: 2, rows: 2, roof: 1.3, stone: true, r: seeded(3) });
      p.piece(rect(-2.4, 0, 1.7, 6.4), { tone: 0.9, dir: 0, puff: 0.5, edge: 0.05 }); p.piece(blob([[-2.2, 6.4, 1], [-2.65, 7.1], [-2.4, 7.8], [-1.55, 9.0, 1], [-0.7, 7.8], [-0.45, 7.1], [-0.9, 6.4, 1]]), { tone: 0.8, dir: 90, puff: 0.6, edge: 0.05 }); p.line(open([[-1.55, 8.9], [-1.55, 9.9]]), 0.1, 1, 90); p.line(open([[-1.85, 9.5], [-1.25, 9.5]]), 0.09, 1, 0);
      for (const y of [4.6]) p.piece(blob([[-1.8, y - 0.6, 1], [-1.8, y + 0.3], [-1.55, y + 0.6], [-1.3, y + 0.3], [-1.3, y - 0.6, 1]]), { tone: 0.05, edge: 0.04 });
      house(p, 0.3, 4.4, 3.2, { cols: 2, rows: 1, roof: 1.5, r: seeded(6) });
    }, { from: 'left', self: 0.12 }));
    f.push(put(-5.6, [2.6, 0, 11, 11.6], p => { glow.push(...house(p, 3.4, 9.6, 8.6, { cols: 4, rows: 3, stone: true, tone: 0.5, roof: 2.2, lit: [5], r: seeded(12) })); door(p, 4.3, 0.2, 1.7, 3.1, { tone: 0.4 }); }, { from: 'right' }));
    f.push(...glowFlat(glow, -5.55).map(q => ({ ...q, from: 'right' })));
    if (lamp) { f.push(put(-3.8, [-6.6, 0, 2.2, 7.2], p => { p.piece(rect(-5.62, 0, 0.2, 5.4), { tone: 0.8, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(poly([[-6.0, 5.4], [-5.05, 5.4], [-4.85, 6.5], [-6.2, 6.5]]), { tone: 0.5, dir: 90, edge: 0.05 }); p.piece(poly([[-6.35, 6.5], [-4.7, 6.5], [-5.52, 7.1]]), { tone: 0.8, dir: 0, edge: 0.05 }); }, { from: 'left' })); f.push(flames([[-5.52, 5.6, 1.8]], -3.75)); }
    f.push(put(-1.2, [-13, 0, 26, 1.5], p => { for (let i = 0; i < 8; i++) { const x = i < 4 ? -12.4 + i * 1.3 : 6.8 + (i - 4) * 1.4; p.piece(blob([[x - 0.24, 0, 1], [x - 0.24, 0.9], [x, 1.15], [x + 0.24, 0.9], [x + 0.24, 0, 1]]), { tone: 0.6, dir: 0, puff: 0.2, edge: 0.05 }); } }, { from: 'down' }));
    return { flats: f, floor: snow ? FL.snow(6) : FL.road(8) };
  }
  /* Grushenka's drawing-room: the "big, hard, clumsy sofa, with a mahogany back" (VII.3) */
  const strandsOf = g => { g.lineWidth = 0.025; g.strokeStyle = '#000'; for (const a of [-0.12, 0, 0.12]) g.stroke(open([[5.12 + a * 0.6, 1.98], [5.12 + a * 1.2, 2.2], [5.12, 2.55]])); };
  function parlour({ sick = false, onion = true } = {}) {
    const f = [];
    f.push(put(-6.4, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.42, motif: 'flower', dado: 1.7, r: seeded(2) }); window_(p, -6.6, 3.4, 2.4, 3.9, { drapes: 0.7 }); door(p, 6.7, 0, 2.1, 5.2, { ajar: true }); mirror(p, 3.9, 4.0, 1.7, 2.5); picture(p, -2.6, 5.2, 1.6, 1.9, 1); icon(p, 0.6, 6.0, 1.05, 1.35); }));
    f.push(put(-4.8, [-4.4, 0, 8.8, 3.6], p => { sofa(p, -3.6, 0, 6.8, { h: 1.75 }); p.piece(blob([[-3.3, 1.2], [-3.4, 1.9], [-2.6, 2.3], [-1.9, 1.9], [-2.0, 1.2]]), { tone: 1, dir: 35, puff: 0.3, edge: 0.05 }); p.piece(blob([[-3.1, 1.8], [-3.0, 2.5], [-2.2, 2.65], [-1.8, 2.2], [-2.3, 1.8]]), { tone: 1, dir: 10, puff: 0.3, edge: 0.05 }); }, { from: 'left' }));
    f.push(put(-2.7, [4.2, 0, 4.4, 4.4], p => { table(p, 6.2, 0, 2.7, 1.9, { tone: 0.75 }); candlestick(p, 5.5, 1.95, 1.1); candlestick(p, 7.0, 1.95, 1.1); if (!sick) { p.piece(blob([[6.05, 1.95, 1], [6.0, 2.6], [6.14, 2.95], [6.14, 3.35, 1], [6.34, 3.35, 1], [6.34, 2.95], [6.48, 2.6], [6.43, 1.95, 1]]), { tone: 0.6, dir: 90, puff: 0.14, edge: 0.04 }); if (onion) { p.piece(blob([[5.02, 1.97], [4.84, 2.18], [4.97, 2.42], [5.12, 2.6, 1], [5.27, 2.42], [5.4, 2.18], [5.22, 1.97]]), { tone: 1, dir: 90, puff: 0.2, edge: 0.05, folds: strandsOf }); for (const a of [-0.13, 0, 0.13]) p.piece(blob([[5.09, 2.52], [5.12 + a, 2.85], [5.12 + a * 2.4, 3.2, 1], [5.16 + a, 2.8]]), { tone: 0.6, dir: 90, edge: 0.03 }); } } }, { from: 'right' }));
    f.push(flames([[5.5, 3.07], [7.0, 3.07]], -2.65));
    f.push(beamTop(8.6, 0.55));
    return { flats: f, floor: FL.wood(5, 0.5) };
  }
  /* Her lodge from the yard: "men were running to and fro with a lantern"; she calls from the bedroom window. (VII.3) */
  /* "In the yard stood a covered cart. Horses were being taken out of the shafts ... Three fresh horses were being led in" (VII.3). The drawing-room hangs in front until she has read the letter. */
  function lodgeYard() {
    const f = [skyFlat('night', { seed: 8, stars: 70 })];
    f.push(put(-9.2, [0, 0, 14, 11], p => { house(p, 1.0, 12.4, 7.8, { cols: 5, rows: 2, stone: true, tone: 0.4, roof: 1.8, r: seeded(5) }); }, { from: 'right', self: 0.1 })); // "a large stone building of two stories, old and very ugly"
    f.push(put(-6.2, [-12.5, 0, 10.6, 9.4], p => {
      logs(p, -12.2, 0, 9.6, 6.5, { size: 0.5, tone: 0.62, r: seeded(9), ends: -2.6 }); p.piece(poly([[-12.5, 6.4], [-1.9, 6.4], [-4.0, 9.0], [-12.5, 9.0]]), { tone: 0.42, dir: 68, puff: 0.2, edge: 0.06 }); for (let i = 0; i < 9; i++) p.line(open([[-12 + i * 1.12, 6.45], [-12.6 + i * 1.12, 8.95]]), 0.05);
      window_(p, -9.0, 2.7, 2.5, 3.0, { shut: false, panes: [1, 1] }); p.piece(rect(-5.5, 0.6, 2.7, 5.3), { tone: 0.85, dir: 90, puff: 0.12, edge: 0.06 }); p.hole(rect(-5.2, 0.6, 2.1, 5.0));
    }, { from: 'left' }), put(-6.7, [-5.8, 0, 3.4, 6.2], p => p.piece(rect(-5.8, 0, 3.4, 6.2), { tone: 0.75, dir: 90 }), { from: 'left', self: 0.3, spot: '#ffcf80', spotK: 0.6 }), put(-6.14, [-5.2, 0.6, 2.1, 5.0], p => door(p, -5.2, 0.6, 2.1, 5.0, { tone: 0.5 }), { from: 'left', id: 'ldoor', hinge: -5.2 }));
    f.push(put(-7.2, [-9.8, 2.0, 4.2, 4.4], p => { paper(p, -9.8, 2, 4.2, 4.4, { tone: 0.8, step: 0.7 }); }, { self: 0.45, spot: '#ffcf80', spotK: 0.7, from: 'left' }));
    f.push(put(-6.1, [-9.6, 2.2, 3.7, 0.7], p => { p.piece(rect(-9.5, 2.3, 3.5, 0.42), { tone: 0.95, dir: 0, puff: 0.1, edge: 0.05 }); }, { from: 'left' }));
    for (const [id, x] of [['caseL', -9.0], ['caseR', -7.75]]) f.push(put(-6.05, [x, 2.7, 1.25, 3.0], p => { p.piece(rect(x, 2.7, 1.25, 3.0), { tone: 0.9, dir: 90, puff: 0.06, edge: 0.05 }); for (let k = 0; k < 2; k++) p.piece(rect(x + 0.14, 2.86 + k * 1.4, 0.97, 1.26), { tone: 0.85, dir: 60, edge: 0.04 }); }, { id, hinge: id === 'caseL' ? -9.0 : -6.5, from: 'left', self: 0.18, spot: '#ffcf80', spotK: 0.5 }));
    f.push(put(-6.0, [-6.2, 0, 4.2, 0.8], p => { for (const [x, y, w] of [[-5.6, 0.4, 2.9], [-5.85, 0.2, 3.4], [-6.1, 0, 3.9]]) p.piece(rect(x, y, w, 0.2), { tone: 0.95, dir: 0, puff: 0.05, edge: 0.05 }); }, { from: 'left' }));
    const q = seeded(3), one = (z, x, tone, id, bow) => put(z, [x - 2.5, 0, 5.0, 4.8], p => horse(p, x, 0, 1.12, { tone, r: q, bow }), { from: 'right', id, hinge: x });
    const cart = carriage(2.6, 1.15, { z: -4.7, tone: 0.55 }); // the tired horse comes out of the shafts, three fresh ones go in, the middle one under the bow
    f.push(...cart.map(n => n.id === 'horse' ? one(-4.95, 6.9, 0.5, 'horse', false) : n), one(-5.5, 7.6, 0.35, 'freshA', false), one(-4.9, 6.9, 0.65, 'freshB', true), one(-4.3, 6.4, 0.85, 'freshC', false));
    return { flats: [...f, ...parlourFront()], floor: FL.road(9) };
  }
  /* Mme Khokhlakova's drawing-room */
  function salon({ night = true, chaise = false, dark = false, portiere = false } = {}) {
    const f = [];
    f.push(put(-6.6, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: dark ? 0.35 : 0.62, motif: 'diamond', dado: 1.2, step: 1.3 }); window_(p, -7.4, 1.9, 2.5, 6.0, { night, panes: [2, 4], drapes: 0.85 }); if (!portiere) window_(p, 5.0, 1.9, 2.5, 6.0, { night, panes: [2, 4], drapes: 0.85 }); mirror(p, -1.15, 4.2, 2.3, 3.3); picture(p, -3.9, 5.0, 1.5, 1.9, 1); picture(p, 2.4, 5.0, 1.7, 1.4, 0); }));
    f.push(put(-6.1, [-2.6, 0, 5.2, 5.0], p => { p.piece(rect(-2.2, 0, 4.4, 3.5), { tone: 1, dir: 0, puff: 0.12, edge: 0.06 }); p.piece(rect(-2.5, 3.45, 5.0, 0.3), { tone: 1, dir: 0, puff: 0.1, edge: 0.05 }); p.piece(blob([[-1.3, 0, 1], [-1.3, 2.0], [0, 2.7], [1.3, 2.0], [1.3, 0, 1]]), { tone: 0.04, edge: 0.05 }); p.piece(blob([[-0.35, 3.75, 1], [-0.42, 4.4], [0, 4.85], [0.42, 4.4], [0.35, 3.75, 1]]), { tone: 0.9, dir: 0, puff: 0.2, edge: 0.05 }); p.piece(oval(0, 4.35, 0.23), { tone: 1, edge: 0.05 }); p.line(open([[0, 4.35], [0, 4.52]]), 0.04); p.line(open([[0, 4.35], [0.12, 4.3]]), 0.04); for (const x of [-1.8, 1.8]) candlestick(p, x, 3.75, 0.95); }));
    f.push(flames([[-1.8, 4.72], [1.8, 4.72]], -6.05));
    f.push(put(-6.0, [-1.0, 0.1, 2, 1.6], p => { for (const [x, h] of [[-0.5, 0.8], [0, 1.15], [0.45, 0.75]]) p.piece(blob([[x - 0.3, 0.2, 1], [x - 0.18, h * 0.6], [x, 0.2 + h, 1], [x + 0.2, h * 0.55], [x + 0.3, 0.2, 1]]), { tone: 1, dir: 90 }); }, { self: 0.95, spot: '#ffb040', spotK: 1 }));
    f.push(put(-4.3, [-9.6, 0, 6.4, 3.6], p => { sofa(p, -9.0, 0, 5.2, { tone: 0.7 }); }, { from: 'left' }));
    if (portiere) { // the next room, behind a curtain; the chairs opposite the sofa, and a table (IV.5)
      f.push(put(-6.4, [4.3, 0, 4.4, 8.4], p => { p.piece(rect(4.7, 0, 3.4, 7.5), { tone: 1, dir: 90, puff: 0.1, edge: 0.07 }); p.piece(rect(5.0, 0, 2.8, 7.2), { tone: 0.04 }); p.piece(rect(4.5, 7.4, 3.8, 0.32), { tone: 1, dir: 0, puff: 0.12, edge: 0.06 }); }), put(-6.3, [4.7, 0, 2.2, 7.5], p => folds(p, 5.0, 6.45, 0.05, 7.25, 6, { tone: 0.72, sway: -0.25 }), { id: 'portL', hinge: 5.0 }), put(-6.28, [6.0, 0, 2.2, 7.5], p => folds(p, 6.35, 7.8, 0.05, 7.25, 6, { tone: 0.72, sway: 0.25, r: seeded(12) }), { id: 'portR', hinge: 7.8 }));
      f.push(put(-3.9, [1.4, 0, 4.4, 3.6], p => { for (const x of [2.2, 4.4]) chair(p, x, 0.02, 1.15); }, { from: 'down' }), put(-3.8, [-4.1, 0, 2.4, 2.6], p => { table(p, -2.9, 0, 1.5, 1.55, { tone: 0.95 }); p.piece(poly([[-3.3, 1.62], [-2.6, 1.62], [-2.55, 1.8], [-3.25, 1.82]]), { tone: 0.6, dir: 0, puff: 0.06, edge: 0.05 }); }, { from: 'down' }));
    } else f.push(put(-3.4, [3.9, 0, 5.6, 4.2], p => { if (chaise) { p.piece(blob([[4.3, 0.75, 1], [4.4, 1.4], [6.6, 1.3], [7.6, 1.7], [8.5, 3.6], [9.1, 3.8], [9.0, 2.4], [8.5, 0.75, 1]]), { tone: 0.75, dir: 20, puff: 0.35, edge: 0.06 }); wheel(p, 5.1, 0.55, 0.55); wheel(p, 8.2, 0.55, 0.55); } else { table(p, 6.6, 0, 2.2, 1.9, { tone: 0.9 }); p.piece(blob([[6.25, 1.95, 1], [6.1, 2.4], [6.35, 2.75], [6.9, 2.75], [7.15, 2.4], [7.0, 1.95, 1]]), { tone: 0.95, dir: 0, puff: 0.2, edge: 0.05 }); const r = seeded(6); for (let i = 0; i < 26; i++) leaf(p, 6.6 + (r() - 0.5) * 0.7, 2.7 + r() * 0.5, 0.45 + r() * 0.35, 0.4 + r() * 2.3, { tone: 0.4 + r() * 0.5 }); } }, { from: 'right' }));
    f.push(put(-1.6, [-1.7, 7.0, 3.4, 4.6], p => { p.line(open([[0, 8.0], [0, 11.6]]), 0.06, 0.9, 90); for (const s of [-1, 1]) for (const [a, b] of [[0.62, 7.7], [1.35, 7.9]]) { p.line(open([[0, 7.45], [s * a * 0.6, 7.3], [s * a, b]]), 0.08, 0.95, 0); p.piece(rect(s * a - 0.05, b, 0.1, 0.32), { tone: 1, dir: 90, edge: 0.03 }); } p.piece(blob([[-0.24, 7.6], [0, 8.05], [0.24, 7.6], [0, 7.15]]), { tone: 1, dir: 0, puff: 0.15, edge: 0.04 }); }));
    f.push(flames([[-1.35, 8.24], [-0.62, 8.04], [0.62, 8.04], [1.35, 8.24]], -1.55, 0.9));
    return { flats: f, floor: FL.wood(7, 0.75) };
  }
  /* The high garden fence, from the garden side (VIII.4) */
  function wall({} = {}) {
    const f = [skyFlat('night', { seed: 19, stars: 60 })];
    f.push(put(-8.6, [-14, 0, 28, 11], p => { const r = seeded(4); house(p, 3.4, 5.6, 4.6, { cols: 3, rows: 1, roof: 2.6, tone: 0.4, r }); tree(p, -9.5, 10.2, { lean: 0.5, r }); tree(p, 11.4, 9.6, { lean: -0.4, r }); }, { from: 'right', self: 0.2 }));
    f.push(put(-4.1, [-13.4, 0, 26.8, 5.6], p => fence(p, -13.4, 13.4, 5.15, { tone: 0.55, w: 0.74, r: seeded(14) }), { from: 'down' }));
    f.push(put(-3.7, [-13, 0, 7, 11], p => { const r = seeded(33); tree(p, -9.6, 10.6, { lean: 0.8, tone: 0.6, r, leaves: 2 }); }, { from: 'left' }));
    f.push(put(-0.9, [-12.6, -0.6, 25, 3.2], p => { const r = seeded(63); for (let i = 0; i < 260; i++) { const x = -12.6 + r() * 25, e = Math.abs(x) / 12; leaf(p, x, -0.55 + r() * 0.3, 0.5 + r() * 0.5 + e * 1.1, 1.57 + (r() - 0.5) * 1.3, { tone: 0.2 + r() * 0.35 }); } }, { from: 'down' }));
    return { flats: f, floor: FL.grass(15) };
  }
  /* His room as Marfa saw it from the window: "a candle alight", the torn envelope, the "narrow pink ribbon" (VIII.8, IX.2) */
  function bedroom({} = {}) {
    const f = [skyFlat('night', { seed: 3, stars: 40 })];
    f.push(put(-8.6, [-9, 0, 9, 8.6], p => { const r = seeded(44); tree(p, -6.4, 8.4, { lean: 0.5, r, leaves: 1 }); tree(p, -3.2, 7.4, { lean: -0.4, r, leaves: 1 }); }, { self: 0.25, from: 'left' }));
    f.push(put(-6.6, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.55, motif: 'diamond', dado: 1.4 }); window_(p, -6.6, 2.7, 3.6, 4.5, { shut: false }); for (const s of [-1, 1]) { const a = s < 0 ? -6.6 : -3.0, b = a + s * 1.3; p.piece(poly([[a, 2.7], [b, 2.4], [b, 7.5], [a, 7.2]]), { tone: 0.75, dir: 90, edge: 0.06 }); for (const y of [4.1, 5.6]) p.line(open([[a, y], [b, y]]), 0.09); } icon(p, 4.6, 5.2, 1.9, 2.6); icon(p, 6.8, 5.9, 1.0, 1.4, { child: false }); mirror(p, -1.2, 4.1, 1.3, 2.0); }));
    f.push(put(-5.4, [1.6, 0, 8.6, 5.4], p => { const r = seeded(7); for (let i = 0; i < 6; i++) { const x = 2.0 + i * 1.3, o = i % 2 ? 0.2 : 0; p.piece(poly([[x, 0], [x + 1.27, 0], [x + 1.27, 4.7 + 0.2 - o], [x, 4.7 + o]]), { tone: i % 2 ? 0.55 : 0.9, dir: i % 2 ? 70 : 100, puff: 0.1, edge: 0.05 }); for (let k = 0; k < 3; k++) leaf(p, x + 0.3 + r() * 0.4, 1.0 + k * 1.3, 0.6, 0.6 + r() * 1.8, { tone: 0.12 }); } }, { spot: '#e0473c', spotK: 0.9, from: 'right' }));
    f.push(put(-4.4, [-1.7, 0, 3.6, 4.0], p => { table(p, 0.1, 0, 2.6, 2.05, { tone: 0.9 }); candlestick(p, 0.5, 2.12, 0.85); p.piece(blob([[-0.75, 2.1, 1], [-0.8, 2.5], [-0.66, 2.75], [-0.66, 3.1, 1], [-0.48, 3.1, 1], [-0.48, 2.75], [-0.34, 2.5], [-0.4, 2.1, 1]]), { tone: 0.55, dir: 90, puff: 0.12, edge: 0.04 }); }));
    f.push(flames([[0.5, 2.98, 1.1]], -4.35));
    f.push(put(-1.7, [3.6, 0, 2.6, 1.5], p => { p.piece(poly([[4.0, 0.12], [5.5, 0.02], [5.62, 0.62], [4.12, 0.74]]), { tone: 1, dir: 4, edge: 0.05 }); p.piece(poly([[4.1, 0.6], [4.36, 1.12], [4.58, 0.78], [4.86, 1.2], [5.08, 0.74], [5.36, 1.0], [5.62, 0.52]]), { tone: 0.75, dir: 70, edge: 0.05 }); for (const [x, y] of [[4.35, 0.34], [4.8, 0.3], [5.25, 0.27]]) p.piece(oval(x, y, 0.1, 0.08), { tone: 0.06, edge: 0.03 }); }, { from: 'down', self: 0.62, id: 'envelope' }));
    f.push(put(-1.4, [2.2, 0, 2.6, 0.9], p => { p.line(open([[2.4, 0.12], [2.75, 0.42], [3.0, 0.14], [3.35, 0.36], [3.6, 0.1], [3.95, 0.3], [4.3, 0.1]]), 0.11, 1, 20); }, { from: 'down', spot: '#ff8fa8', spotK: 1, self: 0.4, id: 'ribbon' }));
    f.push(beamTop(8.6, 0.5));
    return { flats: f, floor: FL.wood(12, 0.6) };
  }
  /* Perhotin "used to buy pistols, revolvers, daggers, hang them on his wall and show them to acquaintances" (VIII.3) */
  function armoury({} = {}) {
    const f = [];
    f.push(put(-6.3, FULL, p => {
      paper(p, -13, 0, 26, 12.4, { tone: 0.45, motif: 'stripe', dado: 1.6 });
      p.piece(rect(-2.7, 3.5, 6.6, 4.5), { tone: 0.35, dir: 30, puff: 0.1, edge: 0.06 }); for (let i = 0; i < 9; i++) p.cut(blob([[-2.3 + i * 0.73, 3.8], [-2.0 + i * 0.73, 4.05], [-2.3 + i * 0.73, 4.3], [-2.6 + i * 0.73, 4.05]]), { tone: 0.8, dir: 45 });
      const sabre = (x, y, a, L) => { const c = Math.cos(a), s = Math.sin(a), q = (u, v, k) => [x + u * c - v * s, y + u * s + v * c, k]; p.piece(blob([q(-L, -0.35, 1), q(-L * 0.4, 0.02), q(L * 0.6, 0.1), q(L * 0.6, -0.05), q(-L * 0.4, -0.12)]), { tone: 1, dir: a * 57, edge: 0.04 }); p.piece(blob([q(L * 0.58, 0.22), q(L * 0.7, 0.22), q(L * 0.72, -0.2), q(L * 0.58, -0.2)]), { tone: 1, dir: 0, edge: 0.04 }); p.piece(rect(...q(L * 0.7, -0.06).slice(0, 2), 0.01, 0.01), {}); p.piece(poly([q(L * 0.7, 0.08), q(L * 0.98, 0.04), q(L * 0.98, -0.12), q(L * 0.7, -0.06)]), { tone: 0.6, dir: 0, edge: 0.04 }); };
      sabre(0.6, 6.5, 0.62, 1.9); sabre(0.6, 6.5, 2.52, 1.9);
      const pistol = (x, y, m, k = 1) => { const q = (u, v, z) => [x + u * m * k, y + v * k, z]; p.piece(poly([q(-0.2, 0.1), q(1.35, 0.1), q(1.35, -0.08), q(-0.2, -0.12)]), { tone: 1, dir: 0, edge: 0.04 }); p.piece(blob([q(-0.15, 0.12, 1), q(-0.5, 0.02), q(-0.72, -0.55), q(-0.5, -0.6), q(-0.25, -0.18), q(0.15, -0.14, 1)]), { tone: 0.65, dir: 40, puff: 0.1, edge: 0.04 }); p.line(oval(...q(0.05, -0.24).slice(0, 2), 0.12 * k), 0.05, 1, 0); };
      pistol(-1.3, 5.4, 1); pistol(2.6, 5.4, -1); pistol(-1.5, 7.3, 1, 0.8); pistol(2.8, 7.3, -1, 0.8);
      for (const x of [-0.2, 0.6, 1.4]) { p.piece(poly([[x - 0.09, 4.95], [x + 0.09, 4.95], [x, 3.9]]), { tone: 1, dir: 90, edge: 0.03 }); p.piece(rect(x - 0.22, 4.92, 0.44, 0.1), { tone: 1, dir: 0, edge: 0.03 }); p.piece(rect(x - 0.05, 5.0, 0.1, 0.35), { tone: 0.7, dir: 90, edge: 0.03 }); }
      window_(p, 6.2, 3.4, 2.3, 4.0, { drapes: 0.6 }); door(p, -8.8, 0, 2.1, 5.2, { ajar: true });
    }));
    f.push(put(-3.9, [-6.0, 0, 3.4, 5.6], p => { p.piece(rect(-5.5, 0, 2.3, 2.1), { tone: 0.6, dir: 90, puff: 0.12, edge: 0.05 }); p.piece(rect(-5.65, 2.05, 2.6, 0.18), { tone: 1, dir: 0, edge: 0.04 }); p.piece(blob([[-5.2, 2.75], [-4.35, 2.85], [-3.5, 2.75], [-3.85, 2.25], [-4.85, 2.25]]), { tone: 1, dir: 0, puff: 0.2, edge: 0.05 }); mirror(p, -5.0, 3.4, 1.3, 1.5); }, { from: 'left' }));
    f.push(put(-3.0, [4.4, 0, 4.4, 4.8], p => { table(p, 6.4, 0, 3.0, 2.0, { tone: 0.7 }); p.piece(blob([[6.0, 2.05, 1], [5.9, 2.35], [6.18, 2.65], [6.1, 3.2], [6.7, 3.2], [6.62, 2.65], [6.9, 2.35], [6.8, 2.05, 1]]), { tone: 0.9, dir: 0, puff: 0.14, edge: 0.04 }); }, { from: 'right' }));
    f.push(put(-2.95, [5.4, 3.1, 2.1, 1.5], p => { p.piece(poly([[5.7, 3.2], [7.1, 3.2], [6.8, 4.2], [6.0, 4.2]]), { tone: 1, dir: 90, edge: 0.04 }); }, { self: 0.95, spot: '#ffd070', spotK: 0.9, from: 'right' }));
    f.push(beamTop(8.7, 0.5));
    return { flats: f, floor: FL.wood(9, 0.6) };
  }
  /* The road to Mokroye: everything runs past except the troika. */
  function troika({} = {}) {
    const f = [skyFlat('night', { seed: 27, stars: 130 })];
    f.push(put(-10.6, [-18, 0, 56, 4.6], p => { const r = seeded(6); for (const o of [0, 20, 40]) { p.piece(blob([[-18 + o - 0.5, 0, 1], [-18 + o - 0.5, 1.6, 1], [-14 + o, 2.3], [-9 + o, 1.5], [-3 + o, 2.2], [2.3 + o, 1.6, 1], [2.3 + o, 0, 1]]), { tone: 0.45, dir: 4, puff: 0.5, edge: 0.05 }); const q = seeded(12); for (let i = 0; i < 26; i++) { const x = -17.6 + o + i * 0.76, h = 1.6 + q() * 1.6; p.piece(poly([[x - 0.42, 1.3], [x, 1.5 + h], [x + 0.42, 1.3]]), { tone: 0.24, dir: 80, edge: 0.04 }); } } }, { self: 0.3, drift: { v: -1.5, every: 20 }, from: 'left', ppu: 36 }));
    f.push(put(-6.4, [-16, 0, 48, 9.6], p => { for (const o of [0, 16, 32]) { const r = seeded(23); for (const [x, h, l] of [[-14.6, 8.6, 0.3], [-9.8, 7.4, -0.3], [-6.2, 9.0, 0.4], [-2.6, 7.8, 0.2]]) tree(p, x + o, h, { lean: l, birch: true, tone: 0.5, r }); } }, { self: 0.12, drift: { v: -7, every: 16 }, from: 'left', ppu: 42 }));
    const jog = (rate, up, phase, tip) => ({ rate, up, phase, tip });
    f.push(put(-4.0, [0.4, 0, 9.6, 6.6], p => horse(p, 5.55, 0.75, 1.36, { gallop: true, tone: 0.85, phase: 2 }), { jog: jog(7.2, 0.2, 1.2, 0.02), from: 'right' }));
    f.push(put(-3.4, [0.0, 0, 9.4, 6.6], p => horse(p, 4.6, 0.3, 1.46, { gallop: true, tone: 0.5, phase: 0.6, bow: true }), { jog: jog(7.2, 0.16, 0, 0.015), from: 'right' }));
    f.push(put(-2.9, [-0.4, 0, 9.4, 6.4], p => horse(p, 3.3, -0.05, 1.46, { gallop: true, tone: 0.9, phase: -0.8 }), { jog: jog(7.2, 0.2, 2.1, 0.02), from: 'right' }));
    f.push(put(-3.7, [-8.6, 0.6, 7.4, 3.2], p => { p.piece(blob([[-8.2, 1.3, 1], [-8.45, 2.9, 1], [-2.0, 2.5, 1], [-1.5, 1.3, 1]]), { tone: 0.3, dir: 90, edge: 0.05 }); }, { jog: jog(9, 0.1, 0, 0.012), from: 'left' }));
    f.push(put(-2.75, [-8.8, 0, 11.5, 3.6], p => { p.piece(blob([[-8.3, 1.05, 1], [-8.6, 2.5, 1], [-7.9, 2.35], [-5, 2.0], [-2.1, 2.1, 1], [-1.4, 1.1, 1], [-5, 0.95]]), { tone: 0.75, dir: 6, puff: 0.3, edge: 0.06 }); for (const x of [-7.4, -6.2, -5.0, -3.8, -2.7]) p.line(open([[x, 1.05], [x - 0.1, 2.15]]), 0.06); wheel(p, -6.9, 0.85, 0.85); wheel(p, -2.8, 0.85, 0.85); p.line(open([[-1.6, 1.35], [2.4, 1.9]]), 0.14, 0.9, 8); const r = seeded(2); for (let i = 0; i < 40; i++) leaf(p, -7.8 + r() * 4.8, 2.0 + r() * 0.35, 0.5 + r() * 0.5, r() * 3.1, { tone: 0.75 }); }, { jog: jog(9, 0.1, 0, 0.012), from: 'left' }));
    f.push(put(-0.6, [-20, -0.8, 60, 2.6], p => { for (const o of [0, 20, 40]) { const r = seeded(51); for (let i = 0; i < 130; i++) { const x = -20 + o + r() * 20; leaf(p, x, -0.75 + r() * 0.35, 0.7 + r() * 1.0, 1.75 + r() * 0.8, { tone: 0.25 + r() * 0.4 }); } } }, { drift: { v: -16, every: 20 }, from: 'down', ppu: 34 }));
    return { flats: f, floor: FL.road(17) };
  }

  /* =====================================================================  Mokroye  ===================================================================== */
  /* The guests' room: sofa, round table, and "divided in two by cotton curtains, behind which was a huge bed" (VIII.7-8) */
  function inn({ law = false, dawn = false, shut = true, board = true, seat = null } = {}) {
    const f = [];
    f.push(put(-6.6, FULL, p => {
      logs(p, -13, 0, 26, 12.4, { size: 0.62, tone: 0.42, r: seeded(16) }); window_(p, -8.4, 3.6, 2.2, 2.9, { night: !dawn, panes: [2, 3], drapes: 0.75 }); icon(p, -4.7, 6.0, 1.2, 1.6); picture(p, -2.4, 5.4, 1.5, 1.2); picture(p, -0.4, 5.6, 1.1, 1.4, 1); door(p, 1.5, 0, 2.1, 5.0, { ajar: true });
    }));
    f.push(put(-6.2, [4.4, 0, 8.6, 7.4], p => { bed(p, 5.2, 0, 6.4, { pillows: 4 }); }, { from: 'right' }));
    f.push(put(-5.2, [4.2, 0, 8.8, 9.2], p => { if (shut) curtain(p, 4.6, 12.6, 0.1, 8.0, { tone: 0.72, seed: 3 }); else { curtain(p, 4.5, 6.4, 0.1, 8.0, { tone: 0.75, seed: 3, n: 6, sway: -0.3 }); curtain(p, 10.4, 12.7, 0.1, 8.0, { tone: 0.75, seed: 9, n: 6, sway: 0.3 }); } }, { from: 'up' }));
    if (!law) f.push(put(-4.9, [-8.6, 0, 6.2, 3.8], p => sofa(p, -8.0, 0, 5.0, { tone: 0.45 }), { from: 'left' }));
    if (seat) f.push(put(seat[1], [seat[0] - 1, 0, 2, 2.9], p => chair(p, seat[0], 0, 1.05), { from: 'down' }));
    if (board) f.push(put(-2.9, [-6.4, 0, 6.6, 4.6], p => { table(p, -3.2, 0, law ? 5.2 : 4.0, 2.0, { tone: law ? 0.35 : 0.85 }); candlestick(p, -3.9, 2.05, 1.0); candlestick(p, -2.3, 2.05, 1.0); if (law) { for (const [x, a] of [[-5.1, 0.1], [-4.7, -0.12], [-1.4, 0.08]]) p.piece(poly([[x - 0.45, 2.07], [x + 0.45, 2.07], [x + 0.42 + a, 2.2], [x - 0.42 + a, 2.24]]), { tone: 1, dir: 0, edge: 0.04 }); p.piece(blob([[-3.3, 2.05, 1], [-3.35, 2.35], [-2.95, 2.35], [-2.9, 2.05, 1]]), { tone: 0.2, puff: 0.1, edge: 0.04 }); } else { for (const x of [-4.6, -1.6]) p.piece(poly([[x - 0.16, 2.08], [x + 0.16, 2.08], [x + 0.21, 2.55], [x - 0.21, 2.55]]), { tone: 0.95, dir: 90, edge: 0.04 }); p.piece(blob([[-3.25, 2.08, 1], [-3.3, 2.7], [-3.16, 3.05], [-3.16, 3.4, 1], [-2.98, 3.4, 1], [-2.98, 3.05], [-2.84, 2.7], [-2.9, 2.08, 1]]), { tone: 0.55, dir: 90, puff: 0.13, edge: 0.04 }); for (let i = 0; i < 6; i++) p.piece(poly([[-4.3 + i * 0.32, 2.07], [-4.02 + i * 0.32, 2.07], [-3.95 + i * 0.32, 2.15], [-4.23 + i * 0.32, 2.15]]), { tone: 1, dir: 0, edge: 0.03 }); } }, { from: 'down' }));
    if (board) f.push(flames([[-3.9, 3.07], [-2.3, 3.07]], -2.85));
    f.push(beamTop(8.5, 0.5));
    return { flats: f, floor: FL.wood(18, 0.5) };
  }
  /* The next room: girls, a fiddle and a zither, "two girls dressed up as bears" (VIII.8) */
  function dance({} = {}) {
    const f = [];
    f.push(put(-7, FULL, p => { logs(p, -13, 0, 26, 12.4, { size: 0.62, tone: 0.46, r: seeded(22) }); window_(p, -9.4, 3.8, 1.9, 2.6); window_(p, 7.4, 3.8, 1.9, 2.6); icon(p, 5.3, 6.1, 1.2, 1.6); for (let i = 0; i < 9; i++) { const x = -6.6 + i * 1.25; p.piece(blob([[x, 8.4, 1], [x + 0.62, 7.75], [x + 1.25, 8.4, 1], [x + 0.62, 8.05]]), { tone: 0.95, dir: 30, edge: 0.04 }); } }));
    f.push(put(-6.2, [-7.6, 0, 7.4, 5.6], p => { // the band on a bench
      p.piece(rect(-7.2, 0.95, 6.4, 0.25), { tone: 0.8, dir: 0, edge: 0.05 }); for (const x of [-6.8, -1.4]) p.piece(rect(x, 0, 0.22, 1), { tone: 0.6, dir: 90, edge: 0.04 });
      for (const [x, h, k] of [[-6.0, 0, 0], [-4.1, 0.2, 1], [-2.2, -0.1, 2]]) {
        p.piece(blob([[x - 0.7, 0, 1], [x - 0.75, 1.2], [x - 0.62, 2.6 + h], [x - 0.2, 3.25 + h], [x + 0.35, 3.15 + h], [x + 0.72, 2.4 + h], [x + 0.95, 1.3], [x + 1.3, 1.15], [x + 1.3, 0, 1], [x + 0.95, 0, 1], [x + 0.7, 0.9], [x + 0.2, 0.9], [x + 0.1, 0, 1]]), { tone: 0.5, dir: 80, puff: 0.35, edge: 0.06 });
        p.piece(blob([[x - 0.35, 3.2 + h], [x - 0.42, 3.75 + h], [x, 4.15 + h], [x + 0.42, 3.8 + h], [x + 0.48, 3.45 + h], [x + 0.2, 3.1 + h]]), { tone: 0.95, dir: 20, puff: 0.25, edge: 0.05 }); p.piece(blob([[x - 0.5, 3.75 + h], [x - 0.3, 4.3 + h], [x + 0.35, 4.3 + h], [x + 0.5, 3.92 + h], [x, 3.95 + h]]), { tone: 0.3, dir: 10, puff: 0.12, edge: 0.05 }); p.piece(blob([[x + 0.1, 3.42 + h], [x + 0.5, 3.5 + h], [x + 0.42, 2.9 + h, 1], [x + 0.1, 3.05 + h]]), { tone: 0.5, dir: 100, edge: 0.04 }); p.cut(oval(x + 0.26, 3.72 + h, 0.05), { tone: 0 });
        if (k === 1) { p.piece(poly([[x - 0.6, 1.75], [x + 1.25, 1.55], [x + 1.3, 1.85], [x - 0.4, 2.15]]), { tone: 1, dir: 90, edge: 0.05 }); for (let i = 0; i < 6; i++) p.line(open([[x - 0.4, 1.86 + i * 0.03], [x + 1.2, 1.64 + i * 0.03]]), 0.02); }
        else { p.piece(blob([[x + 0.2, 2.95 + h], [x + 0.75, 3.1 + h], [x + 0.9, 2.9 + h], [x + 1.25, 2.95 + h], [x + 1.35, 2.62 + h], [x + 0.9, 2.6 + h], [x + 0.75, 2.5 + h], [x + 0.25, 2.62 + h]]), { tone: 0.95, dir: 10, puff: 0.1, edge: 0.05 }); p.line(open([[x + 1.3, 2.78 + h], [x + 2.0, 2.95 + h]]), 0.09, 0.95, 0); p.line(open([[x + 0.3, 2.1 + h], [x + 1.3, 3.6 + h]]), 0.05, 1, 60); }
      }
    }, { from: 'left' }));
    f.push(put(-4.6, [4.2, 0, 8.8, 9.2], p => { curtain(p, 4.6, 6.8, 0.1, 8.0, { tone: 0.8, seed: 3, n: 6, sway: -0.35 }); curtain(p, 10.6, 12.8, 0.1, 8.0, { tone: 0.8, seed: 9, n: 6, sway: 0.3 }); }, { from: 'up' }));
    f.push(put(-3.6, [3.6, 0, 3.6, 4.2], p => { p.piece(blob([[4.0, 0.6, 1], [3.9, 2.9], [4.4, 3.8], [5.9, 3.8], [6.4, 2.9], [6.3, 0.6, 1]]), { tone: 0.6, dir: 90, puff: 0.3, edge: 0.06 }); for (const x of [4.05, 6.0]) p.piece(rect(x, 0, 0.22, 0.7), { tone: 0.7, dir: 90, edge: 0.04 }); p.piece(blob([[3.8, 0.8], [3.9, 1.35], [5.15, 1.5], [6.4, 1.35], [6.5, 0.8], [5.15, 0.7]]), { tone: 0.7, dir: 0, puff: 0.25, edge: 0.05 }); }, { from: 'right' }));
    f.push(put(-1.7, [-2.6, 6.4, 5.2, 5.2], p => { p.line(open([[0, 8.2], [0, 11.6]]), 0.07, 0.9, 90); p.piece(blob([[-2.0, 7.35], [0, 6.95], [2.0, 7.35], [0, 7.6]]), { tone: 0.9, dir: 0, puff: 0.1, edge: 0.05 }); for (const x of [-1.8, 1.8]) p.line(open([[x, 7.35], [0, 8.6]]), 0.05, 0.9, 40); for (const x of [-1.7, -0.6, 0.6, 1.7]) p.piece(rect(x - 0.07, 7.35, 0.14, 0.4), { tone: 1, dir: 90, edge: 0.03 }); }));
    f.push(flames([[-1.7, 7.76], [-0.6, 7.76], [0.6, 7.76], [1.7, 7.76]], -1.65));
    f.push(beamTop(8.9, 0.5));
    return { flats: f, floor: FL.wood(25, 0.6) };
  }
  /* The servants' lodge: "the other side of the partition ... not three paces from our bed" (XI.6) */
  function lodge({} = {}) {
    const f = [];
    f.push(put(-6.2, FULL, p => { logs(p, -13, 0, 26, 12.4, { size: 0.58, tone: 0.42, r: seeded(28) }); window_(p, -7.2, 3.8, 1.8, 2.3); icon(p, -3.9, 5.6, 1.1, 1.5); door(p, 6.0, 0, 2.2, 5.2, { ajar: true }); stove(p, 2.5, 0, 2.5, 5.2); }));
    f.push(put(-4.4, [-8.6, 0, 7.4, 3.4], p => bed(p, -7.9, 0, 6.2, { pillows: 2 }), { from: 'left' }));
    f.push(put(-3.6, [-0.9, 0, 1.6, 7.6], p => { boards(p, -0.6, 0, 1.0, 7.2, { n: 2, vertical: true, dir: 90, tone: 0.6 }); p.piece(rect(-0.75, 7.1, 1.3, 0.25), { tone: 0.9, dir: 0, edge: 0.05 }); }, { from: 'up' }));
    f.push(beamTop(8.4, 0.4));
    return { flats: f, floor: FL.wood(30, 0.45) };
  }
  /* A railway carriage at daybreak, the fields and the first Moscow churches going by. */
  function train({} = {}) {
    const f = [skyFlat('dawn', { seed: 41 })];
    f.push(put(-11.4, [-16, 2, 32, 11], p => { p.piece(rect(-16, 2, 32, 11), { tone: 0.1, dir: 0 }); const r = seeded(6); for (let i = 0; i < 60; i++) p.piece(oval(-15 + r() * 30, 4 + r() * 6.5, 0.03 + r() * 0.05), { tone: 1 }); }, { id: 'dark', self: 0.12, from: 'up', ppu: 40 })); // he has been thinking all night
    f.push(put(-10.4, [-18, 0, 72, 7.6], p => { for (const o of [0, 24, 48]) { const r = seeded(16); p.piece(blob([[-18 + o - 0.4, 0, 1], [-18 + o - 0.4, 3.4, 1], [-12 + o, 3.9], [-4 + o, 3.2], [6.4 + o, 3.4, 1], [6.4 + o, 0, 1]]), { tone: 0.2, dir: 2, puff: 0.5, edge: 0.05 }); for (let i = 0; i < 20; i++) { const x = -17.5 + o + i * 1.18, h = 1.1 + r() * 1.7; p.piece(poly([[x - 0.42, 3.3], [x, 3.3 + h], [x + 0.42, 3.3]]), { tone: 0.12 + r() * 0.14, dir: 90, edge: 0.04 }); } } }, { id: 'fields', self: 0.12, drift: { v: -3.4, every: 24 }, from: 'left', ppu: 28 }));
    f.push(put(-10, [-18, 0, 72, 7.6], p => { for (const o of [0, 24, 48]) { const r = seeded(10); p.piece(blob([[-18 + o - 0.4, 0, 1], [-18 + o - 0.4, 2.9, 1], [-12 + o, 3.2], [-4 + o, 2.8], [6.4 + o, 2.9, 1], [6.4 + o, 0, 1]]), { tone: 0.55, dir: 2, puff: 0.5, edge: 0.05 }); for (let i = 0; i < 16; i++) { const x = -17.5 + o + i * 1.48, h = 0.7 + r() * 0.8; p.piece(poly([[x - 0.5, 2.8], [x - 0.5, 2.8 + h], [x, 3.2 + h], [x + 0.5, 2.8 + h], [x + 0.5, 2.8]]), { tone: 0.25 + r() * 0.2, dir: 0, edge: 0.04 }); if (i % 4 === 1) { p.piece(rect(x + 0.5, 2.8, 0.5, 1.9), { tone: 0.35, dir: 0, edge: 0.04 }); p.piece(blob([[x + 0.5, 4.7, 1], [x + 0.36, 5.05], [x + 0.75, 5.75, 1], [x + 1.14, 5.05], [x + 1.0, 4.7, 1]]), { tone: 0.5, dir: 90, puff: 0.2, edge: 0.04 }); } } } }, { id: 'moscow', self: 0.3, drift: { v: -2.6, every: 24 }, from: 'left', ppu: 28 }));
    f.push(put(-7.8, [-14, 0, 42, 9], p => { for (const o of [0, 14, 28]) { p.piece(rect(-9 + o, 0, 0.24, 8.4), { tone: 0.5, dir: 90, edge: 0.05 }); p.piece(rect(-9.6 + o, 7.5, 1.4, 0.16), { tone: 0.6, dir: 0, edge: 0.04 }); for (const y of [7.7]) p.line(open([[-14 + o, y - 0.3], [-9 + o, y], [-2 + o, y - 0.5], [0.1 + o, y - 0.3]]), 0.035, 0.8, 0); } }, { drift: { v: -11, every: 14 }, self: 0.2, from: 'left', ppu: 44 }));
    f.push(put(-5.6, FULL, p => { boards(p, -13, 0, 26, 12.4, { n: 30, vertical: true, dir: 90, tone: 0.46, r: seeded(2) }); for (const x of [-6.2, 0.5]) { p.piece(rect(x - 0.35, 3.2, 5.8, 4.6), { tone: 0.85, dir: 0, puff: 0.12, edge: 0.07 }); p.hole(rect(x, 3.55, 5.1, 3.9)); } p.piece(rect(-13, 2.7, 26, 0.35), { tone: 0.85, dir: 0, puff: 0.1, edge: 0.05 }); p.piece(rect(-13, 8.7, 26, 0.5), { tone: 0.8, dir: 0, puff: 0.18, edge: 0.05 }); }));
    f.push(put(-4.4, [-8, 0, 15.8, 4.6], p => { for (const [x, m] of [[-7.4, 1], [7.2, -1]]) { p.piece(blob([[x, 0, 1], [x, 4.3], [x + m * 0.5, 4.45], [x + m * 0.8, 4.1], [x + m * 0.75, 1.24], [x + m * 3.0, 1.24], [x + m * 3.1, 0.8], [x + m * 2.9, 0, 1]]), { tone: 0.6, dir: 90, puff: 0.3, edge: 0.06 }); for (const y of [2.4, 3.2]) p.cut(oval(x + m * 0.42, y, 0.07), { tone: 1 }); } }, { from: 'down' }));
    f.push(put(-1.4, [-1, 7.0, 2, 4.6], p => { p.line(open([[0, 8.3], [0, 11.6]]), 0.07, 0.9, 90); p.piece(poly([[-0.42, 7.45], [0.42, 7.45], [0.3, 8.3], [-0.3, 8.3]]), { tone: 0.9, dir: 90, edge: 0.05 }); }));
    f.push(flames([[0, 7.6, 1.1]], -1.35));
    return { flats: f, floor: FL.wood(33, 0.4) };
  }
  /* Mitya's dream: "the huts were burnt down, there were only the charred beams sticking up" (IX.8) */
  function steppe({} = {}) {
    const f = [skyFlat('storm', { seed: 50 })];
    f.push(put(-9.4, [-14, 0, 28, 6.8], p => {
      const r = seeded(18); p.piece(blob([[-14, 0, 1], [-14, 1.4, 1], [-7, 1.8], [0, 1.3], [7, 1.7], [14, 1.3, 1], [14, 0, 1]]), { tone: 0.95, dir: 3, puff: 0.6, edge: 0.05 });
      for (const [x, s] of [[-10.5, 1], [-6.4, 0.8], [3.4, 0.9], [7.6, 1.15], [11.6, 0.8]]) { p.piece(rect(x, 1.2, 0.7 * s, 3.9 * s), { tone: 0.4, dir: 0, puff: 0.2, edge: 0.06 }); p.piece(rect(x - 0.1, 1.2 + 3.9 * s, 0.9 * s, 0.25), { tone: 0.5, dir: 0, edge: 0.05 }); for (let i = 0; i < 7; i++) { const a = x - 1.6 * s + i * 0.62 * s, h = (0.9 + r() * 2.1) * s; p.piece(poly([[a, 1.2], [a + 0.2, 1.2], [a + 0.26 + (r() - 0.5) * 0.7, 1.2 + h], [a + 0.08 + (r() - 0.5) * 0.7, 1.35 + h]]), { tone: 0.06, dir: 90, edge: 0.05 }); } p.piece(poly([[x - 1.8 * s, 1.5], [x + 2.4 * s, 2.5 * s], [x + 2.45 * s, 2.75 * s], [x - 1.8 * s, 1.75]]), { tone: 0.07, dir: 10, edge: 0.05 }); }
    }, { self: 0.3, from: 'down' }));
    f.push(put(-7.0, [-13, 0, 20, 5.6], p => { // the row of women
      for (let i = 0; i < 9; i++) { const x = -11.6 + i * 1.5, h = 2.9 + (i * 37 % 10) * 0.06; p.piece(blob([[x - 0.6, 0.3, 1], [x - 0.5, 1.6], [x - 0.36, h * 0.72], [x, h * 0.8], [x + 0.36, h * 0.72], [x + 0.52, 1.6], [x + 0.62, 0.3, 1]]), { tone: 0.35, dir: 88, puff: 0.3, edge: 0.06 }); p.piece(blob([[x - 0.34, h * 0.76], [x - 0.36, h], [x, h * 1.13], [x + 0.36, h], [x + 0.34, h * 0.76], [x, h * 0.7]]), { tone: 0.55, dir: 120, puff: 0.2, edge: 0.05 }); p.piece(oval(x + 0.06, h * 0.93, 0.2, 0.25), { tone: 0.95, dir: 20, puff: 0.1, edge: 0.04 }); for (const e of [-0.03, 0.13]) p.cut(oval(x + e, h * 0.95, 0.03), { tone: 0 }); p.line(open([[x, h * 0.87], [x + 0.1, h * 0.865]]), 0.025); }
    }, { from: 'left', self: 0.12 }));
    f.push(put(-1.5, [-7.4, 0, 9.6, 3.2], p => { p.g.translate(2.8, 0); // the chest he fell asleep on, and the pillow somebody put there
      p.piece(rect(-9.4, 0, 7.6, 1.5), { tone: 0.55, dir: 0, puff: 0.14, edge: 0.06 }); p.piece(rect(-9.55, 1.4, 7.9, 0.24), { tone: 0.8, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [-8.6, -5.6, -2.8]) p.piece(rect(x, 0.05, 0.28, 1.5), { tone: 0.95, dir: 90, edge: 0.04 }); p.piece(rect(-5.85, 0.7, 0.8, 0.6), { tone: 1, dir: 0, puff: 0.06, edge: 0.04 }); p.cut(oval(-5.45, 1.0, 0.09), { tone: 0 });
      p.piece(blob([[-9.4, 1.6], [-9.55, 2.2], [-8.6, 2.55], [-7.5, 2.3], [-7.4, 1.65], [-8.4, 1.55]]), { tone: 1, dir: 25, puff: 0.3, edge: 0.05 });
    }, { from: 'left' }));
    f.push(put(-1.0, [6.4, 0, 6.4, 11], p => curtain(p, 7.7, 12.6, 0, 9.6, { tone: 0.6, seed: 13, n: 9, sway: 0.4 }), { from: 'right' }));
    return { flats: f, floor: FL.snow(9) };
  }

  /* Nothing but the dark, one candle, and the backs of the men who are listening (IX.7) */
  function ring({} = {}) {
    const f = [];
    f.push(put(-7, FULL, p => { p.piece(rect(-13, 0, 26, 12.4), { tone: { r: [0.4, 4.2, 0.42, 0.4, 4.2, 8.5] }, dir: 90 }); for (let i = 0; i < 40; i++) { const a = i * 0.157; p.cut(poly([[0.4 + Math.cos(a) * 3.4, 4.6 + Math.sin(a) * 3.4], [0.4 + Math.cos(a + 0.05) * 12, 4.6 + Math.sin(a + 0.05) * 12], [0.4 + Math.cos(a - 0.05) * 12, 4.6 + Math.sin(a - 0.05) * 12]]), { tone: 0.02, dir: a * 57 }); } }));
    f.push(put(-1.7, [-9, 0, 18, 3.6], p => { p.piece(poly([[-7.6, 0], [-7.6, 1.35], [7.6, 1.35], [7.6, 0]]), { tone: 0.3, dir: 90, puff: 0.2, edge: 0.05 }); p.piece(poly([[-7.9, 1.3], [-7.3, 1.75], [7.3, 1.75], [7.9, 1.3]]), { tone: 0.95, dir: 0, edge: 0.05 }); candlestick(p, 2.9, 1.6, 1.15); for (const [x, a] of [[-1.9, 0.1], [-1.0, -0.1], [4.6, 0.12]]) p.piece(poly([[x - 0.55, 1.42], [x + 0.55, 1.42], [x + 0.45 + a, 1.66], [x - 0.45 + a, 1.66]]), { tone: 0.12, dir: 0, edge: 0.05 }); }, { from: 'down' }));
    f.push(flames([[2.9, 2.77, 1.4]], -1.65));
    f.push(put(-0.35, [-9, -1.4, 18, 6.6], p => { // three listeners, cut as shadows
      for (const [x, s, k] of [[-5.0, 1.12, 0], [0.55, 0.9, 1], [5.6, 1.2, 2]]) {
        const q = (u, v, z) => [x + u * s, -1.4 + v * s, z];
        p.piece(blob([q(-2.0, 0, 1), q(-1.95, 1.7), q(-1.35, 2.5), q(-0.5, 2.85), q(-0.42, 3.2), q(0.42, 3.2), q(0.5, 2.85), q(1.35, 2.5), q(1.95, 1.7), q(2.0, 0, 1)]), { tone: 0.1, dir: 84, puff: 0.5, edge: 0.07 });
        p.piece(blob([q(-0.62, 3.1), q(-0.74, 3.8), q(-0.6, 4.5), q(0, 4.8), q(0.6, 4.5), q(0.74, 3.8), q(0.62, 3.1), q(0, 2.95)]), { tone: 0.14, dir: 90, puff: 0.4, edge: 0.07 });
        for (const e of [-0.76, 0.76]) p.piece(oval(...q(e, 3.75).slice(0, 2), 0.12 * s, 0.24 * s), { tone: 0.2, dir: 90, edge: 0.05 });
        if (k === 1) for (const e of [-0.7, 0.7]) p.line(open([q(e, 3.86), q(e * 1.12, 3.92)].map(z => z.slice(0, 2))), 0.07, 1, 0);
        if (k === 2) p.piece(blob([q(-0.8, 4.35), q(-0.74, 4.95), q(0, 5.15), q(0.74, 4.95), q(0.8, 4.35), q(0, 4.2)]), { tone: 0.18, dir: 0, puff: 0.2, edge: 0.07 });
      }
    }, { from: 'down', ppu: 80 }));
    return { flats: f, floor: FL.wood(41, 0.3) };
  }

  Object.assign(KT.SETS, { ring, yard, cellar, street, parlour, copse, lodgeYard, salon, wall, bedroom, armoury, troika, inn, dance, lodge, train, steppe });
  Object.assign(KT.KIT, { cellFront, parlourFront, frontFloor, paper, window_, door, table, candlestick, flames, sofa, stove, bed, mirror, picture, curtain, beamTop, skyFlat, tree, fence, house, glowFlat, wheel, horse, coach, carriage, wheelAt, flip, FL, put, FULL });
})();
