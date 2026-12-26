/* People added when every book was checked step by step: those who had been left out, and what someone wears or holds at one moment. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, womanRig, peasant, gentleman, held, heldB, childRig: child, kidHead: kid, over } = KT;
  const { coatRig, armPart, forePart } = KT.RIG;
  const open = (pts, k) => blob(pts, true, k);
  const prop = (box, draw) => ({ box, draw });
  const ORANGE = '#d95926', RED = '#c62f2f', dm = (o = {}) => coatRig('dm', ORANGE, 'dmitri', { armW: 18, tails: { pocket: true }, ...o });
  const give = (r, ...more) => { Object.assign(r.parts, ...more); return r; };

  Object.assign(PROPS, {
    /* "Mitya brought a pail of water from the passage" (VIII.2) */
    pail: prop([-36, -82, 72, 100], p => { p.line(open([[-24, -34], [-20, -6], [0, 6], [20, -6], [24, -34]]), 3.4, 0.9, 30); p.piece(poly([[-26, -32], [26, -32], [20, -76], [-20, -76]]), { tone: 0.75, dir: 90, puff: 12, edge: 2.4 }); for (const y of [-42, -64]) p.line(open([[-24, y], [0, y - 3], [24, y]]), 3, 1, 0); p.piece(oval(0, -32, 26, 6), { tone: 0.2, dir: 0, edge: 2.2 }); }),
    /* "Pyotr Ilyitch held the jug and poured out the water" (VIII.5) */
    jug: prop([-34, -50, 76, 84], p => { p.piece(blob([[-14, 26, 1], [-10, 10], [-22, -10], [-20, -38], [18, -38], [20, -10], [10, 10], [18, 28, 1]]), { tone: 1, dir: 0, puff: 12, edge: 2.4 }); p.line(open([[12, 14], [32, 6], [30, -18], [18, -22]]), 5, 1, 40); }),
    /* bottles in straw, for the cart */
    crate: prop([-52, -40, 108, 88], p => { for (const x of [-30, -12, 6, 24]) { p.piece(rect(x - 4, 4, 8, 34), { tone: 0.45, dir: 90, edge: 1.8 }); p.piece(rect(x - 5, 30, 10, 9), { tone: 1, dir: 0, edge: 1.4 }); } p.piece(rect(-44, -34, 88, 44), { tone: 0.75, dir: 0, puff: 3, edge: 2.4 }); for (const y of [-20, -6]) p.line(open([[-44, y], [44, y]]), 2.4); for (const x of [-38, 38]) p.piece(rect(x - 5, -34, 10, 44), { tone: 0.9, dir: 90, edge: 1.8 }); }),
    /* a driver’s whip: it points where the arm points, and the lash hangs from it */
    whipLong: prop([-120, -200, 170, 230], p => { p.piece(poly([[-3.4, 18], [3.4, 18], [2, -112], [-2, -112]]), { tone: 1, dir: 90, puff: 2, edge: 1.6 }); p.line(open([[0, -110], [-6, -140], [-34, -160], [-66, -140], [-96, -150]]), 3, 1, 0); }),
    /* what a peasant wears when he is made a constable: "the men with metal plates" (IX.3) */
    badge: prop([-20, -22, 40, 44], p => { p.piece(oval(0, 0, 13, 15), { tone: 1, dir: 30, puff: 4, edge: 2.4 }); p.line(oval(0, 0, 8, 9.6), 1.4, 0.2, 0); p.line(open([[0, -6], [0, 7]]), 2, 0.1, 90); }),
    /* "the Jewish band with fiddles and zithers" (VIII.8) */
    fiddle: prop([-8, -18, 90, 36], p => { p.piece(blob([[0, 0], [2, -9], [11, -12], [17, -7], [24, -10], [34, -8], [38, 0], [34, 8], [24, 10], [17, 7], [11, 12], [2, 9]]), { tone: 0.62, dir: 0, puff: 5, edge: 2.2 }); p.piece(rect(36, -2.6, 32, 5.2), { tone: 0.25, dir: 0, edge: 1.6 }); p.piece(oval(71, 1, 5), { tone: 0.7, dir: 20, edge: 1.8 }); for (const y of [-1.6, 1.6]) p.line(open([[8, y], [66, y]]), 1, 1, 0); p.piece(rect(25, -5, 2.4, 10), { tone: 1, dir: 90, edge: 1 }); }),
    bow: prop([-16, -26, 110, 20], p => { p.line(open([[-10, -18], [30, -21], [88, -17]]), 2.6, 0.9, 0); p.line(open([[-6, -13], [86, -13]]), 1.4, 1, 0); }),
    zither: prop([-46, -14, 96, 36], p => { p.piece(poly([[-40, -8], [40, -8], [30, 14], [-22, 14]]), { tone: 0.8, dir: 0, puff: 3, edge: 2.4 }); for (let i = 0; i < 6; i++) p.line(open([[-32 + i * 2.4, -4 + i * 3], [35 - i * 1.4, -4 + i * 3]]), 1, 0.05, 0); }),
    /* "he held the bullet in two fingers in front of the candle" */
    bullet: prop([-12, -12, 24, 24], p => { p.piece(oval(0, 0, 7), { tone: 1, dir: 20, puff: 4, edge: 1.6 }); }),
  });
  /* an overcoat put on over everything: "went quietly to the bench, took up his overcoat, put it on without a word" (VIII.2) */
  const overcoat = (spot, tone = 0.62) => ({ box: [-80, -152, 172, 296], on: 'torso', at: [0, 0], z: 3.7, spot, draw(p) {
    p.piece(blob([[-32, 128], [4, 134], [30, 118], [44, 76], [48, 12], [58, -50], [66, -132, 1], [20, -144], [-22, -140], [-56, -136, 1], [-58, -50], [-50, 26], [-46, 88]]), { tone, dir: 84, puff: 24, edge: 2.4, folds: g => { for (const [a, b, c] of [[-22, -40, '#000'], [2, -4, '#fff'], [20, 24, '#000'], [36, 48, '#fff']]) { g.strokeStyle = c; g.lineWidth = 7; g.stroke(open([[a, 118], [(a + b) / 2, 10], [b, -132]])); } } });
    p.line(open([[14, 126], [22, 60], [22, -134]]), 2.6); for (const y of [92, 58, 24]) p.piece(oval(30, y, 3.4), { tone: 1, edge: 1.6 });
    p.piece(blob([[-30, 124], [-34, 142, 1], [-10, 150], [16, 142], [26, 122, 1], [10, 112], [-12, 114]]), { tone: tone * 0.7, dir: 10, puff: 8, edge: 2.2 }); // the collar turned up
    p.piece(blob([[-34, 104], [-44, 40], [-40, -16], [-22, -22], [-10, 30], [-14, 96]]), { tone: tone * 1.15, dir: 88, puff: 14, edge: 2.4 }); p.line(open([[-40, 2], [-26, -4], [-14, 0]]), 2.4);
  } });
  /* a flat case held open: two long pistols on dark velvet */
  const pistolCase = (o = {}) => ({ box: [-62, -30, 124, 74], at: [14, -14], z: 4.6, rot: 90, draw(p) {
    p.piece(poly([[-54, 4], [54, 4], [50, 38], [-50, 38]]), { tone: 0.5, dir: 0, puff: 3, edge: 2.4 }); p.piece(rect(-56, -14, 112, 20), { tone: 0.75, dir: 0, puff: 4, edge: 2.4 }); p.piece(rect(-46, 10, 92, 24), { tone: 0.08, dir: 0, edge: 1.4 });
    for (const [y, m] of [[27, 1], [16, -1]]) { p.piece(poly([[-8 * m, y - 2], [36 * m, y - 2], [36 * m, y + 2], [-8 * m, y + 2]]), { tone: 1, dir: 0, edge: 1 }); p.piece(blob([[-6 * m, y + 3, 1], [-24 * m, y + 1], [-34 * m, y - 6], [-26 * m, y - 7], [-8 * m, y - 3, 1]]), { tone: 0.7, dir: 30, edge: 1 }); }
  }, ...o });
  const tumbler = () => ({ glass: { ...PROPS.glass, on: 'handF', at: [4, -24], z: 4, scale: 1.3 } });
  const lookAlike = (r, from) => { r.parts.head = from.parts.head; return r; };

  Object.assign(CAST, {
    /* ---------- Book VIII ---------- */
    /* "a man over six foot and of exceptional physical strength, who was closely-shaven and dressed in the European style, though his father still wore a kaftan and a beard" (VIII.1) */
    samsonovSon: () => gentleman(head({ hair: 'short', hairTone: 0.35, nose: 12, chin: 6, fat: 7, frown: 1, browW: 5 }), { tone: 0.3, leg: 1.18, belly: 8, armW: 22 }),
    /* Dmitri on that journey: round hat in his hand, an overcoat for the road, a wet rag */
    dmitriRoad: () => dm({ props: { hat: { ...PROPS.hat, on: 'handF', at: [4, -34], z: 4, rot: 172, scale: 0.9 }, rag: { ...PROPS.towel, on: 'handF', at: [2, -16], z: 4 }, pail: { ...PROPS.pail, on: 'handB', at: [2, -14], z: -5.2 }, shinel: overcoat(ORANGE) } }),
    forester: () => peasant(head({ hair: 'short', hairTone: 0.55, beard: 'full', beardTone: 0.3, nose: 15, lid: 4, frown: 1, browW: 5 }), { tone: 0.5, leg: 1.06, len: 80, props: { ...held('candle', { at: [2, -20], z: 4 }), lantern: { ...PROPS.lantern, on: 'handF', at: [2, -20], z: 4, spot: '#ffc766' } } }),
    lyagavyCoat: () => lookAlike(peasant('ivan', { tone: 0.36, len: 112, props: held('glass', { at: [2, -20], z: 4, rot: 180, scale: 1.2 }) }), CAST.lyagavy()),
    /* "an old servant of Samsonov's", whom he runs into on the square (VIII.3) */
    oldServant: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'kerchief', hatTone: 0.32, hair: 'none', nose: 12, hook: 0.3, chin: 3, eye: 1.4 }), { tone: 0.42, w: 0.92, leg: 0.88, shawl: { pattern: false, tone: 0.6 }, buttons: false, flounce: false }),
    /* "a brace of fine dueling pistols in a case", and the ten roubles he gets for them (VIII.3) */
    dmitriPistols: () => dm({ glove: true, props: { held: pistolCase({ on: 'handF' }), note: { ...PROPS.notes, on: 'handF', at: [4, -28], z: 4, rot: 90, scale: 0.7 } } }),
    perkhotinCase: () => { const r = CAST.perkhotin(); return give(r, { held: { ...PROPS.notes, on: 'handF', at: [4, -28], z: 4, rot: 90, scale: 0.7 }, case: pistolCase({ on: 'handF' }) }); },
    /* Fenya's grandmother (VIII.3) */
    matryona: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'kerchief', hatTone: 0.9, hair: 'none', nose: 13, fat: 9, chin: 2, eye: 1.3, browTone: 0.7 }), { tone: 0.42, apron: 1, w: 1.14, leg: 0.86, buttons: false, flounce: false }),
    /* behind his window: "his new striped-silk dressing-gown", and the glass of brandy (VIII.4) */
    fyodorNight: () => give(CAST.fyodorGown(), held('glass', { at: [4, -24], z: 4, scale: 1.3 })),
    /* in the kitchen, in the garden and on the fence: the pestle, "the clean white handkerchief" and what it turns into, and the blood on his hands and face (VIII.3-4) */
    dmitriWall: () => { const r = dm({ grip: true }), red = (k, z) => ({ ...r.parts[k], on: k, at: [0, 0], z, spot: RED }); return give(r, { pestle: { ...PROPS.pestle, on: 'handF', at: [2, -18], z: 3.1, rot: 78, spot: '#e2b04c' }, clean: { ...PROPS.towel, on: 'handF', at: [2, -14], z: 4, scale: 0.85 }, soaked: { ...PROPS.towel, on: 'handF', at: [2, -14], z: 4, scale: 0.85, spot: RED }, redF: red('handF', 3.26), redB: red('handB', -4.74), redFace: CAST.dmitriBlood().parts.bloodFace }); },
    /* "The old man’s head was covered with blood" (VIII.4) */
    grigoryHurt: () => give(CAST.grigory(), { redFace: CAST.dmitriBlood().parts.bloodFace }),
    /* at the wash-stand, in his shirt-sleeves: "But take off your coat" (VIII.5) */
    dmitriShirt: () => { const r = dm({ tails: { len: 16 } }), red = (k, z) => ({ ...r.parts[k], on: k, at: [0, 0], z, spot: RED }), face = CAST.dmitriBlood().parts.bloodFace; for (const k of ['F', 'B']) { Object.assign(r.parts['arm' + k], armPart({ tone: k === 'F' ? 1 : 0.7, w: 17 }), { spot: 0 }); Object.assign(r.parts['fore' + k], forePart({ tone: k === 'F' ? 1 : 0.7 }), { spot: 0 }); } return give(r, { redF: red('handF', 3.26), redB: red('handB', -4.74), redFace: face, cloth: { ...PROPS.towel, on: 'handF', at: [2, -14], z: 4 } }); },
    /* washed and dressed again: the pistol, the bullet, the two lines he writes, a glass, the notes (VIII.5) */
    dmitriDuel: () => dm({ props: { pistol: { ...PROPS.pistol, on: 'handB', at: [2, -20], z: -4.2 }, bullet: { ...PROPS.bullet, on: 'handF', at: [2, -36], z: 4, scale: 1.7 }, quill: { ...PROPS.quill, on: 'handF', at: [2, -24], z: 4 }, paper: { ...PROPS.letter, on: 'handF', at: [2, -26], z: 4 }, case: pistolCase({ on: 'handF' }), glass: { ...PROPS.glass, on: 'handF', at: [4, -24], z: 4, scale: 1.3 }, notes: { ...PROPS.notes, on: 'handF', at: [4, -30], z: 4, rot: 90 } } }),
    andreyWhip: () => give(CAST.andrey(), { held: { ...PROPS.whipLong, on: 'handF', at: [2, -14], z: 4 } }),
    /* before the inn: the roll of notes held up "before the innkeeper’s nose", five roubles for Andrey, the box of pistols (VIII.6) */
    dmitriArrives: () => dm({ props: { notes: { ...PROPS.notes, on: 'handF', at: [4, -32], z: 4, rot: 90, scale: 1.3 }, fee: { ...PROPS.notes, on: 'handB', at: [4, -28], z: -4.2, rot: 90, scale: 0.6 }, case: pistolCase({ on: 'handF' }) } }),
    /* ---------- the inn at Mokroye: each with what he drinks from, plays with or carries in (VIII.7) ---------- */
    poleInn: () => { const r = CAST.pole(); return give(r, tumbler(), { packB: { ...PROPS.pack, on: 'handB', at: [2, -26], z: -4.2 }, own: { ...PROPS.pack, on: 'handF', at: [2, -26], z: 4 } }); },
    vrubInn: () => give(CAST.vrublevsky(), tumbler()),
    kalgInn: () => give(CAST.kalganov(), tumbler(), { bottle: { ...PROPS.bottle, on: 'handF', at: [2, -22], z: 4 } }),
    maxInn: () => give(CAST.maximov(), tumbler(), { card: { ...PROPS.pack, on: 'handF', at: [2, -26], z: 4, scale: 0.7 } }),
    grushInn: () => give(CAST.grushenkaLace(), tumbler()),
    dmitriRevel: () => dm({ props: { bottle: { ...PROPS.bottle, on: 'handF', at: [2, -22], z: 4 }, notes: { ...PROPS.notes, on: 'handF', at: [4, -32], z: 4, rot: 90, scale: 1.2 }, ...tumbler() } }),
    /* "She pulled a white cambric handkerchief out of her pocket, and took it by one corner in her right hand, to wave it in the dance." (VIII.8) */
    grushRevel: () => give(CAST.grushenkaLace(), tumbler(), { hanky: { ...PROPS.hanky, on: 'handF', at: [2, -22], z: 4, scale: 1.05 } }),
    fiddler: () => peasant(head({ hair: 'short', hairTone: 0.2, beard: 'full', beardTone: 0.22, nose: 10, hat: 'cap' }), { tone: 0.34, len: 104, props: { fiddle: { ...PROPS.fiddle, on: 'torso', at: [20, 108], z: 1.5, rot: -4 }, bow: { ...PROPS.bow, on: 'handF', at: [2, -10], z: 4 } } }),
    zitherMan: () => peasant(head({ hair: 'short', hairTone: 0.6, beard: 'long', beardTone: 0.7, nose: 11, old: 1, hat: 'cap', hatTone: 0.2 }), { tone: 0.5, len: 84, props: { zither: { ...PROPS.zither, on: 'torso', at: [48, 14], z: 2.6 } } }),
    trifonInn: () => give(CAST.trifon(), { tray: { ...PROPS.tray, on: 'handF', at: [16, -16], z: 4.6, rot: -84 }, pack: { ...PROPS.pack, on: 'handF', at: [2, -28], z: 4, scale: 1.25 } }),
    /* ---------- the law (VIII.8; IX.1-9) ---------- */
    inspector: () => give(CAST.policeman(), held('lantern', { at: [2, -20], z: 4, spot: '#ffc766' })),
    platemanA: () => give(CAST.peasantA(), { badge: { ...PROPS.badge, on: 'torso', at: [16, 86], z: 1.6 } }),
    platemanB: () => give(CAST.peasantB(), { badge: { ...PROPS.badge, on: 'torso', at: [16, 86], z: 1.6 } }),
    /* "a rosy-cheeked young man in a sort of shabby hunting-jacket, with ink and paper before him" (IX.3) */
    secretary: () => gentleman(head({ hair: 'short', hairTone: 0.4, nose: 8, fat: 6, smile: 0.6 }), { tone: 0.62, tails: { len: 40 }, props: { ...held('quill', { at: [4, -26], rot: 20 }), paper: { ...PROPS.paper, on: 'handB', at: [4, -26], z: -4.2 } } }),
    /* he holds out a glass of water, and has "big rings, one with an amethyst, and another with a transparent bright yellow stone" (IX.3) */
    nelyudovGlass: () => give(CAST.nelyudov(), { glass: { ...PROPS.glass, on: 'handF', at: [4, -24], z: 4, scale: 1.3 }, paper: { ...PROPS.paper, on: 'handF', at: [4, -28], z: 4 }, ring: { box: [-8, -8, 16, 16], on: 'handF', at: [1, -13], z: 4.4, spot: '#f3cf3a', draw: p => p.piece(oval(0, 0, 4.4), { tone: 1, dir: 30, edge: 1.4 }) }, ringB: { box: [-8, -8, 16, 16], on: 'handF', at: [8, -12], z: 4.4, spot: '#a773d8', draw: p => p.piece(oval(0, 0, 3.8), { tone: 1, dir: 30, edge: 1.4 }) } }),
    /* "had just put his coat on again to go to the 'Metropolis' to play billiards" (VIII.5) */
    perkhotinNight: () => give(CAST.perkhotin(), { hat: { ...PROPS.hat, on: 'handB', at: [4, -36], z: -4.6, rot: 172 }, jug: { ...PROPS.jug, on: 'handF', at: [2, -22], z: 4 }, coat: { ...PROPS.coat, on: 'handB', at: [2, -16], z: -4.6, spot: ORANGE }, glass: { ...PROPS.glass, on: 'handF', at: [4, -24], z: 4, scale: 1.3 } }),
    /* "Perhotin's servant-boy", Misha */
    misha: () => child(null, null, kid({ hair: 'short', hairTone: 0.6, nose: 6, eye: 1.8 }), { tone: 0.5, leg: 0.86, props: { note: { ...PROPS.notes, on: 'handF', at: [4, -26], z: 4, rot: 90, scale: 0.7 } } }),
    shopman: () => peasant(head({ hair: 'parted', hairTone: 0.7, nose: 10, smile: 0.4 }), { tone: 0.9, len: 70, props: held('crate', { at: [16, -16], z: 4.6, rot: -84 }) }),
    /* with the ikon round his neck: "Let me put it on your neck myself" (VIII.3) */
    dmitriIkon: () => dm({ glove: true, props: { ikon: { ...PROPS.neckIkon, on: 'torso', at: [22, 104], z: 1.6, scale: 1.05, spot: '#f1d58a' } } }),
  });
})();
