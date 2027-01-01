/* The stages of Fyodor's stories (II.2), and of the hell he waits for (I.4). Each story has its own little theatre, and each of them is carried off again. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, seeded } = KT;
  const { open, boards, folds, icon, FL, FULL, put, bottle, paper, window_, door, table, sofa, picture, mirror, eagle, frontFloor, armchair, chair, turning } = KT.KIT, F = KT.FRONT;
  const L = (p, pts, w = 0.06, tone = 1, dir = 0) => p.line(open(pts), w, tone, dir);
  const bold = (p, pts, w, tone = 1) => { L(p, pts, w + 0.1, 0); L(p, pts, w, tone); };
  const tongue = (p, x, y, s, lean = 0) => { const B = (k, dy) => blob([[x - 0.34 * s * k, y, 1], [x - 0.38 * s * k, y + (0.42 * k + dy) * s], [x - 0.08 * s * k + lean * 0.4, y + (0.66 * k + dy) * s], [x - 0.16 * s * k + lean, y + (1.06 * k + dy) * s, 1], [x + 0.24 * s * k + lean * 0.5, y + (0.6 * k + dy) * s], [x + 0.36 * s * k, y + (0.26 * k + dy) * s], [x + 0.32 * s * k, y, 1]]); p.piece(B(1, 0), { tone: 0.5, dir: 90, puff: 0.1 * s, edge: 0.05 }); p.piece(B(0.62, 0.03), { tone: 1, dir: 90, edge: 0.05 }); };
  const column = (p, x, y0, y1, w = 0.6) => { p.piece(rect(x - w / 2, y0, w, y1 - y0), { tone: 0.95, dir: 90, puff: w * 0.4, edge: 0.06 }); for (const u of [-0.22, 0, 0.22]) L(p, [[x + u * w, y0 + 0.5], [x + u * w, y1 - 0.5]], 0.035, 0.05, 90); for (const y of [y0, y1 - 0.34]) p.piece(rect(x - w * 0.78, y, w * 1.56, 0.34), { tone: 1, dir: 0, puff: 0.1, edge: 0.06 }); };

  /* ---------- "be our Napravnik"; "Your wife is a ticklish lady" ---------- */
  /* somebody in an orchestra, seen from the side */
  function player(p, x, y, s, what, tone = 0.2) {
    const q = (u, v, k) => [x + u * s, y + v * s, k], B = a => blob(a.map(z => q(...z))), l = (a, w, t = 1) => { const c = a.map(z => q(...z).slice(0, 2)); L(p, c, (w + 0.05) * s, 0); L(p, c, w * s, t); };
    if (what === 'bass') { p.piece(B([[0.5, -1.6, 1], [0.34, -0.6], [0.62, -0.1], [0.46, 0.5], [0.86, 0.9], [1.26, 0.5], [1.1, -0.1], [1.38, -0.6], [1.22, -1.6, 1]]), { tone: 0.6, dir: 90, puff: 0.2 * s, edge: 0.05 }); l([[0.86, 0.8], [0.9, 2.5]], 0.09, 0.5); p.piece(oval(...q(0.92, 2.56).slice(0, 2), 0.14 * s), { tone: 0.8, edge: 0.05 }); }
    p.piece(B([[-0.66, -1.9, 1], [-0.7, -0.5], [-0.5, 0.02], [-0.06, 0.2], [0.34, 0.02], [0.5, -0.5], [0.5, -1.9, 1]]), { tone, dir: 82, puff: 0.22 * s, edge: 0.06 }); p.piece(B([[0.16, 0.12, 1], [0.38, -0.02], [0.44, -0.6], [0.3, -0.7, 1]]), { tone: 1, dir: 90, edge: 0.04 });
    p.piece(B([[-0.3, 0.1], [-0.42, 0.56], [-0.3, 0.94], [0.04, 1.06], [0.3, 0.92], [0.34, 0.72], [0.52, 0.52, 1], [0.34, 0.46], [0.34, 0.26], [0.14, 0.1]]), { tone: 0.95, dir: 20, puff: 0.14 * s, edge: 0.05 }); p.piece(B([[-0.38, 0.3], [-0.5, 0.66], [-0.34, 1.02], [0.04, 1.16], [0.32, 0.98], [0.02, 0.86], [-0.16, 0.6], [-0.2, 0.3]]), { tone: what === 'horn' ? 0.9 : 0.2, dir: 40, puff: 0.1 * s, edge: 0.05 }); p.cut(oval(...q(0.24, 0.66).slice(0, 2), 0.05 * s, 0.04 * s), { tone: 0 });
    if (what === 'violin') { p.piece(B([[0.1, 0.04], [0.42, 0.2], [0.72, 0.12], [1.0, 0.24], [1.02, 0.02], [0.72, -0.08], [0.4, -0.1]]), { tone: 0.7, dir: 10, puff: 0.06, edge: 0.05 }); l([[0.9, 0.12], [1.5, 0.3]], 0.05, 0.6); l([[0.5, -0.5], [0.96, 0.86]], 0.035); }
    if (what === 'horn') { p.line(oval(...q(0.72, 0.02).slice(0, 2), 0.28 * s), 0.16 * s, 0); p.line(oval(...q(0.72, 0.02).slice(0, 2), 0.28 * s), 0.1 * s, 1); l([[0.46, 0.38], [0.56, 0.24]], 0.07); p.piece(B([[0.9, -0.16], [1.3, -0.5, 1], [0.72, -0.74, 1], [0.74, -0.24]]), { tone: 1, dir: 40, puff: 0.1, edge: 0.05 }); }
    if (what === 'bass') l([[0.3, -0.5], [1.5, -0.34]], 0.04);
    if (what === 'flute') { l([[0.3, 0.44], [1.3, 0.3]], 0.07); for (const u of [0.7, 0.9, 1.1]) p.cut(oval(...q(u, 0.38).slice(0, 2), 0.025 * s), { tone: 0 }); }
  }
  F.office = ['ofwall', 'ofdark', 'ofleaf', 'ofdesk']; F.salonB = ['sawall', 'sasofa', 'sapalm'];
  function police() {
    const f = [], r = seeded(71);
    f.push(put(-7.7, [7.4, -0.1, 5.4, 7.2], p => p.piece(rect(7.4, -0.1, 5.4, 7), { tone: 0.05, dir: 90 }), { id: 'ofdark' }));
    f.push(put(-6.8, FULL, p => {
      paper(p, -13, 0, 26, 12.4, { tone: 0.42, motif: 'stripe', dado: 1.7, step: 0.92 });
      p.piece(rect(8.3, 0, 2.7, 5.8), { tone: 0.85, dir: 90, puff: 0.14, edge: 0.07 }); p.hole(rect(8.7, 0, 1.9, 5.3));
      eagle(p, 2.5, 7.2, 1.35, 1); picture(p, 5.6, 5.4, 1.9, 2.5, 1);
      p.piece(rect(-11.6, 2.2, 4.4, 0.2), { tone: 0.9, dir: 0, edge: 0.05 }); p.piece(rect(-11.6, 4.5, 4.4, 0.2), { tone: 0.9, dir: 0, edge: 0.05 }); p.piece(rect(-11.6, 6.8, 4.4, 0.2), { tone: 0.9, dir: 0, edge: 0.05 }); // bundles of files
      for (const y of [2.4, 4.7]) for (let x = -11.4; x < -7.7;) { const w = 0.34 + r() * 0.4, h = 1.2 + r() * 0.6; p.piece(rect(x, y, w, h), { tone: 0.5 + r() * 0.5, dir: 90, puff: 0.06, edge: 0.05 }); L(p, [[x, y + h * 0.5], [x + w, y + h * 0.5]], 0.06, 0.05); x += w + 0.06; }
    }, { id: 'ofwall' }));
    f.push(put(-6.5, [8.6, 0, 2.1, 5.4], p => door(p, 8.72, 0, 1.86, 5.25, { tone: 0.66 }), { id: 'ofleaf', hinge: 10.58 }));
    f.push(put(-5.1, [3.7, 0, 4.4, 4.9], p => { table(p, 5.9, 0, 3.2, 2.15, { tone: 0.5 }); for (let i = 0; i < 7; i++) { const a = (r() - 0.5) * 0.06, y = 2.2 + i * 0.1; p.piece(poly([[4.7 + a, y], [5.8 + a, y], [5.82 + a, y + 0.09], [4.72 + a, y + 0.09]]), { tone: 1, dir: 0, edge: 0.03 }); } p.piece(blob([[6.3, 2.2, 1], [6.34, 2.6], [6.66, 2.6], [6.7, 2.2, 1]]), { tone: 0.15, edge: 0.05 }); L(p, [[6.5, 2.5], [6.9, 3.5]], 0.05); p.piece(rect(7.0, 2.2, 0.3, 0.9), { tone: 1, dir: 90, edge: 0.05 }); }, { id: 'ofdesk' }));
    /* "what we need for the harmony of our undertaking is some one of that sort": for a moment it is a concert */
    f.push(put(-6.2, [-12, 0, 24, 11.6], p => { p.piece(rect(-12, 0, 24, 11.4), { tone: 0.12, dir: 90 }); for (const [a, b] of [[-12, -7.4], [7.4, 12]]) folds(p, a, b, 0, 11.4, 8, { tone: 0.85, r: seeded(a + 30) }); for (let i = 0; i < 15; i++) { const x = -5.6 + i * 0.8, h = 4.4 + Math.abs(i - 7) * 0.42; p.piece(rect(x, 4.4, 0.6, h), { tone: 1, dir: 90, puff: 0.2, edge: 0.05 }); p.cut(blob([[x + 0.16, 4.9, 1], [x + 0.3, 5.5], [x + 0.44, 4.9, 1]]), { tone: 0 }); } p.piece(rect(-6.2, 3.9, 12.4, 0.5), { tone: 0.9, dir: 0, puff: 0.14, edge: 0.06 }); }, { id: 'coback', from: 'down' }));
    f.push(put(-5.7, [-11.4, 0, 12.2, 6.4], p => { const K = ['horn', 'flute', 'horn', 'bass', 'violin', 'flute']; K.forEach((k, i) => player(p, -10.3 + i * 1.95, 3.1, 1.12, k, 0.24)); p.piece(rect(-11.4, 0, 12.2, 1.5), { tone: 0.5, dir: 0, puff: 0.2, edge: 0.06 }); }, { id: 'coplayB', from: 'down', jog: { rate: 2.4, up: 0.07, tip: 0.01, phase: 1 } }));
    f.push(put(-5.25, [-11.6, 0, 11.8, 5], p => { const K = ['bass', 'violin', 'violin', 'flute', 'violin']; K.forEach((k, i) => player(p, -10.6 + i * 2.1, 1.7, 1.12, k, 0.16)); }, { id: 'coplayA', from: 'down', jog: { rate: 2.4, up: 0.08, tip: 0.012 } }));
    f.push(put(-3.4, [0.9, -0.1, 3.8, 1.0], p => { p.piece(poly([[1.1, 0], [4.5, 0], [4.3, 0.72], [1.3, 0.72]]), { tone: 0.8, dir: 0, puff: 0.12, edge: 0.07 }); p.piece(rect(1.2, 0.62, 3.2, 0.16), { tone: 1, dir: 0, edge: 0.05 }); }, { id: 'copod', from: 'down' }));
    f.push(put(-3.9, [-0.9, 0, 2.2, 3.9], p => { bold(p, [[0.1, 0.1], [0.1, 2.5]], 0.08); for (const m of [-1, 1]) bold(p, [[0.1, 0.5], [0.1 + m * 0.5, 0.06]], 0.06); p.piece(poly([[-0.7, 2.5], [0.9, 2.3], [1.0, 3.5], [-0.5, 3.7]]), { tone: 1, dir: 4, edge: 0.06 }); for (let i = 0; i < 4; i++) L(p, [[-0.5, 2.72 + i * 0.22], [0.84, 2.56 + i * 0.22]], 0.03, 0); for (let i = 0; i < 6; i++) p.cut(oval(-0.3 + i * 0.2, 2.78 + (i * 7 % 4) * 0.19, 0.06, 0.045), { tone: 0 }); }, { id: 'costand', from: 'down' }));
    /* "it ruined our business!" */
    const deed = (id, m) => f.push(put(-4.95 + m * 0.02, [-7.6, 4.6, 4.2, 9], p => { const cut = [[-5.5, 9.2], [-5.3, 8.5], [-5.7, 7.9], [-5.3, 7.2], [-5.7, 6.5], [-5.4, 5.9], [-5.6, 5.2]], side = m < 0 ? [[-7.2, 5.2], [-7.2, 9.2]] : [[-3.9, 5.2], [-3.9, 9.2]], x0 = m < 0 ? -6.95 : -5.1, x1 = m < 0 ? -5.95 : -4.15; L(p, [[m < 0 ? -6.9 : -4.2, 9.2], [m < 0 ? -6.9 : -4.2, 13.4]], 0.05, 0.9, 90); p.piece(poly([...cut, ...side]), { tone: 1, dir: 0, edge: 0.07 }); for (let i = 0; i < 7; i++) L(p, [[x0, 8.5 - i * 0.34], [x1 - (i % 3) * 0.16, 8.5 - i * 0.34]], 0.05, 0); if (m < 0) L(p, [[-6.9, 5.7], [-6.6, 6.0], [-6.5, 5.6], [-6.1, 5.9]], 0.05, 0); else { p.piece(oval(-4.5, 5.8, 0.34), { tone: 0.3, puff: 0.1, edge: 0.06 }); L(p, [[-4.62, 5.8], [-4.38, 5.8]], 0.05); } }, { id, from: 'up' }));
    deed('deedL', -1); deed('deedR', 1);
    /* the influential person at home */
    f.push(put(-6.7, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.62, motif: 'flower', dado: 1.3, step: 1.3 }); window_(p, -9.6, 3.0, 2.3, 4.8, { night: false, panes: [2, 3], drapes: 0.8 }); mirror(p, 0.0, 4.2, 1.9, 3.6); picture(p, 3.3, 5.6, 1.5, 2.0, 1); picture(p, 5.5, 5.2, 2.5, 1.9, 0); }, { id: 'sawall', from: 'up' }));
    f.push(put(-4.9, [2.0, 0, 5.8, 3.8], p => sofa(p, 2.5, 0, 4.8, { tone: 0.3, h: 1.6 }), { id: 'sasofa', from: 'down' }));
    f.push(put(-5.3, [7.6, 0, 4.0, 7.4], p => { for (let i = 0; i < 9; i++) { const a = 0.35 + i * 0.3, x = 9.4 + Math.cos(a) * 1.7, y = 3.6 + Math.sin(a) * 3.0; p.piece(blob([[9.4, 2.0, 1], [(9.4 + x) / 2 - 0.2, (2.0 + y) / 2 + 0.5], [x, y, 1], [(9.4 + x) / 2 + 0.3, (2.0 + y) / 2 + 0.1]]), { tone: 0.35 + (i % 3) * 0.2, dir: a * 57, edge: 0.05 }); } p.piece(blob([[8.7, 2.0, 1], [8.8, 0.9], [9.0, 0.1, 1], [9.8, 0.1, 1], [10.0, 0.9], [10.1, 2.0, 1]]), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.06 }); }, { id: 'sapalm', from: 'down' }));
    f.push(frontFloor('safloor', 9, 0.8));
    f.push(put(-4.7, [-10.2, 0, 2.6, 3], p => chair(p, -8.9, 0.02, 1.1), { id: 'ochair', from: 'left' })); // Miusov, who has to listen to all this
    return { flats: f, floor: FL.wood(52, 0.42) };
  }

  /* ---------- "I’m like the philosopher, Diderot" ---------- */
  /* the Empress looks on from her frame */
  function empress(p, x, y, w, h) {
    const X = u => x + w * u, Y = v => y + h * v, B = a => blob(a.map(([u, v, k]) => [X(u), Y(v), k])), s = w / 3.4;
    p.piece(oval(X(0.5), Y(0.5), w * 0.56, h * 0.56), { tone: 1, dir: 45, puff: 0.3, edge: 0.08 }); for (let i = 0; i < 30; i++) { const a = i * 0.2094; p.piece(oval(X(0.5) + Math.cos(a) * w * 0.52, Y(0.5) + Math.sin(a) * h * 0.52, 0.13 * s), { tone: 0.7, puff: 0.06, edge: 0.04 }); } p.piece(oval(X(0.5), Y(0.5), w * 0.46, h * 0.46), { tone: 0.16, dir: 60, edge: 0.06 });
    p.piece(B([[0.16, 0.12], [0.2, 0.3], [0.36, 0.4], [0.64, 0.4], [0.8, 0.3], [0.84, 0.12], [0.5, 0.05]]), { tone: 0.9, dir: 84, puff: 0.3, edge: 0.06 }); p.piece(B([[0.36, 0.4], [0.42, 0.28], [0.5, 0.25], [0.58, 0.28], [0.64, 0.4], [0.57, 0.44], [0.43, 0.44]]), { tone: 1, dir: 0, edge: 0.05 }); p.piece(B([[0.22, 0.34], [0.3, 0.38], [0.74, 0.12], [0.66, 0.08]]), { tone: 0.3, dir: 40, edge: 0.05 });
    p.piece(B([[0.3, 0.52], [0.26, 0.68], [0.34, 0.82], [0.5, 0.87], [0.66, 0.82], [0.74, 0.68], [0.7, 0.52], [0.6, 0.48], [0.4, 0.48]]), { tone: 0.75, dir: 100, puff: 0.2, edge: 0.06 }); p.piece(B([[0.38, 0.62], [0.37, 0.52], [0.43, 0.43], [0.5, 0.4], [0.57, 0.43], [0.63, 0.52], [0.62, 0.62], [0.56, 0.71], [0.44, 0.71]]), { tone: 1, dir: 20, puff: 0.16, edge: 0.05 });
    const l = (a, k, t = 0) => L(p, a.map(([u, v]) => [X(u), Y(v)]), k * s, t); for (const m of [-1, 1]) { l([[0.5 + m * 0.03, 0.605], [0.5 + m * 0.09, 0.615]], 0.06); l([[0.5 + m * 0.03, 0.57], [0.5 + m * 0.09, 0.572]], 0.09); p.piece(oval(X(0.5 + m * 0.18), Y(0.48), 0.24 * s, 0.17 * s), { tone: 0.9, puff: 0.06, edge: 0.05 }); } l([[0.505, 0.57], [0.52, 0.51], [0.49, 0.505]], 0.045); l([[0.45, 0.468], [0.5, 0.46], [0.56, 0.474]], 0.07);
    p.piece(B([[0.38, 0.84, 1], [0.36, 0.92, 1], [0.43, 0.88, 1], [0.5, 0.96, 1], [0.57, 0.88, 1], [0.64, 0.92, 1], [0.62, 0.84, 1]]), { tone: 1, edge: 0.05 });
  }
  function platon() {
    const f = [], r = seeded(33);
    /* on the left a corner of Zosima's cell, where he tells it */
    f.push(put(-6.3, [-14, 0, 10.2, 12.4], p => { boards(p, -14, 0, 9.8, 12.4, { n: 17, tone: 0.34, r: seeded(19) }); picture(p, -8.9, 6.3, 1.7, 1.4, 1); icon(p, -11.4, 4.6, 1.5, 2.0, { child: false }); }, { id: 'tcell', from: 'left' }));
    f.push(put(-4.7, [-9.4, 0, 4.0, 3], p => { for (const x of [-8.4, -6.9]) chair(p, x, 0.02, 1.1); }, { id: 'tchairs', from: 'left' }));
    /* on the right a theatre, with a curtain and the bishop's hall behind it */
    f.push(put(-9.2, [-6, 0, 19, 12.6], p => {
      paper(p, -6, 0, 19, 12.6, { tone: 0.5, motif: 'diamond', dado: 1.7, step: 1.5 }); empress(p, 1.45, 5.3, 2.9, 4.0);
      for (const [a, b, s] of [[-0.9, 0.9, 0.9], [4.9, 6.7, -0.9]]) folds(p, a, b, 2.2, 10.4, 5, { tone: 0.75, sway: s * -0.6, r: seeded(5 + a) }); p.piece(blob([[-1.3, 10.3, 1], [-1.0, 11.2], [2.9, 10.6], [6.8, 11.2], [7.1, 10.3, 1], [4.8, 9.9], [2.9, 10.0], [1.0, 9.9]]), { tone: 0.9, dir: 20, puff: 0.3, edge: 0.07 });
      for (const x of [-3.6, 9.6]) column(p, x, 0, 12.4, 0.9);
    }, { id: 'phwall', from: 'down' }));
    f.push(put(-7.9, [6.0, 0, 4.4, 8.4], p => { p.piece(blob([[6.9, 0.6, 1], [6.8, 5.6], [7.4, 6.6], [8.2, 7.0, 1], [9.0, 6.6], [9.6, 5.6], [9.5, 0.6, 1]]), { tone: 0.95, dir: 90, puff: 0.2, edge: 0.08 }); p.piece(blob([[7.3, 1.6, 1], [7.25, 5.3], [8.2, 6.2], [9.15, 5.3], [9.1, 1.6, 1]]), { tone: 0.25, dir: 30, puff: 0.24, edge: 0.06 }); L(p, [[8.2, 6.9], [8.2, 7.9]], 0.12); L(p, [[7.8, 7.5], [8.6, 7.5]], 0.12); p.piece(rect(6.6, 1.3, 3.1, 0.5), { tone: 0.6, dir: 0, puff: 0.16, edge: 0.06 }); for (const x of [6.7, 9.3]) p.piece(rect(x, 0, 0.3, 1.4), { tone: 0.9, dir: 90, edge: 0.06 }); }, { id: 'phthrone', from: 'down' }));
    /* "she was his godmother": the font is brought in on wheels, as one brings in a prop */
    f.push(put(-5.0, [-1.9, -0.1, 3.8, 4.1], p => {
      p.piece(blob([[-0.34, 0.5, 1], [-0.26, 1.0], [-0.5, 1.3], [0.5, 1.3], [0.26, 1.0], [0.34, 0.5, 1]]), { tone: 0.9, dir: 0, puff: 0.14, edge: 0.06 }); p.piece(rect(-1.1, 0.36, 2.2, 0.22), { tone: 0.95, dir: 0, puff: 0.06, edge: 0.06 });
      p.piece(blob([[-1.6, 2.72, 1], [-1.5, 2.0], [-1.0, 1.34], [0, 1.16], [1.0, 1.34], [1.5, 2.0], [1.6, 2.72, 1]]), { tone: 1, dir: 0, puff: 0.44, edge: 0.07 }); p.piece(rect(-1.74, 2.64, 3.48, 0.24), { tone: 0.95, dir: 0, puff: 0.1, edge: 0.06 }); L(p, [[0, 1.5], [0, 2.4]], 0.13, 0); L(p, [[-0.3, 2.08], [0.3, 2.08]], 0.13, 0);
      for (const x of [-1.5, 0, 1.5]) { p.piece(rect(x - 0.05, 2.86, 0.1, 0.5), { tone: 1, dir: 90, edge: 0.04 }); p.piece(blob([[x, 3.72, 1], [x + 0.09, 3.5], [x, 3.38], [x - 0.09, 3.5]]), { tone: 1, edge: 0 }); }
      for (const x of [-0.8, 0.8]) turning(p, x, 0.28, 0.28, q => { q.piece(oval(x, 0.28, 0.27), { tone: 0.5, edge: 0.06 }); q.line(oval(x, 0.28, 0.25), 0.07, 1); L(q, [[x - 0.24, 0.28], [x + 0.24, 0.28]], 0.05); L(q, [[x, 0.04], [x, 0.52]], 0.05); });
    }, { id: 'pfont', from: 'left' }));
    f.push(put(-4.96, [-1.9, 2.4, 3.8, 2.6], p => { for (let i = 0; i < 12; i++) { const a = 0.35 + i * 0.22, q = 0.9 + (i % 3) * 0.45, x = Math.cos(a) * q * 1.2, y = 2.9 + Math.sin(a) * q * 0.9; p.piece(blob([[x, y + 0.24, 1], [x + 0.09, y + 0.04], [x, y - 0.06], [x - 0.09, y + 0.04]]), { tone: 1, edge: 0.03 }); } }, { id: 'pdrops', grows: true }));
    const half = (id, a, b, hinge, seed) => f.push(put(-4.5, [a, 0, b - a, 9.5], p => { folds(p, a, b, 0.35, 9.4, 9, { tone: 0.62, r: seeded(seed) }); for (let i = 0; i < 22; i++) { const x = a + (i + 0.5) * (b - a) / 22; L(p, [[x, 0.5], [x + 0.03, 0.06]], 0.13, 1, 90); } p.piece(rect(a, 0.42, b - a, 0.2), { tone: 1, dir: 0, edge: 0.05 }); }, { id, hinge, from: 'up' }));
    half('pcurA', -4.2, 3.05, -4.2, 7); half('pcurB', 2.95, 10.2, 10.2, 11);
    f.push(put(-4.3, [-5.2, 0, 16.4, 12.6], p => { for (const x of [-4.6, 10.6]) column(p, x, 0, 9.4, 0.78); p.piece(rect(-5.2, 9.2, 16.4, 1.3), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.08 }); for (let i = 0; i < 17; i++) p.piece(blob([[-4.6 + i * 0.94, 9.3, 1], [-4.4 + i * 0.94, 8.7], [-4.14 + i * 0.94, 8.56], [-3.88 + i * 0.94, 8.7], [-3.68 + i * 0.94, 9.3, 1]]), { tone: 0.6, dir: 90, puff: 0.14, edge: 0.06 }); p.piece(oval(3.0, 9.9, 0.8, 0.9), { tone: 1, puff: 0.2, edge: 0.07 }); for (const m of [-1, 1]) L(p, [[3.0 + m * 0.18, 10.1], [3.0 + m * 0.48, 10.16]], 0.11, 0); L(p, [[2.6, 9.64], [3.0, 9.42], [3.4, 9.64]], 0.12, 0); for (const m of [-1, 1]) p.piece(blob([[3.0 + m * 1.0, 9.6], [3.0 + m * 2.2, 10.2], [3.0 + m * 3.6, 9.8, 1], [3.0 + m * 2.2, 9.56]]), { tone: 0.5, dir: 0, puff: 0.1, edge: 0.06 }); }, { id: 'parch', from: 'up' }));
    return { flats: f, floor: FL.wood(47, 0.5) };
  }

  /* ---------- "a holy saint martyred for his faith" ---------- */
  /* a sheet such as is sold at a fair: black lines on white */
  F.sheet = ['mback', 'mtown', 'mframe']; F.along = ['mmile', 'mtrees', 'mchurch', 'mtrees2'];
  const ink = (p, o, t = 1, w = 0.075) => { p.piece(o, { tone: t, dir: 0, edge: 0 }); p.line(o, w, 0); };
  const inkTree = (p, x, y, s) => { L(p, [[x, y], [x, y + 1.4 * s]], 0.16 * s, 0); for (const [u, v, q] of [[0, 2.3, 0.95], [-0.6, 1.7, 0.6], [0.6, 1.75, 0.6]]) { ink(p, oval(x + u * s, y + v * s, q * s, q * 0.9 * s)); for (let i = 0; i < 9; i++) { const a = i * 0.7, k = 0.25 + (i % 3) * 0.2; L(p, [[x + (u + Math.cos(a) * k * q) * s, y + (v + Math.sin(a) * k * q) * s], [x + (u + Math.cos(a) * k * q + 0.1) * s, y + (v + Math.sin(a) * k * q + 0.1) * s]], 0.05, 0); } } };
  const inkChurch = (p, x, y, s) => { ink(p, rect(x - 1.1 * s, y, 2.2 * s, 2.3 * s)); for (const [u, w, h] of [[0, 0.62, 1.5], [-0.8, 0.34, 0.9], [0.8, 0.34, 0.9]]) { ink(p, rect(x + (u - w * 0.5) * s, y + 2.3 * s, w * s, 0.5 * s)); ink(p, blob([[x + (u - w * 0.5) * s, y + 2.8 * s, 1], [x + (u - w * 0.8) * s, y + (2.8 + h * 0.34) * s], [x + u * s, y + (2.8 + h) * s, 1], [x + (u + w * 0.8) * s, y + (2.8 + h * 0.34) * s], [x + (u + w * 0.5) * s, y + 2.8 * s, 1]])); L(p, [[x + u * s, y + (2.8 + h) * s], [x + u * s, y + (3.3 + h) * s]], 0.06, 0); L(p, [[x + (u - 0.14) * s, y + (3.1 + h) * s], [x + (u + 0.14) * s, y + (3.1 + h) * s]], 0.06, 0); } p.piece(blob([[x - 0.34 * s, y, 1], [x - 0.34 * s, y + 0.9 * s], [x, y + 1.25 * s], [x + 0.34 * s, y + 0.9 * s], [x + 0.34 * s, y, 1]]), { tone: 0 }); for (const u of [-0.72, 0.72]) p.piece(rect(x + (u - 0.12) * s, y + 1.2 * s, 0.24 * s, 0.5 * s), { tone: 0 }); };
  function legend() {
    const cell = KT.SETS.ikonwall(), f = [...cell.flats], r = seeded(29);
    f.push(put(-3.72, [-14.4, -0.1, 28.8, 13.6], p => {
      p.piece(rect(-14.4, -0.1, 28.8, 13.6), { tone: 1, dir: 0 });
      for (let i = 0; i < 9; i++) L(p, [[-14 + r() * 26, 7.6 + r() * 3.4], [-12 + r() * 26, 7.7 + r() * 3.4]].sort((a, b) => a[0] - b[0]).map(([x], k, a) => [x, a[0][1]]), 0.035, 0);
      p.line(oval(8.4, 9.0, 1.15), 0.08, 0); for (let i = 0; i < 20; i++) { const a = i * 0.3142, q = i % 2 ? 1.95 : 1.6; L(p, [[8.4 + Math.cos(a) * 1.28, 9.0 + Math.sin(a) * 1.28], [8.4 + Math.cos(a) * q, 9.0 + Math.sin(a) * q]], 0.07, 0); } for (const m of [-1, 1]) { p.cut(oval(8.4 + m * 0.4, 9.2, 0.1, 0.14), { tone: 0 }); L(p, [[8.4 + m * 0.2, 9.5], [8.4 + m * 0.58, 9.5]], 0.06, 0); } L(p, [[8.4, 9.2], [8.52, 8.8], [8.34, 8.78]], 0.05, 0); L(p, [[7.96, 8.56], [8.4, 8.36], [8.84, 8.56]], 0.07, 0); // the sun has a face
      const ridge = blob([[-14.4, 2.2, 1], [-9, 3.4], [-4, 2.6], [1, 3.3], [6, 2.5], [14.4, 3.2, 1]], true); p.line(ridge, 0.07, 0); for (let i = 0; i < 40; i++) { const x = -14 + i * 0.72, y = 0.5 + r() * 1.7; L(p, [[x, y], [x + 0.3, y + 0.04]], 0.04, 0); }
    }, { id: 'mback', from: 'up' }));
    f.push(put(-3.68, [-11.6, 2.0, 7.4, 7.6], p => { const wall = poly([[-11.2, 2.4], [-11.2, 4.9], [-4.6, 4.9], [-4.6, 2.4]]); ink(p, wall); for (let i = 0; i < 9; i++) ink(p, rect(-11.2 + i * 0.75, 4.9, 0.42, 0.4)); for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) L(p, [[-11 + i * 0.82 + (j % 2) * 0.4, 2.8 + j * 0.52], [-10.5 + i * 0.82 + (j % 2) * 0.4, 2.8 + j * 0.52]], 0.035, 0); for (const [x, h] of [[-10.3, 2.2], [-7.9, 3.0], [-5.6, 2.0]]) { ink(p, rect(x - 0.5, 5.0, 1.0, h)); ink(p, poly([[x - 0.7, 5.0 + h], [x, 6.1 + h], [x + 0.7, 5.0 + h]])); p.piece(rect(x - 0.13, 5.5, 0.26, 0.6), { tone: 0 }); } p.piece(blob([[-8.5, 2.4, 1], [-8.5, 3.6], [-7.9, 4.2], [-7.3, 3.6], [-7.3, 2.4, 1]]), { tone: 0 }); }, { id: 'mtown', from: 'up' }));
    const strip = (id, x, w, draw) => f.push(put(-3.64, [x, 0.5, w, 7.4], draw, { id, from: 'down' }));
    strip('mmile', -1.0, 2.4, p => { ink(p, poly([[-0.1, 0.9], [0.5, 0.9], [0.45, 3.9], [-0.05, 3.9]])); ink(p, poly([[-0.25, 3.9], [0.2, 4.5], [0.65, 3.9]])); for (let i = 0; i < 4; i++) p.piece(poly([[-0.08, 1.3 + i * 0.66], [0.48, 1.55 + i * 0.66], [0.47, 1.85 + i * 0.66], [-0.07, 1.6 + i * 0.66]]), { tone: 0 }); });
    strip('mtrees', -3.4, 6.8, p => { inkTree(p, -2.2, 1.0, 1.25); inkTree(p, 0.2, 0.9, 1.0); inkTree(p, 2.2, 1.1, 1.3); });
    strip('mchurch', -2.2, 4.4, p => inkChurch(p, 0, 1.0, 1.15)); strip('mtrees2', -3.4, 6.8, p => { inkTree(p, -2.0, 1.0, 1.1); inkTree(p, 0.6, 1.1, 1.35); });
    /* the head, when it lies on the ground */
    f.push(put(-2.9, [-1.0, -0.2, 2.0, 2.4], p => { p.g.save(); p.g.translate(0.1, 0.42); p.g.scale(0.0118, 0.0118); KT.CAST.martyr().parts.headHeld.draw(p); p.g.restore(); }, { id: 'mhead', from: 'down' }));
    f.push(put(-2.2, [-14.2, 10.4, 28.4, 1.8], p => { const bar = (x, y, w, h) => { p.piece(rect(x, y, w, h), { tone: 1, dir: 0, edge: 0 }); p.line(rect(x, y, w, h), 0.09, 0); }; bar(-14, 10.6, 28, 1.3); for (let i = 0; i < 22; i++) { const x = -13.4 + i * 1.28; p.line(blob([[x, 10.9], [x + 0.32, 11.5], [x + 0.64, 10.9], [x + 0.96, 11.5], [x + 1.28, 10.9]], true), 0.08, 0); p.piece(oval(x + 0.32, 11.1, 0.1), { tone: 0 }); p.piece(oval(x + 0.96, 11.3, 0.1), { tone: 0 }); } }, { id: 'mframe', from: 'up' }));
    const fl = frontFloor('mfloor', 4, 1); f.push(fl);
    return { flats: f, floor: cell.floor };
  }

  /* ---------- "I wonder—hooks? Where would they get them?" ---------- */
  const hook = (p, x, y, s, m = 1, w = 0.13) => bold(p, [[x, y], [x, y - 0.9 * s], [x + 0.14 * s * m, y - 1.3 * s], [x + 0.56 * s * m, y - 1.36 * s], [x + 0.8 * s * m, y - 1.02 * s], [x + 0.74 * s * m, y - 0.66 * s]], w);
  const chain = (p, x, y0, y1) => { for (let y = y0, i = 0; y < y1; y += 0.24, i++) { const o = oval(x, y, i % 2 ? 0.12 : 0.055, 0.14); p.line(o, 0.1, 0); p.line(o, 0.055, 1); } };
  /* where the wallpaper is torn: long slanting tears and short ones across, and along it the white inside of the paper */
  const TEAR = [[1.2, 0], [1.62, 0.55], [1.4, 0.8], [2.0, 1.9], [1.7, 2.15], [2.36, 3.5], [2.02, 3.72], [2.2, 4.3], [1.42, 5.3], [1.68, 5.5], [1.12, 6.7], [1.56, 6.9], [1.36, 7.5], [2.3, 8.9], [1.92, 9.1], [2.24, 9.9], [1.5, 10.9], [1.82, 11.1], [1.4, 12.4]];
  const INSIDE = TEAR.map(([x, y], i) => [x + [0.1, 0.36, 0.16, 0.42, 0.14, 0.3, 0.2, 0.44][i % 8], y + (i && i < 18 ? 0.06 : 0)]);
  F.hell = ['hcave', 'hfire', 'hrock'];
  function hooks() {
    const f = [], r = seeded(57);
    /* hell, behind the wallpaper */
    f.push(put(-9.0, [-14, -0.2, 18, 13], p => { p.piece(rect(-14, -0.2, 18, 13), { tone: 0.035, dir: 0 }); for (let i = 0; i < 70; i++) { const x = -13.6 + r() * 17, y = 3 + r() * 9; L(p, [[x, y], [x + 0.05 + r() * 0.1, y + 0.16]], 0.05, 1, 90); } }, { id: 'hcave', self: 0.3, from: 'down' }));
    f.push(put(-8.6, [-14, -0.2, 18, 9.4], p => { const s = [[-14, 0, 1], [-14, 7.0], [-12.6, 8.4, 1], [-11.6, 5.6], [-10.4, 3.0], [-8.0, 1.7], [-5.4, 2.2], [-3.0, 1.5], [-0.6, 2.4], [0.8, 4.6], [1.7, 7.9, 1], [2.9, 6.0], [4, 8.6, 1], [4, 0, 1]]; p.piece(blob(s), { tone: 0.34, dir: 70, puff: 0.5, edge: 0.08 }); for (let i = 0; i < 26; i++) { const x = -13.4 + r() * 16.6, y = 0.3 + r() * 1.5; L(p, [[x, y], [x + 0.5, y + 0.4]], 0.05, 0); } }, { id: 'hrock', from: 'down' }));
    f.push(put(-8.3, [-14, -0.2, 18, 5.6], p => { for (let i = 0; i < 17; i++) tongue(p, -13.2 + i * 1.02, -0.1, 1.7 + r() * 2.3, (r() - 0.5) * 0.6); }, { id: 'hfire', self: 1, spot: '#ff9a3c', spotK: 0.75, from: 'down', jog: { rate: 5, up: 0.14, tip: 0.008 } }));
    /* his room, torn in two */
    /* one sheet of wallpaper over the other, with the same flowers, so that nobody sees the tear before the left one is pulled away */
    const wall = (z, id, x0, x1, edge, torn, more) => f.push(put(z, [x0 - 0.6, 0, x1 - x0 + 1.2, 12.4], p => { p.g.save(); p.g.clip(poly(edge)); paper(p, -14.6, 0, 29.2, 12.4, { tone: 0.46, motif: 'flower', dado: 1.5, step: 1.25 }); more(p); p.g.restore(); if (torn) p.piece(poly(torn), { tone: 1, dir: 20, edge: 0.03 }); }, { id, from: x0 < 0 ? 'left' : 'right' }));
    wall(-6.8, 'hwallR', 1.0, 14, [...TEAR, [14, 12.4], [14, 0]], [...TEAR, ...INSIDE.slice().reverse()], p => { window_(p, 7.7, 3.1, 2.3, 4.6, { night: true, panes: [2, 3], drapes: 0.6 }); picture(p, 3.9, 5.8, 1.5, 1.9, 2); });
    wall(-6.74, 'hwallL', -14, 2.9, [[-14, 0], [2.9, 0], [2.9, 12.4], [-14, 12.4]], null, p => { picture(p, -3.2, 5.6, 1.7, 2.2, 1); picture(p, -9.9, 5.2, 2.5, 1.9, 0); });
    /* "‘J’ai vu l’ombre d’un cocher qui avec l’ombre d’une brosse frottait l’ombre d’une carrosse.’" */
    f.push(put(-6.66, [-9.6, 0.2, 11.0, 8.2], p => p.piece(blob([[-9.0, 1.0], [-9.3, 4.4], [-8.0, 7.2], [-4.0, 8.0], [-0.4, 7.2], [0.8, 4.4], [0.4, 1.2], [-4.4, 0.4]]), { tone: 0.97, dir: 0, edge: 0 }), { id: 'hlit', grows: true }));
    const shade = (p, o) => p.piece(o, { tone: 0.01, edge: 0 });
    f.push(put(-6.62, [-9.2, 0.4, 7.4, 6.4], p => { shade(p, blob([[-7.9, 2.4], [-8.2, 4.1], [-7.7, 5.2, 1], [-4.7, 5.2, 1], [-4.2, 4.0], [-4.4, 3.0], [-3.4, 2.7], [-3.1, 3.5, 1], [-2.6, 3.4, 1], [-2.9, 2.3], [-4.6, 2.0], [-7.0, 2.0]])); p.cut(blob([[-7.4, 3.6, 1], [-7.3, 4.7, 1], [-6.3, 4.7, 1], [-6.3, 3.6, 1]]), { tone: 0.97 }); p.cut(blob([[-5.9, 3.6, 1], [-5.9, 4.7, 1], [-5.0, 4.7, 1], [-4.8, 3.6, 1]]), { tone: 0.97 }); shade(p, rect(-8.3, 5.1, 4.0, 0.2)); for (const [x, R] of [[-7.0, 1.0], [-3.9, 0.82]]) { p.line(oval(x, 0.6 + R, R), 0.17, 0.01); for (let i = 0; i < 4; i++) { const a = i * 0.7854, c = Math.cos(a) * R, s = Math.sin(a) * R; L(p, [[x - c, 0.6 + R - s], [x + c, 0.6 + R + s]], 0.08, 0.01); } shade(p, oval(x, 0.6 + R, 0.2)); } shade(p, poly([[-3.1, 1.5], [-2.0, 1.9], [-2.0, 2.05], [-3.1, 1.75]])); }, { id: 'hcoach', from: 'left' }));
    f.push(put(-6.6, [-2.9, 0.4, 2.7, 5.6], p => { shade(p, blob([[-1.9, 0.6, 1], [-1.95, 2.3], [-2.0, 3.5], [-1.8, 4.0], [-1.2, 4.0], [-0.95, 3.4], [-0.8, 2.2], [-0.5, 0.6, 1], [-1.1, 0.6, 1], [-1.25, 1.9], [-1.5, 0.6, 1]])); shade(p, blob([[-1.95, 4.3], [-2.16, 4.42, 1], [-1.9, 4.62], [-1.86, 4.94], [-1.2, 4.94], [-1.1, 4.4], [-1.3, 3.96], [-1.75, 3.94]])); shade(p, poly([[-2.1, 4.9], [-0.95, 4.9], [-1.05, 5.04], [-1.2, 5.6], [-1.85, 5.6], [-1.98, 5.04]])); }, { id: 'hcoachman', from: 'left' }));
    f.push(put(-6.58, [-4.2, 1.9, 3.0, 2.4], p => { L(p, [[-1.6, 3.7], [-2.3, 3.0], [-3.2, 2.9]], 0.3, 0.01); shade(p, poly([[-3.9, 2.5], [-3.2, 2.5], [-3.2, 3.3], [-3.9, 3.3]])); for (let i = 0; i < 5; i++) L(p, [[-3.88, 2.58 + i * 0.16], [-4.1, 2.58 + i * 0.16]], 0.05, 0.01); }, { id: 'hbrush', from: 'left' }));
    /* "Have they a foundry there of some sort?" */
    f.push(put(-5.6, [-11.6, 0, 4.9, 12.6], p => { p.piece(poly([[-11.2, 0], [-11.2, 5.4], [-10.2, 6.9], [-10.0, 12.6], [-8.6, 12.6], [-8.4, 6.9], [-7.2, 5.4], [-7.2, 0]]), { tone: 0.5, dir: 0, puff: 0.3, edge: 0.09 }); for (let j = 0; j < 9; j++) for (let i = 0; i < 5; i++) { const x = -11.0 + i * 0.84 + (j % 2) * 0.3, y = 0.2 + j * 0.58; if (x < -7.7) p.line(rect(x, y, 0.72, 0.46), 0.045, 0); } p.piece(blob([[-10.5, 0.6, 1], [-10.5, 2.4], [-9.2, 3.6], [-7.9, 2.4], [-7.9, 0.6, 1]]), { tone: 0.02, edge: 0.14 }); p.piece(rect(-11.5, 5.2, 4.6, 0.4), { tone: 0.9, dir: 0, puff: 0.1, edge: 0.07 }); for (let i = 0; i < 4; i++) hook(p, -11.0 + i * 1.02, 5.3, 0.66, 1, 0.1); }, { id: 'hforge', from: 'down' }));
    f.push(put(-5.56, [-10.6, 0.4, 2.8, 3.1], p => { for (const [x, s] of [[-10.0, 1.5], [-9.2, 2.4], [-8.4, 1.6]]) tongue(p, x, 0.62, s); }, { id: 'hglow', self: 1, spot: '#ff9a3c', spotK: 0.8, from: 'down', jog: { rate: 7, up: 0.08, tip: 0.01 } }));
    f.push(put(-4.5, [-8, 0, 2.9, 2.4], p => { p.piece(blob([[-7.1, 0, 1], [-7, 1.1, 1], [-6.1, 1.1, 1], [-6, 0, 1]]), { tone: 0.5, dir: 90, puff: 0.2, edge: 0.07 }); p.piece(blob([[-6.95, 1.1, 1], [-6.8, 1.5], [-7.2, 1.7], [-7.9, 2.05, 1], [-5.5, 2.05, 1], [-5.5, 1.7, 1], [-6.1, 1.55], [-6.1, 1.1, 1]]), { tone: 0.95, dir: 0, puff: 0.14, edge: 0.07 }); }, { id: 'hanvil', from: 'down' }));
    f.push(put(-4.46, [-7.8, 1.9, 2.4, 1.3], p => { L(p, [[-5.7, 2.16], [-6.7, 2.14], [-7.1, 2.3], [-7.1, 2.7], [-6.76, 2.86], [-6.56, 2.62]], 0.15, 1); }, { id: 'hhot', self: 1, spot: '#ff8a2c', spotK: 0.9, from: 'down' }));
    f.push(put(-4.4, [-8.2, 1.6, 3.2, 2.6], p => { for (let i = 0; i < 16; i++) { const a = 0.1 + i * 0.2, q = 0.5 + (i * 5 % 4) * 0.26; L(p, [[-6.7 + Math.cos(a) * q * 0.7, 2.2 + Math.sin(a) * q * 0.7], [-6.7 + Math.cos(a) * q * 1.15, 2.2 + Math.sin(a) * q * 1.15]], 0.06, 1); } }, { id: 'hsparks', self: 1, spot: '#ffc766', spotK: 0.8, grows: true }));
    /* "there’s a ceiling in hell, for instance" */
    f.push(put(-5.9, [-14, 4.0, 15.6, 10.4], p => { p.piece(poly([[-14, 14.4], [-14, 8.0], [-11.6, 7.4], [-9.0, 7.9], [-6.2, 7.3], [-3.4, 7.9], [-1.0, 7.4], [1.4, 8.0], [1.4, 14.4]]), { tone: 0.62, dir: 0, puff: 0.4, edge: 0.1 }); for (let j = 0; j < 5; j++) { L(p, [[-14, 8.7 + j * 0.9], [1.4, 8.7 + j * 0.9]], 0.06, 0); for (let i = 0; i < 9; i++) { const x = -13.4 + i * 1.8 + (j % 2) * 0.9; L(p, [[x, 8.7 + j * 0.9], [x, 9.6 + j * 0.9]], 0.06, 0, 90); } } for (const [x, y, m] of [[-10.6, 6.4, 1], [-8.0, 5.8, 1], [-5.4, 6.5, -1], [-2.9, 5.7, 1], [-0.4, 6.3, -1]]) { p.piece(oval(x, 7.6, 0.24), { tone: 1, edge: 0.06 }); chain(p, x, y, 7.6); hook(p, x, y, 1.0, m, 0.15); } }, { id: 'hceil', from: 'up' }));
    /* the devils' own hooks, when they fly out of their hands */
    for (const [id, x] of [['hkA', -3.3], ['hkB', 0.1]]) f.push(put(-4.0, [x - 0.8, 0.4, 1.9, 5.4], p => { bold(p, [[x, 0.6], [x, 4.3]], 0.09, 0.8); bold(p, [[x, 4.2], [x, 4.7], [x + 0.2, 5.1], [x + 0.58, 5.1], [x + 0.78, 4.7], [x + 0.7, 4.34]], 0.13); }, { id, from: 'up' }));
    for (const [id, x] of [['htrapA', -4.4], ['htrapB', 1.2]]) f.push(put(-3.6, [x - 1.5, -0.2, 3.0, 2.0], p => { for (let i = 0; i < 5; i++) tongue(p, x - 1.1 + i * 0.55, -0.1, 0.8 + (i * 3 % 4) * 0.22, 0.1); }, { id, self: 1, spot: '#ff9a3c', spotK: 0.75, from: 'down', jog: { rate: 6, up: 0.06, tip: 0.01 } }));
    f.push(put(-4.9, [1.4, 0, 2.6, 3.8], p => armchair(p, 2.7, 0, 1.12, 1, 0.5), { id: 'hchair', from: 'right' }));
    f.push(put(-4.5, [3.8, 0, 3.0, 4.9], p => { table(p, 5.2, 0, 2.3, 2.1, { tone: 0.95 }); bottle(p, 5.05, 2.2, 1.35, 0.35); p.piece(blob([[5.55, 2.2, 1], [5.75, 2.5], [5.5, 2.9], [5.7, 3.2], [6.1, 3.2], [6.3, 2.9], [6.05, 2.5], [6.25, 2.2, 1]]), { tone: 0.9, dir: 0, puff: 0.16, edge: 0.06 }); p.line(blob([[5.66, 3.2], [5.6, 3.9], [5.74, 4.7], [6.06, 4.7], [6.2, 3.9], [6.14, 3.2]], true), 0.07, 1); }, { id: 'htable', from: 'right' }));
    f.push(put(-4.46, [5.3, 3.1, 1.2, 1.4], p => { p.piece(blob([[5.9, 4.2, 1], [6.04, 3.7], [5.9, 3.24], [5.76, 3.7]]), { tone: 1, edge: 0 }); }, { id: 'hlampF', self: 1.3, spot: '#ffd070', spotK: 1, from: 'right' }));
    f.push(put(-4.44, [4.1, 2.1, 0.8, 1.2], p => { const g = poly([[4.3, 2.95], [4.7, 2.95], [4.62, 2.24], [4.38, 2.24]]); p.piece(g, { tone: 0.5, edge: 0.05 }); p.line(g, 0.05, 1); }, { id: 'hglass', from: 'right' }));
    return { flats: f, floor: FL.wood(67, 0.45) };
  }

  Object.assign(KT.SETS, { police, platon, legend, hooks });
})();
