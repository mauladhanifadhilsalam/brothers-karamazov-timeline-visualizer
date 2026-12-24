/* What happens on stage. One cue per scene: the set, the light, who stands where, and what they do.
   Times are in seconds. x, z and size are stage units; `face: -1` turns a puppet to the left.
   A pose lists only the joints that differ from rest (see REST in puppets.js). */
(() => {
  const KT = (window.KT ||= {});
  const GOLD = [1, 0.72, 0.34], DAY = [1, 0.97, 0.9], STAR = [0.84, 0.91, 1];

  KT.CUES = {
    d1c: {
      set: 'cell', length: 6.6, cam: { from: [0.1, 4.1, 1], to: [0.5, 3.3, 1.2], over: [1.2, 5.6] }, phoneX: 0.9,
      amb: [1, 0.97, 0.93, 0.25],
      lights: [{ at: [-5.5, 9.5, 3.5], reach: 11, k: 1.35, color: DAY }, { at: [3.9, 4.2, -5.2], reach: 2.3, k: 1.1, color: GOLD, flicker: 0.1 }, { at: [0.6, 3.6, -1.3], reach: 2.3, k: 0.75, color: DAY, fade: [[1.5, 0.25], [4.4, 1]] }],
      book: ['“There were two pots of flowers in the window … Before one huge ancient ikon of the Virgin a lamp was burning.” (II.2)', 'Dmitri comes in “a carefully buttoned frock-coat. He wore black gloves and carried a top-hat … he still had mustaches and no beard.” (II.6)', 'Zosima is “a short, bent, little man”. (II.2)'],
      ours: 'Ivan’s face, the rug and where people stand. The coat colours only match each character’s string.',
      line: 'The elder gets up, goes to Dmitri, and bows down at his feet until his forehead touches the floor. Nobody understands it.',
      cast: [
        { who: 'ivan', x: -6.75, z: -4.1, size: 1.12, play: [[0, { armF: 14, foreF: 74, armB: 18, foreB: 82, head: 0 }], [3.6, { armF: 14, foreF: 74, armB: 18, foreB: 82, head: 0 }], [4.6, { armF: 14, foreF: 74, armB: 18, foreB: 82, head: -10, torso: -3 }]] },
        { who: 'fyodor', x: -4.55, z: -2.7, size: 1.2, play: [[0, { armF: 62, foreF: 62, handF: 20, armB: 84, foreB: 34, torso: 6, head: 8 }], [0.7, { armF: 80, foreF: 30, handF: -10, armB: 60, foreB: 70, torso: 3, head: 2 }], [1.5, { armF: 56, foreF: 70, handF: 20, armB: 92, foreB: 24, torso: 7, head: 8 }], [2.6, { armF: 30, foreF: 66, armB: 44, foreB: 60, torso: -2, head: -4 }], [4.8, { armF: 26, foreF: 74, handF: 26, armB: 38, foreB: 74, torso: -10, head: -8 }]] },
        { who: 'dmitriHat', x: -1.15, z: -3.0, size: 1.22, play: [[0, { armF: 16, foreF: 20, armB: 26, foreB: 26, head: 2, torso: 2 }], [4.5, { armF: 14, foreF: 22, armB: 26, foreB: 26, head: -14 }], [5.7, { armF: 52, foreF: 118, handF: 20, armB: 8, foreB: 30, head: -20, torso: 9, x: -26, thF: 14, shF: -6, thB: -12 }]] },
        { who: 'zosima', x: 3.35, z: -2.85, size: 1.22, face: -1, play: [[0, { torso: -8, head: 4, armF: 14, foreF: 26, armB: 10, foreB: 22 }], [0.9, { torso: -10, head: 2, armF: 14, foreF: 26, armB: 10, foreB: 22 }], [1.4, { x: 38, y: 4, torso: -13, skU: 9, skL: -9, armF: 24, foreF: 24, armB: 4, foreB: 28 }], [1.9, { x: 74, torso: -12, armF: 20, foreF: 24, armB: 16, foreB: 24 }], [2.9, { x: 78, y: -70, torso: -20, head: -10, skU: 62, skL: -152, armF: 34, foreF: 30, armB: 28, foreB: 30 }], [3.3, { x: 78, y: -72, torso: -20, head: -10, skU: 62, skL: -152, armF: 34, foreF: 30, armB: 28, foreB: 30 }], [4.6, { x: 66, y: -72, torso: -103, head: -8, skU: 40, skL: -130, armF: 78, foreF: 96, armB: 70, foreB: 100 }]] },
        { who: 'alyosha', x: 6.5, z: -3.5, size: 1.2, face: -1, play: [[0, { armF: 6, foreF: 60, armB: 4, foreB: 66, head: -4 }], [1.2, { armF: 8, foreF: 56, armB: 4, foreB: 66, head: -4 }], [2.1, { x: 58, torso: -14, armF: 66, foreF: 14, armB: 76, foreB: 10, head: 4, skU: 7, skL: -9 }], [3.4, { x: 60, torso: -20, armF: 58, foreF: 10, armB: 66, foreB: 8, head: -8, skU: 7, skL: -9 }], [5.2, { x: 52, torso: -2, armF: 52, foreF: 74, handF: 24, armB: 62, foreB: 66, handB: 24, head: -10, skU: 4, skL: -5 }]] },
      ],
    },
    d3h: {
      set: 'garden', length: 6.8, cam: { from: [0.2, 4.2, 1], to: [0.5, 4.7, 1.24], over: [0.6, 5.2] }, phoneX: 0.35,
      amb: [0.75, 0.82, 1, 0.085],
      lights: [{ at: [4.7, 4.9, -5.0], reach: 3.6, k: 1.75, color: GOLD, flicker: 0.07 }, { at: [-0.1, 5.6, -2.3], reach: 3.3, k: 1.75, color: GOLD, flicker: 0.07, fade: [[4.7, 1], [6.2, 0.62]] }, { at: [-9, 10, 5], reach: 11, k: 0.34, color: [0.72, 0.82, 1] }],
      book: ['“How red the whitebeam berries are!” (VIII.4)', 'Fyodor’s “pendent Adam’s apple, his hooked nose, his lips that smiled in greedy expectation, were all brightly lighted up by the slanting lamplight”. (VIII.4)', 'His striped silk dressing-gown with the cord round the waist, the red bandage and the red screen. (VIII.4)'],
      ours: 'The pestle is drawn larger than its “six inches”, so you can see it. The shutters and the lamp’s shape are invented.',
      line: 'The old man leans out into the dark, calling for Grushenka. A few steps away Dmitri pulls the pestle from his pocket, and here the narrator cuts away.',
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
      line: 'Under the stars Alyosha throws himself down on the earth and kisses it, weeping. “There seemed to be threads” from the stars, Dostoevsky writes, “linking his soul to them.”',
      stars: true, threads: [3.4, 6.6],
      cast: [
        { who: 'alyosha', x: 4.3, y: 0.3, z: -2.9, size: 1.12, face: -1, play: [[0, { x: 0 }], [0.5, { x: 40, y: 3, skU: 10, skL: -12, armF: 18, armB: -14 }], [1.0, { x: 86, skU: -4, skL: -4, armF: -10, armB: 16 }], [1.5, { x: 130, y: 3, skU: 10, skL: -12, armF: 18, armB: -14 }], [2.0, { x: 170, armF: 8, armB: 0 }], [3.0, { x: 172, torso: 12, head: 30, armF: 24, foreF: 10, armB: 34, foreB: 8 }], [4.1, { x: 172, torso: 12, head: 30, armF: 32, foreF: 10, armB: 44, foreB: 8 }], [4.8, { x: 182, y: -62, torso: -46, head: 10, skU: 18, skL: -96, armF: 118, foreF: 8, armB: 130, foreB: 6 }], [5.5, { x: 196, y: -152, torso: -98, head: 14, skU: -84, skL: -7, armF: 128, foreF: 64, handF: 10, armB: 196, foreB: -14 }]] },
      ],
    },
  };
  KT.PLATES = ['d1c', 'd3h', 'd3m'];
})();
