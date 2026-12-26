/* Everyone else in the novel. One face can be pulled into many profiles; four bodies carry the clothes.
   Looks come from the book where it gives them (chapter in brackets); the rest is stage costume. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS } = KT;
  const { eye, armPart, forePart, handPart, coatRig, robeRig, HEADS } = KT.RIG;
  const open = (pts, k) => blob(pts, true, k);
  const strands = (list, w = 4) => g => { g.lineWidth = w; for (const [c, pts] of list) { g.strokeStyle = c; g.stroke(open(pts)); } };
  const W = '#fff', K = '#000';

  /* ---------- hair ---------- */
  const HAIR = {
    short: (p, t = 0.45) => p.piece(blob([[-37, 54], [-35, 28], [-26, 16], [-17, 28], [-13, 46], [-4, 48], [4, 40], [8, 52], [18, 64], [32, 72], [40, 74], [30, 90], [4, 99], [-22, 89]]), { tone: t, dir: 150, puff: 14, edge: 2, folds: strands([[W, [[-30, 40], [-14, 70], [18, 80]]], [K, [[-24, 40], [-6, 66], [24, 76]]], [W, [[-32, 58], [-14, 86], [14, 92]]]]) }),
    parted: (p, t = 0.5) => p.piece(blob([[-37, 58], [-38, 30], [-30, 12], [-20, 14], [-14, 34], [-6, 46], [0, 30], [6, 34], [8, 54], [20, 74], [36, 76], [28, 92], [2, 101], [-24, 90]]), { tone: t, dir: 110, puff: 14, edge: 2, folds: strands([[K, [[22, 88], [-8, 76], [-20, 44], [-24, 16]]], [W, [[14, 92], [-14, 80], [-28, 46]]]]) }),
    long: (p, t = 0.5) => p.piece(blob([[-34, 58], [-40, 26], [-38, -8], [-28, -24], [-14, -18], [-8, 6], [-4, 32], [4, 46], [14, 62], [34, 74], [26, 92], [2, 100], [-24, 88]]), { tone: t, dir: 98, puff: 13, edge: 2, folds: strands([[W, [[-2, 60], [-14, 30], [-16, -14]]], [K, [[-10, 66], [-22, 30], [-22, -16]]], [W, [[-18, 70], [-30, 30], [-30, -10]]]]) }),
    /* "a fair, curly-headed, rosy boy" (IV.3) */
    curls: (p, t = 0.95) => { HAIR.short(p, t); for (let i = 0; i < 15; i++) { const a = 0.35 + i * 0.235, x = 0 + Math.cos(a) * 36, y = 60 + Math.sin(a) * 36 - (i > 11 ? 4 : 0); p.piece(oval(x, y, 9.5, 9), { tone: t - (i % 2) * 0.12, dir: 30 + i * 20, puff: 6, edge: 1.8 }); p.line(oval(x, y, 4, 3.4), 1.4); } },
    fringe: (p, t = 0.75) => p.piece(blob([[-39, 52], [-38, 28], [-28, 20], [-16, 30], [-15, 50], [-9, 64], [-22, 74], [-35, 66]]), { tone: t, dir: 110, puff: 8, edge: 1.5, folds: strands([[K, [[-34, 62], [-32, 42], [-28, 26]]], [K, [[-24, 64], [-24, 44], [-22, 28]]]], 3) }),
    wild: (p, t = 0.6) => { for (let i = 0; i < 17; i++) { const a = 0.9 + i * 0.27, r = 34 + (i % 3) * 7, x = 0 + Math.cos(a) * 26, y = 52 + Math.sin(a) * 34; p.piece(blob([[x - 9, y - 6], [x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, 1], [x + 9, y + 6], [x, y - 8]]), { tone: t, dir: a * 57, puff: 5, edge: 1.6 }); } HAIR.long(p, t); },
    /* "the little curls combed forward on his forehead" (V.6) */
    pomade: (p, t = 0.5) => { HAIR.parted(p, t); for (const [x, y] of [[36, 80], [40, 72], [28, 86]]) { p.piece(oval(x, y, 7, 6), { tone: 0.8, dir: 40, puff: 5, edge: 1.6 }); p.line(oval(x, y, 3, 2.4), 1.3); } },
    /* "absurd wig ... with love-locks foolishly combed forward over the temples" (VIII.7) */
    wig: (p, t = 0.7) => { p.piece(blob([[-40, 56], [-42, 26], [-28, 14], [-14, 24], [-10, 48], [2, 58], [20, 74], [40, 74], [36, 94], [8, 108], [-26, 98]]), { tone: t, dir: 140, puff: 16, edge: 2 }); for (const y of [44, 54]) p.piece(blob([[-8, y + 6], [10, y + 5], [25, y - 2], [30, y - 11, 1], [14, y - 6], [-6, y - 6]]), { tone: 0.85, dir: 160, puff: 5, edge: 1.8 }); },
    bun: (p, t = 0.5) => {
      p.piece(oval(-43, 38, 17, 20), { tone: t, dir: 60, puff: 12, edge: 2 }); p.line(oval(-43, 38, 9, 11), 1.6);
      p.piece(blob([[38, 74], [26, 66], [13, 56], [6, 40], [-4, 26], [-18, 20], [-32, 26], [-39, 50], [-31, 80], [-6, 98], [22, 95]]), { tone: t, dir: 150, puff: 16, edge: 2, folds: strands([[K, [[32, 80], [6, 70], [-14, 44], [-30, 34]]], [W, [[28, 86], [0, 78], [-22, 52]]], [K, [[20, 92], [-10, 84], [-30, 58]]]]) });
    },
    /* "her magnificent, abundant dark brown hair" (III.10) */
    abundant: (p, t = 0.42) => {
      p.piece(blob([[-30, 60], [-52, 48], [-62, 24], [-56, 0], [-42, -10], [-28, 0], [-20, 24]]), { tone: t, dir: 70, puff: 14, edge: 2, folds: strands([[K, [[-34, 52], [-50, 28], [-44, 0]]], [W, [[-28, 44], [-40, 22], [-36, 0]]]]) });
      p.piece(blob([[38, 72], [28, 62], [18, 58], [11, 44], [4, 28], [-10, 20], [-28, 22], [-41, 44], [-35, 80], [-8, 101], [22, 97]]), { tone: t, dir: 145, puff: 17, edge: 2, folds: strands([[W, [[32, 78], [12, 66], [-8, 38], [-24, 28]]], [K, [[28, 86], [2, 76], [-20, 46]]], [W, [[18, 94], [-12, 86], [-32, 58]]]]) });
    },
    ringlets: (p, t = 0.6) => { HAIR.bun(p, t); for (const [x, y] of [[-4, 34], [-13, 30], [3, 38]]) for (let i = 0; i < 4; i++) p.piece(oval(x + (i % 2) * 2, y - i * 11, 6.5, 7), { tone: t + 0.15, dir: 30, puff: 5, edge: 1.6 }); },
    none: () => {},
  };
  const COVER = { short: 1, curls: 1, fringe: 1, none: 1, wig: 0 };

  /* ---------- beards ---------- */
  const BEARD = {
    full: (p, t = 0.5, L = 0) => { p.piece(blob([[50, 24], [36, 25], [22, 18], [12, 30], [2, 40], [-3, 24], [0, 0], [12, -22 - L * 0.7], [32, -36 - L], [48, -24 - L * 0.6], [52, 0], [49, 12]]), { tone: t, dir: 104, puff: 13, edge: 2, folds: strands([[K, [[16, 18], [18, -8], [26, -30 - L]]], [W, [[26, 16], [30, -8], [34, -30 - L]]], [K, [[38, 14], [40, -10], [42, -26 - L]]]], 3.5) }); p.line(open([[45, 17], [35, 17]]), 2.4); },
    long: (p, t = 0.8) => BEARD.full(p, t, 46),
    wisp: (p, t = 0.8) => { p.piece(blob([[44, 8], [34, 10], [26, 2], [28, -14], [38, -34, 1], [42, -16], [47, -2]]), { tone: t, dir: 100, puff: 5, edge: 1.6 }); BEARD.droop(p, t); },
    goatee: (p, t = 0.5) => { p.piece(blob([[46, 8], [36, 8], [32, -2], [40, -22, 1], [47, -4]]), { tone: t, dir: 100, puff: 5, edge: 1.6 }); BEARD.droop(p, t); },
    whiskers: (p, t = 0.6) => p.piece(blob([[-6, 40], [4, 42], [14, 30], [26, 14], [28, -2], [16, -10], [4, 0], [-6, 18]]), { tone: t, dir: 120, puff: 8, edge: 1.8 }),
    droop: (p, t = 0.45) => p.piece(blob([[49, 27], [38, 26], [28, 16], [24, 6, 1], [31, 21], [38, 30]]), { tone: t, dir: 140, puff: 4, edge: 1.4 }),
    /* "two very thin, pointed, dyed and impudent-looking mustaches" (VIII.7) */
    points: (p) => { p.piece(blob([[46, 24], [36, 26], [22, 34, 1], [32, 23], [44, 21]]), { tone: 0.02, dir: 0 }); p.line(open([[46, 23], [34, 25], [20, 35]]), 3); },
    none: () => {},
  };

  /* ---------- hats ---------- */
  const HAT = {
    klobuk: (p) => { p.piece(blob([[-37, 60, 1], [-36, 122, 1], [0, 127], [36, 122, 1], [36, 64, 1], [10, 72]]), { tone: 0.34, dir: 90, puff: 18, edge: 2 }); p.piece(blob([[-36, 122, 1], [-14, 112], [-18, 60], [-24, 20], [-30, -30], [-58, -34], [-52, 20], [-46, 80]]), { tone: 0.42, dir: 88, puff: 12, edge: 2 }); },
    cap: (p, t = 0.5) => { p.piece(blob([[-40, 66], [-42, 88], [-22, 104], [10, 106], [36, 96], [42, 80], [38, 68], [0, 74]]), { tone: t, dir: 10, puff: 14, edge: 2 }); p.piece(blob([[20, 74], [40, 72], [58, 60], [54, 56], [36, 62], [20, 66]]), { tone: 0.2, dir: 0, puff: 3, edge: 2 }); p.line(open([[-39, 70], [0, 77], [38, 72]]), 2, 0.9, 0); },
    fur: (p, t = 0.6) => { for (let i = 0; i < 22; i++) { const x = -40 + i * 3.9, y = 76 + Math.sin(i * 2.1) * 4 - Math.abs(i - 10) * 0.4; p.piece(blob([[x - 8, y - 12], [x - 3, y + 14, 1], [x + 8, y - 10]]), { tone: t, dir: 85 + (i % 5) * 6, edge: 1.4 }); } p.piece(blob([[-36, 84], [-26, 112], [4, 120], [30, 108], [38, 84], [0, 88]]), { tone: 0.35, dir: 80, puff: 14, edge: 2 }); },
    kerchief: (p, t = 0.8, dots = true) => { p.piece(blob([[-34, 2], [-46, -18, 1], [-30, -12]]), { tone: t, dir: 60, puff: 4, edge: 2 }); p.piece(blob([[38, 76], [24, 72], [12, 56], [12, 30], [18, 6], [26, -8], [8, -16], [-16, -8], [-36, 12], [-42, 50], [-32, 84], [-4, 101], [26, 94]]), { tone: t, dir: 120, puff: 16, edge: 2, folds: strands([[K, [[30, 86], [0, 80], [-20, 46], [-18, 4]]], [K, [[6, 60], [-4, 30], [8, -4]]]], 3.5) }); if (dots) for (const [x, y] of [[-24, 60], [-10, 84], [12, 90], [-28, 34], [-8, 52], [-16, 14], [2, 18]]) p.cut(oval(x, y, 3), { tone: 0.05 }); },
    /* "a dainty lace fichu on her head" (VII.3) */
    lace: (p) => { p.piece(blob([[34, 84], [14, 76], [-10, 60], [-30, 34], [-52, -6], [-60, 8], [-50, 50], [-36, 84], [-8, 106], [22, 101]]), { tone: 0.95, dir: 40, puff: 6, edge: 1.8 }); for (let i = 0; i < 9; i++) { const u = i / 8, x = 34 - u * 84, y = 82 - u * u * 84; p.piece(oval(x, y, 5.5), { tone: 1, dir: 0, edge: 1.6 }); p.cut(oval(x, y, 2), { tone: 0 }); } for (const [x, y] of [[-20, 84], [2, 94], [-36, 58], [-46, 26]]) p.cut(oval(x, y, 3.4, 2), { tone: 0 }); },
    bonnet: (p) => { p.piece(blob([[40, 84], [30, 60], [16, 40], [6, 14], [-14, 6], [-38, 24], [-44, 60], [-30, 96], [6, 110], [34, 102]]), { tone: 0.7, dir: 130, puff: 14, edge: 2 }); p.line(open([[38, 88], [26, 62], [12, 38], [4, 12]]), 3, 1, 90); },
    top: (p) => { p.piece(blob([[-28, 78, 1], [-32, 138, 1], [2, 143], [36, 138, 1], [32, 78, 1]]), { tone: 0.42, dir: 90, puff: 16, edge: 2 }); p.piece(blob([[-46, 80], [0, 88], [50, 80], [46, 72], [0, 77], [-44, 71]]), { tone: 0.55, dir: 0, puff: 4, edge: 2 }); },
    none: () => {},
  };

  /* a child in profile: round forehead, button nose in front of everything, small chin set back */
  const KIDFACE = (n, fat) => [[-14, -38], [-17, 0], [-32, 28], [-34, 58], [-20, 83], [8, 91], [30, 84], [40, 69], [41, 57], [37, 47], [40, 41], [42 + n, 37], [42 + n, 32], [39, 29.5], [41, 26], [38, 21.5, 1], [40, 17.5], [36, 13.5], [37, 7], [32, 0], [22 + fat * 0.3, -3 - fat * 0.3], [12, -10], [11, -38]];
  /* ---------- a face from numbers ---------- */
  function face(p, o = {}) {
    const kid = o.kid, f = o.female || kid, n = 41 + (o.nose ?? (f ? 8 : 12)), ny = o.ny ?? 33, hk = o.hook ?? 0, ch = 42 + (o.chin ?? (f ? -2 : 0)), fat = o.fat ?? 0, lip = o.lip ?? 0;
    const throat = fat ? [[36, -10 - fat * 0.3], [32 + fat * 0.2, -20 - fat * 0.5], [14, -26 - fat * 0.4], [11, -38]] : f ? [[20, -4], [11, -12], [12, -38]] : [[24, -7], [14, -12], [13, -38]];
    p.piece(blob(kid ? KIDFACE(o.nose ?? 5, fat) : [[(f ? -15 : -20) - fat * 0.3, -38], [(f ? -18 : -22) - fat * 0.3, 0], [-33, 30], [-34, 58], [-20, 82], [6, 90], [28, 82], [38, 67], [40 + (o.brow ?? 0), 57, f ? 0 : 1], [37, 50],
      [(37 + n) / 2 + hk * 7, (50 + ny) / 2 + 1 + hk * 6], [n, ny - hk * 5, 1], [43, ny - 5 - hk * 2], [46 + (f ? 1 : 0), 23], [42, 18.5, 1], [46 + lip, 13], [41, 8], [ch, 0], [ch - 7, -8], ...throat]),
      { tone: o.tone ?? 0.95, dir: 22, puff: 19, edge: 2, folds: g => { g.fillStyle = K; if (o.gaunt) g.fill(oval(20, 22, 9, 14)); g.fill(oval(29, 51, 8, 4)); g.fillStyle = W; g.fill(oval(23, 34, 11, 9 + fat * 0.3)); if (fat) g.fill(oval(24, -12, 12, 9)); } });
    eye(p, 29, 51, o.eye ?? (f ? 1.2 : 1), o.lid ?? 0);
    if (f && !kid) for (const [a, b] of [[37, 57], [34, 58.5], [30, 59]]) p.line(open([[a - 1, 54], [a + 1.5, b]]), 1.1);
    const by = o.browY ?? 62, bt = o.browTone ?? 0.08, bw = o.browW ?? (f ? 2.6 : 4);
    p.line(open([[17, by - 4 + (o.frown ? 4 : 0)], [28, by], [40, by - 4 - (o.frown ? 5 : 0)]]), bw, bt, 10);
    if (kid) p.cut(oval(42 + (o.nose ?? 5) * 0.4, 32.5, 1.8, 1.2), { tone: 0 }); else p.cut(oval(n - 5, ny - 1.5, 2.2, 1.4), { tone: 0 });
    const sm = o.smile ?? 0, my = kid ? 21 : 18, mx = kid ? -2 : 0; p.line(open([[43 + mx, my], [36 + mx, my - 0.5 - sm * 0.5], [31 + mx, my + sm * 4]]), f ? 1.7 : 2);
    if (f && !kid) { p.cut(blob([[47, 22], [42, 23], [37, 19], [42, 18.5]]), { tone: 0.25 }); p.cut(blob([[47 + lip, 13], [42, 10.5], [37, 17], [42, 17.5]]), { tone: 0.25 }); }
    if (o.old) { for (const k of [0, 5, 10]) p.line(open([[13, 68 + k * 0.7], [24, 71 + k * 0.6], [35, 66 + k * 0.6]]), 1.1); p.line(open([[37, 32], [29, 22], [27, 12]]), 1.5); for (const y of [54, 50, 46]) p.line(open([[18, y], [9, y + (y - 50) * 0.7]]), 1); p.line(open([[21, 45], [29, 42], [37, 45]]), 1.3); }
    if (o.scar) p.line(open([[8, 40], [22, 30]]), 1.4);
    (HAIR[o.hair || 'short'])(p, o.hairTone);
    if ((COVER[o.hair || 'short']) && o.hat !== 'kerchief') { p.piece(blob([[-13, 52], [-4, 54], [-2, 44], [-6, 34], [-13, 34], [-16, 44]]), { tone: 0.92, dir: 100, puff: 5, edge: 2 }); p.line(open([[-10, 49], [-6, 45], [-9, 38]]), 1.6); }
    if (o.beard) BEARD[o.beard](p, o.beardTone);
    if (o.hat) HAT[o.hat](p, o.hatTone);
    o.after && o.after(p);
  }
  const head = o => { const k = 'x' + Object.keys(HEADS).length; HEADS[k] = p => face(p, o); return k; };
  const BIGHEAD = [-76, -96, 158, 244];

  /* ---------- a dress: bodice, two pieces of skirt, sleeves ---------- */
  const bodice = (o = {}) => ({ box: [-66, -34, 134, 186], draw(p) {
    p.piece(blob([[-20, -16], [-24, 12], [-31, 50], [-36, 84], [-28, 106], [-13, 119], [-3, 130], [8, 128], [15, 113], [27, 98], [38, 77], [31, 54], [22, 24], [20, -16], [0, -22]]), { tone: o.tone ?? 0.5, dir: 84, puff: 20, edge: 2,
      folds: g => { g.fillStyle = W; g.fill(oval(24, 76, 12, 14)); g.lineWidth = 4; g.strokeStyle = K; g.stroke(open([[-14, 96], [-8, 40], [-10, -14]])); g.stroke(open([[12, 58], [8, 20], [10, -14]])); } });
    p.piece(blob([[-10, 122], [2, 133], [12, 126], [15, 116], [2, 118]]), { tone: 1, dir: 10, edge: 1.6 });
    if (o.buttons !== false) for (let i = 0; i < 6; i++) p.piece(oval(20 + Math.sin(i * 0.9) * 6, 92 - i * 16, 2.2), { tone: 1, dir: 0, edge: 1 });
    p.piece(blob([[-23, 6], [0, -2], [22, 6], [21, -7], [0, -15], [-21, -7]]), { tone: o.sash ?? 0.85, dir: 0, puff: 4, edge: 1.8 });
  } });
  const skirt = (o = {}) => {
    const t = o.tone ?? 0.5, w = o.w ?? 1, pl = (x0, x1, y0, y1, c, l = 7) => g => { g.strokeStyle = c; g.lineWidth = l; g.stroke(open([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2], [x1, y1]])); };
    return {
      skU: { box: [-84, -138, 160, 172], draw(p) {
        p.piece(blob([[-21, 20], [0, 26], [21, 20], [38 * w, -14], [52 * w, -64], [57 * w, -108], [0, -126], [-66 * w, -108], [-58 * w, -60], [-40 * w, -10]]), { tone: t, dir: 86, puff: 32, edge: 2, folds: g => { for (const a of [[-15, -52, K], [-9, -30, W], [-3, -10, K], [4, 12, W], [11, 34, K]]) pl(a[0], a[1] * w, 18, -120, a[2])(g); } });
      } },
      skL: { box: [-104, -132, 194, 170], draw(p) {
        for (const x of [2, 22]) p.piece(blob([[x - 6, -98], [x + 12, -98], [x + 30, -110], [x + 28, -116, 1], [x - 8, -116, 1]]), { tone: 0.5, dir: 4, puff: 5, edge: 1.5 });
        p.piece(blob([[-62 * w, 22], [0, 38], [54 * w, 22], [62 * w, -40], [70 * w, -106, 1], [24, -112], [-24, -109], [-86 * w, -108, 1], [-76 * w, -40]]), { tone: t, dir: 88, puff: 32, edge: 2, folds: g => { for (const a of [[-48, -68, K], [-30, -42, W], [-13, -18, K], [6, 8, W], [22, 30, K], [40, 52, W]]) pl(a[0] * w, a[1] * w, 24, -108, a[2])(g); } });
        if (o.flounce !== false) for (const y of [-80, -98]) { p.line(open([[-82 * w, y], [-40, y - 4], [0, y - 2], [36, y - 5], [67 * w, y]]), 2.2, 0.95, 0); }
        if (o.apron) { p.piece(blob([[-20, 26], [14, 32], [44, 24], [48, -40], [46, -88, 1], [-24, -90, 1], [-26, -30]]), { tone: 0.95, dir: 88, puff: 12, edge: 2 }); }
      } },
    };
  };
  const shawlPart = (o = {}) => ({ box: [-74, 6, 140, 138], draw(p) {
    for (let i = 0; i < 17; i++) { const u = i / 16, x = -48 + u * 78, y = 58 - Math.sin(u * 3.1) * 26; p.line(open([[x, y + 4], [x + (u - 0.5) * 6, y - 15]]), 1.8, 1, 90); }
    p.piece(blob([[-52, 62], [-50, 94], [-32, 117], [-6, 130], [12, 126], [26, 106], [36, 76], [28, 52], [6, 34], [-18, 32], [-38, 44]]), { tone: o.tone ?? 0.85, dir: 62, puff: 15, edge: 2, folds: strands([[K, [[-4, 126], [-22, 84], [-34, 50]]], [K, [[6, 122], [0, 80], [-10, 38]]], [W, [[14, 118], [16, 84], [12, 44]]]], 5) });
    if (o.pattern !== false) for (const [x, y] of [[-38, 82], [-24, 62], [-26, 98], [-8, 52], [-8, 82], [12, 60], [12, 90], [24, 74]]) { p.cut(blob([[x - 4, y], [x, y + 7, 1], [x + 4, y], [x, y - 4]]), { tone: 0.04 }); }
  } });
  const womanRig = (id, spot, hd, o = {}) => ({ id, spot, rig: 'robe', leg: o.leg ?? 0.94, parts: {
    armB: { ...armPart({ tone: 0.34, w: 13 }), on: 'torso', at: [3, 96], z: -3 },
    foreB: { ...forePart({ tone: 0.34, w: 10, wide: o.wide ?? 5, cuff: true }), on: 'armB', at: [0, -74], z: -3.4 },
    handB: { ...handPart(), on: 'foreB', at: [0, -64], z: -3.8 },
    skL: { ...skirt(o).skL, on: 'skU', at: [0, -96], z: -1, spot: o.dressSpot }, skU: { ...skirt(o).skU, on: 'root', at: [0, 0], z: 0, spot: o.dressSpot },
    head: { box: BIGHEAD, draw: p => HEADS[hd](p), on: 'torso', at: [2, 120], z: 0.6, face: 1, scale: o.headScale },
    torso: { ...bodice(o), on: 'root', at: [0, 0], z: 1, spot: o.dressSpot },
    ...(o.shawl ? { shawl: { ...shawlPart(o.shawl), on: 'torso', at: [0, 0], z: 1.6, spot: spot && !o.dressSpot } } : {}),
    armF: { ...armPart({ tone: o.tone ?? 0.5, w: 13 }), on: 'torso', at: [-8, 96], z: 3, spot: o.dressSpot },
    foreF: { ...forePart({ tone: o.tone ?? 0.5, w: 10, wide: o.wide ?? 5 }), on: 'armF', at: [0, -74], z: 3.4, spot: o.dressSpot },
    handF: { ...handPart(), on: 'foreF', at: [0, -64], z: 3.2 }, ...(o.props || {}),
  } });

  /* ---------- a peasant or a servant: shirt or long coat, belt, boots ---------- */
  const belt = p => { p.piece(blob([[-36, 12], [0, 4], [35, 12], [35, 0], [0, -8], [-36, 0]]), { tone: 1, dir: 30, puff: 4, edge: 2 }); };
  const peasant = (hd, o = {}) => { const r = coatRig(o.id ?? null, o.spot ?? '#fff', hd, { plain: !o.id, tone: 0.55, ...o, torso: { shirt: false, lapel: false, dir: 82, extra: q => { p2(q); belt(q); o.more && o.more(q); }, ...o.torso }, tails: { len: o.len ?? 118, dir: 88, ...o.tails } }); r.parts.head.box = BIGHEAD; return r; };
  const p2 = q => { q.line(open([[10, 128], [14, 60], [12, -10]]), 2.4); for (const y of [104, 78, 52]) q.piece(oval(6, y, 2.6), { tone: 1, dir: 0, edge: 1.2 }); };
  const gentleman = (hd, o = {}) => { const r = coatRig(o.id ?? null, o.spot ?? '#fff', hd, { plain: !o.id, tone: 0.5, ...o }); r.parts.head.box = BIGHEAD; return r; };
  const monk = (hd, o = {}) => { const r = robeRig(o.id ?? null, '#fff', hd, { tone: 0.4, ...o }); r.parts.head.box = BIGHEAD; return r; };
  const medal = p => { p.piece(oval(26, 90, 5), { tone: 1, dir: 45, puff: 3, edge: 1.6 }); p.line(open([[22, 104], [26, 95]]), 3, 1, 90); };

  /* ---------- small things in a hand ---------- */
  const P = (box, draw) => ({ box, draw });
  Object.assign(PROPS, {
    notes: P([-34, -30, 68, 60], p => { for (const [a, y] of [[-0.28, -6], [-0.02, 0], [0.24, 6]]) { const c = Math.cos(a), s = Math.sin(a), q = (u, v) => [u * c - v * s, y + u * s + v * c]; p.piece(poly([q(-24, -11), q(24, -11), q(24, 11), q(-24, 11)]), { tone: 1, dir: a * 57, edge: 1.8 }); p.line(oval(...q(0, 0), 6, 5), 1.4); p.line(open([q(-19, 6), q(-10, 6)]), 1.4); p.line(open([q(11, -6), q(19, -6)]), 1.4); } }),
    cards: P([-24, -20, 48, 44], p => { for (let i = 0; i < 5; i++) { const a = 0.7 - i * 0.35, c = Math.cos(a), s = Math.sin(a), q = (u, v) => [-v * s + u * c, v * c + u * s - 14]; p.piece(poly([q(-7, 6), q(7, 6), q(7, 30), q(-7, 30)]), { tone: 1, dir: 0, edge: 1.6 }); p.cut(oval(...q(0, 18), 3), { tone: 0 }); } }),
    pipe: P([-10, -40, 40, 70], p => { p.line(open([[0, 22], [4, -6], [12, -20]]), 4, 0.9, 80); p.piece(blob([[6, -34], [20, -34], [23, -12], [8, -12]]), { tone: 0.9, dir: 0, puff: 6, edge: 1.8 }); }),
    lantern: P([-22, -70, 44, 78], p => { p.line(oval(0, -8, 9), 2.4, 1, 0); p.piece(poly([[-14, -18], [14, -18], [18, -26], [-18, -26]]), { tone: 0.9, dir: 0, edge: 1.8 }); p.piece(rect(-14, -58, 28, 32), { tone: 1, dir: 90, edge: 2 }); for (const x of [-5, 5]) p.line(open([[x, -27], [x, -57]]), 1.8); p.piece(rect(-17, -65, 34, 7), { tone: 0.9, dir: 0, edge: 1.8 }); }),
    candle: P([-12, -14, 24, 60], p => { p.piece(rect(-4, -4, 8, 28), { tone: 1, dir: 90, puff: 3, edge: 1.5 }); p.piece(rect(-10, -9, 20, 6), { tone: 0.8, dir: 0, edge: 1.5 }); p.piece(blob([[0, 44, 1], [5, 32], [0, 25], [-5, 32]]), { tone: 1, dir: 90, edge: 1 }); }),
    bottle: P([-12, -52, 24, 66], p => p.piece(blob([[-4, 10, 1], [4, 10, 1], [4, -6], [9, -16], [9, -48, 1], [-9, -48, 1], [-9, -16], [-4, -6]]), { tone: 0.6, dir: 90, puff: 7, edge: 1.8 })),
    glass: P([-10, -16, 20, 40], p => { p.piece(poly([[-6, 20], [6, 20], [4, 2], [-4, 2]]), { tone: 1, dir: 90, edge: 1.5 }); p.line(open([[0, 2], [0, -8]]), 2.4, 1, 90); p.piece(rect(-6, -11, 12, 3), { tone: 1, dir: 0, edge: 1 }); }),
    stick: P([-8, -150, 16, 180], p => p.piece(blob([[-3, 26], [3, 26], [4, -60], [2.5, -146], [-2.5, -146], [-4, -60]]), { tone: 0.8, dir: 90, puff: 3, edge: 1.6 })),
    whip: P([-10, -20, 150, 120], p => { p.piece(blob([[-3, -14], [3, -14], [30, 60], [26, 62]]), { tone: 0.9, dir: 70, puff: 2, edge: 1.4 }); p.line(open([[28, 60], [60, 92], [100, 70], [134, 84]]), 1.6, 1, 0); }),
    book: P([-26, -30, 52, 44], p => { p.piece(poly([[-22, -24], [22, -24], [22, 8], [-22, 8]]), { tone: 0.35, dir: 90, edge: 2 }); p.line(open([[-16, -8], [16, -8]]), 1.8, 1, 0); p.line(open([[0, 4], [0, -20]]), 1.8, 1, 90); }),
    paper: P([-26, -36, 52, 48], p => { p.piece(poly([[-18, -32], [20, -28], [18, 8], [-20, 5]]), { tone: 1, dir: 5, edge: 2 }); for (let i = 0; i < 5; i++) p.line(open([[-13, -2 - i * 5.4], [12 - (i % 2) * 6, 0 - i * 5.4]]), 1.4); }),
    quill: P([-10, -14, 40, 70], p => p.piece(blob([[-2, -12, 1], [4, 8], [18, 34], [24, 52, 1], [6, 38], [-1, 12]]), { tone: 1, dir: 65, edge: 1.5 })),
    envelope: P([-34, -26, 68, 44], p => { p.piece(rect(-28, -20, 56, 34), { tone: 1, dir: 0, edge: 2 }); p.line(open([[-28, 14], [0, -4], [28, 14]]), 1.8); for (const [x, y] of [[0, -4], [-20, -12], [20, -12]]) p.piece(oval(x, y, 4), { tone: 0.1, dir: 0 }); }),
    towel: P([-24, -60, 48, 72], p => p.piece(blob([[-14, 6], [14, 6], [18, -30], [16, -54, 1], [-16, -52, 1], [-18, -26]]), { tone: 1, dir: 88, puff: 8, edge: 2 })),
    rag: P([-34, -40, 64, 90], p => { p.line(open([[-6, 0], [-20, 22], [-8, 44], [8, 40], [14, 20], [4, 2]]), 2.4, 0.95, 40); p.piece(poly([[-15, 2], [13, 5], [15, -22], [-13, -25]]), { tone: 1, dir: 30, puff: 4, edge: 2.4 }); for (let i = 0; i < 5; i++) p.line(open([[-11 + i * 5.4, 1 + i * 0.5], [-9 + i * 5.4, -4 + i * 0.5]]), 1.4); p.line(open([[-9, -14], [9, -12]]), 1.6); }),
    pack: P([-18, -26, 36, 46], p => { p.piece(rect(-12, -20, 24, 34), { tone: 1, dir: 0, edge: 2.4 }); p.cut(rect(-8, -16, 16, 26), { tone: 0.3, dir: 45 }); p.piece(oval(0, -3, 5), { tone: 1, dir: 0, edge: 1.4 }); }),
    neckIkon: P([-22, -64, 44, 84], p => { p.line(open([[-9, 14], [-4, -20]]), 1.8, 1, 90); p.line(open([[9, 14], [4, -20]]), 1.8, 1, 90); p.piece(blob([[-13, -56, 1], [-13, -26], [0, -16], [13, -26], [13, -56, 1]]), { tone: 1, dir: 45, puff: 4, edge: 2.4 }); p.cut(oval(0, -34, 4.5), { tone: 0.1 }); p.cut(blob([[-8, -53, 1], [-5, -42], [5, -42], [8, -53, 1]]), { tone: 0.1 }); }),
    coat: P([-52, -150, 104, 170], p => { p.piece(blob([[-14, 8], [14, 8], [30, -8], [36, -60], [44, -138, 1], [4, -130], [-40, -142, 1], [-34, -60], [-30, -8]]), { tone: 0.6, dir: 86, puff: 18, edge: 2.4, folds: g => { g.strokeStyle = '#000'; g.lineWidth = 6; g.stroke(open([[0, 4], [-3, -124]])); g.stroke(open([[18, -10], [24, -128]])); } }); p.piece(blob([[-30, -6], [-44, -40], [-46, -92], [-34, -94], [-26, -40]]), { tone: 0.5, dir: 80, puff: 8, edge: 2.4 }); for (const y of [-40, -58, -76]) p.piece(oval(3, y, 3), { tone: 1, edge: 1.2 }); }),
    fork: P([-12, -80, 24, 100], p => p.piece(rect(-3, -76, 6, 90), { tone: 0.9, dir: 90, edge: 1.4 })),
  });
  const held = (what, o = {}) => ({ held: { ...PROPS[what], on: 'handF', at: [2, -20], z: 3.6, rot: 0, ...o } });
  const heldB = (what, o = {}) => ({ held: { ...PROPS[what], on: 'handB', at: [2, -20], z: -3.4, rot: 0, ...o } });

  /* ---------- the cast ---------- */
  const PINK = '#d55181', GREEN = '#46ad46';
  Object.assign(CAST, {
    /* Grushenka: broad face, pouting lower lip, "sable-colored eyebrows", black silk dress, shawl (III.10, VII.3) */
    grushenka: () => womanRig('gr', PINK, head({ female: 1, hair: 'abundant', lip: 3, chin: 1, browW: 3.6, eye: 1.3, smile: 0.4 }), { tone: 0.32, shawl: {}, w: 0.95 }),
    grushenkaLace: () => womanRig('gr', PINK, head({ female: 1, hair: 'abundant', hat: 'lace', lip: 3, chin: 1, browW: 3.6, eye: 1.3, smile: 0.4 }), { tone: 0.32, shawl: { pattern: false }, w: 0.95 }),
    /* Smerdyakov: "extraordinarily old for his age ... wrinkled, yellow", curls on the forehead, a winking left eye (III.6, V.6) */
    smerdyakov: () => { const r = coatRig('sm', GREEN, head({ hair: 'pomade', old: 1, gaunt: 1, nose: 9, chin: -4, eye: 0.8, lid: 1.2, browW: 2, smile: 0.5 }), { tone: 0.55, armW: 15 }); r.parts.head.box = BIGHEAD; return r; },
    smerdyakovBed: () => { const r = coatRig('sm', GREEN, head({ hair: 'long', hairTone: 0.4, old: 1, gaunt: 1, nose: 9, chin: -4, eye: 0.8, lid: 1.2, browW: 2 }), { tone: 0.9, armW: 15, torso: { lapel: false } }); r.parts.head.box = BIGHEAD; return r; },
    grigory: () => peasant(head({ old: 1, beard: 'whiskers', beardTone: 0.95, hair: 'fringe', hairTone: 0.95, nose: 14, frown: 1, browTone: 0.9, browW: 5 }), { tone: 0.6 }),
    marfa: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'kerchief', hair: 'none', nose: 10 }), { tone: 0.45, apron: 1, w: 0.9, buttons: false, flounce: false, props: heldB('lantern', { spot: '#ffc766' }) }),
    /* Rakitin, the divinity student: tall, "a broad, fresh face, and clever, observant, narrow brown eyes, and was wearing ordinary dress" (II.2) */
    rakitin: () => gentleman(head({ hair: 'long', hairTone: 0.45, nose: 11, fat: 6, smile: 1, chin: 2, eye: 0.8, lid: 1.4, browW: 3 }), { tone: 0.42, leg: 1.08 }),
    fenya: () => womanRig(null, null, head({ female: 1, hair: 'bun', nose: 7 }), { tone: 0.6, apron: 1, w: 0.86, flounce: false }),
    khokhlakova: () => womanRig(null, null, head({ female: 1, hair: 'ringlets', nose: 9, eye: 1.45, browY: 65, smile: 0.6 }), { tone: 0.72, w: 1.18, wide: 9 }),
    perkhotin: () => gentleman(head({ hair: 'parted', hairTone: 0.42, beard: 'whiskers', beardTone: 0.42, nose: 11, eye: 1.2, browY: 65 }), { tone: 0.5 }),
    /* The first lover: "fat little man", tiny nose, dyed points, wig, pipe. His friend is six foot three. (VIII.7) */
    pole: () => gentleman(head({ hair: 'wig', beard: 'points', nose: 4, ny: 35, fat: 18, eye: 0.8, lid: 1, browW: 3 }), { tone: 0.55, belly: 20, leg: 0.7, props: held('pipe', { at: [4, -26], rot: -60 }) }),
    vrublevsky: () => gentleman(head({ hair: 'short', beard: 'droop', beardTone: 0.12, nose: 15, chin: 6, frown: 1, gaunt: 1 }), { tone: 0.42, leg: 1.34 }),
    kalganov: () => gentleman(head({ hair: 'parted', hairTone: 0.9, nose: 9, eye: 1.2, browW: 2.4, browTone: 0.4 }), { tone: 0.6 }),
    maximov: () => gentleman(head({ hair: 'fringe', old: 1, nose: 13, eye: 1.35, smile: 1, chin: -5, browY: 66 }), { tone: 0.7, leg: 0.82 }),
    /* "a thick-set, healthy peasant ... a rather fat face ... a shirt buttoning down on one side, and a full-skirted coat" (VIII.6) */
    trifon: () => peasant(head({ hair: 'parted', hairTone: 0.4, beard: 'full', beardTone: 0.4, fat: 8, nose: 12 }), { tone: 0.62, belly: 14 }),
    /* "a lanky, red-haired, middle-aged driver, wearing a full-skirted coat" (VIII.5) */
    andrey: () => peasant(head({ hair: 'none', hat: 'cap', beard: 'full', beardTone: 0.7, nose: 15, gaunt: 1 }), { tone: 0.6, leg: 1.08 }),
    captain: () => gentleman(head({ hair: 'none', hat: 'cap', after: cockade, beard: 'whiskers', beardTone: 0.95, old: 1, fat: 12, nose: 13, frown: 1 }), { tone: 0.5, belly: 18, torso: { extra: medal } }),
    prosecutor: () => gentleman(PROSECUTOR(), { tone: 0.42 }),
    prosecutorCoat: () => gentleman(PROSECUTOR(), { tone: 0.42, props: held('coat', { at: [2, -12], z: 4 }) }),
    nelyudov: () => gentleman(head({ hair: 'parted', hairTone: 0.55, nose: 9, eye: 1.05, smile: 0.4, after: spectacles }), { tone: 0.5, leg: 0.86, props: held('quill', { at: [4, -26], rot: 20 }) }),
    paissy: () => monk(head({ hair: 'none', hat: 'klobuk', beard: 'full', beardTone: 0.5, nose: 14, old: 1 }), {}),
    monk: () => monk(head({ hair: 'none', hat: 'klobuk', beard: 'long', beardTone: 0.75, nose: 12, old: 1 }), {}),
    monkYoung: () => monk(head({ hair: 'none', hat: 'klobuk', nose: 10, eye: 1.1 }), {}),
    /* Ferapont: coarse gown girt with a rope, bare feet, "a thick big beard" (IV.1, VII.1) */
    ferapont: () => monk(head({ hair: 'wild', hairTone: 0.65, beard: 'long', beardTone: 0.7, nose: 14, frown: 1, browW: 6, eye: 1.4, old: 1 }), { tone: 0.62, leg: 1.05 }),
    girl: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hair: 'none', nose: 6, smile: 1 }), { tone: 0.75, w: 1, wide: 8 }),
    girlB: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.35, hair: 'none', nose: 8, smile: 1 }), { tone: 0.55, w: 1.06, wide: 8, props: held('stick', { at: [2, -16], z: 3 }) }),
    mother: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.5, hair: 'none', nose: 9, gaunt: 1, old: 1, smile: -0.6 }), { tone: 0.5, w: 0.72, flounce: false, buttons: false, props: { babe: { box: [-40, -30, 84, 64], draw: babe, on: 'torso', at: [38, 58], z: 4.4, scale: 1.12 } } }),
    bear: () => { const r = coatRig(null, '#fff', head({ hair: 'none', nose: 6, after: bearHead }), { plain: true, tone: 0.34, belly: 16, armW: 22, torso: { shirt: false, lapel: false, extra: fur }, tails: { len: 74, extra: (p) => { for (let i = 0; i < 40; i++) tuft(p, -40 + (i * 37 % 84), -6 - (i * 23 % 66), i); } }, glove: true }); r.parts.head.box = BIGHEAD; return r; },
  });
  /* Mitya through one night: gloves off, blood on him, notes, a shirt and a quilt, the rag from his neck */
  const RED = '#b8262c', dm = (o = {}) => coatRig('dm', '#d95926', 'dmitri', { armW: 18, tails: { pocket: true }, ...o });
  const bloodFace = { box: [-20, -20, 90, 110], draw(p) { p.piece(blob([[8, 58], [2, 44], [10, 30], [6, 12], [18, 4], [24, 22], [32, 28], [26, 40], [30, 54], [18, 66]]), { tone: 1, dir: 60, edge: 1 }); for (const [x, y] of [[34, 62], [38, 16], [2, 70]]) p.piece(oval(x, y, 3.4, 2.4), { tone: 1, dir: 40, edge: 0.8 }); }, on: 'head', at: [0, 0], z: 0.9, spot: RED };
  const bloody = r => { r.parts.handF.spot = r.parts.handB.spot = RED; r.parts.bloodFace = bloodFace; return r; };
  const quilt = { box: [-74, -150, 160, 290], draw(p) {
    p.piece(blob([[-30, 132], [6, 138], [30, 118], [44, 70], [50, 10], [66, -40], [78, -120, 1], [30, -138], [-20, -130], [-60, -140, 1], [-66, -60], [-56, 20], [-46, 90]]), { tone: 0.95, dir: 80, puff: 26, edge: 2.4, folds: g => { for (const [a, b, c] of [[-20, -44, '#000'], [0, -8, '#fff'], [16, 24, '#000'], [30, 52, '#fff']]) { g.strokeStyle = c; g.lineWidth = 7; g.stroke(open([[a, 122], [(a + b) / 2, 20], [b, -124]])); } } });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) { const x = -46 + i * 20 + (j % 2) * 10, y = 112 - j * 27; if (x > -50 - j * 2 && x < 34 + j * 5) p.cut(blob([[x, y + 6, 1], [x + 5, y], [x, y - 6, 1], [x - 5, y]]), { tone: 0.05 }); }
  }, on: 'torso', at: [0, 0], z: 3.3 };
  Object.assign(CAST, {
    dmitriFence: () => { const r = dm({ grip: true, props: { pestle: { ...PROPS.pestle, on: 'handF', at: [2, -18], z: 3.1, rot: 78, spot: '#e2b04c' }, ...heldB('towel', { scale: 0.8 }) } }); return r; },
    dmitriBlood: () => bloody(dm({ props: held('notes', { at: [4, -34], z: 4, rot: 90, scale: 1.3 }) })),
    dmitriNotes: () => dm({ props: held('notes', { at: [4, -30], z: 4, rot: 90 }) }),
    dmitriBare: () => dm({}),
    dmitriQuilt: () => { const r = dm({ tone: 0.95, plain: true, torso: { lapel: false }, props: { quilt } }); for (const k of ['shF', 'shB']) r.parts[k] = { ...r.parts[k], box: [-22, -110, 62, 124], draw: bareLeg }; r.parts.quilt.spot = '#d95926'; return r; },
    dmitriRag: () => dm({ tone: 0.7, props: held('rag', { at: [2, -20], z: 4 }) }),
    driver: () => peasant(head({ hair: 'none', hat: 'cap', beard: 'full', beardTone: 0.45, nose: 13 }), { tone: 0.6, props: held('lantern', { spot: '#ffc766', z: 4 }) }),
    andreyWhip: () => peasant(head({ hair: 'none', hat: 'cap', beard: 'full', beardTone: 0.7, nose: 15, gaunt: 1 }), { tone: 0.6, leg: 1.08, props: held('whip', { rot: 30, z: 4 }) }),
    trifonCards: () => peasant(head({ hair: 'parted', hairTone: 0.4, beard: 'full', beardTone: 0.4, fat: 8, nose: 12 }), { tone: 0.62, belly: 14, props: held('pack', { at: [2, -26], z: 4 }) }),
    khokhlakovaIkon: () => { const r = CAST.khokhlakova(); r.parts.held = { ...PROPS.neckIkon, on: 'handF', at: [2, -18], z: 4 }; return r; },
    peasantA: () => peasant(head({ hair: 'short', hairTone: 0.6, beard: 'full', beardTone: 0.65, nose: 13, brow: 1 }), { tone: 0.5 }),
    peasantB: () => peasant(head({ hair: 'long', hairTone: 0.35, beard: 'long', beardTone: 0.4, nose: 15, old: 1 }), { tone: 0.66, leg: 1.05 }),
  });
  function bareLeg(p) { p.piece(blob([[-12, 8], [-13, -30], [-8, -78], [-9, -98], [2, -106], [30, -106], [34, -100], [14, -90], [9, -70], [13, -30], [13, 8]]), { tone: 1, dir: 4, puff: 9, edge: 2 }); for (const x of [20, 25, 30]) p.line(open([[x, -105], [x - 1, -99]]), 1.4); }
  function spectacles(p) { p.line(oval(31, 50, 9, 8), 2.2, 1, 0); p.line(oval(31, 50, 11, 10), 1.4); p.line(open([[21, 51], [-6, 48]]), 2, 1, 0); }
  function cockade(p) { p.piece(oval(37, 86, 5), { tone: 1, dir: 0, puff: 3, edge: 1.6 }); p.cut(oval(37, 86, 2), { tone: 0 }); }
  function PROSECUTOR() { return head({ hair: 'parted', gaunt: 1, nose: 15, chin: 4, beard: 'goatee', eye: 0.9, frown: 1 }); }
  function babe(p) { p.piece(blob([[-34, -8], [-20, 16], [10, 20], [36, 8], [38, -10], [12, -24], [-20, -22]]), { tone: 0.8, dir: 20, puff: 14, edge: 2 }); p.piece(oval(24, 6, 11, 10), { tone: 1, dir: 10, puff: 7, edge: 2 }); p.cut(oval(28, 8, 2), { tone: 0 }); p.cut(oval(29, 1, 3.4, 2.6), { tone: 0 }); for (const x of [-20, -6, 8]) p.line(open([[x, 16], [x + 6, -21]]), 1.8); }
  function tuft(p, x, y, i) { p.piece(blob([[x - 5, y + 5], [x + 6, y + 3], [x + 2 + (i % 3) * 2, y - 13, 1]]), { tone: 0.35 + (i % 4) * 0.14, dir: 80 + (i % 5) * 7, edge: 1.2 }); }
  function fur(p) { for (let i = 0; i < 70; i++) tuft(p, -36 + (i * 29 % 84), 126 - (i * 17 % 136), i); }
  function bearHead(p) {
    p.piece(oval(-16, 97, 19, 20), { tone: 0.4, dir: 30, puff: 10, edge: 3 }); p.cut(oval(-14, 97, 10, 11), { tone: 0.95, dir: 20 });
    p.piece(blob([[-36, -24], [-46, 30], [-38, 78], [-6, 100], [28, 92], [46, 68], [48, 20], [36, -12], [10, -28]]), { tone: 0.4, dir: 40, puff: 24, edge: 3 });
    for (let i = 0; i < 30; i++) tuft(p, -38 + (i * 31 % 52), 84 - (i * 19 % 100), i);
    p.piece(oval(20, 98, 14, 15), { tone: 0.4, dir: 30, puff: 8, edge: 3 }); p.cut(oval(21, 98, 7, 8), { tone: 0.95, dir: 20 });
    p.piece(blob([[30, 62], [52, 58], [78, 46], [84, 32], [76, 20], [52, 10], [32, 14], [24, 38]]), { tone: 1, dir: 8, puff: 15, edge: 3 });
    p.piece(blob([[34, 14], [54, 12], [70, 8], [66, -2], [44, -6], [30, 2]]), { tone: 0.9, dir: 8, puff: 7, edge: 2.4 });
    p.cut(oval(80, 42, 9, 7), { tone: 0.01 }); p.cut(oval(82, 44, 2), { tone: 1 });
    p.cut(oval(34, 68, 7.5), { tone: 1 }); p.cut(oval(35.5, 68, 4.4), { tone: 0.01 }); p.cut(oval(37, 70, 1.5), { tone: 1 });
    p.line(open([[80, 26], [62, 14], [44, 14]]), 3); for (const x of [56, 63, 70]) p.cut(poly([[x, 16], [x + 5, 17], [x + 2.5, 9]]), { tone: 1 });
  }
  Object.assign(KT, { makeHead: head, womanRig, peasant, gentleman, monkRig: monk, held, heldB, BIGHEAD });
})();
