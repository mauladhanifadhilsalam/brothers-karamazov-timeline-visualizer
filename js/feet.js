/* Where the feet are.
   The keys of a part lead the body: it goes from place to place in its own time. The feet are not led. Each of them stands on a place of its own on the floor while the body passes over it, and then it is lifted and put down further on. Thigh and shin follow from that; under a robe, the shoe and the hem. So nobody slides.
     KT.tread(a)                one person of a cue: the plan of his feet for the whole scene, made once from his keys. falls: [second, 1 walking | 2 running | 3 out of a jump | 0 a shift, how far the body goes with it, 'F' the near foot | 'B' the far one], ...
     KT.sink(plan, t)           how far his hips come down at that second, so that both legs reach the ground; less than nothing: how far they go up, over a leg that is straight
     KT.footing(plan, t, now)   what both legs do at that second, whatever the rest of him does (now)
   Everything here is in the measure of the figure itself, 1 for 100 units of the drawing, and along the way he looks: forward is plus, also when he looks to the left. */
(() => {
  const KT = (window.KT ||= {}), { REST } = KT, RAD = Math.PI / 180, { min, max, abs, hypot, sin, cos, asin, acos, atan2, sqrt, ceil } = Math;
  const clamp = (v, a, b) => max(a, min(b, v)), lerp = (a, b, k) => a + (b - a) * k, soft = k => (k = clamp(k, 0, 1)) * k * (3 - 2 * k), of = (p, j) => p[j] ?? REST[j], under = p => (p.y || 0) < -1900;
  const JUMP = 0.045, OTHER = { F: 'B', B: 'F' };
  const AHEAD = 0.86, BEHIND = 1.32; // how far a foot may be before the body, and behind it, for legs of length 1
  const GRIP = 0.27; // who moves by less than this only sways over his feet
  const HEEL = 0.42, TOE = -0.95; // how far a foot on the ground tips at the most: on its heel, on its toe

  /* ---------- the legs of a figure ---------- */
  const made = {}, legs = who => made[who = who.split('#')[0]] ??= (() => {
    const d = KT.CAST[who]?.(), p = d && d.parts; if (!p || d.rig !== 'coat' && d.rig !== 'robe') return 0; const l = d.leg ?? 1, at = k => [p[k].at[0] / 100, p[k].at[1] / 100], bare = p.shF?.box[1] > -115;
    const r = p.thF && p.shF && p.thB ? { hip: { F: at('thF'), B: at('thB') }, thigh: -at('shF')[1] * l, foot: (bare ? 0.16 : 0.28) * l, sole: bare ? [-0.09, 0.34] : [-0.15, 0.46] }
      : p.skU && p.skL?.soles ? { robe: 1, hip: { F: [p.skL.soles[0] / 100, 0], B: [p.skL.soles[1] / 100, 0] }, thigh: -at('skL')[1] * l, foot: 0.26 * l, sole: [-0.14, 0.3] } : 0; // legs that nobody sees
    if (!r) return 0; Object.assign(r, { l, root: 1.96 * l + 0.16, shin: KT.ANKLE * l, leg: r.thigh + KT.ANKLE * l, least: 0.45 * l }); // foot: from the ankle down to the ground; sole: to the heel and to the toe; leg: from the hip to the ankle, least: with the knee bent as far as it goes
    r.rest = { F: stands(r, 'F', REST), B: stands(r, 'B', REST) }; return r;
  })();
  const bends = (r, h, p) => [RAD * of(p, r.robe ? 'skU' : 'th' + h), -RAD * of(p, r.robe ? 'skL' : 'sh' + h)]; // thigh and knee in a pose
  const hip = (r, h, P, H, n) => { const [x, y] = r.hip[h], c = cos(n), s = sin(n); return [P + x * c - y * s, H + x * s + y * c]; }; // with the body at P, H, leaning by n
  /* a foot in a pose, seen from the middle of the body, the foot square to the shin as it is drawn: the ankle, how far the shin is tipped, the lowest point of the sole, and the place the foot has when it stands on that point */
  function stands(r, h, p) {
    const [a, f] = bends(r, h, p), n = RAD * of(p, 'lean'), t = a + n, b = t - f, [x, y] = hip(r, h, 0, 0, n), A = [x + r.thigh * sin(t) + r.shin * sin(b), y - r.thigh * cos(t) - r.shin * cos(b)];
    const [H, T] = r.sole.map(o => [A[0] + o * cos(b) + r.foot * sin(b), A[1] + o * sin(b) - r.foot * cos(b)]), on = H[1] <= T[1] + 1e-6;
    return { A, tip: b, low: on ? H[1] : T[1], at: on ? H[0] - r.sole[0] : T[0] - r.sole[1], y: A[1] - r.foot };
  }
  /* the ankle of a foot on its place [P, y]: flat on the ground, or tipped by e, on its heel (more than nothing) or on its toe (less) */
  const ankle = (r, [P, y], e) => { const o = r.sole[e < 0 ? 1 : 0]; return [P + o - o * cos(e) - r.foot * sin(e), y - o * sin(e) + r.foot * cos(e)]; };
  /* The leg that stands on goal: thigh, knee and ankle. The sole lies on the ground, or is tipped as he wants it (tip). Where the leg is too short for that, he is still on his heel, or already on his toe. */
  function solve(r, h, goal, P, H, n, tip = 0) {
    const u = hip(r, h, P, H, n), A = r.thigh, B = r.shin, L = r.leg - 1e-4, far = e => { const [x, y] = ankle(r, goal, e); return hypot(x - u[0], u[1] - y); };
    if (far(tip) > L) { const most = goal[0] > u[0] ? HEEL : TOE; let a = tip * most > 0 ? tip : 0, b = abs(a) > abs(most) ? a : most; if (far(a) <= L) b = a; else if (far(b) < L) for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (far(m) > L) a = m; else b = m; } tip = b; }
    const [x, y] = ankle(r, goal, tip), D = min(L, hypot(x - u[0], u[1] - y)), f = acos(clamp((D * D - A * A - B * B) / (2 * A * B), -1, 1)), t = atan2(x - u[0], u[1] - y) + atan2(B * sin(f), A + B * cos(f)); return [t - n, f, tip - t + f];
  }
  const short = (r, h, goal, P, H, n, tip = 0) => { const u = hip(r, h, P, H, n), [x, y] = ankle(r, goal, tip < TOE ? tip : goal[0] > u[0] ? HEEL : TOE); return u[1] - y - sqrt(max(0.3, r.leg ** 2 - (x - u[0]) ** 2)); }; // so much is missing between the hip and the ground
  const over = (r, f, X, u, n) => { const y = r.shin * sin(f), x = r.thigh + r.shin * cos(f); return asin(clamp((X - u[0]) / hypot(x, y), -1, 1)) - n + atan2(y, x); }; // the thigh, when the knee is bent by f and the ankle is to be over X; u: the hip
  const ease = (a, v, b, w, k) => a + (b - a) * soft(k) + v * k * (1 - k) ** 2 - w * k * k * (1 - k); // from a to b, setting out with the speed v, arriving with w
  /* What a foot does: list holds it in pieces that follow each other. t0, t1: from when to when. P, y: its place and height. stands: it is on the ground, and goes up or down with it to z. on, off: how it is tipped when it comes down and when it leaves, for w0 and w1 seconds. If not, it is on its way to Q, z: a, f, e, c, o with 0 and 1: thigh, knee and foot when it is lifted and when it comes down, how far the sole is tipped, and the point of it that is on the ground, up: how much more the knee is bent on the way. turn: it comes from a pose, or ends in one: A, L with 0 and 1: where the ankle is then, and how low the sole, round: how far it goes round the hip. Where there is no piece, the pose has the leg. */
  const find = (l, t) => { let lo = 0, hi = l.length - 1; if (hi < 0 || t < l[0].t0) return null; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (l[m].t0 <= t) lo = m; else hi = m - 1; } return t < l[lo].t1 ? l[lo] : null; };

  /* ---------- the plan ---------- */
  /* where the people stay in the middle of the stage and the ground goes by: road, in the cue: [[from, to, the piece of scenery that lies on it], ...]. afoot, with one of the cast: the piece he is tied to (ride) takes him along, and he walks */
  const homes = new WeakMap(), cueOf = c => { if (!homes.has(c)) for (const q of Object.values(KT.CUES)) for (const a of q.cast) homes.set(a, q); return homes.get(c); };
  const shift = (keys, t) => { let i = 0, hi = keys.length; while (i < hi) { const m = (i + hi) >> 1; if (keys[m][0] > t) hi = m; else i = m + 1; } const x = i => keys[i][1].x || 0; if (!i) return x(0); if (i === keys.length) return x(i - 1); const d = keys[i][0] - keys[i - 1][0]; return lerp(x(i - 1), x(i), d < JUMP ? 0 : soft((t - keys[i - 1][0]) / d)); };
  function plan(c) {
    const r = !c.carry && !c.pin && c.glides !== true && legs(c.who), K = c.play, n = K.length; if (!r) return null;
    const cue = cueOf(c), roads = (cue?.road || []).map(([a, b, id]) => [a, b, cue.moves[id], 1]); if (c.afoot) roads.push([0, 1e9, cue.moves[c.ride], -1]);
    for (const q of roads) q.push(shift(q[2], q[0]), shift(q[2], q[1]));
    const rolled = t => { let s = 0; for (const [a, b, m, way, x0, x1] of roads) if (t > a) s += (x0 - (t < b ? shift(m, t) : x1)) * way; return s / (c.size ?? 1.2); }; // how far the ground has gone under him: to the left is plus
    const low = p => of(p, 'y') < -60 || abs(of(p, 'lean')) > 60, T = K.map(k => k[0]), taken = i => K[i][4] === 'borne' || (c.glides || []).some(([a, b]) => T[i - 1] > a - 0.02 && T[i] < b + 0.02) || i > 0 && low(K[i][1]) && low(K[i - 1][1]) && abs(of(K[i][1], 'x') - of(K[i - 1][1], 'x')) > 150 * r.l; // here the ground moves with him: also when he sits or lies, and yet gets on
    const level = p => !under(p) && abs(of(p, 'lean')) < 25 && (r.robe ? abs(of(p, 'skU')) < 15 && abs(of(p, 'skL')) < 15 : ['F', 'B'].every(h => abs(of(p, 'th' + h)) < 13 && abs(of(p, 'sh' + h)) < 20)), G = K.map(k => (k[5] ?? (level(k[1]) ? of(k[1], 'y') : 0)) / 100);
    /* the way of the body: how far he has come at each key, and at any second */
    const along = (i, k, t) => {
      const a = K[i - 1][1], b = K[i][1]; if (taken(i) || under(a) !== under(b)) return 0; const dx = (of(b, 'x') - of(a, 'x')) / 100, u = of(a, 'turn'), v = of(b, 'turn'), f = u < 0 ? -1 : 1, g = v < 0 ? -1 : 1, m = f === g ? 1 : u / (u - v);
      const go = (k, d) => k < m ? f * d(k) : f * d(m) + g * (d(k) - d(m)); return go(k, k => dx * k) + (roads.length ? go((t - T[i - 1]) / max(1e-6, T[i] - T[i - 1]), k => rolled(lerp(T[i - 1], T[i], k)) - rolled(T[i - 1])) : 0);
    };
    const Q = [0]; for (let i = 1; i < n; i++) Q.push(Q[i - 1] + along(i, 1, T[i]));
    const key = t => { let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (T[m] > t) hi = m; else lo = m + 1; } return lo; }; // the first key after that second
    const share = (i, t) => { const d = T[i] - T[i - 1], k = d < JUMP ? 0 : clamp((t - T[i - 1]) / d, 0, 1); return K[i][2] ? lerp(k, soft(k), 0.35) : soft(k); };
    const between = (t, f, g) => { const i = key(t); return i < 1 ? f(0) : i >= n ? f(n - 1) : g ? f(i - 1) + g(i, share(i, t), t) : lerp(f(i - 1), f(i), share(i, t)); };
    const path = t => between(t, i => Q[i], along), high = t => r.root + between(t, i => of(K[i][1], 'y')) / 100, lean = t => RAD * between(t, i => of(K[i][1], 'lean')), ground = t => between(t, i => G[i]);

    const list = { F: [], B: [] }, tips = { F: new Float32Array(n), B: new Float32Array(n) }, falls = [], dips = [], cur = { F: null, B: null };
    /* A walk that is made by hand, one stride after the other: a foot comes down at every key of it. Its way goes from the key before to the key after, if they are near. */
    const own = new Map(), amid = new Set(), apart = i => { const p = K[i][1], a = of(p, 'thF'), b = of(p, 'thB'); return !r.robe && K[i][3] === undefined && !K[i][4] && a * b < 0 && abs(a - b) > 34 && !under(p) && abs(of(p, 'y') - 100 * G[i]) < 14 && abs(of(p, 'lean')) < 25 ? a > b ? 'F' : 'B' : 0; };
    for (let i = 0, j; i < n; i = j) {
      const near = j => j > 0 && j < n && T[j] - T[j - 1] < 0.9 && T[j] - T[j - 1] > JUMP; for (j = i + 1; apart(i) && near(j) && apart(j);) j++; let turns = 0; for (let k = i + 1; k < j; k++) turns += apart(k) !== apart(k - 1); if (turns < 2) continue;
      const s = near(i) && !under(K[i - 1][1]) && K[i - 1][3] === undefined ? i - 1 : i, e = near(j) && !under(K[j][1]) && K[j][3] === undefined ? j : j - 1, put = [];
      for (let k = max(i, s + 1); k < j; k++) { const h = apart(k), l = put[put.length - 1]; if (l && l[1] === h) put.push([(l[0] + T[k]) / 2, OTHER[h]]); put.push([T[k], h]); amid.add(k); } amid.delete(e);
      own.set(e, { n: put.length, foot: abs(of(K[i][1], 'thF') - of(K[i][1], 'thB')) > 52 ? 2 : 1, lead: put[0][1], ts: [...put.slice(1).map((q, k) => (q[0] + put[k][0]) / 2), T[e]] });
    }
    const N = []; for (let i = 0; i < n; i++) if (K[i][3] === undefined && !amid.has(i)) N.push(i); // the keys that are not in the middle of a way
    const wayTo = i => K[i][4]?.n ? K[i][4] : own.get(i) || null;
    /* where a key wants the foot; null: it is not on the ground. A foot that is near the ground stands on it, with the whole sole if the leg reaches so far. Who kneels has the toes under him (tip), and who sits lets his feet hang a little: they come from the ground and go back to it */
    const floor = (h, i) => r.root + G[i] + r.rest[h].y, place = (i, h) => {
      const p = K[i][1]; if (under(p)) return null; const s = stands(r, h, p), H = r.root + of(p, 'y') / 100, up = abs(of(p, 'lean')) > 60 || abs(s.tip) > 2.27 ? 9 : H + s.low - G[i], flat = abs(s.tip) < 0.87; if (!flat) return { P: Q[i] + s.at, y: H + s.low, up, tip: s.tip };
      const y = abs(H + s.low - floor(h, i)) < 0.17 ? floor(h, i) : H + s.low, u = hip(r, h, 0, H, RAD * of(p, 'lean')); return { P: Q[i] + (hypot(s.A[0] - u[0], u[1] - y - r.foot) < 1.004 * r.leg ? s.A[0] : s.at), y, up, flat, tip: 0 };
    };
    const asked = { F: new Map(), B: new Map() }, down = q => q && q.up > -0.85 && q.up < 0.17;
    const air = new Set(N.filter((i, j) => { const [a, b] = [N[j - 1], N[j + 1]]; return a !== undefined && b !== undefined && !K[i][4] && !K[b][4] && !own.has(i) && !own.has(b) && G[i] - max(G[a], G[b]) > 0.04 && T[b] - T[a] < 1.2; })), hops = j => air.has(N[j]); // both feet are in the air
    N.forEach((i, j) => { if (air.has(i)) G[i] = lerp(G[N[j - 1]], G[N[j + 1]], (T[i] - T[N[j - 1]]) / (T[N[j + 1]] - T[N[j - 1]])); });
    N.forEach((i, j) => { for (const h of 'FB') { if (hops(j)) { asked[h].set(i, null); continue; } const q = place(i, h), by = k => N[k] !== undefined && abs(T[N[k]] - T[i]) > JUMP && abs(G[N[k]] - G[i]) < 0.3 && down(place(N[k], h)); asked[h].set(i, down(q) || q && q.flat && q.up >= 0.17 && q.up < 0.6 && !taken(i) && (by(j - 1) || by(j + 1)) ? q : null); } });
    const ask = (i, h) => asked[h].get(i);
    const rest = (i, h) => ({ P: Q[i] + r.rest[h].A[0], y: floor(h, i) });
    const set = (h, q, t) => { cur[h] = q && { P: q.P, y: q.y, from: t }; };
    const stay = (h, t, z = cur[h].y, i) => { const q = cur[h], l = list[h], p = l[l.length - 1]; if (t > q.from + 1e-4) { if (p && p.stands && p.t1 === q.from && p.P === q.P && p.y === p.z && p.z === q.y && z === q.y) p.t1 = t; else l.push({ stands: 1, t0: q.from, t1: t, P: q.P, y: q.y, z, i }); q.from = t; } q.y = z; }; // i: it goes up or down in step with the body, on the way to that key
    const lift = (h, t0, t1, to, kind, far) => {
      const q = cur[h]; if (q) { t0 = max(t0, q.from); stay(h, t0); } t1 = max(t1, t0 + (to ? 0.08 : 0.03)); list[h].push({ t0, t1, P: q?.P, y: q?.y, Q: to?.P, z: to?.y, kind }); set(h, to, t1); if (to) falls.push([t1, kind, far, h]);
    };

    /* a way: ts are the seconds at which the body is over one foot after the other, the start and the end included; how: 1 walking, 2 running, for each step; far: how long each step is; end: where the feet stand at last */
    function march(ts, how, far, lead, end, late) {
      const M = ts.length - 1, X = ts.map(path), foot = i => i % 2 ? lead : OTHER[lead], put = [], t0 = ts[0]; for (const h of 'FB') if (!cur[h]) set(h, { P: X[0] + r.rest[h].A[0], y: r.root + ground(t0) + r.rest[h].y }, t0);
      put.push(cur[foot(0)]); for (let i = 1; i <= M + 1; i++) { const h = foot(i), l = min(1, far[min(i, M) - 1] / r.l / 1.1); put.push(i < M ? { P: X[i] + lerp(r.rest[h].A[0], (h === 'F' ? -0.13 : -0.21) * r.l, l), y: r.root + ground(ts[i]) + r.rest[h].y } : end[h]); }
      const part = (i, j, s) => { const d = X[j] - X[i], w = d < 0 ? -1 : 1, q = put[s ? j : i], k = s ? j : i, room = ((w > 0) === !!s ? AHEAD : BEHIND) * r.l + (s ? -w : w) * (q.P - X[k]); return min(how[j - 1] === 2 ? 0.36 : 0.6, max(0.1, room / max(1e-3, abs(d)))); }; // for how much of a step the foot stands before the body is over it (s), and after
      const lies = (i, t) => max(0, short(r, foot(i), [put[i].P, put[i].y], path(t), high(t), lean(t))), fit = (i, t) => { for (let k = 0; k < 12 && lies(i, t) > 0.16 * r.l; k++) t += (ts[i] - t) * 0.15; return t; }; // it leaves the ground sooner, and comes down later, where the leg would be too short: on stairs
      const down = [], off = []; for (let i = 0; i <= M; i++) { down.push(i ? fit(i, ts[i] - part(i - 1, i, 1) * (ts[i] - ts[i - 1])) : t0); off.push(i < M ? fit(i, ts[i] + part(i, i + 1, 0) * (ts[i + 1] - ts[i])) : ts[M]); }
      const early = cur[lead].from < t0 - 0.3 ? min(0.1, 0.3 * (ts[1] - t0)) : 0, dip = [[t0 - early, 0]]; // who walks goes down between two steps, and up over the leg that stands; who runs comes down on a bent one
      for (let i = 1; i <= M; i++) { const run = how[i - 1] === 2, a = down[i], b = off[i - 1], m = (a + b) / 2, S = run || a > b ? max(lies(i, a), lies(i - 1, b)) : max(lies(i, m), lies(i - 1, m)); if (i > 1) dip.push([ts[i - 1], run ? S + 0.07 * r.l : 0]); dip.push([m, run ? max(0, S - 0.03 * r.l) : S + 0.025 * r.l]); }
      dip.push([ts[M] + late, 0]); for (const q of dip) if (!dips.length || q[0] > dips[dips.length - 1][0] + 0.01) dips.push(q); else dips[dips.length - 1][1] = max(q[1], dips[dips.length - 1][1]);
      for (let i = 1; i <= M + 1; i++) if (i <= M || !put[i - 2] || abs(put[i].P - put[i - 2].P) > GRIP * r.l || abs(put[i].y - put[i - 2].y) > 0.1) lift(foot(i), i === 1 ? t0 - early : off[i - 2], i <= M ? down[i] : ts[M] + late, put[i], how[min(i, M) - 1], i <= M ? far[i - 1] : far[M - 1] / 2);
    }

    for (const h of 'FB') set(h, ask(N[0], h), min(0, T[N[0]]));
    for (let j = 0; j < N.length - 1; j++) {
      const s = N[j], e = N[j + 1], t0 = T[s], t1 = T[e], p = K[s][1], q = K[e][1], go = Q[e] - Q[s];
      if (t1 - t0 < JUMP || under(p) || under(q)) { for (const h of 'FB') { if (cur[h]) stay(h, t1); set(h, ask(e, h), t1); } continue; }
      const next = i => i < N.length ? wayTo(N[i]) : null, wait = i => i + 1 < N.length && !next(i + 1) && T[N[i + 1]] - T[N[i]] > 0.35;
      if (next(j + 1)) { // a way, and every other way that follows it without a stop
        const w = next(j + 1), ts = [t0], how = [], far = []; let i = j + 1;
        for (;; i++) { const v = next(i), a = T[N[i - 1]], b = T[N[i]], goes = !v.ts && abs(rolled(b) - rolled(a)) > 0.1, D = abs(path(b) - path(a)) / r.l, m = goes && D / v.n > 1.7 ? max(v.n, min(ceil(D / 1.4), Math.floor((b - a) / 0.26))) : v.n; // goes: the ground does; then only here it is known how far he gets
          for (let k = 1; k <= m; k++) { const t = v.ts ? v.ts[k - 1] : a + (b - a) * k / m, t0 = ts[ts.length - 1], l = abs(path(t) - path(t0)); how.push(goes ? l / r.l / (t - t0) > 3.2 ? 2 : 1 : v.foot); far.push(goes || v.ts || v.far == null ? l : v.far / v.n); ts.push(t); }
          const u = next(i + 1), a1 = K[N[i]][1], b1 = K[u ? N[i + 1] : N[i]][1]; if (!u || !!u.back !== !!v.back || (of(a1, 'turn') < 0) !== (of(b1, 'turn') < 0) || !level(a1) || (u.ts || v.ts) && (how.length % 2 ? OTHER[w.lead] : w.lead) !== u.lead) break; }
        const z = N[i]; march(ts, how, far, w.lead, { F: ask(z, 'F') || rest(z, 'F'), B: ask(z, 'B') || rest(z, 'B') }, wait(i) ? min(0.1, 0.2 * (ts[ts.length - 1] - ts[ts.length - 2])) : 0);
        for (const h of 'FB') if (!ask(z, h)) { stay(h, max(T[z], cur[h].from)); cur[h] = null; } j = i - 1; continue;
      }
      if (abs(G[e] - G[s]) > 0.9 * r.l || t1 - t0 < 0.12 && (abs(go) > 0.5 * r.l || abs(of(p, 'y') - of(q, 'y')) > 40)) { for (const h of 'FB') { if (cur[h]) stay(h, max(t0, cur[h].from)); set(h, ask(e, h), t1); } continue; } // he is let down, or drawn up, and the floor takes him along; or it goes too fast to see
      /* from one pose to the next: each foot stays, or is lifted once */
      const want = { F: ask(e, 'F'), B: ask(e, 'B') }, hop = hops(j) || hops(j + 1) ? 3 : 0, D = t1 - t0, need = {};
      for (const h of 'FB') {
        if (cur[h] && cur[h].from < t0) stay(h, t0);
        const q = cur[h], w = want[h], up = q && w ? abs(w.y - q.y) : 0; need[h] = q && w && (abs(w.P - q.P) > GRIP * r.l || up > 0.12 && up < 0.9 * r.l && D < 0.9 && w.y > floor(h, e) - 0.1) ? w.P - q.P || 0.001 : 0;
        /* who sits down, lies down or falls stands on his feet until the body has almost arrived; who gets up puts them on the ground first */
        const L = min(D, clamp(0.25 + 0.2 * abs(go) / r.l, 0.28, 0.6)), far = (P, y, t) => short(r, h, [P, y], path(t), high(t), lean(t)) > 0.2 * r.l;
        if (q && !w) { let t = t0; while (t < t1 - L && !far(q.P, q.y, t + 0.05)) t += 0.05; t = min(t, t1 - L); lift(h, t, t + L, null, hop, 0); }
        if (!q && w) { let t = t1; while (t > t0 + L && !far(w.P, w.y, t - 0.05)) t -= 0.05; t = max(t, t0 + L); lift(h, t - L, t, w, hop, 0.2); }
      }
      const both = need.F && need.B, most = max(abs(need.F), abs(need.B)), when = k => { let a = t0, b = t1; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if ((path(m) - Q[s]) / go < k) a = m; else b = m; } return (a + b) / 2; };
      const front = both && (need.F > 0) === (need.B > 0) ? (want.F.P > want.B.P) === (need.F > 0) ? 'F' : 'B' : abs(need.F) >= abs(need.B) ? 'F' : 'B';
      const afoot = p => abs(of(p, 'lean')) < 25 && ['F', 'B'].every(h => abs(stands(r, h, p).tip) < 0.87); if (both && abs(go) > 1.15 * r.l && D > 0.45 && afoot(p) && afoot(q)) { const m = max(1, Math.round(abs(go) / r.l / 1.3), Math.round(D * 0.7 / 0.5)), run = abs(go) / r.l / D > 3.4, k = min(m, max(1, Math.floor(D * 0.8 / (run ? 0.17 : 0.26)))), ts = [t0]; for (let i = 1; i < k; i++) ts.push(when(i / k)); ts.push(t1); march(ts, ts.slice(1).map(() => run ? 2 : 1), ts.slice(1).map(() => abs(go) / k), front, want, 0); }
      else if (most) {
        const L = min(D, both ? clamp(0.36 + 0.25 * most, 0.36, 0.75) : clamp(0.2 + 0.15 * most, 0.22, 0.45)), mid = abs(go) > 0.1 ? when(0.5) : (t0 + t1) / 2, a = clamp(mid - L / 2, t0, t1 - L), [u, v] = !both ? [1, 0] : L < 0.3 ? [0.7, 0.3] : [0.46, 0.54];
        const step = (h, a, b) => { const w = want[h], y = max(w.y, floor(h, e)); if (cur[h].y < floor(h, s) - 0.1) stay(h, max(a, cur[h].from), floor(h, s), e); lift(h, a, b, { P: w.P, y }, 0, abs(need[h]) / 2); };
        step(front, a, a + L * u); if (both) step(OTHER[front], a + L * v, a + L);
      }
      for (const h of 'FB') if (cur[h] && want[h] && cur[h].from < t1) stay(h, t1, want[h].y, e);
    }
    for (const h of 'FB') if (cur[h]) stay(h, 1e6); falls.sort((a, b) => a[0] - b[0]);

    /* ---------- a second of it ---------- */
    const height = (q, t) => { if (q.y === q.z) return q.y; const [a, b, k] = (q.i ? [q.t0, q.t1, t].map(t => share(q.i, t)) : [q.t0, q.t1, t]); return lerp(q.y, q.z, b > a ? clamp((k - a) / (b - a), 0, 1) : 1); };
    const tame = v => v > 0 ? v * soft(v / (0.1 * r.l)) : v, lacks = (h, q, t) => tame(short(r, h, [q.P, height(q, t)], path(t), high(t), lean(t))), LEAST = -0.3 * r.l;
    const need = (h, t) => { const q = find(list[h], t); if (!q) return -9; if (q.stands) return lacks(h, q, t); const k = clamp((t - q.t0) / (q.t1 - q.t0), 0, 1); return lerp(q.n0, q.n1, soft(k)) - 3.2 * r.l * (k * (1 - k)) ** 2; };
    const dip = t => { const d = dips; if (!d.length || t <= d[0][0] || t >= d[d.length - 1][0]) return 0; let lo = 0, hi = d.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (d[m][0] <= t) lo = m; else hi = m; } return lerp(d[lo][1], d[hi][1], soft((t - d[lo][0]) / (d[hi][0] - d[lo][0]))); };
    const cuts = [], cut = i => i < 1 || i >= n || T[i] - T[i - 1] < JUMP || under(K[i - 1][1]) !== under(K[i][1]); for (let i = 0; i <= n; i++) { let a = max(0, i - 1), b = i; while (a > 0 && !cut(a)) a--; while (b < n && !cut(b)) b++; cuts.push([a > 0 ? T[a] : -9, b < n ? T[b] - 1e-4 : 1e9]); } // from when to when nothing jumps
    const deep = t => max(dip(t), need('F', t), need('B', t)), sink = t => { const i = key(t), a = max(t - 0.04, cuts[i][0]), b = min(t + 0.04, cuts[i][1]); return min(0.4 * r.l, (deep(a) + 2 * deep(t) + deep(b)) / 4); };
    const onway = k => clamp((k - 0.08) / 0.68, 0, 1); // it moves on when it has left the floor, and comes down from above
    const tip = (h, t, q) => between(t, i => tips[h][i]) + (q.on && t < q.t0 + q.w0 ? q.on * (1 - soft((t - q.t0) / q.w0)) : 0) + (q.off && t > q.t1 - q.w1 ? q.off * soft((t - q.t1 + q.w1) / q.w1) : 0);
    const lowest = (a, f, e, u, n) => { const b = a - f + n, c = b + e; return u[1] - r.thigh * cos(a + n) - r.shin * cos(b) - r.foot * cos(c) + min(r.sole[0] * sin(c), r.sole[1] * sin(c)); }; // the lowest point of the sole
    const half = a => a - 2 * Math.PI * Math.round(a / (2 * Math.PI)), around = ([x, y], fast, u, n) => { const X = fast ? x - u[0] : x * cos(n) - y * sin(n), Y = fast ? u[1] - y : -x * sin(n) - y * cos(n); return [X, Y, atan2(X, Y)]; }; // a place as it is seen from the hip: how far to the front, how far down, in which direction
    const leg = (h, t, P, H, n) => {
      const q = find(list[h], t); if (!q) return null; if (q.stands) return solve(r, h, [q.P, height(q, t)], P, H, n, tip(h, t, q));
      const k = clamp((t - q.t0) / (q.t1 - q.t0), 0, 1), f = ease(q.f0, q.v0, q.f1, q.v1, k) + q.up * sin(Math.PI * k) ** 0.7, e = lerp(q.e0, q.e1, soft(k)) + q.flex * sin(Math.PI * k), u = hip(r, h, P, H, n);
      const at = (o, X) => { let c = lerp(q.c0, q.c1, soft(k)), a; for (let i = 0; i < 4; i++) { a = over(r, f, X - o * cos(c) - r.foot * sin(c), u, n); c = a + n - f + e; } return a; }; // the thigh, when that point of the sole is over X: the toe, which leaves the ground last, and then the heel, which comes down first
      if (!q.turn) { const w = soft(onway(k)); return [at(lerp(q.o0, q.o1, w), lerp(q.P + q.o0, q.Q + q.o1, w)), f, e]; }
      /* the ankle goes round the hip from the one place to the other, but not through the floor; a place that belongs to a pose goes along with the body */
      const s = soft(q.kind === 3 ? k : onway(k)), [x0, y0, b0] = around(q.A0, q.a, u, n), [x1, y1, b1] = around(q.A1, q.b, u, n), b = b0 + (q.round + half(b1 - b0 - q.round)) * s, D = lerp(hypot(x0, y0), hypot(x1, y1), s), x = D * sin(b), room = sqrt(max(0, r.least ** 2 - x * x));
      let y = D * cos(b), g, a; for (let i = 0; i < 4; i++) { const D = clamp(hypot(x, y), r.least, r.leg - 1e-4); g = acos(clamp((D * D - r.thigh ** 2 - r.shin ** 2) / (2 * r.thigh * r.shin), -1, 1)); a = atan2(x, y) + atan2(r.shin * sin(g), r.thigh + r.shin * cos(g)) - n; const d = lerp(q.L0, q.L1, s) + (q.kind === 3 ? 0 : q.a && q.b ? 0.08 : 0.05) * sin(Math.PI * k) ** 0.6 - lowest(a, g, e, u, n); if (d < 1e-3) break; y = max(y - d, room); }
      return [a, g, e];
    };
    for (const h of 'FB') { let last = null; for (let j = 0; j < N.length; j++) { const w = ask(N[j], h) || (last === null ? N.slice(j).map(i => ask(i, h)).find(Boolean) : null); if (w) last = w.tip || 0; tips[h][N[j]] = last || 0; } }
    /* the ways of the feet between two places: how the leg is when it leaves the ground, how it is when it comes down, and how far the knee is bent in between, so that the foot is clear of the floor */
    const posed = (h, t) => [0, 1].map(j => between(t, i => bends(r, h, K[i][1])[j])), pairs = [];
    for (const h of 'FB') list[h].forEach((q, i) => {
      if (q.stands) return; const a = list[h][i - 1], b = list[h][i + 1]; q.a = q.P === undefined ? null : a?.stands && a.t1 === q.t0 ? a : { P: q.P, y: q.y, z: q.y, t0: q.t0, t1: q.t0 }; q.b = q.Q === undefined ? null : b?.stands && b.t0 === q.t1 ? b : { P: q.Q, y: q.z, z: q.z, t0: q.t1, t1: q.t1 };
      q.n0 = q.a ? max(LEAST, lacks(h, q.a, q.t0)) : LEAST; q.n1 = q.b ? max(LEAST, lacks(h, q.b, q.t1)) : LEAST; pairs.push([h, q]);
      const d = q.a && q.b ? min(1, abs(q.Q - q.P) / r.l / 1.5) : 0.6, flat = t => abs(between(t, i => tips[h][i])) < 0.3; // the heel leaves the ground first, and comes down first
      if (q.a && q.kind !== 3 && flat(q.t0)) { q.a.off = -[0.4, 0.6, 0.7][q.kind] * d; q.a.w1 = min([0.1, 0.16, 0.08][q.kind], 0.6 * (q.a.t1 - q.a.t0)); } if (q.b && q.kind === 1 && flat(q.t1)) { q.b.on = 0.3 * d; q.b.w0 = min(0.1, 0.4 * (q.b.t1 - q.b.t0)); }
    });
    for (const [h, q] of pairs) {
      const { t0, t1 } = q, D = t1 - t0, E = 0.012, on = (s, t) => solve(r, h, [s.P, height(s, t)], path(t), high(t) - sink(t), lean(t), tip(h, t, s)), speed = (s, a, b, j) => (on(s, b)[j] - on(s, a)[j]) / (b - a) * D;
      [q.a0, q.f0, q.e0] = q.a ? on(q.a, t0) : [...posed(h, t0), 0]; [q.a1, q.f1, q.e1] = q.b ? on(q.b, t1) : [...posed(h, t1), 0]; q.v0 = q.v1 = 0; q.flex = q.kind === 2 ? 0 : 0.3; q.c0 = q.a0 + lean(t0) - q.f0 + q.e0; q.c1 = q.a1 + lean(t1) - q.f1 + q.e1; q.o0 = r.sole[q.c0 > 0.02 ? 0 : 1]; q.o1 = r.sole[q.c1 < -0.02 ? 1 : 0];
      if (q.a && t0 - q.a.t0 > E) q.v0 = clamp(speed(q.a, t0 - E, t0, 1), 0, 3); if (q.b && q.b.t1 - t1 > E) q.v1 = clamp(speed(q.b, t1, t1 + E, 1), -2, 1);
      const fits = (o, P, c, f, a, t) => abs(over(r, f, P + o - o * cos(c) - r.foot * sin(c), hip(r, h, path(t), high(t) - sink(t), lean(t)), lean(t)) - a) < 0.01, from = q.a && q.kind !== 3 && fits(q.o0, q.P, q.c0, q.f0, q.a0, t0), to = q.b && q.kind !== 3 && fits(q.o1, q.Q, q.c1, q.f1, q.a1, t1), low = t => high(t) - sink(t) < r.root - 0.3 * r.l;
      if (!from || !to || q.kind === 0 && (abs(q.c0) > 0.87 || abs(q.c1) > 0.87 || low(t0) || low(t1))) { // not a step of somebody who stands
        const body = t => [hip(r, h, path(t), high(t) - sink(t), lean(t)), lean(t)], place = (s, a, f, t) => { const [u, n] = body(t), x = r.thigh * sin(a) + r.shin * sin(a - f), y = -r.thigh * cos(a) - r.shin * cos(a - f); return s ? [u[0] + x * cos(n) - y * sin(n), u[1] + x * sin(n) + y * cos(n)] : [x, y]; }, under = (s, a, f, e, y, t) => s ? y : min(r.root + ground(t), lowest(a, f, e, ...body(t)));
        q.turn = 1; q.flex = q.a && q.b && q.kind !== 3 ? q.flex : 0; q.A0 = place(q.a, q.a0, q.f0, t0); q.A1 = place(q.b, q.a1, q.f1, t1); q.L0 = under(q.a, q.a0, q.f0, q.e0, q.y, t0); q.L1 = under(q.b, q.a1, q.f1, q.e1, q.z, t1); const [u, n] = body(t0); q.round = half(around(q.A1, q.b, u, n)[2] - around(q.A0, q.a, u, n)[2]); continue;
      }
      const d = min(1, abs(q.Q - q.P) / r.l / 2.5), base = lerp(q.f0, q.f1, 0.4), top = max(0.1, 2.6 - base); q.up = min(top, max(0.1, RAD * [24 + 40 * d, 38 + 24 * d, 58 + 60 * d][q.kind] - base));
      const on5 = [0.2, 0.35, 0.5, 0.65, 0.8].map(k => { const t = lerp(t0, t1, k), n = lean(t), P = path(t), H = high(t) - sink(t); return [t, P, H, n, hip(r, h, P, H, n), lerp(q.y, q.z, soft(k)) + 0.08 * sin(Math.PI * onway(k))]; });
      for (let j = 0; j < 12 && q.up < top && !on5.every(([t, P, H, n, u, y]) => lowest(...leg(h, t, P, H, n), u, n) >= y); j++) q.up = min(top, q.up + 0.1);
    }
    return { r, list, falls, dips, path, ground, rolled, sink, leg, taken: T.map((t, i) => i && taken(i) ? [T[i - 1], t] : 0).filter(Boolean) };
  }
  /* ---------- dogs ---------- */
  /* On his way a dog trots: a foreleg and the hind leg of the other side stand while the other two go forward. His legs are of one piece. So the body comes down as far as they are apart, and a leg that is lifted is drawn up a little.
     In a leap he pushes off with the hind legs, flies, comes down on the forelegs, and gathers: the hind legs come down close to where these were. */
  const PAWS = { armF: 0, thB: 0, armB: 1, thF: 1 }, lift = k => sin(Math.PI / 2 * clamp(min(k, 1 - k) / 0.2, 0, 1)); // a paw is lifted before it goes far
  function leaping({ t0, t1, x0, D, d, n }, path, R) { // y: how high he is, e: how far he rears; off and air: fore and hind, how far the paws are from their places under the body, and how high above the ground
    const P = (t1 - t0) / n, v = D / (t1 - t0), hold = min(0.3 * P, 0.7 / v), ends = min(0.3 * P, 0.36 / v), X = t => abs(path(t) - x0), down = o => sqrt(R * R - o * o) - R, low = down(hold * v / 2), top = min(0.32, 0.16 + 0.07 * d), E = 5 * RAD, quarter = Math.PI / 2;
    const fore = k => !k ? 0 : k === n ? D : X(t0 + k * P - hold / 2), hind = k => !k ? 0 : k === n ? D : X(t0 + k * P + hold / 2), swing = (a, b, k, way) => [lerp(a, b, soft(k)) + way * 0.2 * sin(Math.PI * k) ** 2, 0.12 * lift(k)];
    const at = t => { const k = min(n - 1, max(0, Math.floor((t - t0) / P))), a = t0 + k * P, b = a + P; return { k, a, b, up: a + (k ? hold : ends), on: b - (k < n - 1 ? hold : ends) }; }; // up: he leaves the ground, on: he is down again
    return { falls: Array.from({ length: n }, (_, k) => { const { b, on } = at(t0 + (k + 0.5) * P); return [[on, 2, d, 'F'], [b, 2, d, 'B']]; }).flat(), at(t) {
      const { k, a, b, up, on } = at(t), s = X(t), y0 = k ? low : down(X(up)), y1 = k < n - 1 ? low : down(D - X(on)), q = (t - up) / (on - up), [f, fa] = t < on ? swing(fore(k), fore(k + 1), (t - a) / (on - a), 1) : [fore(k + 1), 0], [h, ha] = t < up ? [hind(k), 0] : swing(hind(k), hind(k + 1), (t - up) / (b - up), -1);
      const y = t < up ? (k ? low : down(s)) : t < on ? lerp(y0, y1, q) + top * 4 * q * (1 - q) : k < n - 1 ? low : lerp(y1, 0, soft((t - on) / (b - on))), e = E * (t < up ? sin(quarter * (t - a) / (up - a)) : t < on ? cos(Math.PI * q) : -cos(quarter * (t - on) / (b - on)));
      return { y, e, wag: -2.4 * e, off: [f - s, h - s], air: [fa, ha] };
    } };
  }
  function trots(c) {
    const d = KT.CAST[c.who.split('#')[0]]?.(); if (d?.rig !== 'dog') return null; const K = c.play, T = K.map(k => k[0]), l = d.leg ?? 1, LONG = { arm: 0.8, th: 1.96 * l }, root = 1.96 * l + (d.sole ?? 0.16), x = i => of(K[i][1], 'x') / 100;
    const path = t => { let i = K.findIndex(k => k[0] > t); if (i < 0) return x(K.length - 1); if (!i) return x(0); const D = T[i] - T[i - 1], k = D < JUMP ? 0 : (t - T[i - 1]) / D; return lerp(x(i - 1), x(i), K[i][2] ? lerp(k, soft(k), 0.35) : soft(k)); };
    const ways = K.flatMap(([, , , , w], i) => { if (!w?.n) return []; let s = i - 1; while (s > 0 && K[s][3] !== undefined) s--; const D = abs(x(i) - x(s)); return D > 0.05 && !under(K[i][1]) && !under(K[s][1]) ? [{ t0: T[s], t1: T[i], x0: x(s), D, d: D / w.n, n: w.n, side: w.side || 0, leap: w.leap }] : []; }); for (const w of ways) if (w.leap) w.leap = leaping(w, path, LONG.th);
    const falls = ways.flatMap(w => w.leap ? w.leap.falls : Array.from({ length: w.n + 1 }, (_, i) => { let a = w.t0, b = w.t1; for (let k = 0; k < 16; k++) { const m = (a + b) / 2; if (abs(path(m) - w.x0) < min(1, (i + 0.5) / w.n) * w.D) a = m; else b = m; } return [b, (w.t1 - w.t0) / w.n < 0.3 ? 2 : 1, w.d, (i + w.side) % 2 ? 'B' : 'F']; }));
    const step = t => { // where the two pairs are, seen from the places under his body
      const w = ways.find(w => t > w.t0 && t < w.t1); if (!w) return null; if (w.leap) return w.leap.at(t); const s = clamp(abs(path(t) - w.x0), 0, w.D), j = Math.floor(s / w.d + 0.5), a = max(0, (j - 0.5) * w.d), k = (s - a) / max(1e-6, min(w.D, (j + 0.5) * w.d) - a), go = (j + w.side) % 2;
      return { go, off: { [go]: lerp(max(0, (j - 1) * w.d), min(w.D, (j + 1) * w.d), soft(k)) - s, [1 - go]: min(w.D, j * w.d) - s }, up: min(0.13, 0.3 * w.d) * lift(k), wag: 10 * RAD * sin(Math.PI * s / w.d) * soft(min(s, w.D - s) / (0.3 * w.d)) };
    };
    /* between the ways: where every paw stands at every key. If its place hardly changes it stays where it is, else it takes a step. slack: how far that is from where the key would have it */
    const joint = (p, j, e) => { const [x, y] = d.parts[j].at.map(v => v / 100), arm = j[0] === 'a'; return { long: LONG[arm ? 'arm' : 'th'], e: arm ? e : 0, x: arm ? x * cos(e) - y * sin(e) : x, y: root + p.y / 100 + (arm ? x * sin(e) + y * cos(e) : y) }; };
    const stands = Object.fromEntries(Object.keys(PAWS).map(j => { const S = []; K.forEach(([, p, , , way, g], i) => {
      const o = { y: 0, ...p }, turn = of(p, 'turn'); if (under(p) || abs(of(p, 'lean')) > 10 || abs(turn) < 0.99) return S.push(null); const q = joint(o, j, of(p, 'torso') * RAD), b = of(p, j) * RAD + q.e, W = x(i) + turn * (q.x + q.long * sin(b)), on = q.y - q.long * cos(b) - (g || 0) / 100 < 0.07, was = S[i - 1];
      const stay = on && was?.on && was.turn === turn && !way?.n && !K[i + 1]?.[4]?.n && abs(W - was.W) < 0.2; S.push({ W: stay ? was.W : W, slack: stay ? was.W - W : 0, on, turn, g: g || 0 }); }); return [j, S]; }));
    const still = (t, now) => {
      let i = K.findIndex(k => k[0] > t); if (i < 0) i = K.length; if (!i) return null; const k = i < K.length ? T[i] - T[i - 1] < JUMP ? 0 : (t - T[i - 1]) / (T[i] - T[i - 1]) : 0, e = now.torso * RAD, out = { wag: 0, rear: 0 };
      for (const j in PAWS) {
        const A = stands[j][i - 1], B = stands[j][i] ?? A; if (!A || !A.on || i < K.length && !stands[j][i] || A.turn !== B.turn) continue; const q = joint(now, j, e), b = now[j] * RAD + q.e; let W = A.W, H = q.y - A.g / 100;
        if (!B.on || A.g !== B.g) { if (!A.slack) continue; W = now.x / 100 + A.turn * (q.x + q.long * sin(b)) + A.slack * (1 - soft(k)); H = q.long * cos(b); }
        else if (abs(B.W - A.W) > 0.01) { const u = clamp((k - (j.endsWith('F') ? 0 : 0.3)) / 0.7, 0, 1); W = lerp(A.W, B.W, soft(u)); H -= min(0.1, 0.03 + 0.12 * abs(B.W - A.W)) * lift(u); }
        const o = (W - now.x / 100) * A.turn - q.x, L = hypot(o, H); out[j] = { a: asin(clamp(o / L, -1, 1)) - q.e, up: q.long - L };
      }
      return out;
    };
    return { falls, sink: t => { const q = step(t); return !q ? 0 : q.air ? -q.y : LONG.th - sqrt(LONG.th ** 2 - q.off[1 - q.go] ** 2); }, paws(t, now) {
      const q = step(t); if (!q) return still(t, now); const e = now.torso * RAD + (q.e || 0), out = { wag: q.wag, rear: q.e || 0 };
      for (const j in PAWS) { // each paw keeps the place it has when he stands
        const arm = j[0] === 'a', { long, e: r, y } = joint(now, j, e), p = q.air ? +!arm : PAWS[j], air = q.air ? q.air[p] : p === q.go ? q.up : 0, own = now[j] * RAD + (arm ? now.torso * RAD : 0), o = clamp(q.off[p] + long * sin(own), -0.9 * long, 0.9 * long), far = hypot(o, y - air), L = q.air && air ? min(long, far) : far;
        out[j] = { a: asin(o / L) - r, up: long - L };
      }
      return out;
    } };
  }

  /* any joint of a part at any second, as the stage reads it; quick when the seconds come one after the other */
  const reader = K => { let i = 0; return (t, j) => {
    while (i < K.length && K[i][0] <= t) i++; while (i && K[i - 1][0] > t) i--; if (!i || i === K.length) return of(K[i ? i - 1 : 0][1], j);
    const [t0, p] = K[i - 1], [t1, q, flow] = K[i], D = t1 - t0, k = D < JUMP ? 0 : (t - t0) / D; return lerp(of(p, j), of(q, j), flow ? lerp(k, soft(k), 0.35) : soft(k));
  }; };

  /* ---------- a horse that is a puppet ---------- */
  /* Its legs are of two pieces. The hooves stay where they stand, whatever the body does over them: it strains, it is struck, it trembles. hauls, in the cue: [from, to, steps]: then it goes on, two hooves at a time, crosswise, the hind one a little before the fore one. When it sinks to its knees the forelegs fold, and the hoof leaves the ground between the two bends of FOLD.
     hooves, in the drawing: for each leg the middle of the sole, on its lower piece, and where that stands, seen from the middle of the hips. */
  const CANNON = { thF: 'shF', thB: 'shB', armF: 'foreF', armB: 'foreB' }, FOLD = [38, 70];
  function hauls(c) {
    const d = KT.CAST[c.who.split('#')[0]]?.(); if (d?.rig !== 'beast' || !d.hooves) return null; const K = c.play, root = 1.96 * d.leg + (d.sole ?? 0.16);
    const at = reader(K);
    const limbs = Object.entries(CANNON).map(([j, u]) => { const arm = j[0] === 'a', s = d.parts[j].scale ?? 1, [a, b] = [d.parts[u].at, d.hooves[j][0]].map(([x, y]) => [x / 100 * s, -y / 100 * s * (arm ? 1 : d.leg)]); return { j, u, arm, at: d.parts[j].at.map(v => v / 100), A: hypot(...a), B: hypot(...b), a: atan2(...a), b: atan2(...b), rest: d.hooves[j][1], pair: PAWS[j], bend: arm ? -1 : 1 }; }); // bend: the hock points back, the knee to the front
    const hip = (q, e) => { const [x, y] = q.at; return q.arm ? [x * cos(e) - y * sin(e), x * sin(e) + y * cos(e)] : [x, y]; }, folds = (q, v) => q.arm ? soft((-v - FOLD[0]) / (FOLD[1] - FOLD[0])) : 0;
    let X = at(K[0][0], 'x') / 100; const start = X, ways = (c.hauls || []).map(([t0, t1, n], i) => { const x0 = X, D = at(t1, 'x') / 100 - X; X += D; return { t0, t1, n, x0, D, d: D / n, side: i % 2 }; });
    const place = (q, t) => { // where a hoof is, but for its rest, and how high
      let w = null; for (const v of ways) if (t > v.t0) w = v; if (!w) return [start, 0]; if (t >= w.t1) return [w.x0 + w.D, 0];
      const s = clamp(at(t, 'x') / 100 - w.x0, 0, w.D), j = Math.floor(s / w.d + 0.5); if (q.pair !== (j + w.side) % 2) return [w.x0 + min(w.D, j * w.d), 0];
      const a = max(0, (j - 0.5) * w.d), b = min(w.D, (j + 0.5) * w.d), k = clamp(((s - a) / max(1e-6, b - a) - (q.arm ? 0.2 : 0)) / 0.8, 0, 1), u = max(0, (j - 1) * w.d), v = min(w.D, (j + 1) * w.d); return [w.x0 + lerp(u, v, soft(k)), min(0.16, 0.05 + 0.3 * (v - u)) * lift(k)];
    };
    const falls = ways.flatMap(w => Array.from({ length: w.n + 1 }, (_, i) => { let a = w.t0, b = w.t1; for (let k = 0; k < 16; k++) { const m = (a + b) / 2; if (at(m, 'x') / 100 - w.x0 < min(1, (i + 0.5) / w.n) * w.D) a = m; else b = m; } return [b, 1, 0.75, (i + w.side) % 2 ? 'B' : 'F']; })); // short steps, but heavy ones
    return { falls, hauls: true, sink: t => max(0, ...limbs.map(q => { const [x, y] = hip(q, at(t, 'torso') * RAD), [P, up] = place(q, t), o = P + q.rest - at(t, 'x') / 100 - x, L = q.A + q.B - 0.004; return (root + at(t, 'y') / 100 + y - up - sqrt(max(0.3, L * L - o * o))) * (1 - folds(q, at(t, q.u))); })), paws(t, now, moved = 0) {
      const out = {};
      for (const q of limbs) {
        const e = q.arm ? now.torso * RAD : 0, [x, y] = hip(q, e), H = root + now.y / 100 + y, w = folds(q, now[q.u]), [P, up] = place(q, t), { A, B } = q; let X = P + q.rest - now.x / 100 - moved - x, Y = H - up;
        if (w) { const a = now[q.j] * RAD + e, b = a + now[q.u] * RAD + q.b; X = lerp(X, A * sin(a + q.a) + B * sin(b), w); Y = lerp(Y, min(H - 0.06, A * cos(a + q.a) + B * cos(b)), w) - 0.24 * sin(Math.PI * w); } // the hoof as the pose has it
        const D = clamp(hypot(X, Y), 0.4, A + B - 1e-4), f = acos(clamp((D * D - A * A - B * B) / (2 * A * B), -1, 1)), r = atan2(X, Y) - q.bend * atan2(B * sin(f), A + B * cos(f)); out[q.j] = [r - q.a - e]; out[q.u] = [q.bend * f + q.a - q.b];
      }
      return out;
    } };
  }

  /* ---------- an insect, seen from above ---------- */
  /* Three feet stand while the other three go forward: the first and the last of one side, and the middle one of the other. As soon as three of them are left behind by FAR, they are put down again where the body will be in a moment. So it finds its feet on every way, also when it turns, and on somebody's coat (pin) as on the ground. If it only rocks, they are put down anew now and then. Its legs are of one piece: they turn on the body, and are drawn out or in a little. When they are curled up, the pose has them. */
  const SIX = { armF: 0, armB: 0, skU: 0, thF: 1, thB: 1, shF: 1 }, FAR = 0.13, REPOSE = 0.55;
  function crawls(c) {
    const d = KT.CAST[c.who.split('#')[0]]?.(); if (d?.rig !== 'beast' || !d.parts.armF?.tip) return null; const K = c.play, pins = c.pin, sizes = Object.fromEntries((cueOf(c)?.cast || []).map(a => [a.who, a.size ?? 1.2]));
    const at = reader(K);
    const legs = Object.keys(SIX).map(j => { const p = d.parts[j], [x, y] = p.at.map(v => v / 100), [a, b] = p.tip.map(v => v / 100), r = RAD * REST[j]; return { j, x, y, long: hypot(a, b), way: atan2(b, a), rest: [x + a * cos(r) - b * sin(r), y + a * sin(r) + b * cos(r)], set: SIX[j] }; }), big = legs[0].long / 0.71; // big: against the one that is drawn in its own size
    const frame = t => { // the middle of its body, which way that is turned, and what it sits on
      const n = at(t, 'torso') * RAD; if (!pins) return { X: at(t, 'x') / 100, Y: at(t, 'y') / 100, n, m: at(t, 'turn') < 0 ? -1 : 1, on: under({ y: at(t, 'y') }) };
      let i = 0; while (i < pins.length - 1 && t >= pins[i + 1][0]) i++; const p = pins[i], q = pins[i + 1], k = q && q[1] === p[1] && q[2] === p[2] ? soft((t - p[0]) / (q[0] - p[0])) : 0, [x, y, r] = [3, 4, 5].map(j => lerp(p[j] || 0, (q || p)[j] || 0, k)), g = (sizes[p[1]] ?? 1.2) / (c.size ?? 1.2);
      return { X: x * g, Y: y * g, n: r * RAD + n, m: 1, on: p[1] + p[2] + (p[6] < 0) };
    };
    const put = (F, [x, y]) => { const u = cos(F.n), v = sin(F.n); return [F.X + F.m * (x * u - y * v), F.Y + x * v + y * u]; }, held = t => { const g = (c.glides || []).find(([a, b]) => t > a && t < b); return g ? g[0] : t; };
    const end = min(c.on?.[1] ?? 1e9, K[K.length - 1][0] + 1), sets = [[], []], stand = [[], []], last = [-9, -9]; let F = null; // sets: for either three, what they do: [from, to, where they were, where they come to]
    for (let t = c.on?.[0] ?? K[0][0]; t <= end; t = min(t + 0.02, pins?.find(p => p[0] > t)?.[0] ?? 1e9)) { // also at the very moment when it comes round an edge
      if (held(t) !== t) { F = null; continue; } const G = frame(t), idle = F && F.X === G.X && F.Y === G.Y && F.n === G.n; if (!F || F.on !== G.on || F.m !== G.m || hypot(G.X - F.X, G.Y - F.Y) > 0.3 || abs(G.n - F.n) > 0.4) for (const s of [0, 1]) { stand[s] = legs.map(l => put(G, l.rest)); sets[s].push([t, t, stand[s], stand[s]]); last[s] = t - s * REPOSE / 2; } F = G; if (idle) continue;
      for (const s of last[0] <= last[1] ? [0, 1] : [1, 0]) {
        if (t < last[0] || t < last[1]) break; let off = 0; for (let i = 0; i < 6; i++) if (legs[i].set === s) { const [x, y] = put(G, legs[i].rest); off = max(off, hypot(x - stand[s][i][0], y - stand[s][i][1])); } if (off < FAR * big && !(off > 0.015 * big && t - last[s] > REPOSE)) continue;
        const V = frame(t + 0.03), v = (hypot(V.X - G.X, V.Y - G.Y) / big + 0.6 * abs(V.n - G.n)) / 0.03, D = clamp(0.11 / v, 0.05, 0.1), soon = t + 1.9 * D, H = frame(soon), to = H.on === G.on && H.m === G.m && hypot(H.X - G.X, H.Y - G.Y) < big && held(soon) === soon ? H : G, next = legs.map(l => put(to, l.rest)); sets[s].push([t, t + D, stand[s], next]); stand[s] = next; last[s] = t + D; break; // the faster it is, the quicker the step
      }
    }
    return { sink: () => 0, falls: K.flatMap(([t, p, , foot], i) => foot ? [[t, 1, abs(of(p, 'x') - of(K[max(0, i - 2)][1], 'x')) / 100, i % 4 ? 'B' : 'F']] : []), paws(t, now) {
      const T = held(t), F = frame(T), w = 1 - soft((abs(now.armF - REST.armF) - 40) / 25), out = {};
      legs.forEach((l, i) => {
        const L = sets[l.set], own = now[l.j] * RAD; let lo = 0, hi = L.length - 1; if (hi < 0 || !w) { out[l.j] = [own, 0]; return; } while (lo < hi) { const m = (lo + hi + 1) >> 1; if (L[m][0] <= T) lo = m; else hi = m - 1; } const [a, b, from, to] = L[lo], k = b > a ? clamp((T - a) / (b - a), 0, 1) : 1, x = (lerp(from[i][0], to[i][0], soft(k)) - F.X) * F.m, y = lerp(from[i][1], to[i][1], soft(k)) - F.Y, u = cos(F.n), v = sin(F.n), X = x * u + y * v - l.x, Y = y * u - x * v - l.y; // seen from where the leg sits
        let g = atan2(Y, X) - l.way; g -= 2 * Math.PI * Math.round(g / (2 * Math.PI)); out[l.j] = [own + (g - own) * w, (clamp((hypot(X, Y) - l.long) / big, -0.2, 0.16) - 0.06 * sin(Math.PI * k)) * big * w];
      });
      return out;
    } };
  }

  const plans = new WeakMap(); KT.tread = c => { if (!plans.has(c)) plans.set(c, plan(c) || trots(c) || hauls(c) || crawls(c)); return plans.get(c); };

  KT.sink = (f, t) => f.sink(t);
  KT.footing = (f, t, now, moved = 0) => {
    if (f.paws) return f.paws(t, now, moved);
    const { r } = f, P = f.path(t) + moved, H = r.root + now.y / 100, out = {};
    for (const h of 'FB') { const q = f.leg(h, t, P, H, RAD * now.lean); if (!q) { out[h] = null; continue; } const [a, k, e] = q, b = a - k; out[h] = { th: a / RAD, sh: -k / RAD, foot: e / RAD, x: r.hip[h][0] + r.thigh * sin(a) + r.shin * sin(b), y: r.hip[h][1] - r.thigh * cos(a) - r.shin * cos(b), tip: (b + e) / RAD }; } // x, y: the ankle; foot: how far the shoe is turned against the shin, tip: against the body
    return out;
  };
  KT.LEGS = { legs, stands, solve, find, ankle };
})();
