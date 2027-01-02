/* The theatre: flats in depth, puppets on strings, light, set changes and the camera. */
(() => {
  const KT = (window.KT ||= {});
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
  const settle = t => { t = Math.max(0, Math.min(1, t)); return 1 - Math.pow(1 - t, 3) * Math.cos(t * 5.2); }; // slides home and rocks a little
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = t => Math.max(-1, Math.min(1, t));

  KT.boot = function (THREE, host, { still = matchMedia('(prefers-reduced-motion: reduce)').matches, onReady } = {}) {
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene(), BLOCK = new THREE.Color().setRGB(0.035, 0.032, 0.036);
    scene.background = BLOCK;
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 120);
    const lights = KT.makeLights(THREE);
    const BASE = 18; // camera distance at which 1 unit is measured
    let quality = 1;
    let W = 1, H = 1, view = { h: 9.7, half: 8, phone: false, drape: 1.55 };

    /* ---------- building ---------- */
    const lineFreq = z => 13.5 * BASE / (BASE - z);
    /* a floor that goes by under the people (rolls: [from, to]) lies there several times, every other time mirrored, so that it has no end and no seam */
    const rollsOn = (m, w, [a, b]) => { for (let d = a; d <= b; d++) if (d) { const c = new THREE.Mesh(m.geometry, m.material); c.position.x = d * w; if (d % 2) c.scale.x = -1; m.add(c); } };
    /* the parts that move by themselves are plates of their own: a leg hangs from the hip, its lower half from the knee, a wheel from its axle (limb, stump and turning in sets.js) */
    function hang(m, p, look) {
      const bit = (q, at, from, z) => { const g = new THREE.Group(), c = new THREE.Mesh(new THREE.PlaneGeometry(q.w, q.h), KT.plateMaterial(THREE, lights, q, look)); g.position.set(at[0] - from[0], at[1] - from[1], z); c.position.set(q.x0 + q.w / 2 - at[0], q.y0 + q.h / 2 - at[1], 0); g.add(c); return g; };
      const to = (a, b) => [Math.hypot(b[0] - a[0], b[1] - a[1]), Math.atan2(b[1] - a[1], b[0] - a[0])];
      return p.parts.map(l => {
        const up = bit(l.up, l.a, [p.x0 + p.w / 2, p.y0 + p.h / 2], l.far ? -0.012 * l.far : 0.012), at = up.position.clone(); m.add(up); if (l.R) return { ...l, up, at };
        const [la, ra] = to(l.a, l.b || l.c); if (!l.low) return { ...l, up, at, la, lb: 0, ra };
        const low = bit(l.low, l.b, l.a, -0.003), [lb, rb] = to(l.b, l.c); up.add(low); return { ...l, up, low, at, la, lb, ra, rb };
      });
    }
    function flat(f) {
      const p = f.p, g = new THREE.PlaneGeometry(p.w, p.h), z = f.z, look = { freq: f.freq ?? lineFreq(z), self: f.self, curve: f.curve ?? 3.2, bump: 6, spot: f.spot, spotK: f.spotK, rim: 0.7, seed: (z * 13.7) % 17 };
      const m = new THREE.Mesh(g, KT.plateMaterial(THREE, lights, p, look)), parts = p.parts.length ? hang(m, p, look) : null;
      const node = new THREE.Group();
      node.add(m);
      if (f.floor !== undefined) { m.rotation.x = -Math.PI / 2; m.position.set(p.x0 + p.w / 2 + (f.shift || 0), f.floor, z + p.h / 2); if (f.rolls) rollsOn(m, p.w, f.rolls); }
      else { const k = f.scale || 1; m.scale.setScalar(k); m.position.set((p.x0 + p.w / 2) * k + (f.shift || 0), (p.y0 + p.h / 2) * k, z); }
      node.userData = { from: f.from, z, id: f.id, drift: f.drift, jog: f.jog, near: f.near, on: f.on, stride: f.stride, grows: f.grows, parts, mesh: m, home: m.position.clone(), plate: p, k: f.scale || 1, hinge: f.hinge === undefined ? undefined : f.hinge * (f.scale || 1) + (f.shift || 0) };
      return node;
    }
    /* What reaches the end of the stage goes on, mirrored, beyond it: on a wide screen or with the view turned aside one would otherwise see past it. Not where a neighbour stands already. */
    function goOn(nodes) {
      const wide = nodes.filter(n => { const { plate: p, z, hinge, drift, mesh } = n.userData; return hinge === undefined && !drift && !mesh.rotation.x && z <= -3.5 && p.w >= 12 && p.y0 <= 0.01 && (p.h >= 5 || p.w >= 25); }); // walls and skies, and whatever is low but as wide as the stage: hills, fences, grass
      for (const n of wide) {
        const { plate: p, z, mesh } = n.userData, ends = [[-1, -p.x0], [1, p.x0 + p.w]];
        n.userData.sides = ends.filter(([d, end]) => end >= 12.9 && end <= 24 && !wide.some(q => q !== n && Math.abs(q.userData.z - z) < 0.3 && (d < 0 ? -q.userData.plate.x0 : q.userData.plate.x0 + q.userData.plate.w) > end + 1)).map(([d]) => { const c = new THREE.Mesh(mesh.geometry, mesh.material); c.scale.x = -1; c.position.x = d * p.w; mesh.add(c); return c; });
      }
    }
    const built = new Map(); // most recently used last
    function dropSet(s) {
      scene.remove(s.group);
      s.group.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.uniforms.map.value.dispose(); o.material.dispose(); } });
    }
    function buildSet(cue) {
      const name = cue.set + JSON.stringify(cue.with || 0);
      if (built.has(name)) { const s = built.get(name); built.delete(name); built.set(name, s); return s; }
      for (const [k, s] of built) { if (built.size < 5) break; if (s !== cur && s !== old) { built.delete(k); dropSet(s); } }
      const def = KT.SETS[cue.set](cue.with || {}), group = new THREE.Group(), nodes = def.flats.map(flat); goOn(nodes);
      nodes.sort((a, b) => a.userData.z - b.userData.z);
      group.add(...nodes);
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(def.floor.w, def.floor.h), KT.plateMaterial(THREE, lights, def.floor, { freq: 9, bump: 3, curve: 1.5 }));
      fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, -def.floor.h / 2 + 0.2);
      const floor = new THREE.Group(); floor.add(fl); floor.userData = { from: 'down', z: -20, id: 'mainfloor', mesh: fl, home: fl.position.clone(), k: 1 }; if (def.rolls) rollsOn(fl, def.floor.w, def.rolls); nodes.unshift(floor); group.add(floor);
      group.visible = false; scene.add(group);
      const s = { group, nodes }; built.set(name, s); return s;
    }
    const OFF = { up: [0, 15, 0], down: [0, -11, 0], left: [-27, 0, 0], right: [27, 0, 0] };
    function placeSet(s, t, out) { // t: 0 away, 1 home
      const n = s.nodes.length;
      s.nodes.forEach((d, i) => {
        const o = OFF[d.userData.from], k = out ? ease(t * 1.7 - (n - i) / n * 0.7) : settle(t * 1.7 - i / n * 0.7);
        d.position.set(o[0] * (1 - k), o[1] * (1 - k), 0); if (d.userData.sides) for (const c of d.userData.sides) c.visible = Math.abs(d.position.x) < 6; // not while it waits beside the stage
      });
      s.group.visible = t > 0.001;
    }

    const JUMP = 0.045; // two keys closer together than this are a jump: nothing is ever drawn half-way between the two places
    const track = (keys, time) => { // [[seconds, {x, y, r, w, s, hop}], ...]; w: width of a door that turns on its hinge, 1 shut, 0 edge-on; s: size of something that spreads from the middle of its plate (grows: true); hop: how high it jumps on its way to this key
      if (time <= keys[0][0]) return keys[0][1];
      for (let i = 1; i < keys.length; i++) if (time < keys[i][0]) { const d = keys[i][0] - keys[i - 1][0], q = (time - keys[i - 1][0]) / d, k = d < JUMP ? 0 : ease(q), a = keys[i - 1][1], b = keys[i][1], o = {}; for (const n of ['x', 'y', 'r']) o[n] = lerp(a[n] || 0, b[n] || 0, k); o.w = lerp(a.w ?? 1, b.w ?? 1, k); o.s = lerp(a.s ?? 1, b.s ?? 1, k); if (b.hop) { o.y += b.hop * 4 * q * (1 - q); o.r += b.hop * 0.45 * Math.cos(Math.PI * q) * Math.sign((b.x || 0) - (a.x || 0)); } return o; }
      return keys[keys.length - 1][1];
    };
    const upTo = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
    const going = (cue, time) => !cue.stop ? 1 : Array.isArray(cue.stop[0]) ? cue.stop.reduce((k, [a, b = 1e6]) => k * (1 - upTo(time, a, a + 0.5) * (1 - upTo(time, b, b + 0.5))), 1) : 1 - upTo(time, ...cue.stop); // stop: [from, to]: the horses are pulled up, nothing jogs any more; [[from, till], ...]: they stand still in between
    /* An animal that is one flat plate walks as people do: a hoof that stands stays where it is while the body goes on, and the other two go forward. Every way is cut into steps of about the same length. on: a piece of land that goes by (drift) under him. */
    const gone = (u, cue, t) => cue.moves?.[u.id] ? track(cue.moves[u.id], t).x || 0 : 0;
    function ways(u, cue) {
      const leg = Math.max(0, ...u.parts.map(l => l.R ? 0 : l.la + l.lb)) * u.k, K = cue.moves?.[u.id] || [], W = [], step = v => Math.min(0.95 * leg, Math.max(0.6 * leg, 0.3 * v)), up = w => { w.up = Math.min(0.17 * leg, 0.24 * w.d); return w; }; let w = null;
      if (u.on) { const v = cur.nodes.find(n => n.userData.id === u.on).userData.drift.v; return [up({ v, dir: -Math.sign(v), d: step(Math.abs(v)) })]; }
      for (let i = 1; i < K.length; i++) { const a = K[i - 1][1].x || 0, d = (K[i][1].x || 0) - a; if (K[i][0] - K[i - 1][0] < JUMP || Math.abs(d) < 0.03) w = null; else if (w && w.dir === Math.sign(d)) { w.t1 = K[i][0]; w.D += Math.abs(d); } else W.push(w = { t0: K[i - 1][0], t1: K[i][0], x0: a, dir: Math.sign(d), D: Math.abs(d) }); }
      for (const w of W) { w.d = w.D / Math.max(1, Math.round(w.D / (u.stride || step(w.D / (w.t1 - w.t0))))); up(w); }
      return W;
    }
    function aim(l, x, y) { // the foot of this leg goes to x, y on the plate, and the knee bends as far as it must
      const dx = x - l.a[0], dy = y - l.a[1], D = Math.hypot(dx, dy), dir = Math.atan2(dy, dx); if (!l.low) { l.up.rotation.z = dir - l.ra; l.up.position.set(l.at.x + Math.cos(dir) * (D - l.la), l.at.y + Math.sin(dir) * (D - l.la), l.at.z); return; }
      const d = Math.min(l.la + l.lb - 1e-4, Math.max(Math.abs(l.la - l.lb) + 1e-3, D)), a = dir + Math.acos(Math.max(-1, Math.min(1, (l.la ** 2 + d * d - l.lb ** 2) / (2 * l.la * d)))) * l.knee;
      l.up.rotation.z = a - l.ra; l.low.rotation.z = Math.atan2(Math.sin(dir) * d - Math.sin(a) * l.la, Math.cos(dir) * d - Math.cos(a) * l.la) - l.rb - l.up.rotation.z;
    }
    function walk(u, cue, time, floor, go, run) { // floor: how high the ground is on which it walks
      if (u.ways?.cue !== cue) u.ways = { cue, list: ways(u, cue) };
      const M = u.mesh, sx = Math.abs(M.scale.x) < 0.05 ? 0.05 : M.scale.x, sy = u.k, x0 = u.plate.x0 + u.plate.w / 2, y0 = u.plate.y0 + u.plate.h / 2, X = gone(u, cue, time), w = u.ways.list.find(q => q.v || time > q.t0 && time < q.t1), step = [[0, 0], [0, 0]]; let low = 0;
      if (w) { // from 0 to D; on land that goes by there is no beginning and no end
        const s = w.v ? (X - w.v * go) * w.dir : Math.min(w.D, Math.max(0, (X - w.x0) * w.dir)), on = q => w.v ? q : Math.min(w.D, Math.max(0, q)), j = Math.floor(s / w.d + 0.5), a = on((j - 0.5) * w.d), k = (s - a) / Math.max(1e-6, on((j + 0.5) * w.d) - a), n = Math.abs(j) % 2;
        step[n] = [w.dir * (lerp(on((j - 1) * w.d), on((j + 1) * w.d), ease(k)) - s), Math.sin(Math.PI * k) * w.up]; step[1 - n] = [w.dir * (on(j * w.d) - s), 0];
      }
      for (const l of u.parts) if (!l.R && !l.runs && !step[l.pair][1]) low = Math.max(low, (l.a[1] - l.stands[1]) * sy - Math.sqrt(Math.max(0, ((l.la + l.lb) * sy * 0.998) ** 2 - ((l.stands[0] - l.a[0]) * sx + step[l.pair][0]) ** 2))); // the legs are apart, so the body comes down
      M.position.y -= low; const c = Math.cos(M.rotation.z), n = Math.sin(M.rotation.z);
      if (u.jog?.goes) { u.spun = (u.spun || 0) + Math.min(0.1, Math.max(0, go - (u.clock ?? go))) * u.jog.goes * run; u.clock = go; }
      for (const l of u.parts) {
        if (l.R) l.up.rotation.z = -(X + (u.spun || 0)) / (l.R * sy) * Math.sign(sx);
        else if (l.runs) { const f = l.runs.from + go * (u.jog?.rate || 0) * 2; aim(l, l.runs.at[0] + Math.cos(f) * l.runs.r[0] * l.runs.side, l.runs.at[1] - Math.sin(f) * l.runs.r[1]); }
        else { const px = (l.stands[0] - x0) * sx + step[l.pair][0], py = floor + (l.stands[1] - y0) * sy + step[l.pair][1] - M.position.y; aim(l, x0 + (px * c + py * n) / sx, y0 + (py * c - px * n) / sy); }
      }
    }
    const asDrawn = u => { for (const l of u.parts || []) { l.up.rotation.z = 0; l.up.position.copy(l.at); if (l.low) l.low.rotation.z = 0; } u.spun = 0; };
    function moveFlats(cue, time, t) {
      const run = going(cue, time);
      for (const n of cur.nodes) {
        const u = n.userData; if (!u.mesh || !(u.drift || u.jog || u.near || u.on || (cue.moves && cue.moves[u.id]))) continue;
        const m = cue.moves && cue.moves[u.id] ? track(cue.moves[u.id], time) : {}, go = still ? 0 : t;
        let x = m.x || 0, y = m.y || 0, r = m.r || 0;
        if (u.near && view.phone) x -= Math.sign(u.home.x) * u.near; // closer to the middle on a narrow screen
        if (u.drift) { const e = u.drift.every, d = ((go * u.drift.v) % e + e) % e - e; if (u.drift.fall) { y -= d + e; x += (d + e) * (u.drift.slant || 0); } else x += d; } // fall: rain, a plate taller than what is seen of it by one repeat
        if (u.jog) { const p = go * u.jog.rate + (u.jog.phase || 0); y += Math.abs(Math.sin(p)) * u.jog.up * run * (u.parts?.some(l => l.stands && !l.runs) ? -1 : 1); r += Math.sin(p * 2) * (u.jog.tip || 0) * run; }
        const w = m.w ?? 1, hx = u.hinge ?? u.home.x;
        if (u.sides) for (const c of u.sides) c.visible = Math.abs(x + n.position.x) < 6;
        u.mesh.position.set(hx + (u.home.x - hx) * w + x, u.home.y + y, u.home.z); u.mesh.rotation.z = r; if (u.hinge !== undefined) u.mesh.scale.x = u.k * w; if (u.grows) { const q = m.s ?? 1; u.mesh.visible = q > 0.01; u.mesh.scale.setScalar(u.k * Math.max(0.01, q)); }
        if (u.parts) walk(u, cue, time, u.home.y + (m.y || 0), go, run);
      }
    }

    /* ---------- snow ---------- */
    const SNOW = 520, snowPos = new Float32Array(SNOW * 3), snowV = new Float32Array(SNOW), rs = KT.seeded(99);
    for (let i = 0; i < SNOW; i++) { snowPos.set([-15 + rs() * 30, rs() * 14, -10 + rs() * 10], i * 3); snowV[i] = 0.7 + rs() * 0.8; }
    const snowGeo = new THREE.BufferGeometry(); snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ size: 0.36, color: new THREE.Color().setRGB(0.95, 0.94, 0.9), map: (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.arc(16, 16, 14, 0, 7); g.fill(); return new THREE.CanvasTexture(c); })(), alphaTest: 0.5 }));
    snow.frustumCulled = false; snow.visible = false; scene.add(snow);
    function stepSnow(cue, dt, t) {
      const s = cue.snow, some = !!s && typeof s === 'object'; // { from, to, w } or { spans: [[from, to], …], w }: it snows only then
      snow.visible = !!s && setIn > 0.5 && (!some || (s.spans || [[s.from, s.to]]).some(([a, b]) => state.time >= a && state.time < b)); if (!snow.visible || still) return;
      const w = s === true ? 0.25 : some ? s.w : s;
      for (let i = 0; i < SNOW; i++) { let y = snowPos[i * 3 + 1] - snowV[i] * dt, x = snowPos[i * 3] - w * dt * (1 + snowV[i]) + Math.sin(t * 0.8 + i) * dt * 0.25; if (y < 0) { y += 14; } if (x < -15) x += 30; snowPos[i * 3] = x; snowPos[i * 3 + 1] = y; }
      snowGeo.attributes.position.needsUpdate = true;
    }

    /* ---------- the frame: drapes, valance, apron ---------- */
    const frame = new THREE.Group(); scene.add(frame);
    const FRAME_FLATS = {};
    for (const [k, side] of [['L', 1], ['R', -1]]) {
      const p = KT.THEATRE.drape(side), m = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.h), KT.plateMaterial(THREE, lights, p, { freq: 13, self: 0.24, bump: 7, curve: 3, spot: '#8e1f24', spotK: 0.0 }));
      m.position.set(p.x0 + p.w / 2, p.y0 + p.h / 2, 0); const n = new THREE.Group(); n.add(m); n.scale.x = side; n.position.z = 0.35; frame.add(n); FRAME_FLATS[k] = n;
    }
    for (const [k, z, self] of [['valance', 0.45, 0.2], ['apron', 0.5, 0.12]]) {
      const p = KT.THEATRE[k](), m = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.h), KT.plateMaterial(THREE, lights, p, { freq: 13, self, bump: 6, curve: 3 }));
      m.position.set(p.x0 + p.w / 2, p.y0 + p.h / 2, 0); const n = new THREE.Group(); n.add(m); n.position.z = z; if (k === 'valance') { n.scale.set(0.62, 0.62, 1); for (const d of [-1, 1]) { const q = m.clone(); q.position.x += d * p.w; n.add(q); } } frame.add(n); FRAME_FLATS[k] = n;
    }

    /* On a very wide screen the drapes close in, so the scenery always reaches them; beyond is the dark wall of the house. */
    const HOUSE = 10.3, walls = [-1, 1].map(d => { const m = new THREE.Mesh(new THREE.PlaneGeometry(30, 60), new THREE.MeshBasicMaterial({ color: BLOCK })); m.position.z = 0.6; m.visible = false; frame.add(m); return { m, d }; });

    /* The front edge of the stage: whatever lies below the floor stays out of sight. */
    const lip = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), new THREE.MeshBasicMaterial({ color: BLOCK })); lip.position.set(0, -14.965, 0.27); scene.add(lip); // as high as the front edge of the floors, so that nothing shows in between; a cue with pit: true leaves it open

    /* ---------- the front curtain ---------- */
    const veil = (() => { const p = KT.THEATRE.curtain(), m = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.h), KT.plateMaterial(THREE, lights, p, { freq: 13, self: 0.3, bump: 7, curve: 3, spot: '#a3262c', spotK: 0.62 })); m.position.z = 0.3; m.visible = false; frame.add(m); return { m, k: 0, to: 0 }; })(); // k: 0 up, 1 down
    function stepVeil(dt) {
      if (veil.k !== veil.to) { const d = dt / (veil.to ? 1.1 : 2.6); veil.k = veil.to > veil.k ? Math.min(veil.to, veil.k + d) : Math.max(veil.to, veil.k - d); }
      veil.m.visible = veil.k > 0.001; if (!veil.m.visible) return;
      const s = Math.max(1, view.h / 11.2, view.h * view.aspect / 25), up = 1 - ease(veil.k);
      veil.m.scale.set(s, s, 1); veil.m.position.y = -view.h / 2 + 0.3 + 6 * s + up * (view.h + 1.5);
    }
    const drawCurtain = (down, instant = still) => { veil.to = down ? 1 : 0; if (instant) veil.k = veil.to; };

    /* ---------- strings: one per character, running the length of the novel. Someone hidden behind a wall (quiet) or waiting under the stage has none ---------- */
    const strings = new THREE.Group(); scene.add(strings);
    const ribbon = (color, n, w) => {
      const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 6), idx = [];
      for (let i = 0; i < n - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color().setStyle(color, THREE.NoColorSpace), side: THREE.DoubleSide }));
      m.frustumCulled = false; strings.add(m);
      return { m, set(points) { // points: n triples
        for (let i = 0; i < n; i++) {
          const a = points[Math.max(0, i - 1)], b = points[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, q = points[i];
          pos.set([q[0] - dy / d * w, q[1] + dx / d * w, q[2], q[0] + dy / d * w, q[1] - dx / d * w, q[2]], i * 6);
        }
        g.attributes.position.needsUpdate = true;
      } };
    };
    const HUE = { iv: '#3987e5', dm: '#d95926', al: '#199e70', zo: '#c98500', gr: '#d55181', sm: '#2f9a2f', ka: '#9085e9', fy: '#e66767', il: '#bdb5a7' };
    const STR = KT.CHARS.map((c, i) => ({ id: c.id, i, end: c.end, run: ribbon(HUE[c.id], 60, 0.014), head: ribbon(HUE[c.id], 10, 0.013), hand: ribbon(HUE[c.id], 10, 0.010), peg: 0, amt: 0 }));
    const order = KT.EVENTS.filter(e => !e.layer).map(e => e.id);
    const v = new THREE.Vector3();
    function anchor(p, k) { const n = p.nodes[k], m = k === 'head' ? [0.02, 0.96] : [0, -0.1]; v.set(m[0], m[1], 0); n.localToWorld(v); return [v.x, v.y, v.z]; }
    function stepStrings(t) {
      const top = view.top - 0.55;
      for (const s of STR) {
        const y = top - s.i * 0.07, z = -0.45, a = actors.find(q => q.id === s.id && q.on && q.puppet.now.y > -1900 && !hushed(q.cue.quiet, state.time)), cut = s.end && order.indexOf(s.end) < order.indexOf(KT.CUES[state.id].before || state.id); // an introduction stands before a scene
        s.amt += ((a ? 1 : 0) - s.amt) * 0.12;
        const pts = [], n = 60, sway = still ? 0 : Math.sin(t * 0.7 + s.i) * 0.02;
        const pegX = a ? anchor(a.puppet, 'head')[0] * 0.96 : s.peg; if (a) s.peg = pegX;
        const cx = frame.position.x, L = Math.min(-12.5, cx - view.half - 2), R = cut ? -view.half + 1.9 + s.i * 0.16 : Math.max(12.5, cx + view.half + 2), bend = 1.23 + s.i * 0.045; // on a phone the view travels along the whole stage, and the strings must not end in the middle of the picture
        for (let i = 0; i < n; i++) {
          const u = i / (n - 1), x = lerp(L, R, u); let yy = y - Math.sin(u * 3.1416) * (0.05 + sway);
          if (cut) { const k = Math.max(0, (x - R + bend) / bend); yy -= k * k * (1.5 + s.i * 0.08); pts.push([x - k * k * 0.5 + Math.sin(k * 7 + s.i) * 0.09 * k, yy, z]); continue; }
          yy -= Math.exp(-Math.pow((x - s.peg) / 0.34, 2)) * 0.2 * s.amt;
          pts.push([x, yy, z]);
        }
        s.run.set(pts);
        for (const [k, node] of [['head', 'head'], ['hand', a?.cue.hand || 'handF']]) {
          s[k].m.visible = !!a;
          if (!a) continue;
          const b = anchor(a.puppet, node), q = [], y0 = y - 0.2 * s.amt;
          for (let i = 0; i < 10; i++) { const u = i / 9; q.push([lerp(s.peg, b[0], u) + Math.sin(u * 3.14) * sway * 1.5, lerp(y0, b[1], u), lerp(z, b[2] + 0.05, u)]); }
          s[k].set(q);
        }
      }
    }

    /* ---------- stars, and the threads that come down from them ---------- */
    const sky = new THREE.Group(); scene.add(sky); sky.visible = false;
    const starMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time: { value: 0 }, show: { value: 1 } },
      vertexShader: 'attribute float ph; varying vec2 u; varying float k; uniform float time; void main(){ u=uv*2.-1.; k=.78+.22*sin(time*1.7+ph*9.)*sin(time*.6+ph); gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 u; varying float k; uniform float show; void main(){ float r=length(u); vec2 a=abs(u); float ray=max(smoothstep(.055,.0,min(a.x,a.y)-.02*(1.-r))*smoothstep(1.*k,.1,r), smoothstep(.05,.0,abs(a.x-a.y)*.7)*smoothstep(.5*k,.05,r)); float c=max(ray, smoothstep(.17,.12,r)); if(c*show<.35) discard; gl_FragColor=vec4(.98,.96,.88,1.); }' });
    const starGeo = new THREE.PlaneGeometry(1, 1);
    starGeo.setAttribute('ph', new THREE.InstancedBufferAttribute(Float32Array.from(KT.STARS, s => s.p), 1));
    const stars = new THREE.InstancedMesh(starGeo, starMat, KT.STARS.length); stars.frustumCulled = false;
    KT.STARS.forEach((s, i) => stars.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(s.x, s.y, -13.9), new THREE.Quaternion(), new THREE.Vector3(s.s * 2.1, s.s * 2.1, 1))));
    sky.add(stars);
    const linked = KT.STARS.filter(s => s.s > 0.1).sort((a, b) => a.p - b.p).slice(0, 96);
    const thGeo = new THREE.BufferGeometry(); thGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linked.length * 6), 3));
    const thMat = new THREE.LineBasicMaterial({ color: new THREE.Color().setRGB(1, 0.9, 0.66), transparent: true, opacity: 0.75 });
    const starThreads = new THREE.LineSegments(thGeo, thMat); starThreads.frustumCulled = false; sky.add(starThreads);
    function stepThreads(cue, time, t) {
      lip.visible = !cue.pit; sky.visible = !!cue.stars && setIn > 0.45;
      if (!sky.visible) return;
      starMat.uniforms.time.value = still ? 0 : t;
      const k0 = (time - cue.threads[0]) / (cue.threads[1] - cue.threads[0]);
      starThreads.visible = k0 > 0;
      if (k0 <= 0 || !actors.length) return;
      const b = anchor(actors[0].puppet, 'torso'), P = thGeo.attributes.position;
      linked.forEach((s, i) => {
        const k = ease((k0 - (i / linked.length) * 0.6) / 0.4), tr = still ? 0 : Math.sin(t * 9 + i) * 0.02;
        P.setXYZ(i * 2, s.x, s.y, -13.8);
        P.setXYZ(i * 2 + 1, lerp(s.x, b[0] + (i % 7 - 3) * 0.05 + tr, k), lerp(s.y, b[1] + 0.1, k), lerp(-13.8, b[2] - 0.02, k));
      });
      P.needsUpdate = true;
    }

    /* ---------- acting ---------- */
    const puppets = {}, actors = []; let calls = 0;
    const shadowTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 32; const g = c.getContext('2d'); g.scale(1, 0.25); const q = g.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(9,8,9,1)'); q.addColorStop(0.65, 'rgba(9,8,9,.85)'); q.addColorStop(1, 'rgba(9,8,9,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
    function callPuppet(c) {
      const p = puppets[c.who] ||= (() => {
        const q = KT.buildPuppet(THREE, lights, c.who.split('#')[0], { freq: 21 / Math.max(0.8, c.size * 0.78) });
        q.shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.7), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })); q.shadow.rotation.x = -Math.PI / 2; scene.add(q.group, q.shadow); return q;
      })();
      p.used = ++calls;
      return p;
    }
    function poseAt(play, time) {
      if (time <= play[0][0]) return [play[0][1], play[0][1], 0];
      for (let i = 1; i < play.length; i++) if (time < play[i][0]) {
        const a = play[i - 1][1], b = play[i][1], d = play[i][0] - play[i - 1][0], k = d < JUMP ? 0 : (time - play[i - 1][0]) / d, low = [a, b].filter(p => (p.y || 0) < -1900);
        if (low.length === 1) return [low[0], low[0], 0]; // he waits under the stage: nobody sees him sink or rise
        return [a, b, play[i][2] ? lerp(k, ease(k), 0.35) : ease(k)]; // a walk flows on from step to step
      }
      const l = play[play.length - 1][1]; return [l, l, 1];
    }
    const rideOn = id => { const n = id && cur.nodes.find(q => q.userData.id === id), u = n && n.userData; return u ? [u.mesh.position.x - u.home.x, u.mesh.position.y - u.home.y] : [0, 0]; };
    /* carry: [[second, holder, part, right, up], ...]: whoever has the child that second has it in his hands */
    function carried(a, time) {
      const keys = a.cue.carry, at = k => { const h = actors.find(q => q.cue.who === k[1]); if (!h) return null; h.puppet.group.updateMatrixWorld(true); const p = anchor(h.puppet, k[2] || 'handF'); return [p[0] + (k[3] || 0), p[1] + (k[4] || 0), h.puppet.group.position.z + 0.03]; };
      let i = 0; while (i < keys.length - 1 && time >= keys[i + 1][0]) i++;
      const b = at(keys[i]), k = i ? ease((time - keys[i][0]) / 0.3) : 1, p = k < 1 ? at(keys[i - 1]) : b;
      return b && p && b.map((q, n) => lerp(p[n], q, k));
    }
    /* pin: [[second, who, part, x, y, angle, over], ...]: something that sits on somebody's body, in the measure of that part of it, and leans and turns with it; from one key to the next on the same part it creeps. over: 1 on top of his near arm too, -1 behind him, so that it can come round the edge of the paper */
    function pinned(a, time) {
      const keys = a.cue.pin, g = a.puppet.group; let i = 0; while (i < keys.length - 1 && time >= keys[i + 1][0]) i++;
      const p = keys[i], q = keys[i + 1], h = actors.find(o => o.cue.who === p[1]); if (!h || !h.on) { a.on = g.visible = false; return; }
      const k = q && q[1] === p[1] && q[2] === p[2] ? ease(Math.max(0, (time - p[0]) / (q[0] - p[0]))) : 0, [x, y, r] = [3, 4, 5].map(j => lerp(p[j] || 0, (q || p)[j] || 0, k)), n = h.puppet.nodes[p[2]], b = r * Math.PI / 180;
      h.puppet.group.updateMatrixWorld(true); n.localToWorld(v.set(x, y, 0)); const X = v.x, Y = v.y; n.localToWorld(v.set(x - Math.sin(b), y + Math.cos(b), 0));
      g.position.set(X, Y, h.puppet.group.position.z + (p[6] < 0 ? -0.07 : p[6] || /^(arm|fore|hand)F/.test(p[2]) ? 0.058 : 0.03) * h.cue.size); g.rotation.z = Math.atan2(X - v.x, v.y - Y);
    }
    /* A cue's touch: [[from, to, who, 'F' | 'B' | 'lips', whom, spot, forward, up, blend, level], ...]. Between these seconds that hand (F the near one, B the far one), or the mouth, lies exactly on the spot (KT.SPOTS),
       whatever the two of them do meanwhile; whom: null and spot: [x, y] for a place on the stage. Forward is where the one who touches is looking. He comes just in front of the other, so that the hand can be seen.
       level: how the hand is held, whatever the arm does (0 hanging, 90 straight ahead), for the sake of the thing in it. */
    const facing = a => (a.puppet.now.turn < 0 ? -1 : 1) * (a.cue.face || 1);
    const spot = (a, k) => { const [n, x, y] = KT.SPOTS[k]; a.puppet.group.updateMatrixWorld(true); const q = a.puppet.nodes[n].localToWorld(v.set(x, y, 0)); return [q.x, q.y]; };
    /* bend the arm so that the hand comes to x, y (w: how far on the way); the result is what is missing when the arm is too short */
    function reach(a, part, x, y, w) {
      const u = a.puppet, g = u.group, n = u.nodes, now = u.now, arm = n['arm' + part], fore = n['fore' + part], hand = n['hand' + part];
      g.updateMatrixWorld(true); n.torso.worldToLocal(v.set(x, y, g.position.z));
      const dx = v.x - arm.position.x, dy = v.y - arm.position.y, p = -fore.position.y, q = 0.16 - hand.position.y, D = Math.hypot(dx, dy), d = Math.max(Math.abs(p - q) + 0.01, Math.min(D, p + q - 0.004)), deg = 180 / Math.PI;
      const lift = Math.atan2(dx, -dy) * deg - Math.acos(clamp((p * p + d * d - q * q) / (2 * p * d))) * deg, bend = 180 - Math.acos(clamp((p * p + q * q - d * d) / (2 * p * q))) * deg, A = 'arm' + part, F = 'fore' + part;
      u.pose({ [A]: now[A] + ((((lift - now[A]) % 360) + 540) % 360 - 180) * w, [F]: lerp(now[F], bend, w) });
      return Math.max(0, D - p - q) * a.cue.size;
    }
    function touches(time) {
      for (const a of actors) a.busy = null;
      for (const [from, to, who, part, whom, where, fwd = 0, up = 0, blend = 0.35, level] of KT.CUES[state.id].touch || []) {
        const w = ease(Math.min(1, (time - from) / blend + 1, (to - time) / blend + 1)), a = actors.find(q => q.cue.who === who), b = whom && actors.find(q => q.cue.who === whom);
        if (w <= 0 || !a || !a.on || whom && !(b && b.on)) continue;
        (a.busy ||= {})[part] = Math.max(w, a.busy?.[part] || 0);
        const u = a.puppet, g = u.group, n = u.nodes, now = u.now, dir = facing(a), P = b ? spot(b, where) : where, x = P[0] + fwd * dir, y = P[1] + up, s = a.cue.size;
        if (b && part !== 'B') { const z = b.puppet.group.position.z + 0.02; if (g.position.z < z) g.position.z = lerp(g.position.z, z, w); }
        if (part === 'lips') { // he bends or straightens until the mouth is as high as the spot, and takes the half step that is missing
          const t0 = now.torso, x0 = now.x; let best = null;
          for (let step = 8, mid = t0; step > 0.2; step /= 4) { for (let k = -5; k <= 5; k++) { const t = mid + k * step; u.pose({ torso: t }); const d = Math.abs(spot(a, 'lips')[1] - y) + Math.abs(t - t0) * 0.002; if (!best || d < best[0]) best = [d, t]; } mid = best[1]; }
          u.pose({ torso: best[1] }); const dx = (x - spot(a, 'lips')[0]) / s * 100 * (a.cue.face || 1); a.miss = Math.abs(dx) * s / 100; u.pose({ torso: lerp(t0, best[1], w), x: x0 + dx * w }); continue;
        }
        if (!n['hand' + part]) continue;
        a.miss = reach(a, part, x, y, w);
        if (level != null) u.pose({ ['hand' + part]: lerp(now['hand' + part], level - now.lean - now.torso - now['arm' + part] - now['fore' + part], w) });
      }
    }
    const LIMP = { torso: -5, head: -16, armF: 24, foreF: 6, armB: 20, foreB: 4, thF: 12, shF: -26, thB: 4, shB: -30 };
    function act(time, t) {
      const drop = setIn < 1 || lower < 1 ? 1 - settle(lower) : 0;
      actors.forEach((a, i) => {
        const c = a.cue, lp = c.loop && !still && state.run > c.loop[1] ? c.loop[0] + (state.run - c.loop[0]) % (c.loop[1] - c.loop[0]) : time, [p, q, k] = poseAt(c.play, lp), hang = Math.min(1, drop * 1.6), idle = still ? 0 : 1;
        a.puppet.mix(p, q, k);
        for (const w of c.calm ||= KT.calm(c.play)) if (lp > w.from && lp < w.to) a.puppet.pose({ [w.joint]: KT.calmed(c.play, w, lp) });
        if (hang > 0.001) { const n = a.puppet.now, m = {}; for (const j in LIMP) m[j] = lerp(n[j], LIMP[j] + Math.sin(t * 6 + i) * 8, hang); a.puppet.pose(m); }
        else if (idle) a.puppet.pose({ lean: a.puppet.now.lean + Math.sin(t * 1.1 + i * 2) * 0.35 * (c.still ? 0 : 1), head: a.puppet.now.head + Math.sin(t * 0.8 + i * 1.7) * 0.9 });
        const g = a.puppet.group, s = c.size; a.feet = hang < 1 && KT.tread(c); a.at = [lp, hang]; if (a.feet) a.puppet.pose({ y: a.puppet.now.y - 100 * (1 - hang) * KT.sink(a.feet, lp) }); a.x0 = a.puppet.now.x;
        const bob = c.jog && !still ? Math.abs(Math.sin(t * c.jog.rate + (c.jog.phase || 0))) * c.jog.up * going(KT.CUES[state.id], time) : 0;
        if (c.when) for (const part in c.when) { const n = a.puppet.nodes[part], w = c.when[part]; let v = false; for (let j = 0; j < w.length; j += 2) v ||= time >= w[j] && time < (w[j + 1] ?? 1e9); if (n) n.visible = v; } // [from, to, from, to ...]
        const z = c.z + a.puppet.now.z; // a pose may step into the depth of the stage: through a doorway, into a coach
        const [rx, ry] = rideOn(c.ride);
        g.position.set(c.x + rx, (c.y || 0) + ry + bob + drop * 10.5, z); g.scale.set(s * (c.face || 1), s, s); g.rotation.z = 0;
        a.on = !c.on || (time >= c.on[0] && time < c.on[1]); g.visible = a.puppet.shadow.visible = a.on && lower > 0.001;
        const flatOut = Math.min(1, Math.max(0, -a.puppet.now.y / 160));
        a.puppet.shadow.position.set(c.x + rx + a.puppet.now.x / 100 * s * (c.face || 1), (c.y || 0) + 0.035, z + 0.1); a.puppet.shadow.scale.set(s * (1 + flatOut * 1.1), s, 1);
        a.puppet.shadow.visible &&= (c.y || 0) > -0.5 && (c.y || 0) < 0.8 && drop < 0.05 && a.puppet.now.y < 60 && a.puppet.now.y > (KT.CUES[state.id].pit ? -120 : -330) && !c.carry && !c.pin; // nor does anybody who waits under the floor
      });
      touches(time); keepApart();
      for (const a of actors) if (a.on) { const n = a.puppet.now; a.puppet.tread(a.feet && KT.footing(a.feet, a.at[0], n, (n.x - a.x0) / 100 * (n.turn < 0 ? -1 : 1)), 1 - a.at[1]); } // last of all the legs: the feet stay where they stand, whatever the rest of him does
      for (const a of actors) if (a.cue.carry) { const q = carried(a, time); if (q) a.puppet.group.position.set(...q); }
      for (const a of actors) if (a.cue.pin && a.on) pinned(a, time);
    }
    /* a hand that has no touch to make does not go into anybody else; it stops just before him (apart: false in a cue: here it may) */
    function keepApart() {
      if (KT.CUES[state.id].apart === false) return;
      const at = (a, node, x, y) => { a.puppet.nodes[node].localToWorld(v.set(x, y, 0)); return [v.x, v.y]; }, soft = t => ease(Math.max(0, Math.min(1, t)));
      const all = actors.filter(a => a.on && !a.cue.carry && !a.cue.pin && a.puppet.nodes.torso && a.puppet.nodes.head && a.puppet.def.rig !== 'beast');
      for (const a of all) a.puppet.group.updateMatrixWorld(true);
      const bodies = all.map(b => ({ b, hip: at(b, 'torso', 0, 0), neck: at(b, 'torso', 0, 1.1), head: at(b, 'head', 0.03, 0.45), s: b.cue.size, dir: facing(b), z: b.puppet.group.position.z }));
      for (const me of bodies) for (const part of ['F', 'B']) {
        const { b: a, dir, s } = me, free = 1 - (a.busy?.[part] || 0); if (free <= 0 || !a.puppet.nodes['hand' + part] || !a.puppet.nodes['arm' + part]) continue;
        const [hx, hy] = at(a, 'hand' + part, 0, -0.18), [sx] = at(a, 'arm' + part, 0, 0); let stop = null, most = 0;
        for (const o of bodies) {
          if (o === me || Math.abs(o.z - me.z) > 1.2) continue;
          const faces = [], r = 0.5 * o.s, dy = Math.abs(hy - o.head[1]), wide = (o.dir === dir ? 0.34 : 0.4) * o.s, tall = o.neck[1] - o.hip[1];
          if (dy < r + 0.2) faces.push([o.head[0] - dir * Math.sqrt(Math.max(0, r * r - dy * dy)), soft((r + 0.2 - dy) / 0.2)]);
          if (tall > 0.3) { const t = (hy - o.hip[1]) / tall; if (t > -1.1 && t < 1.15) faces.push([lerp(o.hip[0], o.neck[0], Math.max(0, Math.min(1, t))) - dir * wide, soft((1.15 - t) / 0.15) * soft((t + 1.1) / 0.3)]); }
          for (const [x, k] of faces) { const X = x - dir * 0.05, over = (hx - X) * dir, room = (X - sx) * dir, w = k * soft((room - 0.1) / 0.45) * free; if (over > 0 && w > 0 && over * w > most) { most = over * w; stop = X; } }
        }
        if (stop != null) { reach(a, part, hx - dir * most, hy, 1); a.puppet.group.updateMatrixWorld(true); }
      }
    }
    function light(cue, time, t, up) {
      lights.amb.value.set(cue.amb[0], cue.amb[1], cue.amb[2], cue.amb[3] * up);
      for (let i = 0; i < 4; i++) {
        const l = cue.lights[i];
        if (!l) { lights.C.value[i].w = 0; continue; }
        let k = l.k * up;
        if (l.fade) { const f = l.fade; let i = 0; while (i < f.length - 2 && time > f[i + 1][0]) i++; const [a, x] = f[i], [b, y] = f[i + 1]; k *= lerp(x, y, ease((time - a) / (b - a))); }
        if (l.flicker && !still) k *= 1 + l.flicker * (Math.sin(t * 9.1 + i) * 0.5 + Math.sin(t * 17.3 + i * 2) * 0.3 + Math.sin(t * 3.7) * 0.4);
        const moved = l.then && time >= l.then[0]; // while it is out, a lamp may be carried to another place: [second, [x, y, z], reach]
        lights.L.value[i].set(...(moved ? l.then[1] : l.at), moved ? l.then[2] : l.reach); lights.C.value[i].set(...l.color, k);
      }
    }

    /* ---------- running order ---------- */
    const state = { id: null, time: 0, run: 0, step: 0, read: 0, held: false }; // step: which step of the text; read: for how many seconds it has been there; held: paused
    let cur = null, old = null, setIn = 0, setOut = 1, lower = 0, clock = 0, steps = [], rate = 0;
    function cast(cue) {
      for (const p of Object.values(puppets)) p.group.visible = p.shadow.visible = false;
      actors.length = 0;
      for (const c of cue.cast) { const p = callPuppet(c); for (const n in p.nodes) p.nodes[n].visible = true; actors.push({ id: p.def.id, cue: c, puppet: p, on: true }); }
      const idle = Object.entries(puppets).filter(([, p]) => !actors.some(a => a.puppet === p)).sort((a, b) => a[1].used - b[1].used);
      for (const [k, p] of idle.slice(0, Math.max(0, idle.length - 14))) { scene.remove(p.group, p.shadow); p.shadow.geometry.dispose(); p.shadow.material.dispose(); p.dispose(); delete puppets[k]; }
    }
    let wings = [], breath = 0, due = 0; // the next scene, made ready piece by piece: its set, then one person after the other, with the plan of the feet, and last its noises. It is done while everybody stands still, so that nobody stops in the middle of a step, and after a while in any case
    const picture = i => i < steps.length - 1 ? steps[i].end - 0.02 : KT.CUES[state.id].length; // for those who want no motion: how the stage looks when a step has been played
    function show(id, { instant, at } = {}) {
      const cue = KT.CUES[id], shut = veil.k === 1; if (!cue) return;
      const s = buildSet(cue);
      if (cur && cur !== s) { if (old) placeSet(old, 0, true); old = cur; setOut = 1; } else if (cur === s) old = null;
      cur = s; state.id = id; steps = KT.steps(id); state.time = state.run = state.step = state.read = rate = setIn = lower = 0; state.held = still;
      at ??= instant && !shut ? cue.length : still ? picture(0) : 0; instant ||= still || shut; // behind the closed curtain the scene is simply set, ready to start
      for (const { userData: u } of s.nodes) if (u.mesh) { u.mesh.position.copy(u.home); u.mesh.rotation.z = 0; asDrawn(u); if (u.hinge !== undefined) u.mesh.scale.x = u.k; if (u.grows) { u.mesh.visible = true; u.mesh.scale.setScalar(u.k); } if (u.sides) for (const c of u.sides) c.visible = true; } // nothing stays where another scene in the same set has moved it
      cast(cue); wings = []; cue.cast.forEach(KT.tread); // what isn't ready yet is made now, before anybody comes down on the strings
      if (instant) { if (old) { placeSet(old, 0, true); old = null; } setIn = lower = 1; state.time = state.run = at; while (state.step < steps.length - 1 && at >= steps[state.step].end) state.step++; STR.forEach(q => { q.amt = actors.some(a => a.id === q.id) ? 1 : 0; }); }
      placeSet(s, setIn);
    }
    /* ---------- the clock: it follows the text (say.js) ---------- */
    function step(i, play = !still) { // to one step of this scene, by its number
      state.step = Math.max(0, Math.min(steps.length - 1, i)); state.read = rate = 0; state.held = !play; state.time = state.run = play ? steps[state.step].at : picture(state.step);
    }
    function hold(on) { if (still && !on) step(state.step, true); else state.held = on; }
    function pass(dt) {
      const L = KT.CUES[state.id].length, p = steps[state.step], wait = p.wait > 0 && state.time <= p.stop + 0.12 && state.read < p.read - (p.end - p.stop) / p.rate, halt = state.held || wait && state.time >= p.stop - KT.BRAKE * rate;
      rate += ((halt ? 0 : p.rate) - rate) * Math.min(1, dt * 7); // nobody stops or starts with a jerk
      if (state.time >= L) { state.run += dt; return; } // the scene is over; whoever does the same thing again and again goes on
      state.run = state.time = Math.min(L, state.time + dt * rate);
      if (state.step < steps.length - 1 && state.time >= p.end) { state.step++; state.read = 0; }
    }

    /* ---------- camera ---------- */
    const look = { yaw: 0, pitch: 0, tx: 0, ty: 0, hx: 0, hy: 0, zoom: 1, tz: 1 };
    /* cam: one move { from, to: [x, y, zoom], over: [a, b] }, or a path [[second, x, y, zoom], ...] for a long scene that has to look here and there */
    function sight(c, time) {
      if (!c.path) { const k = ease((time - c.over[0]) / (c.over[1] - c.over[0])); return c.from.map((q, i) => lerp(q, c.to[i], k)); }
      const p = c.path; let i = 1; while (i < p.length && time > p[i][0]) i++;
      if (i >= p.length || time <= p[0][0]) return (i >= p.length ? p[p.length - 1] : p[0]).slice(1);
      const k = ease((time - p[i - 1][0]) / (p[i][0] - p[i - 1][0])); return p[i].slice(1).map((q, j) => lerp(p[i - 1][j + 1], q, k));
    }
    function frameCamera(cue, time) {
      const [ax, ay, wide] = sight(cue.cam, time), az = view.phone && cue.phoneZoom ? track(cue.phoneZoom.map(q => [q[0], { x: q[1] }]), time).x : wide; // phoneZoom: [[second, zoom], ...] where the desktop goes closer than a phone can
      const z = az * look.zoom, d = view.h / 2 / Math.tan(Math.PI / 12) / z;
      const cx = view.phone ? (cue.phonePan ? track(cue.phonePan.map(q => [q[0], { x: q[1] }]), time).x : cue.phoneX || 0) : ax, up = view.phone && cue.phoneUp ? track(cue.phoneUp.map(q => [q[0], { y: q[1] }]), time).y : 0, base = view.phone && view.h > 9.8 ? -1.0 + view.h / 2 / z + up : ay + (view.h - 9.7) / 2 / z; // extra height goes above, the floor stays where it is; phoneUp: [[second, y], ...] looks up on a phone
      look.yaw += (look.tx + look.hx - look.yaw) * 0.08; look.pitch += (look.ty + look.hy - look.pitch) * 0.08; look.zoom += (look.tz - look.zoom) * 0.1;
      const T = [cx, base, -3.2], r = d + 3.2;
      camera.position.set(T[0] + Math.sin(look.yaw) * r, T[1] + Math.sin(look.pitch) * r, T[2] + Math.cos(look.yaw) * Math.cos(look.pitch) * r);
      camera.lookAt(...T);
      // the frame travels with you, so the drapes always edge the picture
      const half = view.h / 2 * view.aspect / z, zf = 1 / z;
      frame.position.set(cx, base, 0); frame.scale.setScalar(zf);
      view.half = half; view.top = base + view.h / 2 * zf;
      const e = view.h / 2;
      const wing = Math.min(e * view.aspect, HOUSE);
      FRAME_FLATS.L.position.x = -wing + view.drape; FRAME_FLATS.R.position.x = wing - view.drape;
      for (const w of walls) { w.m.visible = e * view.aspect > HOUSE; w.m.position.x = w.d * (HOUSE + 15.6); }
      FRAME_FLATS.L.position.y = FRAME_FLATS.R.position.y = e - 11.2; FRAME_FLATS.valance.position.y = e - 1.12; FRAME_FLATS.apron.position.y = -e + 0.2;
    }
    function resize() {
      W = host.clientWidth || 1; H = host.clientHeight || 1;
      view.aspect = W / H; view.phone = view.aspect < 1.15; // a narrow stage shows part of the set and follows the action
      view.drape = view.phone ? 0.1 : Math.min(1.55, lerp(0.4, 1.55, (view.aspect - 1.15) / 0.45)); // on a squarish one the drapes draw back and the whole set stays in view
      view.h = Math.max(9.7, (view.phone ? 9.1 : 2 * (7.1 + view.drape)) / view.aspect);
      renderer.setPixelRatio(Math.max(0.75, Math.min(devicePixelRatio || 1, view.phone ? 2 : 1.75) * quality)); renderer.setSize(W, H);
      camera.aspect = view.aspect; camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(host); resize();

    /* Where everybody's head is in the picture, for the name labels: crown and middle of the face in pixels, r half the height of the head.
       A cue says quiet: [from, to, from, to, ...] for someone who is on stage but cannot be seen, behind a door or below the flames. */
    const hushed = (q, t) => { for (let i = 0; q && i < q.length; i += 2) if (t >= q[i] && t < (q[i + 1] ?? 1e9)) return true; return false; };
    function heads() {
      const up = cur && lower >= 1 && veil.k < 0.02, e = view.h / 2 * view.aspect, edge = view.phone ? 1 : (Math.min(e, HOUSE) - view.drape + 0.3) / e, high = 1 - 1.9 / view.h, T = state.time;
      const at = (n, x, y) => { n.localToWorld(v.set(x, y, 0)).project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.x, v.y]; };
      return actors.map(a => { const n = a.puppet.nodes.head || a.puppet.nodes.torso, [x, y, k] = at(n, 0.02, 0.96), [cx, cy, , top] = at(n, 0.02, 0.48), q = a.cue.quiet; return { who: a.cue.who, x, y, cx, cy, r: Math.hypot(x - cx, y - cy), on: !!(up && a.on && Math.abs(k) < edge && top < high && !hushed(q, T)) }; });
    }

    /* ---------- hands on ---------- */
    let drag = null; const el = renderer.domElement;
    el.style.touchAction = 'pan-y'; el.style.cursor = 'grab';
    el.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, look.tx, look.ty]; el.setPointerCapture(e.pointerId); el.style.cursor = 'grabbing'; });
    el.addEventListener('pointermove', e => {
      const b = el.getBoundingClientRect();
      if (drag) { look.tx = Math.max(-0.42, Math.min(0.42, drag[2] - (e.clientX - drag[0]) / b.width * 1.1)); look.ty = Math.max(-0.05, Math.min(0.24, drag[3] + (e.clientY - drag[1]) / b.height * 0.5)); }
      else if (e.pointerType === 'mouse' && !still) { look.hx = ((e.clientX - b.left) / b.width - 0.5) * 0.07; look.hy = (0.5 - (e.clientY - b.top) / b.height) * -0.03; }
    });
    const drop = () => { drag = null; el.style.cursor = 'grab'; look.tx *= 0.35; look.ty *= 0.35; };
    el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop);
    el.addEventListener('wheel', e => { e.preventDefault(); look.tz = Math.max(0.9, Math.min(1.7, look.tz * Math.exp(-e.deltaY * 0.0012))); }, { passive: false });

    /* ---------- every frame ---------- */
    let last = performance.now(), frames = 0;
    function tick(now, step, draw = true) {
      const real = step ?? Math.min(0.5, (now - last) / 1000), dt = Math.min(0.1, real); last = now; clock += dt; // where drawing is slow the play may lag, but nobody reads more slowly for that
      if (wings.length && !stage.busy && --breath < 0 && (rate < 0.05 || clock > due)) { breath = 5; wings.shift()(); }
      if (cur) {
        const cue = KT.CUES[state.id];
        if (old) { setOut = Math.max(0, setOut - dt / 0.95); placeSet(old, setOut, true); if (!setOut) old = null; }
        if (setIn < 1 && (!old || setOut < 0.45)) { setIn = Math.min(1, setIn + dt / 1.5); placeSet(cur, setIn); }
        if (setIn > 0.72 && lower < 1) lower = Math.min(1, lower + dt / 1.05);
        stepVeil(dt);
        if (veil.k < 0.6 && !veil.to) { state.read += real; if (lower >= 1) pass(dt); } // one can read while the scene is still being set
        const up = 0.12 + 0.88 * ease(setIn * 1.5 - 0.5);
        frameCamera(cue, state.time); moveFlats(cue, state.time, clock); act(state.time, clock); light(cue, state.time, clock, up); stepSnow(cue, dt, clock);
        scene.updateMatrixWorld(); stepStrings(clock); stepThreads(cue, state.time, clock);
      }
      if (draw) { renderer.render(scene, camera); frames++; }
    }
    /* Slow machines get a coarser block, one step at a time; at rest every second frame is enough. */
    let slow = 0, prev = 0, skip = false;
    function loop(now) {
      requestAnimationFrame(loop);
      if (KT.paused || document.hidden) { prev = 0; return; }
      const gap = prev ? now - prev : 16; prev = now;
      const rest = cur && !old && setIn >= 1 && lower >= 1 && veil.k === veil.to && (veil.to || state.held || state.time >= KT.CUES[state.id].length) && !drag && Math.abs(look.tx + look.hx - look.yaw) < 0.002;
      if (rest && (skip = !skip)) return;
      slow = slow * 0.95 + (gap > 26 && gap < 400 ? 1 : 0) * 0.05;
      if (slow > 0.7 && quality > 0.62) { quality *= 0.8; slow = 0; resize(); }
      tick(now);
    }
    const stage = { show, step, hold, still, heads, replay: () => step(0, true), get actors() { return actors; }, curtain: drawCurtain, get covered() { return veil.k > 0; }, get done() { return !!cur && !stage.busy && veil.k === 0 && state.time >= KT.CUES[state.id].length; }, state, look, view, tick, lights, get busy() { return !!old || setIn < 1 || lower < 1; }, get frames() { return frames; }, get memory() { return { ...renderer.info.memory, sets: built.size, puppets: Object.keys(puppets).length }; }, warm: id => { const c = KT.CUES[id]; due = clock + 25; wings = c ? [() => buildSet(c), ...c.cast.map(q => () => { const p = callPuppet(q); p.group.visible = p.shadow.visible = actors.some(a => a.puppet === p); KT.tread(q); }), () => KT.Score?.events(id)] : []; } };
    requestAnimationFrame(loop);
    onReady && onReady(stage);
    return stage;
  };
})();
