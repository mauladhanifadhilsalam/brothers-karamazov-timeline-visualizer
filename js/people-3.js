/* The people of November: Kolya and his dog, the court, the captain's grief, and a gentleman who may not exist. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, womanRig, peasant, gentleman, monkRig: monk, held, heldB, childRig: child, kidHead: kid, over, checks } = KT;
  const { coatRig } = KT.RIG;
  const open = (pts, k) => blob(pts, true, k), W = '#fff', K = '#000';
  const prop = (box, draw) => ({ box, draw });
  const DM = '#d95926', IV = '#3987e5', SM = '#46ad46';

  Object.assign(PROPS, {
    /* "a tortoise-shell lorgnette on a black ribbon" (XI.9) */
    lorgnette: prop([-20, -40, 50, 60], p => { p.line(open([[0, 14], [2, -14]]), 3.4, 1, 90); for (const x of [-7, 11]) { p.piece(oval(x, -25, 9), { tone: 1, dir: 40, edge: 2.2 }); p.cut(oval(x, -25, 5.5), { tone: 0.5, dir: 60 }); } }),
    /* "no one had ever bought the boy a pound of nuts before" (XII.3) */
    nuts: prop([-24, -52, 48, 66], p => { p.piece(blob([[-8, 4, 1], [8, 4, 1], [6, -8], [18, -26], [14, -46], [-14, -46], [-18, -26], [-6, -8]]), { tone: 0.95, dir: 80, puff: 10, edge: 2.4 }); p.line(open([[-8, -7], [8, -7]]), 3); for (const [x, y] of [[-6, 8], [2, 11], [8, 7]]) p.piece(oval(x, y, 5), { tone: 0.6, dir: 30, puff: 3, edge: 1.6 }); }),
    /* "the old, patched, rusty-looking, stiff boots" (Epilogue, 3) */
    boot: prop([-26, -56, 58, 72], p => { p.piece(blob([[-10, 10, 1], [10, 10, 1], [11, -22], [26, -32], [30, -44, 1], [-12, -44, 1], [-12, -20]]), { tone: 0.55, dir: 88, puff: 8, edge: 2.4 }); p.piece(rect(-13, -50, 44, 7), { tone: 0.9, dir: 0, edge: 2 }); p.piece(poly([[-2, -14], [8, -15], [9, -26], [-1, -25]]), { tone: 1, dir: 45, edge: 1.8 }); }),
    bouquet: prop([-30, -26, 60, 70], p => { for (const [x, y] of [[-10, 26], [2, 32], [13, 25], [-3, 17], [9, 14], [-15, 14]]) { p.line(open([[0, -16], [x * 0.6, y - 10], [x, y]]), 2, 0.7, 90); for (let k = 0; k < 5; k++) p.piece(oval(x + Math.cos(k * 1.26) * 5, y + Math.sin(k * 1.26) * 5, 4), { tone: 1, dir: k * 60, puff: 2, edge: 1.4 }); p.cut(oval(x, y, 2.2), { tone: 0 }); } p.piece(poly([[-9, -20], [9, -20], [15, 8], [-15, 8]]), { tone: 0.9, dir: 80, edge: 2 }); }),
    bread: prop([-24, -34, 48, 40], p => { p.piece(blob([[-17, -26, 1], [-18, -10], [0, -3], [18, -10], [17, -26, 1]]), { tone: 0.75, dir: 20, puff: 8, edge: 2.2 }); for (const x of [-8, 0, 8]) p.line(open([[x - 3, -12], [x + 3, -7]]), 1.8, 1, 0); }),
    /* "a little bronze cannon ... on wheels" (X.5) */
    cannon: prop([-34, -40, 74, 50], p => { p.piece(poly([[-14, -22], [30, -12], [30, -2], [-14, -8]]), { tone: 0.9, dir: 12, puff: 5, edge: 2.2 }); p.piece(poly([[-28, -32], [6, -22], [4, -15], [-28, -26]]), { tone: 0.6, dir: 10, edge: 2 }); p.piece(oval(0, -24, 12), { tone: 0.8, dir: 0, edge: 2.2 }); for (let i = 0; i < 4; i++) { const a = i * 0.785; p.line(open([[Math.cos(a) * 11, -24 + Math.sin(a) * 11], [-Math.cos(a) * 11, -24 - Math.sin(a) * 11]]), 1.6); } }),
    pick: prop([-46, -150, 92, 180], p => { p.piece(blob([[-3, 26], [3, 26], [4, -128], [-4, -128]]), { tone: 0.8, dir: 90, puff: 3, edge: 1.8 }); p.piece(blob([[-42, -134, 1], [-20, -120], [0, -116], [20, -120], [42, -134, 1], [20, -130], [0, -128], [-20, -130]]), { tone: 1, dir: 0, puff: 3, edge: 2.2 }); }),
  });

  /* a wet towel round the head: Ivan with the devil, Mitya in the hospital (XI.9; Epilogue, 2) */
  const towel = { box: [-74, 20, 130, 90], on: 'head', at: [0, 0], z: 0.9, draw(p) {
    p.piece(blob([[-40, 56], [-34, 80], [-10, 98], [22, 95], [42, 76], [43, 60, 1], [24, 71], [0, 71], [-22, 62]]), { tone: 1, dir: 14, puff: 12, edge: 2.4 }); for (const k of [0, 8, 16]) p.line(open([[-37 + k * 0.4, 62 + k], [-8, 76 + k * 0.9], [20, 78 + k * 0.7], [40, 65 + k * 0.6]]), 1.8);
    p.piece(blob([[-34, 66], [-50, 62], [-62, 44], [-64, 26, 1], [-46, 26, 1], [-42, 46], [-32, 54]]), { tone: 1, dir: 70, puff: 6, edge: 2.2 }); p.line(open([[-46, 56], [-54, 30]]), 1.6);
  } };
  const gownCord = p => { p.piece(blob([[-37, 12], [10, 2], [48, 12], [48, 2], [10, -8], [-36, 2]]), { tone: 1, dir: 40, puff: 4, edge: 2 }); };
  const quilting = p => { for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) { const x = -30 + i * 14 + (j % 2) * 7, y = 104 - j * 17; if (x > -34 && x < 40) p.cut(blob([[x, y + 5, 1], [x + 4, y], [x, y - 5, 1], [x - 4, y]]), { tone: j % 2 ? 0.02 : 0.95 }); } };
  const specs = p => { p.line(oval(31, 50, 9, 8), 2.4, 1, 0); p.line(oval(31, 50, 11, 10), 1.5); p.line(open([[21, 51], [-6, 48]]), 2.2, 1, 0); };
  const nightcap = p => { p.piece(blob([[-40, 52], [-38, 82], [-10, 104], [24, 96], [42, 74], [40, 64, 1], [10, 72], [-16, 62], [-36, 46]]), { tone: 1, dir: 20, puff: 13, edge: 2.4 }); p.piece(blob([[-20, 98], [-52, 96], [-68, 66], [-62, 58], [-50, 78], [-28, 82]]), { tone: 0.95, dir: 50, puff: 8, edge: 2.2 }); p.piece(oval(-65, 54, 7), { tone: 1, puff: 5, edge: 2 }); };
  const greying = p => { for (const [a, b] of [[-26, 58], [-16, 70], [-4, 80]]) p.line(open([[a - 6, b - 26], [a, b], [a + 16, b + 14]]), 2.6, 1, 120); };
  const ribbon = p => { p.piece(blob([[-10, 128], [2, 130], [24, 86], [14, 82]]), { tone: 1, dir: 60, edge: 2 }); p.piece(oval(19, 78, 7), { tone: 1, dir: 45, puff: 4, edge: 2 }); p.cut(oval(19, 78, 3), { tone: 0 }); };
  const scarf = p => { p.piece(blob([[-14, 134], [6, 138], [20, 126], [16, 114], [0, 120], [-14, 118]]), { tone: 0.95, dir: 10, puff: 6, edge: 2.2 }); p.piece(blob([[4, 122], [16, 120], [24, 78], [20, 40, 1], [6, 42, 1], [8, 82]]), { tone: 0.95, dir: 82, puff: 5, edge: 2.2 }); for (const y of [104, 90, 76, 62, 50]) p.line(open([[8, y], [22, y - 2]]), 2.2); };
  const policeCoat = p => { for (const [x, y] of [[22, 104], [25, 84], [27, 64], [27, 44], [26, 24]]) p.piece(oval(x, y, 3.2), { tone: 1, dir: 0, edge: 1.4 }); p.piece(blob([[-37, 14], [0, 6], [36, 14], [36, 2], [0, -8], [-36, 2]]), { tone: 1, dir: 0, puff: 3, edge: 2 }); p.piece(poly([[-34, 108], [-14, 122], [-10, 114], [-32, 98]]), { tone: 1, dir: 30, edge: 1.8 }); p.line(open([[-4, 126], [14, 60], [26, 12]]), 4, 0.95, 60); };
  const furCollar = p => { p.piece(blob([[-26, 128], [-6, 142], [18, 136], [26, 112], [18, 96], [0, 104], [-20, 104]]), { tone: 0.75, dir: 50, puff: 12, edge: 2.4 }); for (let i = 0; i < 16; i++) { const x = -20 + (i * 11 % 40), y = 134 - (i * 7 % 28); p.line(open([[x, y], [x + 4, y - 8]]), 1.6, i % 2 ? 0 : 1, 60); } };
  const checked = r => { for (const k of ['thF', 'shF', 'thB', 'shB']) over(r, k, p => { if (/^th/.test(k)) { p.piece(blob([[-18, 14], [0, 20], [18, 14], [17, -40], [12, -108], [-12, -108], [-17, -40]]), { tone: 1, dir: 82, puff: 14, edge: 2 }); checks(p); } else { p.piece(blob([[-12, 8], [0, 14], [12, 8], [12, -40], [11, -76, 1], [-12, -78, 1], [-13, -40]]), { tone: 1, dir: 82, puff: 10, edge: 2 }); for (const x of [-7, 1, 8]) p.line(open([[x, 8], [x, -76]]), 2, 0); for (let y = 0; y > -76; y -= 13) p.line(open([[-13, y], [12, y]]), 2, 0); } }); return r; };
  const dmitri = (o = {}) => coatRig('dm', DM, 'dmitri', { armW: 18, tails: { pocket: true }, ...o });

  /* Perezvon, who is really Zhutchka: "a shaggy, grayish, smoky-looking dog" (X.3). His joints borrow the people's names. */
  const tuft = (p, x, y, i, s = 1) => p.piece(blob([[x - 6 * s, y + 5 * s], [x + 6 * s, y + 3 * s], [x - (4 + i % 3 * 2) * s, y - 15 * s, 1]]), { tone: 0.35 + (i % 5) * 0.14, dir: 70 + (i % 5) * 9, edge: 1.3 });
  const leg = { box: [-18, -92, 40, 108], draw(p) { p.piece(blob([[-13, 10], [2, 14], [13, 6], [9, -30], [6, -66], [18, -72], [16, -80, 1], [-6, -80, 1], [-8, -50]]), { tone: 0.6, dir: 88, puff: 9, edge: 2.2 }); for (let i = 0; i < 6; i++) tuft(p, -4 + (i * 7 % 12), 4 - i * 9, i, 0.7); } };
  const hind = { box: [-26, -204, 56, 224], draw(p) { p.piece(blob([[-20, 14], [6, 18], [18, -10], [8, -80], [-8, -120], [2, -172], [16, -182], [14, -196, 1], [-12, -196, 1], [-18, -130], [-14, -80]]), { tone: 0.6, dir: 88, puff: 10, edge: 2.2 }); for (let i = 0; i < 7; i++) tuft(p, -8 + (i * 7 % 16), 6 - i * 20, i, 0.8); } };
  const perezvon = () => ({ id: null, spot: '#fff', rig: 'dog', leg: 0.4, parts: {
    armB: { ...leg, on: 'torso', at: [92, 6], z: -2 }, thB: { ...hind, on: 'root', at: [-4, -4], z: -2 },
    tails: { box: [-74, -10, 88, 96], on: 'root', at: [-8, 14], z: -1, draw(p) { p.piece(blob([[6, -4], [-20, 2], [-46, 24], [-54, 56], [-44, 76, 1], [-34, 50], [-18, 28], [10, 12]]), { tone: 0.7, dir: 40, puff: 9, edge: 2.4 }); for (let i = 0; i < 12; i++) { const u = i / 11; tuft(p, 2 - u * 46, 8 + u * u * 56, i, 0.9); } } },
    torso: { box: [-34, -52, 160, 100], on: 'root', at: [0, 0], z: 0, draw(p) { p.piece(blob([[-22, 6], [-10, 28], [40, 24], [86, 34], [110, 20], [108, -16], [84, -32], [30, -20], [-12, -22]]), { tone: 0.55, dir: 12, puff: 22, edge: 2.4 }); for (let i = 0; i < 52; i++) tuft(p, -18 + (i * 37 % 124), 26 - (i * 23 % 46), i); } },
    thF: { ...hind, on: 'root', at: [4, -4], z: 1 }, armF: { ...leg, on: 'torso', at: [98, 4], z: 1 },
    head: { box: [-36, -34, 112, 90], on: 'torso', at: [106, 26], z: 2, face: 1, draw(p) {
      p.piece(blob([[-24, -14], [-26, 16], [-8, 36], [18, 34], [32, 20], [58, 14], [62, 2], [54, -8], [26, -10], [6, -26]]), { tone: 0.6, dir: 20, puff: 16, edge: 2.4 }); for (let i = 0; i < 22; i++) tuft(p, -20 + (i * 17 % 44), 30 - (i * 13 % 44), i, 0.8);
      p.piece(blob([[-16, 32], [-30, 16], [-30, -12], [-18, -18, 1], [-6, 2], [0, 28]]), { tone: 0.35, dir: 80, puff: 7, edge: 2.4 }); p.cut(poly([[-31, 2], [-23, -2], [-31, -7]]), { tone: 0 });
      p.piece(oval(59, 9, 6, 5), { tone: 0.02, edge: 1.6 }); p.cut(oval(58, 11, 1.6), { tone: 1 }); p.cut(oval(20, 18, 5.4), { tone: 0.95 }); p.line(open([[13, 19], [20, 15], [27, 19]]), 2.4); /* "blind in his right eye" (X.4) */ p.line(open([[56, -1], [38, -3], [28, -1]]), 2.6); p.piece(blob([[44, -4], [52, -5], [52, -18], [45, -19]]), { tone: 1, dir: 90, puff: 2, edge: 1.6 });
    } },
  } });

  Object.assign(PROPS, { hanky: prop([-26, -58, 52, 70], p => { p.piece(blob([[-10, 6], [10, 6], [20, -26], [16, -50, 1], [2, -40, 1], [-14, -52, 1], [-20, -24]]), { tone: 1, dir: 80, puff: 7, edge: 2.2 }); for (const x of [-10, 0, 10]) p.line(open([[x * 0.6, 2], [x * 1.4, -46]]), 2.2); for (const y of [-10, -22, -34]) p.line(open([[-17, y], [17, y]]), 2.2); }) });
  Object.assign(CAST, {
    /* Kolya: "fair, pale skin, freckled", "small, lively gray eyes", a nose "small and unmistakably turned up" (X.4) */
    kolya: () => over(child(null, null, kid({ hair: 'short', hairTone: 0.7, hat: 'cap', hatTone: 0.35, nose: 8, ny: 37, eye: 1.2, smile: 0.7, chin: 0, after: p => { for (const [x, y] of [[22, 38], [27, 34], [24, 29], [31, 37], [18, 33]]) p.cut(oval(x, y, 1.4), { tone: 0 }); } }), { tone: 0.42, leg: 0.88, len: 74, extra: furCollar }), 'torso', p => { p.piece(blob([[-26, 112], [-16, 116], [34, 14], [26, 4]]), { tone: 1, dir: 70, edge: 2 }); p.piece(poly([[-46, 40], [-14, 44], [-12, 0], [-44, -4]]), { tone: 0.85, dir: 0, puff: 6, edge: 2.4 }); }),
    kolyaCannon: () => { const r = CAST.kolya(); Object.assign(r.parts, held('cannon', { at: [6, -26], z: 4, spot: '#d9a441' })); return r; },
    perezvon,
    ilyushaBed: () => { const r = child('il', '#bdb5a7', kid({ hair: 'short', hairTone: 0.35, gaunt: 1, eye: 1.9, tone: 1 }), { tone: 1, leg: 0.7, len: 90, headScale: 1.24 }); return r; },
    snegiryovBare: () => { const r = CAST.snegiryov(); delete r.parts.held; return r; },
    snegiryovBoot: () => { const r = CAST.snegiryov(); Object.assign(r.parts, held('boot', { at: [4, -26], z: 4, rot: 170 })); return r; },
    snegiryovBread: () => { const r = CAST.snegiryov(); Object.assign(r.parts, held('bread', { at: [4, -26], z: 4 })); return r; },
    /* "muffled in his fur coat and with his cap on his head" (X.7) */
    doctorMoscow: () => gentleman(head({ hair: 'short', hairTone: 0.15, hat: 'fur', hatTone: 0.4, beard: 'whiskers', beardTone: 0.12, nose: 14, chin: 3, frown: 1, browY: 66 }), { tone: 0.62, belly: 20, leg: 1.04, torso: { shirt: false, lapel: false, extra: p => { furCollar(p); for (const y of [80, 56, 32, 8]) p.piece(oval(20, y, 3.4), { tone: 1, edge: 1.6 }); } }, tails: { len: 128 } }),
    /* "a dressing-gown and a cotton nightcap" (XI.1) */
    maximovCap: () => gentleman(head({ hair: 'fringe', old: 1, nose: 13, eye: 1.35, smile: 1, chin: -5, browY: 66, after: nightcap }), { tone: 0.95, leg: 0.82, torso: { shirt: false, extra: p => { quilting(p); gownCord(p); } }, tails: { len: 120 } }),
    fenyaCandle: () => { const r = CAST.fenya(); Object.assign(r.parts, held('candle', { at: [2, -24], z: 4, spot: '#ffd98a', rot: 180 })); return r; },
    grushenkaCards: () => { const r = CAST.grushenka(); Object.assign(r.parts, held('cards', { at: [2, -26], z: 4, rot: 180 })); return r; },
    katerinaLetter: () => { const r = CAST.katerina(); Object.assign(r.parts, held('letter', { at: [4, -28], z: 4, rot: 170 })); return r; },
    /* "All in black, she advanced modestly, almost timidly." (XII.4) */
    katerinaBlack: () => womanRig('ka', '#9085e9', head({ female: 1, hair: 'bun', hairTone: 0.3, nose: 10, chin: 3, eye: 1.6, browW: 3.8, browTone: 0.02, browY: 63 }), { tone: 0.16, sash: 0.95, dressSpot: 1, leg: 1.08, w: 1.02 }),
    katerinaBlackLetter: () => { const r = CAST.katerinaBlack(); Object.assign(r.parts, held('letter', { at: [4, -28], z: 4, rot: 170, scale: 1.25 })); return r; },
    /* Smerdyakov at Marya Kondratyevna's: "a parti-colored, wadded dressing-gown", spectacles (XI.7) */
    /* at the trial: "dressed entirely in black, with her magnificent black shawl on her shoulders" (XII.4) */
    grushenkaBlack: () => womanRig('gr', '#d55181', head({ female: 1, hair: 'abundant', lip: 3, chin: 1, browW: 3.6, eye: 1.3 }), { tone: 0.16, shawl: { tone: 0.42, pattern: true }, w: 0.95 }),
    policeman: () => gentleman(head({ hair: 'none', hat: 'cap', hatTone: 0.25, beard: 'droop', beardTone: 0.12, nose: 12, frown: 1, chin: 4 }), { tone: 0.34, belly: 6, torso: { shirt: false, lapel: false, extra: policeCoat } }),
    policemanB: () => gentleman(head({ hair: 'none', hat: 'cap', hatTone: 0.25, beard: 'whiskers', beardTone: 0.7, nose: 9, frown: 1 }), { tone: 0.34, leg: 1.06, torso: { shirt: false, lapel: false, extra: policeCoat } }),
    smerdyakovGown: () => { const r = coatRig('sm', SM, head({ hair: 'pomade', old: 1, gaunt: 1, nose: 9, chin: -4, eye: 0.8, lid: 1.2, browW: 2, smile: 0.5, after: specs }), { tone: 0.8, armW: 17, torso: { shirt: false, lapel: false, extra: p => { quilting(p); gownCord(p); } }, tails: { len: 120, extra: p => { for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) p.cut(blob([[-34 + i * 14, -6 - j * 16, 1], [-30 + i * 14, -11 - j * 16], [-34 + i * 14, -16 - j * 16, 1], [-38 + i * 14, -11 - j * 16]]), { tone: j % 2 ? 0.02 : 0.95 }); } } }); r.parts.head.box = KT.BIGHEAD; return r; },
    smerdyakovHanky: () => { const r = CAST.smerdyakovGown(); Object.assign(r.parts, held('hanky', { at: [2, -20], z: 4, spot: '#6f93d6' })); return r; },
    ivanLetter: () => coatRig('iv', IV, 'ivan', { armW: 16, low: 12, lowB: -4, props: held('letter', { at: [4, -28], z: 4, rot: 170 }) }),
    fenyaBread: () => { const r = CAST.fenya(); Object.assign(r.parts, held('bread', { at: [2, -26], z: 4, rot: 170, scale: 1.2 })); return r; },
    smerdyakovNotes: () => { const r = CAST.smerdyakovGown(); Object.assign(r.parts, held('notes', { at: [4, -30], z: 4, rot: 90, scale: 1.2, spot: '#f2c8d4' })); return r; },
    ivanNotes: () => coatRig('iv', IV, 'ivan', { armW: 16, low: 12, lowB: -4, props: held('notes', { at: [4, -30], z: 4, rot: 90, scale: 1.25, spot: '#f2c8d4' }) }),
    ivanTowel: () => coatRig('iv', IV, 'ivan', { armW: 16, low: 12, lowB: -4, props: { towel, ...held('glass', { at: [6, -24], z: 4, scale: 1.3 }) } }),
    ivanSick: () => coatRig('iv', IV, 'ivan', { armW: 16, low: 12, lowB: -4, tone: 0.95, torso: { lapel: false }, props: { towel } }),
    /* "a brownish reefer jacket", "check trousers", "a small pointed beard" (XI.9) */
    devil: () => checked(gentleman(head({ hair: 'long', hairTone: 0.22, beard: 'goatee', beardTone: 0.3, nose: 13, hook: 0.3, smile: 1, browY: 67, browW: 3.4, eye: 1.05, gaunt: 1, after: greying }), { tone: 0.5, spot: '#b58a5a', leg: 1.02, torso: { extra: scarf }, tails: { len: 34 }, props: held('lorgnette', { at: [2, -22], z: 4, rot: 180 }) })),
    /* "an awful dandy in a brand-new frock-coat ... immaculate black kid gloves" (XII.1) */
    dmitriCourt: () => dmitri({ glove: true, tone: 0.34 }),
    dmitriWard: () => dmitri({ tone: 0.95, tails: { len: 128 }, torso: { lapel: false, extra: gownCord }, props: { towel } }),
    president: () => gentleman(head({ hair: 'short', hairTone: 0.6, nose: 11, fat: 10, lid: 1.6, smile: -0.7, old: 1 }), { tone: 0.3, belly: 20, leg: 0.84, torso: { extra: ribbon } }),
    judge: () => gentleman(head({ hair: 'fringe', beard: 'full', beardTone: 0.8, nose: 14, old: 1 }), { tone: 0.3 }),
    judgeB: () => gentleman(head({ hair: 'parted', hairTone: 0.8, beard: 'whiskers', beardTone: 0.8, nose: 10, after: specs }), { tone: 0.3 }),
    /* "a tall, spare man, with long thin legs", eyes "set remarkably close together", "something strikingly birdlike" (XII.1) */
    fetyukovich: () => gentleman(head({ hair: 'parted', hairTone: 0.35, nose: 21, hook: 0.35, chin: -2, gaunt: 1, eye: 0.7, lip: -1, smile: 0.5, browW: 2.2 }), { tone: 0.28, leg: 1.28, armW: 13 }),
    /* "a gray and bald old man of seventy, of middle height and sturdy build" (XII.3) */
    herzenstube: () => gentleman(head({ hair: 'fringe', hairTone: 0.95, beard: 'whiskers', beardTone: 0.95, nose: 12, fat: 6, old: 1, smile: 0.8, eye: 1.1, after: specs }), { tone: 0.5, belly: 16, leg: 0.92, props: heldB('stick', { scale: 0.8, z: -4.2 }) }),
    /* "the poor child in the yard, without boots on his feet" (XII.3) */
    boyMitya: () => { const r = child(null, null, kid({ hair: 'short', hairTone: 0.14, nose: 6, eye: 1.8, browW: 4, smile: 1 }), { tone: 1, leg: 0.62, len: 34, props: held('nuts', { at: [2, -22], z: 4, rot: 180, scale: 1.3 }) });
      for (const k of ['shF', 'shB']) r.parts[k] = { ...r.parts[k], box: [-22, -110, 62, 124], draw(p) { p.piece(blob([[-12, 8], [-13, -30], [-8, -78], [-9, -98], [2, -106], [30, -106], [34, -100], [14, -90], [9, -70], [13, -30], [13, 8]]), { tone: 1, dir: 4, puff: 9, edge: 2 }); for (const x of [20, 25, 30]) p.line(open([[x, -105], [x - 1, -99]]), 1.4); } }; return r; },
    foreman: () => gentleman(head({ hair: 'parted', hairTone: 0.6, nose: 8, eye: 1.2, browY: 66 }), { tone: 0.5, leg: 0.96, props: held('paper', { at: [2, -26], z: 4, rot: 170 }) }),
    usher: () => gentleman(head({ hair: 'short', hairTone: 0.5, beard: 'whiskers', beardTone: 0.5, nose: 12, frown: 1 }), { tone: 0.4, leg: 1.04, torso: { lapel: false, extra: p => { for (const y of [112, 92, 72, 52, 32, 12]) p.piece(oval(18, y, 3.4), { tone: 1, puff: 2, edge: 1.4 }); } } }),
    priest: () => monk(head({ hair: 'long', hairTone: 0.6, beard: 'full', beardTone: 0.6, nose: 11, fat: 5 }), { tone: 0.95, extra: p => { p.piece(rect(8, 36, 8, 38), { tone: 0.02, dir: 90, edge: 2 }); p.piece(rect(0, 54, 24, 8), { tone: 0.02, dir: 0, edge: 2 }); } }),
    miner: () => peasant(head({ hair: 'short', hairTone: 0.4, beard: 'full', beardTone: 0.45, nose: 13, gaunt: 1 }), { tone: 0.7, len: 60, props: held('pick', { at: [2, -16], z: 3 }) }),
    minerB: () => peasant(head({ hair: 'long', hairTone: 0.7, beard: 'long', beardTone: 0.75, nose: 15, old: 1, gaunt: 1 }), { tone: 0.55, len: 60, leg: 1.04, props: held('lantern', { spot: '#ffc766', z: 4 }) }),
    /* "His long fair beard was all white with frost." (X.3) */
    peasantFrost: () => peasant(head({ hair: 'none', hat: 'fur', beard: 'long', beardTone: 1, nose: 13, smile: 1, browTone: 0.95 }), { tone: 0.75, leg: 1.1, len: 124 }),
    singer: () => peasant(head({ hair: 'wild', hairTone: 0.6, beard: 'full', beardTone: 0.6, nose: 14, lid: 3 }), { tone: 0.7, leg: 0.82, len: 90 }),
  });
  for (const k of ['peasantFrost', 'doctorMoscow']) { const base = CAST[k]; CAST[k] = () => { const r = base(); r.parts.head.box = KT.BIGHEAD; return r; }; }
  Object.assign(KT, { headTowel: towel, dmitriRig: dmitri });
})();
