/* Books VIII and IX, room by room. A front room hangs before the set behind it and is hauled up when the scene moves on: its flats are listed in KT.FRONT.
   See sets.js for the drawing helpers. */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, rect, seeded } = KT;
  const { open, leaf, branch, boards, logs, folds, icon, chair, pot, paper, window_, door, table, candlestick, flames, sofa, stove, bed, mirror, picture, curtain, beamTop, skyFlat, tree, fence, house, glowFlat, wheel, horse, carriage, flip, floorGrass, FL, put, FULL, frontFloor, armchair, samovar, bottle, cup, plate, balusters, chandelier, text, cover } = KT.KIT;

  const HOLE = { x: 6.25, w: 2.3, h: 5.4 }; // the way in at the right of every front room, as in sets-1.js
  const wayIn = (p, x = HOLE.x, w = HOLE.w, h = HOLE.h, tone = 0.85) => { p.piece(rect(x - 0.3, 0, w + 0.6, h + 0.3), { tone, dir: 90, puff: 0.12, edge: 0.06 }); p.hole(rect(x, 0, w, h)); };
  const dark = (id, x, w, h = 6.4, z = -3.98) => put(z, [x, 0, w, h], p => p.piece(rect(x, 0, w, h), { tone: 0.05, dir: 90 }), { id });
  const FRONT = KT.FRONT;

  /* Samsonov's upper floor: "a vast, dreary room that laid a weight of depression on the heart. It had a double row of windows, a gallery, marbled walls, and three immense chandeliers with glass lusters covered with shades" (VIII.1) */
  function merchantFront() {
    const f = [], r = seeded(14);
    f.push(put(-3.6, FULL, p => {
      p.piece(rect(-13, 0, 26, 12.4), { tone: 0.42, dir: 20 });
      for (let i = 0; i < 9; i++) for (const [y, h] of [[1.3, 4.8], [7.7, 4.6]]) { const x = -13 + i * 2.9; p.piece(rect(x, y, 2.84, h), { tone: 0.38 + r() * 0.14, dir: 15 + r() * 40, puff: 0.08, edge: 0.05 }); for (let k = 0; k < 3; k++) { const a = x + 0.3 + r() * 1.6, b = y + 0.3 + r() * (h - 1.6); p.line(open([[a, b], [a + 0.35, b + 0.3], [a + 0.5, b + 0.8], [a + 0.95, b + 1.1]]), 0.045, r() > 0.45 ? 0.85 : 0.04, 30); } }
      p.piece(rect(-13, 0, 26, 1.24), { tone: 0.3, dir: 0, puff: 0.1, edge: 0.06 });
      for (const x of [-4.9, -1.5, 1.9]) { window_(p, x, 2.3, 1.5, 3.2, { night: false, panes: [2, 3] }); window_(p, x, 8.4, 1.5, 1.9, { night: false, panes: [2, 2], sill: false }); }
      p.piece(rect(-13, 5.95, 26, 0.42), { tone: 0.75, dir: 0, puff: 0.16, edge: 0.06 }); balusters(p, -13, 13, 6.35, 1.35, 0.7, 0.66); // the gallery
      wayIn(p); wayIn(p, -9.2, 2.1, 5.0);
    }, { id: 'swall' }), dark('sdark', 5.6, 4.4), dark('sdarkL', -10.6, 4.4));
    f.push(put(-3.52, [-6.4, 0, 11.6, 2.8], p => { for (const x of [-5.6, -4.35, -3.1, -1.85, -0.6]) chair(p, x, 0.02, 1.1); }, { id: 'srow' })); // "rows of clumsy mahogany chairs along the walls"
    f.push(put(-2.95, [0.6, 0, 6.2, 3.7], p => sofa(p, 1.0, 0, 5.2, { h: 1.75, tone: 0.34 }), { id: 'ssofa' }), put(-2.8, [-1.9, 0, 1.6, 2.6], p => chair(p, -1.1, 0, 0.92), { id: 'slow' }), put(-3.0, [-7.1, 0, 1.8, 2.8], p => chair(p, -6.2, 0, 1.08), { id: 'sdoor' }));
    f.push(put(-2.3, [-8.4, 6.0, 16.8, 8], p => { for (const x of [-6.2, 0, 6.2]) chandelier(p, x, 8.3, 0.95, true); }, { id: 'schand' }));
    f.push(frontFloor('sfloor', 9, 0.42));
    return f;
  }
  FRONT.merchant = ['swall', 'sdark', 'sdarkL', 'srow', 'ssofa', 'slow', 'sdoor', 'schand'];

  /* The forester's hut (VIII.2): "They went into that room and lighted a tallow candle. The hut was extremely overheated." Two little windows, a bench, a table, the stove; the passage beyond the door */
  function forester() {
    const f = [skyFlat('night', { seed: 52, stars: 30 })];
    f.push({ ...skyFlat('dawn', { seed: 53 }), z: -11.4, id: 'morning', self: 1 });
    f.push(put(-8.6, [-3, 0, 14, 11], p => { const r = seeded(8); for (const [x, h] of [[-0.6, 9.5], [2.2, 10.6], [4.4, 9.8], [7.2, 10.8]]) KT.KIT.pine(p, x, h, r, 0.2); }, { from: 'up' }));
    f.push(put(-6.4, FULL, p => {
      logs(p, -13, 0, 26, 12.4, { size: 0.66, tone: 0.36, r: seeded(52) }); for (const x of [0.6, 4.6]) window_(p, x, 4.2, 1.5, 1.6, { shut: false });
      p.piece(rect(-5.2, 0, 2.7, 5.4), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 }); p.hole(rect(-4.9, 0, 2.1, 5.1)); icon(p, 7.5, 6.0, 1.2, 1.6);
      p.piece(rect(-1.7, 3.6, 1.6, 0.16), { tone: 0.8, dir: 0, edge: 0.05 }); for (const x of [-1.4, -0.7]) p.piece(blob([[x - 0.2, 3.76, 1], [x - 0.24, 4.2], [x + 0.24, 4.2], [x + 0.2, 3.76, 1]]), { tone: 0.6, dir: 0, puff: 0.12, edge: 0.05 });
    }), put(-7.2, [-6.0, 0, 4.6, 6], p => p.piece(rect(-6.0, 0, 4.6, 6), { tone: 0.09, dir: 90 })));
    for (const [id, x] of [['paneA', 0.6], ['paneB', 4.6]]) f.push(put(-6.34, [x, 4.2, 1.5, 1.6], p => { p.piece(rect(x, 4.2, 1.5, 1.6), { tone: 0.75, dir: 90, edge: 0.05 }); for (const [a, b] of [[0.12, 0.12], [0.8, 0.12], [0.12, 0.85], [0.8, 0.85]]) p.hole(rect(x + a, 4.2 + b, 0.58, 0.62)); }, { id, hinge: x }));
    f.push(put(-6.3, [-4.9, 0, 2.1, 5.1], p => door(p, -4.9, 0, 2.1, 5.1, { tone: 0.5 }), { id: 'hutdoor', hinge: -4.9, from: 'left' }));
    f.push(put(-5.6, [-9.6, 0, 4.4, 10], p => { // a whitewashed peasant stove: a sleeping shelf, a niche, the fire
      p.piece(rect(-9.2, 0, 3.5, 5.0), { tone: 0.42, dir: 0, puff: 0.3, edge: 0.07 }); p.piece(rect(-9.4, 4.9, 3.9, 0.3), { tone: 0.6, dir: 0, puff: 0.1, edge: 0.06 }); p.piece(rect(-8.4, 5.2, 1.3, 4.6), { tone: 0.36, dir: 90, puff: 0.2, edge: 0.06 }); const r = seeded(4); for (let i = 0; i < 26; i++) { const x = -9.0 + r() * 2.8, y = 0.3 + r() * 4.2; p.line(open([[x, y], [x + 0.35, y + 0.04]]), 0.03, 0.1); }
      p.piece(blob([[-8.7, 2.7, 1], [-8.7, 3.6], [-8.3, 3.95], [-7.9, 3.6], [-7.9, 2.7, 1]]), { tone: 0.05, edge: 0.05 }); p.piece(blob([[-8.5, 0.3, 1], [-8.5, 1.2], [-7.4, 1.7], [-6.3, 1.2], [-6.3, 0.3, 1]]), { tone: 0.03, edge: 0.07 });
    }, { from: 'left' }));
    f.push(put(-5.5, [-8.9, 0.2, 3, 1.6], p => { p.piece(blob([[-8.2, 0.4, 1], [-8.2, 0.95], [-7.4, 1.2], [-6.6, 0.95], [-6.6, 0.4, 1]]), { tone: 1, dir: 20 }); for (let i = 0; i < 9; i++) p.cut(oval(-8.0 + i * 0.16, 0.55 + (i % 3) * 0.13, 0.07), { tone: 0.1 }); }, { self: 0.8, spot: '#ff7a38', spotK: 1, from: 'left' }));
    f.push(put(-4.7, [-2.4, 0, 12.4, 2.4], p => { p.piece(rect(-2.2, 1.05, 12.0, 0.3), { tone: 0.75, dir: 0, puff: 0.1, edge: 0.05 }); for (const x of [-1.8, 2.0, 5.6, 9.2]) p.piece(rect(x, 0, 0.26, 1.1), { tone: 0.6, dir: 90, edge: 0.05 }); }, { from: 'right' }));
    f.push(put(-4.66, [2.3, 1.2, 2.6, 1.3], p => p.piece(blob([[2.6, 1.35], [2.5, 1.8], [3.2, 2.12], [4.1, 1.98], [4.5, 1.35]]), { tone: 0.3, dir: 40, puff: 0.3, edge: 0.06 }), { id: 'coatpillow', from: 'right' })); // "his coat crushed up under his head for a pillow"
    f.push(put(-3.1, [-5.8, 0, 4.8, 3.4], p => { table(p, -3.4, 0, 3.8, 1.9, { cloth: false, tone: 0.7 }); p.piece(rect(-5.3, 1.82, 3.8, 0.2), { tone: 0.8, dir: 0, edge: 0.05 }); samovar(p, -4.65, 2.02, 0.85); p.piece(blob([[-3.8, 2.02], [-3.8, 2.2], [-3.4, 2.3], [-3.15, 2.16], [-3.2, 2.02]]), { tone: 0.7, dir: 30, puff: 0.1, edge: 0.05 }); }, { from: 'down', id: 'hutboard' }));
    f.push(put(-3.05, [-3.4, 1.9, 1.2, 1.6], p => { bottle(p, -2.75, 2.02, 1.15, 0.7); }, { id: 'flaskA', from: 'down' }), put(-3.04, [-3.6, 1.9, 1.5, 0.6], p => { p.g.save(); p.g.translate(-3.4, 2.2); p.g.rotate(-1.5); bottle(p, 0, 0, 1.0, 0.5); p.g.restore(); }, { id: 'flaskB', from: 'down' }));
    f.push(put(-3.02, [-2.5, 1.9, 1, 1.2], p => candlestick(p, -2.0, 2.02, 0.55), { id: 'hutcandle', from: 'down' }), { ...flames([[-2.0, 2.58, 0.9]], -2.98), id: 'hutflame' });
    const smoke = (id, z, y, sd, v) => put(z, [-16, y, 44, 4.4], p => { for (const o of [0, 14, 28]) { const r = seeded(sd); for (let i = 0; i < 9; i++) { const x = -16 + o + r() * 12, h = y + 0.4 + r() * 3.4, w = 2 + r() * 2.6; p.line(open([[x - w * 0.5, h], [x - w * 0.2, h + 0.28], [x + w * 0.15, h - 0.14], [x + w * 0.42, h + 0.22], [x + w * 0.62, h + 0.08], [x + w * 0.56, h - 0.14], [x + w * 0.46, h - 0.02]]), 0.07 + r() * 0.05, 0.95, 0); } } }, { id, self: 0.35, drift: { v, every: 14 }, ppu: 44, from: 'up' });
    f.push(smoke('smokeA', -4.3, 3.3, 8, 0.55), smoke('smokeB', -3.5, 4.9, 17, 0.8), smoke('smokeC', -1.7, 5.6, 26, 1.1));
    return { flats: [...f, ...merchantFront()], floor: FL.wood(55, 0.4) };
  }

  /* The market square: Grushenka's lodge on the left; on the right Samsonov's "very large and gloomy old house of two stories" (VIII.1), its gate, and one window open to the room behind */
  const UP2 = { x: 7.0, y: 5.75, w: 2.1, h: 2.3 };
  function street({ time = 'dusk', lamp = true, room = 'none' } = {}) {
    const f = [skyFlat(time, { seed: 31, stars: time === 'night' ? 50 : 0 })], night = time === 'night';
    f.push(put(-9.8, [-14, 0, 28, 10.5], p => {
      house(p, -6.4, 3.6, 4.0, { cols: 2, rows: 2, roof: 1.3, stone: true, r: seeded(3) });
      p.piece(rect(-1.4, 0, 1.7, 6.4), { tone: 0.9, dir: 0, puff: 0.5, edge: 0.05 }); p.piece(blob([[-1.2, 6.4, 1], [-1.65, 7.1], [-1.4, 7.8], [-0.55, 9.0, 1], [0.3, 7.8], [0.55, 7.1], [0.1, 6.4, 1]]), { tone: 0.8, dir: 90, puff: 0.6, edge: 0.05 }); p.line(open([[-0.55, 8.9], [-0.55, 9.9]]), 0.1, 1, 90); p.line(open([[-0.85, 9.5], [-0.25, 9.5]]), 0.09, 1, 0);
      p.piece(blob([[-0.8, 4.0, 1], [-0.8, 4.9], [-0.55, 5.2], [-0.3, 4.9], [-0.3, 4.0, 1]]), { tone: 0.05, edge: 0.04 });
      house(p, 1.0, 3.2, 3.2, { cols: 2, rows: 1, roof: 1.5, r: seeded(6) });
    }, { from: 'left', self: 0.12 }));
    f.push(put(-6.6, [-13, 0, 6.6, 7.2], p => { // "she had lodgings in the house of the widow Morozov": the small wooden lodge in the yard
      house(p, -12.6, 5.4, 3.9, { cols: 2, rows: 1, roof: 1.7, tone: 0.6, r: seeded(9) }); p.piece(rect(-9.3, 0, 1.9, 3.75), { tone: 0.9, dir: 90, puff: 0.1, edge: 0.06 }); p.hole(rect(-9.05, 0, 1.4, 3.5));
    }, { from: 'left' }), put(-6.9, [-9.6, 0, 2.6, 4.2], p => p.piece(rect(-9.6, 0, 2.6, 4.2), { tone: 0.05 }), { from: 'left' }), put(-6.55, [-9.05, 0, 1.4, 3.5], p => door(p, -9.05, 0, 1.4, 3.5, { tone: 0.5 }), { from: 'left', id: 'lodgedoor', hinge: -9.05 }));
    f.push(put(-5.6, [1.0, 0, 13, 12.2], p => {
      p.piece(rect(4.4, 0, 9.6, 9.0), { tone: 0.42, dir: 0, edge: 0.07 }); const r = seeded(12); for (let i = 0; i < 18; i++) for (let j = 0; j < 9; j++) if (r() > 0.45) p.line(open([[4.5 + j * 1.1 + (i % 2) * 0.55, i * 0.5], [5.2 + j * 1.1 + (i % 2) * 0.55, i * 0.5]]), 0.035);
      for (let i = 0; i < 9; i++) p.piece(rect(4.35, 0.1 + i, i % 2 ? 0.9 : 0.6, 0.86), { tone: 0.62, dir: 0, puff: 0.08, edge: 0.05 });
      p.piece(poly([[4.0, 9.0], [5.6, 10.9], [14, 10.9], [14, 9.0]]), { tone: 0.3, dir: 60, puff: 0.2, edge: 0.07 }); p.piece(rect(4.0, 8.85, 10, 0.34), { tone: 0.8, dir: 0, puff: 0.1, edge: 0.06 }); p.piece(rect(4.3, 4.55, 9.7, 0.3), { tone: 0.7, dir: 0, puff: 0.08, edge: 0.05 });
      for (const x of [5.4, 8.0, 10.6]) { p.piece(rect(x - 0.18, 1.5, 1.56, 2.4), { tone: 0.75, dir: 90, edge: 0.06 }); p.piece(rect(x, 1.65, 1.2, 2.1), { tone: 0.05, dir: 45, edge: 0.04 }); for (let k = 1; k < 4; k++) p.piece(rect(x + k * 0.3 - 0.025, 1.65, 0.05, 2.1), { tone: 0.8, dir: 90 }); } // barred below
      { const { x, y, w, h } = UP2; p.piece(rect(x - 0.22, y - 0.2, w + 0.44, h + 0.4), { tone: 0.85, dir: 90, puff: 0.1, edge: 0.06 }); p.hole(rect(x, y, w, h)); }
      for (const x of [5.1, 10.4]) { p.piece(rect(x - 0.18, 5.6, 1.56, 2.6), { tone: 0.75, dir: 90, edge: 0.06 }); p.piece(rect(x, 5.75, 1.2, 2.3), { tone: 0.05, dir: 45, edge: 0.04 }); p.piece(rect(x + 0.57, 5.75, 0.06, 2.3), { tone: 0.7 }); p.piece(rect(x, 7.1, 1.2, 0.06), { tone: 0.7 }); }
      for (const x of [1.35, 3.75]) { p.piece(rect(x, 0, 0.62, 4.5), { tone: 0.6, dir: 0, puff: 0.14, edge: 0.06 }); p.piece(poly([[x - 0.14, 4.45], [x + 0.76, 4.45], [x + 0.31, 5.1]]), { tone: 0.8, dir: 0, puff: 0.1, edge: 0.05 }); } // the gate
      p.piece(rect(1.35, 3.95, 3.0, 0.4), { tone: 0.5, dir: 0, puff: 0.1, edge: 0.05 });
    }, { from: 'right' }), put(-5.9, [1.6, 0, 2.6, 4.2], p => p.piece(rect(1.6, 0, 2.6, 4.2), { tone: 0.08, dir: 90 }), { from: 'right' }), put(-5.55, [1.97, 0, 1.8, 3.95], p => { boards(p, 1.97, 0, 1.78, 3.9, { n: 5, vertical: true, tone: 0.5, r: seeded(4) }); for (const y of [0.7, 2.9]) p.piece(rect(1.97, y, 1.78, 0.2), { tone: 0.75, dir: 0, edge: 0.05 }); }, { from: 'right', id: 'gate', hinge: 3.75 }));
    const lit = room !== 'none';
    f.push(put(-7.3, [6.0, 4.6, 4.4, 4.4], p => { p.piece(rect(6.0, 4.6, 4.4, 4.4), { tone: lit ? 0.8 : 0.06, dir: 20 }); if (lit) { p.piece(rect(8.6, 5.9, 0.9, 1.3), { tone: 0.9, dir: 45, puff: 0.08, edge: 0.05 }); for (const y of [6.4, 7.3]) p.line(open([[6.4, y], [7.2, y + 0.4], [8.0, y + 0.3]]), 0.04, 0.2); } }, lit ? { self: 0.42, spot: '#ffcf80', spotK: 0.55, from: 'right' } : { from: 'right' }));
    if (lamp) { f.push(put(-4.0, [-5.6, 0, 2.2, 7.2], p => { p.piece(rect(-4.62, 0, 0.2, 5.4), { tone: 0.8, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(poly([[-5.0, 5.4], [-4.05, 5.4], [-3.85, 6.5], [-5.2, 6.5]]), { tone: 0.5, dir: 90, edge: 0.05 }); p.piece(poly([[-5.35, 6.5], [-3.7, 6.5], [-4.52, 7.1]]), { tone: 0.8, dir: 0, edge: 0.05 }); }, { from: 'left' })); f.push({ ...flames([[-4.52, 5.6, 1.8]], -3.95), id: 'lampflame' }); }
    f.push(put(-0.9, [-13, 0, 26, 1.5], p => { for (let i = 0; i < 8; i++) { const x = i < 4 ? -12.4 + i * 1.3 : 6.8 + (i - 4) * 1.4; p.piece(blob([[x - 0.24, 0, 1], [x - 0.24, 0.9], [x, 1.15], [x + 0.24, 0.9], [x + 0.24, 0, 1]]), { tone: 0.6, dir: 0, puff: 0.2, edge: 0.05 }); } }, { from: 'down', id: 'bollards' }));
    return { flats: room === 'khokhlakova' ? [...f, ...khokhFront()] : f, floor: FL.road(8) };
  }

  /* Madame Khokhlakova's drawing-room, with the "handsome bureau with numerous little drawers" (VIII.3) */
  function khokhFront() {
    const f = [];
    f.push(put(-3.6, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.62, motif: 'diamond', dado: 1.2, step: 1.3, r: seeded(5) }); window_(p, 2.7, 2.4, 2.0, 4.6, { night: true, panes: [2, 4], drapes: 0.85 }); mirror(p, -0.9, 4.2, 1.7, 2.7); picture(p, -8.6, 5.2, 1.5, 1.9, 1); wayIn(p); wayIn(p, -9.2, 2.1, 5.0); }, { id: 'kwall' }), dark('kdark', 5.6, 4.4), dark('kdarkL', -10.6, 4.4));
    f.push(put(-3.4, [-6.6, 0, 4.2, 5.2], p => {
      p.piece(rect(-6.1, 0.3, 3.3, 3.5), { tone: 0.7, dir: 0, puff: 0.12, edge: 0.06 }); p.piece(rect(-6.3, 3.75, 3.7, 0.24), { tone: 1, dir: 0, puff: 0.08, edge: 0.05 }); for (const x of [-6.05, -3.05]) p.piece(rect(x, 0, 0.24, 0.4), { tone: 0.6, edge: 0.05 });
      p.piece(rect(-5.7, 3.98, 2.5, 0.95), { tone: 0.75, dir: 0, puff: 0.08, edge: 0.05 }); for (let i = 0; i < 5; i++) { p.piece(rect(-5.62 + i * 0.49, 4.06, 0.43, 0.36), { tone: 0.95, dir: 0, puff: 0.04, edge: 0.035 }); p.piece(rect(-5.62 + i * 0.49, 4.48, 0.43, 0.36), { tone: 0.95, dir: 0, puff: 0.04, edge: 0.035 }); }
      for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { p.piece(rect(-5.98 + i * 1.05, 0.42 + j * 0.83, 0.98, 0.74), { tone: 0.95, dir: 0, puff: 0.07, edge: 0.05 }); p.piece(oval(-5.49 + i * 1.05, 0.79 + j * 0.83, 0.07), { tone: 0.4, edge: 0.03 }); }
    }, { id: 'kbureau' }));
    for (const [id, i, j] of [['kdrawA', 0, 3], ['kdrawB', 2, 2], ['kdrawC', 1, 1]]) f.push(put(-3.2, [-5.98 + i * 1.05, 0.3 + j * 0.83, 1.1, 1.0], p => { const x = -5.98 + i * 1.05, y = 0.42 + j * 0.83; p.piece(poly([[x, y + 0.3], [x + 0.98, y + 0.3], [x + 0.9, y + 0.8], [x + 0.08, y + 0.8]]), { tone: 0.12, dir: 0, edge: 0.04 }); p.piece(rect(x, y - 0.1, 0.98, 0.6), { tone: 1, dir: 0, puff: 0.08, edge: 0.05 }); p.piece(oval(x + 0.49, y + 0.2, 0.08), { tone: 0.35, edge: 0.03 }); }, { id }));
    f.push(put(-2.95, [-1.9, 0, 2, 2.8], p => chair(p, -0.9, 0, 1.12), { id: 'kseatA' }), put(-2.95, [2.9, 0, 2, 2.8], p => chair(p, 3.9, 0, 1.12), { id: 'kseatB' }), put(-2.8, [0.2, 0, 2.7, 3.4], p => { table(p, 1.5, 0, 1.9, 1.75, { tone: 0.9 }); p.piece(rect(1.42, 1.8, 0.16, 0.5), { tone: 0.9, dir: 90, edge: 0.04 }); p.piece(poly([[0.95, 2.3], [2.05, 2.3], [1.78, 3.0], [1.22, 3.0]]), { tone: 1, dir: 90, edge: 0.05 }); }, { id: 'ktable' }));
    f.push(put(-2.76, [0.9, 2.2, 1.2, 0.9], p => p.piece(poly([[0.98, 2.33], [2.02, 2.33], [1.76, 2.97], [1.24, 2.97]]), { tone: 1, dir: 90 }), { id: 'kshade', self: 0.95, spot: '#ffd070', spotK: 0.7 }));
    f.push(put(-1.9, [-1.7, 7.4, 3.4, 5], p => { p.line(open([[0, 8.4], [0, 12.2]]), 0.06, 0.9, 90); for (const s of [-1, 1]) for (const [a, b] of [[0.62, 8.1], [1.35, 8.3]]) { p.line(open([[0, 7.85], [s * a * 0.6, 7.7], [s * a, b]]), 0.08, 0.95, 0); p.piece(rect(s * a - 0.05, b, 0.1, 0.32), { tone: 1, dir: 90, edge: 0.03 }); } p.piece(blob([[-0.24, 8.0], [0, 8.45], [0.24, 8.0], [0, 7.55]]), { tone: 1, dir: 0, puff: 0.15, edge: 0.04 }); }, { id: 'kchand' }), { ...flames([[-1.35, 8.64], [-0.62, 8.44], [0.62, 8.44], [1.35, 8.64]], -1.85, 0.9), id: 'kflame' });
    f.push(frontFloor('kfloor', 7, 0.75));
    return f;
  }
  FRONT.khokhlakova = ['kwall', 'kdark', 'kdarkL', 'kbureau', 'kdrawA', 'kdrawB', 'kdrawC', 'kseatA', 'kseatB', 'ktable', 'kshade', 'kchand', 'kflame'];

  /* "Fenya was sitting with her grandmother, the old cook, Matryona, in the kitchen" (VIII.3): the stove, the trunk, and by the door the table with the brass mortar and its pestle */
  function kitchenFront() {
    const f = [], r = seeded(31);
    f.push(put(-3.6, FULL, p => {
      boards(p, -13, 0, 26, 12.4, { n: 24, vertical: true, dir: 90, tone: 0.42, r }); p.piece(rect(-13, 0, 26, 0.5), { tone: 0.6, dir: 0, puff: 0.1, edge: 0.05 });
      window_(p, -3.6, 3.5, 1.8, 2.3, { night: true, panes: [2, 2] }); icon(p, -1.0, 5.4, 1.1, 1.4);
      for (const y of [4.25, 5.95]) p.piece(rect(0.9, y, 4.5, 0.17), { tone: 0.9, dir: 0, puff: 0.05, edge: 0.05 });
      for (let i = 0; i < 5; i++) { p.piece(oval(1.35 + i * 0.88, 6.52, 0.4), { tone: 0.95, dir: 0, puff: 0.1, edge: 0.05 }); p.line(oval(1.35 + i * 0.88, 6.52, 0.24), 0.04); }
      for (const [x, w, h] of [[1.4, 0.42, 0.7], [2.45, 0.34, 0.5], [3.45, 0.46, 0.8], [4.6, 0.38, 0.6]]) { p.piece(blob([[x - w, 4.42, 1], [x - w * 1.1, 4.42 + h * 0.5], [x - w * 0.8, 4.42 + h, 1], [x + w * 0.8, 4.42 + h, 1], [x + w * 1.1, 4.42 + h * 0.5], [x + w, 4.42, 1]]), { tone: 0.7, dir: 0, puff: 0.18, edge: 0.05 }); p.line(open([[x - w * 0.7, 4.42 + h], [x, 4.42 + h + 0.4], [x + w * 0.7, 4.42 + h]]), 0.06, 0.9, 0); }
      for (const [x, y] of [[1.5, 3.95], [2.3, 3.95], [3.2, 3.95], [4.1, 3.95]]) { p.line(open([[x, y + 0.24], [x, y - 0.5]]), 0.07, 0.9, 90); p.piece(oval(x, y - 0.72, 0.22), { tone: 0.8, dir: 0, puff: 0.08, edge: 0.04 }); }
      wayIn(p);
    }, { id: 'qwall' }), dark('qdark', 5.6, 4.4));
    f.push(put(-3.4, [-10.6, 0, 5.6, 11], p => {
      p.piece(rect(-9.9, 0, 4.2, 4.9), { tone: 0.5, dir: 0, puff: 0.3, edge: 0.07 }); p.piece(rect(-10.1, 4.8, 4.6, 0.3), { tone: 0.75, dir: 0, puff: 0.1, edge: 0.06 }); p.piece(rect(-9.0, 5.1, 1.7, 5.8), { tone: 0.42, dir: 90, puff: 0.25, edge: 0.06 });
      const q = seeded(4); for (let i = 0; i < 30; i++) { const x = -9.7 + q() * 3.4, y = 0.3 + q() * 4.2; p.line(open([[x, y], [x + 0.35, y + 0.04]]), 0.03, 0.1); }
      p.piece(blob([[-8.9, 1.7, 1], [-8.9, 3.0], [-7.8, 3.7], [-6.7, 3.0], [-6.7, 1.7, 1]]), { tone: 0.03, edge: 0.08 }); p.piece(rect(-9.2, 1.45, 2.8, 0.28), { tone: 0.85, dir: 0, puff: 0.08, edge: 0.05 }); p.piece(blob([[-8.4, 0.1, 1], [-8.4, 0.8], [-7.8, 1.15], [-7.2, 0.8], [-7.2, 0.1, 1]]), { tone: 0.05, edge: 0.05 });
      p.line(open([[-5.55, 0.1], [-5.25, 4.4]]), 0.1, 0.85, 90); p.line(open([[-5.5, 5.1], [-5.42, 4.5], [-5.1, 4.45], [-4.98, 5.05]]), 0.09, 1, 0);
    }, { id: 'qstove' }));
    f.push(put(-3.36, [-9, 1.6, 2.4, 1.5], p => { p.piece(blob([[-8.6, 1.76, 1], [-8.5, 2.3], [-7.8, 2.7], [-7.1, 2.3], [-7.0, 1.76, 1]]), { tone: 1, dir: 20 }); for (let i = 0; i < 9; i++) p.cut(oval(-8.4 + i * 0.16, 1.95 + (i % 3) * 0.14, 0.07), { tone: 0.1 }); }, { id: 'qfire', self: 0.8, spot: '#ff7a38', spotK: 1 }));
    f.push(put(-2.95, [-3.3, 0, 3.3, 1.5], p => { p.piece(rect(-2.9, 0.06, 2.6, 0.84), { tone: 0.5, dir: 0, puff: 0.12, edge: 0.06 }); p.piece(blob([[-3.05, 0.86, 1], [-2.95, 1.22], [-0.25, 1.22], [-0.15, 0.86, 1]]), { tone: 0.75, dir: 0, puff: 0.2, edge: 0.06 }); for (const x of [-2.62, -1.68, -0.74]) p.piece(rect(x, 0.06, 0.17, 1.14), { tone: 0.95, dir: 90, edge: 0.04 }); p.piece(rect(-1.78, 0.62, 0.36, 0.36), { tone: 1, dir: 0, puff: 0.05, edge: 0.04 }); }, { id: 'qtrunk' }), put(-2.96, [0.2, 0, 2.0, 2.8], p => chair(p, 1.15, 0, 1.1), { id: 'qchair' }), put(-3.05, [-5.4, 0, 1.9, 1.3], p => { p.piece(rect(-5.2, 0.95, 1.5, 0.2), { tone: 0.85, dir: 0, puff: 0.06, edge: 0.05 }); for (const x of [-5.05, -4.0]) p.piece(rect(x, 0, 0.17, 0.98), { tone: 0.6, dir: 90, edge: 0.05 }); }, { id: 'qstool' }));
    f.push(put(-2.7, [3.0, 0, 3.4, 3.4], p => {
      table(p, 4.6, 0, 2.5, 1.9, { cloth: false, tone: 0.7 }); p.piece(rect(3.25, 1.82, 2.7, 0.2), { tone: 0.9, dir: 0, edge: 0.05 }); candlestick(p, 3.7, 2.02, 0.8); p.piece(blob([[4.05, 2.02, 1], [4.08, 2.28], [4.4, 2.42], [4.74, 2.28], [4.76, 2.02, 1]]), { tone: 0.75, dir: 20, puff: 0.14, edge: 0.05 });
      p.piece(blob([[5.1, 2.02, 1], [5.02, 2.14], [5.18, 2.24], [5.0, 2.8, 1], [5.76, 2.8, 1], [5.58, 2.24], [5.74, 2.14], [5.66, 2.02, 1]]), { tone: 1, dir: 0, puff: 0.18, edge: 0.05 });
    }, { id: 'qtable', spot: '#e2b04c', spotK: 0.12 }));
    f.push(put(-2.73, [5.0, 2.3, 1.4, 1.6], p => { p.line(open([[5.34, 2.5], [5.6, 3.36]]), 0.14, 1, 90); p.piece(oval(5.64, 3.48, 0.15), { tone: 1, dir: 0, puff: 0.08, edge: 0.04 }); }, { id: 'qpestle', spot: '#e2b04c', spotK: 1 }));
    f.push({ ...flames([[3.7, 2.86, 1]], -2.66), id: 'qflame' }, put(-3.52, [6.25, 0, 2.3, 5.4], p => door(p, 6.25, 0, 2.3, 5.4, { tone: 0.5 }), { id: 'qdoor', hinge: 8.55 }), frontFloor('qfloor', 17, 0.45));
    return f;
  }
  FRONT.kitchen = ['qwall', 'qdark', 'qstove', 'qfire', 'qtrunk', 'qchair', 'qstool', 'qtable', 'qpestle', 'qflame', 'qdoor'];

  /* Fyodor Pavlovitch's garden, seen from the bushes (VIII.4): far left "the strong high fence" and the bath-house, then the door from the house, "on the left-hand side", shut; the lighted window, and the red screen in the room */
  const WIN = { x: 1.35, y: 3.05, w: 3.9, h: 3.75 };
  function garden({ kitchen = false } = {}) {
    const f = [], r = seeded(17);
    { const p = new Plate(-16, -1, 32, 17, 60); p.piece(rect(-16, -1, 32, 17), { tone: [0, 1, 0.46, 0, 5, 0.3, 0, 12, 0.13], dir: 0, high: [0, 0, 0.6, 0, 14, 0] }); for (let i = 0; i < 60; i++) { const x = -15 + r() * 30, y = 6 + r() * 9; p.cut(oval(x, y, 0.02 + r() * 0.035), { tone: 1 }); } f.push({ p, z: -11, from: 'up', self: 0.34 }); }
    f.push(put(-9.4, [-14.5, 0, 14, 11.6], p => { const q = seeded(31); for (const [x, h, l] of [[-12.4, 10.4, 0.4], [-9.0, 9.2, -0.3], [-5.6, 10.6, 0.3]]) tree(p, x, h, { lean: l, r: q, tone: 0.4 }); }, { from: 'left', self: 0.3 }));
    f.push(put(-8.5, [-15, 0, 14, 5.4], p => fence(p, -15, -1.4, 4.7, { tone: 0.5, w: 0.62, r: seeded(31) }), { from: 'left', self: 0.3 }));
    f.push(put(-7.7, [-13.6, 0, 4.6, 6.4], p => { const q = seeded(32); logs(p, -13.2, 0, 3.5, 3.1, { size: 0.44, tone: 0.6, r: q, ends: -9.72 }); p.piece(poly([[-13.6, 2.95], [-11.4, 5.4], [-9.2, 2.95]]), { tone: 0.5, dir: 38, puff: 0.2, edge: 0.06 }); p.piece(rect(-11.4, 1.5, 0.6, 0.6), { tone: 0.06, dir: 0, edge: 0.06 }); }, { from: 'left', self: 0.26 }));
    f.push(put(-6.6, [-1.2, 1.4, 9, 7.6], p => { // the room: papered wall, the icons, "the looking-glass on the wall"
      p.piece(rect(-1.2, 1.4, 9, 7.6), { tone: 0.72, dir: 90 }); for (let i = 0; i < 9; i++) for (let j = 0; j < 8; j++) { const x = -0.9 + i * 1.0 + (j % 2) * 0.5, y = 1.8 + j * 0.92; p.cut(blob([[x, y + 0.17, 1], [x + 0.1, y], [x, y - 0.17, 1], [x - 0.1, y]]), { tone: 0.2, dir: 45 }); }
      icon(p, 4.35, 5.7, 0.95, 1.25, { child: false }); p.piece(rect(1.66, 4.5, 1.14, 1.8), { tone: 1, dir: 45, puff: 0.1, edge: 0.05 }); p.piece(rect(1.8, 4.64, 0.86, 1.52), { tone: 0.45, dir: 60, edge: 0.03 });
    }));
    f.push(put(-6.1, [3.2, 1.2, 4.6, 5.2], p => { const q = seeded(43); for (let i = 0; i < 4; i++) { const x = 3.35 + i * 1.05, o = i % 2 ? 0.18 : 0; p.piece(poly([[x, 1.2], [x + 1.03, 1.2], [x + 1.03, 5.5 + 0.18 - o], [x, 5.5 + o]]), { tone: i % 2 ? 0.55 : 0.9, dir: i % 2 ? 70 : 100, puff: 0.08, edge: 0.05 }); for (let k = 0; k < 4; k++) leaf(p, x + 0.3 + q() * 0.3, 2.2 + k * 0.8, 0.5, 0.6 + q() * 1.8, { tone: 0.15 }); } }, { spot: '#e0473c', spotK: 0.92 })); // "a red screen, 'Chinese,' as Fyodor Pavlovitch used to call it"
    f.push(put(-5.6, [0.4, 1.6, 5.2, 3.9], p => { // the table, the lamp, the decanter
      p.piece(blob([[0.8, 1.6, 1], [0.75, 2.95], [5.1, 2.95], [5.05, 1.6, 1]]), { tone: 0.9, dir: 92, puff: 0.3, edge: 0.04 }); p.piece(rect(0.6, 2.9, 4.7, 0.16), { tone: 1, dir: 0, edge: 0.04 });
      p.piece(blob([[4.45, 3.05, 1], [4.3, 3.25], [4.55, 3.45], [4.45, 3.95], [4.95, 3.95], [4.85, 3.45], [5.1, 3.25], [4.95, 3.05, 1]]), { tone: 0.9, dir: 0, puff: 0.12, edge: 0.03 }); p.piece(poly([[4.05, 4.05], [5.35, 4.05], [5.05, 4.85], [4.35, 4.85]]), { tone: 1, dir: 90, edge: 0.04 }); for (const x of [4.35, 4.7, 5.05]) p.line(open([[x, 4.05], [4.7 + (x - 4.7) * 0.62, 4.85]]), 0.035); p.piece(rect(4.6, 4.83, 0.2, 0.42), { tone: 1, dir: 90, edge: 0.03 });
      p.piece(blob([[2.0, 3.05, 1], [1.94, 3.45], [2.12, 3.72], [2.12, 4.1, 1], [2.3, 4.1, 1], [2.3, 3.72], [2.48, 3.45], [2.42, 3.05, 1]]), { tone: 0.5, dir: 90, puff: 0.12, edge: 0.04 }); p.piece(oval(2.21, 4.2, 0.11), { tone: 1, dir: 0, edge: 0.03 });
    }));
    f.push(put(-4.7, [-5.4, 0, 18.8, 11.4], p => { // the log wall with the window cut out of it, and the shut door
      const q = seeded(8); logs(p, -4.9, 0, 18.3, 9.0, { size: 0.56, tone: 0.72, r: q, ends: -4.92 }); p.piece(poly([[-5.4, 8.7], [13.4, 8.7], [13.4, 9.25], [-5.4, 9.25]]), { tone: 0.7, dir: 0, puff: 0.2, edge: 0.06 });
      for (let i = 0; i < 31; i++) p.piece(poly([[-5.4 + i * 0.62, 9.2], [-4.83 + i * 0.62, 9.2], [-4.5 + i * 0.62, 11.4], [-5.07 + i * 0.62, 11.4]]), { tone: 0.42 + q() * 0.14, dir: 82, edge: 0.04, puff: 0.12 });
      door(p, -4.25, 0.5, 1.65, 4.7, { tone: 0.55 });
      const { x, y, w, h } = WIN; p.piece(rect(x - 0.42, y - 0.2, w + 0.84, h + 0.75), { tone: 0.95, dir: 90, puff: 0.12, edge: 0.06 });
      p.piece(blob([[x - 0.62, y + h + 0.5, 1], [x + w * 0.2, y + h + 0.62], [x + w / 2, y + h + 1.15], [x + w * 0.8, y + h + 0.62], [x + w + 0.62, y + h + 0.5, 1], [x + w + 0.62, y + h + 0.28, 1], [x - 0.62, y + h + 0.28, 1]]), { tone: 0.95, dir: 0, puff: 0.14, edge: 0.06 });
      for (const d of [-0.95, -0.45, 0.45, 0.95]) p.cut(oval(x + w / 2 + d * 1.1, y + h + 0.5, 0.09), { tone: 0 }); p.cut(blob([[x + w / 2 - 0.24, y + h + 0.72], [x + w / 2, y + h + 0.96], [x + w / 2 + 0.24, y + h + 0.72], [x + w / 2, y + h + 0.58]]), { tone: 0 });
      p.hole(rect(x, y, w, h));
      for (const s of [-1, 1]) { const a = s < 0 ? x - 0.42 : x + w + 0.42, b = a + s * 1.35; p.piece(poly([[a, y - 0.1], [b, y - 0.35], [b, y + h + 0.3], [a, y + h + 0.05]]), { tone: 0.55, dir: 90, puff: 0.1, edge: 0.06 }); for (let k = 0; k < 9; k++) { const yy = y + 0.25 + k * 0.4; p.line(open([[a + s * 0.18, yy], [b - s * 0.16, yy + (yy - y - h / 2) * 0.05]]), 0.05); } }
    }, { from: 'right' }));
    for (const [id, x, hinge] of [['paneL', WIN.x, WIN.x], ['paneR', WIN.x + WIN.w / 2, WIN.x + WIN.w]]) f.push(put(-4.62, [x, WIN.y, WIN.w / 2, WIN.h], p => { p.piece(rect(x, WIN.y, WIN.w / 2, WIN.h), { tone: 1, dir: 90, edge: 0.07 }); for (let j = 0; j < 3; j++) p.hole(rect(x + 0.13, WIN.y + 0.13 + j * 1.2, WIN.w / 2 - 0.26, 1.08)); }, { id, hinge, from: 'right' }));
    f.push(put(-4.5, [-4.9, 0, 3, 0.7], p => { p.piece(rect(-4.75, 0, 2.6, 0.26), { tone: 0.8, dir: 0, puff: 0.08, edge: 0.05 }); p.piece(rect(-4.5, 0.26, 2.1, 0.25), { tone: 0.75, dir: 0, puff: 0.08, edge: 0.05 }); }, { from: 'right' }));
    { const { x, y, w } = WIN; f.push(put(-4.05, [x - 0.6, 0, w + 1.2, y + 0.3], p => { logs(p, x - 0.45, 0, w + 0.9, y - 0.25, { size: 0.56, tone: 0.72, r: seeded(80) }); p.piece(rect(x - 0.58, y - 0.28, w + 1.16, 0.34), { tone: 1, dir: 0, puff: 0.12, edge: 0.06 }); }, { from: 'right' })); } // the sill stands in front of him
    f.push(put(-2.9, [-3.2, 0, 8, 4.7], p => { // "several thick and high bushes of elder and whitebeam"
      const q = seeded(77); for (let i = 0; i < 24; i++) { const x = -1.4 + q() * 4.4, a = 0.9 + q() * 1.4, L = 1.2 + q() * 1.5; branch(p, [[x, 0], [x + Math.cos(a) * L * 0.4, L * 0.5], [x + Math.cos(a) * L, Math.sin(a) * L]], 0.04, 0.015, { tone: 0.5 }); }
      for (let i = 0; i < 300; i++) { const t = q(), x = -1.9 + q() * 5.2, top = 2.55 - Math.pow((x - 0.6) / 2.9, 2) * 1.2 + (q() - 0.5) * 0.4; leaf(p, x, Math.max(0.05, top * Math.sqrt(t)), 0.3 + q() * 0.22, q() * 6.28, { tone: 0.45 + q() * 0.5, cross: q() > 0.5 }); }
    }, { from: 'down', id: 'bush' }));
    f.push(put(-2.86, [-3.2, 0, 8, 4.7], p => { const q = seeded(91); for (let k = 0; k < 13; k++) { const x = -1.3 + q() * 4.2, y = 0.7 + q() * 1.55 * (1 - Math.pow((x - 0.7) / 3.2, 2)); for (let i = 0; i < 11; i++) { const bx = x + (q() - 0.5) * 0.42, by = y + (q() - 0.5) * 0.36; p.piece(oval(bx, by, 0.068), { tone: 1, dir: q() * 180, high: { r: [bx - 0.015, by + 0.02, 0, 0.9, 0.07, 0] }, edge: 0.02 }); } } }, { from: 'down', id: 'berries', spot: '#ff3b2e', spotK: 1, self: 0.22 }));
    f.push(put(-0.35, [-12, -0.8, 24, 11.5], p => { // black leaves close to your eye
      const q = seeded(63); branch(p, [[-12, 9.6], [-8.6, 9.2], [-5.6, 9.45], [-2.6, 8.7]], 0.2, 0.03, { tone: 0.3, dir: 0 });
      for (let i = 0; i < 95; i++) { const t = q(), x = -12 + t * 9.6; leaf(p, x, 9.45 - t * 0.7 + (q() - 0.55) * 1.5, 0.42 + q() * 0.35, -0.6 - q() * 1.9, { tone: 0.28 + q() * 0.3, cross: q() > 0.6 }); }
      for (let i = 0; i < 230; i++) { const x = -12 + q() * 24, s = 0.6 + q() * 0.75; if (x > -8.4 && x < 2 && q() > 0.35) continue; leaf(p, x, -0.7 + q() * 0.6, s, 1.57 + (q() - 0.5) * 1.5, { tone: 0.16 + q() * 0.26 }); }
    }, { from: 'left', id: 'leaves' }));
    return { flats: kitchen ? [...f, ...kitchenFront()] : f, floor: floorGrass(5) };
  }

  /* Where Grigory comes out "on the steps", sees that the little gate "stood wide open", and goes after the shadow (VIII.4). The yard slides off to the left when he runs; the bath-house and the garden fence come in from the right */
  function wall() {
    const f = [skyFlat('night', { seed: 19, stars: 60 })];
    f.push(put(-10.4, [-18, 0, 40, 11], p => { const r = seeded(4); for (const [x, h, l] of [[-13, 10.2, 0.5], [-6.5, 9.0, -0.3], [2.5, 9.8, 0.3], [6.2, 10.4, -0.2], [13.5, 9.6, -0.4]]) tree(p, x, h, { lean: l, tone: 0.42, r }); }, { id: 'ftrees', self: 0.24, ppu: 48 }));
    const W = { x: -2.4, y: 2.9, w: 2.0, h: 2.2 };
    f.push(put(-8.8, [-15, 0, 17.6, 8.6], p => { logs(p, -15, 0, 16.4, 5.9, { size: 0.5, tone: 0.55, r: seeded(8), ends: 1.4 }); p.piece(poly([[-15, 5.8], [1.9, 5.8], [0.6, 8.4], [-15, 8.4]]), { tone: 0.4, dir: 84, puff: 0.2, edge: 0.06 }); p.piece(rect(W.x - 0.26, W.y - 0.2, W.w + 0.52, W.h + 0.46), { tone: 0.95, dir: 90, puff: 0.1, edge: 0.05 }); p.hole(rect(W.x, W.y, W.w, W.h)); for (const [a, b] of [[W.x - 0.08, W.x - 0.72], [W.x + W.w + 0.08, W.x + W.w + 0.72]]) { p.piece(poly([[a, W.y], [b, W.y - 0.22], [b, W.y + W.h + 0.22], [a, W.y + W.h]]), { tone: 0.9, dir: 90, edge: 0.05 }); p.hole(poly([[a + (b - a) * 0.2, W.y + 0.14], [a + (b - a) * 0.82, W.y], [a + (b - a) * 0.82, W.y + W.h], [a + (b - a) * 0.2, W.y + W.h - 0.14]])); } }, { id: 'fhouse', self: 0.16 })); // "he saw his master's window open"
    f.push(put(-9.2, [-3.2, 2.4, 3.6, 3.4], p => { p.piece(rect(-3.2, 2.4, 3.6, 3.4), { tone: 0.85, dir: 90 }); p.piece(rect(-0.9, 2.6, 1.2, 2.2), { tone: 0.4, dir: 100, edge: 0.05 }); }, { id: 'fglow', self: 0.7, spot: '#ffc670', spotK: 0.7 }));
    f.push(put(-6.6, [-6.0, 0, 4.8, 6.6], p => { const q = seeded(33); logs(p, -5.4, 0, 3.6, 3.4, { size: 0.46, tone: 0.62, r: q, ends: -1.82 }); p.piece(poly([[-5.9, 3.25], [-3.6, 5.9], [-1.3, 3.25]]), { tone: 0.5, dir: 38, puff: 0.2, edge: 0.06 }); p.piece(rect(-4.2, 0, 1.1, 2.4), { tone: 0.12, dir: 90, edge: 0.06 }); p.piece(rect(-5.05, 1.7, 0.5, 0.5), { tone: 0.08, dir: 0, edge: 0.05 }); }, { id: 'fbath', self: 0.14 }));
    f.push(put(-4.1, [0.2, 0, 14, 5.7], p => { fence(p, 0.6, 14.2, 5.15, { tone: 0.55, w: 0.74, r: seeded(14) }); p.piece(rect(0.4, 0, 0.42, 5.3), { tone: 0.7, dir: 90, puff: 0.1, edge: 0.06 }); }, { id: 'ffence' }));
    f.push(put(-3.6, [-14, 0, 11.6, 12.4], p => { // the servants' lodge
      logs(p, -14, 0, 11.3, 8.0, { size: 0.58, tone: 0.55, r: seeded(21), ends: -2.72 }); p.piece(poly([[-14, 7.9], [-2.3, 7.9], [-3.0, 12.4], [-14, 12.4]]), { tone: 0.42, dir: 84, puff: 0.2, edge: 0.06 }); p.piece(rect(-14, 7.75, 11.75, 0.3), { tone: 0.75, dir: 0, puff: 0.1, edge: 0.05 });
      p.piece(rect(-7.6, 1.05, 2.7, 5.2), { tone: 0.85, dir: 90, puff: 0.12, edge: 0.06 }); p.hole(rect(-7.3, 1.05, 2.1, 4.9)); window_(p, -11.2, 3.4, 1.5, 1.9, { night: true, panes: [2, 2] });
    }, { id: 'gwall' }), put(-3.98, [-8.4, 0, 4.4, 6.6], p => p.piece(rect(-8.4, 0, 4.4, 6.6), { tone: 0.06, dir: 90 }), { id: 'gdark' }), put(-3.54, [-7.3, 1.05, 2.1, 4.9], p => door(p, -7.3, 1.05, 2.1, 4.9, { tone: 0.5 }), { id: 'gdoor', hinge: -7.3 }));
    f.push(put(-3.0, [-8.4, 0, 5.4, 1.4], p => { p.piece(rect(-8.1, 0, 3.7, 1.05), { tone: 0.45, dir: 0, edge: 0.06 }); for (const [x, w, y] of [[-8.2, 3.9, 0.85], [-4.5, 0.75, 0.5], [-3.8, 0.75, 0.16]]) p.piece(rect(x, y, w, 0.22), { tone: 0.9, dir: 0, puff: 0.07, edge: 0.05 }); p.piece(rect(-4.42, 0, 0.62, 0.52), { tone: 0.4, dir: 0, edge: 0.05 }); }, { id: 'gsteps' }));
    f.push(put(-3.5, [-2.8, 0, 13.6, 3.9], p => { const q = seeded(6); fence(p, -2.7, 1.7, 2.9, { tone: 0.5, w: 0.5, r: q }); fence(p, 4.5, 10.6, 2.9, { tone: 0.5, w: 0.5, r: q }); for (const x of [1.6, 4.2]) { p.piece(rect(x, 0, 0.4, 3.5), { tone: 0.7, dir: 90, puff: 0.1, edge: 0.06 }); p.piece(poly([[x - 0.1, 3.45], [x + 0.5, 3.45], [x + 0.2, 3.85]]), { tone: 0.8, dir: 0, edge: 0.05 }); } }, { id: 'gwicket' }), put(-3.4, [2.0, 0.1, 2.2, 3.0], p => { boards(p, 2.0, 0.15, 2.2, 2.7, { n: 5, vertical: true, tone: 0.55, r: seeded(4) }); for (const y of [0.6, 2.1]) p.piece(rect(2.0, y, 2.2, 0.2), { tone: 0.8, dir: 0, edge: 0.05 }); }, { id: 'ggate', hinge: 4.2 }));
    f.push(put(-0.9, [-12.6, -0.6, 25, 3.2], p => { const r = seeded(63); for (let i = 0; i < 260; i++) { const x = -12.6 + r() * 25, e = Math.max(0, Math.abs(x - 0.6) - 5.4) / 6; leaf(p, x, -0.55 + r() * 0.24, 0.34 + r() * 0.3 + e * 1.5, 1.57 + (r() - 0.5) * 1.3, { tone: 0.2 + r() * 0.35 }); } }, { from: 'down' }));
    { const p = new Plate(-14, 0, 28, 1.5, 60), r = seeded(5); p.piece(blob([[-14, 0.1, 1], [-7, 0.2], [0, 0.05], [7, 0.2], [14, 0.1, 1], [14, 1.3, 1], [6, 1.42], [-2, 1.28], [-9, 1.42], [-14, 1.3, 1]]), { tone: 0.85, dir: 0, edge: 0.05 }); for (let i = 0; i < 90; i++) p.cut(oval(-14 + r() * 28, 0.2 + r() * 1.0, 0.05 + r() * 0.06, 0.03), { tone: 0.2 }); f.push({ p, z: -2.75, floor: 0.03, from: 'down' }); } // the path
    f.push(put(-2.2, [-1.6, -0.3, 3.2, 1.2], p => { p.line(open([[-0.75, 0.2], [0.55, 0.32]]), 0.17, 1, 6); p.piece(oval(-0.86, 0.19, 0.2, 0.17), { tone: 1, dir: 0, puff: 0.1, edge: 0.05 }); p.piece(oval(0.64, 0.33, 0.13), { tone: 1, dir: 0, puff: 0.06, edge: 0.04 }); }, { id: 'pestle', spot: '#e2b04c', spotK: 1 }));
    return { flats: f, floor: FL.grass(15) };
  }
  FRONT.lodge = ['gwall', 'gdark', 'gdoor', 'gsteps', 'gwicket', 'ggate'];

  /* A country cart with three horses, heads to the right; the five flats move together (KT.CART) */
  const CART = ['nagA', 'nagB', 'nagC', 'cartBack', 'cartFront'];
  function threeHorses({ gallop = false } = {}) {
    const jog = (rate, up, phase, tip) => (gallop ? { jog: { rate, up, phase, tip } } : {});
    return [
      put(-4.0, [0.4, 0, 9.8, 6.6], p => horse(p, 5.55, gallop ? 0.75 : 0.3, 1.36, { gallop, tone: 0.85, phase: 2 }), { id: 'nagA', ...jog(7.2, 0.2, 1.2, 0.02), from: 'right' }),
      put(-3.4, [0.0, 0, 9.6, 6.6], p => horse(p, 4.6, gallop ? 0.3 : 0.1, 1.46, { gallop, tone: 0.5, phase: 0.6, bow: true }), { id: 'nagB', ...jog(7.2, 0.16, 0, 0.015), from: 'right' }),
      put(-3.7, [-8.6, 0.6, 7.4, 3.2], p => { p.piece(blob([[-8.2, 1.3, 1], [-8.45, 2.9, 1], [-2.0, 2.5, 1], [-1.5, 1.3, 1]]), { tone: 0.3, dir: 90, edge: 0.05 }); }, { id: 'cartBack', ...jog(9, 0.1, 0, 0.012), from: 'left' }),
      put(-2.9, [-0.4, 0, 9.6, 6.4], p => horse(p, 3.3, -0.05, 1.46, { gallop, tone: 0.9, phase: -0.8 }), { id: 'nagC', ...jog(7.2, 0.2, 2.1, 0.02), from: 'right' }),
      put(-2.75, [-8.8, 0, 11.5, 3.6], p => { p.piece(blob([[-8.3, 1.05, 1], [-8.6, 2.5, 1], [-7.9, 2.35], [-5, 2.0], [-2.1, 2.1, 1], [-1.4, 1.1, 1], [-5, 0.95]]), { tone: 0.75, dir: 6, puff: 0.3, edge: 0.06 }); for (const x of [-7.4, -6.2, -5.0, -3.8, -2.7]) p.line(open([[x, 1.05], [x - 0.1, 2.15]]), 0.06); wheel(p, -6.9, 0.85, 0.85); wheel(p, -2.8, 0.85, 0.85); p.line(open([[-1.6, 1.35], [2.4, 1.9]]), 0.14, 0.9, 8); const r = seeded(2); for (let i = 0; i < 40; i++) leaf(p, -7.8 + r() * 4.8, 2.0 + r() * 0.35, 0.5 + r() * 0.5, r() * 3.1, { tone: 0.75 }); }, { id: 'cartFront', ...jog(9, 0.1, 0, 0.012), from: 'left' }),
    ];
  }
  const roadFront = (id, seed = 8, z = -4.45, depth = 4.7) => { const p = new Plate(-14, 0, 28, depth, 60), r = seeded(seed); p.piece(rect(-14, 0, 28, depth), { tone: 0.3, dir: 0 }); for (let i = 0; i < 420; i++) { const x = -14 + r() * 28, y = r() * depth; p.piece(oval(x, y, 0.12 + r() * 0.14, 0.05 + r() * 0.05), { tone: 0.3 + r() * 0.4, dir: 0, puff: 0.05, edge: 0.02 }); } return { p, z, floor: 0.04, id, from: 'down' }; };

  /* Perkhotin's lodgings (VIII.5), "pistols, revolvers, daggers" on the wall (VIII.3), a wash-stand, a looking-glass, a table with a candle. In front of them later: Plotnikov's shop, with the cart and three horses at its door */
  function armoury() {
    const f = [];
    f.push(put(-6.3, FULL, p => {
      paper(p, -13, 0, 26, 12.4, { tone: 0.5, motif: 'stripe', dado: 1.6 });
      p.piece(rect(-1.4, 3.7, 6.0, 4.3), { tone: 0.35, dir: 30, puff: 0.1, edge: 0.06 }); for (let i = 0; i < 8; i++) p.cut(blob([[-1.0 + i * 0.73, 4.0], [-0.7 + i * 0.73, 4.25], [-1.0 + i * 0.73, 4.5], [-1.3 + i * 0.73, 4.25]]), { tone: 0.8, dir: 45 });
      const sabre = (x, y, a, L) => { const c = Math.cos(a), s = Math.sin(a), q = (u, v, k) => [x + u * c - v * s, y + u * s + v * c, k]; p.piece(blob([q(-L, -0.35, 1), q(-L * 0.4, 0.02), q(L * 0.6, 0.1), q(L * 0.6, -0.05), q(-L * 0.4, -0.12)]), { tone: 1, dir: a * 57, edge: 0.04 }); p.piece(blob([q(L * 0.58, 0.22), q(L * 0.7, 0.22), q(L * 0.72, -0.2), q(L * 0.58, -0.2)]), { tone: 1, dir: 0, edge: 0.04 }); p.piece(poly([q(L * 0.7, 0.08), q(L * 0.98, 0.04), q(L * 0.98, -0.12), q(L * 0.7, -0.06)]), { tone: 0.6, dir: 0, edge: 0.04 }); };
      sabre(1.6, 6.6, 0.62, 1.8); sabre(1.6, 6.6, 2.52, 1.8);
      const pistol = (x, y, m, k = 1) => { const q = (u, v, z) => [x + u * m * k, y + v * k, z]; p.piece(poly([q(-0.2, 0.1), q(1.35, 0.1), q(1.35, -0.08), q(-0.2, -0.12)]), { tone: 1, dir: 0, edge: 0.04 }); p.piece(blob([q(-0.15, 0.12, 1), q(-0.5, 0.02), q(-0.72, -0.55), q(-0.5, -0.6), q(-0.25, -0.18), q(0.15, -0.14, 1)]), { tone: 0.65, dir: 40, puff: 0.1, edge: 0.04 }); p.line(oval(...q(0.05, -0.24).slice(0, 2), 0.12 * k), 0.05, 1, 0); };
      pistol(-0.3, 5.5, 1); pistol(3.5, 5.5, -1); pistol(-0.4, 7.4, 1, 0.8); pistol(3.7, 7.4, -1, 0.8);
      for (const x of [0.8, 1.6, 2.4]) { p.piece(poly([[x - 0.09, 5.05], [x + 0.09, 5.05], [x, 4.1]]), { tone: 1, dir: 90, edge: 0.03 }); p.piece(rect(x - 0.22, 5.02, 0.44, 0.1), { tone: 1, dir: 0, edge: 0.03 }); p.piece(rect(x - 0.05, 5.1, 0.1, 0.35), { tone: 0.7, dir: 90, edge: 0.03 }); }
      window_(p, 7.0, 3.2, 2.2, 3.8, { night: true, drapes: 0.6 }); mirror(p, -5.2, 3.7, 1.5, 2.2); wayIn(p, -9.6, 2.3, 5.3);
    }), put(-6.8, [-10.4, 0, 4, 6], p => p.piece(rect(-10.4, 0, 4, 6), { tone: 0.06, dir: 90 })));
    f.push(put(-4.7, [-6.2, 0, 3.2, 3.4], p => { p.piece(rect(-5.7, 0, 2.3, 1.95), { tone: 0.6, dir: 90, puff: 0.12, edge: 0.05 }); p.piece(rect(-5.85, 1.9, 2.6, 0.18), { tone: 1, dir: 0, edge: 0.04 }); p.piece(blob([[-5.4, 2.62], [-4.55, 2.72], [-3.7, 2.62], [-4.05, 2.1], [-5.05, 2.1]]), { tone: 1, dir: 0, puff: 0.2, edge: 0.05 }); }, { from: 'left', id: 'wstand' }));
    f.push(put(-3.0, [2.2, 0, 4.4, 2.6], p => table(p, 4.4, 0, 3.6, 1.95, { tone: 0.75 }), { id: 'wtable', from: 'right' }), put(-2.95, [3.2, 1.9, 1, 1.3], p => candlestick(p, 3.6, 2.02, 0.85), { id: 'wcandle', from: 'right' }), { ...flames([[3.6, 2.9, 1]], -2.9), id: 'wflame' });
    f.push(put(-2.96, [4.3, 1.9, 2.0, 1.4], p => { p.piece(poly([[4.5, 2.5], [6.0, 2.5], [5.9, 3.1], [4.6, 3.1]]), { tone: 0.5, dir: 0, puff: 0.06, edge: 0.05 }); p.piece(rect(4.45, 2.02, 1.6, 0.5), { tone: 0.85, dir: 0, puff: 0.08, edge: 0.05 }); p.line(open([[4.7, 2.62], [5.6, 2.62]]), 0.09, 1, 0); p.line(open([[5.6, 2.62], [5.84, 2.82]]), 0.12, 0.8, 30); }, { id: 'wcase', from: 'right' }));
    f.push(put(-4.3, [-5.3, 2.4, 0.7, 1.9], p => { for (const [a, b] of [[-5.02, -4.94], [-4.92, -4.86], [-4.82, -4.76]]) p.line(open([[a, 4.1], [b, 3.3], [b + 0.03, 2.56]]), 0.05, 1, 90); }, { id: 'pwater', self: 0.2 }), put(-2.3, [-0.7, -0.1, 1.4, 1.0], p => { p.piece(blob([[-0.42, 0.06], [-0.46, 0.36], [-0.1, 0.62], [0.34, 0.46], [0.42, 0.12], [0.02, 0.0]]), { tone: 0.95, dir: 40, puff: 0.2, edge: 0.05 }); p.line(open([[-0.3, 0.2], [0, 0.42], [0.22, 0.2]]), 0.05); }, { id: 'pball', spot: '#c62f2f', spotK: 0.95 }));
    // Plotnikov's: it comes down in front of the room
    f.push(put(-4.4, FULL, p => {
      p.piece(rect(-13, 0, 26, 12.4), { tone: 0.46, dir: 0 }); const r = seeded(22); for (let j = 0; j < 20; j++) for (let i = 0; i < 19; i++) if (r() > 0.3) p.line(open([[-13 + i * 1.4 + (j % 2) * 0.7, j * 0.62], [-11.75 + i * 1.4 + (j % 2) * 0.7, j * 0.62]]), 0.035);
      p.piece(rect(-13, 0, 26, 0.7), { tone: 0.32, dir: 0, puff: 0.1, edge: 0.06 });
      p.piece(rect(-8.9, 1.1, 5.4, 5.3), { tone: 0.9, dir: 90, puff: 0.12, edge: 0.07 }); p.hole(rect(-8.6, 1.4, 4.8, 4.7)); p.piece(rect(-6.27, 1.4, 0.14, 4.7), { tone: 0.8, dir: 90, edge: 0.04 });
      wayIn(p, -2.5, 2.1, 5.3);
      p.piece(rect(-9.2, 6.9, 9.2, 1.8), { tone: 0.12, dir: 0, puff: 0.1, edge: 0.1 }); p.line(poly([[-9.0, 7.08], [-0.2, 7.08], [-0.2, 8.52], [-9.0, 8.52]]), 0.08, 1); text(p, 'PLOTNIKOV', -4.6, 7.62, 0.86, { face: 'bold', col: '#fff' }); text(p, 'wines · groceries · delicacies', -4.6, 7.2, 0.36, { col: '#ddd' });
      window_(p, 3.2, 2.6, 2.0, 3.0, { night: true }); window_(p, 7.6, 2.6, 2.0, 3.0, { night: true }); p.piece(rect(-13, 9.4, 26, 0.36), { tone: 0.75, dir: 0, puff: 0.1, edge: 0.06 });
    }, { id: 'pshop' }), put(-4.75, [-9.4, 0, 10, 6.8], p => { // the lighted shop behind the glass
      p.piece(rect(-9.4, 0, 10, 6.8), { tone: 0.5, dir: 90 }); const r = seeded(41); for (const y of [1.4, 3.05, 4.6]) { p.piece(rect(-9.0, y, 5.6, 0.14), { tone: 0.95, dir: 0, edge: 0.05 }); }
      for (let i = 0; i < 8; i++) bottle(p, -8.3 + i * 0.6, 3.2, 1.0 + r() * 0.25, 0.35 + r() * 0.5); for (let i = 0; i < 4; i++) { const x = -8.1 + i * 1.2; p.piece(blob([[x, 5.95, 1], [x - 0.34, 4.95], [x - 0.36, 4.76, 1], [x + 0.36, 4.76, 1], [x + 0.34, 4.95]]), { tone: 0.95, dir: 90, puff: 0.2, edge: 0.05 }); } // sugar-loaves
      p.piece(oval(-7.9, 2.0, 0.62, 0.46), { tone: 0.8, dir: 0, puff: 0.3, edge: 0.05 }); p.piece(oval(-6.9, 1.95, 0.5, 0.42), { tone: 0.6, dir: 40, puff: 0.3, edge: 0.05 }); for (let i = 0; i < 6; i++) p.piece(oval(-5.8 + (i % 3) * 0.42, 1.75 + Math.floor(i / 3) * 0.36, 0.2), { tone: 0.95, dir: 30, puff: 0.12, edge: 0.04 }); p.piece(rect(-4.5, 1.54, 0.6, 1.0), { tone: 0.7, dir: 0, edge: 0.05 });
      for (const y of [2.2, 3.5, 4.8]) { p.piece(rect(-2.6, y, 2.4, 0.12), { tone: 0.9, dir: 0, edge: 0.04 }); for (let i = 0; i < 4; i++) bottle(p, -2.2 + i * 0.5, y + 0.12, 0.8, 0.4 + r() * 0.4); }
    }, { id: 'pshopin', self: 0.5, spot: '#ffcf80', spotK: 0.55 }), roadFront('pstreet'), ...threeHorses());
    return { flats: [...f, ...kitchenFront()], floor: FL.wood(9, 0.6) };
  }
  FRONT.shop = ['pshop', 'pshopin'];
  FRONT.perkhotin = ['wstand', 'wtable', 'wcandle', 'wflame', 'wcase'];

  /* The Plastunovs' inn, "at the entrance to the village. The six windows, looking on the street, were all brightly lighted up", and "the high flight of steps" (VIII.6). People on the steps stand at height 1.6, at z -5 */
  function innFront({ lit = true, ids = '' } = {}) {
    const f = [], r = seeded(19), wins = [-2.2, 0, 2.2, 4.4, 6.6, 8.8], at = n => 'inn' + n + ids;
    f.push(put(-6.0, FULL, p => {
      p.piece(poly([[-10.6, 7.3], [13, 7.3], [13, 10.9], [-8.0, 10.9]]), { tone: 0.26, dir: 82, puff: 0.2, edge: 0.07 }); for (let i = 0; i < 26; i++) { const x = -10 + i * 0.9; p.line(open([[x, 7.4], [x + 0.8, 10.8]]), 0.04, 0.1, 80); }
      p.piece(rect(-9.8, 0, 22.8, 1.2), { tone: 0.24, dir: 0, edge: 0.06 }); logs(p, -9.8, 1.2, 22.8, 6.1, { size: 0.61, tone: 0.4, r, ends: -9.8 });
      p.piece(rect(-10.8, 7.15, 23.8, 0.34), { tone: 0.8, dir: 0, puff: 0.1, edge: 0.05 }); for (let i = 0; i < 40; i++) p.piece(poly([[-10.6 + i * 0.6, 7.2], [-10.05 + i * 0.6, 7.2], [-10.33 + i * 0.6, 6.85]]), { tone: 0.75, dir: 90, edge: 0.03 });
      for (const x of wins) { p.piece(rect(x - 0.26, 2.95, 1.92, 3.0), { tone: 0.82, dir: 90, puff: 0.07, edge: 0.05 }); p.piece(poly([[x - 0.42, 5.9], [x + 0.7, 6.55], [x + 1.82, 5.9]]), { tone: 0.9, dir: 0, edge: 0.05 }); p.piece(rect(x - 0.36, 2.78, 2.12, 0.24), { tone: 0.95, dir: 0, edge: 0.04 }); p.hole(rect(x, 3.2, 1.4, 2.5)); }
      p.piece(rect(-7.9, 1.6, 2.7, 4.9), { tone: 0.85, dir: 90, puff: 0.12, edge: 0.06 }); p.hole(rect(-7.6, 1.6, 2.1, 4.6));
    }, { id: at('wall') }));
    f.push(put(-6.5, [-2.8, 2.8, 13.4, 3.4], p => { for (const x of wins) { p.piece(rect(x - 0.1, 3.0, 1.6, 2.8), { tone: lit ? 0.95 : 0.06, dir: 90 }); if (lit) for (const m of [1, -1]) p.piece(blob([[x + 0.7 - m * 0.75, 5.8, 1], [x + 0.7 - m * 0.2, 5.8, 1], [x + 0.7 - m * 0.42, 4.7], [x + 0.7 - m * 0.75, 4.0, 1]]), { tone: 0.6, dir: 80, puff: 0.1, edge: 0.03 }); p.piece(rect(x + 0.66, 3.0, 0.09, 2.8), { tone: 0.05 }); p.piece(rect(x - 0.1, 4.7, 1.6, 0.09), { tone: 0.05 }); } }, { id: at('light'), ...(lit ? { self: 0.9, spot: '#ffc45a', spotK: 0.8 } : {}) }));
    f.push(put(-6.7, [-8.4, 1.2, 3.6, 5.6], p => { p.piece(rect(-8.4, 1.2, 3.6, 5.6), { tone: lit ? 0.12 : 0.05, dir: 90 }); if (lit) p.piece(rect(-6.3, 1.2, 0.1, 5.6), { tone: 0.4, dir: 90 }); }, { id: at('hall'), ...(lit ? { self: 0.06, spot: '#ffc45a', spotK: 0.3 } : {}) }));
    f.push(put(-4.7, [-9.8, 0, 6.8, 9.2], p => { // the porch
      for (const x of [-9.0, -4.85]) p.piece(rect(x, 1.5, 0.3, 5.3), { tone: 0.7, dir: 90, puff: 0.12, edge: 0.05 });
      p.piece(poly([[-9.7, 6.7], [-6.8, 8.7], [-3.9, 6.7]]), { tone: 0.5, dir: 60, puff: 0.1, edge: 0.07 }); p.piece(poly([[-9.0, 6.85], [-6.8, 8.35], [-4.6, 6.85]]), { tone: 0.75, dir: 90, edge: 0.05 });
      p.piece(rect(-9.1, 0, 4.6, 1.4), { tone: 0.34, dir: 90, edge: 0.06 }); for (let i = 0; i < 9; i++) p.line(open([[-9.1 + i * 0.52, 0], [-9.1 + i * 0.52, 1.4]]), 0.04);
      p.piece(rect(-9.3, 1.38, 4.9, 0.24), { tone: 0.95, dir: 0, puff: 0.07, edge: 0.05 });
      for (const [x, y] of [[-4.5, 1.0], [-3.95, 0.62], [-3.4, 0.24]]) { p.piece(rect(x, 0, 0.6, y + 0.02), { tone: 0.32, dir: 90, edge: 0.05 }); p.piece(rect(x - 0.02, y, 0.68, 0.22), { tone: 0.95, dir: 0, puff: 0.06, edge: 0.05 }); }
    }, { id: at('steps') }));
    return f;
  }
  FRONT.inn = ['innwall', 'innlight', 'innhall', 'innsteps'];

  /* The ride (VIII.6): birches, then the open plain, "a solid black mass of buildings, flung down, as it were, in the vast plain", a black barn that sweeps past, and behind it the horses stand before the inn */
  function troika() {
    const f = [skyFlat('night', { seed: 27, stars: 130 })];
    f.push(put(-10.6, [-18, 0, 56, 4.6], p => { const r = seeded(6); for (const o of [0, 20, 40]) { p.piece(blob([[-18 + o - 0.5, 0, 1], [-18 + o - 0.5, 1.6, 1], [-14 + o, 2.3], [-9 + o, 1.5], [-3 + o, 2.2], [2.3 + o, 1.6, 1], [2.3 + o, 0, 1]]), { tone: 0.45, dir: 4, puff: 0.5, edge: 0.05 }); const q = seeded(12); for (let i = 0; i < 26; i++) { const x = -17.6 + o + i * 0.76, h = 1.6 + q() * 1.6; p.piece(poly([[x - 0.42, 1.3], [x, 1.5 + h], [x + 0.42, 1.3]]), { tone: 0.24, dir: 80, edge: 0.04 }); } } }, { id: 'farwood', self: 0.3, drift: { v: -1.5, every: 20 }, from: 'left', ppu: 36 }));
    const lights = [], sky = seeded(31);
    f.push(put(-10.0, [-9, 0, 34, 9], p => {
      p.piece(blob([[-9, 0, 1], [-9, 3.6, 1], [-4, 4.1], [6, 4.2], [16, 4.0], [25, 4.1, 1], [25, 0, 1]]), { tone: 0.16, dir: 2, puff: 0.3, edge: 0.05 });
      for (let i = 0; i < 17; i++) { const x = 3.4 + i * 1.18, y = 4.05 + (i % 3) * 0.16, w = 1.3 + sky() * 0.5, h = 0.6 + sky() * 0.4; p.piece(rect(x, y, w, h), { tone: 0.12, dir: 0, edge: 0.05 }); p.piece(poly([[x - 0.18, y + h], [x + w / 2, y + h + 0.7 + sky() * 0.3], [x + w + 0.18, y + h]]), { tone: 0.2, dir: 70, edge: 0.05 }); if (i === 4 || i === 9 || i === 13) lights.push([x + 0.45, y + 0.2, 0.26, 0.3]); }
      KT.KIT.dome(p, 12.2, 4.7, 1.5, 1.9, 0.24);
      p.piece(rect(-4.9, 4.1, 6.4, 1.3), { tone: 0.2, dir: 0, edge: 0.05 }); p.piece(poly([[-5.3, 5.35], [-4.4, 6.5], [1.0, 6.5], [1.9, 5.35]]), { tone: 0.14, dir: 80, edge: 0.05 });
    }, { id: 'mokroe', from: 'right', ppu: 36 }));
    f.push({ ...glowFlat([...[0, 1, 2, 3, 4, 5].map(i => [-4.45 + i * 0.98, 4.5, 0.46, 0.6]), ...lights], -9.94)[0], id: 'mokroelit' });
    f.push(put(-6.4, [-16, 0, 48, 9.6], p => { for (const o of [0, 16, 32]) { const r = seeded(23); for (const [x, h, l] of [[-14.6, 8.6, 0.3], [-9.8, 7.4, -0.3], [-6.2, 9.0, 0.4], [-2.6, 7.8, 0.2]]) tree(p, x + o, h, { lean: l, birch: true, tone: 0.5, r }); } }, { id: 'birches', self: 0.12, drift: { v: -7, every: 16 }, from: 'left', ppu: 42 }));
    const ride = threeHorses({ gallop: true }), stand = threeHorses(), nag = { nagA: 'runA', nagB: 'runB', nagC: 'runC' };
    f.push(...ride.map(q => (nag[q.id] ? { ...q, id: nag[q.id] } : q)), ...stand.filter(q => nag[q.id]));
    f.push(put(-0.6, [-20, -0.8, 60, 2.6], p => { for (const o of [0, 20, 40]) { const r = seeded(51); for (let i = 0; i < 130; i++) { const x = -20 + o + r() * 20; leaf(p, x, -0.75 + r() * 0.35, 0.7 + r() * 1.0, 1.75 + r() * 0.8, { tone: 0.25 + r() * 0.4 }); } } }, { id: 'verge', drift: { v: -16, every: 20 }, from: 'down', ppu: 34 }));
    f.push(put(-0.3, [-15, -0.8, 30, 12], p => { // the first barns of the village, black
      p.piece(poly([[-12.4, -0.8], [-12.4, 7.2], [-10.6, 10.6], [10.6, 10.9], [12.4, 7.4], [12.4, -0.8]]), { tone: 0.06, dir: 0, edge: 0.08 }); logs(p, -12.2, -0.8, 24.4, 7.8, { size: 0.72, tone: 0.09, r: seeded(8) }); p.piece(poly([[-13.2, 6.9], [-11.0, 11.0], [11.0, 11.0], [13.2, 6.9]]), { tone: 0.12, dir: 84, puff: 0.2, edge: 0.08 });
      for (const x of [-14.4, -13.4, 12.8, 13.8]) p.piece(rect(x, -0.8, 0.3, 4.4), { tone: 0.1, dir: 90, edge: 0.05 }); for (const y of [1.0, 2.6]) { p.piece(rect(-15, y, 2.8, 0.22), { tone: 0.1, dir: 0, edge: 0.04 }); p.piece(rect(12.2, y, 2.8, 0.22), { tone: 0.1, dir: 0, edge: 0.04 }); }
    }, { id: 'barn', from: 'right', ppu: 36, self: 0.02 }));
    f.push(...innFront());
    return { flats: f, floor: FL.road(17) };
  }
  /* The blue room at the inn (VIII.6-8, IX.1-9): at the left the way in from the large room, then the window, the sofa and the table; "divided in two by cotton curtains, behind which was a huge bed with a puffy feather mattress and a pyramid of cotton pillows"; at the right the folding doors of the bedroom.
     Everything stands behind z -3.6, so that another room can be let down in front */
  function blueRoom({ dawn = false, law = false, day = false, revel = false, arrest = false } = {}) {
    const f = [], night = !(dawn || day);
    if (!night) f.push(skyFlat(day ? 'grey' : 'dawn', { seed: 12 }));
    f.push(put(-7.0, FULL, p => {
      paper(p, -13, 0, 26, 12.4, { tone: 0.44, motif: 'flower', dado: 1.3, step: 1.3, r: seeded(3) });
      window_(p, -5.9, 3.7, 1.9, 3.1, { night, panes: [2, 3], drapes: 0.72 });
      picture(p, -2.7, 5.5, 1.2, 1.5, 1); picture(p, -1.1, 6.3, 0.8, 1.0, 1); picture(p, -1.0, 5.0, 0.7, 0.9, 1); icon(p, 5.35, 6.6, 0.62, 0.9, { child: false });
      p.piece(rect(-0.1, 8.0, 5.4, 0.22), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.05 }); p.hole(rect(0.1, 0, 5.0, 8.0));
      wayIn(p, -9.3, 2.2, 5.3); wayIn(p, 6.1, 2.6, 5.4);
    }, { id: 'bwall' }));
    f.push(dark('bdarkL', -10.6, 5.0, 6.4, -8.4), dark('bdarkR', 5.6, 4.2, 6.4, -8.4));
    f.push(put(-6.96, [6.1, 0, 1.3, 5.4], p => door(p, 6.1, 0, 1.3, 5.4, { tone: 0.5 }), { id: 'bdoorL', hinge: 6.1 }), put(-6.96, [7.4, 0, 1.3, 5.4], p => door(p, 7.4, 0, 1.3, 5.4, { tone: 0.5 }), { id: 'bdoorR', hinge: 8.7 }));
    f.push(put(-7.14, [-0.4, 0, 3.4, 8.2], p => curtain(p, 0.0, 2.7, 0.06, 7.8, { tone: 0.8, seed: 3, n: 7 }), { id: 'bcurL', from: 'up' }), put(-7.16, [2.2, 0, 3.4, 8.2], p => curtain(p, 2.5, 5.2, 0.06, 7.8, { tone: 0.76, seed: 9, n: 7 }), { id: 'bcurR', from: 'up' }));
    f.push(put(-9.8, [-3, 0, 12, 9], p => { paper(p, -3, 0, 12, 9, { tone: 0.24, motif: 'flower', dado: 1.3, step: 1.3, r: seeded(4) }); icon(p, 3.9, 5.4, 0.9, 1.2); }, { id: 'bback' }));
    f.push(put(-8.8, [0.2, 0, 7.4, 4.6], p => { bed(p, 0.7, 0, 5.6, { pillows: 6, tone: 0.95 }); p.piece(blob([[1.4, 1.0, 1], [1.7, 1.55], [3.6, 1.72], [5.6, 1.5], [6.1, 1.0, 1], [3.8, 0.86]]), { tone: 1, dir: 12, puff: 0.4, edge: 0.05 }); }, { id: 'bbed' }));
    f.push(put(-8.1, [3.6, 0, 2.2, 1.4], p => { p.piece(blob([[3.9, 0, 1], [3.86, 0.72, 1], [4.0, 1.02], [5.3, 1.02], [5.46, 0.72, 1], [5.42, 0, 1]]), { tone: 0.55, dir: 0, puff: 0.12, edge: 0.05 }); for (const x of [4.2, 5.06]) p.piece(rect(x, 0, 0.14, 1.02), { tone: 0.9, dir: 90, edge: 0.03 }); }, { id: 'btrunk' }));
    f.push(put(-5.9, [-5.6, 0, 6.2, 3.6], p => sofa(p, -5.1, 0, 5.1, { h: 1.66, tone: 0.4 }), { id: 'bsofa', from: 'left' }));
    if (revel) f.push(put(-6.9, [-9.3, 0, 1.1, 5.3], p => door(p, -9.3, 0, 1.1, 5.3, { tone: 0.5 }), { id: 'bleafA', hinge: -9.3 }), put(-6.9, [-8.2, 0, 1.1, 5.3], p => door(p, -8.2, 0, 1.1, 5.3, { tone: 0.5 }), { id: 'bleafB', hinge: -7.1 }));
    else f.push(put(-5.75, [-7.6, 0, 1.6, 2.8], p => chair(p, -6.8, 0, 1.1), { id: 'bchairV' }), put(-4.4, [-6.2, 0, 1.6, 2.6], p => chair(p, -5.4, 0, 1.02), { id: 'bchairM' }), put(-4.7, [0.1, 0, 1.7, 2.2], p => chair(p, 0.9, 0, 0.86), { id: 'blow' }), put(-4.0, [3.4, 0, 1.8, 2.7], p => chair(p, 4.3, 0, 1.05), { id: 'bchairD' }));
    f.push(put(-4.74, [-5.0, 0, 4.7, 4.2], p => { table(p, -2.7, 0, law ? 4.0 : 3.5, 1.95, { tone: law ? 0.4 : 0.85 }); candlestick(p, -3.55, 2.0, 0.95); candlestick(p, -1.85, 2.0, 0.95); }, { id: 'btable', from: 'down' }), { ...flames([[-3.55, 2.98], [-1.85, 2.98]], -4.7), id: 'bflame' });
    if (law || arrest) f.push(put(-4.65, [-5.0, 1.8, 4.7, 1.0], p => { for (const [x, a] of [[-4.1, 0.1], [-2.9, -0.12], [-1.2, 0.08]]) p.piece(poly([[x - 0.42, 2.02], [x + 0.42, 2.02], [x + 0.38 + a, 2.14], [x - 0.38 + a, 2.18]]), { tone: 1, dir: 0, edge: 0.04 }); p.piece(blob([[-2.45, 2.0, 1], [-2.5, 2.3], [-2.14, 2.3], [-2.1, 2.0, 1]]), { tone: 0.2, puff: 0.1, edge: 0.04 }); }, { id: 'bpapers' }));
    if (!law) {
      f.push(put(-4.66, [-4.6, 1.9, 4.0, 1.7], p => { for (const x of [-4.2, -3.15, -2.35, -1.3]) p.piece(poly([[x - 0.12, 2.02], [x + 0.12, 2.02], [x + 0.17, 2.5], [x - 0.17, 2.5]]), { tone: 1, dir: 90, edge: 0.04 }); bottle(p, -2.78, 2.02, 1.25, 0.5); }, { id: 'bwine' }));
      if (!revel && !arrest) f.push(put(-4.64, [-4.6, 1.85, 4.0, 0.6], p => { for (let i = 0; i < 7; i++) p.piece(poly([[-3.4 + i * 0.27, 2.0], [-3.16 + i * 0.27, 2.0], [-3.12 + i * 0.27, 2.12], [-3.36 + i * 0.27, 2.12]]), { tone: 1, dir: 0, edge: 0.035 }); }, { id: 'bcards' }), put(-4.62, [-2.0, 1.85, 1.6, 0.7], p => { for (let i = 0; i < 4; i++) p.piece(poly([[-1.62 + i * 0.05, 2.0 + i * 0.07], [-0.96 + i * 0.05, 2.0 + i * 0.07], [-0.9 + i * 0.04, 2.1 + i * 0.07], [-1.56 + i * 0.04, 2.1 + i * 0.07]]), { tone: 0.85, dir: 20 * i, edge: 0.035 }); }, { id: 'bstake', spot: '#a9c08a', spotK: 0.5 }));
    }
    f.push(beamTop(9.0, 0.5));
    return { flats: f, floor: FL.wood(18, 0.5) };
  }

  /* "the bedroom on the right, where the trunks and packages were kept, and there were two large beds, with pyramids of cotton pillows on each. There was a lighted candle on a small deal table in the corner" (VIII.7) */
  function bedroomFront() {
    const f = [], r = seeded(24);
    f.push(put(-3.6, FULL, p => { logs(p, -13, 0, 26, 12.4, { size: 0.64, tone: 0.4, r }); icon(p, 1.9, 6.4, 1.0, 1.4); picture(p, -3.6, 5.6, 1.3, 1.0); wayIn(p, -9.3, 2.2, 5.2); p.piece(rect(-13, 8.7, 26, 0.5), { tone: 0.6, dir: 0, puff: 0.2, edge: 0.06 }); }, { id: 'zwall' }), dark('zdark', -10.4, 4.4));
    f.push(put(-3.4, [-7.0, 0, 6.8, 4.4], p => bed(p, -6.5, 0, 5.2, { pillows: 6 }), { id: 'zbedA' }), put(-3.3, [5.0, 0, 6.6, 4.4], p => flip(p, 8.2, () => bed(p, 5.6, 0, 5.2, { pillows: 6 })), { id: 'zbedB' }));
    f.push(put(-3.2, [-1.6, 0, 7.0, 4.2], p => { // trunks and packages
      p.piece(rect(-1.1, 0, 2.2, 1.25), { tone: 0.45, dir: 0, puff: 0.1, edge: 0.06 }); p.piece(blob([[-1.15, 1.2, 1], [-1.05, 1.62], [1.05, 1.62], [1.15, 1.2, 1]]), { tone: 0.6, dir: 0, puff: 0.12, edge: 0.05 }); for (const x of [-0.6, 0.5]) p.piece(rect(x, 0, 0.16, 1.6), { tone: 0.95, dir: 90, edge: 0.03 });
      p.piece(blob([[-0.8, 1.6, 1], [-0.95, 2.1], [-0.4, 2.55], [0.5, 2.5], [0.85, 2.05], [0.7, 1.6, 1]]), { tone: 0.8, dir: 30, puff: 0.3, edge: 0.05 }); p.line(open([[-0.9, 2.05], [0, 2.2], [0.8, 2.05]]), 0.05); p.line(open([[-0.1, 1.6], [0, 2.5]]), 0.05);
      p.piece(rect(4.1, 0, 1.2, 1.9), { tone: 0.5, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(blob([[4.0, 1.85, 1], [4.1, 2.4], [4.7, 2.62], [5.2, 2.36], [5.3, 1.85, 1]]), { tone: 0.8, dir: 10, puff: 0.2, edge: 0.05 });
    }, { id: 'ztrunks' }));
    f.push(put(-2.75, [-0.2, 0, 1.5, 2.6], p => chair(p, 0.55, 0, 1.0), { id: 'zchairA' }), put(-2.75, [3.0, 0, 1.6, 2.6], p => chair(p, 3.85, 0, 1.0), { id: 'zchairB' }), put(-2.5, [1.1, 0, 2.2, 3.4], p => { table(p, 2.2, 0, 1.7, 1.95, { cloth: false, tone: 0.7 }); candlestick(p, 2.2, 2.0, 0.9); }, { id: 'ztable' }), { ...flames([[2.2, 2.92]], -2.46), id: 'zflame' }, frontFloor('zfloor', 13, 0.46));
    return f;
  }
  FRONT.twobeds = ['zwall', 'zdark', 'zbedA', 'zbedB', 'ztrunks', 'zchairA', 'zchairB', 'ztable', 'zflame'];
  function blueAndBedroom(o = {}) { const s = blueRoom(o); s.flats.push(...bedroomFront()); return s; }
  /* The large room beside the blue one (VIII.8): the band and the samovars, the easy chair "just at the door" */
  function hallFront() {
    const f = [];
    f.push(put(-3.6, FULL, p => { logs(p, -13, 0, 26, 12.4, { size: 0.66, tone: 0.4, r: seeded(22) }); window_(p, -5.7, 3.9, 1.7, 2.4); window_(p, 2.5, 3.9, 1.7, 2.4); icon(p, 5.1, 6.3, 1.0, 1.35); wayIn(p, -9.2, 2.1, 5.0); wayIn(p, 6.25, 2.3, 5.4); }, { id: 'hwall' }), dark('hdarkL', -10, 3.4), put(-3.98, [5.6, 0, 3.8, 6.4], p => paper(p, 5.6, 0, 3.8, 6.4, { tone: 0.95, motif: 'flower', dado: 1.3, step: 1.3, r: seeded(3) }), { id: 'hpaper', self: 0.3 }));
    f.push(put(-3.3, [-3.7, 0, 4.8, 4.8], p => { // "three samovars should be kept boiling all night"
      table(p, -1.3, 0, 4.0, 2.0, { tone: 0.8 }); for (const x of [-2.6, -1.4, -0.2]) samovar(p, x, 2.02, 0.95); for (const [x, h] of [[-2.0, 1.1], [-0.8, 1.0], [0.42, 1.15]]) bottle(p, x, 2.02, h, 0.5); for (const x of [-3.05, -1.78, -0.58, 0.14]) p.piece(poly([[x - 0.09, 2.02], [x + 0.09, 2.02], [x + 0.13, 2.36], [x - 0.13, 2.36]]), { tone: 1, dir: 90, edge: 0.03 });
    }, { id: 'htable' }));
    f.push(put(-3.2, [-5.8, 0, 1.7, 1.3], p => { p.piece(rect(-5.5, 0.98, 1.2, 0.2), { tone: 0.8, dir: 0, edge: 0.05 }); for (const x of [-5.4, -4.55]) p.piece(rect(x, 0, 0.16, 1), { tone: 0.6, dir: 90, edge: 0.04 }); }, { id: 'hstool' }));
    f.push(put(-1.95, [3.5, 0, 2.8, 3.4], p => armchair(p, 5.05, 0, 0.94, -1, 0.42), { id: 'hchair' }));
    f.push(put(-2.9, [-3.8, 6.4, 5.2, 5.6], p => { // candles on a wheel
      p.line(open([[-1.2, 8.2], [-1.2, 12]]), 0.07, 0.9, 90); p.piece(blob([[-3.0, 7.35], [-1.2, 6.98], [0.6, 7.35], [-1.2, 7.6]]), { tone: 0.9, dir: 0, puff: 0.1, edge: 0.05 }); for (const x of [-2.85, 0.45]) p.line(open([[x, 7.35], [-1.2, 8.6]]), 0.05, 0.9, 40); for (const x of [-2.8, -1.75, -0.65, 0.4]) p.piece(rect(x - 0.07, 7.35, 0.14, 0.4), { tone: 1, dir: 90, edge: 0.03 });
    }, { id: 'hlamp' }), { ...flames([[-2.8, 7.76], [-1.75, 7.76], [-0.65, 7.76], [0.4, 7.76]], -2.85), id: 'hflame' }, frontFloor('hfloor', 25, 0.5));
    return f;
  }
  /* "the wooden balcony which ran round the whole building on the inner side, overlooking the courtyard" (VIII.8); it comes down before everything else */
  function balconyFront() {
    const f = [];
    f.push(put(-0.9, FULL, p => { logs(p, -13, 0, 26, 12.4, { size: 0.68, tone: 0.3, r: seeded(41) }); wayIn(p, -8.0, 2.0, 5.1, 0.7); for (const x of [-4.6, -1.5]) { p.piece(rect(x - 0.28, 2.9, 2.0, 2.8), { tone: 0.7, dir: 90, puff: 0.1, edge: 0.06 }); p.hole(rect(x, 3.2, 1.44, 2.2)); } }, { id: 'ywall' }), dark('ydark', -9, 3.6, 6.4, -1.04), { ...glowFlat([[-4.6, 3.2, 1.44, 2.2], [-1.5, 3.2, 1.44, 2.2]], -0.98)[0], id: 'yglow' });
    f.push(put(-0.15, [-13.4, 0, 26.8, 11.8], p => { balusters(p, -13.3, 13.3, 0, 1.6, 0.62, 0.72); for (const x of [-5.6, 1.5, 7.5]) p.piece(rect(x, 0, 0.42, 9.0), { tone: 0.55, dir: 90, puff: 0.14, edge: 0.06 }); p.piece(rect(-13.3, 8.7, 26.6, 0.46), { tone: 0.6, dir: 0, puff: 0.12, edge: 0.06 }); for (let x = -13.1; x < 13; x += 0.74) p.piece(poly([[x, 8.72], [x + 0.66, 8.72], [x + 0.33, 8.2]]), { tone: 0.7, dir: 90, edge: 0.04 }); p.piece(rect(-13.3, 9.1, 26.6, 2.6), { tone: 0.12, dir: 84, edge: 0.05 }); }, { id: 'yrail' }));
    return f;
  }
  FRONT.hall = ['hwall', 'hdarkL', 'hpaper', 'htable', 'hstool', 'hchair', 'hlamp', 'hflame']; FRONT.balcony = ['ywall', 'ydark', 'yglow', 'yrail'];
  function revel() { const s = blueRoom({ revel: true }); s.flats.push(...hallFront(), ...balconyFront()); return s; }
  KT.CART = CART;
  Object.assign(KT.SETS, { forester, street, garden, wall, armoury, troika, blueRoom, blueAndBedroom, revel });
  Object.assign(KT.KIT, { bedroomFront, innFront, merchantFront, khokhFront, kitchenFront, threeHorses, roadFront, wayIn, dark });
})();
