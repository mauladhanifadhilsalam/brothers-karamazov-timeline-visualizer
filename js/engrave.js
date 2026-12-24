/* Wood engraving.
   A Plate is a drawing whose colour channels are instructions for the burin, not colours:
     red   = tone: how much light the surface can take (0 stays black)
     green = relief: how far the form swells toward you (lines bend over it, light falls across it)
     blue  = direction of the cut (0..1 is half a turn)
     alpha = the shape of the paper
   The shader turns plate + lights into white lines cut in a black block. */
(() => {
  const KT = (window.KT ||= {});

  /* A smooth closed outline through points; [x, y, 1] makes a sharp corner. */
  const bound = (p, pts, m = 0.06) => {
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
    for (const q of pts) { a = Math.min(a, q[0]); b = Math.min(b, q[1]); c = Math.max(c, q[0]); d = Math.max(d, q[1]); }
    const e = Math.max(c - a, d - b) * m;
    p.bb = [a - e, b - e, c - a + 2 * e, d - b + 2 * e];
    return p;
  };
  function blob(pts, open = false, k = 0.5) {
    const n = pts.length, p = new Path2D(), at = i => pts[(i + n) % n];
    const tan = i => {
      const c = at(i);
      if (c[2] || (open && (i === 0 || i === n - 1))) return [0, 0];
      const a = at(i - 1), b = at(i + 1);
      return [(b[0] - a[0]) * k, (b[1] - a[1]) * k];
    };
    p.moveTo(pts[0][0], pts[0][1]);
    for (let i = 0; i < (open ? n - 1 : n); i++) {
      const a = at(i), b = at(i + 1), ta = tan(i), tb = tan((i + 1) % n), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const la = Math.hypot(...ta) || 1, lb = Math.hypot(...tb) || 1, m = d / 3;
      const fa = Math.min(1, m * 1.25 / la), fb = Math.min(1, m * 1.25 / lb);
      p.bezierCurveTo(a[0] + ta[0] * fa, a[1] + ta[1] * fa, b[0] - tb[0] * fb, b[1] - tb[1] * fb, b[0], b[1]);
    }
    if (!open) p.closePath();
    return bound(p, pts);
  }
  const poly = pts => { const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return bound(p, pts); };
  const oval = (x, y, rx, ry = rx, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, 7); const r = Math.max(rx, ry); return bound(p, [[x - r, y - r], [x + r, y + r]]); };
  const rect = (x, y, w, h) => { const p = new Path2D(); p.rect(x, y, w, h); return bound(p, [[x, y], [x + w, y + h]]); };

  const byte = v => Math.round(Math.max(0, Math.min(1, v)) * 255);
  const chan = (c, v) => { const b = byte(v); return c === 0 ? `rgb(${b},0,0)` : c === 1 ? `rgb(0,${b},0)` : `rgb(0,0,${b})`; };

  class Plate {
    /* x0,y0 = lower left corner; w,h = size; all in drawing units. ppu = pixels per unit. */
    constructor(x0, y0, w, h, ppu) {
      Object.assign(this, { x0, y0, w, h, ppu });
      const c = this.canvas = document.createElement('canvas');
      c.width = Math.ceil(w * ppu); c.height = Math.ceil(h * ppu);
      const g = this.g = c.getContext('2d');
      g.setTransform(ppu, 0, 0, -ppu, -x0 * ppu, (y0 + h) * ppu); // y points up
      g.lineJoin = g.lineCap = 'round';
      this.angle = 0;
    }
    /* A tone is a number, or [x1,y1,t1, x2,y2,t2, ...] along a line, or {r:[x,y,r0,t0,r1,t1]} around a point. */
    style(ch, t) {
      if (typeof t === 'number') return chan(ch, t);
      if (Array.isArray(t)) {
        const n = t.length / 3, g = this.g.createLinearGradient(t[0], t[1], t[t.length - 3], t[t.length - 2]);
        const L = Math.hypot(t[t.length - 3] - t[0], t[t.length - 2] - t[1]) || 1;
        for (let i = 0; i < n; i++) g.addColorStop(Math.min(1, Math.hypot(t[i * 3] - t[0], t[i * 3 + 1] - t[1]) / L), chan(ch, t[i * 3 + 2]));
        return g;
      }
      const [x, y, r0, t0, r1, t1] = t.r, g = this.g.createRadialGradient(x, y, 0, x, y, r1);
      g.addColorStop(Math.min(0.999, r0 / r1), chan(ch, t0)); g.addColorStop(1, chan(ch, t1));
      return g;
    }
    turn(a) { return ((a / 180) % 1 + 1) % 1 * 0.996; }
    /* Lay down a new piece: black first, then its tone, direction and relief. */
    piece(path, { tone = 0.7, dir = 0, puff = 0, high = 0, folds = null, edge = 0 } = {}) {
      const g = this.g;
      g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fill(path);
      if (edge) { g.strokeStyle = '#000'; g.lineWidth = edge; g.stroke(path); }
      g.globalCompositeOperation = 'lighter';
      g.fillStyle = this.style(0, tone); g.fill(path);
      g.fillStyle = chan(2, this.turn(dir)); g.fill(path);
      if (high) { g.fillStyle = this.style(1, high); g.fill(path); }
      if (puff) this.inflate(path, puff, folds);
      return this;
    }
    /* Recut an area of an existing piece without changing its relief. */
    cut(path, { tone = 1, dir = 0 } = {}) {
      const g = this.g;
      g.globalCompositeOperation = 'multiply'; g.fillStyle = '#0f0'; g.fill(path);
      g.globalCompositeOperation = 'lighter'; g.fillStyle = this.style(0, tone); g.fill(path);
      g.fillStyle = chan(2, this.turn(dir)); g.fill(path);
      return this;
    }
    /* A drawn stroke: tone 0 is a black contour, tone 1 a bare white line. */
    line(path, width, tone = 0, dir = 0) {
      const g = this.g;
      g.lineWidth = width;
      g.globalCompositeOperation = 'multiply'; g.strokeStyle = '#0f0'; g.stroke(path);
      if (tone) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = this.style(0, tone); g.stroke(path); g.strokeStyle = chan(2, this.turn(dir)); g.stroke(path); }
      return this;
    }
    hole(path) { const g = this.g; g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fill(path); return this; }
    /* Swell the piece like a cushion. folds(ctx) may draw white ridges and black valleys into the height. */
    inflate(path, radius, folds) {
      const B = path.bb || [this.x0, this.y0, this.w, this.h];
      const x0 = Math.max(this.x0, B[0] - radius * 0.2), y0 = Math.max(this.y0, B[1] - radius * 0.2);
      const bw = Math.min(this.x0 + this.w, B[0] + B[2] + radius * 0.2) - x0, bh = Math.min(this.y0 + this.h, B[1] + B[3] + radius * 0.2) - y0;
      if (bw <= 0 || bh <= 0) return;
      const px = Math.min(this.ppu, 200 / Math.max(bw, bh)), w = Math.max(6, Math.ceil(bw * px)), h = Math.max(6, Math.ceil(bh * px));
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.setTransform(px, 0, 0, -px, -x0 * px, (y0 + bh) * px);
      g.lineCap = g.lineJoin = 'round';
      g.fillStyle = '#fff'; g.fill(path);
      let im = g.getImageData(0, 0, w, h), H = new Float32Array(w * h);
      for (let i = 0; i < H.length; i++) H[i] = im.data[i * 4 + 3] / 255;
      blur(H, w, h, Math.max(1, radius * px / 2));
      for (let i = 0; i < H.length; i++) { const v = Math.max(0, Math.min(1, H[i] * 2 - 1)); H[i] = Math.sqrt(1 - (1 - v) * (1 - v)); }
      if (folds) {
        g.fillStyle = '#808080'; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillRect(0, 0, w, h); g.restore();
        folds(g);
        im = g.getImageData(0, 0, w, h);
        const F = new Float32Array(w * h);
        for (let i = 0; i < F.length; i++) F[i] = im.data[i * 4] / 255 - 0.5;
        blur(F, w, h, Math.max(1, radius * px / 7));
        for (let i = 0; i < H.length; i++) H[i] = Math.max(0, Math.min(1, H[i] * 0.72 + F[i] * 0.9 * Math.min(1, H[i] * 2)));
      }
      const out = g.createImageData(w, h);
      for (let i = 0; i < H.length; i++) { out.data[i * 4 + 1] = H[i] * 255; out.data[i * 4 + 3] = 255; }
      g.putImageData(out, 0, 0);
      const t = this.g;
      t.save(); t.clip(path); t.globalCompositeOperation = 'lighter'; t.imageSmoothingQuality = 'high';
      t.setTransform(1, 0, 0, 1, 0, 0); t.drawImage(c, (x0 - this.x0) * this.ppu, (this.y0 + this.h - y0 - bh) * this.ppu, w / px * this.ppu, h / px * this.ppu);
      t.restore();
    }
  }
  function blur(a, w, h, r) {
    r = Math.max(1, Math.round(r));
    const b = new Float32Array(a.length), n = 2 * r + 1;
    for (let pass = 0; pass < 3; pass++) {
      for (let y = 0; y < h; y++) {
        let s = 0; const o = y * w;
        for (let x = -r; x < w; x++) { if (x + r < w) s += a[o + x + r]; if (x - r - 1 >= 0) s -= a[o + x - r - 1]; if (x >= 0) b[o + x] = s / n; }
      }
      for (let x = 0; x < w; x++) {
        let s = 0;
        for (let y = -r; y < h; y++) { if (y + r < h) s += b[(y + r) * w + x]; if (y - r - 1 >= 0) s -= b[(y - r - 1) * w + x]; if (y >= 0) a[y * w + x] = s / n; }
      }
    }
  }

  const VERT = `
    varying vec2 vUv; varying vec3 vW; varying vec2 vX; varying vec2 vY;
    void main() {
      vUv = uv;
      vec4 w = modelMatrix * vec4(position, 1.0);
      vW = w.xyz;
      vX = normalize(modelMatrix[0].xy + vec2(1e-6)); vY = normalize(modelMatrix[1].xy + vec2(1e-6));
      gl_Position = projectionMatrix * viewMatrix * w;
    }`;
  const FRAG = `
    precision highp float;
    #define NL 4
    uniform sampler2D map; uniform vec2 size; uniform float freq, self, bump, dim, rimK, curve, spotK, solo, seed, time;
    uniform vec3 bone, spot; uniform vec4 L[NL]; uniform vec4 C[NL]; uniform vec4 amb;
    varying vec2 vUv; varying vec3 vW; varying vec2 vX; varying vec2 vY;
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
    /* one family of white lines: v = light it must carry */
    float cutline(vec2 p, vec2 across, float ph, float v) {
      float fw = clamp(fwidth(ph), 0.0, 1.0);
      float id = floor(ph), d = abs(fract(ph) - 0.5) * 2.0;
      float along = dot(p, vec2(across.y, -across.x));
      float hand = noise(vec2(along * 2.3 + id * 7.1, id * 1.7 + seed));
      float w = v * (0.84 + 0.32 * hand);
      w *= mix(smoothstep(0.12, 0.62, hand + v), 1.0, smoothstep(0.10, 0.42, v)); // the burin lifts out in the dark
      float a = fw * 1.4 + 0.001;
      float line = smoothstep(w + a, w - a, d);
      return mix(line, v, smoothstep(0.42, 0.85, fw)) * step(0.012, v);
    }
    void main() {
      vec4 t = texture2D(map, vUv);
      if (t.a < 0.5) discard;
      vec2 p = (vUv - 0.5) * size;
      vec2 e = 0.035 / size;
      float hx = texture2D(map, vUv + vec2(e.x, 0.0)).g - texture2D(map, vUv - vec2(e.x, 0.0)).g;
      float hy = texture2D(map, vUv + vec2(0.0, e.y)).g - texture2D(map, vUv - vec2(0.0, e.y)).g;
      vec2 g = -vec2(hx, hy) * bump;
      vec3 n = normalize(vec3(vX * g.x + vY * g.y, 1.0));
      vec3 light = amb.rgb * amb.a * (0.55 + 0.45 * dot(n, normalize(vec3(-0.35, 0.7, 0.75))));
      float rim = 0.0;
      for (int i = 0; i < NL; i++) {
        if (C[i].a <= 0.0) continue;
        vec3 d = L[i].xyz - vW; float r = length(d); d /= r;
        float fall = 1.0 / (1.0 + pow(r / L[i].w, 2.6));
        float q = dot(n, d);
        light += C[i].rgb * C[i].a * fall * max(0.0, (q + 0.18) / 1.18);
        rim += C[i].a * fall * smoothstep(0.15, 0.9, dot(n.xy, d.xy)) * rimK;
      }
      float tone = t.r;
      float v = tone * dim * dot(light, vec3(0.36, 0.38, 0.26)) + tone * self + rim * (0.25 + tone);
      v = clamp(v, 0.0, 1.0); v = v * v * (1.6 - 0.6 * v);  // harder block, deeper blacks
      float a = t.b * 3.14159265 / 0.996;
      vec2 ac = vec2(-sin(a), cos(a));
      float wob = (noise(p * 1.3 + seed) - 0.5) * 0.9 + (noise(p * 5.0 + seed) - 0.5) * 0.22;
      float ph = dot(p, ac) * freq + t.g * curve + wob;
      float c = cutline(p, ac, ph, v);
      float a2 = a + 1.12; vec2 ac2 = vec2(-sin(a2), cos(a2));
      float v2 = smoothstep(0.52, 1.0, v) * 0.75;
      c = max(c, cutline(p, ac2, dot(p, ac2) * freq * 0.92 - t.g * curve * 0.6 + wob, v2));
      c = max(c, smoothstep(0.93, 0.99, v));
      vec3 hue = light / max(0.001, max(light.r, max(light.g, light.b)));
      vec3 ink = bone * mix(vec3(1.0), hue, 0.85 * (1.0 - step(0.5, self) * 0.0));
      ink = mix(ink, spot * (0.75 + 0.45 * v), spotK);
      ink *= 0.94 + 0.06 * noise(p * 60.0);
      vec3 block = vec3(0.035, 0.032, 0.036);
      gl_FragColor = vec4(mix(block, ink, c) * solo, clamp((t.a - 0.5) / max(fwidth(t.a), 0.001) + 0.5, 0.0, 1.0));
    }`;

  /* Lights shared by every plate on the stage. */
  function makeLights(THREE) {
    return {
      L: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 1)) },
      C: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(1, 1, 1, 0)) },
      amb: { value: new THREE.Vector4(1, 1, 1, 0.3) },
      time: { value: 0 },
    };
  }
  function material(THREE, lights, plate, o = {}) {
    const tex = new THREE.CanvasTexture(plate.canvas);
    tex.colorSpace = THREE.NoColorSpace; tex.anisotropy = 4; tex.premultiplyAlpha = false;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    return new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, alphaToCoverage: true,
      uniforms: {
        ...lights, map: { value: tex }, size: { value: new THREE.Vector2(plate.w * (o.unit || 1), plate.h * (o.unit || 1)) },
        freq: { value: o.freq ?? 15 }, self: { value: o.self ?? 0 }, bump: { value: o.bump ?? 5 }, dim: { value: o.dim ?? 1 },
        rimK: { value: o.rim ?? 0 }, curve: { value: o.curve ?? 5 }, spotK: { value: o.spotK ?? 0 }, solo: { value: 1 },
        seed: { value: o.seed ?? 0 }, bone: { value: new THREE.Color().setRGB(0.955, 0.925, 0.86) }, spot: { value: new THREE.Color().setStyle(o.spot || '#ffffff', THREE.NoColorSpace) },
      },
    });
  }
  Object.assign(KT, { Plate, blob, poly, oval, rect, makeLights, plateMaterial: material });
})();
