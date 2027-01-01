/* What there is to hear. The wind is drawn in code; everything else was recorded: paper, card, fire, rain, and a few sharp single noises. Where each recording comes from is written in snd/SOURCES.md.
   A file in snd/ holds several takes one after another. TAKES says where each begins, so that a noise is hardly ever heard twice in the same way. */
(() => {
  const KT = (window.KT ||= {}), TAU = Math.PI * 2;

  /* ---------- the wind ---------- */
  const low = (hz, sr) => { const a = 1 - Math.exp(-TAU * hz / sr); let y = 0; return x => y += (x - y) * a; };
  const high = (hz, sr) => { const l = low(hz, sr); return x => x - l(x); };
  function wind() { // sixteen seconds of it, dark, rising and falling slowly and only a little. It is drawn bit by bit, so that the picture does not stop: call the answer again until it returns the samples
    const sr = 22050, n = 16 * sr, m = sr >> 1, x = new Float32Array(n + m), a = low(360, sr), b = low(1100, sr), c = high(120, sr); let i = 0;
    const blow = t => c(b(a(Math.random() * 2 - 1))) * (1 + 0.2 * Math.sin(TAU * t / 16) + 0.13 * Math.sin(TAU * t / 8 + 1) + 0.07 * Math.sin(TAU * t * 3 / 16 + 2));
    return (ms = 1e9) => {
      for (const end = performance.now() + ms; i < n + m;) { for (const to = Math.min(n + m, i + 2048); i < to; i++) x[i] = blow(i / sr); if (performance.now() > end) return null; }
      for (let j = 0; j < m; j++) x[j] = x[j] * Math.sqrt(j / m) + x[n + j] * Math.sqrt(1 - j / m); // the end runs into the beginning
      return { x: x.subarray(0, n), sr };
    };
  }

  /* ---------- the recordings ---------- */
  /* noise: file, then for each take [second in the file, seconds it lasts, seconds from its beginning to the moment that is meant to fall on time] */
  const TAKES = {
    step: ['step', [0.25, 0.36, 0.13], [0.71, 0.38, 0.13], [1.191, 0.29, 0.121], [1.584, 0.32, 0.109], [2.007, 0.35, 0.13], [2.46, 0.42, 0.13], [2.978, 0.44, 0.13], [3.513, 0.43, 0.098], [4.044, 0.46, 0.13], [4.603, 0.43, 0.13], [5.131, 0.34, 0.093], [5.569, 0.42, 0.13], [6.093, 0.29, 0.13], [6.478, 0.3, 0.118], [6.878, 0.46, 0.13], [7.438, 0.4, 0.078], [7.938, 0.36, 0.113], [8.399, 0.35, 0.13], [8.847, 0.27, 0.092], [9.221, 0.41, 0.087], [9.731, 0.41, 0.112], [10.241, 0.42, 0.076], [10.761, 0.46, 0.13], [11.321, 0.4, 0.106], [11.821, 0.37, 0.13], [12.292, 0.53, 0.112], [12.918, 0.4, 0.13], [13.416, 0.43, 0.13], [13.946, 0.37, 0.13], [14.414, 0.44, 0.13], [14.957, 0.4, 0.092], [15.457, 0.36, 0.13], [15.917, 0.34, 0.078], [16.357, 0.43, 0.032], [16.887, 0.41, 0.037]],
    run: ['step', [17.4, 0.25, 0.065], [17.746, 0.22, 0.048], [18.07, 0.21, 0.039], [18.38, 0.21, 0.056], [18.686, 0.3, 0.08], [19.085, 0.27, 0.08], [19.456, 0.21, 0.047], [19.764, 0.21, 0.043], [20.074, 0.37, 0.08], [20.549, 0.23, 0.034], [20.879, 0.34, 0.08], [21.316, 0.21, 0.024]],
    sweep: ['step', [21.621, 0.41, 0.16], [22.134, 0.38, 0.16], [22.612, 0.3, 0.094], [23.011, 0.5, 0.16], [23.608, 0.32, 0.102], [24.026, 0.53, 0.14], [24.656, 0.5, 0.126], [25.256, 0.52, 0.16], [25.876, 0.5, 0.16], [26.473, 0.56, 0.16], [27.133, 0.65, 0.16], [27.883, 0.68, 0.16]],
    arm: ['step', [28.661, 0.3, 0.106], [29.063, 0.4, 0.056], [29.565, 0.3, 0.038], [29.965, 0.27, 0.117], [30.335, 0.26, 0.12], [30.695, 0.27, 0.096], [31.065, 0.31, 0.12], [31.475, 0.29, 0.067], [31.865, 0.32, 0.12], [32.283, 0.29, 0.12], [32.673, 0.35, 0.094], [33.123, 0.38, 0.057], [33.603, 0.32, 0.12], [34.023, 0.4, 0.086]],
    walk: ['step', [34.523, 2.03, 0.1], [36.653, 1.86, 0.1], [38.611, 2.13, 0.1], [40.838, 2.11, 0.1], [43.048, 2.23, 0.1], [45.377, 1.74, 0.1], [47.218, 1.72, 0.1]],
    rustle: ['paper', [0.25, 0.72, 0.3], [1.066, 0.53, 0.131], [1.693, 0.68, 0.3], [2.475, 0.65, 0.3], [3.223, 0.62, 0.3], [3.944, 0.62, 0.3], [4.666, 1.39, 0.3], [6.159, 1.21, 0.188], [7.465, 0.79, 0.3], [8.352, 0.54, 0.3], [8.99, 0.73, 0.3], [9.822, 0.46, 0.162], [10.38, 0.54, 0.174]],
    page: ['paper', [11.018, 1.04, 0.35], [12.16, 1.02, 0.35], [13.278, 1.04, 0.35], [14.414, 1, 0.35], [15.514, 0.89, 0.35], [16.509, 1.21, 0.35], [17.817, 0.68, 0.35]],
    slide: ['paper', [18.595, 1.36, 0.12], [20.058, 0.97, 0.12], [21.127, 1.41, 0.12], [22.64, 1.5, 0.12], [24.235, 1.32, 0.074]],
    tap: ['paper', [25.651, 0.27, 0.064], [26.017, 0.23, 0.071], [26.345, 0.29, 0.104], [26.737, 0.39, 0.147], [27.231, 0.35, 0.073]],
    brush: ['paper', [27.684, 2.17, 0.12], [29.957, 2.06, 0.12], [32.118, 2.19, 0.12], [34.407, 2.09, 0.12], [36.595, 2.37, 0.12]],
    stir: ['paper', [39.067, 2.19, 0.2], [41.358, 2.1, 0.2], [43.56, 2.07, 0.2], [45.727, 2.11, 0.2], [47.941, 2.07, 0.2], [50.115, 2.16, 0.2]],
    unfold: ['sheet', [0.15, 3.43, 0], [3.68, 2.88, 0], [6.66, 3.64, 0], [10.4, 3.05, 0], [13.549, 2.53, 0], [16.179, 2.35, 0]],
    haul: ['sheet', [18.626, 2.64, 0.2], [21.367, 2.11, 0.2], [23.575, 2.2, 0.2], [25.877, 2.06, 0.2]],
    curtain: ['sheet', [28.033, 2.53, 0], [30.658, 2.37, 0]],
    open: ['card', [0.15, 0.71, 0.12], [0.96, 0.72, 0.12], [1.779, 1.23, 0.12], [3.108, 1.54, 0.12], [4.747, 1.56, 0.12]],
    shut: ['card', [6.403, 0.39, 0.03], [6.896, 0.52, 0.072], [7.516, 0.42, 0.207], [8.037, 0.48, 0.057], [8.613, 0.55, 0.061]],
    blow: ['card', [9.261, 0.27, 0.035], [9.632, 0.37, 0.057], [10.102, 0.35, 0.107], [10.551, 0.37, 0.095], [11.021, 0.23, 0.039], [11.348, 0.38, 0.114], [11.823, 0.59, 0.215]],
    fall: ['card', [12.517, 0.7, 0.259], [13.314, 0.43, 0.14], [13.841, 0.27, 0.042], [14.212, 0.69, 0.348], [15.002, 0.61, 0.044]],
    shot: ['sharp', [0.25, 0.84, 0.01], [1.193, 0.8, 0.018]],
    pop: ['sharp', [2.097, 0.23, 0.009], [2.431, 0.24, 0.01]],
    blade: ['sharp', [2.773, 0.89, 0.302]],
    lash: ['sharp', [3.76, 0.33, 0.096], [4.189, 0.32, 0.095], [4.613, 0.34, 0.111], [5.056, 0.28, 0.053], [5.436, 0.26, 0.068], [5.791, 0.33, 0.116]],
    rod: ['sharp', [6.225, 0.16, 0.054], [6.488, 0.15, 0.065], [6.74, 0.16, 0.057], [7, 0.27, 0.087], [7.371, 0.32, 0.109]],
    glass: ['sharp', [7.786, 0.96, 0.012], [8.851, 0.97, 0.013], [9.919, 1.11, 0.013]],
    crash: ['sharp', [11.125, 0.73, 0.012]],
    slam: ['sharp', [11.958, 0.43, 0.004]],
    iron: ['sharp', [12.492, 1.11, 0.434], [13.701, 1.09, 0.029]],
    clank: ['sharp', [14.887, 0.37, 0.012], [15.359, 0.33, 0.003]],
    anvil: ['sharp', [15.784, 0.39, 0.006], [16.272, 0.41, 0.006], [16.78, 0.29, 0.006], [17.173, 0.38, 0.006]],
    nail: ['sharp', [17.651, 0.21, 0.006], [17.965, 0.2, 0.006], [18.262, 0.19, 0.006], [18.555, 0.19, 0.006]],
    sword: ['sharp', [18.849, 0.54, 0.12], [19.494, 0.81, 0.12]],
    tear: ['sharp', [20.404, 0.62, 0.12], [21.12, 0.68, 0.12], [21.902, 0.64, 0.12]],
    crumple: ['sharp', [22.638, 0.96, 0.12], [23.699, 1.25, 0.12]],
    knock: ['props', [0.25, 0.27, 0.023], [0.615, 0.31, 0.027], [1.023, 0.67, 0.018], [1.791, 0.28, 0.01], [2.166, 0.29, 0.013], [2.56, 0.63, 0.011]],
    ring: ['props', [3.288, 3.35, 0.02], [6.743, 3.44, 0.02]],
    bell: ['props', [10.282, 8.24, 0.26]],
    chime: ['props', [18.621, 0.77, 0.004], [19.496, 0.77, 0.012], [20.367, 0.78, 0.014]],
    splash: ['props', [21.242, 0.98, 0.197], [22.322, 0.9, 0.092], [23.322, 1.08, 0.189]],
    thunder: ['thunder', [0.15, 8.38, 0], [8.633, 8.07, 0]],
  };
  const LONG = { candle: 1, hearth: 1, blaze: 1, rain: 1 }, KEEP = ['step', 'paper', 'card', 'sheet']; // one long recording each, for the background; and the files that every scene needs

  /* ---------- reading the files ---------- */
  const RATE = { sharp: 44100 }; // samples a second. 32000 is enough for paper and fire, and a third less to hold than 48000; a whip, glass and steel need all their highs
  function zero(b) { // a file of takes starts with a click. All seconds are counted from it, because every decoder puts its own bit of silence in front
    const x = b.getChannelData(0), n = Math.min(x.length, Math.round(0.25 * b.sampleRate)); let top = 0, i = 0; for (let j = 0; j < n; j++) top = Math.max(top, Math.abs(x[j])); while (i < n && Math.abs(x[i]) < top / 2) i++; return i / b.sampleRate;
  }
  function library(ctx, ready = () => {}) { // the files, read one at a time in the order they are asked for. One that cannot be read is left out: its noises are simply not heard
    const have = new Map(), tries = new Map(); let queue = [], busy = false, done = null;
    const decode = (n, data) => new Promise((yes, no) => { let c = ctx; try { c = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, RATE[n] || 32000); } catch { /* an old browser: at the rate of the loudspeaker then */ } c.decodeAudioData(data, yes, no)?.catch(no); });
    const due = n => { const [k, at] = tries.get(n) || [0, 0]; return !have.has(n) && k < 4 && (!k || performance.now() - at > k * 8000); };
    async function read() {
      for (let n; (n = queue.find(due));) {
        try { const r = await fetch(`snd/${n}.mp3`, { signal: AbortSignal.timeout?.(90000) }); if (!r.ok) throw 0; const b = await decode(n, await r.arrayBuffer()); have.set(n, { b, zero: LONG[n] ? 0 : zero(b) }); tries.delete(n); } catch { tries.set(n, [(tries.get(n)?.[0] || 0) + 1, performance.now()]); }
        if (have.has(n)) ready(n);
      }
    }
    return {
      get: n => have.get(n),
      want(list) { queue = [...new Set(list)]; for (const n of have.keys()) if (!KEEP.includes(n) && !queue.includes(n)) have.delete(n); if (!busy) { busy = true; done = read().finally(() => { busy = false; }); } return done; }, // the big ones are let go when the scene has no use for them
    };
  }
  KT.Paper = { TAKES, LONG, KEEP, wind, library };
})();
