/* The people Days 1 and 2 bring on: Katerina, Lise, the captain, the boys, and two who exist only in Ivan's poem. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, womanRig, peasant, gentleman, monkRig: monk, held, heldB, BIGHEAD } = KT;
  const { coatRig, robeRig, armPart, forePart } = KT.RIG;
  const open = (pts, k) => blob(pts, true, k), W = '#fff', K = '#000';
  const prop = (box, draw) => ({ box, draw });

  Object.assign(PROPS, {
    /* "a little round folding looking-glass" (III.9) */
    glassRound: prop([-34, -60, 68, 84], p => { p.piece(rect(-4, -22, 8, 30), { tone: 0.9, dir: 90, edge: 1.6 }); p.piece(oval(0, -34, 26), { tone: 1, dir: 45, puff: 8, edge: 2.4 }); p.piece(oval(0, -34, 19), { tone: 0.55, dir: 58, edge: 1.8 }); p.line(open([[-10, -28], [4, -20]]), 2, 1, 40); p.line(open([[-8, -38], [10, -28]]), 2, 1, 40); }),
    ticket: prop([-34, -42, 68, 52], p => { p.piece(poly([[-26, -36], [28, -32], [26, 2], [-28, -2]]), { tone: 1, dir: 4, edge: 2.4 }); p.line(open([[-19, -12], [18, -9]]), 3); p.line(open([[-19, -21], [10, -19]]), 2); for (let i = 0; i < 6; i++) p.cut(oval(-26.5 + i * 0.2, -33 + i * 6, 2.2), { tone: 0 }); p.cut(oval(20, -26, 4), { tone: 0 }); }),
    /* the end of the stole, laid on a sick woman's forehead (II.3) */
    stoleEnd: prop([-20, -96, 40, 112], p => { p.piece(blob([[-11, 10, 1], [11, 10, 1], [14, -50], [13, -86, 1], [-13, -88, 1], [-13, -50]]), { tone: 1, dir: 88, puff: 6, edge: 2.2 }); for (const y of [-14, -44, -70]) { p.cut(rect(-2, y - 9, 4, 18), { tone: 0 }); p.cut(rect(-7, y - 1, 14, 4), { tone: 0 }); } for (let i = 0; i < 6; i++) p.line(open([[-11 + i * 4.4, -86], [-11 + i * 4.4, -94]]), 1.6, 1, 90); }),
    sash: prop([-20, -92, 40, 100], p => { p.piece(blob([[-6, 6, 1], [6, 6, 1], [9, -30], [4, -82, 1], [-8, -80, 1], [-5, -30]]), { tone: 1, dir: 90, puff: 3, edge: 2.2 }); for (let i = 0; i < 6; i++) p.cut(blob([[0, -4 - i * 13, 1], [4, -9 - i * 13], [0, -14 - i * 13, 1], [-4, -9 - i * 13]]), { tone: 0.05 }); for (let i = 0; i < 4; i++) p.line(open([[-7 + i * 3.6, -80], [-8 + i * 3.8, -89]]), 1.6, 1, 90); }),
    stone: prop([-14, -30, 28, 28], p => p.piece(blob([[-9, -16], [-4, -8], [6, -9], [10, -17], [4, -26], [-6, -25]]), { tone: 1, dir: 30, puff: 7, edge: 2 })),
    spoon: prop([-10, -46, 20, 60], p => { p.line(open([[0, 10], [0, -22]]), 3, 1, 90); p.piece(oval(0, -31, 6, 9), { tone: 1, dir: 0, puff: 3, edge: 1.6 }); }),
    letter: prop([-28, -34, 56, 44], p => { p.piece(poly([[-22, -28], [22, -25], [20, 4], [-23, 1]]), { tone: 1, dir: 0, edge: 2 }); for (let i = 0; i < 4; i++) p.line(open([[-16, -4 - i * 6], [13 - (i % 2) * 8, -2 - i * 6]]), 1.6); }),
  });

  /* ---------- children: a coat cut short, a big head ---------- */
  const child = (id, spot, hd, o = {}) => {
    const r = coatRig(id, spot || '#fff', hd, { plain: !id, leg: o.leg ?? 0.74, tone: o.tone ?? 0.55, armW: 14, torso: { shirt: false, lapel: false, extra: o.extra }, tails: { len: o.len ?? 62 }, props: o.props });
    r.parts.head = { ...r.parts.head, box: BIGHEAD, scale: o.headScale ?? 1.2 };
    return r;
  };
  const strap = p => { p.piece(blob([[-26, 122], [-16, 126], [34, 20], [26, 10]]), { tone: 1, dir: 70, edge: 2 }); };
  const satchel = p => { strap(p); p.piece(poly([[-48, 44], [-16, 48], [-14, 4], [-46, 0]]), { tone: 0.85, dir: 0, puff: 6, edge: 2.4 }); p.piece(poly([[-48, 44], [-16, 48], [-15, 28], [-47, 24]]), { tone: 0.6, dir: 90, edge: 2 }); p.cut(oval(-31, 24, 3), { tone: 0 }); };
  const kid = (o = {}) => head({ kid: 1, nose: 5, ny: 34, eye: 1.55, browW: 2.6, browTone: 0.1, browY: 64, chin: -3, ...o });
  /* "dressed in a rather shabby old overcoat, which he had monstrously outgrown. His bare arms stuck out beyond his sleeves." (IV.3) */
  const outgrown = tone => ({ box: [-34, -112, 68, 132], draw(p) {
    p.piece(blob([[-8, -16], [8, -16], [7, -66, 1], [-7, -66, 1]]), { tone: 1, dir: 6, puff: 7, edge: 2 });
    p.piece(blob([[-14, 8], [0, 15], [14, 8], [13, -28, 1], [-13, -26, 1]]), { tone, dir: 12, puff: 13, edge: 2 });
    p.line(open([[-13, -22], [13, -24]]), 2); p.piece(oval(0, 0, 3), { tone: 1 }); p.cut(oval(0, 0, 1.4), { tone: 0 });
  } });
  const patch = (x, y, s = 9) => p => { p.piece(poly([[x - s, y - s], [x + s, y - s + 2], [x + s - 1, y + s], [x - s + 1, y + s - 1]]), { tone: 0.95, dir: 45, edge: 2 }); for (const k of [-1, 0, 1]) { p.line(open([[x + k * 5, y + s + 2], [x + k * 5, y + s - 4]]), 1.4); p.line(open([[x + k * 5, y - s - 2], [x + k * 5, y - s + 4]]), 1.4); } };
  const over = (r, part, more) => { const d = r.parts[part], base = d.draw; r.parts[part] = { ...d, draw(p) { base(p); more(p); } }; return r; };
  const checks = p => { for (const x of [-9, 0, 9]) p.line(open([[x, 8], [x * 0.9, -104]]), 2, 0); for (let y = -8; y > -90; y -= 13) p.line(open([[-17, y], [17, y]]), 2, 0); };

  const freckles = p => { for (const [x, y] of [[20, 38], [26, 34], [32, 38], [24, 28], [30, 30], [16, 32], [36, 34], [20, 44], [12, 40]]) p.cut(oval(x, y, 1.5), { tone: 0 }); };
  const streaks = p => { for (const x of [18, 28, 38]) p.line(open([[x, 10], [x + 4, -30], [x + 6, -62]]), 2.4, 1, 90); };
  const cross = p => { for (const s of [-1, 1]) p.line(open([[6 + s * 13, 118], [8 + s * 7, 88], [12, 72]]), 2, 1, 90); p.piece(rect(8, 36, 8, 38), { tone: 1, dir: 90, edge: 2 }); p.piece(rect(0, 54, 24, 8), { tone: 1, dir: 0, edge: 2 }); };
  const cowl = p => { p.piece(blob([[36, 88], [30, 72], [18, 60], [8, 38], [4, 10], [0, -28], [-30, -38], [-50, -20], [-48, 40], [-38, 88], [-8, 112], [24, 106]]), { tone: 0.3, dir: 104, puff: 18, edge: 2.4, folds: g => { g.lineWidth = 5; g.strokeStyle = K; g.stroke(open([[26, 92], [-6, 78], [-22, 40], [-26, -20]])); g.strokeStyle = W; g.stroke(open([[14, 98], [-20, 80], [-36, 30]])); } }); p.line(open([[36, 86], [29, 71], [17, 58], [7, 36], [3, 8]]), 3, 1, 90); };
  const mouth = p => { p.cut(blob([[47, 22], [38, 21], [33, 15], [38, 9], [45, 11]]), { tone: 0 }); p.cut(blob([[45, 21], [39, 20], [38, 17], [45, 18.5]]), { tone: 1 }); };
  const curls = p => { for (let i = 0; i < 24; i++) { const a = 1.0 + (i % 12) * 0.31, r = i < 12 ? 1 : 0.72, x = 2 + Math.cos(a) * 38 * r, y = 54 + Math.sin(a) * 44 * r; p.piece(oval(x, y, 11, 10), { tone: 0.95, dir: a * 57, puff: 8, edge: 2 }); p.line(oval(x, y, 5, 4), 1.6); } };
  const lashes = p => { for (const [a, b] of [[38, 60], [34, 62], [29, 62]]) p.line(open([[a - 1, 55], [a + 2, b]]), 1.3); p.cut(blob([[42, 24.5], [36, 22], [41, 17.5]]), { tone: 0.2 }); };
  const BLUE = '#b7d3f3';

  Object.assign(CAST, {
    /* "exceptionally tall", "great glowing black eyes ... pale, even rather sallow, longish face" (III.10) */
    katerina: () => womanRig('ka', '#9085e9', head({ female: 1, hair: 'bun', hairTone: 0.3, nose: 10, chin: 3, eye: 1.6, browW: 3.8, browTone: 0.02, browY: 63 }), { tone: 0.6, dressSpot: 1, leg: 1.08, w: 1.02 }),
    katerinaNotes: () => { const r = CAST.katerina(); Object.assign(r.parts, held('notes', { at: [4, -28], z: 4, rot: 90, spot: '#f2c8d4' })); return r; },
    /* "her sumptuous black silk dress", "a costly cashmere shawl"; her mantle lay on the sofa (III.10) */
    grushenkaMantle: () => womanRig('gr', '#d55181', head({ female: 1, hair: 'abundant', lip: 3, chin: 1, browW: 3.6, eye: 1.3, smile: 0.7 }), { tone: 0.2, shawl: {}, w: 0.98, props: heldB('coat', { at: [2, -14], z: -3.4, scale: 0.86 }) }),
    /* "She lived with two aunts": one "a woman of little education", the other "a Moscow lady of style and consequence"; and a maid (III.10) */
    auntPlain: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'lace', hair: 'bun', hairTone: 0.7, fat: 11, nose: 8 }), { tone: 0.62, w: 1.12, leg: 0.9 }),
    auntFine: () => womanRig(null, null, head({ female: 1, old: 1, hair: 'bun', hairTone: 0.85, nose: 14, gaunt: 1, browY: 67, chin: 3 }), { tone: 0.3, w: 0.96, leg: 1.06, shawl: { tone: 0.8 } }),
    maid: () => { const r = womanRig(null, null, head({ female: 1, hat: 'lace', hair: 'bun', hairTone: 0.3, nose: 6, eye: 1.4 }), { tone: 0.4, w: 0.84, leg: 0.92, apron: 1, buttons: false }); r.parts.candle = held('candle', { at: [2, -26], z: 4.2 }).held; return r; },
    /* "a gleam of mischief in her big dark eyes"; fourteen (II.3) */
    lise: () => womanRig(null, null, head({ kid: 1, hair: 'ringlets', hairTone: 0.62, nose: 6, eye: 1.75, smile: 1, browW: 2.4, after: lashes }), { tone: 0.95, w: 0.78, leg: 0.8, headScale: 1.1, buttons: false }),
    /* "a light-blue dress with a train two yards long ... her face was so round and terribly freckled" (V.2) */
    marya: () => { const r = womanRig(null, BLUE, head({ female: 1, hair: 'bun', hairTone: 0.7, fat: 13, nose: 6, eye: 1.1, smile: 1, after: freckles }), { tone: 0.95, dressSpot: 1, w: 1.04, flounce: false });
      r.parts.train = { box: [-330, -136, 330, 110], on: 'skU', at: [0, -96], z: -1.4, spot: 1, draw(p) { p.piece(blob([[-20, -34], [-90, -62], [-190, -92], [-312, -106], [-322, -118, 1], [-180, -124], [-20, -114, 1]]), { tone: 0.95, dir: 8, puff: 16, edge: 2.4, folds: g => { g.lineWidth = 6; g.strokeStyle = K; for (const k of [0, 10, 20]) g.stroke(open([[-26, -52 - k * 2], [-150, -92 - k], [-306, -110 - k * 0.3]])); } }); for (let i = 0; i < 15; i++) p.piece(oval(-40 - i * 19, -118 + (i > 12 ? 2 : 0), 10, 6), { tone: 1, dir: 0, edge: 2 }); } }; return r; },
    miusov: () => gentleman(head({ hair: 'parted', hairTone: 0.72, beard: 'whiskers', beardTone: 0.72, nose: 12, fat: 5, browY: 67, lid: 1.2, smile: -0.7, chin: 2 }), { tone: 0.6, belly: 9 }),
    /* "a tall, thin, but still vigorous old man, with black hair streaked with gray, and a long, grave, ascetic face" (II.8) */
    superior: () => monk(head({ hair: 'long', hairTone: 0.3, beard: 'long', beardTone: 0.28, nose: 15, gaunt: 1, old: 1, after: streaks }), { tone: 0.55, leg: 1.14, extra: cross }),
    obdorsk: () => monk(head({ hair: 'none', hat: 'klobuk', beard: 'wisp', beardTone: 0.8, nose: 11, eye: 1.6, browY: 68, gaunt: 1 }), { tone: 0.5, leg: 0.86 }),
    /* Snegiryov: patched dark cotton coat, "checked trousers of an extremely light color" (IV.6) */
    snegiryov: () => { const r = gentleman(head({ hair: 'short', hairTone: 0.8, beard: 'wisp', beardTone: 0.95, nose: 12, ny: 35, eye: 1.4, gaunt: 1, old: 1, browY: 66 }), { tone: 0.5, leg: 0.84, torso: { lapel: false, extra: patch(6, 62) }, tails: { len: 70, extra: patch(-16, -36, 11) }, props: held('notes', { at: [4, -30], z: 4, rot: 90, spot: '#f2c8d4' }) });
      for (const k of ['thF', 'shF', 'thB', 'shB']) { const d = r.parts[k]; r.parts[k] = { ...d, ...(/^th/.test(k) ? { draw: p => { p.piece(blob([[-20, 14], [0, 20], [20, 14], [19, -40], [12, -108], [-12, -108], [-19, -40]]), { tone: 1, dir: 82, puff: 16, edge: 2 }); checks(p); } } : {}) }; if (/^sh/.test(k)) over(r, k, p => { p.piece(blob([[-13, 8], [0, 14], [13, 8], [13, -40], [12, -74, 1], [-13, -76, 1], [-14, -40]]), { tone: 1, dir: 82, puff: 12, edge: 2 }); for (const x of [-7, 2, 10]) p.line(open([[x, 8], [x, -74]]), 2, 0); for (let y = 0; y > -74; y -= 13) p.line(open([[-14, y], [13, y]]), 2, 0); }); } return r; },
    ilyusha: () => { const r = child('il', '#bdb5a7', kid({ hair: 'short', hairTone: 0.35, gaunt: 1, eye: 1.8, frown: 1, tone: 1 }), { tone: 0.55, leg: 0.7, len: 40, headScale: 1.24 }); r.parts.foreF = { ...r.parts.foreF, ...outgrown(0.55) }; r.parts.foreB = { ...r.parts.foreB, ...outgrown(0.42) }; return over(r, 'thF', patch(4, -84, 12)); },
    boyCap: () => child(null, null, kid({ hair: 'short', hat: 'cap', nose: 7, smile: 0.4 }), { tone: 0.62, extra: satchel, props: held('stone', { z: 4 }) }),
    boySmurov: () => child(null, null, kid({ hair: 'curls', nose: 4, smile: 0.4 }), { tone: 0.22, leg: 0.8, extra: satchel, props: heldB('stone', { z: -3.4 }) }),
    boyCurly: () => child(null, null, kid({ hair: 'fringe', hairTone: 0.35, nose: 6, smile: 0.4 }), { tone: 0.55, leg: 0.92, extra: strap }),
    /* "a boy in a red shirt"; and one of those with "high boots with creases round the ankles, such as little boys spoilt by rich fathers love to wear" (IV.3) */
    boyRed: () => { const r = child(null, null, kid({ hair: 'short', hairTone: 0.2, nose: 6, frown: 1 }), { tone: 0.8, leg: 0.76, len: 46, props: held('stone', { z: 4 }) }); for (const k of ['torso', 'tails', 'armF', 'foreF']) r.parts[k].spot = '#c23a3f'; return r; },
    boyBoots: () => { const r = child(null, null, kid({ hair: 'parted', hairTone: 0.3, nose: 5, hat: 'cap', hatTone: 0.8, smile: 0.5 }), { tone: 0.6, leg: 0.84, len: 40, extra: strap, props: held('stone', { z: 4 }) }); for (const k of ['shF', 'shB']) over(r, k, p => { p.piece(blob([[-15, -34], [14, -34], [13, -78, 1], [-13, -78, 1]]), { tone: 0.2, dir: 0, puff: 8, edge: 2.2 }); for (const y of [-56, -64, -72]) p.line(open([[-13, y], [0, y - 4], [13, y]]), 2, 1, 0); }); return r; },
    boyFat: () => child(null, null, kid({ hair: 'short', hairTone: 0.6, fat: 10, nose: 4, smile: 1 }), { tone: 0.8, leg: 0.68, extra: strap }),
    /* "a lean, middle-aged peasant, with a very long face, flaxen curls, and a long, thin, reddish beard" (VIII.2) */
    lyagavy: () => peasant(head({ hair: 'none', beard: 'long', beardTone: 0.75, nose: 13, gaunt: 1, lid: 5, chin: 5, after: p => { curls(p); mouth(p); } }), { tone: 0.75, len: 60 }),
    /* the women at the portico */
    pilgrim: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hair: 'none', nose: 8, gaunt: 1 }), { tone: 0.5, w: 0.84, flounce: false, buttons: false }),
    pilgrimOld: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'kerchief', hatTone: 0.45, hair: 'none', nose: 12, chin: 2 }), { tone: 0.66, w: 0.82, leg: 0.86, flounce: false, buttons: false, props: held('stick', { at: [2, -16], z: 3 }) }),
    /* "by no means old but very thin and wasted, with a face not merely sunburnt but almost blackened by exposure"; she carries her dead boy's "little embroidered sash" (II.3) */
    mourner: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.42, hair: 'none', nose: 10, gaunt: 1, smile: -0.8, tone: 0.55 }), { tone: 0.42, w: 0.78, flounce: false, buttons: false, props: held('sash', { at: [2, -20], z: 4 }) }),
    liseNote: () => { const r = CAST.lise(); Object.assign(r.parts, held('letter', { at: [4, -26], z: 4, scale: 0.8 })); return r; },
    fyodorBottle: () => coatRig('fy', '#e66767', 'fyodor', { belly: 24, armW: 18, headX: 10, leg: 0.88, props: held('bottle', { at: [4, -22], z: 4, rot: -90, scale: 1.25 }) }),
    crazed: () => womanRig(null, null, head({ female: 1, hair: 'long', hairTone: 0.55, nose: 9, gaunt: 1, eye: 1.6, browY: 67, after: mouth }), { tone: 0.8, w: 0.82, flounce: false, buttons: false }),
    zosimaStole: () => { const r = CAST.zosima(); Object.assign(r.parts, held('stoleEnd', { at: [0, -18], z: 4 })); r.parts.stole = { box: [-30, -30, 70, 170], on: 'torso', at: [0, 0], z: 1.8, draw(p) { p.piece(blob([[-12, 128, 1], [2, 132, 1], [20, 84], [24, 0, 1], [6, -4, 1], [4, 80]]), { tone: 1, dir: 88, puff: 6, edge: 2.2 }); for (const y of [20, 56, 90]) { p.cut(rect(11 - (y > 80 ? 4 : 0), y - 9, 4, 18), { tone: 0 }); p.cut(rect(6 - (y > 80 ? 4 : 0), y, 14, 4), { tone: 0 }); } } }; return r; },
    /* the same people with something in their hands */
    fyodorBandage: () => coatRig('fy', '#e66767', 'fyodor', { belly: 24, armW: 18, headX: 10, leg: 0.88, tone: 0.8, head: { bandage: true }, props: { bandage: { ...CAST.fyodorGown().parts.bandage, spot: '#c23a3f' }, ...held('glassRound', { at: [2, -22], z: 4 }) } }),
    fyodorGlass: () => coatRig('fy', '#e66767', 'fyodor', { belly: 24, armW: 18, headX: 10, leg: 0.88, props: held('glass', { at: [6, -24], z: 4 }) }),
    dmitriGlass: () => coatRig('dm', '#d95926', 'dmitri', { armW: 18, tails: { pocket: true }, props: held('glass', { at: [4, -26], z: 4 }) }),
    ivanTicket: () => coatRig('iv', '#3987e5', 'ivan', { armW: 16, low: 12, lowB: -4, props: held('ticket', { at: [4, -28], z: 4, rot: 180, spot: '#ffd98a' }) }),
    smerdyakovNapkin: () => { const r = CAST.smerdyakov(); Object.assign(r.parts, heldB('towel', { at: [4, 0], z: -4.2, scale: 0.8 })); return r; },
    smerdyakovGuitar: () => { const r = CAST.smerdyakov(); r.parts.guitar = { box: [-70, -50, 220, 110], on: 'torso', at: [4, 34], z: 2, rot: 14, draw(p) {
      p.piece(poly([[32, -6], [128, -4], [128, 6], [32, 8]]), { tone: 0.5, dir: 0, edge: 2 }); p.piece(poly([[126, -8], [144, -6], [144, 9], [126, 10]]), { tone: 0.8, dir: 90, edge: 2 });
      p.piece(blob([[-58, 0], [-50, 32], [-18, 36], [4, 24], [26, 30], [44, 16], [46, -14], [26, -28], [4, -22], [-18, -36], [-50, -32]]), { tone: 0.95, dir: 0, puff: 12, edge: 2.6 }); p.cut(oval(10, 0, 12), { tone: 0 }); p.piece(rect(-38, -13, 6, 27), { tone: 0.2, dir: 90, edge: 1.6 });
      for (const y of [-4, 0, 4]) p.line(open([[-34, y], [126, y * 0.8 + 1]]), 1.2, 0.02); for (let x = 48; x < 124; x += 12) p.line(open([[x, -5], [x, 7]]), 1.6, 1, 90); } }; return r; },
    /* Ivan's poem: "tall and erect, with a withered face and sunken eyes ... his coarse, old, monk's cassock", and his Prisoner (V.5) */
    inquisitor: () => monk(head({ hair: 'none', nose: 17, hook: 0.7, gaunt: 1, old: 1, chin: 5, eye: 1.2, frown: 1, browTone: 0.95, browW: 5, after: cowl }), { tone: 0.42, leg: 1.2, props: held('lantern', { spot: '#ffc766', z: 4 }) }),
    prisoner: () => monk(head({ hair: 'long', hairTone: 0.4, beard: 'full', beardTone: 0.4, nose: 11, lid: 1.6, browW: 2.8, tone: 1 }), { tone: 0.95, leg: 1.06, belt: false }),
  });
  Object.assign(KT, { childRig: child, kidHead: kid, over, checks, patch, satchel });
})();
