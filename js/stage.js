/* The theatre: flats in depth, puppets on strings, light, set changes and the camera. */
(() => {
  const KT = (window.KT ||= {});
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
  const settle = t => { t = Math.max(0, Math.min(1, t)); return 1 - Math.pow(1 - t, 3) * Math.cos(t * 5.2); }; // slides home and rocks a little
  const lerp = (a, b, t) => a + (b - a) * t;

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
    function flat(f) {
      const p = f.p, g = new THREE.PlaneGeometry(p.w, p.h), z = f.z;
      const m = new THREE.Mesh(g, KT.plateMaterial(THREE, lights, p, { freq: f.freq ?? lineFreq(z), self: f.self, curve: f.curve ?? 3.2, bump: 6, spot: f.spot, spotK: f.spotK, rim: 0.7, seed: (z * 13.7) % 17 }));
      const node = new THREE.Group();
      node.add(m);
      if (f.floor !== undefined) { m.rotation.x = -Math.PI / 2; m.position.set(p.x0 + p.w / 2, f.floor, z + p.h / 2); }
      else { const k = f.scale || 1; m.scale.setScalar(k); m.position.set((p.x0 + p.w / 2) * k + (f.shift || 0), (p.y0 + p.h / 2) * k, z); }
      node.userData = { from: f.from, z, id: f.id, drift: f.drift, jog: f.jog, near: f.near, mesh: m, home: m.position.clone(), plate: p, k: f.scale || 1, hinge: f.hinge === undefined ? undefined : f.hinge * (f.scale || 1) + (f.shift || 0) };
      return node;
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
      const def = KT.SETS[cue.set](cue.with || {}), group = new THREE.Group(), nodes = def.flats.map(flat);
      nodes.sort((a, b) => a.userData.z - b.userData.z);
      group.add(...nodes);
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(def.floor.w, def.floor.h), KT.plateMaterial(THREE, lights, def.floor, { freq: 9, bump: 3, curve: 1.5 }));
      fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, -def.floor.h / 2 + 0.2);
      const floor = new THREE.Group(); floor.add(fl); floor.userData = { from: 'down', z: -20 }; nodes.unshift(floor); group.add(floor);
      group.visible = false; scene.add(group);
      const s = { group, nodes }; built.set(name, s); return s;
    }
    const OFF = { up: [0, 15, 0], down: [0, -11, 0], left: [-27, 0, 0], right: [27, 0, 0] };
    function placeSet(s, t, out) { // t: 0 away, 1 home
      const n = s.nodes.length;
      s.nodes.forEach((d, i) => {
        const o = OFF[d.userData.from], k = out ? ease(t * 1.7 - (n - i) / n * 0.7) : settle(t * 1.7 - i / n * 0.7);
        d.position.set(o[0] * (1 - k), o[1] * (1 - k), 0);
      });
      s.group.visible = t > 0.001;
    }

    const track = (keys, time) => { // [[seconds, {x, y, r, w}], ...]; w: width of a door that turns on its hinge, 1 shut, 0 edge-on
      if (time <= keys[0][0]) return keys[0][1];
      for (let i = 1; i < keys.length; i++) if (time < keys[i][0]) { const k = ease((time - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])), a = keys[i - 1][1], b = keys[i][1], o = {}; for (const n of ['x', 'y', 'r']) o[n] = lerp(a[n] || 0, b[n] || 0, k); o.w = lerp(a.w ?? 1, b.w ?? 1, k); return o; }
      return keys[keys.length - 1][1];
    };
    const going = (cue, time) => (cue.stop ? 1 - Math.min(1, Math.max(0, (time - cue.stop[0]) / (cue.stop[1] - cue.stop[0]))) : 1); // stop: [from, to]: the horses are pulled up, nothing jogs any more
    function moveFlats(cue, time, t) {
      const run = going(cue, time);
      for (const n of cur.nodes) {
        const u = n.userData; if (!u.mesh || !(u.drift || u.jog || u.near || (cue.moves && cue.moves[u.id]))) continue;
        const m = cue.moves && cue.moves[u.id] ? track(cue.moves[u.id], time) : {}, go = still ? 0 : t;
        let x = m.x || 0, y = m.y || 0, r = m.r || 0;
        if (u.near && view.phone) x -= Math.sign(u.home.x) * u.near; // closer to the middle on a narrow screen
        if (u.drift) x += ((go * u.drift.v) % u.drift.every + u.drift.every) % u.drift.every - u.drift.every;
        if (u.jog) { const p = go * u.jog.rate + (u.jog.phase || 0); y += Math.abs(Math.sin(p)) * u.jog.up * run; r += Math.sin(p * 2) * (u.jog.tip || 0) * run; }
        const w = m.w ?? 1, hx = u.hinge ?? u.home.x;
        u.mesh.position.set(hx + (u.home.x - hx) * w + x, u.home.y + y, u.home.z); u.mesh.rotation.z = r; if (u.hinge !== undefined) u.mesh.scale.x = u.k * w;
      }
    }

    /* ---------- snow ---------- */
    const SNOW = 520, snowPos = new Float32Array(SNOW * 3), snowV = new Float32Array(SNOW), rs = KT.seeded(99);
    for (let i = 0; i < SNOW; i++) { snowPos.set([-15 + rs() * 30, rs() * 14, -10 + rs() * 10], i * 3); snowV[i] = 0.7 + rs() * 0.8; }
    const snowGeo = new THREE.BufferGeometry(); snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ size: 0.36, color: new THREE.Color().setRGB(0.95, 0.94, 0.9), map: (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.arc(16, 16, 14, 0, 7); g.fill(); return new THREE.CanvasTexture(c); })(), alphaTest: 0.5 }));
    snow.frustumCulled = false; snow.visible = false; scene.add(snow);
    function stepSnow(cue, dt, t) {
      snow.visible = !!cue.snow && setIn > 0.5; if (!snow.visible || still) return;
      const w = cue.snow === true ? 0.25 : cue.snow;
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

    /* ---------- the front curtain ---------- */
    const veil = (() => { const p = KT.THEATRE.curtain(), m = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.h), KT.plateMaterial(THREE, lights, p, { freq: 13, self: 0.3, bump: 7, curve: 3, spot: '#a3262c', spotK: 0.62 })); m.position.z = 0.3; m.visible = false; frame.add(m); return { m, k: 0, to: 0 }; })(); // k: 0 up, 1 down
    function stepVeil(dt) {
      if (veil.k !== veil.to) { const d = dt / (veil.to ? 1.1 : 2.6); veil.k = veil.to > veil.k ? Math.min(veil.to, veil.k + d) : Math.max(veil.to, veil.k - d); }
      veil.m.visible = veil.k > 0.001; if (!veil.m.visible) return;
      const s = Math.max(1, view.h / 11.2, view.h * view.aspect / 25), up = 1 - ease(veil.k);
      veil.m.scale.set(s, s, 1); veil.m.position.y = -view.h / 2 + 0.3 + 6 * s + up * (view.h + 1.5);
    }
    const drawCurtain = (down, instant = still) => { veil.to = down ? 1 : 0; if (instant) veil.k = veil.to; };

    /* ---------- strings: one per character, running the length of the novel ---------- */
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
    const STR = KT.CHARS.map((c, i) => ({ id: c.id, i, end: c.end, run: ribbon(HUE[c.id], 40, 0.014), head: ribbon(HUE[c.id], 10, 0.013), hand: ribbon(HUE[c.id], 10, 0.010), peg: 0, amt: 0 }));
    const order = KT.EVENTS.filter(e => !e.layer).map(e => e.id);
    const v = new THREE.Vector3();
    function anchor(p, k) { const n = p.nodes[k], m = k === 'head' ? [0.02, 0.96] : [0, -0.1]; v.set(m[0], m[1], 0); n.localToWorld(v); return [v.x, v.y, v.z]; }
    function stepStrings(t) {
      const top = view.top - 0.55;
      for (const s of STR) {
        const y = top - s.i * 0.07, z = -0.45, a = actors.find(q => q.id === s.id && q.on), cut = s.end && order.indexOf(s.end) < order.indexOf(KT.CUES[state.id].before || state.id); // an introduction stands before a scene
        s.amt += ((a ? 1 : 0) - s.amt) * 0.12;
        const pts = [], n = 40, sway = still ? 0 : Math.sin(t * 0.7 + s.i) * 0.02;
        const pegX = a ? anchor(a.puppet, 'head')[0] * 0.96 : s.peg; if (a) s.peg = pegX;
        const L = -view.half - 2.5, R = cut ? -view.half + 1.9 + s.i * 0.16 : view.half + 2.5;
        for (let i = 0; i < n; i++) {
          const u = i / (n - 1), x = lerp(L, R, u); let yy = y - Math.sin(u * 3.1416) * (0.05 + sway);
          if (cut) { const k = Math.max(0, (u - 0.72) / 0.28); yy -= k * k * (1.5 + s.i * 0.08); pts.push([x - k * k * 0.5 + Math.sin(k * 7 + s.i) * 0.09 * k, yy, z]); continue; }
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
      sky.visible = !!cue.stars && setIn > 0.45;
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
      for (let i = 1; i < play.length; i++) if (time < play[i][0]) { const k = (time - play[i - 1][0]) / (play[i][0] - play[i - 1][0]); return [play[i - 1][1], play[i][1], play[i][2] ? lerp(k, ease(k), 0.35) : ease(k)]; } // a walk flows on from step to step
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
    const LIMP = { torso: -5, head: -16, armF: 24, foreF: 6, armB: 20, foreB: 4, thF: 12, shF: -26, thB: 4, shB: -30 };
    function act(time, t) {
      const drop = setIn < 1 || lower < 1 ? 1 - settle(lower) : 0;
      actors.forEach((a, i) => {
        const c = a.cue, lp = c.loop && !still && state.run > c.loop[1] ? c.loop[0] + (state.run - c.loop[0]) % (c.loop[1] - c.loop[0]) : time, [p, q, k] = poseAt(c.play, lp), hang = Math.min(1, drop * 1.6), idle = still ? 0 : 1;
        a.puppet.mix(p, q, k);
        if (hang > 0.001) { const n = a.puppet.now, m = {}; for (const j in LIMP) m[j] = lerp(n[j], LIMP[j] + Math.sin(t * 6 + i) * 8, hang); a.puppet.pose(m); }
        else if (idle) a.puppet.pose({ lean: a.puppet.now.lean + Math.sin(t * 1.1 + i * 2) * 0.35 * (c.still ? 0 : 1), head: a.puppet.now.head + Math.sin(t * 0.8 + i * 1.7) * 0.9 });
        const g = a.puppet.group, s = c.size;
        const bob = c.jog && !still ? Math.abs(Math.sin(t * c.jog.rate + (c.jog.phase || 0))) * c.jog.up * going(KT.CUES[state.id], time) : 0;
        if (c.when) for (const part in c.when) { const n = a.puppet.nodes[part], w = c.when[part]; let v = false; for (let j = 0; j < w.length; j += 2) v ||= time >= w[j] && time < (w[j + 1] ?? 1e9); if (n) n.visible = v; } // [from, to, from, to ...]
        const z = c.z + a.puppet.now.z; // a pose may step into the depth of the stage: through a doorway, into a coach
        const [rx, ry] = rideOn(c.ride);
        g.position.set(c.x + rx, (c.y || 0) + ry + bob + drop * 10.5, z); g.scale.set(s * (c.face || 1), s, s);
        a.on = !c.on || (time >= c.on[0] && time < c.on[1]); g.visible = a.puppet.shadow.visible = a.on && lower > 0.001;
        const flatOut = Math.min(1, Math.max(0, -a.puppet.now.y / 160));
        a.puppet.shadow.position.set(c.x + rx + a.puppet.now.x / 100 * s * (c.face || 1), (c.y || 0) + 0.035, z + 0.1); a.puppet.shadow.scale.set(s * (1 + flatOut * 1.1), s, 1);
        a.puppet.shadow.visible &&= (c.y || 0) > -0.5 && (c.y || 0) < 0.8 && drop < 0.05 && a.puppet.now.y < 60 && !c.carry;
      });
      for (const a of actors) if (a.cue.carry) { const q = carried(a, time); if (q) a.puppet.group.position.set(...q); }
    }
    function light(cue, time, t, up) {
      lights.amb.value.set(cue.amb[0], cue.amb[1], cue.amb[2], cue.amb[3] * up);
      for (let i = 0; i < 4; i++) {
        const l = cue.lights[i];
        if (!l) { lights.C.value[i].w = 0; continue; }
        let k = l.k * up;
        if (l.fade) { const f = l.fade; let i = 0; while (i < f.length - 2 && time > f[i + 1][0]) i++; const [a, x] = f[i], [b, y] = f[i + 1]; k *= lerp(x, y, ease((time - a) / (b - a))); }
        if (l.flicker && !still) k *= 1 + l.flicker * (Math.sin(t * 9.1 + i) * 0.5 + Math.sin(t * 17.3 + i * 2) * 0.3 + Math.sin(t * 3.7) * 0.4);
        lights.L.value[i].set(...l.at, l.reach); lights.C.value[i].set(...l.color, k);
      }
    }

    /* ---------- running order ---------- */
    const state = { id: null, time: 0, run: 0, playing: false };
    let cur = null, old = null, setIn = 0, setOut = 1, lower = 0, clock = 0;
    function cast(cue) {
      for (const p of Object.values(puppets)) p.group.visible = p.shadow.visible = false;
      actors.length = 0;
      for (const c of cue.cast) { const p = callPuppet(c); for (const n in p.nodes) p.nodes[n].visible = true; actors.push({ id: p.def.id, cue: c, puppet: p, on: true }); }
      const idle = Object.entries(puppets).filter(([, p]) => !actors.some(a => a.puppet === p)).sort((a, b) => a[1].used - b[1].used);
      for (const [k, p] of idle.slice(0, Math.max(0, idle.length - 14))) { scene.remove(p.group, p.shadow); p.shadow.geometry.dispose(); p.shadow.material.dispose(); p.dispose(); delete puppets[k]; }
    }
    function show(id, { instant = still || veil.k === 1, at = veil.k === 1 && !still ? 0 : undefined } = {}) { // behind the closed curtain the scene is simply set, ready to start
      const cue = KT.CUES[id]; if (!cue) return;
      const s = buildSet(cue);
      if (cur && cur !== s) { if (old) placeSet(old, 0, true); old = cur; setOut = 1; } else if (cur === s) old = null;
      cur = s; state.id = id; state.time = state.run = 0; state.playing = true; setIn = lower = 0;
      cast(cue);
      if (instant) { if (old) { placeSet(old, 0, true); old = null; } setIn = lower = 1; state.time = state.run = at ?? cue.length; STR.forEach(q => { q.amt = actors.some(a => a.id === q.id) ? 1 : 0; }); }
      placeSet(s, setIn);
    }
    function replay() { state.time = state.run = 0; }

    /* ---------- camera ---------- */
    const look = { yaw: 0, pitch: 0, tx: 0, ty: 0, hx: 0, hy: 0, zoom: 1, tz: 1 };
    function frameCamera(cue, time) {
      const c = cue.cam, k = still ? 1 : ease((time - c.over[0]) / (c.over[1] - c.over[0]));
      const z = lerp(c.from[2], c.to[2], k) * look.zoom, d = view.h / 2 / Math.tan(Math.PI / 12) / z;
      const cx = view.phone ? (cue.phonePan ? track(cue.phonePan.map(q => [q[0], { x: q[1] }]), still ? 1e9 : time).x : cue.phoneX || 0) : lerp(c.from[0], c.to[0], k), base = view.phone && view.h > 9.8 ? -1.0 + view.h / 2 / z : lerp(c.from[1], c.to[1], k) + (view.h - 9.7) / 2 / z; // extra height goes above, the floor stays where it is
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
      const dt = step ?? Math.min(0.05, (now - last) / 1000); last = now; clock += dt;
      if (cur) {
        const cue = KT.CUES[state.id];
        if (old) { setOut = Math.max(0, setOut - dt / 0.95); placeSet(old, setOut, true); if (!setOut) old = null; }
        if (setIn < 1 && (!old || setOut < 0.45)) { setIn = Math.min(1, setIn + dt / 1.5); placeSet(cur, setIn); }
        if (setIn > 0.72 && lower < 1) lower = Math.min(1, lower + dt / 1.05);
        stepVeil(dt);
        if (lower >= 1 && veil.k < 0.6 && !veil.to) { state.run += dt; if (state.time < cue.length) state.time += dt; }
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
      const rest = cur && !old && setIn >= 1 && lower >= 1 && veil.k === veil.to && (veil.to || state.time >= KT.CUES[state.id].length) && !drag && Math.abs(look.tx + look.hx - look.yaw) < 0.002;
      if (rest && (skip = !skip)) return;
      slow = slow * 0.95 + (gap > 26 && gap < 400 ? 1 : 0) * 0.05;
      if (slow > 0.7 && quality > 0.62) { quality *= 0.8; slow = 0; resize(); }
      tick(now);
    }
    const stage = { show, replay, heads, get actors() { return actors; }, curtain: drawCurtain, get covered() { return veil.k > 0; }, get done() { return !!cur && !stage.busy && veil.k === 0 && state.time >= KT.CUES[state.id].length; }, state, look, view, tick, lights, get busy() { return !!old || setIn < 1 || lower < 1; }, get frames() { return frames; }, get memory() { return { ...renderer.info.memory, sets: built.size, puppets: Object.keys(puppets).length }; }, warm: id => { const c = KT.CUES[id]; if (!c) return; buildSet(c); c.cast.forEach(q => { const p = callPuppet(q); p.group.visible = p.shadow.visible = actors.some(a => a.puppet === p); }); } };
    requestAnimationFrame(loop);
    onReady && onReady(stage);
    return stage;
  };
})();
