/* The people in Fyodor's stories (II.2) and in his hell (I.4): a captain of police who will not be a conductor, a lady and her husband, a philosopher, his bishop and two godparents, a saint without a head, and the devils with their hooks. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, womanRig, peasant, gentleman, monkRig: monk } = KT;
  const open = (pts, k) => blob(pts, true, k);
  const prop = (box, draw) => ({ box, draw }), F = (what, o = {}) => ({ ...PROPS[what], on: 'handF', at: [2, -20], z: 4, rot: 0, ...o }), B = (what, o = {}) => F(what, { on: 'handB', z: -4.2, ...o });
  const give = (r, parts) => (Object.assign(r.parts, parts), r);
  const tall = r => { const [x, y, w] = r.parts.head.box; r.parts.head = { ...r.parts.head, box: [x, y, w, 276] }; return r; }; // room for what towers on the head
  /* more drawing on top of a part that is there already */
  const over = (r, k, more) => { const d = r.parts[k].draw; r.parts[k] = { ...r.parts[k], draw(p) { d(p); more(p); } }; return r; };

  Object.assign(PROPS, {
    baton: prop([-8, -104, 16, 122], p => { p.piece(poly([[-3.6, 12], [3.6, 12], [1.8, -98], [-1.8, -98]]), { tone: 1, dir: 90, puff: 2, edge: 1.6 }); p.piece(oval(0, 8, 5.4, 8), { tone: 0.5, edge: 1.6 }); }),
    /* it is blown, so it hangs on the lips, and the hands hold it there */
    trumpet: prop([-12, -22, 128, 44], p => { p.line(open([[-4, 0], [70, 0]]), 8, 0); p.line(open([[-4, 0], [70, 0]]), 5, 1, 0); p.line(blob([[14, 2], [52, 2], [58, -8], [52, -16], [14, -16], [8, -8]]), 4.4, 1); p.piece(blob([[58, 4, 1], [84, 7], [108, 19, 1], [110, 0], [108, -19, 1], [84, -7], [58, -4, 1]]), { tone: 1, dir: 90, puff: 7, edge: 2.2 }); for (const x of [26, 35, 44]) p.piece(rect(x - 2.6, 1, 5.2, 11), { tone: 0.8, dir: 90, edge: 1.4 }); }),
    pointer: prop([-10, -20, 20, 216], p => { p.piece(poly([[-3, -14], [3, -14], [1.6, 190], [-1.6, 190]]), { tone: 1, dir: 90, puff: 2, edge: 1.6 }); p.piece(oval(0, 190, 4), { tone: 1, edge: 1.4 }); }),
    fan: prop([-52, -12, 104, 76], p => { for (let i = 0; i < 9; i++) { const a = 0.34 + i * 0.31, c = Math.cos(a), s = Math.sin(a), b = a - 0.15, d = a + 0.15; p.piece(poly([[0, 0], [Math.cos(b) * 50, Math.sin(b) * 50], [c * 54, s * 54], [Math.cos(d) * 50, Math.sin(d) * 50]]), { tone: i % 2 ? 1 : 0.72, dir: a * 57, edge: 1.6 }); } p.piece(oval(0, 0, 4.6), { tone: 0.2, edge: 1.4 }); }),
    /* a bishop's staff: two snakes look at each other over the handle */
    crozier: prop([-40, -214, 80, 340], p => { p.piece(poly([[-3.4, 92], [3.4, 92], [3, -206], [-3, -206]]), { tone: 1, dir: 90, puff: 2, edge: 1.8 }); for (const y of [40, -40, -120]) p.piece(oval(0, y, 6.4, 4.6), { tone: 1, puff: 3, edge: 1.6 }); for (const m of [-1, 1]) { const q = open([[0, 90], [m * 15, 98], [m * 27, 90], [m * 23, 76], [m * 11, 82]]); p.line(q, 9, 0); p.line(q, 5.6, 1); } p.piece(oval(0, 104, 6), { tone: 1, puff: 3, edge: 1.6 }); p.line(open([[0, 108], [0, 122]]), 3.2); p.line(open([[-6, 116], [6, 116]]), 3.2); }),
    /* the devils' tool: a long pole with an iron hook */
    grapnel: prop([-34, -232, 92, 300], p => { p.piece(poly([[-3.6, 60], [3.6, 60], [3.2, -166], [-3.2, -166]]), { tone: 0.75, dir: 90, puff: 2, edge: 1.8 }); const q = open([[0, -160], [1, -196], [14, -220], [36, -218], [48, -198], [44, -176]]); p.line(q, 13, 0); p.line(q, 8.4, 1); p.piece(poly([[36, -180], [52, -180], [41, -158]]), { tone: 1, edge: 1.4 }); p.piece(rect(-6.5, -172, 13, 15), { tone: 1, dir: 0, edge: 1.8 }); }),
    /* the same hook, just off the fire */
    hotHook: prop([-22, -70, 66, 90], p => { const q = open([[0, 12], [0, -28], [8, -48], [26, -50], [34, -34], [30, -20]]); p.line(q, 12, 0); p.line(q, 8, 1); }),
  });

  /* ---------- a little town, seven years ago ---------- */
  const epaulette = { box: [-32, -26, 66, 46], on: 'torso', at: [-11, 107], z: 3.25, draw(p) { for (let i = 0; i < 9; i++) { const x = -20 + i * 5; p.line(open([[x, 3], [x + (i - 4) * 0.7, -19]]), 3, 1, 90); } p.piece(blob([[-25, 2], [-18, 12], [0, 15], [19, 11], [25, 2], [0, -5]]), { tone: 1, dir: 0, puff: 5, edge: 2 }); } };
  const sabre = { box: [-20, -190, 46, 214], on: 'root', at: [-10, 2], z: -5, rot: -22, draw(p) { p.piece(blob([[-4, 4, 1], [5, 4, 1], [8, -70], [16, -140], [20, -178], [11, -182], [4, -140], [-3, -70]]), { tone: 0.5, dir: 88, puff: 4, edge: 2 }); for (const [x, y] of [[2, -30], [6, -96]]) p.piece(rect(x - 6, y, 13, 6), { tone: 1, edge: 1.6 }); p.line(open([[-5, 5], [-15, 10], [-14, 20], [0, 20]]), 3.4, 1); p.piece(rect(-4, 4, 8, 15), { tone: 0.9, edge: 1.6 }); } };
  const uniform = b => q => {
    q.piece(blob([[-11, 121], [2, 134], [21, 129], [25, 116], [4, 120], [-10, 111]]), { tone: 1, dir: 0, edge: 1.8 });
    for (const y of [106, 84, 62, 40]) { const out = b * (1 - Math.abs(y - 30) / 100); for (const x of [-4 + out * 0.3, 27 + out * 0.9]) q.piece(oval(x, y, 4), { tone: 1, puff: 2, edge: 1.5 }); }
    q.piece(blob([[-37, 15], [0, 6], [37 + b, 15], [37 + b, 1], [0, -9], [-36, 2]]), { tone: 1, dir: 0, puff: 3, edge: 2 }); q.piece(rect(18 + b * 0.5, -5, 14, 17), { tone: 0.85, edge: 1.8 });
  };
  const kaftan = q => { q.line(open([[-2, 74], [16, 62], [34, 70]]), 2.4, 1); q.piece(oval(32, 66, 4.4), { tone: 1, edge: 1.5 }); }; // a watch and its chain
  /* the star and the ribbon of an order */
  const order = (b = 0) => q => { q.line(open([[-30, 116], [0, 66], [30 + b, 8]]), 15, 0.06); q.line(open([[-30, 116], [0, 66], [30 + b, 8]]), 11, 0.94, 50); const X = 24, Y = 88; for (let i = 0; i < 8; i++) { const a = i * 0.785; q.piece(poly([[X + Math.cos(a - 0.5) * 4, Y + Math.sin(a - 0.5) * 4], [X + Math.cos(a) * 12, Y + Math.sin(a) * 12], [X + Math.cos(a + 0.5) * 4, Y + Math.sin(a + 0.5) * 4]]), { tone: 1, edge: 1 }); } };

  /* ---------- "in the time of the Empress Catherine" ---------- */
  /* knee breeches, a white stocking, a shoe with a buckle */
  const stockinged = (t, d = 1) => ({ box: [-34, -124, 92, 146], draw(p) {
    p.piece(blob([[-12, 2], [12, 2], [16, -28], [10, -72], [9, -98, 1], [-9, -98, 1], [-11, -66], [-15, -28]]), { tone: d, dir: 84, puff: 12, edge: 2 }); p.line(open([[2, -10], [3, -84]]), 1.4);
    p.piece(blob([[-16, 10], [0, 15], [16, 10], [16, -8], [0, -13], [-16, -8]]), { tone: t, dir: 82, puff: 8, edge: 2 }); p.piece(oval(11, -5, 3), { tone: 1, edge: 1.2 });
    p.piece(blob([[-12, -92], [6, -90], [18, -99], [38, -105], [47, -112], [46, -118, 1], [-15, -118, 1], [-15, -102]]), { tone: 0.12, dir: 4, puff: 8, edge: 1.8 }); p.piece(rect(9, -102, 11, 9), { tone: 1, edge: 1.6 }); p.cut(rect(12, -100, 5, 5), { tone: 0 }); p.line(open([[-15, -114], [46, -114]]), 1.6, 0.9, 0);
  } });
  const breeched = (r, t) => give(r, { shF: { ...r.parts.shF, ...stockinged(t) }, shB: { ...r.parts.shB, ...stockinged(t * 0.7, 0.72) } });
  const jabot = q => { for (const [x, y, w] of [[14, 117, 12], [18, 104, 13], [20, 91, 11], [20, 80, 8]]) q.piece(blob([[x - w, y + 6], [x, y + 9], [x + w, y + 6], [x + w * 0.8, y - 5], [x, y - 9], [x - w * 0.7, y - 5]]), { tone: 1, dir: 80, puff: 4, edge: 1.7 }); };
  const ruff = { box: [-20, -16, 40, 34], on: 'foreF', at: [0, -56], z: 3.45, draw(p) { for (const [x, y] of [[-10, 2], [0, 0], [10, 3]]) p.piece(blob([[x - 7, 9], [x + 7, 9], [x + 8, y - 9], [x, y - 13], [x - 8, y - 9]]), { tone: 1, dir: 88, puff: 3, edge: 1.5 }); } };
  /* powdered hair: rolls over the ear, and a tail with a bow */
  const powdered = p => { p.piece(blob([[-34, 50], [-42, 30], [-46, 2], [-38, -30, 1], [-28, -28], [-26, 4], [-22, 34]]), { tone: 0.85, dir: 90, puff: 7, edge: 2 }); p.piece(blob([[-34, 12], [-58, 20, 1], [-54, 6], [-60, -6, 1], [-34, 2]]), { tone: 0.1, edge: 1.8 }); p.piece(blob([[-38, 50], [-36, 84], [-10, 102], [20, 98], [38, 80], [30, 74], [14, 70], [2, 58], [-8, 46]]), { tone: 1, dir: 140, puff: 15, edge: 2 }); for (const y of [44, 30]) { p.piece(blob([[-26, y], [-22, y + 8], [2, y + 9], [8, y + 2], [2, y - 5], [-22, y - 6]]), { tone: 1, dir: 0, puff: 6, edge: 2 }); p.line(oval(2, y + 2, 4), 1.4); } };
  /* hair as high again as the face, with rolls, a feather and a small crown */
  const tower = p => { p.piece(blob([[-36, 40], [-46, 76], [-44, 122], [-20, 152], [10, 156], [34, 136], [40, 104], [38, 78], [22, 70], [8, 56], [-8, 40]]), { tone: 1, dir: 100, puff: 18, edge: 2.2 }); for (const [x, y] of [[-30, 60], [-32, 78], [-30, 96], [-12, 52]]) { p.piece(blob([[x - 12, y], [x - 8, y + 9], [x + 12, y + 8], [x + 16, y], [x + 10, y - 8], [x - 8, y - 8]]), { tone: 1, dir: 0, puff: 6, edge: 2 }); p.line(oval(x + 9, y, 4), 1.4); } p.piece(blob([[-26, 8], [-20, 34], [-10, 34], [-14, 4], [-22, -16]]), { tone: 1, dir: 92, puff: 5, edge: 1.8 }); p.piece(blob([[-18, 148, 1], [-44, 172], [-58, 168], [-40, 150], [-26, 140]]), { tone: 0.8, dir: 30, puff: 5, edge: 1.8 }); p.piece(poly([[2, 150], [6, 168], [13, 156], [20, 170], [25, 154], [34, 162], [32, 142], [4, 142]]), { tone: 1, edge: 2 }); };
  /* a metropolitan's white cowl */
  const whiteCowl = p => { p.piece(blob([[-37, 60, 1], [-38, 112], [-24, 130], [2, 136], [26, 129], [38, 112], [36, 64, 1], [10, 72]]), { tone: 1, dir: 90, puff: 18, edge: 2.2 }); p.piece(blob([[-37, 116, 1], [-14, 112], [-18, 60], [-24, 20], [-28, -42], [-64, -46], [-56, 20], [-48, 82]]), { tone: 1, dir: 88, puff: 12, edge: 2.2 }); for (const a of [[[-30, 104], [-36, 40], [-44, -40]], [[-24, 100], [-28, 30], [-34, -40]]]) p.line(open(a), 2); p.line(open([[21, 82], [21, 110]]), 4, 0); p.line(open([[12, 99], [30, 99]]), 4, 0); };
  const panagia = q => { q.line(open([[-10, 122], [6, 86], [18, 72]]), 2.4, 1); q.line(open([[18, 122], [22, 96], [18, 72]]), 2.4, 1); q.piece(oval(18, 60, 9, 12), { tone: 1, puff: 3, edge: 2 }); q.cut(oval(18, 60, 5, 8), { tone: 0.2 }); };

  /* ---------- "courteously kissing it" ---------- */
  const crossed = pts => p => { for (const [x, y, s = 1] of pts) { p.piece(rect(x - 2.6 * s, y - 9 * s, 5.2 * s, 18 * s), { tone: 0.04, dir: 90 }); p.piece(rect(x - 9 * s, y - 2.6 * s, 18 * s, 5.2 * s), { tone: 0.04, dir: 0 }); } };
  const martyrHead = () => head({ hair: 'fringe', hairTone: 0.9, beard: 'full', beardTone: 0.92, old: 1, nose: 13, eye: 1.25, browW: 3, smile: 0.6 });
  const nimbus = { box: [-110, -50, 230, 230], on: 'torso', at: [2, 116], z: -5.4, draw(p) { p.piece(oval(2, 62, 84), { tone: 0.5, dir: 45, edge: 0 }); p.line(oval(2, 62, 84), 7, 1); p.line(oval(2, 62, 70), 2.6, 1); for (let i = 0; i < 24; i++) { const a = i * 0.2618; p.line(open([[2 + Math.cos(a) * 73, 62 + Math.sin(a) * 73], [2 + Math.cos(a) * 80, 62 + Math.sin(a) * 80]]), 2, 1); } } };
  const collar = { box: [-30, -14, 62, 34], on: 'torso', at: [2, 122], z: 0.9, draw(p) { p.piece(oval(0, 2, 20, 8.5), { tone: 1, dir: 0, edge: 2.4 }); p.piece(oval(0, 3, 13, 5), { tone: 0.04, dir: 0 }); } }; // all that is left: an empty collar, of paper

  /* ---------- devils ---------- */
  const tuft = (p, x, y, i, t) => p.piece(blob([[x - 5, y + 5], [x + 6, y + 3], [x + 2 + (i % 3) * 2, y - 13, 1]]), { tone: t + (i % 4) * 0.1, dir: 80 + (i % 5) * 7, edge: 1.3 });
  const goat = t => ({ box: [-34, -124, 92, 146], draw(p) { p.piece(blob([[-15, 8], [0, 14], [15, 8], [17, -22], [7, -54], [10, -84], [9, -100, 1], [-8, -100, 1], [-11, -72], [-18, -34]]), { tone: t, dir: 84, puff: 13, edge: 2.4 }); for (let i = 0; i < 9; i++) tuft(p, -12 + (i * 11 % 24), 0 - i * 9, i, t); p.piece(poly([[-10, -96], [11, -96], [26, -118], [-15, -118]]), { tone: 1, dir: 90, puff: 4, edge: 2.2 }); p.line(open([[6, -100], [9, -118]]), 2.6); } });
  const horned = (o = {}) => p => {
    p.piece(blob([[-28, 78], [-38, 100], [-62, 116, 1], [-50, 92], [-36, 66]]), { tone: 1, dir: 30, puff: 5, edge: 2.2 }); p.piece(blob([[10, 86], [14, 112], [36, 136, 1], [34, 110], [28, 84]]), { tone: 1, dir: 70, puff: 5, edge: 2.2 }); for (const a of [[[-36, 82], [-44, 98]], [[-32, 74], [-40, 88]], [[14, 96], [28, 94]], [[17, 108], [32, 106]]]) p.line(open(a), 1.8);
    p.piece(blob([[-8, 52], [-24, 62], [-46, 58, 1], [-28, 46], [-10, 38]]), { tone: 0.6, dir: 20, puff: 4, edge: 2 }); for (let i = 0; i < 8; i++) tuft(p, -34 + i * 8, 92 - Math.abs(i - 3) * 2, i, o.tone ?? 0.34);
    p.cut(oval(30, 51, 6.4, 5), { tone: 1 }); p.cut(oval(32, 51, 2.3, 3.4), { tone: 0 });
  };
  const devilTail = { box: [-130, -76, 140, 130], on: 'root', at: [-26, 0], z: -5.2, draw(p) { const q = open([[0, 0], [-26, -34], [-62, -38], [-86, -8], [-78, 24], [-98, 40]]); p.line(q, 11, 0); p.line(q, 7.4, 0.7, 40); p.piece(blob([[-92, 32, 1], [-122, 38, 1], [-102, 50, 1], [-96, 52, 1], [-84, 46, 1]]), { tone: 1, dir: 30, edge: 2 }); } };
  const fiend = ({ tone = 0.34, leg = 0.92, belly = 0, nose = 20, beard = 'goatee', ...more } = {}) => {
    const r = gentleman(head({ hair: 'none', nose, ny: 30, hook: 0.9, chin: 7, gaunt: 1, browW: 6, browTone: 1, frown: 1, smile: 1.9, tone: tone + 0.22, beard, beardTone: 0.85, after: horned({ tone }), ...more }), { tone, leg, belly, torso: { shirt: false, lapel: false, extra: q => { for (let i = 0; i < 46; i++) tuft(q, -34 + (i * 29 % 66), 118 - (i * 17 % 124), i, tone); } }, tails: { len: 42, extra: q => { for (let i = 0; i < 26; i++) tuft(q, -36 + (i * 37 % 74), 2 - (i * 23 % 42), i, tone); } } });
    return give(r, { shF: { ...r.parts.shF, ...goat(tone + 0.06) }, shB: { ...r.parts.shB, ...goat(tone - 0.08) }, devilTail });
  };
  const apron = { box: [-50, -96, 110, 200], on: 'root', at: [0, 0], z: 1.5, draw(p) { p.piece(blob([[-8, 92], [30, 88], [42, 40], [46, -20], [44, -84, 1], [-20, -88, 1], [-26, -10], [-20, 40]]), { tone: 0.95, dir: 86, puff: 9, edge: 2.4 }); p.line(open([[-36, 20], [0, 12], [40, 20]]), 4, 0.1); for (const [x, y] of [[4, -30], [24, -50], [12, 50]]) p.cut(oval(x, y, 5, 3.4), { tone: 0.2 }); } };

  Object.assign(CAST, {
    /* "He was a tall, fat, fair, sulky man, the most dangerous type in such cases. It’s their liver." (II.2) */
    ispravnik: () => give(gentleman(head({ hair: 'parted', hairTone: 1, beard: 'whiskers', beardTone: 1, nose: 12, fat: 20, chin: 4, lip: 4, eye: 0.85, lid: 1.3, frown: 1, smile: -2, browTone: 0.7, browW: 5 }), { tone: 0.3, belly: 46, leg: 1.16, armW: 19, torso: { shirt: false, lapel: false, extra: uniform(46) }, tails: { len: 92 } }), { epaulette, sabre, baton: F('baton', { at: [3, -22] }), paper: F('paper', { at: [4, -22], rot: 180 }) }),
    merchantA: () => give(peasant(head({ hair: 'parted', hairTone: 0.35, beard: 'full', beardTone: 0.35, fat: 12, nose: 12, smile: 1, browY: 64 }), { tone: 0.5, belly: 20, leg: 0.96, len: 134, torso: { extra: kaftan } }), { fiddle: { ...PROPS.fiddle, on: 'torso', at: [24, 104], z: 1.8, rot: -4, scale: 1.15 }, bow: F('bow', { at: [2, -10] }) }),
    merchantB: () => give(peasant(head({ hair: 'fringe', hairTone: 0.9, beard: 'long', beardTone: 0.92, old: 1, fat: 6, nose: 15, smile: 0.6, browY: 64 }), { tone: 0.72, belly: 10, leg: 1.04, len: 136, torso: { extra: kaftan } }), { trumpet: { ...PROPS.trumpet, on: 'head', at: [46, 15], z: 4.6, rot: 5 } }),
    /* as a showman at a fair points at his picture */
    fyodorShow: () => give(CAST.fyodor(), { pointer: F('pointer', { at: [2, -14], rot: 180 }) }),
    fyodorHat: () => give(CAST.fyodor(), { hat: { ...PROPS.hat, on: 'handB', at: [4, -36], z: -4.6, rot: 172 } }),
    /* "an influential person", and his wife */
    grandee: () => give(gentleman(head({ hair: 'parted', hairTone: 0.92, beard: 'whiskers', beardTone: 0.95, old: 1, fat: 7, nose: 15, chin: 4, browTone: 0.9, browW: 5 }), { tone: 0.16, belly: 14, leg: 1.08, torso: { extra: order(14) } }), { cane: F('stick', { at: [2, -14], z: 3.9, scale: 0.94 }) }),
    grandeeWife: () => give(womanRig(null, null, head({ female: 1, hair: 'ringlets', hairTone: 0.3, nose: 8, eye: 1.45, browY: 65, smile: 0.5, lip: 1 }), { tone: 0.92, w: 1.32, wide: 9 }), { fan: F('fan', { at: [3, -18], rot: 120 }) }),

    /* Diderot, without a wig, as he had himself painted; the black coat in which he went to court */
    diderot: () => give(breeched(gentleman(head({ hair: 'fringe', hairTone: 0.95, nose: 17, hook: 0.3, chin: 3, smile: 1, old: 1, browY: 64, eye: 1.15 }), { tone: 0.24, leg: 1.02, torso: { shirt: false, lapel: false, extra: jabot }, tails: { len: 108 } }), 0.24), { ruff, tome: B('book', { at: [4, -24], scale: 1.5, rot: 8 }) }),
    /* the same, in a christening shirt */
    diderotWhite: () => give(breeched(gentleman(head({ hair: 'fringe', hairTone: 0.95, nose: 17, hook: 0.3, chin: 3, smile: 1, old: 1, browY: 64, eye: 1.15 }), { tone: 1, leg: 1.02, torso: { shirt: false, lapel: false, extra: q => { q.line(open([[10, 130], [16, 70], [10, -14]]), 2); for (const y of [30, 60]) q.line(open([[-30, y], [0, y - 6], [30, y + 2]]), 1.6); } }, tails: { len: 128 } }), 0.24), {}),
    platon: () => give(monk(head({ hair: 'none', beard: 'long', beardTone: 0.95, old: 1, nose: 13, browTone: 0.9, browW: 5, after: whiteCowl }), { tone: 0.62, wide: 15, w: 1.14, leg: 1.06, belt: false, extra: panagia }), { crozier: B('crozier', { at: [2, -16], z: -4.6, hang: 0 }) }),
    /* "Princess Dashkov was his godmother, and Potyomkin his godfather." */
    dashkova: () => give(tall(womanRig(null, null, head({ female: 1, hair: 'none', nose: 9, eye: 1.3, browY: 64, smile: 0.4, after: tower }), { tone: 1, w: 1.5, wide: 12, sash: 0.2 })), { ribbon: { box: [-50, -30, 110, 170], on: 'torso', at: [0, 0], z: 1.5, draw: order() }, taper: F('candle', { at: [2, -16], scale: 1.5, hang: 0 }) }),
    potyomkin: () => give(breeched(gentleman(head({ hair: 'none', fat: 14, nose: 14, hook: 0.3, chin: 3, lip: 3, smile: 0.6, lid: 2, eye: 0.7, browTone: 0.5, after: powdered }), { tone: 0.5, belly: 16, leg: 1.2, armW: 19, torso: { shirt: false, lapel: false, extra: q => { jabot(q); order(16)(q); } }, tails: { len: 100 } }), 0.95), { epaulette, ruff, taper: F('candle', { at: [2, -16], scale: 1.5, hang: 0 }) }),

    /* the saint "martyred for his faith": his head can be taken off */
    martyr: () => {
      const face = martyrHead(), r = monk(face, { tone: 0.96, wide: 13, w: 1.1, leg: 1.04, belt: false, extra: q => { q.piece(poly([[6, 128], [20, 122], [24, -16], [6, -18]]), { tone: 0.5, dir: 0, edge: 2 }); crossed([[15, 100], [15, 62], [15, 24], [-16, 82], [-18, 40], [-16, 4]])(q); } });
      over(r, 'skU', crossed([[-18, -18], [10, -22], [-18, -66], [12, -70], [-8, -104]])); over(r, 'skL', crossed([[-24, 0], [10, -4], [-28, -48], [2, -52], [28, -44], [-30, -88], [0, -90], [28, -86]]));
      return give(r, { nimbus, collar, headHeld: { box: [-76, -96, 158, 244], on: 'handF', at: [-8, -8], z: 4.4, scale: 0.96, hang: 24, draw: p => KT.RIG.HEADS[face](p) } });
    },
    headsman: () => give(peasant(head({ hair: 'short', hairTone: 0.08, beard: 'full', beardTone: 0.08, nose: 14, frown: 1, browW: 6, smile: -1.4 }), { tone: 0.34, belly: 8, leg: 1.1, armW: 21, len: 66 }), { sword: F('sword', { at: [3, -24], rot: 180, scale: 0.82 }) }),

    /* the devils whom Fyodor expects, one with an apron: "Where do they forge them?" */
    fiend: () => give(fiend(), { grapnel: F('grapnel', { at: [2, -14] }) }),
    fiendB: () => give(fiend({ tone: 0.5, leg: 0.8, belly: 16, nose: 14, beard: 'none' }), { grapnel: F('grapnel', { at: [2, -14] }) }),
    fiendSmith: () => give(fiend({ tone: 0.28, leg: 1, belly: 12, nose: 23 }), { apron, hammer: F('hammer', { at: [2, -16], rot: 180, scale: 1.25 }) }),
    /* "I dare say it’s a devil within me. But only a little one." */
    lodger: () => ({ id: null, spot: '#fff', rig: 'beast', leg: 0.4, parts: { torso: { box: [-130, -60, 270, 320], on: 'root', at: [0, 0], z: 1, draw(p) { // light, with thick outlines, so that one can see him on the dark logs and on the pale curtain
      p.line(open([[-20, 8], [-62, -18], [-96, 14], [-84, 62], [-106, 84]]), 20, 0); p.line(open([[-20, 8], [-62, -18], [-96, 14], [-84, 62], [-106, 84]]), 10, 1); p.piece(blob([[-112, 74], [-126, 104, 1], [-100, 120, 1], [-84, 92]]), { tone: 1, edge: 4 });
      p.piece(blob([[-32, -4, 1], [-44, 52], [-24, 108], [26, 108], [42, 54], [32, -4, 1]]), { tone: 0.72, dir: 70, puff: 16, edge: 5 });
      p.piece(blob([[-8, 30], [48, 42], [76, 10], [84, -26], [106, -30, 1], [102, -46, 1], [60, -44, 1], [50, 2], [-6, -8]]), { tone: 0.9, dir: 30, puff: 10, edge: 5 });
      p.piece(blob([[2, 98], [46, 104], [84, 138], [96, 128], [62, 82], [8, 72]]), { tone: 0.9, dir: 30, puff: 6, edge: 5 });
      p.piece(blob([[-42, 116], [-60, 150], [-92, 178, 1], [-52, 186], [-56, 246, 1], [-20, 206], [20, 208], [56, 250, 1], [46, 186], [80, 164, 1], [44, 142], [30, 112], [-6, 102]]), { tone: 0.95, dir: 20, puff: 18, edge: 6 });
      p.cut(oval(14, 168, 13, 11), { tone: 0 }); p.cut(oval(18, 170, 4.5), { tone: 1 }); p.line(open([[-2, 130], [18, 124], [40, 138]]), 6, 0); p.line(open([[2, 190], [28, 180]]), 7, 0);
    } } } }),
  });
})();
