/* Scenery: cut-out flats, drawn in stage units (floor at y = 0, centre at x = 0, z runs away from you). */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, rect } = KT;
  const open = (pts, k) => blob(pts, true, k);
  /* A small seeded random, so every drawing comes out the same each time. */
  const seeded = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

  /* ---------- pieces of scenery ---------- */
  function boards(p, x, y, w, h, { n = 9, tone = 0.4, r = seeded(7), dir = 0, vertical = false } = {}) {
    for (let i = 0; i < n; i++) {
      const s = (vertical ? w : h) / n, a = tone * (0.8 + r() * 0.4);
      const q = vertical ? rect(x + i * s, y, s - 0.02, h) : rect(x, y + i * s, w, s - 0.02);
      p.piece(q, { tone: a, dir: dir + (r() - 0.5) * 3, edge: 0.03, puff: s * 0.45 });
      if (r() > 0.35) { const kx = vertical ? x + (i + 0.5) * s : x + r() * w, ky = vertical ? y + r() * h : y + (i + 0.5) * s; p.piece(oval(kx, ky, s * 0.2, s * 0.13), { tone: a * 0.7, dir, puff: s * 0.12, edge: 0.02 }); }
    }
  }
  /* A log wall: round logs stacked, with moss lines between. */
  function logs(p, x, y, w, h, { size = 0.55, tone = 0.62, r = seeded(3), ends = null } = {}) {
    for (let i = 0; i * size < h; i++) {
      const yy = y + i * size, a = tone * (0.85 + r() * 0.3);
      p.piece(rect(x, yy, w, size * 0.96), { tone: a, dir: (r() - 0.5) * 2, puff: size * 0.5, edge: 0.05 });
      for (let k = 0; k < w / 2.4; k++) { const cx = x + r() * w; p.line(open([[cx, yy + size * (0.3 + r() * 0.4)], [cx + 0.35 + r() * 0.5, yy + size * (0.3 + r() * 0.4)]]), 0.02); }
      if (ends !== null) { p.piece(oval(ends + (i % 2 ? 0.1 : -0.06), yy + size * 0.48, size * 0.46), { tone: a * 1.2, dir: 30, puff: size * 0.35, edge: 0.05 }); p.line(oval(ends + (i % 2 ? 0.1 : -0.06), yy + size * 0.48, size * 0.24), 0.03); p.line(oval(ends + (i % 2 ? 0.1 : -0.06), yy + size * 0.48, size * 0.08), 0.03); }
    }
  }
  function leaf(p, x, y, s, a, o = {}) {
    const c = Math.cos(a), n = Math.sin(a), q = (u, v, k) => [x + (u * c - v * n) * s, y + (u * n + v * c) * s, k];
    p.piece(blob([q(0, 0, 1), q(0.35, 0.24), q(0.75, 0.2), q(1.1, 0, 1), q(0.75, -0.2), q(0.35, -0.24)]), { tone: o.tone ?? 0.8, dir: a * 180 / Math.PI + (o.cross ? 55 : 0), high: { r: [...q(0.5, 0.05).slice(0, 2), 0, 0.8, 0.5 * s, 0.1] }, edge: 0.025 * Math.min(1, s * 2.2) });
    p.line(open([q(0.06, 0), q(0.98, 0)]), 0.022 * s * 2);
  }
  function branch(p, pts, w0, w1, o = {}) {
    const L = [], R = [];
    pts.forEach((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = w0 + (w1 - w0) * i / (pts.length - 1); const nx = -(b[1] - a[1]) / d * w, ny = (b[0] - a[0]) / d * w; L.push([q[0] + nx, q[1] + ny]); R.unshift([q[0] - nx, q[1] - ny]); });
    p.piece(blob([...L, ...R]), { tone: o.tone ?? 0.5, dir: o.dir ?? 90, puff: Math.max(w0, 0.05), edge: 0.03 });
  }
  function folds(p, x0, x1, y0, y1, n, { tone = 0.6, r = seeded(5), hem = 0.12, sway = 0 } = {}) {
    for (let i = 0; i < n; i++) {
      const w = (x1 - x0) / n, a = x0 + i * w, d = sway * (i / n);
      p.piece(blob([[a - w * 0.12, y1, 1], [a + w * 1.12, y1, 1], [a + w * (1.05 + r() * 0.15) + d, (y0 + y1) / 2], [a + w * 1.1 + d * 1.5, y0 + r() * hem, 1], [a + w * 0.5 + d * 1.5, y0 - hem * 0.5], [a - w * 0.1 + d * 1.5, y0 + r() * hem, 1], [a - w * 0.05 + d, (y0 + y1) / 2]]), { tone: tone * (0.8 + r() * 0.35), dir: 88, puff: w * 0.55, edge: 0.035 });
    }
  }
  /* An icon in a metal setting: halo, bent head, hands, and the setting's hammered rays. */
  function icon(p, x, y, w, h, { child = true } = {}) {
    p.piece(rect(x, y, w, h), { tone: 1, dir: 45, puff: w * 0.08, edge: 0.05 });
    p.piece(rect(x + w * 0.09, y + h * 0.07, w * 0.82, h * 0.86), { tone: 0.62, dir: 0, edge: 0.03 });
    const cx = x + w * 0.46, cy = y + h * 0.66, R = w * 0.27;
    for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283; p.line(open([[cx + Math.cos(a) * R * 1.02, cy + Math.sin(a) * R * 1.02], [cx + Math.cos(a) * R * 1.32, cy + Math.sin(a) * R * 1.32]]), 0.018, 1, a * 57.3); }
    p.piece(oval(cx, cy, R), { tone: 1, dir: 20, edge: 0.03, high: { r: [cx, cy, 0, 0.6, R, 0] } });
    p.piece(blob([[x + w * 0.12, y + h * 0.08, 1], [x + w * 0.2, y + h * 0.36], [cx - R * 0.8, cy - R * 0.5], [cx - R * 0.7, cy + R * 0.55], [cx, cy + R * 0.86], [cx + R * 0.72, cy + R * 0.4], [cx + R * 0.8, cy - R * 0.6], [x + w * 0.84, y + h * 0.34], [x + w * 0.88, y + h * 0.08, 1]]), { tone: 0.4, dir: 75, puff: w * 0.14, edge: 0.03 });
    p.piece(blob([[cx - R * 0.42, cy + R * 0.28], [cx, cy + R * 0.55], [cx + R * 0.44, cy + R * 0.18], [cx + R * 0.38, cy - R * 0.4], [cx + R * 0.05, cy - R * 0.68], [cx - R * 0.34, cy - R * 0.36]]), { tone: 1, dir: 20, puff: R * 0.3, edge: 0.02 });
    for (const s of [-0.18, 0.2]) p.cut(oval(cx + s * R, cy + R * 0.06, R * 0.1, R * 0.05), { tone: 0 });
    p.line(open([[cx + R * 0.02, cy + R * 0.1], [cx + R * 0.04, cy - R * 0.2]]), 0.014); p.line(open([[cx - R * 0.1, cy - R * 0.36], [cx + R * 0.14, cy - R * 0.36]]), 0.016);
    if (child) { const kx = x + w * 0.7, ky = y + h * 0.38; p.piece(oval(kx, ky, R * 0.6), { tone: 1, dir: 70, edge: 0.03 }); p.piece(oval(kx - R * 0.05, ky, R * 0.3, R * 0.36), { tone: 0.95, dir: 20, puff: R * 0.2, edge: 0.03 }); p.cut(oval(kx - R * 0.16, ky + 0.01, R * 0.05), { tone: 0 }); p.cut(oval(kx + R * 0.06, ky + 0.01, R * 0.05), { tone: 0 }); p.piece(blob([[kx - R * 0.5, y + h * 0.1], [kx - R * 0.4, ky - R * 0.4], [kx + R * 0.4, ky - R * 0.4], [kx + R * 0.6, y + h * 0.1]]), { tone: 0.9, dir: 100, puff: R * 0.2, edge: 0.03 }); }
  }
  function hangingLamp(p, x, y, top) {
    for (const d of [-0.13, 0, 0.13]) p.line(open([[x + d, y + 0.1], [x + d * 0.3, top]]), 0.02, 0.9, 90);
    p.piece(blob([[x - 0.17, y + 0.12], [x + 0.17, y + 0.12], [x + 0.13, y - 0.08], [x, y - 0.2], [x - 0.13, y - 0.08]]), { tone: 0.9, dir: 0, puff: 0.12, edge: 0.03 });
    p.piece(blob([[x, y + 0.42, 1], [x + 0.07, y + 0.24], [x, y + 0.12], [x - 0.07, y + 0.24]]), { tone: 1, dir: 90, edge: 0.02 });
  }
  function chair(p, x, y, s = 1) {
    for (const [a, b] of [[-0.42, 0], [0.36, 0.02]]) p.piece(rect(x + a * s, y, 0.09 * s, 1.0 * s), { tone: 0.6, dir: 90, edge: 0.03 });
    p.piece(blob([[x - 0.44 * s, y + 0.95 * s, 1], [x - 0.42 * s, y + 2.15 * s], [x, y + 2.32 * s], [x + 0.42 * s, y + 2.15 * s], [x + 0.46 * s, y + 0.95 * s, 1]]), { tone: 0.65, dir: 90, edge: 0.03, puff: 0.1 });
    p.piece(blob([[x - 0.3 * s, y + 1.15 * s], [x - 0.29 * s, y + 2.0 * s], [x + 0.29 * s, y + 2.0 * s], [x + 0.3 * s, y + 1.15 * s]]), { tone: 0.32, dir: 20, edge: 0.03, puff: 0.16 });
    p.piece(blob([[x - 0.54 * s, y + 1.0 * s], [x - 0.46 * s, y + 1.12 * s], [x + 0.48 * s, y + 1.12 * s], [x + 0.56 * s, y + 1.0 * s], [x + 0.48 * s, y + 0.86 * s], [x - 0.46 * s, y + 0.86 * s]]), { tone: 0.42, dir: 0, edge: 0.03, puff: 0.1 });
  }
  function pot(p, x, y, s, r) {
    for (let i = 0; i < 15; i++) { const a = 0.5 + r() * 2.2, l = (0.5 + r() * 0.55) * s; branch(p, [[x, y + 0.4 * s], [x + Math.cos(a) * l * 0.5, y + 0.4 * s + Math.sin(a) * l * 0.7], [x + Math.cos(a) * l, y + 0.4 * s + Math.sin(a) * l]], 0.014, 0.008); leaf(p, x + Math.cos(a) * l * 0.7, y + 0.4 * s + Math.sin(a) * l * 0.8, 0.3 * s, a + (r() - 0.5) * 1.6, { tone: 0.35 + r() * 0.3 }); }
    p.piece(poly([[x - 0.24 * s, y], [x + 0.24 * s, y], [x + 0.32 * s, y + 0.44 * s], [x - 0.32 * s, y + 0.44 * s]]), { tone: 0.6, dir: 90, puff: 0.16 * s, edge: 0.03 });
    p.piece(rect(x - 0.36 * s, y + 0.38 * s, 0.72 * s, 0.13 * s), { tone: 0.8, dir: 0, puff: 0.05, edge: 0.03 });
  }
  const floorPlate = (seed, tone = 0.5) => { const p = new Plate(-14, 0, 28, 10, 60), r = seeded(seed); for (let i = 0; i < 26; i++) p.piece(rect(-14 + i * 28 / 26, 0, 28 / 26 - 0.04, 10), { tone: tone * (0.75 + r() * 0.5), dir: 90 + (r() - 0.5) * 2, edge: 0.04 }); return p; };

  /* =====================================================================
     1. Zosima's cell, noon. "Two pots of flowers in the window ... one huge ancient ikon of the Virgin,
        a lamp was burning ... an old-fashioned mahogany sofa ... four mahogany chairs" (II.5)
     ===================================================================== */
  function cell() {
    const f = [], r = seeded(11);
    { // the far wall, with a shaft of noon light falling across it
      const p = new Plate(-13, 0, 26, 12.6, 78);
      boards(p, -13, 0, 26, 12.6, { n: 17, tone: 0.36, r });
      p.g.save();
      const shaft = poly([[-4.35, 8.2], [-1.85, 8.2], [6.4, 0], [1.6, 0]]);
      p.g.clip(shaft);
      const q = seeded(4);
      for (let i = 0; i < 17; i++) p.cut(rect(-13, i * 12.6 / 17, 26, 12.6 / 17 - 0.03), { tone: 0.78 + q() * 0.12, dir: (q() - 0.5) * 3 });
      p.g.restore();
      // window
      p.piece(rect(-4.95, 4.35, 3.7, 4.35), { tone: 0.75, dir: 90, puff: 0.12, edge: 0.06 });
      p.piece(rect(-4.6, 4.7, 3.0, 3.65), { tone: 1, dir: 118, edge: 0.05 });
      p.piece(blob([[-4.6, 4.7, 1], [-4.6, 5.8, 1], [-4.1, 6.15], [-3.5, 5.75], [-3.0, 6.3], [-2.3, 5.85], [-1.6, 6.05, 1], [-1.6, 4.7, 1]]), { tone: 0.55, dir: 60, high: 0.3 });
      for (const x of [-3.12]) p.piece(rect(x - 0.07, 4.7, 0.14, 3.65), { tone: 0.4, dir: 90, edge: 0.04 });
      for (const y of [5.9, 7.2]) p.piece(rect(-4.6, y - 0.06, 3.0, 0.12), { tone: 0.4, dir: 0, edge: 0.04 });
      p.piece(rect(-5.2, 4.12, 4.2, 0.3), { tone: 0.95, dir: 0, puff: 0.1, edge: 0.05 });
      // the icon corner
      p.piece(poly([[1.55, 3.95], [6.3, 3.95], [6.1, 3.62], [1.75, 3.62]]), { tone: 0.8, dir: 0, edge: 0.05, puff: 0.1 });
      icon(p, 2.75, 4.2, 2.35, 3.2);
      icon(p, 1.5, 5.3, 1.0, 1.35, { child: false }); icon(p, 5.35, 5.3, 1.0, 1.35, { child: false });
      p.line(open([[2.1, 4.85], [2.1, 4.0]]), 0.07, 1, 90); p.line(open([[1.88, 4.6], [2.32, 4.6]]), 0.06, 1, 0); // the ivory cross
      for (const x of [5.5, 5.85]) p.piece(oval(x, 4.13, 0.12, 0.16), { tone: 1, dir: 30, puff: 0.08, edge: 0.03 }); // china eggs
      f.push({ p, z: -6.5, from: 'up' });
    }
    { const p = new Plate(-5.4, 4.2, 4.6, 2.2, 110), q = seeded(21); pot(p, -4.2, 4.35, 1.15, q); pot(p, -2.05, 4.35, 1.05, q); f.push({ p, z: -6.1, from: 'up' }); }
    { const p = new Plate(3.2, 3.4, 1.4, 5.2, 110); hangingLamp(p, 3.92, 3.75, 8.4); f.push({ p, z: -5.8, from: 'up', self: 0.55, spot: '#ffc766', spotK: 0.75 }); }
    { // chairs along the wall, and the sofa he has just left
      const p = new Plate(-8.6, 0, 17, 3.6, 90);
      for (const x of [-7.6, -6.2, -4.8, -3.4]) chair(p, x, 0.05, 1.08);
      for (const x of [3.0, 7.7]) p.piece(rect(x, 0, 0.2, 0.7), { tone: 0.6, dir: 90, edge: 0.04 });
      p.piece(blob([[2.7, 0.7, 1], [2.55, 2.2], [3.1, 2.9], [5.4, 3.25], [7.7, 2.9], [8.25, 2.2], [8.1, 0.7, 1]]), { tone: 0.6, dir: 0, puff: 0.16, edge: 0.05 });
      p.piece(blob([[3.05, 1.2], [3.1, 2.45], [5.4, 2.85], [7.7, 2.45], [7.75, 1.2]]), { tone: 0.38, dir: 30, puff: 0.4, edge: 0.04 });
      for (const x of [3.9, 4.9, 5.9, 6.9]) for (const y of [1.75, 2.25]) p.cut(oval(x, y, 0.05), { tone: 1 });
      p.piece(blob([[2.5, 0.7], [2.6, 1.3], [5.4, 1.42], [8.2, 1.3], [8.3, 0.7], [5.4, 0.62]]), { tone: 0.5, dir: 0, puff: 0.26, edge: 0.05 });
      f.push({ p, z: -5, from: 'down' });
    }
    { // a rag rug, where the bow will land
      const p = new Plate(-5, 0, 10, 3, 80);
      for (let i = 0; i < 12; i++) p.piece(rect(-4.4, 0.2 + i * 0.21, 8.8, 0.2), { tone: i % 3 === 1 ? 0.95 : i % 3 ? 0.5 : 0.25, dir: 0, edge: 0.03 });
      f.push({ p, z: -4.6, floor: 0.02, from: 'down' });
    }
    { // the doorway you are standing in, and the monk by the door
      const p = new Plate(-12, -0.6, 24, 12, 80), q = seeded(9);
      boards(p, -12, -0.6, 4.1, 12, { n: 4, tone: 0.3, r: q, vertical: true, dir: 90 });
      boards(p, 8.1, -0.6, 4, 12, { n: 4, tone: 0.3, r: q, vertical: true, dir: 90 });
      p.piece(rect(-12, 8.35, 24, 0.75), { tone: 0.42, dir: 0, puff: 0.3, edge: 0.06 });
      p.piece(rect(-12, 9.05, 24, 2.5), { tone: 0.16, dir: 0, edge: 0.06 });
      p.piece(blob([[8.9, -0.6, 1], [7.0, -0.6, 1], [6.75, 1.0], [7.05, 2.1], [7.35, 2.9], [7.2, 3.6], [7.35, 4.5], [7.9, 5.05], [8.5, 4.6], [8.75, 3.7], [9.3, 2.7], [9.6, 1.0]]), { tone: 0.3, dir: 84, puff: 0.7, edge: 0.06 });
      p.piece(blob([[7.18, 3.5], [7.24, 3.95], [7.6, 4.1], [7.8, 3.6], [7.55, 3.2]]), { tone: 0.75, dir: 20, puff: 0.2, edge: 0.04 });
      p.piece(blob([[7.2, 3.4], [7.6, 3.3], [7.62, 2.7], [7.3, 2.25, 1], [7.12, 2.9]]), { tone: 0.6, dir: 95, puff: 0.15, edge: 0.04 });
      f.push({ p, z: -0.9, from: 'left' });
    }
    return { flats: f, floor: floorPlate(3, 0.62) };
  }

  /* =====================================================================
     2. The garden, eight in the evening. The lighted bedroom, the shutters, "several thick and high bushes
        of elder and whitebeam growing under the window", the high fence, the bath-house (VIII.4)
     ===================================================================== */
  const WIN = { x: 1.35, y: 3.05, w: 3.9, h: 3.75 };
  function garden() {
    const f = [], r = seeded(17);
    { // a windless dark sky over the back gardens
      const p = new Plate(-16, -1, 32, 17, 60);
      p.piece(rect(-16, -1, 32, 17), { tone: [0, 1, 0.46, 0, 5, 0.3, 0, 12, 0.13], dir: 0, high: [0, 0, 0.6, 0, 14, 0] });
      for (let i = 0; i < 60; i++) { const x = -15 + r() * 30, y = 6 + r() * 9; p.cut(oval(x, y, 0.02 + r() * 0.035), { tone: 1 }); }
      f.push({ p, z: -11, from: 'up', self: 0.34 });
    }
    { // bare lime trees, the bath-house, the high fence
      const p = new Plate(-14, 0, 22, 11.5, 78), q = seeded(31);
      for (const [x, h, l] of [[-11.6, 9.6, 0.4], [-8.4, 10.6, -0.3], [-3.4, 9.2, 0.35]]) {
        branch(p, [[x, 0], [x + l * 0.4, h * 0.35], [x + l, h * 0.7], [x + l * 1.3, h]], 0.3, 0.05, { tone: 0.42 });
        for (let i = 0; i < 13; i++) { const t = 0.35 + i * 0.05, y = h * t, s = i % 2 ? 1 : -1, L = (1.15 - t) * 4.2 * (0.7 + q() * 0.5), bx = x + l * t * 1.2; const e = [bx + s * L, y + L * (0.55 + q() * 0.4)]; branch(p, [[bx, y], [bx + s * L * 0.5, y + L * 0.22], e], 0.1 * (1.2 - t), 0.02, { tone: 0.4, dir: s > 0 ? 30 : 150 }); for (let k = 0; k < 4; k++) { const m = 0.4 + k * 0.17; branch(p, [[bx + s * L * m, y + L * m * 0.45], [bx + s * L * (m + 0.12) + (q() - 0.5) * 0.5, y + L * m * 0.45 + 0.35 + q() * 0.5]], 0.03, 0.01, { tone: 0.35 }); } }
      }
      logs(p, -8.9, 0, 3.5, 2.75, { size: 0.4, tone: 0.55, r: q });
      p.piece(poly([[-9.6, 2.6], [-7.1, 4.55], [-4.7, 2.6]]), { tone: 0.5, dir: 38, puff: 0.2, edge: 0.06 });
      p.piece(rect(-7.75, 0, 0.95, 1.9), { tone: 0.14, dir: 90, edge: 0.05 }); p.piece(rect(-8.55, 1.35, 0.45, 0.45), { tone: 0.1, dir: 0, edge: 0.05 });
      for (let i = 0; i < 34; i++) { const x = -14 + i * 0.6; if (x > -9.3 && x < -4.9) continue; p.piece(poly([[x, 0], [x + 0.55, 0], [x + 0.55, 2.9 + q() * 0.16], [x + 0.28, 3.3 + q() * 0.12], [x, 2.9 + q() * 0.16]]), { tone: 0.34 + q() * 0.2, dir: 90, puff: 0.12, edge: 0.04 }); }
      f.push({ p, z: -8.2, from: 'left', self: 0.42 });
    }
    { // the room: papered wall, red folding screen, looking-glass, the table with the brandy, the icons
      const p = new Plate(-1.2, 1.4, 9, 7.6, 100), q = seeded(41);
      p.piece(rect(-1.2, 1.4, 9, 7.6), { tone: 0.72, dir: 90 });
      for (let i = 0; i < 9; i++) for (let j = 0; j < 8; j++) { const x = -0.9 + i * 1.0 + (j % 2) * 0.5, y = 1.8 + j * 0.92; p.cut(blob([[x, y + 0.17, 1], [x + 0.1, y], [x, y - 0.17, 1], [x - 0.1, y]]), { tone: 0.2, dir: 45 }); }
      icon(p, 4.35, 5.5, 0.95, 1.25, { child: false });
      p.piece(rect(0.2, 5.0, 1.1, 1.6), { tone: 1, dir: 45, puff: 0.1, edge: 0.05 }); p.piece(rect(0.34, 5.14, 0.82, 1.32), { tone: 0.5, dir: 60, edge: 0.03 });
      f.push({ p, z: -6.6, from: 'up' });
      const s = new Plate(3.2, 1.2, 4.6, 5.2, 100); // "Chinese" red screen
      for (let i = 0; i < 4; i++) { const x = 3.35 + i * 1.05, o = i % 2 ? 0.18 : 0; s.piece(poly([[x, 1.2], [x + 1.03, 1.2], [x + 1.03, 5.5 + 0.18 - o], [x, 5.5 + o]]), { tone: i % 2 ? 0.55 : 0.9, dir: i % 2 ? 70 : 100, puff: 0.08, edge: 0.05 }); for (let k = 0; k < 4; k++) leaf(s, x + 0.3 + q() * 0.3, 2.2 + k * 0.8, 0.5, 0.6 + q() * 1.8, { tone: 0.15 }); }
      f.push({ p: s, z: -6.1, from: 'up', spot: '#e0473c', spotK: 0.92 });
      const t = new Plate(0.4, 1.6, 5.2, 3.9, 110); // table, lamp, decanter
      t.piece(blob([[0.8, 1.6, 1], [0.75, 2.95], [5.1, 2.95], [5.05, 1.6, 1]]), { tone: 0.9, dir: 92, puff: 0.3, edge: 0.04 });
      t.piece(rect(0.6, 2.9, 4.7, 0.16), { tone: 1, dir: 0, edge: 0.04 });
      t.piece(blob([[4.45, 3.05, 1], [4.3, 3.25], [4.55, 3.45], [4.45, 3.95], [4.95, 3.95], [4.85, 3.45], [5.1, 3.25], [4.95, 3.05, 1]]), { tone: 0.9, dir: 0, puff: 0.12, edge: 0.03 });
      t.piece(poly([[4.05, 4.05], [5.35, 4.05], [5.05, 4.85], [4.35, 4.85]]), { tone: 1, dir: 90, edge: 0.04 }); for (const x of [4.35, 4.7, 5.05]) t.line(open([[x, 4.05], [4.7 + (x - 4.7) * 0.62, 4.85]]), 0.035);
      t.piece(rect(4.6, 4.83, 0.2, 0.42), { tone: 1, dir: 90, edge: 0.03 });
      t.piece(blob([[1.15, 3.05, 1], [1.1, 3.4], [1.24, 3.62], [1.24, 3.95, 1], [1.4, 3.95, 1], [1.4, 3.62], [1.55, 3.4], [1.5, 3.05, 1]]), { tone: 0.55, dir: 90, puff: 0.12, edge: 0.03 }); t.piece(oval(1.32, 4.05, 0.1), { tone: 1, dir: 0, edge: 0.03 });
      t.piece(poly([[1.85, 3.05], [2.05, 3.05], [2.12, 3.36], [1.78, 3.36]]), { tone: 0.95, dir: 90, edge: 0.03 });
      f.push({ p: t, z: -5.6, from: 'up' });
    }
    { // the log wall with the window cut out of it
      const p = new Plate(-1.1, 0, 14.5, 11.4, 84), q = seeded(8);
      logs(p, -0.6, 0, 14, 9.0, { size: 0.56, tone: 0.72, r: q, ends: -0.62 });
      p.piece(poly([[-1.1, 8.7], [13.4, 8.7], [13.4, 9.25], [-1.1, 9.25]]), { tone: 0.7, dir: 0, puff: 0.2, edge: 0.06 });
      for (let i = 0; i < 24; i++) p.piece(poly([[-1.1 + i * 0.62, 9.2], [-0.53 + i * 0.62, 9.2], [-0.2 + i * 0.62, 11.4], [-0.77 + i * 0.62, 11.4]]), { tone: 0.42 + q() * 0.14, dir: 82, edge: 0.04, puff: 0.12 });
      const { x, y, w, h } = WIN;
      p.piece(rect(x - 0.42, y - 0.2, w + 0.84, h + 0.75), { tone: 0.95, dir: 90, puff: 0.12, edge: 0.06 });
      p.piece(blob([[x - 0.62, y + h + 0.5, 1], [x + w * 0.2, y + h + 0.62], [x + w / 2, y + h + 1.15], [x + w * 0.8, y + h + 0.62], [x + w + 0.62, y + h + 0.5, 1], [x + w + 0.62, y + h + 0.28, 1], [x - 0.62, y + h + 0.28, 1]]), { tone: 0.95, dir: 0, puff: 0.14, edge: 0.06 });
      for (const d of [-0.95, -0.45, 0.45, 0.95]) p.cut(oval(x + w / 2 + d * 1.1, y + h + 0.5, 0.09), { tone: 0 });
      p.cut(blob([[x + w / 2 - 0.24, y + h + 0.72], [x + w / 2, y + h + 0.96], [x + w / 2 + 0.24, y + h + 0.72], [x + w / 2, y + h + 0.58]]), { tone: 0 });
      p.hole(rect(x, y, w, h));
      for (const s of [-1, 1]) { // open shutters
        const a = s < 0 ? x - 0.42 : x + w + 0.42, b = a + s * 1.35;
        p.piece(poly([[a, y - 0.1], [b, y - 0.35], [b, y + h + 0.3], [a, y + h + 0.05]]), { tone: 0.55, dir: 90, puff: 0.1, edge: 0.06 });
        for (let k = 0; k < 9; k++) { const yy = y + 0.25 + k * 0.4; p.line(open([[a + s * 0.18, yy], [b - s * 0.16, yy + (yy - y - h / 2) * 0.05]]), 0.05); }
      }
      f.push({ p, z: -4.7, from: 'right' });
      const s = new Plate(x - 0.6, 0, w + 1.2, y + 0.3, 100); // sill, and the logs below it (stands in front of him)
      logs(s, x - 0.45, 0, w + 0.9, y - 0.25, { size: 0.56, tone: 0.72, r: seeded(80) });
      s.piece(rect(x - 0.58, y - 0.28, w + 1.16, 0.34), { tone: 1, dir: 0, puff: 0.12, edge: 0.06 });
      f.push({ p: s, z: -4.05, from: 'right' });
    }
    { // elder and whitebeam under the window, the front of the bush lit, the berries red
      const p = new Plate(-3.2, 0, 8, 4.7, 105), q = seeded(77);
      for (let i = 0; i < 24; i++) { const x = -1.4 + q() * 4.4, a = 0.9 + q() * 1.4, L = 1.2 + q() * 1.5; branch(p, [[x, 0], [x + Math.cos(a) * L * 0.4, L * 0.5], [x + Math.cos(a) * L, Math.sin(a) * L]], 0.04, 0.015, { tone: 0.5 }); }
      for (let i = 0; i < 300; i++) { const t = q(), x = -1.9 + q() * 5.2, top = 2.55 - Math.pow((x - 0.6) / 2.9, 2) * 1.2 + (q() - 0.5) * 0.4; const y = Math.max(0.05, top * Math.sqrt(t)); leaf(p, x, y, 0.3 + q() * 0.22, q() * 6.28, { tone: 0.45 + q() * 0.5, cross: q() > 0.5 }); }
      f.push({ p, z: -2.9, from: 'down' });
      const b = new Plate(-3.2, 0, 8, 4.7, 105), q2 = seeded(91);
      for (let k = 0; k < 13; k++) { const x = -1.3 + q2() * 4.2, y = 0.7 + q2() * 1.55 * (1 - Math.pow((x - 0.7) / 3.2, 2)); for (let i = 0; i < 11; i++) { const bx = x + (q2() - 0.5) * 0.42, by = y + (q2() - 0.5) * 0.36; b.piece(oval(bx, by, 0.068), { tone: 1, dir: q2() * 180, high: { r: [bx - 0.015, by + 0.02, 0, 0.9, 0.07, 0] }, edge: 0.02 }); } }
      f.push({ p: b, z: -2.86, from: 'down', spot: '#ff3b2e', spotK: 1, self: 0.22 });
    }
    { // black leaves close to your eye
      const p = new Plate(-12, -0.8, 24, 11.5, 78), q = seeded(63);
      branch(p, [[-12, 9.6], [-8.6, 9.2], [-5.6, 9.45], [-2.6, 8.7]], 0.2, 0.03, { tone: 0.3, dir: 0 });
      branch(p, [[-9.4, 9.3], [-8.0, 8.2], [-7.3, 6.8]], 0.09, 0.02, { tone: 0.3 });
      for (let i = 0; i < 95; i++) { const t = q(), x = -12 + t * 9.6; leaf(p, x, 9.45 - t * 0.7 + (q() - 0.55) * 1.5, 0.42 + q() * 0.35, -0.6 - q() * 1.9, { tone: 0.28 + q() * 0.3, cross: q() > 0.6 }); }
      for (let i = 0; i < 26; i++) leaf(p, -9.0 + q() * 2.0, 8.6 - q() * 2.4, 0.4 + q() * 0.3, -0.7 - q() * 1.8, { tone: 0.3 + q() * 0.25 });
      for (let i = 0; i < 230; i++) { const x = -12 + q() * 24, s = 0.6 + q() * 0.75; if (x > -6.4 && x < 2 && q() > 0.35) continue; leaf(p, x, -0.7 + q() * 0.6, s, 1.57 + (q() - 0.5) * 1.5, { tone: 0.16 + q() * 0.26 }); }
      f.push({ p, z: -0.35, from: 'left' });
    }
    return { flats: f, floor: floorGrass(5) };
  }
  function floorGrass(seed) { const p = new Plate(-16, 0, 32, 12, 55), r = seeded(seed); p.piece(rect(-16, 0, 32, 12), { tone: 0.4, dir: 0 }); for (let i = 0; i < 900; i++) { const x = -16 + r() * 32, y = r() * 12; p.cut(poly([[x, y], [x + 0.05, y + 0.3 + r() * 0.3], [x + 0.12, y]]), { tone: r() * 0.9, dir: 90 }); } return p; }

  /* =====================================================================
     3. The monastery garden, deep night. "The Milky Way ran in two pale streams from the zenith to the horizon ...
        The white towers and golden domes of the cathedral gleamed out against the sapphire sky.
        The gorgeous autumn flowers, in the beds round the house, were slumbering till morning." (VII.4)
     ===================================================================== */
  const STARS = (() => { const r = seeded(1880), a = []; for (let i = 0; i < 190; i++) { const m = r(); a.push({ x: -19 + r() * 38, y: 5.2 + Math.pow(r(), 0.8) * 17, s: m > 0.93 ? 0.5 + r() * 0.35 : m > 0.7 ? 0.24 + r() * 0.12 : 0.1 + r() * 0.08, p: r() * 6.28 }); } return a; })();
  function cana({ day = false } = {}) { // day: the afternoon before, with the setting sun; in both scenes the elder's cell hangs in front (VII.1, VII.4)
    const f = [], r = seeded(29), K = KT.KIT;
    if (day) {
      f.push(K.skyFlat('dusk', { seed: 31 }));
      const p = new Plate(-1.4, 0, 8, 7.2, 70); p.piece(oval(2.6, 3.1, 1.5), { tone: 1, dir: 0 }); for (let i = 0; i < 17; i++) { const a = i * 0.196; p.line(open([[2.6 + Math.cos(a) * 1.8, 3.1 + Math.sin(a) * 1.8], [2.6 + Math.cos(a) * (2.6 + (i % 2) * 0.6), 3.1 + Math.sin(a) * (2.6 + (i % 2) * 0.6)]]), 0.09, 1); }
      f.push({ p, z: -11.5, id: 'sun', from: 'down', self: 0.95, spot: '#ff9d5c', spotK: 0.8 });
    } else { // the sky
      const p = new Plate(-21, -1, 42, 25, 48), g = p.g;
      p.piece(rect(-21, -1, 42, 25), { tone: [0, 0, 0.5, 0, 4, 0.36, 0, 10, 0.25, 0, 24, 0.17], dir: 0 });
      const stream = (pts, w) => { for (let k = 0; k < 90; k++) { const t = r(), i = Math.min(pts.length - 2, Math.floor(t * (pts.length - 1))), u = t * (pts.length - 1) - i, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u, s = w * (0.5 + r() * 0.9), ox = (r() - 0.5) * w * 1.2; g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x + ox, y, 0, x + ox, y, s); gr.addColorStop(0, 'rgba(15,17,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = gr; g.fillRect(x + ox - s, y - s, 2 * s, 2 * s); } };
      stream([[1.5, 24], [-2.6, 17], [-7.5, 10], [-13.5, 3]], 2.1); stream([[2.5, 24], [4.6, 17], [8.2, 10.5], [13, 4]], 1.8);
      for (const s of STARS) { g.globalCompositeOperation = 'lighter'; const R = 0.5 + s.s * 2.4, gr = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, R); gr.addColorStop(0, `rgba(${Math.round(10 + s.s * 70)},${Math.round(40 + s.s * 170)},0,1)`); gr.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = gr; g.fillRect(s.x - R, s.y - R, 2 * R, 2 * R); }
      f.push({ p, z: -14, from: 'up', self: 0.86, curve: 9, freq: 9.5 });
    }
    { // cathedral
      const p = new Plate(-12.5, 0, 13.5, 13.4, 82), dome = new Plate(-12.5, 0, 13.5, 13.4, 82), q = seeded(6);
      const tower = (x, w, h, dw, dh) => {
        p.piece(rect(x - w / 2, 0, w, h), { tone: 1, dir: 0, puff: w * 0.5, edge: 0.06 });
        for (const y of [h - 0.15, h - 0.55]) p.piece(rect(x - w / 2 - 0.12, y, w + 0.24, 0.17), { tone: 1, dir: 0, edge: 0.05 });
        const n = Math.max(1, Math.round(w / 0.8)); for (let i = 0; i < n; i++) { const wx = x - w / 2 + (i + 0.5) * w / n; p.piece(blob([[wx - 0.13, h - 2.2, 1], [wx - 0.13, h - 1.2], [wx, h - 0.98], [wx + 0.13, h - 1.2], [wx + 0.13, h - 2.2, 1]]), { tone: 0.05, dir: 90, edge: 0.05 }); }
        p.piece(rect(x - dw * 0.32, h, dw * 0.64, dh * 0.34), { tone: 1, dir: 0, puff: dw * 0.28, edge: 0.05 });
        const b = h + dh * 0.32;
        dome.piece(blob([[x - dw * 0.3, b, 1], [x - dw * 0.52, b + dh * 0.2], [x - dw * 0.46, b + dh * 0.42], [x - dw * 0.16, b + dh * 0.64], [x, b + dh * 0.9, 1], [x + dw * 0.16, b + dh * 0.64], [x + dw * 0.46, b + dh * 0.42], [x + dw * 0.52, b + dh * 0.2], [x + dw * 0.3, b, 1]]), { tone: 1, dir: 90, puff: dw * 0.42, edge: 0.05 });
        const t = b + dh * 0.88, k = Math.max(0.35, dh * 0.24); for (const [x0, y0, x1, y1] of [[0, 0, 0, k * 2], [-k * 0.55, k * 1.35, k * 0.55, k * 1.35], [-k * 0.3, k * 1.7, k * 0.3, k * 1.7], [-k * 0.35, k * 0.75, k * 0.35, k * 0.5]]) dome.line(open([[x + x0, t + y0], [x + x1, t + y1]]), 0.075, 1, 0), dome.piece(poly([[x + x0 - 0.035, t + y0 - 0.035], [x + x1 + 0.035, t + y1 - 0.035], [x + x1 + 0.035, t + y1 + 0.035], [x + x0 - 0.035, t + y0 + 0.035]]), { tone: 1, dir: 0 });
      };
      tower(-10.9, 1.5, 5.4, 1.5, 1.9); tower(-3.1, 1.5, 5.4, 1.5, 1.9); tower(-8.9, 1.5, 6.1, 1.4, 1.8); tower(-5.1, 1.5, 6.1, 1.4, 1.8); tower(-7, 2.7, 7.0, 2.6, 3.2);
      tower(-0.9, 1.35, 7.4, 1.05, 1.9); // bell tower
      p.piece(rect(-12.5, 0, 13.5, 2.4), { tone: 0.8, dir: 0, edge: 0.06 });
      for (let i = 0; i < 12; i++) p.piece(blob([[-12.1 + i * 1.12, 0.1, 1], [-12.1 + i * 1.12, 1.25], [-11.8 + i * 1.12, 1.65], [-11.5 + i * 1.12, 1.25], [-11.5 + i * 1.12, 0.1, 1]]), { tone: 0.16, dir: 90, edge: 0.05 });
      f.push({ p, z: -10, from: 'down', self: 0.34, scale: 0.8, shift: -1.1 }); f.push({ p: dome, z: -9.95, from: 'down', self: 0.34, spot: '#e8b64a', spotK: 0.95, scale: 0.8, shift: -1.1 });
    }
    { // "the tombs, which were particularly numerous round the church" (VII.1)
      const p = new Plate(-13, 0, 15, 3, 90), q = seeded(17);
      for (let i = 0; i < 12; i++) { const x = -12 + i * 1.1 + q() * 0.5, h = 1.3 + q() * 0.9, w = 0.13; p.piece(blob([[x - 0.6, 0.9, 1], [x - 0.3, 1.16], [x + 0.3, 1.16], [x + 0.6, 0.9, 1]]), { tone: 0.5, dir: 0, puff: 0.1, edge: 0.05 }); for (const [u, v, l, t] of [[-w / 2, 0.9, w, h], [-0.32, 0.9 + h * 0.62, 0.64, w], [-0.17, 0.9 + h * 0.84, 0.34, w * 0.8]]) p.piece(rect(x + u, v, l, t), { tone: 0.7, dir: 90, edge: 0.04 }); }
      f.push({ p, z: -8.4, from: 'down', shift: 0.6 });
    }
    { // the elder's little house, its door left open behind him
      const p = new Plate(4.2, 0, 10, 9, 92), q = seeded(12), X = 6.2, W = 2.2, H = 5.0;
      logs(p, 5.0, 0.4, 9.0, 5.7, { size: 0.46, tone: 0.6, r: q, ends: 4.98 });
      p.piece(poly([[4.3, 6.0], [6.2, 8.7], [14.2, 8.7], [14.2, 6.0]]), { tone: 0.5, dir: 60, puff: 0.2, edge: 0.06 });
      for (let i = 0; i < 10; i++) p.line(open([[4.5 + i * 1.0, 6.05], [6.35 + i * 1.0, 8.65]]), 0.05);
      p.piece(rect(X - 0.3, 0.4, W + 0.6, H + 0.3), { tone: 0.95, dir: 90, edge: 0.06 });
      p.piece(rect(9.7, 2.3, 1.7, 2.1), { tone: 0.95, dir: 90, edge: 0.06 }); p.piece(rect(9.88, 2.48, 1.34, 1.74), { tone: 0.2, dir: 40, edge: 0.04 });
      for (let i = 0; i < 3; i++) p.piece(rect(X - 0.35 - i * 0.22, 0.28 - i * 0.14, W + 0.7 + i * 0.44, 0.15), { tone: 0.9, dir: 0, edge: 0.04 });
      f.push({ p, z: -5.6, from: 'right', id: 'hut' });
      const d = new Plate(X - 0.1, 0.3, W + 0.2, H + 0.3, 90); d.piece(rect(X, 0.42, W, H), { tone: [X, 0.4, 1, X, 5.4, 0.55], dir: 90, edge: 0.04 });
      d.piece(poly([[6.75, 0.42], [7.1, 0.42], [7.0, 2.7], [6.85, 2.7]]), { tone: 0.08, dir: 90, edge: 0.03 }); d.piece(poly([[6.4, 2.95], [7.5, 2.5], [7.56, 2.72], [6.46, 3.2]]), { tone: 0.08, dir: 160, edge: 0.04 }); d.piece(poly([[6.5, 0.42], [7.4, 0.42], [7.3, 0.62], [6.6, 0.62]]), { tone: 0.08, dir: 0, edge: 0.03 }); // the reading desk
      f.push({ p: d, z: -5.55, from: 'right', self: day ? 0.42 : 0.75, spot: '#ffc45a', spotK: day ? 0.6 : 0.95, id: 'hutdoor' });
    }
    { // earth, and a far bed of sleeping flowers
      const p = new Plate(-15, 0, 30, 2.6, 66), q = seeded(55);
      p.piece(blob([[-15, 0, 1], [-15, 1.5, 1], [-9, 1.75], [-3, 1.3], [1.6, 0.9], [3.6, 0.25], [4.6, 0, 1]]), { tone: 0.62, dir: 3, puff: 0.7, edge: 0.05 }); p.piece(blob([[9.0, 0, 1], [10, 0.7], [12, 1.0], [15, 1.1, 1], [15, 0, 1]]), { tone: 0.62, dir: 3, puff: 0.5, edge: 0.05 });
      for (let i = 0; i < 130; i++) flower(p, -14.5 + q() * 13, 0.8 + q() * 0.9, 0.13 + q() * 0.1, q, 0.35 + q() * 0.4);
      f.push({ p, z: -5.0, from: 'down', self: 0.2, id: 'bed' });
    }
    { // flowers at your feet
      const p = new Plate(-13, -1, 26, 5, 74), q = seeded(70);
      for (const side of [-1, 1]) for (let i = 0; i < 62; i++) {
        const t = q(), x = side < 0 ? -12.5 + t * 9.0 : 3.6 + t * 9.0, edge = side < 0 ? 1 - t : t, h = 0.3 + edge * 2.9 * (0.6 + q() * 0.5);
        branch(p, [[x + (q() - 0.5) * 0.4, -1], [x + (q() - 0.5) * 0.3, h * 0.4], [x, h]], 0.035, 0.02, { tone: 0.4 });
        for (let k = 0; k < 3; k++) leaf(p, x, h * (0.15 + k * 0.25), 0.35 + q() * 0.4, q() > 0.5 ? 0.5 + q() * 0.5 : 2.2 + q() * 0.5, { tone: 0.35 });
        flower(p, x, h, 0.22 + q() * 0.28, q, 0.75 + q() * 0.25);
      }
      f.push({ p, z: -0.8, from: 'down', self: 0.3, id: 'fleurs' });
    }
    if (day) { // "in the farthest corner of the hermitage garden": the tombstone of old Father Job (VII.1)
      const p = new Plate(-9, 0, 6.4, 4.4, 100);
      for (const [x, y, w, h] of [[-8.05, 0.6, 0.32, 3.5], [-8.6, 2.9, 1.42, 0.3], [-8.3, 3.5, 0.82, 0.24]]) p.piece(rect(x, y, w, h), { tone: 0.8, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(poly([[-8.5, 1.7], [-7.3, 1.3], [-7.3, 1.55], [-8.5, 1.95]]), { tone: 0.8, dir: 160, edge: 0.05 });
      p.piece(blob([[-8.7, 0, 1], [-8.6, 0.96], [-6, 1.04], [-3.3, 0.94], [-3.1, 0, 1]]), { tone: 0.75, dir: 0, puff: 0.2, edge: 0.06 }); p.line(open([[-8.3, 0.7], [-3.5, 0.68]]), 0.05); for (let i = 0; i < 16; i++) p.line(open([[-8.8 + i * 0.38, 0], [-8.9 + i * 0.39, 0.3 + (i % 3) * 0.14]]), 0.05, 0.8, 90);
      f.push({ p, z: -4.4, from: 'left', id: 'grave' });
    } else f.push(...feastFlats());
    return { flats: [...f, ...K.cellFront({ night: !day })], floor: floorGrass(12) };
  }
  /* Alyosha's dream: "Why is the room growing wider? ... It's the marriage, the wedding ... And who is getting up there from the great table?" (VII.4) */
  function feastFlats() {
    const { put, FULL } = KT.KIT, r = seeded(33), f = [];
    f.push(put(-6.4, FULL, p => {
      p.piece(rect(-13, 0, 26, 12.4), { tone: 0.86, dir: 0 }); for (let i = 0; i < 24; i++) for (let j = 0; j < 14; j++) if (r() > 0.55) p.line(open([[-13 + j * 1.9 + (i % 2) * 0.9, i * 0.52], [-12 + j * 1.9 + (i % 2) * 0.9, i * 0.52]]), 0.035);
      for (const x of [-7.6, -2.6, 2.4, 7.4]) { p.piece(blob([[x - 1.9, 1.2, 1], [x - 1.9, 5.6], [x - 1.3, 7.2], [x, 7.9], [x + 1.3, 7.2], [x + 1.9, 5.6], [x + 1.9, 1.2, 1]]), { tone: 1, dir: 0, puff: 0.14, edge: 0.08 }); p.piece(blob([[x - 1.55, 1.2, 1], [x - 1.55, 5.5], [x - 1.05, 6.9], [x, 7.5], [x + 1.05, 6.9], [x + 1.55, 5.5], [x + 1.55, 1.2, 1]]), { tone: [x, 1, 0.75, x, 7.5, 0.2], dir: 0, edge: 0.05 }); for (const [a, b] of [[x - 0.8, 6.2], [x + 0.6, 6.6], [x + 0.9, 5.4]]) p.piece(blob([[a, b + 0.16, 1], [a + 0.05, b + 0.05], [a + 0.16, b, 1], [a + 0.05, b - 0.05], [a, b - 0.16, 1], [a - 0.05, b - 0.05], [a - 0.16, b, 1], [a - 0.05, b + 0.05]]), { tone: 1 }); }
      for (let k = 0; k < 6; k++) { const a = -12.6 + k * 5; for (let i = 0; i < 17; i++) { const u = i / 16, x = a + u * 5, y = 9.6 - Math.sin(u * 3.14) * 1.2; leaf(p, x, y, 0.62, i * 1.7, { tone: 0.25 + (i % 3) * 0.25 }); if (i % 4 === 2) for (let g = 0; g < 7; g++) p.piece(oval(x + (g % 3 - 1) * 0.13, y - 0.3 - Math.floor(g / 3) * 0.2, 0.1), { tone: 0.5, puff: 0.05, edge: 0.03 }); } }
    }, { id: 'feast', self: 0.16 }));
    f.push(put(-5.9, [-13, 0, 26, 12], p => { const o = [-10.6, 5.2]; for (let i = 0; i < 13; i++) { const a = -0.36 + i * 0.13, l = 12 + (i % 3) * 5; p.piece(poly([[o[0], o[1]], [o[0] + Math.cos(a) * l - Math.sin(a) * 0.32, o[1] + Math.sin(a) * l + Math.cos(a) * 0.32], [o[0] + Math.cos(a) * l + Math.sin(a) * 0.32, o[1] + Math.sin(a) * l - Math.cos(a) * 0.32]]), { tone: 1, dir: a * 57 }); } p.piece(oval(o[0], o[1], 3.1), { tone: 1, dir: 0 }); }, { id: 'glory', self: 1.1, spot: '#ffe2a0', spotK: 0.5, from: 'left', ppu: 88 })); // "Do you see our Sun, do you see Him?"
    f.push(put(-4.3, [-6.8, 0, 11.8, 4], p => {
      p.piece(blob([[-6.4, 0, 1], [-6.3, 1.9, 1], [4.5, 1.9, 1], [4.6, 0, 1], [2, 0.08], [-1, 0.03], [-4, 0.1]]), { tone: 1, dir: 90, puff: 0.3, edge: 0.06 }); K_folds(p); p.piece(rect(-6.4, 1.8, 11, 0.16), { tone: 1, dir: 0, puff: 0.05, edge: 0.05 });
      for (const x of [-5.6, -2.2, 1.6, 3.9]) { p.piece(blob([[x - 0.14, 1.95, 1], [x - 0.3, 2.3], [x - 0.12, 2.66], [x - 0.16, 2.86, 1], [x + 0.16, 2.86, 1], [x + 0.12, 2.66], [x + 0.3, 2.3], [x + 0.14, 1.95, 1]]), { tone: 0.55, dir: 0, puff: 0.12, edge: 0.05 }); p.line(open([[x + 0.13, 2.76], [x + 0.36, 2.6], [x + 0.24, 2.3]]), 0.06, 1); }
      for (const x of [-4.4, 0.1, 2.8]) { p.piece(oval(x, 2.06, 0.46, 0.17), { tone: 0.8, dir: 20, puff: 0.12, edge: 0.05 }); for (const d of [-0.16, 0.06, 0.24]) p.line(open([[x + d, 2.16], [x + d + 0.07, 1.98]]), 0.03, 0.2); }
      for (const x of [-3.4, -1.0]) { p.piece(blob([[x - 0.5, 2.24, 1], [x + 0.5, 2.24, 1], [x + 0.2, 1.96], [x - 0.2, 1.96]]), { tone: 0.9, dir: 0, edge: 0.05 }); for (let k = 0; k < 6; k++) p.piece(oval(x - 0.32 + k * 0.13, 2.34 + (k % 2) * 0.12, 0.12), { tone: 0.6, puff: 0.06, edge: 0.03 }); }
    }, { id: 'ftable', self: 0.1 }));
    f.push(put(-4.0, [4.9, 0, 4.8, 2.4], p => { for (const [x, s] of [[5.7, 1], [7.1, 1.12], [8.5, 1]]) { p.piece(blob([[x - 0.3 * s, 0, 1], [x - 0.62 * s, 0.7 * s], [x - 0.5 * s, 1.4 * s], [x - 0.3 * s, 1.6 * s], [x - 0.38 * s, 1.84 * s, 1], [x + 0.38 * s, 1.84 * s, 1], [x + 0.3 * s, 1.6 * s], [x + 0.5 * s, 1.4 * s], [x + 0.62 * s, 0.7 * s], [x + 0.3 * s, 0, 1]]), { tone: 0.7, dir: 0, puff: 0.35, edge: 0.06 }); for (const y of [1.1, 1.22]) p.line(open([[x - 0.56 * s, y * s], [x + 0.56 * s, y * s]]), 0.045); } }, { id: 'fjars' })); // "Fill the waterpots with water"
    return f;
  }
  const K_folds = p => { for (let i = 0; i < 24; i++) { const x = -6.2 + i * 0.46; p.line(open([[x, 1.7], [x + 0.05, 0.8], [x - 0.04, 0.1]]), 0.05, 0.25, 90); } };
  function flower(p, x, y, s, r, tone) {
    const n = 9 + Math.floor(r() * 5), a0 = r() * 6;
    for (const [k, m] of [[1, tone], [0.62, tone * 1.15]]) for (let i = 0; i < n; i++) { const a = a0 + i / n * 6.283 + k, c = Math.cos(a) * s * k, d = Math.sin(a) * s * k * 0.75; p.piece(blob([[x, y], [x + c * 0.6 - d * 0.3, y + d * 0.6 + c * 0.22], [x + c * 1.05, y + d * 1.05], [x + c * 0.6 + d * 0.3, y + d * 0.6 - c * 0.22]]), { tone: Math.min(1, m), dir: a * 57.3, edge: 0.02 }); }
    p.piece(oval(x, y, s * 0.2, s * 0.16), { tone: 0.95, dir: 30, edge: 0.02 });
  }

  /* ---------- the theatre itself ---------- */
  function drape(side) { // a stage curtain, tied back
    const p = new Plate(-3.2, -1.2, 3.6, 13, 80), r = seeded(side > 0 ? 5 : 6);
    for (let i = 0; i < 6; i++) { const a = -3.2 + i * 0.52; p.piece(blob([[a, 11.8, 1], [a + 0.66, 11.8, 1], [a + 0.6 - i * 0.05, 7], [a * 0.72 - 0.55, 3.4], [a * 0.8 - 0.35, 0.8], [a * 0.85 - 0.2, -1.2, 1], [a * 0.85 - 0.75, -1.2, 1], [a * 0.8 - 0.85, 1.0], [a * 0.72 - 0.9, 3.4], [a - i * 0.04, 7]]), { tone: 0.5 * (0.8 + r() * 0.4), dir: 88, puff: 0.3, edge: 0.05 }); }
    p.piece(blob([[-3.2, 3.75], [-2.1, 3.45], [-0.6, 3.8], [-0.62, 3.45], [-2.1, 3.1], [-3.2, 3.4]]), { tone: 1, dir: 40, puff: 0.12, edge: 0.05 });
    for (let i = 0; i < 9; i++) p.piece(blob([[-0.95 + i * 0.04, 3.4], [-0.9 + i * 0.05, 3.4], [-0.98 + i * 0.075, 2.5], [-1.04 + i * 0.07, 2.5]]), { tone: 0.95, dir: 90, edge: 0.02 });
    return p;
  }
  function valance() {
    const p = new Plate(-12, 0, 24, 3.4, 82), r = seeded(2);
    p.piece(rect(-12, 1.0, 24, 2.4), { tone: 0.22, dir: 0, edge: 0.05 });
    for (let i = 0; i < 16; i++) { const x = -12 + i * 1.5; p.piece(blob([[x, 2.0, 1], [x + 1.5, 2.0, 1], [x + 1.42, 1.1], [x + 0.75, 0.42], [x + 0.08, 1.1]]), { tone: 0.5, dir: 90, puff: 0.35, edge: 0.05 }); p.line(open([[x + 0.03, 1.25], [x + 0.75, 0.55], [x + 1.47, 1.25]]), 0.05, 1, 0); p.piece(oval(x + 0.75, 0.32, 0.09, 0.16), { tone: 1, dir: 90, edge: 0.03, puff: 0.08 }); }
    p.piece(rect(-12, 1.92, 24, 0.34), { tone: 0.95, dir: 0, puff: 0.14, edge: 0.05 });
    for (let i = 0; i < 48; i++) p.cut(oval(-11.75 + i * 0.5, 2.09, 0.06), { tone: 0 });
    return p;
  }
  function apron() { const p = new Plate(-12, -2.2, 24, 2.4, 82); p.piece(rect(-12, -0.12, 24, 0.3), { tone: 0.5, dir: 0, edge: 0.05 }); p.piece(rect(-12, -2.2, 24, 2.05), { tone: 0.1, dir: 0, edge: 0.04 }); return p; }

  function curtain() { // the front curtain: heavy folds, a gold band and a fringe along the hem
    const p = new Plate(-13, -6, 26, 12, 72), r = seeded(17);
    p.piece(rect(-13, -6, 26, 12), { tone: 0.2, dir: 90, edge: 0.02 });
    for (let x = -13.4; x < 13; ) { const w = 0.62 + r() * 0.55, a = r() * 0.1 - 0.05; p.piece(blob([[x, 6, 1], [x + w, 6, 1], [x + w * 1.02 + a, 0], [x + w * 1.1, -5.6, 1], [x - w * 0.08, -5.6, 1], [x + a, 0]]), { tone: 0.42 * (0.75 + r() * 0.5), dir: 90, puff: 0.42, edge: 0.045 }); x += w * 0.93; }
    p.piece(rect(-13, -4.9, 26, 0.42), { tone: 0.95, dir: 0, puff: 0.16, edge: 0.05 });
    for (let i = 0; i < 52; i++) p.cut(poly([[-12.95 + i * 0.5, -4.69], [-12.75 + i * 0.5, -4.55], [-12.55 + i * 0.5, -4.69], [-12.75 + i * 0.5, -4.83]]), { tone: 0 });
    for (let i = 0; i < 130; i++) p.piece(blob([[-13 + i * 0.2, -5.45, 1], [-12.84 + i * 0.2, -5.45, 1], [-12.82 + i * 0.2, -5.95], [-13.02 + i * 0.2, -5.95]]), { tone: 0.9, dir: 90, edge: 0.02, puff: 0.05 });
    return p;
  }
  Object.assign(KT, { SETS: { cell, garden, cana }, THEATRE: { drape, valance, apron, curtain }, STARS, WIN, seeded, KIT: { open, boards, logs, leaf, branch, folds, icon, hangingLamp, chair, pot, floorPlate, floorGrass, flower } });
})();
