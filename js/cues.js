/* What happens on stage. One cue per scene: the set, the light, who stands where, and what they do.
   Times are in seconds. x, z and size are stage units; `face: -1` turns a puppet to the left.
   A pose lists only the joints that differ from rest (see REST in puppets.js). */
(() => {
  const KT = (window.KT ||= {});
  const GOLD = [1, 0.72, 0.34], DAY = [1, 0.97, 0.9], STAR = [0.84, 0.91, 1];

  KT.CUES = {
    d3h: {
      set: 'garden', length: 6.8, cam: { from: [0.2, 4.2, 1], to: [0.5, 4.7, 1.24], over: [0.6, 5.2] }, phoneX: 0.35,
      amb: [0.75, 0.82, 1, 0.085],
      lights: [{ at: [4.7, 4.9, -5.0], reach: 3.6, k: 1.75, color: GOLD, flicker: 0.07 }, { at: [-0.1, 5.6, -2.3], reach: 3.3, k: 1.75, color: GOLD, flicker: 0.07, fade: [[4.7, 1], [6.2, 0.62]] }, { at: [-9, 10, 5], reach: 11, k: 0.34, color: [0.72, 0.82, 1] }],
      book: ['“How red the whitebeam berries are!” (VIII.4)', 'Fyodor’s “pendent Adam’s apple, his hooked nose, his lips that smiled in greedy expectation, were all brightly lighted up by the slanting lamplight”. (VIII.4)', 'His striped silk dressing-gown with the cord round the waist, the red bandage and the red screen. (VIII.4)'],
      ours: 'The pestle is drawn larger than its “six inches”, so you can see it. The shutters and the lamp’s shape are invented.',
      cast: [
        { who: 'fyodorGown', hand: 'handB', x: 3.35, y: 1.22, z: -4.35, size: 1.28, face: -1, play: [[0, { torso: 0, head: 4, armF: 20, foreF: 60, armB: 10, foreB: 40, x: -34 }], [0.5, { torso: 0, head: 4, armF: 20, foreF: 60, armB: 10, foreB: 40, x: -34 }], [1.8, { torso: -40, head: 34, armF: 52, foreF: 18, armB: 74, foreB: 26, x: 6 }], [2.5, { torso: -44, head: 48, armF: 50, foreF: 20, armB: 88, foreB: 62, handB: 30, x: 8 }], [3.1, { torso: -44, head: 34, armF: 50, foreF: 20, armB: 88, foreB: 22, handB: -10, x: 8 }], [3.8, { torso: -48, head: 50, armF: 54, foreF: 18, armB: 92, foreB: 60, handB: 30, x: 12 }], [4.6, { torso: -52, head: 52, armF: 54, foreF: 18, armB: 96, foreB: 34, x: 24 }]] },
        { who: 'dmitriNight', x: -3.35, y: -1.7, z: -1.55, size: 1.8, play: [[0, { torso: -3, head: -3, armF: -16, foreF: 38, handF: 0, armB: 16, foreB: 40 }], [2.8, { torso: -5, head: -3, armF: -16, foreF: 38, armB: 16, foreB: 40 }], [3.5, { torso: -2, head: 0, armF: -34, foreF: 58, armB: 20, foreB: 52 }], [4.4, { torso: -9, head: 3, armF: 34, foreF: 104, handF: -14, armB: 26, foreB: 60 }]] },
      ],
    },
    d3m: {
      set: 'cana', length: 7.4, cam: { from: [0, 4.4, 0.93], to: [0.1, 4.3, 1.02], over: [2.6, 6.8] }, phoneX: 0.4,
      amb: [0.84, 0.91, 1, 0.15],
      lights: [{ at: [7.0, 1.9, -4.7], reach: 2.3, k: 1.3, color: GOLD, flicker: 0.06 }, { at: [-2, 15, 5], reach: 17, k: 0.95, color: STAR }, { at: [1.9, 3.4, -2.0], reach: 2.2, k: 1.25, color: [1, 0.93, 0.76], fade: [[3.2, 0], [5.8, 1]] }],
      book: ['“The Milky Way ran in two pale streams from the zenith to the horizon … The white towers and golden domes of the cathedral gleamed out against the sapphire sky.” (VII.4)', '“The gorgeous autumn flowers, in the beds round the house, were slumbering till morning.” (VII.4)', '“There seemed to be threads from all those innumerable worlds of God, linking his soul to them.” (VII.4)'],
      ours: 'The number of domes, and the lectern in the open doorway.',
      stars: true, threads: [3.4, 6.6],
      cast: [
        { who: 'alyosha', x: 4.3, y: 0.3, z: -2.9, size: 1.12, face: -1, play: [[0, { x: 0 }], [0.5, { x: 40, y: 3, skU: 10, skL: -12, armF: 18, armB: -14 }], [1.0, { x: 86, skU: -4, skL: -4, armF: -10, armB: 16 }], [1.5, { x: 130, y: 3, skU: 10, skL: -12, armF: 18, armB: -14 }], [2.0, { x: 170, armF: 8, armB: 0 }], [3.0, { x: 172, torso: 12, head: 30, armF: 24, foreF: 10, armB: 34, foreB: 8 }], [4.1, { x: 172, torso: 12, head: 30, armF: 32, foreF: 10, armB: 44, foreB: 8 }], [4.8, { x: 182, y: -62, torso: -46, head: 10, skU: 18, skL: -96, armF: 118, foreF: 8, armB: 130, foreB: 6 }], [5.5, { x: 196, y: -152, torso: -98, head: 14, skU: -84, skL: -7, armF: 128, foreF: 64, handF: 10, armB: 196, foreB: -14 }]] },
      ],
    },
  };
  KT.PLATES = ['d3h', 'd3m'];
})();
