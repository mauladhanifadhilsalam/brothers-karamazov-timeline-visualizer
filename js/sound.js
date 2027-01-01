/* Sound, off until asked for: paper on a stage in a quiet room. js/sound-paper.js holds the noises, js/sound-score.js says when they are heard, and this is the mixing desk.
   The paper is in front. What goes on behind it, the wind, a fire, the rain, is so soft that one notices it only when it stops.
   Nothing is fetched before the sound is switched on, and then first what the scene on the stage needs. */
(() => {
  const KT = (window.KT ||= {}), AC = window.AudioContext || window.webkitAudioContext, P = KT.Paper, S = KT.Score, now = () => performance.now() / 1000;

  /* how loud each noise is at strength 1; all takes of all kinds are equally loud in their files */
  const LEVEL = {
    step: 1, run: 0.96, sweep: 0.93, arm: 0.74, walk: 0.7, brush: 0.7, stir: 0.8, // people
    rustle: 0.98, page: 0.98, slide: 1, tap: 1.05, open: 1.1, shut: 1.2, haul: 1.2, unfold: 1.15, curtain: 1.15, crumple: 1.15, fall: 1.15, blow: 1.2, knock: 1.2, // paper, card and scenery
    shot: 2.2, blade: 2, slam: 1.35, lash: 2, glass: 1.45, crash: 1.35, iron: 1.45, pop: 1.05, tear: 1.2, rod: 1.35, nail: 1.2, clank: 1.2, anvil: 1.2, sword: 1, splash: 0.9, chime: 0.7, ring: 0.8, bell: 0.84, thunder: 1.1, // the sharp ones, water, and the weather
  };
  /* the background. The wind is one sound at four distances: driving snow, a winter night, a summer day, and outside the wall. The others: [file, level, cut off above so many hertz] */
  const WIND = { storm: [0.105], wind: [0.056], breeze: [0.049], indoors: [0.037, 420] };
  const BEDS = { candle: ['candle', 0.096], embers: ['hearth', 0.104, 1800], stove: ['hearth', 0.117], blaze: ['blaze', 0.115], rain: ['rain', 0.122] };
  const SHARP = new Set(['shot', 'blade', 'slam', 'lash', 'glass', 'crash', 'iron', 'pop', 'tear', 'rod', 'nail', 'clank', 'anvil', 'sword', 'splash', 'chime', 'ring', 'bell', 'thunder']); // these keep all their highs; the paper loses a little of them, so that much of it does not become harsh
  const COME = 1.3, GO = 0.9; // it comes and goes slowly (time constants in seconds)
  const LOOSE = { shot: 0.03, blade: 0, bell: 0, ring: 0, chime: 0, step: 0.24, sweep: 0.24, arm: 0.24, run: 0.18, stir: 0.2, brush: 0.2 }; // how far, in octaves, a noise may be played faster or slower than it was recorded; the others 0.12

  function desk(ctx, ready) { // also used by the tests, with an offline context: await its load() first
    const node = v => { const g = ctx.createGain(); g.gain.value = v; return g; }, join = way => way.reduce((a, b) => (a.connect(b), b)), files = P.library(ctx, ready);
    const pan = side => { const p = ctx.createStereoPanner(); p.pan.value = side; return p; }, dull = hz => { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = hz; f.Q.value = 0.5; return f; };
    const echo = (sec, power, soft) => { // of a small room; soft: how fast its highs die away
      const b = ctx.createBuffer(2, Math.floor(ctx.sampleRate * sec), ctx.sampleRate); for (let c = 0; c < 2; c++) { const x = b.getChannelData(c); for (let i = 0, y = 0; i < x.length; i++) { const u = i / x.length; y += (Math.random() * 2 - 1 - y) * (0.5 * Math.pow(1 - u, soft) + 0.04); x[i] = y * Math.pow(1 - u, power); } } const r = ctx.createConvolver(); r.buffer = b; return r;
    };
    const third = node(1 / 3), master = node(1), lid = ctx.createWaveShaper(); lid.curve = Float32Array.from({ length: 3073 }, (_, i) => { const v = (i - 1536) / 512, a = Math.abs(v); return a < 0.75 ? v : Math.sign(v) * (0.75 + 0.4 * Math.tanh((a - 0.75) / 0.4)); }); join([third, lid, master, ctx.destination]); // nothing louder than a loudspeaker can take
    const sky = node(1), fire = node(1), card = node(1), warm = ctx.createBiquadFilter(); warm.type = 'highshelf'; warm.frequency.value = 2600; warm.gain.value = -2.5; for (const g of [sky, fire, card]) join([g, third]); warm.connect(card); join([card, node(0.16), echo(0.55, 2.6, 1.5), third]); // paper is close by, in a small warm room

    const bags = {}, beds = new Map(), lasting = new Set(); let blow = null, drawn = null, big = null, busy = 0;
    const draw = ms => { if (!blow) { drawn ||= P.wind(); const got = drawn(ms); if (got) { blow = ctx.createBuffer(1, got.x.length, got.sr); blow.copyToChannel(got.x, 0); drawn = null; } } return !!blow; };
    const pick = name => { const n = P.TAKES[name].length - 1, b = bags[name] ||= []; if (!b.length) { const last = b.last; for (let i = 0; i < n; i++) b.splice(Math.floor(Math.random() * (b.length + 1)), 0, i + 1); if (n > 1 && b[n - 1] === last) b.unshift(b.pop()); } return b.last = b.pop(); }; // every take once before one comes again, and never the same twice running
    function gust([v, cut], t) { // the wind: the same stretch of it twice, from different places, left and right
      const g = node(0), two = [-0.6, 0.6].map((side, i) => { const s = ctx.createBufferSource(); s.buffer = blow; s.loop = true; join([s, ...(ctx.createStereoPanner ? [pan(side)] : []), g]); s.start(t, (i / 2 + Math.random() * 0.4) * blow.duration); return s; });
      join([g, ...(cut ? [dull(cut)] : []), sky]); g.gain.setTargetAtTime(v, t, COME); return when => { g.gain.cancelScheduledValues(when); g.gain.setTargetAtTime(0, when, GO); for (const s of two) s.stop(when + 6); };
    }
    function stretch([file, v, cut], t) { // a long recording: pieces of it in any order, each fading into the next, so that nothing comes round
      const { b } = files.get(file), g = node(0), live = new Set(), F = 3; let at = t, from = Math.random(), over = false; join([g, ...(cut ? [dull(cut)] : []), fire]); g.gain.setTargetAtTime(v, t, COME);
      const UP = Float32Array.from({ length: 33 }, (_, i) => Math.sin(i / 32 * Math.PI / 2)), DOWN = UP.slice().reverse();
      const piece = () => {
        const long = Math.min(b.duration - 0.1, 8 + Math.random() * 6), s = ctx.createBufferSource(), e = node(0); from = (from + 0.618 + Math.random() * 0.1) % 1; at = Math.max(at, ctx.currentTime); s.buffer = b;
        if (live.size) e.gain.setValueCurveAtTime(UP, at, F); else e.gain.setValueAtTime(1, at); e.gain.setValueCurveAtTime(DOWN, at + long - F, F); join([s, e, g]); s.start(at, from * (b.duration - long), long); live.add(s); s.onended = () => { live.delete(s); if (!over) piece(); }; at += long - F;
      };
      do { piece(); } while (live.size < 2 || ctx.length && at < ctx.length / ctx.sampleRate);
      return when => { over = true; g.gain.cancelScheduledValues(when); g.gain.setTargetAtTime(0, when, GO); for (const s of live) s.stop(when + 6); };
    }
    return {
      master, draw, files, load: (list = [...new Set([...Object.values(P.TAKES).map(k => k[0]), ...Object.keys(P.LONG)])]) => (draw(), files.want(list)),
      hit(name, v = 1, at = 0, side = 0, long = 0, quick = 1, free = false) { // long: how many seconds of it are wanted, for a walk or a room that moves. quick: a child's paper is smaller, and sounds a little higher. free: it goes on even if the stage stands still
        const T = P.TAKES[name], got = T && files.get(T[0]), beside = Math.abs(side) > 0.07 && ctx.createStereoPanner, level = LEVEL[name] * v * (0.88 + Math.random() * 0.24) * (beside ? 1.41 : 1); // whatever is not in the middle would be softer than it is meant to be
        if (!got || level < 0.03 || busy > 28 && !ctx.length) return; // what is too soft to be heard is not played at all
        const [start, last, top] = T[pick(name)], speed = quick * Math.pow(2, (Math.random() - 0.5) * (LOOSE[name] ?? 0.12)), t = ctx.currentTime, due = t + at - top / speed, late = Math.max(0, t - due), a = due + late, g = node(0), s = ctx.createBufferSource(); if (late * speed > last - 0.05) return;
        s.buffer = got.b; s.playbackRate.value = speed; g.gain.setValueAtTime(late ? 0 : level, a); if (late) g.gain.linearRampToValueAtTime(level, a + 0.02); if (long) { if (!free) lasting.add(g); if (long < last / speed - 0.3) g.gain.setTargetAtTime(0, a + Math.max(long, 0.3), 0.16); }
        join([s, g, ...(beside ? [pan(side)] : []), SHARP.has(name) ? card : warm]); busy++; s.onended = () => { busy--; lasting.delete(g); };
        if (name === 'unfold' || name === 'curtain') { big?.gain.cancelScheduledValues(a); big?.gain.setTargetAtTime(0, a, 0.12); big = g; } // whoever leafs through quickly hears only the last one
        s.start(a, got.zero + start + late * speed, last - late * speed);
      },
      halt() { for (const g of lasting) { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(0, ctx.currentTime, 0.1); } lasting.clear(); }, // the stage stands still, and with it whatever was on its way
      loop(names, at = 0) { // the background from now on, as one string. What cannot be played yet, because its recording is not here, is left out, and begins the next time it is asked for
        const want = names ? names.split(' ') : [], t = ctx.currentTime + at;
        for (const [name, stop] of beds) if (!want.includes(name)) { stop(t); beds.delete(name); }
        for (const name of want) if (!beds.has(name)) { if (WIND[name]) { if (draw(ctx.length ? 1e9 : 0)) beds.set(name, gust(WIND[name], t)); } else if (BEDS[name] && files.get(BEDS[name][0])) beds.set(name, stretch(BEDS[name], t)); }
      },
    };
  }

  /* ---------- in the page ---------- */
  const LEAD = Object.fromEntries(Object.entries(P.TAKES).map(([k, [, ...T]]) => [k, 0.09 + Math.max(...T.map(q => q[2])) * 1.12])), FAR = Math.max(...Object.values(LEAD)); // a soft noise begins before it is at its loudest: so many seconds ahead it has to be set going
  let ctx = null, d = null, on = false, hushed = false, id = null, score = [], next = 0, set = new Set(), was = 0, when = 0, rest = 0, trail = [], veil = [false, -9];
  const level = () => d?.master.gain.setTargetAtTime(on && !hushed ? 0.85 : 0, ctx.currentTime, 0.1), idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 500 }) : f => setTimeout(f, 60);
  const seek = t => { next = score.findIndex(e => e[0] > t); if (next < 0) next = score.length; set.clear(); }, beds = () => { if (on) d.loop(S.bedAt(id, was)); };
  const breathe = () => idle(() => { if (d.draw(5)) beds(); else breathe(); }); // the wind is drawn while the page has nothing else to do
  function open() { // the score of this scene (as a rule the stage has had it read ahead), and the recordings in the order in which it needs them: the large sheet for its opening and the small paper of the people, then what comes in the scene, and the background last
    score = id ? S.events(id) : []; seek(was); const all = id && S.AMB[id] || [], need = b => b[1].split(' ').flatMap(n => BEDS[n]?.[0] || []);
    d.files.want([...(was ? [] : ['sheet']), 'step', 'paper', ...score.flatMap(e => P.TAKES[e[1]]?.[0] || []), ...all.flatMap(need), ...P.KEEP]);
  }
  KT.Sound = {
    AMB: S.AMB, HIT: S.HIT, events: S.events, bedAt: S.bedAt, LEVEL, BEDS: { ...WIND, ...BEDS }, desk, available: !!AC, get on() { return on; }, get hushed() { return hushed; },
    toggle() {
      if (!AC) return false;
      if (!ctx) { ctx = new AC(); d = desk(ctx, beds); d.master.gain.value = 0; breathe(); document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend(); else if (on) ctx.resume(); }); }
      on = !on; if (on) { ctx.resume(); open(); } else setTimeout(() => { if (!on) ctx.suspend(); }, 2500); level(); d.loop(on ? S.bedAt(id, was) : ''); return on;
    },
    hush(is) { if (is !== hushed) { hushed = is; level(); } }, // while the scene is paused
    scene(to, how) { // how: 'shut' behind the curtain, 'still' where nothing moves. No scene (null): silence
      const same = to === id; id = to; was = 0; when = now(); trail = [[when, 0]]; KT.Sound.hush(false); if (!on) return;
      d.halt(); open(); if (id && !same && how !== 'shut') d.hit(how === 'still' ? 'slide' : 'unfold'); d.loop(S.bedAt(id, 0));
    },
    curtain(down) { const t = now(); if (on && (!!down !== veil[0] || t - veil[1] > 3)) d.hit(down ? 'haul' : 'curtain', 1, 0, 0, down ? 1.4 : 0, 1, true); veil = [!!down, t]; }, // it may be asked for again while it is still on its way
    tick(t) { // t: the clock of the stage, which slows down for a slow reader, and stands still while a long text is read
      const real = now(), gone = real - when, jump = t < was || t > was + 0.6 + gone; if (jump) trail = []; trail.push([real, t]); if (trail.length > 3) trail.shift();
      const [r, s] = trail[0], speed = real - r > 0.02 ? Math.min(1.25, (t - s) / (real - r)) : 0; // how fast the stage's clock goes, over the last two calls: it moves on by whole pictures, and one call alone would be a poor measure
      if (on && id) {
        if (jump) { d.halt(); seek(t); } // someone has gone back, or on, to another step
        rest = t === was ? rest + gone : 0; if (rest > 0.12) d.halt();
        const lag = Math.min(0.25, ctx.outputLatency || 0);
        for (let i = next; i < score.length; i++) { // each noise is set going as late as possible, so that nothing is heard of a step that is not taken any more
          const [at, name, v, side, long, quick] = score[i], left = at <= t ? 0 : speed > 0.05 ? (at - t) / speed - lag : 9; if (left > FAR) break;
          if (left < LEAD[name] && !set.has(i)) { set.add(i); if (at > t - 0.3) d.hit(name, v, left, side, long / (speed || 1), quick); }
        }
        while (set.delete(next)) next++;
        d.loop(S.bedAt(id, t));
      }
      was = t; when = real;
    },
  };
})();
