/* The people before the novel, the people of its inner stories, and the author, who has no strings. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, womanRig, peasant, gentleman, held, heldB, childRig: child, kidHead: kid, over, monkRig: monk } = KT;
  const { coatRig, robeRig, handPart } = KT.RIG;
  const open = (pts, k) => blob(pts, true, k);
  const garland = p => { for (let i = 0; i < 9; i++) { const u = i / 8, x = -36 + u * 74, y = 74 + Math.sin(u * 3.14) * 24; p.piece(blob([[x - 9, y - 4, 1], [x, y + 8], [x + 9, y - 2, 1], [x, y - 8]]), { tone: 0.5, dir: i * 40, edge: 1.8 }); p.piece(oval(x, y, 5.4), { tone: 1, dir: i * 70, puff: 2, edge: 1.6 }); } };
  const prop = (box, draw) => ({ box, draw });
  const DM = '#d95926', IV = '#3987e5', SM = '#46ad46', FY = '#e66767', GR = '#d55181', KA = '#9085e9', ZO = '#c98500';

  /* a baby in its bands, laid across whoever carries it */
  const swaddle = p => {
    p.piece(blob([[-44, -10], [-30, 14], [6, 20], [30, 14], [34, -8], [10, -24], [-26, -24]]), { tone: 1, dir: 14, puff: 15, edge: 2.4 });
    for (const x of [-30, -16, -2, 12]) p.line(open([[x, 15], [x + 8, -4], [x + 2, -23]]), 2.2);
    p.piece(oval(33, 6, 14, 13), { tone: 1, dir: 10, puff: 8, edge: 2.2 }); p.cut(oval(38, 10, 2), { tone: 0 }); p.cut(oval(40, 1, 3.4, 2.6), { tone: 0 }); p.line(open([[21, 14], [28, 21], [38, 20]]), 2.6);
  };
  const babe = (o = {}) => ({ babe: { box: [-52, -34, 106, 64], draw: swaddle, on: 'torso', at: [38, 58], z: 4.4, scale: 1.05, ...o } });
  /* the same baby as a puppet of its own, because from its first day it hangs on a string */
  const babyRig = (id, spot) => ({ id, spot, rig: 'coat', leg: 0.06, parts: {
    torso: { box: [-52, -34, 106, 64], draw: swaddle, on: 'root', at: [0, 0], z: 1, spot: 1 },
    head: { box: [-6, -6, 12, 12], draw: p => p.piece(oval(0, 0, 1), { tone: 1 }), on: 'torso', at: [30, -74], z: 0.4 },
    handF: { ...handPart(), on: 'torso', at: [4, 8], z: 2, scale: 0.6 },
  } });

  const bound = { box: [-26, -46, 62, 52], draw: p => { p.piece(blob([[-9, -6], [10, -8], [11, -28], [3, -37], [-8, -32]]), { tone: 1, dir: 10, puff: 6, edge: 2.2 }); for (const y of [-14, -21, -28]) p.line(open([[-8, y], [2, y - 3], [10, y]]), 1.6); p.piece(blob([[8, -12], [26, -2, 1], [18, -13], [30, -20, 1], [9, -20]]), { tone: 1, dir: 60, puff: 2, edge: 2 }); } };

  Object.assign(PROPS, {
    /* "She once pulled up an onion in her garden ... and gave it to a beggar woman" (VII.3) */
    onion: prop([-26, -190, 52, 206], p => {
      for (const [x, k] of [[-9, 0.7], [0, 1], [8, 0.8]]) p.piece(blob([[x - 4, 10, 1], [x + 4, 10, 1], [x * 0.5 + 3, -70], [2, -132, 1], [-2, -132, 1], [x * 0.5 - 4, -70]]), { tone: k, dir: 88, puff: 3, edge: 1.8 });
      p.piece(blob([[0, -122, 1], [16, -140], [18, -158], [0, -172], [-18, -158], [-16, -140]]), { tone: 1, dir: 80, puff: 10, edge: 2.4 }); for (const x of [-9, 0, 9]) p.line(open([[x * 0.3, -126], [x, -150], [x * 0.4, -170]]), 1.6); for (const x of [-8, -3, 3, 8]) p.line(open([[x * 0.4, -171], [x, -186]]), 1.6, 1, 90);
    }),
    /* an officer's sword out of its scabbard, and his cap (III.4) */
    blade: prop([-22, -196, 44, 220], p => { p.piece(blob([[-3.4, -16, 1], [3.4, -16, 1], [5, -90], [1.5, -190, 1], [-3, -90]]), { tone: 1, dir: 90, puff: 2, edge: 1.8 }); p.line(open([[0, -20], [1.5, -150]]), 1.4); p.piece(rect(-12, -17, 24, 6), { tone: 0.95, dir: 0, edge: 1.8 }); p.piece(rect(-3.4, -12, 6.8, 26), { tone: 0.6, dir: 0, edge: 1.6 }); p.line(open([[11, -13], [15, 0], [3, 13]]), 2.6, 1, 0); }),
    cap: prop([-34, -44, 68, 52], p => { p.piece(blob([[-26, -8, 1], [-28, -28], [0, -38], [28, -28], [24, -8, 1]]), { tone: 0.6, dir: 0, puff: 8, edge: 2.2 }); p.piece(rect(-26, -15, 50, 8), { tone: 1, dir: 0, edge: 1.8 }); p.piece(blob([[8, -8, 1], [32, -6], [36, 0], [22, 0], [6, -3, 1]]), { tone: 0.2, dir: 0, edge: 2 }); }),
    /* a gentleman's hat, carried by the brim; a banknote crushed into a ball */
    hat: prop([-46, -46, 92, 58], p => { p.piece(blob([[-25, -4, 1], [-28, -34], [-18, -42], [18, -42], [28, -34], [25, -4, 1]]), { tone: 0.35, dir: 90, puff: 10, edge: 2.4 }); p.piece(rect(-26, -13, 52, 7), { tone: 0.95, dir: 0, edge: 1.8 }); p.piece(blob([[-43, -3], [0, 5], [43, -3], [38, -9], [0, -5], [-38, -9]]), { tone: 0.6, dir: 0, puff: 3, edge: 2.2 }); }),
    crumple: prop([-24, -44, 48, 48], p => { p.piece(blob([[-16, -10, 1], [-19, -26, 1], [-8, -30], [-4, -40, 1], [9, -34, 1], [18, -30], [16, -14, 1], [6, -6, 1], [-6, -8]]), { tone: 1, dir: 30, puff: 6, edge: 2.4 }); for (const l of [[[-10, -14], [-2, -24], [6, -30]], [[4, -12], [6, -22], [13, -24]], [[-14, -24], [-6, -20]]]) p.line(open(l), 1.8); }),
    stalk: prop([-20, -86, 40, 100], p => { for (const [x, k, l] of [[-9, 0.7, -58], [0, 1, -76], [8, 0.8, -50]]) p.piece(blob([[x - 4, 10, 1], [x + 4, 10, 1], [x * 0.6 + 3, l * 0.6], [x + 4, l, 1], [x - 1, l + 8, 1], [x - 5, l - 4, 1], [x * 0.6 - 4, l * 0.6]]), { tone: k, dir: 88, puff: 3, edge: 1.8 }); }),
    pistol: prop([-18, -76, 44, 92], p => { p.piece(poly([[-4, 8], [6, 8], [5, -66], [-3, -66]]), { tone: 0.9, dir: 90, puff: 4, edge: 2 }); p.piece(blob([[-5, 12, 1], [8, 10, 1], [22, -6], [18, -14], [6, -8]]), { tone: 0.5, dir: 40, puff: 4, edge: 2 }); p.line(oval(9, -14, 6), 2.2, 0.9); }),
    halberd: prop([-34, -170, 68, 380], p => { p.piece(rect(-3.4, -168, 7, 310), { tone: 0.75, dir: 90, puff: 3, edge: 2 }); p.piece(blob([[-3, 200, 1], [6, 160], [4, 138, 1], [-6, 138, 1], [-9, 160]]), { tone: 1, dir: 60, edge: 2.2 }); p.piece(blob([[4, 156, 1], [28, 172, 1], [31, 146], [26, 122, 1], [4, 136, 1]]), { tone: 1, dir: 30, puff: 4, edge: 2.2 }); p.piece(blob([[-4, 152, 1], [-28, 146, 1], [-4, 138, 1]]), { tone: 0.9, dir: 0, edge: 2 }); }),
    bag: prop([-46, -76, 92, 84], p => { p.line(open([[-14, -18], [-8, 2], [8, 2], [14, -18]]), 5, 0.9, 0); p.piece(blob([[-34, -18, 1], [-40, -66, 1], [40, -66, 1], [34, -18, 1], [0, -12]]), { tone: 0.5, dir: 20, puff: 14, edge: 2.4 }); p.piece(rect(-35, -24, 70, 8), { tone: 1, dir: 0, edge: 2 }); for (const x of [-20, 20]) p.piece(rect(x - 4, -64, 8, 44), { tone: 0.9, dir: 90, edge: 1.8 }); p.piece(oval(0, -23, 4), { tone: 1, edge: 1.6 }); }),
    bundle: prop([-40, -66, 80, 78], p => { p.piece(blob([[-26, -20], [-32, -44], [-10, -60], [20, -58], [32, -38], [22, -18], [0, -14]]), { tone: 0.95, dir: 40, puff: 14, edge: 2.4 }); for (const [x, y] of [[-14, -34], [2, -46], [16, -32], [0, -26]]) p.cut(oval(x, y, 3), { tone: 0 }); p.piece(blob([[-6, -16], [-22, 2, 1], [-8, -4], [0, 6, 1], [6, -4], [20, 4, 1], [6, -16]]), { tone: 1, dir: 70, edge: 2 }); }),
    tambourine: prop([-34, -34, 68, 68], p => { p.piece(oval(0, 0, 30), { tone: 0.6, dir: 0, edge: 2.4 }); p.piece(oval(0, 0, 24), { tone: 1, dir: 40, puff: 5, edge: 2 }); for (let i = 0; i < 8; i++) p.piece(oval(Math.cos(i * 0.785) * 27, Math.sin(i * 0.785) * 27, 4.6, 3.4), { tone: 1, edge: 1.6 }); }),
    /* the waiter's tray: "ordered soup, jam and tea" (V.3) */
    tray: prop([-52, -16, 104, 62], p => {
      p.piece(poly([[-46, 2], [46, 2], [40, -8], [-40, -8]]), { tone: 0.8, dir: 0, puff: 3, edge: 2 }); p.piece(blob([[-34, 22, 1], [4, 22, 1], [-4, 4], [-26, 4]]), { tone: 1, dir: 0, puff: 7, edge: 2 }); p.piece(oval(-15, 22, 19, 4), { tone: 0.6, dir: 0, edge: 1.6 }); for (const x of [-22, -9]) p.line(open([[x, 28], [x + 3, 34], [x - 2, 40]]), 1.6, 0.9, 90);
      p.piece(blob([[16, 4, 1], [15, 16], [25, 21], [35, 16], [34, 4, 1]]), { tone: 0.9, dir: 0, puff: 5, edge: 2 }); }),
    /* "They have no wine" (VII.4): a stone jar; and Rakitin's supper, "some sausage in my pocket" (VII.2) */
    jar: prop([-36, -78, 72, 96], p => { p.piece(blob([[-10, 10, 1], [-9, -4], [-26, -22], [-24, -52], [-10, -70, 1], [10, -70, 1], [24, -52], [26, -22], [9, -4], [10, 10, 1]]), { tone: 0.9, dir: 0, puff: 12, edge: 2.4 }); p.piece(rect(-13, 6, 26, 6), { tone: 1, dir: 0, edge: 2 }); for (const m of [-1, 1]) p.line(open([[m * 10, 2], [m * 24, -4], [m * 25, -20]]), 3.4, 0.9, 40); for (const y of [-30, -38]) p.line(open([[-24, y], [0, y - 4], [24, y]]), 2); }),
    sausage: prop([-30, -46, 60, 56], p => { p.piece(blob([[-20, 4], [-25, -14], [-12, -34], [12, -34], [25, -14], [20, 4], [11, 0], [13, -14], [6, -22], [-6, -22], [-13, -14], [-11, 0]]), { tone: 0.75, dir: 60, puff: 6, edge: 2.2 }); for (const [x, y] of [[-20, -10], [0, -28], [19, -12]]) p.cut(oval(x, y, 2), { tone: 1 }); }),
    /* "The children throw flowers before Him" (V.5) */
    flowers: prop([-24, -46, 48, 58], p => { for (const [x, y] of [[-10, -30], [3, -36], [13, -27]]) { p.line(open([[0, 6], [x * 0.5, -14], [x, y]]), 2, 0.7, 90); for (let k = 0; k < 5; k++) p.piece(oval(x + Math.cos(k * 1.257) * 5, y + Math.sin(k * 1.257) * 5, 4.2), { tone: 1, dir: k * 60, puff: 2, edge: 1.4 }); p.cut(oval(x, y, 2), { tone: 0 }); } }),
    sheet: prop([-40, -58, 80, 66], p => { p.piece(poly([[-32, -52], [32, -48], [30, 4], [-33, 0]]), { tone: 1, dir: 2, edge: 2.4 }); p.line(open([[-18, -8], [16, -6]]), 4); for (const x of [-26, 3]) for (let i = 0; i < 6; i++) p.line(open([[x, -16 - i * 5.4], [x + 22, -14.6 - i * 5.4]]), 1.5); }),
  });

  /* ---------- uniforms ---------- */
  const epaulette = p => { p.piece(blob([[-18, 12], [0, 18], [18, 10], [20, 0], [0, 2], [-20, 2]]), { tone: 1, dir: 0, puff: 6, edge: 2.2 }); for (let i = 0; i < 9; i++) p.line(open([[-18 + i * 4.6, 2], [-19 + i * 4.8, -12]]), 2, 1, 90); };
  const frogs = p => { for (const y of [106, 90, 74, 58, 42, 26]) { p.line(open([[2, y], [30, y - 2]]), 2.6, 1, 0); p.piece(oval(4, y, 3), { tone: 1, edge: 1.4 }); p.piece(oval(29, y - 2, 3), { tone: 1, edge: 1.4 }); } p.piece(blob([[-8, 124], [4, 134], [16, 126], [16, 116], [0, 114]]), { tone: 0.9, dir: 0, edge: 2 }); p.piece(blob([[-36, 10], [0, 2], [36, 10], [36, 0], [0, -8], [-36, 0]]), { tone: 1, dir: 0, edge: 2 }); };
  const sabre = { box: [-120, -150, 140, 170], on: 'root', at: [-8, 0], z: 2.4, draw(p) { p.line(open([[6, 6], [-20, -50], [-62, -104], [-104, -136]]), 8, 0.9, 40); p.line(open([[6, 6], [-20, -50], [-62, -104], [-104, -136]]), 1.8); p.line(open([[0, 14], [14, 14], [16, -2]]), 3.6, 1, 0); } };
  const uniform = (id, spot, hd, o = {}) => { const r = id ? coatRig(id, spot, hd, { armW: 17, ...o, torso: { shirt: false, lapel: false, extra: frogs }, tails: { len: 58 } }) : gentleman(hd, { ...o, torso: { shirt: false, lapel: false, extra: frogs }, tails: { len: 58 } }); over(r, 'armF', epaulette); if (o.sabre !== false) r.parts.sabre = sabre; return r; };

  const wool = p => { // "formed a sort of huge cap on her head ... had leaves, bits of stick, and shavings clinging to it"
    p.piece(blob([[40, 74], [24, 70], [10, 56], [0, 30], [-14, 6], [-40, 8], [-58, 44], [-48, 88], [-14, 114], [24, 106]]), { tone: 0.2, dir: 40, puff: 18, edge: 2.4 });
    const spots = []; for (const [R, n, t0] of [[1.0, 13, 0.7], [0.66, 9, 0.9], [0.32, 5, 1.2]]) for (let i = 0; i < n; i++) { const a = t0 + i * 3.1 / n; spots.push([-10 + Math.cos(a) * 48 * R, 60 + Math.sin(a) * 48 * R]); }
    for (const y of [40, 26, 14]) spots.push([-40 - (40 - y) * 0.1, y], [-24, y - 2]); spots.forEach(([x, y], i) => { p.piece(oval(x, y, 10, 9), { tone: 0.34, dir: i * 47, puff: 7, edge: 2 }); p.line(oval(x, y, 4, 3), 1.6, 0.9); });
    for (const [x, y, r] of [[-34, 96, 0.6], [6, 104, 1.4], [-52, 44, 2.2], [22, 92, 0.2]]) p.piece(blob([[x, y], [x + 10 * Math.cos(r) - 4, y + 10 * Math.sin(r) + 4], [x + 20 * Math.cos(r), y + 20 * Math.sin(r), 1], [x + 10 * Math.cos(r) + 4, y + 10 * Math.sin(r) - 4]]), { tone: 1, dir: 40, edge: 1.6 });
  };
  const braid = p => { for (let i = 0; i < 8; i++) p.piece(oval(-34 - Math.sin(i * 0.5) * 6, 22 - i * 13, 9, 9), { tone: 0.35 + (i % 2) * 0.25, dir: i % 2 ? 50 : 130, puff: 6, edge: 2 }); p.piece(blob([[-44, -80], [-30, -80], [-28, -94, 1], [-46, -94, 1]]), { tone: 1, edge: 1.8 }); };
  const bruise = p => { p.cut(blob([[14, 34], [24, 38], [31, 30], [24, 22], [15, 26]]), { tone: 0.15, dir: 60 }); p.line(open([[44, 26], [42, 14], [40, 2]]), 2.6); };
  const morion = p => { p.piece(blob([[-42, 74], [-34, 104], [-4, 120], [28, 106], [40, 78], [0, 84]]), { tone: 0.95, dir: 60, puff: 16, edge: 2.4 }); p.piece(blob([[-30, 108], [-2, 138], [26, 110], [-2, 120]]), { tone: 0.8, dir: 90, edge: 2.2 }); p.piece(blob([[-62, 92, 1], [-36, 72], [0, 68], [36, 72], [64, 90, 1], [36, 82], [0, 80], [-36, 82]]), { tone: 1, dir: 0, puff: 4, edge: 2.2 }); };
  const ruff = p => { for (let i = 0; i < 9; i++) p.piece(oval(-24 + i * 6.4, 124 - Math.abs(i - 4) * 1.4, 6, 10), { tone: 1, dir: 90, puff: 4, edge: 2 }); };
  const earring = p => { p.line(oval(-8, 24, 7), 2.6, 1, 0); };
  const wings = { box: [-250, -120, 280, 330], on: 'torso', at: [-6, 84], z: -5, draw(p) { // one great wing, folded high, every long feather hanging down and back
    const edge = u => [-150 * Math.pow(u, 0.8) + 10, 150 * Math.sin(u * 2.3) * (1 - u * 0.18)];
    for (let i = 13; i >= 0; i--) { const u = i / 13, [x, y] = edge(u), a = -1.72 - u * 0.62, l = 96 + 92 * Math.sin(0.5 + u * 1.9), c = Math.cos(a), n = Math.sin(a), w = 12; p.piece(blob([[x - n * w, y + c * w], [x + c * l * 0.7 - n * w, y + n * l * 0.7 + c * w], [x + c * l, y + n * l], [x + c * l * 0.7 + n * w, y + n * l * 0.7 - c * w], [x + n * w, y - c * w]]), { tone: 1, dir: a * 57, puff: 5, edge: 2.6 }); p.line(open([[x + c * 20, y + n * 20], [x + c * l * 0.9, y + n * l * 0.9]]), 1.6); }
    for (let i = 11; i >= 0; i--) { const u = i / 11, [x, y] = edge(u); p.piece(oval(x - 4, y - 26, 15, 24), { tone: 0.85, dir: 80, puff: 6, edge: 2.2 }); }
    for (let i = 12; i >= 0; i--) { const [x, y] = edge(i / 12); p.piece(oval(x, y, 15, 13), { tone: 1, dir: 20 + i * 9, puff: 7, edge: 2.4 }); }
  } };
  /* "she wrapped them just as they were in a rug" (I.3) */
  const rug = q => { q.piece(blob([[-34, 112, 1], [0, 122], [32, 108, 1], [44, 40], [40, -20, 1], [-40, -20, 1], [-46, 40]]), { tone: 1, dir: 4, puff: 12, edge: 2.4 }); for (const y of [84, 62, 40, 18, -4]) q.line(open([[-43, y], [0, y - 5], [42, y]]), y % 4 ? 6 : 3.4, 0.05); };
  const rugPart = { rug: { box: [-60, -40, 120, 176], draw: rug, on: 'torso', at: [2, 0], z: 5, scale: 1.12 } };
  Object.assign(PROPS, { rug: prop([-34, -84, 72, 100], p => { p.piece(blob([[-24, 8, 1], [22, 10, 1], [30, -30], [26, -76, 1], [-2, -68], [-28, -78, 1], [-28, -30]]), { tone: 1, dir: 4, puff: 9, edge: 2.4 }); for (const y of [-8, -24, -42, -60]) p.line(open([[-28, y], [0, y - 4], [27, y]]), y === -24 ? 7 : 4, 0.05); }) });
  /* "unwashed and in dirty linen" (I.3) */
  const dirty = q => { for (const [x, y, a, b] of [[-12, 84, 11, 8], [14, 58, 9, 12], [-6, 30, 13, 8], [18, 96, 6, 5], [4, 6, 12, 7]]) q.cut(oval(x, y, a, b), { tone: 0.35, dir: 60 + x }); for (const [x, y] of [[-20, 60], [10, 78]]) q.line(open([[x, y], [x + 9, y - 3], [x + 5, y - 12]]), 2); };
  const apron = q => { q.piece(blob([[-26, 96, 1], [24, 96, 1], [34, 20], [32, -14, 1], [-30, -14, 1], [-32, 20]]), { tone: 1, dir: 88, puff: 8, edge: 2.2 }); for (const [x, y] of [[-8, 50], [12, 30], [4, 72]]) q.cut(blob([[x - 7, y], [x, y + 6], [x + 8, y + 1], [x, y - 5]]), { tone: 0 }); };
  const highBrow = p => { p.line(open([[24, 76], [34, 74]]), 1.6); p.line(open([[22, 71], [35, 69]]), 1.4); };

  Object.assign(CAST, {
    /* ---------- before the novel ---------- */
    /* "such a worthless, puny weakling, as we all called him" (I.1) */
    fyodorYoung: () => gentleman(head({ hair: 'pomade', hairTone: 0.12, nose: 15, hook: 0.9, fat: 5, smile: 1.4, chin: -1, lid: 1.2 }), { id: 'fy', spot: FY, leg: 0.84, belly: 6, armW: 14 }),
    /* "a hot-tempered, bold, dark-browed, impatient woman, possessed of remarkable physical strength" (I.1) */
    adelaida: () => womanRig(null, null, head({ female: 1, hair: 'abundant', hairTone: 0.1, nose: 10, browW: 5, browTone: 0, frown: 1, chin: 2, eye: 1.4 }), { tone: 0.9, leg: 1.08, w: 1.02, shawl: { tone: 0.3, pattern: false }, props: held('bag', { at: [2, -10], z: 4, scale: 0.9 }) }),
    /* "in his fourth year" when she died (I.3), so old enough to remember */
    alyoshaTot: () => child('al', '#199e70', kid({ hair: 'short', hairTone: 0.7, eye: 1.9, browY: 66, smile: -0.5 }), { tone: 1, leg: 0.42, len: 34, headScale: 1.4 }),
    dmitriTot: () => child('dm', DM, kid({ hair: 'short', hairTone: 0.12, eye: 1.8, browW: 4.4, smile: -0.6 }), { tone: 1, leg: 0.5, len: 26, headScale: 1.36 }),
    /* "barefooted, wearing nothing but a hempen smock. Her coarse, almost black hair curled like lamb's wool" (III.2) */
    lizaveta: () => womanRig(null, null, head({ female: 1, hair: 'none', fat: 9, nose: 5, eye: 1.6, browY: 66, after: wool }), { tone: 1, w: 0.72, leg: 0.72, headScale: 1.12, buttons: false, flounce: false, sash: 1 }),
    grigoryBabe: () => { const r = CAST.grigory(); Object.assign(r.parts, babe({ spot: SM }), heldB('lantern', { spot: '#ffc766', z: -3.6 })); return r; },
    babySm: () => babyRig('sm', SM), babyIv: () => babyRig('iv', IV), babyAl: () => babyRig('al', '#199e70'),
    /* "a meek and gentle creature"; "those innocent eyes" (I.3) */
    sofia: () => womanRig(null, null, head({ female: 1, hair: 'bun', hairTone: 0.65, nose: 6, eye: 1.8, browW: 2, browY: 65, smile: -0.4 }), { tone: 1, w: 0.8, leg: 0.88, buttons: false }),
    sofiaLoose: () => womanRig(null, null, head({ female: 1, hair: 'long', hairTone: 0.65, nose: 6, eye: 1.8, browW: 2, browY: 67, smile: -1 }), { tone: 0.95, w: 0.82, leg: 0.88, buttons: false, flounce: false }),
    generalWidow: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'bonnet', hair: 'none', nose: 16, hook: 0.9, chin: 6, frown: 1, fat: 4, browW: 4 }), { tone: 0.3, w: 1.12, leg: 1.02, shawl: { tone: 0.75 } }),
    ivanBoy: () => child('iv', IV, kid({ hair: 'parted', hairTone: 0.35, frown: 1, smile: -0.6 }), { tone: 0.85, leg: 0.64, len: 44, extra: dirty, props: rugPart }),
    alyoshaBoy: () => child('al', '#199e70', kid({ hair: 'short', hairTone: 0.75, eye: 1.8, smile: 0.4 }), { tone: 1, leg: 0.46, len: 30, headScale: 1.34, extra: dirty, props: rugPart }),
    grigoryRug: () => { const r = CAST.grigory(); Object.assign(r.parts, held('rug', { on: 'foreF', at: [2, -40], z: 4.2 })); return r; },
    generalWidowRug: () => { const r = CAST.generalWidow(); Object.assign(r.parts, held('rug', { at: [6, -10], z: 4.2, scale: 1.25 })); return r; },
    dmitriOfficer: () => uniform('dm', DM, 'dmitri', { leg: 1.02 }),
    dmitriBanknote: () => { const r = CAST.dmitriOfficer(); Object.assign(r.parts, held('envelope', { at: [6, -30], z: 5, rot: 90, scale: 1.1, spot: '#f2c8d4' })); return r; },
    katerinaShawl: () => womanRig('ka', KA, head({ female: 1, hair: 'bun', hairTone: 0.3, nose: 10, chin: 3, eye: 1.6, browW: 3.8, browTone: 0.02, browY: 63 }), { tone: 0.6, dressSpot: 1, leg: 1.08, w: 1.02, shawl: { tone: 0.35, pattern: false } }),
    /* "the slim, delicate, shy, timid, dreamy, and sad girl of eighteen" (VII.3) */
    grushenkaGirl: () => womanRig('gr', GR, head({ female: 1, hair: 'bun', hairTone: 0.42, nose: 6, eye: 1.5, lid: 0.8, browW: 2.2, smile: -0.7, after: braid }), { tone: 0.8, w: 0.74, leg: 0.94, shawl: { tone: 0.9, pattern: false }, flounce: false, props: heldB('bundle', { z: -3.4 }) }),
    /* b7: he has his cap in his hand, then the banknote, then his sword */
    dmitriVisit: () => { const r = CAST.dmitriBanknote(), at = held('blade', { at: [2, -20], z: 5 }).held, cap = held('cap', { at: [4, -24], z: 5 }).held; Object.assign(r.parts, { blade: at, cap }); return r; },
    katerinaVisit: () => { const r = CAST.katerinaShawl(); Object.assign(r.parts, held('envelope', { at: [4, -26], z: 4, rot: 90, spot: '#f2c8d4' })); return r; },
    grigoryLantern: () => { const r = CAST.grigory(); Object.assign(r.parts, held('lantern', { spot: '#ffc766', z: 4 })); return r; },
    midwife: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'kerchief', hatTone: 0.85, hair: 'none', nose: 14, hook: 0.5, chin: 5 }), { tone: 0.62, w: 0.98, apron: 1, buttons: false, flounce: false }),
    /* "that captain, father's agent, had given Grushenka an I.O.U. of mine" (III.5) */
    captainPaper: () => { const r = CAST.snegiryovBare(); Object.assign(r.parts, held('paper', { at: [2, -24], z: 4, rot: 170 })); return r; },
    /* from IV.3 on he has a bandaged finger: his handkerchief first, then what Lise puts on it (IV.4). wrapF or wrapB: the hand towards us, or the other */
    /* Day 3 */
    official: () => gentleman(head({ hair: 'short', hairTone: 0.92, beard: 'whiskers', beardTone: 0.95, old: 1, nose: 12, browTone: 0.9 }), { tone: 0.34, leg: 0.98 }),
    fenyaLetter: () => { const r = CAST.fenya(); Object.assign(r.parts, held('letter', { at: [4, -26], z: 4, rot: 180 })); return r; },
    fenyaTray: () => { const r = CAST.fenya(); r.parts.held = { box: [-52, -16, 104, 112], draw(p) { p.piece(poly([[-46, 2], [46, 2], [40, -8], [-40, -8]]), { tone: 0.9, dir: 0, puff: 3, edge: 2 }); p.piece(blob([[-30, 2, 1], [-31, 40], [-24, 56], [-24, 82, 1], [-14, 82, 1], [-14, 56], [-7, 40], [-8, 2, 1]]), { tone: 0.35, dir: 90, puff: 8, edge: 2.2 }); p.piece(rect(-29, 14, 20, 18), { tone: 1, dir: 0, edge: 1.6 }); for (const x of [6, 21, 35]) { p.piece(poly([[x - 7, 42], [x + 7, 42], [x + 4, 20], [x - 4, 20]]), { tone: 1, dir: 90, edge: 1.8 }); p.line(open([[x, 20], [x, 4]]), 2.4, 1, 90); } }, on: 'handF', at: [20, -12], z: 4.2, rot: 90 }; return r; },
    laceLetter: () => { const r = CAST.grushenkaLace(); Object.assign(r.parts, held('letter', { at: [4, -26], z: 4, rot: 180 })); return r; },
    laceSip: () => { const r = CAST.grushenkaLace(); Object.assign(r.parts, held('glass', { at: [2, -20], z: 4, rot: 180 })); return r; },
    rakitinEve: () => { const r = CAST.rakitin(); Object.assign(r.parts, held('glass', { at: [2, -20], z: 4, rot: 180 })); r.parts.sausage = { ...PROPS.sausage, on: 'handF', at: [2, -14], z: 4 }; r.parts.pad = { ...PROPS.letter, on: 'handF', at: [8, -20], z: 4, rot: 70 }; return r; },
    alyoshaSip: () => { const r = CAST.alyoshaWrap(); Object.assign(r.parts, held('glass', { at: [2, -20], z: 4, rot: 180 })); return r; },
    /* "Here are the guests, here are the young couple sitting, and the merry crowd" (VII.4) */
    bride: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 1, hair: 'none', nose: 6, smile: 1.4, eye: 1.5, browY: 67, after: garland }), { tone: 1, w: 0.86, leg: 0.9, buttons: false, flounce: false }),
    groom: () => monk(head({ hair: 'long', hairTone: 0.08, beard: 'full', beardTone: 0.1, nose: 12, smile: 1.4, after: garland }), { tone: 0.92 }),
    steward: () => { const r = monk(head({ hair: 'none', hat: 'kerchief', hatTone: 0.95, beard: 'long', beardTone: 0.95, old: 1, fat: 7, nose: 14, smile: 1, browTone: 0.9 }), { tone: 0.62 }); Object.assign(r.parts, held('glass', { at: [2, -20], z: 4, rot: 180 })); return r; },
    canaMan: () => monk(head({ hair: 'none', hat: 'kerchief', hatTone: 0.45, beard: 'full', beardTone: 0.25, nose: 15, smile: 1.4 }), { tone: 0.5 }),
    canaWoman: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.62, hair: 'none', nose: 9, smile: 1.4 }), { tone: 0.7, w: 0.9, buttons: false, flounce: false }),
    zosimaDream: () => { const r = CAST.zosima(); r.id = null; return r; }, // his own string is broken
    jarman: () => { const r = monk(head({ hair: 'curls', hairTone: 0.12, nose: 11, smile: 1.2, eye: 1.4 }), { tone: 0.86, leg: 0.94 }); Object.assign(r.parts, held('jar', { at: [2, -16], z: 4 })); return r; },
    alyoshaWrap: () => robeRig('al', '#199e70', 'alyosha', { torsoSpot: 0, w: 0.94, props: { wrapF: { ...bound, on: 'handF', at: [0, 0], z: 3.5 }, wrapB: { ...bound, on: 'handB', at: [0, 0], z: -3.7 }, ...held('notes', { at: [4, -28], z: 4, rot: 90, spot: '#f2c8d4' }) } }),
    /* V.1: "Alyosha pulled the letter out laughing, and showed it her at a distance" */
    alyoshaLetter: () => { const r = CAST.alyoshaWrap(); Object.assign(r.parts, held('letter', { at: [4, -26], z: 4, rot: 180, spot: '#f2c8d4' })); return r; },
    /* V.3: a waiter, one of those who "were continually darting to and fro in the room" */
    waiter: () => peasant(head({ hair: 'pomade', hairTone: 0.25, nose: 9, smile: 0.6, browW: 2.4 }), { tone: 0.95, len: 64, leg: 1.0, props: { ...held('tray', { at: [16, -16], z: 4.6, rot: -84 }), cloth: heldB('towel', { on: 'foreB', at: [2, -40], z: -3.2 }).held } }),
    /* V.7: the same evening, not yet gone to bed */
    ivanNight: () => CAST.ivan(),
    /* "Then she takes a towel, wets it with the stuff, and rubs his whole back" (V.6) */
    marfaTowel: () => { const r = CAST.marfa(); delete r.parts.held; Object.assign(r.parts, held('towel', { at: [4, -16], z: 4, scale: 0.8 })); r.parts.bottle = held('bottle', { at: [4, -22], z: 4, rot: -90, scale: 1.1 }).held; return r; },
    sevBearer: () => gentleman(head({ hair: 'fringe', hairTone: 0.15, beard: 'full', beardTone: 0.1, nose: 13 }), { tone: 0.4, torso: { lapel: false, shirt: false, extra: ruff }, tails: { len: 56 } }),
    alyoshaRoll: () => robeRig('al', '#199e70', 'alyosha', { torsoSpot: 0, w: 0.94, props: held('bread', { at: [2, -20], z: 4, scale: 0.8 }) }),
    /* "wearing slippers and a little old overcoat", "loose greasy overcoat made of yellow cotton material", and a red handkerchief round his forehead (IV.2) */
    fyodorMorning: () => coatRig('fy', FY, 'fyodor', { belly: 24, armW: 19, headX: 10, leg: 0.88, tone: 0.9, head: { bandage: true }, torso: { lapel: false }, tails: { len: 104 }, props: { bandage: { ...CAST.fyodorGown().parts.bandage, spot: '#c23a3f' }, ...held('glass', { at: [6, -24], z: 4, scale: 1.3 }), accounts: heldB('paper', { at: [2, -26], z: -4.9, rot: 170 }).held } }),
    ivanHat: () => { const r = coatRig('iv', IV, 'ivan', { armW: 16, low: 12, lowB: -4 }); Object.assign(r.parts, heldB('hat', { at: [2, -26], z: -4.9 })); return r; },
    /* "wouldn’t you like me to show you a little trick I know?" (IV.7) */
    snegiryovTrick: () => { const r = CAST.snegiryov(); r.parts.ball = held('crumple', { at: [3, -14], z: 4, scale: 1.1, spot: '#f2c8d4' }).held; r.parts.corner = held('notes', { at: [10, -44], z: 4, rot: 60, spot: '#f2c8d4' }).held; return r; },
    grushenkaPaper: () => { const r = CAST.grushenkaLace(); Object.assign(r.parts, held('paper', { at: [2, -24], z: 4, rot: 170 })); return r; },
    samsonov: () => peasant(head({ hair: 'fringe', hairTone: 0.9, beard: 'long', beardTone: 0.92, old: 1, fat: 12, nose: 14, lip: 6, frown: 1 }), { tone: 0.4, belly: 30, leg: 1.02, len: 132 }),
    /* our own: the books give these drivers no face */
    coachman: () => peasant(head({ hair: 'none', hat: 'cap', hatTone: 0.4, beard: 'full', beardTone: 0.75, nose: 12, fat: 6 }), { tone: 0.42, belly: 18, len: 124, props: held('whip', { rot: 30, z: 4 }) }),
    officerPole: () => uniform(null, null, head({ hair: 'pomade', hairTone: 0.25, hat: 'cap', beard: 'points', nose: 9, smile: 0.8, lid: 1 }), { tone: 0.75, leg: 1.04 }),
    /* the schoolboy who stayed: a gymnasium coat, no cassock yet */
    alyoshaSchool: () => { const r = coatRig('al', '#fff', head({ hair: 'long', hairTone: 0.62, nose: 9, smile: 0.8, eye: 1.25, browW: 3 }), { plain: true, tone: 0.7, armW: 15, torso: { lapel: false, shirt: false, extra: frogs }, tails: { len: 70 } }); return r; },
    zosimaCassock: () => { const r = CAST.zosima(); Object.assign(r.parts, held('coat', { at: [4, -10], z: 4, scale: 0.9 })); return r; },
    ivanBag: () => { const r = coatRig('iv', IV, 'ivan', { armW: 16, low: 12, lowB: -4 }); Object.assign(r.parts, heldB('bag', { z: -4.9 })); return r; },
    gypsy: () => womanRig(null, null, head({ female: 1, hair: 'abundant', hairTone: 0.06, nose: 10, eye: 1.6, browW: 4, browTone: 0, smile: 1.4, after: earring }), { tone: 0.75, w: 1.1, leg: 0.98, shawl: {}, props: held('tambourine', { at: [2, -30], z: 4 }) }),
    gypsyMan: () => { const r = peasant(head({ hair: 'long', hairTone: 0.05, beard: 'full', beardTone: 0.06, nose: 12, browTone: 0, smile: 1 }), { tone: 0.4 }); r.parts.guitar = CAST.smerdyakovGuitar().parts.guitar; return r; },
    smerdyakovBow: () => CAST.smerdyakovNapkin(),

    seminarist: () => gentleman(head({ hair: 'long', hairTone: 0.3, beard: 'wisp', nose: 13, gaunt: 1, smile: 0.6 }), { tone: 0.4, leg: 1.04 }),
    nurse: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'kerchief', hatTone: 0.95, hair: 'none', nose: 9, eye: 1.7, browY: 68 }), { tone: 0.55, w: 0.95, apron: true, buttons: false }),

    /* ---------- the stories inside the story ---------- */
    zosimaCivil: () => gentleman(head({ hair: 'parted', hairTone: 0.4, beard: 'droop', beardTone: 0.3, nose: 10, eye: 1.2 }), { id: 'zo', spot: ZO, leg: 1.02 }),
    /* Markel, seventeen, "tall but thin and delicate-looking": "in the morning he dressed and tried to sit up in an arm-chair" (VI.1) */
    markel: () => gentleman(head({ hair: 'long', hairTone: 0.4, gaunt: 1, nose: 9, eye: 1.5, smile: 1.6, browY: 66 }), { tone: 0.85, leg: 1.04 }),
    eisenschmidt: () => gentleman(head({ hair: 'fringe', hairTone: 1, beard: 'goatee', beardTone: 1, nose: 14, old: 1, gaunt: 1, after: p => { p.line(oval(31, 50, 9, 8), 2.4, 1, 0); p.line(open([[21, 51], [-6, 48]]), 2.2, 1, 0); } }), { tone: 0.2, leg: 0.98, props: heldB('bag', { z: -4.9 }) }),
    nurseTaper: () => { const r = CAST.nurse(); Object.assign(r.parts, held('candle', { at: [2, -20], z: 4 })); return r; },
    /* Zosima's friends: "a man not very old and far from being learned … of austere appearance"; "a very old and humble little monk", who "looked as though he had been frightened by something great and awful" (VI.1) */
    warden: () => monk(head({ hair: 'none', hat: 'klobuk', beard: 'full', beardTone: 0.12, nose: 11, frown: 1, fat: 5, browTone: 0 }), { tone: 0.3, leg: 1.02 }),
    anfim: () => monk(head({ hair: 'none', hat: 'klobuk', beard: 'wisp', beardTone: 1, nose: 8, eye: 1.8, browY: 69, old: 1, gaunt: 1 }), { tone: 0.6, leg: 0.8 }),
    paissyBook: () => { const r = CAST.paissy(); Object.assign(r.parts, held('book', { at: [6, -22], z: 4, scale: 1.2 })); return r; },
    mikhailBed: () => { const r = robeRig(null, '#fff', head({ hair: 'parted', hairTone: 0.8, beard: 'whiskers', beardTone: 0.85, nose: 12, gaunt: 1, old: 1, smile: 0.9 }), { tone: 1, leg: 1.0 }); r.parts.head.box = [-76, -96, 158, 244]; return r; },
    zosimaReads: () => { const r = CAST.zosimaCivil(); Object.assign(r.parts, held('book', { at: [6, -22], z: 4 })); return r; },
    secondCase: () => { const r = CAST.second(); r.parts.held = { box: [-48, -34, 96, 60], on: 'handF', at: [0, -12], z: 4, draw(p) { p.piece(rect(-40, -26, 80, 32), { tone: 0.5, dir: 0, puff: 4, edge: 2 }); p.line(open([[-40, -8], [40, -8]]), 2, 1, 0); p.piece(rect(-6, -13, 12, 10), { tone: 1, edge: 1.6 }); } }; return r; }, // the pistols in their case
    zosimaBoy: () => child('zo', ZO, kid({ hair: 'short', hairTone: 0.55, eye: 1.8 }), { tone: 0.8, leg: 0.58, len: 40, headScale: 1.28 }),
    markelMother: () => womanRig(null, null, head({ female: 1, hat: 'lace', hair: 'bun', hairTone: 0.4, nose: 9, gaunt: 1, smile: -0.8, lid: 1 }), { tone: 0.3, w: 0.92 }),
    zosimaOfficer: () => { const r = uniform('zo', ZO, head({ hair: 'parted', hairTone: 0.4, beard: 'droop', beardTone: 0.3, nose: 10, smile: 1.2, eye: 1.2 }), { leg: 1.02, tone: 0.8 }); Object.assign(r.parts, held('pistol', { at: [2, -18], z: 4 })); r.parts.head.box = [-76, -96, 158, 244]; return r; },
    rival: () => { const r = gentleman(head({ hair: 'short', hairTone: 0.15, beard: 'whiskers', beardTone: 0.15, nose: 13, frown: 1, hat: 'top' }), { tone: 0.35, leg: 1.04 }); Object.assign(r.parts, held('pistol', { at: [2, -18], z: 4 })); return r; },
    secondB: () => uniform(null, null, head({ hair: 'fringe', hairTone: 0.9, beard: 'whiskers', beardTone: 0.9, nose: 8, smile: 0.3 }), { tone: 0.3 }),
    second: () => uniform(null, null, head({ hair: 'short', hairTone: 0.5, hat: 'cap', beard: 'droop', nose: 12, fat: 6 }), { tone: 0.55 }),
    afanasy: () => { const r = peasant(head({ hair: 'short', hairTone: 0.7, nose: 8, eye: 1.4, browY: 67 }), { tone: 0.75, len: 70 }); Object.assign(r.parts, held('coat', { at: [4, -10], z: 4, scale: 0.9 })); r.parts.blood = { box: [-40, -30, 100, 100], on: 'head', at: [0, 0], z: 1.4, draw(p) { p.piece(blob([[14, 34], [24, 38], [31, 30], [24, 22], [15, 26]]), { tone: 0.12, dir: 60, edge: 0 }); p.line(open([[45, 27], [42, 14], [40, 2], [38, -12]]), 4); p.line(open([[47, 28], [47, 18]]), 3); } }; return r; },
    /* "a man of about fifty, almost stern in appearance" (VI.2) */
    mikhail: () => { const r = gentleman(head({ hair: 'parted', hairTone: 0.8, beard: 'whiskers', beardTone: 0.85, nose: 12, frown: 1, gaunt: 1, old: 1 }), { tone: 0.22, leg: 1.06 }); Object.assign(r.parts, held('sheet', { at: [4, -26], z: 4, rot: 180, scale: 1.15 })); return r; },
    guestLady: () => womanRig(null, null, head({ female: 1, hair: 'ringlets', hairTone: 0.5, nose: 8, eye: 1.7, browY: 68 }), { tone: 1, w: 1.16, sash: 0.2 }),
    guestWife: () => womanRig(null, null, head({ female: 1, hair: 'abundant', hairTone: 0.6, nose: 8, eye: 1.7, browY: 68, smile: -1 }), { tone: 0.75, w: 1.12 }),
    guestFat: () => gentleman(head({ hair: 'fringe', hairTone: 0.8, fat: 14, nose: 11, eye: 1.5, browY: 68, beard: 'whiskers', beardTone: 0.8 }), { tone: 0.5, belly: 28, leg: 0.9 }),
    guestGlass: () => { const r = gentleman(head({ hair: 'parted', hairTone: 0.2, beard: 'droop', nose: 12, eye: 1.5, browY: 68 }), { tone: 0.4 }); Object.assign(r.parts, held('glass', { at: [4, -26], z: 4 })); return r; },
    /* Seville: "The little girl sits up in the coffin ... holding a bunch of white roses" (V.5) */
    maiden: () => womanRig(null, null, head({ kid: 1, hair: 'long', hairTone: 0.85, nose: 5, eye: 2, smile: 1.2, browY: 68 }), { tone: 1, w: 0.7, leg: 0.52, headScale: 1.1, buttons: false, flounce: false, props: held('bouquet', { at: [2, -20], z: 4, rot: 180 }) }),
    sevMother: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.18, hair: 'none', nose: 9, eye: 1.6, browY: 67, gaunt: 1 }), { tone: 0.24, w: 0.95, buttons: false }),
    sevMan: () => gentleman(head({ hair: 'short', hairTone: 0.1, beard: 'goatee', beardTone: 0.08, nose: 14 }), { tone: 0.6, torso: { lapel: false, shirt: false, extra: ruff }, tails: { len: 60 } }),
    sevOld: () => { const r = peasant(head({ hair: 'fringe', hairTone: 0.95, beard: 'long', beardTone: 0.98, old: 1, nose: 12, lid: 5 }), { tone: 0.7 }); Object.assign(r.parts, held('stick', { at: [2, -16], z: 3 })); return r; },
    sevChild: () => womanRig(null, null, kid({ hair: 'long', hairTone: 0.08, smile: 1.2, female: 1 }), { tone: 0.85, w: 0.72, leg: 0.56, headScale: 1.12, buttons: false, flounce: false, props: held('flowers', { at: [2, -20], z: 4, rot: 180 }) }),
    sevChildB: () => child(null, null, kid({ hair: 'curls', hairTone: 0.1, smile: 1.2 }), { tone: 0.7, leg: 0.62, len: 40, props: held('flowers', { at: [2, -20], z: 4, rot: 180 }) }),
    sevGuard: () => { const r = gentleman(head({ hair: 'none', beard: 'goatee', beardTone: 0.1, nose: 13, frown: 1, after: morion }), { tone: 0.3, torso: { lapel: false, shirt: false, extra: q => { ruff(q); for (const x of [-20, 0, 20]) q.line(open([[x, 100], [x * 1.1, 0]]), 3, 1, 90); } }, tails: { len: 50 } }); Object.assign(r.parts, held('halberd', { at: [0, -8], z: 4, rot: 0 })); return r; },
    inquisitorDay: () => { const r = CAST.inquisitor(); delete r.parts.held; return r; },
    /* the wicked woman wears Grushenka's shawl, "for I am that wicked woman myself" (VII.3) */
    wicked: () => womanRig('gr', GR, head({ female: 1, hat: 'kerchief', hatTone: 0.7, hair: 'none', nose: 12, hook: 0.5, frown: 1, eye: 1.5, chin: 3, browW: 4 }), { tone: 0.5, w: 0.86, shawl: {}, flounce: false, buttons: false }),
    angel: () => { const r = robeRig(null, '#fff', head({ female: 1, hair: 'long', hairTone: 0.95, nose: 9, lid: 1, browW: 2.2 }), { tone: 1, leg: 1.04, belt: false }); r.parts.head.box = [-76, -96, 158, 244]; r.parts.wings = wings; Object.assign(r.parts, held('onion', { at: [2, -10], z: 4 })); r.parts.stalk = { ...PROPS.stalk, on: 'handF', at: [2, -10], z: 4 }; return r; },
    sinner: () => gentleman(head({ hair: 'wild', hairTone: 0.2, gaunt: 1, nose: 12, eye: 1.8, browY: 68, smile: -1 }), { tone: 1, torso: { lapel: false, shirt: false, extra: q => { for (const y of [92, 78, 64, 50]) q.line(open([[-4, y], [10, y - 5], [26, y + 1]]), 2.4); } }, tails: { len: 30 } }),
    sinnerB: () => gentleman(head({ hair: 'fringe', hairTone: 0.4, beard: 'full', beardTone: 0.2, fat: 8, nose: 11, eye: 1.8, browY: 68 }), { tone: 0.9, belly: 14, torso: { lapel: false, shirt: false }, tails: { len: 30 } }),

    /* ---------- outside the novel: no id, and so no string ---------- */
    dostoevsky: () => gentleman(head({ hair: 'parted', hairTone: 0.45, beard: 'long', beardTone: 0.55, nose: 11, gaunt: 1, old: 1, browY: 65, lid: 1, after: highBrow }), { tone: 0.32, leg: 0.98 }),
    dostoevskyHat: () => gentleman(head({ hair: 'parted', hairTone: 0.45, beard: 'long', beardTone: 0.55, nose: 11, gaunt: 1, old: 1, browY: 65, lid: 1, hat: 'top' }), { tone: 0.32, leg: 0.98 }),
    solovyov: () => gentleman(head({ hair: 'long', hairTone: 0.1, beard: 'full', beardTone: 0.1, nose: 11, gaunt: 1, browTone: 0, browW: 5, eye: 1.4 }), { tone: 0.55, leg: 1.12 }),
    printer: () => peasant(head({ hair: 'short', hairTone: 0.4, beard: 'droop', nose: 13, hat: 'cap', hatTone: 0.95 }), { tone: 0.6, len: 50, torso: { extra: apron } }),
    printerSheet: () => { const r = peasant(head({ hair: 'fringe', hairTone: 0.7, beard: 'full', beardTone: 0.6, nose: 12, old: 1 }), { tone: 0.45, len: 50, torso: { extra: apron } }); Object.assign(r.parts, held('sheet', { at: [4, -28], z: 4, rot: 180, scale: 1.2 })); return r; },
    printerBoy: () => child(null, null, kid({ hair: 'short', hairTone: 0.3, hat: 'cap', nose: 6, smile: 1 }), { tone: 0.6, len: 40, extra: apron, props: held('sheet', { at: [2, -24], z: 4, rot: 180 }) }),
    narrator: () => { const r = gentleman(head({ hair: 'short', hairTone: 0.85, beard: 'whiskers', beardTone: 0.9, nose: 13, old: 1, smile: 1.2, fat: 5 }), { tone: 0.45, belly: 12, leg: 0.95 }); Object.assign(r.parts, heldB('candle', { at: [2, -22], z: -3.4 })); return r; },
  });
})();
