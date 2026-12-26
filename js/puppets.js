/* Jointed paper puppets. Drawn facing right, y up, 100 units = 1 stage unit; the hip is the origin.
   Angles are degrees; positive swings a hanging limb forward and leans a body back. */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, rect } = KT;
  const open = (pts, k) => blob(pts, true, k);

  /* ---------- hands, arms, legs ---------- */
  function hand(p, x, y, { glove = false, grip = false } = {}) {
    const t = glove ? 0.16 : 0.95;
    p.piece(blob([[x - 8, y + 6], [x - 9, y - 8], [x - 8, y - 22], [x - 3, y - 30], [x + 4, y - 30], [x + 9, y - 20], [x + 9, y - 6], [x + 8, y + 6]]), { tone: t, dir: 80, puff: 9, edge: 1.5 });
    p.piece(blob([[x + 5, y + 2], [x + 13, y - 6], [x + 15, y - 17], [x + 11, y - 20], [x + 7, y - 12]]), { tone: t, dir: 60, puff: 5, edge: 1.5 });
    if (!grip) for (const d of [-3.5, 0.5, 4.5]) p.line(open([[x + d, y - 14], [x + d + 0.5, y - 28]]), 1.1, glove ? 0.5 : 0, 80);
  }
  const armPart = (o = {}) => ({
    box: [-34, -104, 68, 130],
    draw(p) {
      const w = o.w || 17;
      p.piece(blob([[-w * 0.9, 12], [0, 20], [w, 10], [w + 2, -24], [w - 2, -62], [w - 4, -84], [0, -92], [-w + 3, -84], [-w, -58], [-w - 2, -22]]), {
        tone: o.tone ?? 0.6, dir: o.dir ?? 12, puff: w, edge: 2,
        folds: g => { g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke(open([[-w, -46], [2, -56], [w, -50]])); g.strokeStyle = '#000'; g.lineWidth = 5; g.stroke(open([[-w, -66], [0, -72], [w, -60]])); g.stroke(open([[-w, -20], [0, -30], [w, -22]])); },
      });
      o.stripes && o.stripes(p, 'arm');
      p.piece(oval(0, 0, 3.4), { tone: 1, dir: 0 }); p.cut(oval(0, 0, 1.6), { tone: 0 });
    },
  });
  const forePart = (o = {}) => ({
    box: [-34, -112, 68, 132],
    draw(p) {
      const w = o.w || 14, L = o.len || 62;
      if (o.cuff !== false) p.piece(rect(-w * 0.72, -L - 9, w * 1.44, 11), { tone: 1, dir: 0, edge: 1.5 });
      const f = o.wide || 0;
      p.piece(blob([[-w, 8], [0, 16], [w, 8], [w + f * 0.4, -30], [w - 2 + f, -L, 1], [-w + 2 - f, -L, 1], [-w - f * 0.4, -28]]), {
        tone: o.tone ?? 0.6, dir: o.dir ?? 12, puff: w, edge: 2,
        folds: g => { g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(open([[-w, -6], [0, -16], [w, -8]])); g.strokeStyle = '#000'; g.lineWidth = 4; g.stroke(open([[-w, -18], [2, -30], [w, -24]])); if (f) for (const x of [-10, 0, 10]) g.stroke(open([[x * 0.4, -24], [x, -L]])); },
      });
      o.stripes && o.stripes(p, 'fore');
      p.piece(oval(0, 0, 3), { tone: 1, dir: 0 }); p.cut(oval(0, 0, 1.4), { tone: 0 });
    },
  });
  const handPart = (o = {}) => ({ box: [-22, -42, 46, 62], draw: p => hand(p, 0, -2, o) });
  const thigh = (o = {}) => ({ box: [-34, -122, 68, 146], draw(p) {
    p.piece(blob([[-20, 14], [0, 20], [20, 14], [21, -30], [15, -84], [12, -108], [-12, -108], [-15, -80], [-21, -28]]), { tone: o.tone ?? 0.5, dir: 82, puff: 18, edge: 2, folds: g => { g.strokeStyle = '#000'; g.lineWidth = 5; g.stroke(open([[-16, -84], [0, -92], [14, -82]])); g.stroke(open([[-20, -14], [4, -26], [20, -20]])); } });
  } });
  const shin = (o = {}) => ({ box: [-34, -124, 92, 146], draw(p) {
    p.piece(blob([[-13, 8], [0, 14], [13, 8], [14, -26], [12, -72], [13, -96, 1], [-13, -96, 1], [-14, -60], [-15, -24]]), { tone: o.tone ?? 0.5, dir: 82, puff: 13, edge: 2 });
    p.piece(blob([[-13, -88], [12, -88], [18, -98], [38, -104], [47, -111], [46, -118, 1], [-15, -118, 1], [-16, -102]]), { tone: 0.5, dir: 4, puff: 9, edge: 1.5 });
    p.line(open([[-15, -114], [46, -114]]), 1.6, 0.9, 0);
  } });

  /* ---------- robes (monks, novices): three cloth pieces that can kneel and lie down ---------- */
  function robe(o) {
    const t = o.tone ?? 0.5, w = o.w ?? 1;
    return {
      skU: { box: [-62, -138, 124, 176], draw(p) {
        p.piece(blob([[-30 * w, 24], [0, 32], [30 * w, 24], [37 * w, -20], [40 * w, -72], [38 * w, -112], [0, -128], [-38 * w, -112], [-40 * w, -66], [-36 * w, -14]]), {
          tone: t, dir: 88, puff: 30, edge: 2,
          folds: g => { for (const [x0, x1, c] of [[-22, -30, '#000'], [-10, -14, '#fff'], [2, 0, '#000'], [12, 16, '#fff'], [22, 28, '#000']]) { g.strokeStyle = c; g.lineWidth = 6; g.stroke(open([[x0 * w, 24], [(x0 + x1) / 2 * w, -40], [x1 * w, -122]])); } },
        });
      } },
      skL: { box: [-74, -132, 148, 168], draw(p) {
        if (o.shoes !== false) for (const x of [-12, 14]) p.piece(blob([[x - 14, -94], [x + 10, -94], [x + 30, -108], [x + 29, -116, 1], [x - 15, -116, 1]]), { tone: 0.5, dir: 4, puff: 8, edge: 1.5 });
        p.piece(blob([[-37 * w, 20], [0, 34], [37 * w, 20], [42 * w, -40], [50 * w, -104, 1], [20, -109], [-14, -105], [-50 * w, -106, 1], [-42 * w, -38]]), {
          tone: t, dir: 88, puff: 30, edge: 2,
          folds: g => { for (const [x0, x1, c] of [[-27, -40, '#000'], [-15, -22, '#fff'], [-3, -6, '#000'], [10, 14, '#fff'], [23, 34, '#000']]) { g.strokeStyle = c; g.lineWidth = 7; g.stroke(open([[x0 * w, 22], [(x0 + x1) / 2 * w, -40], [x1 * w, -106]])); } },
        });
        p.line(open([[-49 * w, -101], [-14, -100], [20, -104], [49 * w, -99]]), 1.6, 0.9, 0);
      } },
    };
  }

  /* ---------- heads: neck pivot at the origin ---------- */
  const eye = (p, x, y, s = 1, lid = 0) => {
    p.cut(blob([[x - 9 * s, y + 1], [x - 2 * s, y + 5 * s], [x + 6 * s, y + 3 * s], [x + 8 * s, y - 1], [x, y - 5 * s], [x - 7 * s, y - 3 * s]]), { tone: 0.02 });
    p.cut(blob([[x - 5 * s, y], [x, y + 2.4 * s - lid], [x + 5.5 * s, y + 0.6], [x + 1, y - 2.2 * s]]), { tone: 1 });
    p.cut(oval(x + 2.2 * s, y - 0.1, 1.7 * s), { tone: 0 });
  };
  function alyoshaFace(p) {
    p.piece(blob([[-17, -32], [-19, 0], [-30, 32], [-30, 60], [-16, 80], [8, 86], [28, 78], [36, 64], [38, 56, 1], [36, 51], [42, 41], [48, 34, 1], [41, 30], [44, 25], [40, 21, 1], [44, 17], [39, 11], [40, 2], [30, -5], [16, -2], [11, -10], [11, -32]]), { tone: 1, dir: 24, puff: 19, edge: 2,
      folds: g => { g.fillStyle = '#fff'; g.fill(oval(21, 30, 11, 10)); g.fillStyle = '#000'; g.fill(oval(28, 51, 8, 3.5)); } });
    eye(p, 28, 51, 1.15);
    p.line(open([[17, 59], [28, 62], [38, 58]]), 2.8, 0.1, 10);
    p.cut(oval(42, 32, 2, 1.3), { tone: 0 });
    p.line(open([[41, 21], [34, 20.5]]), 1.9);
  }
  const HEADS = {
    /* "a sharp chin ... the Adam's apple hung like a great, fleshy goiter ... a long rapacious mouth ... long fleshy bags" */
    fyodor(p, o = {}) {
      p.piece(blob([[-26, -34], [-29, -4], [-37, 26], [-37, 56], [-22, 82], [4, 91], [27, 83], [39, 66], [42, 58, 1], [38, 52], [47, 49], [57, 40], [60, 28, 1], [51, 27], [44, 28, 1], [53, 23], [55, 19], [44, 16, 1], [55, 12], [50, 5], [44, 4], [49, -3, 1], [38, -6], [31, -8, 1], [40, -16], [41, -29], [30, -39], [14, -37], [8, -34]]), { tone: 0.95, dir: 20, puff: 20, edge: 2,
        folds: g => { g.fillStyle = '#fff'; g.fill(oval(28, -22, 10, 13)); g.fill(oval(20, 26, 13, 12)); g.fillStyle = '#000'; g.fill(oval(30, 52, 10, 6)); g.strokeStyle = '#000'; g.lineWidth = 4; g.stroke(open([[34, 34], [30, 20], [34, 6]])); g.stroke(open([[8, -8], [24, -7], [36, -8]])); } });
      eye(p, 31, 54, 0.95, 0.8);
      p.line(open([[19, 61], [30, 66], [42, 60]]), 4.6, 0.05, 0);
      for (const [a, b, c] of [[45, 41, 22], [40.5, 36, 24]]) p.line(open([[c, a + 4], [30, b], [39, a + 2]]), 1.7);
      p.line(open([[46, 34], [38, 34], [33, 24], [34, 10]]), 1.8);
      p.line(open([[53, 17], [42, 16], [28, 20], [24, 25]]), 2.6);
      for (const x of [47, 42, 37]) p.cut(rect(x, 16.2, 2.6, 3), { tone: 0 });
      p.cut(oval(53, 30, 3, 1.8), { tone: 0 });
      p.piece(blob([[-14, 58], [-5, 60], [-2, 50], [-6, 38], [-12, 36], [-16, 46]]), { tone: 0.95, dir: 100, puff: 6, edge: 2 }); p.line(open([[-11, 54], [-6, 50], [-9, 42]]), 1.8);
      if (!o.bandage) {
        p.piece(blob([[-39, 50], [-38, 30], [-28, 22], [-16, 32], [-16, 58], [-8, 72], [-20, 80], [-34, 68]]), { tone: 0.75, dir: 110, puff: 8, edge: 1.5, folds: g => { g.strokeStyle = '#000'; g.lineWidth = 3; for (const k of [0, 8, 16]) g.stroke(open([[-36 + k, 66], [-34 + k, 44], [-30 + k, 26]])); } });
        for (const k of [0, 4, 8]) p.line(open([[-20, 84 - k], [4, 90 - k], [24, 84 - k]]), 1.1, 0);
      }
    },
    /* "looked older than his years ... cheeks hollow"; "mustaches and no beard ... cropped short, and combed forward on his temples" */
    dmitri(p) {
      p.piece(blob([[-20, -34], [-22, 0], [-33, 30], [-34, 58], [-20, 82], [6, 90], [28, 82], [38, 66], [41, 57, 1], [37, 51], [46, 40], [53, 32, 1], [44, 28], [47, 23], [43, 19, 1], [47, 14], [42, 9], [46, 0], [38, -8], [22, -6], [14, -12], [13, -34]]), { tone: 0.92, dir: 24, puff: 19, edge: 2,
        folds: g => { g.fillStyle = '#000'; g.fill(oval(20, 22, 9, 13)); g.fill(oval(30, 52, 9, 5)); g.fillStyle = '#fff'; g.fill(oval(24, 40, 10, 5)); g.fill(oval(30, 2, 10, 6)); } });
      eye(p, 30, 53, 1.05);
      p.piece(blob([[17, 57], [30, 63], [43, 60], [42, 56], [30, 58]]), { tone: 0.12, dir: 10 });
      p.cut(oval(47, 31, 2.6, 1.6), { tone: 0 });
      p.piece(blob([[47, 28], [38, 26], [27, 17], [20, 14, 1], [28, 24], [36, 31], [44, 32]]), { tone: 0.45, dir: 140, puff: 5, edge: 1.5 }); // moustache
      p.line(open([[44, 17], [35, 16]]), 2);
      p.piece(blob([[-37, 54], [-35, 26], [-26, 14], [-18, 26], [-14, 44], [-4, 46], [2, 34], [6, 46], [16, 60], [30, 70], [41, 72], [32, 88], [6, 97], [-22, 88]]), { tone: 0.42, dir: 150, puff: 14, edge: 2,
        folds: g => { g.lineWidth = 4; for (const [c, k] of [['#fff', 0], ['#000', 7], ['#fff', 14], ['#000', 21], ['#fff', 28]]) { g.strokeStyle = c; g.stroke(open([[-30 + k * 0.6, 40 + k * 0.4], [-16 + k, 66 + k * 0.5], [16 + k * 0.5, 76 + k * 0.3]])); } } });
      p.piece(blob([[-13, 52], [-4, 54], [-2, 44], [-6, 34], [-13, 34], [-16, 44]]), { tone: 0.92, dir: 100, puff: 5, edge: 2 }); p.line(open([[-10, 49], [-6, 45], [-9, 38]]), 1.6);
    },
    ivan(p) {
      p.piece(blob([[-19, -34], [-21, 0], [-33, 32], [-33, 62], [-18, 86], [8, 93], [30, 84], [40, 68], [40, 58, 1], [37, 53], [44, 42], [50, 33, 1], [42, 30], [43, 25], [39, 21, 1], [43, 16], [38, 11], [41, 1], [32, -5], [18, -2], [12, -10], [12, -34]]), { tone: 0.95, dir: 22, puff: 18, edge: 2,
        folds: g => { g.fillStyle = '#000'; g.fill(oval(18, 24, 7, 14)); g.fill(oval(28, 53, 9, 4)); g.fillStyle = '#fff'; g.fill(oval(24, 72, 12, 9)); } });
      eye(p, 29, 54, 0.95, 1);
      p.piece(blob([[16, 60], [28, 64], [41, 59], [28, 60]]), { tone: 0.12, dir: 10 });
      p.cut(oval(44, 32, 2.2, 1.4), { tone: 0 });
      p.line(open([[40, 20], [30, 19], [26, 16]]), 2.2); p.line(open([[37, 31], [31, 22]]), 1.3);
      p.piece(blob([[-36, 60], [-40, 30], [-34, 6], [-22, 2], [-16, 18], [-14, 40], [-6, 44], [-4, 22], [2, 26], [4, 48], [12, 68], [26, 84], [24, 94], [0, 101], [-24, 90]]), { tone: 0.5, dir: 105, puff: 14, edge: 2,
        folds: g => { g.lineWidth = 4; for (const [c, k] of [['#000', 0], ['#fff', 6], ['#000', 12], ['#fff', 19]]) { g.strokeStyle = c; g.stroke(open([[20 - k, 90 - k * 0.3], [-10 - k * 0.6, 78 - k], [-22 - k * 0.4, 44], [-24 - k * 0.2, 10]])); } } });
    },
    /* "red-cheeked, clear-eyed ... hair of a dark brown, with a regular, rather long, oval-shaped face"; the novice's cap */
    alyosha(p) {
      alyoshaFace(p);
      p.piece(blob([[-33, 56], [-39, 26], [-36, -6], [-26, -20], [-12, -14], [-6, 4], [-4, 30], [2, 44], [10, 58], [4, 70], [-20, 72]]), { tone: 0.5, dir: 96, puff: 13, edge: 2,
        folds: g => { g.lineWidth = 4; for (const [c, k] of [['#fff', 0], ['#000', 7], ['#fff', 14], ['#000', 21]]) { g.strokeStyle = c; g.stroke(open([[-2 - k * 0.6, 62], [-10 - k, 34], [-10 - k, -12]])); } } });
      p.piece(blob([[-35, 60, 1], [-33, 84], [-16, 104], [4, 114], [22, 100], [33, 78], [36, 66, 1], [14, 72], [-12, 68]]), { tone: 0.36, dir: 84, puff: 14, edge: 2 }); // skufia
      p.line(open([[-34, 62], [-12, 70], [14, 74], [36, 68]]), 1.8, 0.9, 0);
    },
    /* from November: "he had abandoned his cassock and was wearing now a well-cut coat, a soft, round hat, and his hair had been cropped short" (X.4) */
    alyoshaCrop(p) {
      alyoshaFace(p);
      p.piece(blob([[-34, 56], [-36, 34], [-28, 14], [-19, 20], [-14, 40], [-6, 46], [2, 40], [6, 50], [16, 64], [34, 72], [30, 84], [8, 92], [-18, 85]]), { tone: 0.5, dir: 150, puff: 13, edge: 2,
        folds: g => { g.lineWidth = 3; for (const [c, k] of [['#fff', 0], ['#000', 8], ['#fff', 16]]) { g.strokeStyle = c; g.stroke(open([[-28 + k, 34 + k * 0.6], [-14 + k, 68], [14 + k * 0.6, 80]])); } } });
      p.piece(blob([[-12, 52], [-4, 54], [-2, 44], [-6, 34], [-13, 34], [-16, 44]]), { tone: 0.95, dir: 100, puff: 5, edge: 2 }); p.line(open([[-10, 49], [-6, 45], [-9, 38]]), 1.6);
    },
    alyoshaHat(p) {
      HEADS.alyoshaCrop(p);
      p.piece(blob([[-34, 66, 1], [-33, 90], [-16, 106], [6, 109], [26, 100], [35, 84], [36, 68, 1], [0, 74]]), { tone: 0.42, dir: 12, puff: 15, edge: 2 });
      p.piece(blob([[-52, 68], [-30, 76], [2, 79], [36, 74], [56, 63], [50, 58], [32, 65], [0, 69], [-30, 66], [-48, 60]]), { tone: 0.62, dir: 0, puff: 4, edge: 2 });
      p.line(open([[-34, 74], [0, 82], [35, 76]]), 3.4, 0.95, 0);
    },
    /* "a short, bent, little man ... face very thin and covered with a network of fine wrinkles ... pointed beard small and scanty" */
    zosima(p) {
      p.piece(blob([[-15, -30], [-18, 0], [-28, 30], [-28, 58], [-14, 78], [8, 84], [27, 77], [35, 63], [37, 55, 1], [34, 50], [42, 40], [49, 31, 1], [40, 28], [42, 24], [36, 20, 1], [41, 16], [36, 10], [36, 2], [22, -4], [12, -8], [10, -30]]), { tone: 1, dir: 20, puff: 16, edge: 2,
        folds: g => { g.fillStyle = '#000'; g.fill(oval(17, 26, 8, 13)); g.fill(oval(27, 50, 9, 5)); g.fillStyle = '#fff'; g.fill(oval(22, 41, 9, 4)); } });
      eye(p, 28, 50, 0.85);
      p.line(open([[16, 56], [28, 61], [38, 55]]), 4, 0.95, 20);
      for (const [x, y, k] of [[14, 48, 0], [13, 44, 0], [14, 52, 0]]) p.line(open([[x + 5, y], [x - 4, y + (y - 48) * 0.8]]), 1.1);
      for (const k of [0, 5, 10]) p.line(open([[14, 66 + k * 0.7], [24, 69 + k * 0.6], [34, 64 + k * 0.6]]), 1.1);
      p.line(open([[36, 32], [28, 22], [26, 12]]), 1.5); p.line(open([[24, 36], [16, 26], [16, 14]]), 1.2);
      p.piece(blob([[-31, 54], [-36, 24], [-30, 2], [-18, 0], [-8, 16], [-4, 38], [4, 48], [6, 60], [-14, 66]]), { tone: 0.95, dir: 98, puff: 10, edge: 2, folds: g => { g.lineWidth = 3; g.strokeStyle = '#000'; for (const k of [0, 8, 16]) g.stroke(open([[-2 - k, 54], [-12 - k * 0.8, 28], [-14 - k * 0.8, 4]])); } });
      p.piece(blob([[42, 25], [30, 22], [20, 14], [12, 4], [16, -10], [28, -26], [44, -44, 1], [45, -22], [44, -4], [44, 10], [40, 18]]), { tone: 1, dir: 110, puff: 9, edge: 2, folds: g => { g.lineWidth = 3; g.strokeStyle = '#000'; for (const k of [0, 6, 12]) g.stroke(open([[22 + k, 14], [24 + k, -8], [36 + k * 0.5, -30]])); } });
      p.line(open([[41, 20], [32, 19]]), 2);
      p.piece(blob([[-33, 58, 1], [-32, 80], [-16, 98], [4, 106], [22, 94], [33, 74], [36, 62, 1], [14, 68], [-12, 65]]), { tone: 0.3, dir: 84, puff: 13, edge: 2 });
      p.line(open([[-32, 60], [-12, 67], [14, 70], [35, 64]]), 1.8, 0.9, 0);
    },
  };

  /* ---------- torsos: waist pivot at the origin, neck at `neck` ---------- */
  const coatTorso = (o = {}) => ({ box: [-74, -30, 160, 188], draw(p) {
    const b = o.belly || 0, low = o.low || 0;
    p.piece(blob([[-34, -14], [-40, 30], [-42, 76], [-37, 106 - low], [-20, 126 - low * 0.6], [-6, 136], [10, 133], [24, 118], [35, 96], [37 + b * 0.6, 56], [36 + b, 20], [31 + b * 0.8, -14], [0, -24]]), { tone: o.tone ?? 0.55, dir: o.dir ?? 80, puff: 24, edge: 2,
      folds: g => { g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(open([[-30, 96], [-22, 50], [-26, -10]])); g.stroke(open([[-4, 100], [6, 40], [2, -20]])); g.strokeStyle = '#fff'; g.stroke(open([[-14, 110], [-10, 50], [-14, -16]])); if (b) { g.fillStyle = '#fff'; g.fill(oval(22 + b * 0.4, 28, 22, 30)); } } });
    if (o.shirt !== false) {
      p.piece(blob([[2, 134, 1], [20, 126], [25, 100], [22, 72, 1], [10, 96]]), { tone: 1, dir: 6, edge: 1.5 });
      p.piece(blob([[8, 126], [22, 126], [28, 118], [20, 112], [10, 116]]), { tone: 0.1, dir: 0, edge: 1 });
      p.line(open([[18, 110], [21, 80]]), 1.3);
    }
    if (o.lapel !== false) {
      p.piece(poly([[-3, 136], [9, 126], [11, 100], [23, 68], [6, 78], [-5, 104]]), { tone: 0.75, dir: 60, edge: 2 });
      p.piece(poly([[21, 122], [30, 110], [35, 92], [25, 66], [27, 98]]), { tone: 0.75, dir: 110, edge: 2 });
    }
    p.line(open([[24, 66], [27 + b * 0.8, 30], [24 + b * 0.7, -16]]), 2);
    for (const y of [54, 30, 6]) { p.piece(oval(19 + b * (1 - Math.abs(y - 24) / 90) * 0.85, y, 3.2), { tone: 1, dir: 0, edge: 1.4 }); }
    o.extra && o.extra(p);
  } });
  const tails = (o = {}) => ({ box: [-86, -128, 176, 156], draw(p) {
    const b = o.belly || 0, L = o.len || 96;
    p.piece(blob([[-35, 14], [0, 20], [32 + b, 12], [37 + b, -30], [40 + b * 0.8, -L, 1], [12, -L - 6], [-20, -L - 2], [-48, -L - 4, 1], [-44, -40]]), { tone: o.tone ?? 0.55, dir: o.dir ?? 86, puff: 24, edge: 2,
      folds: g => { g.lineWidth = 7; for (const [x0, x1, c] of [[-26, -36, '#000'], [-14, -20, '#fff'], [-2, -4, '#000'], [12, 14, '#fff'], [22, 28, '#000']]) { g.strokeStyle = c; g.stroke(open([[x0, 10], [x1, -L]])); } } });
    p.line(open([[22 + b * 0.7, 14], [20 + b * 0.5, -40], [16 + b * 0.4, -L - 4]]), 2);
    p.line(open([[-47, -L + 1], [-20, -L + 3], [12, -L - 1], [39 + b * 0.8, -L + 4]]), 1.5, 0.9, 0);
    if (o.pocket) p.piece(blob([[-8, -8], [14, -4], [14, -13], [-8, -17]]), { tone: 0.85, dir: 10, edge: 1.6 });
    o.extra && o.extra(p, L, b);
  } });
  const robeTorso = (o = {}) => ({ box: [-66, -34, 134, 186], draw(p) {
    const s = o.stoop || 0;
    p.piece(blob([[-32, -16], [-40 - s * 0.6, 34], [-44 - s, 76], [-36 - s * 0.7, 106 - s * 0.3], [-18, 124], [-2, 132], [12, 128], [25, 112], [33, 84], [33, 40], [31, -16], [0, -26]]), { tone: o.tone ?? 0.5, dir: o.dir ?? 84, puff: 24, edge: 2,
      folds: g => { g.lineWidth = 6; for (const [x0, x1, c] of [[-24, -20, '#000'], [-12, -10, '#fff'], [0, 0, '#000'], [12, 10, '#fff'], [21, 20, '#000']]) { g.strokeStyle = c; g.stroke(open([[x0 - s * 0.4, 100], [(x0 + x1) / 2, 40], [x1, -20]])); } } });
    p.piece(blob([[-14, 126], [2, 134], [18, 124], [20, 114], [2, 120], [-12, 114]]), { tone: 0.8, dir: 10, edge: 1.6 });
    if (o.belt !== false) { p.piece(blob([[-37, 14], [0, 5], [35, 13], [35, 1], [0, -8], [-36, 2]]), { tone: 0.85, dir: 0, edge: 2 }); p.piece(rect(10, -5, 12, 14), { tone: 1, dir: 90, edge: 1.6 }); p.cut(rect(13, -1, 6, 6), { tone: 0 }); }
    o.extra && o.extra(p);
  } });

  /* ---------- props held in a hand ---------- */
  const PROPS = KT.PROPS = {
    /* "a small brass pestle, not much more than six inches long" (drawn a little larger, so it reads) */
    pestle: { box: [-18, -58, 36, 124], dir: 90, draw(p) {
      p.piece(blob([[-6, 52], [0, 57], [6, 52], [5, 14], [6, -18], [13, -30], [12, -47], [0, -54], [-12, -47], [-13, -30], [-6, -18], [-5, 14]]), { tone: 1, dir: 0, puff: 7, edge: 1.5 });
      p.line(open([[-8, -20], [8, -20]]), 1.8); p.line(open([[-6, 40], [6, 40]]), 1.6);
    } },
    hat: { box: [-44, -34, 88, 72], draw(p) {
      p.piece(blob([[-25, -14, 1], [-28, 28, 1], [0, 34], [28, 28, 1], [25, -14, 1]]), { tone: 0.4, dir: 90, puff: 16, edge: 2 });
      p.piece(blob([[-41, -12], [0, -24], [41, -12], [38, -20], [0, -31], [-38, -20]]), { tone: 0.55, dir: 0, puff: 5, edge: 2 });
      p.line(open([[-25, -7], [0, -14], [25, -7]]), 4, 0.85, 0);
    } },
  };

  const bandage = { box: [-70, -4, 118, 112], draw(p) {
    p.piece(blob([[-39, 58], [-30, 82], [-6, 97], [22, 92], [40, 72], [41, 60, 1], [24, 72], [0, 73], [-22, 66]]), { tone: 1, dir: 14, puff: 10, edge: 2 });
    for (const k of [0, 9]) p.line(open([[-37 + k * 0.5, 62 + k], [-8, 77 + k], [20, 79 + k * 0.8], [39, 64 + k * 0.6]]), 1.6);
    p.piece(blob([[-36, 64], [-52, 58], [-64, 42], [-56, 40], [-44, 50], [-50, 30], [-42, 32], [-32, 54]]), { tone: 1, dir: 60, puff: 5, edge: 2 });
  } };

  /* ---------- the cast ---------- */
  const coatRig = (id, spot, head, o = {}) => ({
    id, spot, rig: 'coat', neck: [o.neckX ?? 0, 118 - (o.short || 0)], leg: o.leg ?? 1,
    parts: {
      armB: { ...armPart({ tone: 0.42, w: o.armW }), on: 'torso', at: [2, 104 - (o.lowB || 0)], z: -4 },
      foreB: { ...forePart({ tone: 0.42, glove: o.glove }), on: 'armB', at: [0, -76], z: -4.4 },
      handB: { ...handPart({ glove: o.glove }), on: 'foreB', at: [0, -64], z: -4.8 },
      thB: { ...thigh({ tone: 0.3 }), on: 'root', at: [-4, -4], z: -3 }, shB: { ...shin({ tone: 0.3 }), on: 'thB', at: [0, -96], z: -3.2 },
      thF: { ...thigh(), on: 'root', at: [6, -4], z: -2 }, shF: { ...shin(), on: 'thF', at: [0, -96], z: -2.2 },
      tails: { ...tails({ belly: o.belly, tone: o.tone, ...o.tails }), on: 'root', at: [0, 0], z: 0, spot: !o.plain },
      head: { box: [-72, -46, 150, 170], draw: p => HEADS[head](p, o.head), on: 'torso', at: [o.headX || 0, 122 - (o.short || 0)], z: 0.6, face: 1 },
      torso: { ...coatTorso({ belly: o.belly, tone: o.tone, low: o.low, ...o.torso }), on: 'root', at: [0, 0], z: 1, spot: !o.plain },
      armF: { ...armPart({ tone: o.tone, w: o.armW }), on: 'torso', at: [-10, 100 - (o.low || 0) * 0.8], z: 3, spot: !o.plain },
      foreF: { ...forePart({ tone: o.tone, glove: o.glove, grip: o.grip }), on: 'armF', at: [0, -76], z: 3.4, spot: !o.plain },
      handF: { ...handPart({ glove: o.glove, grip: o.grip }), on: 'foreF', at: [0, -64], z: 3.2 },
      ...(o.props || {}),
    },
  });
  const robeRig = (id, spot, head, o = {}) => ({
    id, spot, rig: 'robe', leg: o.leg ?? 1,
    parts: {
      armB: { ...armPart({ tone: 0.36, w: 16 }), on: 'torso', at: [4, 98], z: -3 },
      foreB: { ...forePart({ tone: 0.36, wide: o.wide ?? 6, cuff: false }), on: 'armB', at: [0, -74], z: -3.4 },
      handB: { ...handPart(), on: 'foreB', at: [0, -64], z: -3.8 },
      skL: { ...robe(o).skL, on: 'skU', at: [0, -98], z: -1 },
      skU: { ...robe(o).skU, on: 'root', at: [0, 0], z: 0 },
      head: { box: [-52, -56, 116, 178], draw: p => HEADS[head](p), on: 'torso', at: [o.neckX ?? 0, 116], z: 0.6, face: 1 },
      torso: { ...robeTorso(o), on: 'root', at: [0, 0], z: 1, spot: o.torsoSpot },
      armF: { ...armPart({ tone: o.tone ?? 0.5, w: 17 }), on: 'torso', at: [-8, 98], z: 3 },
      foreF: { ...forePart({ tone: o.tone ?? 0.5, wide: o.wide ?? 6, cuff: false }), on: 'armF', at: [0, -74], z: 3.4 },
      handF: { ...handPart(), on: 'foreF', at: [0, -64], z: 3.2 }, ...(o.props || {}),
    },
  });
  /* "his new striped-silk dressing-gown ... and a silk cord with tassels round the waist" */
  const stripes = (p, kind) => {
    const g = p.g, xs = kind === 'arm' || kind === 'fore' ? [-9, 0, 9] : [-34, -22, -10, 4, 18, 34, 48];
    g.save(); g.globalCompositeOperation = 'source-atop';
    g.restore();
    for (const x of xs) p.line(open(kind === 'arm' ? [[x, 6], [x * 0.9, -84]] : kind === 'fore' ? [[x, 6], [x, -58]] : kind === 'tails' ? [[x, 10], [x * 1.12, -92]] : [[x * 0.8, 108 - Math.abs(x)], [x * 1.05, 40], [x, -14]]), 4.2);
  };
  const cord = p => { p.piece(blob([[-37, 12], [10, 2], [58, 12], [58, 2], [10, -8], [-36, 2]]), { tone: 1, dir: 40, puff: 4, edge: 2 }); };

  const CAST = {
    fyodor: () => coatRig('fy', '#e66767', 'fyodor', { belly: 24, armW: 18, short: 0, headX: 10, leg: 0.88 }),
    fyodorGown: () => coatRig('fy', '#e66767', 'fyodor', { belly: 24, armW: 19, short: 0, headX: 10, leg: 0.88, tone: 0.95, plain: true, head: { bandage: true }, props: { bandage: { ...bandage, on: 'head', at: [0, 0], z: 0.8, spot: 1 } },
      torso: { lapel: false, dir: 100, extra: p => { stripes(p, 'torso'); p.piece(blob([[0, 134], [14, 128], [24, 100], [20, 60, 1], [6, 96]]), { tone: 1, dir: 4, edge: 2 }); for (const y of [104, 86]) p.cut(oval(16, y, 2.2), { tone: 0 }); p.piece(blob([[-8, 134], [4, 136], [10, 100], [22, 56], [30, 20], [20, 20], [8, 54], [-4, 96]]), { tone: 0.5, dir: 60, puff: 5, edge: 2 }); cord(p); } },
      tails: { dir: 100, extra: p => { stripes(p, 'tails'); p.line(open([[30, 8], [34, -30], [32, -46]]), 4, 1, 40); p.piece(blob([[28, -42], [36, -42], [40, -62], [26, -62]]), { tone: 1, dir: 90, edge: 1.5 }); } } }),
    dmitri: () => coatRig('dm', '#d95926', 'dmitri', { armW: 18, glove: true, tails: { pocket: true } }),
    dmitriNight: () => coatRig('dm', '#d95926', 'dmitri', { armW: 18, grip: true, tails: { pocket: true },
      props: { pestle: { ...PROPS.pestle, on: 'handF', at: [2, -18], z: 3.1, rot: 78, spot: '#e2b04c' } } }),
    dmitriHat: () => coatRig('dm', '#d95926', 'dmitri', { armW: 18, glove: true, props: { hat: { ...PROPS.hat, on: 'handB', at: [4, -36], z: -4.6, rot: 172 } } }),
    ivan: () => coatRig('iv', '#3987e5', 'ivan', { armW: 16, low: 12, lowB: -4 }), // "his right shoulder looked lower than his left"
    alyosha: () => robeRig('al', '#199e70', 'alyosha', { torsoSpot: 0, w: 0.94 }),
    alyoshaCoat: () => coatRig('al', '#199e70', 'alyoshaCrop', { armW: 16, tone: 0.62, tails: { len: 78 } }),
    alyoshaOut: () => coatRig('al', '#199e70', 'alyoshaHat', { armW: 16, tone: 0.62, tails: { len: 78 } }),
    zosima: () => robeRig('zo', '#c98500', 'zosima', { stoop: 14, tone: 0.42, leg: 0.8, neckX: 8, wide: 9, w: 1 }),
  };

  const REST = { x: 0, y: 0, z: 0, lean: 0, torso: 0, head: 0, armF: 6, foreF: 12, armB: -4, foreB: 14, thF: 4, shF: -4, thB: -6, shB: 0, skU: 0, skL: 0, tails: 0, handF: 0, handB: 0, turn: 1 }; // turn: 1 as drawn, -1 facing the other way; between them the card swivels edge-on
  const JOINT = { torso: 'torso', head: 'head', armF: 'armF', foreF: 'foreF', armB: 'armB', foreB: 'foreB', thF: 'thF', shF: 'shF', thB: 'thB', shB: 'shB', skU: 'skU', skL: 'skL', tails: 'tails', handF: 'handF', handB: 'handB' };

  const plateCache = new Map();
  function build(THREE, lights, name, { freq = 21, ppu = 2.2, spotK = 0.8 } = {}) {
    const def = CAST[name](), group = new THREE.Group(), nodes = { root: new THREE.Group() }, mats = [];
    group.add(nodes.root);
    const legs = 196 * def.leg;
    nodes.root.position.y = legs / 100 + 0.16;
    const names = Object.keys(def.parts);
    for (const k of names) nodes[k] = new THREE.Group();
    for (const k of names) {
      const d = def.parts[k], key = name + ':' + k;
      let plate = plateCache.get(key);
      if (!plate) { plate = new Plate(...d.box, ppu); d.draw(plate); plateCache.set(key, plate); }
      const mat = KT.plateMaterial(THREE, lights, plate, { unit: 0.01, freq: d.face ? freq * 1.12 : freq, bump: d.face ? 5.5 : 4.5, curve: d.face ? 3.2 : 2.4, rim: 0.9, spot: typeof d.spot === 'string' ? d.spot : def.spot, spotK: d.spot ? spotK : 0, seed: k.length * 3.7 });
      const geo = new THREE.PlaneGeometry(d.box[2] / 100, d.box[3] / 100);
      geo.translate((d.box[0] + d.box[2] / 2) / 100, (d.box[1] + d.box[3] / 2) / 100, 0);
      const m = new THREE.Mesh(geo, mat);
      m.position.z = d.z * 0.012; m.renderOrder = d.z;
      mats.push(mat);
      nodes[k].add(m); nodes[k].userData.mesh = m;
      nodes[k].rotation.z = (d.rot || 0) * Math.PI / 180; if (d.scale) nodes[k].scale.setScalar(d.scale);
      const s = /^(th|sh|sk)/.test(k) ? def.leg : 1, a = d.at;
      nodes[k].position.set(a[0] / 100, a[1] / 100 * (d.on !== 'root' && /^(th|sh|sk)/.test(k) ? def.leg : 1), 0);
      if (s !== 1) m.scale.y = s;
      nodes[d.on].add(nodes[k]);
    }
    const now = { ...REST };
    const api = {
      def, group, nodes, mats, now, legs: legs / 100,
      pose(p) {
        Object.assign(now, p);
        nodes.root.position.set(now.x / 100, legs / 100 + 0.16 + now.y / 100, 0);
        nodes.root.rotation.z = now.lean * now.turn * Math.PI / 180; nodes.root.scale.x = Math.abs(now.turn) < 0.05 ? 0.05 : now.turn;
        for (const j in JOINT) if (nodes[j] && now[j] !== undefined) nodes[j].rotation.z = now[j] * Math.PI / 180;
        return api;
      },
      mix(a, b, t) { const o = {}; for (const k in REST) { const u = a[k] ?? REST[k], v = b[k] ?? REST[k]; o[k] = u + (v - u) * t; } return api.pose(o); }, // every joint, every frame: nothing may carry over
      dispose() { mats.forEach(m => { m.uniforms.map.value.dispose(); m.dispose(); }); group.traverse(o => o.geometry && o.geometry.dispose()); },
    };
    return api.pose({});
  }
  Object.assign(KT, { CAST, REST, buildPuppet: build, RIG: { eye, HEADS, armPart, forePart, handPart, coatRig, robeRig, coatTorso, robeTorso, tails, robe } });
})();
