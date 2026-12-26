/* Day 3 and the night at Mokroye. See cues.js for what a cue holds, poses.js for the shorthand. */
(() => {
  const KT = (window.KT ||= {});
  const { P, A, walk, deep, drive, L, HUES: { GOLD, DAY, COLD, DAWN, DUSK, SNOWY } } = KT;
  const cam = (x0, y0, z0, x1 = x0, y1 = y0, z1 = z0, a = 0.8, b = 5) => ({ from: [x0, y0, z0], to: [x1, y1, z1], over: [a, b] });

  Object.assign(KT.CUES, {
    d3a: {
      set: 'yard', length: 8.2, cam: cam(-0.4, 4.1, 1, 1.0, 3.7, 1.1, 1, 6), phonePan: [[0, -3.4], [1.4, -3.0], [2.4, 0.2], [6.2, 0.6], [8.2, 3.2]],
      amb: [...DAWN, 0.2], lights: [L.side(1.25, DAWN, [9, 8, 3], 13), L.fill(0.55, DAY, [-6, 7, 5], 11), L.lamp([-0.4, 4.2, -1.2], 0.7, 3.2, { color: DAY, flicker: 0 })],
      book: ['“The whole household came out to take leave”. (V.7)', '“When he had seated himself in the carriage, Smerdyakov jumped up to arrange the rug.” (V.7)', '“‘It’s always worth while speaking to a clever man,’” he answers, “looking significantly at Ivan”. (V.7)'],
      ours: 'The porch, the gate and the shape of the carriage.',
      line: 'Ivan lets slip that he is going to Chermashnya after all. The valet, tucking in the rug, says it is always worth while speaking to a clever man.',
      moves: drive([[6.0, 0], [8.2, 2.9]], [0.71, 0.58]),
      cast: [
        A('fyodor', -5.9, -4.3, { y: 0.98, size: 1.08 }, [0, 'stand'], [0.8, 'wave', { head: 6 }], [1.3, 'wave', { foreF: 20, head: 6 }], [1.8, 'wave', { foreF: 60, head: 8 }], [2.6, 'talk'], [5.2, 'stand'], [6.4, 'wave', { foreF: 24, head: 8 }], [7.0, 'wave', { foreF: 62 }], [7.6, 'wave', { foreF: 24, head: 8 }], [8.2, 'wave', { foreF: 60, head: 8 }]),
        A('grigory', -3.55, -5.2, { size: 1.06 }, [0, 'stand', { head: -6 }], [0.9, 'bowed', { torso: -40 }], [1.9, 'stand', { head: -6 }], [6.4, 'stand'], [7.2, 'bowed', { torso: -40 }], [8.2, 'bowed', { torso: -34 }]),
        A('marfa', -2.35, -5.4, { size: 1.02, hand: 'handB' }, [0, 'folded'], [1.1, 'bowed'], [2.0, 'folded'], [6.4, 'folded'], [7.4, 'wave'], [8.2, 'wave', { foreF: 20 }]),
        A('ivan', -1.15, -2.6, { size: 1.08, ride: 'coach' }, [0, 'stand', { turn: -1 }], [0.7, 'stand', { turn: -1, head: -8 }], [0.9, 'stand', { turn: 1 }], [1.3, 'stand', { x: 60, y: 30, thF: 70, shF: -66, torso: -8 }], [1.7, 'stand', { x: 118, y: 74, z: -0.8, torso: -10 }], [2.1, 'sit', { x: 130, y: -36, z: -0.8 }], [3.2, 'sit', { x: 130, y: -36, z: -0.8, head: -10 }], [4.0, 'sit', 'talk', { x: 130, y: -36, z: -0.8, torso: -4, head: 4 }], [4.9, 'sit', { x: 130, y: -36, z: -0.8, torso: 6, head: 16 }], [6.0, 'sit', { x: 130, y: -36, z: -0.8, torso: 5, head: 2 }], [8.2, 'sit', { x: 130, y: -36, z: -0.8, torso: 8, head: -10 }]),
        A('smerdyakov', -1.75, -2.45, { size: 1.16 }, [0, 'stand', { x: -90 }], [2.2, 'stand', { x: -90 }], [2.6, 'walkA', { x: -20 }], [3.0, 'bowed', { x: 34, armF: 78, foreF: 10, armB: 70, foreB: 14 }], [3.8, 'bowed', { x: 36, armF: 84, foreF: 2, armB: 66, foreB: 20 }], [4.5, 'behind', { x: 20, head: 2 }], [5.3, 'behind', { x: 20, torso: -9, head: 9 }], [8.2, 'behind', { x: 20, torso: -10, head: 5 }]),
        A('coachman', 2.72, -3.3, { size: 1.0, ride: 'coach' }, [0, 'sit', { y: -38, head: -12 }], [5.2, 'sit', { y: -38, head: 0 }], [5.6, 'sit', { y: -38, armF: 140, foreF: 40 }], [5.9, 'sit', { y: -38, armF: 74, foreF: 14, torso: -8 }], [8.2, 'sit', { y: -38, armF: 74, foreF: 26 }]),
      ],
    },
    d3b: {
      set: 'cellar', length: 5.8, cam: cam(-0.6, 4.2, 1, -0.3, 3.8, 1.1, 0.6, 4), phonePan: [[0, -3], [1.2, -3], [2.6, 0.6]],
      amb: [...GOLD, 0.1], lights: [L.lamp([-6, 8.4, -3], 2.1, 6.5, { flicker: 0.03 }), L.lamp([-3.4, 5.4, -2.6], 1.4, 3.8, { fade: [[2.6, 0.2], [4.6, 1]] }), L.fill(1.25, COLD, [2.6, 5, 3], 7.5)],
      book: ['“Smerdyakov went to the cellar for something and fell down from the top of the steps.” (V.7)', 'Marfa “heard his scream—the strange, peculiar scream, long familiar to her”. (V.7)'],
      ours: 'The barrels, the bottles and the lantern. She “was in the yard” when she heard him; the stage brings her to the stairs.',
      line: 'The valet drops down the cellar steps in a fit. By nightfall the house has nobody left to guard it.',
      cast: [
        A('marfa', -6.6, -4.75, { y: 4.3, size: 0.98, hand: 'handB' }, [0, 'stand', { x: -260 }], [2.9, 'stand', { x: -260 }], [4.0, 'walkA', { x: 100, armB: 70, foreB: 40 }], [4.8, 'recoil', { x: 130, armB: 84, foreB: 34, torso: -8, head: -18 }]),
        A('smerdyakov', -4.35, -4.6, { y: 3.8, size: 1.02, still: true }, [0, 'stand', { armF: 20 }], [0.7, 'walkA', { x: 42, y: -24 }], [1.05, 'recoil', { x: 84, y: -50, lean: -8, head: 34, torso: 20 }], [1.45, { x: 180, y: -100, lean: -70, armF: 150, foreF: 30, armB: 120, thF: 40, shF: -70, thB: -20, shB: -60, head: 30 }], [1.9, { x: 360, y: -250, lean: -200, armF: 110, armB: 170, thF: 60, shF: -50, thB: 10, shB: -80 }], [2.4, { x: 560, y: -522, lean: -278, armF: 60, foreF: 80, armB: 140, foreB: 20, thF: 50, shF: -70, thB: 10, shB: -30 }], ...[2.7, 2.95, 3.2, 3.45, 3.7, 3.95].map((t, i) => [t, { x: 566, y: -534 + (i % 2) * 7, lean: -274, armF: 40 + (i % 2) * 34, foreF: 110, armB: 150 - (i % 2) * 30, foreB: 30, thF: 44 + (i % 2) * 16, shF: -78, thB: 8, shB: -20 - (i % 2) * 34, torso: (i % 2) * 12, head: 12 - (i % 2) * 22 }]), [4.6, { x: 566, y: -536, lean: -274, armF: 34, foreF: 84, armB: 158, foreB: 24, thF: 30, shF: -50, thB: 6, shB: -14, head: 6 }]),
      ],
    },
    d3c: {
      set: 'vigil', length: 6.4, cam: cam(0, 4.1, 1, 0.2, 4.0, 1.07, 0.6, 4), phonePan: [[0, 0.6], [3.8, 0.6], [5.6, -3.4]],
      amb: L.room, lights: [L.side(1.5, DAY, [-7, 8.5, 0.5], 10), L.lamp([7.0, 4.4, -3.6], 1.0, 3.2), L.fill(0.7, DAY, [4, 8, 6], 10)],
      book: ['“The dead man’s face was covered with black gauze. In his hands was put an ikon of the Saviour.” (VII.1)', '“Holding his hands aloft, Father Ferapont suddenly roared: ‘Casting out I cast out!’” (VII.1)', 'Father Païssy reads the Gospel over the coffin. (VII.1)'],
      ours: 'The monks holding their noses. The book says it more politely.',
      line: 'They expected a miracle; the body begins to smell. Ferapont bursts in to drive out devils, and Alyosha turns away.',
      cast: [
        A('paissy', -4.6, -3.75, { size: 1.14 }, [0, 'stand', { head: -16, armF: 40, foreF: 40, armB: 36, foreB: 44 }], [2.2, 'stand', { head: -16, armF: 40, foreF: 40, armB: 36, foreB: 44 }], [3.2, 'stand', { head: 6, armF: 40, foreF: 40, armB: 66, foreB: 20 }]),
        A('ferapont', 0.7, -2.5, { size: 1.26, face: 1 }, [0, 'stand', { x: -330 }], [0.8, 'walkA', { x: -240, armF: 60 }], [1.4, 'walkB', { x: -140, armF: 90, armB: 100 }], [2.1, 'rejoice', { x: 0 }], [2.8, 'rejoice', { torso: 10, head: 20, armF: 158, armB: 170 }], [3.6, 'raise', { armF: 120, armB: 60, foreB: 60, torso: -6 }], [4.4, 'raise', { armF: 164, armB: 60, foreB: 60 }], [5.3, 'rejoice', { torso: 8, head: 18, armF: 152, armB: 168 }]),
        A('monk', 4.15, -3.2, { size: 1.18, face: -1 }, [0, 'stand', { head: -8 }], [1.0, 'stand', { armF: 62, foreF: 116, head: -8 }], [2.4, 'recoil', { armF: 62, foreF: 116, x: -20 }], [4, 'stand', { armF: 62, foreF: 116, x: -24, torso: 6, head: 2 }]),
        A('monkYoung', 5.75, -3.7, { size: 1.18, face: -1 }, [0, 'pray'], [1.8, 'pray'], [2.8, 'stand', { armF: 64, foreF: 118, armB: 40, foreB: 60, torso: 9 }]),
        A('alyosha', -3.35, -1.35, { size: 1.24, face: -1 }, [0, 'stand', { head: -10 }], [2.6, 'stand', { head: -10 }], [3.4, 'headInHands', { torso: -12 }], [4.1, 'headInHands', 'walkA', { armF: 58, armB: 54, foreF: 118, foreB: 122, x: 90, torso: -14 }], [4.8, 'headInHands', { x: 180, skU: -4, skL: -4 }], [5.6, 'headInHands', { x: 246, skU: 5, skL: -6 }]),
      ],
    },
    d3d: {
      set: 'street', with: { time: 'dusk' }, length: 6.2, cam: cam(-0.4, 4.2, 1, 0.8, 4.0, 1.1, 0.4, 4.4), phonePan: [[0, -2.6], [3.4, 1.8]],
      amb: [...DUSK, 0.16], lights: [L.lamp([-5.4, 5.6, -2.6], 1.3, 4.6), L.side(0.95, DUSK, [-7, 5, 3], 12), L.lamp([6.6, 5.2, -4.4], 0.8, 3), L.fill(0.35, COLD, [6, 9, 5], 12)],
      book: ['“She said good-by to him at the gate, making him promise to come at twelve o’clock to take her home again.” (VIII.3)', 'Samsonov’s was “a very large and gloomy old house of two stories”. (VIII.1)'],
      ours: 'The town. My house has a third row of windows; the book counts two stories.',
      line: 'To be rid of him, Grushenka has Dmitri walk her to old Samsonov’s, and says good-bye at the gate. She will not stay there.',
      cast: [
        A('dmitri', -4.6, -3.15, { size: 1.2 }, ...walk(0, 3.0, 0, 420, { armF: 44, foreF: 62 }), [3.6, 'stand', { x: 420 }], [4.3, 'plead', { x: 424, armB: 30 }], [5.4, 'heart', { x: 420, head: -10, torso: -8 }]),
        A('grushenkaLace', -3.3, -3.0, { size: 1.14 }, ...walk(0, 3.0, 0, 440, { armB: -10, foreB: 40 }), [3.7, 'stand', { x: 440 }], [4.8, 'walkA', { x: 510 }], [5.6, 'stand', { x: 560, armF: 74, foreF: 40, head: 8 }]),
      ],
    },
    d3e: {
      set: 'parlour', length: 6.6, cam: cam(0.2, 4.0, 1, 0.3, 3.4, 1.2, 0.8, 5), phoneX: 0.8,
      amb: [...GOLD, 0.13], lights: [L.lamp([5.4, 3.8, -1.8], 1.9, 6.4), L.lamp([1.0, 5.6, -0.6], 1.6, 5.0, { flicker: 0.03 }), L.fill(0.4, DAY, [-6, 7, 4], 9)],
      book: ['“She suddenly skipped forward and jumped, laughing, on his knee, like a nestling kitten, with her right arm about his neck.” (VII.3)', '“The big, hard, clumsy sofa, with a mahogany back”. (VII.3)', 'She wears black silk, and a lace fichu on her head. (VII.3)'],
      ours: 'The onion on the table. In the book it is only in the story she tells.',
      line: 'Grushenka jumps on Alyosha’s knee to seduce him, hears that his elder is dead, and slips off, ashamed. He calls her his sister. Rakitin, in the corner, has already been paid.',
      cast: [
        A('rakitin', -5.6, -3.4, { size: 1.18 }, [0, 'folded', { head: 2 }], [3.2, 'folded', { torso: 6, head: 6 }], [4.4, 'talk', { torso: 8, head: 8 }], [5.4, 'folded', { torso: 4, head: -4 }]),
        A('alyosha', -0.35, -4.2, { size: 1.14 }, [0, 'sit', { head: -14 }], [1.6, 'sit', { head: -14 }], [2.1, 'sit', { torso: 7, head: -4, armF: 14 }], [3.8, 'sit', { torso: 7, head: -2, armF: 14 }], [5.0, 'sit', { torso: -6, head: -4, armF: 58, foreF: 26 }], [6.0, 'sit', { torso: -9, head: -6, armF: 64, foreF: 22 }]),
        A('grushenkaLace', 1.85, -4.05, { size: 1.08, face: -1 }, [0, 'stand', { x: -140 }], [0.6, 'walkA', { x: -100 }], [1.2, 'walkB', { x: -20, y: 18 }], [1.7, 'sit', { x: 62, y: -52, armF: 84, foreF: 30, armB: 30, foreB: 40, head: 6 }], [2.5, 'sit', { x: 62, y: -56, armF: 86, foreF: 44, head: 12, torso: -6 }], [3.2, 'sit', { x: 62, y: -56, armF: 80, foreF: 40, head: 10 }], [3.8, 'recoil', { x: 10, y: -10, skU: 20, skL: -24 }], [4.4, 'sit', { x: -26, y: -92, armF: 44, foreF: 128, head: -10 }], [5.2, 'sit', 'hideFace', { x: -26, y: -92, armF: 60, foreF: 122, armB: 50, foreB: 60 }], [6.2, 'sit', { x: -22, y: -92, armF: 50, foreF: 44, armB: 40, foreB: 116, head: -16, torso: -12 }]),
      ],
    },
    d3f: {
      set: 'lodgeYard', length: 9.4, cam: cam(-1.1, 4.5, 1.02, 0.6, 4.3, 1.08, 3.6, 7.6), phonePan: [[0, -4.6], [3.2, -4.4], [4.8, -2.6], [6.6, 1.0], [9.4, 3.4]],
      amb: L.night, lights: [L.lamp([-6.8, 6.6, -4.4], 1.9, 3.6, { fade: [[3.4, 1], [3.9, 0.25]] }), L.lamp([1.4, 3.6, -1.4], 1.8, 5.2), L.fill(0.65, COLD, [-3, 10, 5], 12)],
      book: ['“Grushenka’s bedroom window was suddenly opened and she called in a ringing voice after Alyosha”. (VII.3)', '“A carriage from Mokroe for you, Timofey the driver, with three horses, they are just putting in fresh horses”. (VII.3)', '“The window was shut with a slam.” (VII.3)'],
      ours: 'Her window is upstairs here, so that she can be seen. The book leaves her at the window; that she drove off with Timofey we hear from others.',
      line: 'Her officer has sent for her. Leaving, she calls from the window: let Mitya remember for ever that she loved him one hour.',
      moves: { ...drive([[7.4, 0], [9.4, 3.0]], [0.71, 0.58]), horseB: [[7.4, {}], [9.4, { x: 3.0 }]], horseC: [[7.4, {}], [9.4, { x: 3.0 }]] },
      cast: [
        A('grushenkaLace', -7.55, -5.55, { y: 2.55, size: 1.12, still: true, on: [0, 3.95] }, [0, 'stand', { x: -40, head: -4 }], [0.7, 'talk', { x: 10, torso: -10 }], [1.3, 'wave', { x: 14, armF: 70, foreF: 96, torso: -14 }], [1.8, 'wave', { x: 14, armF: 70, foreF: 66, torso: -14 }], [2.3, 'wave', { x: 14, armF: 70, foreF: 100, torso: -14, head: 4 }], [3.0, 'heart', { x: 14, torso: -14, head: -4 }], [3.3, 'heart', { x: 0, torso: 4 }], [3.9, 'stand', { x: -170 }]),
        A('alyosha', -2.0, -2.5, { size: 1.18, face: -1 }, [0, 'stand', { x: -60, head: -6 }], [1.0, 'stand', { x: -50, head: -6 }], [1.7, 'lookUp', { x: -10 }], [3.3, 'lookUp', { x: -10, armF: 40, foreF: 110 }], [3.6, 'stand', { x: -14, turn: -1, head: -12 }], ...walk(3.7, 6.2, -20, -980, { turn: -1, head: -14 }, 0.36)),
        A('rakitin', -0.35, -2.2, { size: 1.2 }, [0, 'stand', { x: -30 }], [1.0, 'walkA', { x: 0 }], [1.7, 'folded', { x: 14, head: 8 }], [3.0, 'folded', { x: 16, torso: 6, head: 12 }], ...walk(3.4, 5.8, 16, 860, { head: -4 }, 0.36)),
        A('grushenka', -4.55, -6.0, { size: 1.12, ride: 'coach', on: [3.95, 99] }, [0, 'stand', { y: 40 }], [4.3, 'stand', { y: 40 }], [4.8, 'walkA', { x: 10, y: 34, z: 1.6 }], [5.2, 'walkB', { x: 80, y: 0, z: 2.6 }], ...walk(5.3, 6.3, 100, 480, { z: 2.9, torso: -8, armF: 30, foreF: 70 }, 0.25), [6.55, 'stand', { x: 500, y: 34, z: 2.9, thF: 70, shF: -60, skU: 24, skL: -40, torso: -12 }], [6.9, 'stand', { x: 520, y: 84, z: 2.15 }], [7.3, 'sit', { x: 498, y: -62, z: 2.15, turn: 1 }], [7.9, 'sit', { x: 498, y: -62, z: 2.15, turn: 1, armF: 30, foreF: 118 }], [9.4, 'sit', { x: 498, y: -62, z: 2.15, turn: 1, armF: 30, foreF: 118, head: 14, torso: 4 }]),
        A('coachman', 3.42, -3.85, { size: 1.0, ride: 'coach' }, [0, 'sit', { y: -40, head: -12 }], [6.6, 'sit', { y: -40, head: 0 }], [7.0, 'sit', { y: -40, armF: 140, foreF: 40 }], [7.3, 'sit', { y: -40, armF: 74, foreF: 14, torso: -8 }], [9.4, 'sit', { y: -40, armF: 74, foreF: 26 }]),
      ],
    },
    d3g: {
      set: 'salon', length: 6.0, cam: cam(0, 4.2, 1, 0, 3.9, 1.14, 0.6, 4.6), phoneX: 0,
      amb: [...DAY, 0.24], lights: [L.lamp([0, 7.6, -0.8], 1.5, 6.4, { flicker: 0.03 }), L.lamp([0, 1.2, -4.8], 1.1, 3.4), L.side(0.85, DAY, [-7, 7, 4], 11), L.side(0.5, DAY, [7, 7, 4], 10)],
      book: ['“It was a tiny silver ikon on a cord … ‘Let me put it on your neck myself’”. (VIII.3)', '“What do you think of the gold-mines, Dmitri Fyodorovitch?” (VIII.3)'],
      ours: 'The furniture. “Tiny” is enlarged again, for the back row.',
      line: 'He asks Mme Khokhlakova for 3,000 roubles. She hangs a little ikon round his neck and advises him to look for gold.',
      cast: [
        A('khokhlakovaIkon', -1.75, -2.6, { size: 1.14 }, [0, 'talk2', { x: -40 }], [0.9, 'plead', { x: -10, head: 10 }], [1.8, 'talk2', { x: 6, armF: 96, foreF: 10 }], [2.6, 'offer', { x: 22, armF: 104, foreF: -4, armB: 96, foreB: 6, torso: -8 }], [3.7, 'offer', { x: 22, armF: 104, foreF: -4, armB: 96, foreB: 6, torso: -8, head: 6 }], [4.5, 'rejoice', { x: 4, armF: 112, foreF: 20, armB: 142, foreB: 20, head: 14 }], [5.5, 'rejoice', { x: 4, armF: 100, foreF: 16, armB: 150, foreB: 14, head: 12 }]),
        A('dmitri', 1.85, -2.7, { size: 1.2, face: -1 }, [0, 'plead'], [1.4, 'plead', { torso: -12 }], [2.4, 'stand', { torso: 2, head: -6 }], [3.7, 'stand', { torso: 4, head: -10, armF: -8, armB: 12 }], [4.6, 'headInHands', { torso: 6, head: 2 }], [5.6, 'headInHands', { torso: 10, head: 6 }]),
      ],
    },
    d3i: {
      set: 'wall', length: 6.4, cam: cam(0.2, 4.5, 1, 0.1, 3.6, 1.16, 2.6, 5.4), phoneX: 0.1,
      amb: L.night, lights: [L.fill(1.05, COLD, [-5, 11, 4], 12), L.lamp([5.6, 7.5, -4], 1.1, 5.4), L.lamp([0.4, 5.2, -1.4], 0.85, 4.2, { color: DAY, flicker: 0 })],
      book: ['“‘Parricide!’ the old man shouted so that the whole neighborhood could hear”. (VIII.4)', 'Grigory “had hold of his left leg” while Mitya sat “astride, one leg on one side of the wall and one on the other”. (IX.5)', '“The clean white handkerchief … was instantly soaked with blood.” (VIII.4)'],
      ours: 'The moon’s share of the light, and the pestle’s size.',
      line: 'Grigory catches him by the leg on top of the fence. Dmitri strikes, jumps back down, and tries to wipe away the old man’s blood.',
      cast: [
        { ...A('dmitriFence', 0.95, -3.75, { y: 3.12, size: 1.14, face: -1 }, [0, 'astride', { armF: 30, foreF: 70, armB: 40, foreB: 30, head: -8, torso: 2 }], [1.2, 'astride', { armF: 150, foreF: 60, armB: 50, foreB: 30, head: -20, torso: 8 }], [1.9, 'astride', { armF: 164, foreF: 70, armB: 50, foreB: 30, head: -20, torso: 12 }], [2.2, 'astride', { armF: 62, foreF: 10, armB: 60, foreB: 30, head: -30, torso: -24 }], [3.0, 'astride', { armF: 40, foreF: 20, armB: 60, foreB: 30, head: -34, torso: -16 }], [3.7, { x: 60, y: -120, thF: 50, shF: -60, thB: 20, shB: -50, armF: 40, armB: 60, torso: -10 }], [4.3, 'kneel', { x: 70, y: -368, torso: -20, head: -18, armF: 30, foreF: 20, armB: 70, foreB: 14 }], [5.0, 'kneel', { x: 78, y: -370, torso: -34, head: -18, armF: 20, foreF: 20, armB: 74, foreB: 6 }], [5.6, 'kneel', { x: 78, y: -370, torso: -30, head: -14, armF: 20, foreF: 20, armB: 84, foreB: 14 }], [6.2, 'kneel', { x: 78, y: -370, torso: -36, head: -18, armF: 20, foreF: 20, armB: 72, foreB: 6 }]), when: { held: [4.0, 99], pestle: [0, 3.4] } },
        A('grigory', -1.35, -3.3, { size: 1.18, still: true }, [0, 'stand', { armF: 112, foreF: 14, armB: 124, foreB: 8, head: 26, torso: -4 }], [1.0, 'stand', { armF: 118, foreF: 10, armB: 126, foreB: 6, head: 28, torso: -2, x: 4 }], [2.2, 'stand', { armF: 118, foreF: 10, armB: 126, foreB: 6, head: 24, x: 4 }], [2.6, 'recoil', { torso: 18, head: 24, x: -14, armF: 60, armB: 50 }], [3.4, 'onBack', { x: -40, head: 8 }]),
      ],
    },
    d3j: {
      set: 'bedroom', length: 6.0, cam: cam(0, 4.2, 1, 1.0, 3.2, 1.3, 1.2, 6), phoneX: 0.7,
      amb: [...COLD, 0.07], lights: [L.lamp([0.6, 3.7, -3.0], 2.0, 4.6, { flicker: 0.12 }), L.lamp([1.6, 3.2, -0.4], 1.25, 4.0, { fade: [[0.4, 0.15], [3.6, 1]] }), L.fill(0.35, COLD, [-7, 8, -2], 9)],
      book: ['“Her master was lying on his back, motionless, on the floor.” (IX.2)', '“The candle on the table brightly lighted up the blood and the motionless dead face”. (IX.2)', '“It had been torn open and was empty … a piece of narrow pink ribbon”. (IX.2)'],
      ours: 'The envelope lay “by the bed, behind the screen”; here it lies where you can see it.',
      line: 'This is what Marfa saw through the window. The novel does not show the blow, and neither will this stage until somebody confesses.',
      cast: [
        A('fyodorGown', 0.2, -2.35, { size: 1.2, still: true }, [0, 'onBack', { armF: 58, foreF: 30, armB: -20, head: -8, thF: 14, shF: -24 }]),
      ],
    },
    d3k: {
      set: 'armoury', length: 5.8, cam: cam(0, 4.2, 1, -0.2, 4.0, 1.14, 0.8, 4.4), phonePan: [[0, -2.4], [3, 0.3]],
      amb: [...DAY, 0.16], lights: [L.lamp([6.2, 4.4, -1.6], 1.9, 6.8, { flicker: 0.02 }), L.lamp([0.6, 7.4, -3.6], 1.05, 4.6, { flicker: 0 }), L.side(0.8, DAY, [-6, 7, 4], 9)],
      book: ['“He had them in his right hand, and held them outstretched as if to show them.” (VIII.5)', '“Seeing him with his face all smeared with blood, the young man uttered a cry of surprise.” (VIII.5)', 'He bought “pistols, revolvers, daggers” to “hang them on his wall”. (VIII.3)'],
      ours: 'Perkhotin’s face: the book only tells us he is young.',
      line: 'A few hours ago he pawned his pistols for ten roubles. Now he is back for them, with blood on his face and a fistful of hundred-rouble notes.',
      cast: [
        A('dmitriBlood', -6.0, -2.9, { size: 1.24 }, ...walk(0, 1.8, 0, 260, { armF: 76, foreF: 12 }), [2.4, 'offer', { x: 262, armF: 84, foreF: 6 }], [3.4, 'offer', { x: 264, armF: 80, foreF: 10, armB: 24, foreB: 70, head: -8 }], [4.4, 'offer', { x: 264, armF: 90, foreF: 4, armB: 30, foreB: 40, head: 4, torso: 3 }]),
        A('perkhotin', 2.35, -3.0, { size: 1.2, face: -1 }, [0, 'stand', { x: 40 }], [1.4, 'stand', { x: 40 }], [2.0, 'recoil', { x: 6 }], [3.0, 'recoil', { x: -4, torso: 10 }], [4.4, 'talk2', { x: -4, torso: 6, armB: 50, foreB: 70 }]),
      ],
    },
    d3l: {
      set: 'troika', length: 6, cam: cam(0, 4.1, 1, 0.2, 4.0, 1.06, 0.5, 5), phonePan: [[0, 3.6], [1.2, 3.6], [4.2, -3.2]],
      amb: [...COLD, 0.14], lights: [L.fill(1.3, COLD, [2, 13, 6], 15), L.lamp([-4.2, 5.6, -1.4], 1.3, 4.6, { color: DAY, flicker: 0 }), L.fill(1.3, COLD, [4.6, 5.4, -0.6], 5.2)],
      book: ['“Andrey’s three horses galloped at such a pace that the distance might be covered in an hour and a quarter.” (VIII.6)', '“There were big stars shining in the sky. It was the very night, and perhaps the very hour, in which Alyosha fell on the earth”. (VIII.6)', 'Andrey is “a lanky, red-haired, middle-aged driver”. (VIII.5)'],
      ours: 'The birches, and the hay in the cart.',
      line: 'Three horses at a gallop, twenty versts to Mokroye. “Will Dmitri Fyodorovitch Karamazov go to hell, or not?” he asks the driver.',
      cast: [
        { ...A('dmitriBare', -6.1, -3.3, { y: 1.3, size: 1.12 }, [0, 'sit', { torso: -8 }], [1.4, 'sit', 'plead', { y: -78, torso: -12, armF: 74, foreF: 22, armB: 40 }], [3.0, 'sit', { y: -70, torso: -16, armF: 84, foreF: 10, armB: 60, foreB: 30, head: 10 }], [4.6, 'sit', { y: -70, torso: -8, armF: 80, foreF: 16, head: 26, armB: 60, foreB: 30 }]), jog: { rate: 9, up: 0.1 } },
        { ...A('andreyWhip', -3.55, -3.25, { y: 1.42, size: 1.08 }, [0, 'sit', { armF: 70, foreF: 40, armB: 62, foreB: 14 }], [0.8, 'sit', { armF: 140, foreF: 40, armB: 62, foreB: 14 }], [1.1, 'sit', { armF: 74, foreF: 14, armB: 62, foreB: 14, torso: -8 }], [2.4, 'sit', { armF: 74, foreF: 30, armB: 62, foreB: 14 }], [4.4, 'sit', { armF: 74, foreF: 30, armB: 62, foreB: 14, head: 14, torso: 5 }]), jog: { rate: 9, up: 0.1, phase: 0.3 } },
      ],
    },

    /* ---------- the night at Mokroye ---------- */
    m1: {
      set: 'inn', length: 6.6, cam: cam(-0.4, 4.1, 1, -0.6, 3.7, 1.12, 0.8, 5), phonePan: [[0, 1.8], [2.4, 1.8], [4.4, -2.8]],
      with: { seat: [0.35, -3.1] },
      amb: [...GOLD, 0.15], lights: [L.lamp([-3.1, 3.9, -2.0], 1.9, 5.2), L.lamp([2.6, 6.2, -1.2], 1.05, 5.2, { flicker: 0.03 }), L.fill(0.5, DAY, [4, 8, 6], 10)],
      book: ['The “fat little man, with the pipe” sits on the sofa; his friend looks “extraordinarily tall”. (VIII.7)', 'Grushenka “was sitting sideways to the table in a low chair”. (VIII.7)', 'The landlord pulls out “an unopened pack of cards”: “Here’s my pack unopened!” (VIII.7)'],
      ours: 'Kalganov’s and Vrublevsky’s faces, and how much of the sofa the Pole takes up.',
      line: 'The officer she has waited five years for turns out to be this. The landlord holds up the honest pack; the Poles were playing with their own.',
      cast: [
        A('pole', -5.75, -4.2, { size: 1.22, y: 0.16 }, [0, 'sit', { armF: 50, foreF: 70, torso: 10, head: 8 }], [2.6, 'sit', { armF: 46, foreF: 84, torso: 12, head: 12 }], [4.2, 'sit', { armF: 52, foreF: 78, torso: 4, head: 2 }]),
        A('kalganov', -3.95, -4.5, { size: 1.12, y: 0.1 }, [0, 'sit', { head: -4 }], [3.8, 'sit', { head: -4 }], [4.6, 'sit', { armF: 86, foreF: 10, torso: -4, head: 2 }]),
        A('vrublevsky', -2.6, -4.85, { size: 1.08 }, [0, 'behind', { head: 4 }], [3.6, 'behind', { head: 4 }], [4.8, 'raise', { armF: 116, foreF: 70, armB: 30, foreB: 70, torso: -6 }]),
        A('grushenka', 0.35, -2.85, { size: 1.12, face: -1 }, [0, 'sit', { armF: 40, foreF: 60 }], [2.8, 'sit', { armF: 40, foreF: 60 }], [4.4, 'sit', { torso: 10, head: 6, armF: 40, foreF: 100, armB: 44, foreB: 96 }], [5.8, 'sit', 'hideFace', { armF: 60, foreF: 124, armB: 54, foreB: 122, torso: -10 }]),
        A('trifonCards', 3.2, -4.9, { size: 1.14, face: -1 }, [0, 'stand', { x: -60 }], [2.4, 'stand', { x: -60 }], [3.4, 'raise', { x: 14, armF: 126, foreF: 20 }], [6, 'raise', { x: 14, armF: 134, foreF: 14 }]),
        A('dmitriNotes', 5.2, -2.9, { size: 1.22, face: -1 }, [0, 'offer', { x: -20 }], [1.0, 'offer', { x: 30, armF: 84 }], [3.4, 'offer', { x: 40, armF: 84 }], [4.4, 'stand', { x: 40, head: 4, torso: 4 }], [5.6, 'stand', { x: 44, head: -6, torso: -4 }]),
      ],
    },
    m2: {
      set: 'dance', length: 6, cam: cam(0, 4.2, 1, 0.1, 4.0, 1.08, 0.6, 5), phonePan: [[0, -0.4], [3.4, -0.4], [5, 2.8]],
      amb: [...GOLD, 0.2], lights: [L.lamp([0, 7.4, -1.2], 1.9, 8.4), L.lamp([5.2, 5.2, -1.2], 1.1, 4.4), L.lamp([-4.4, 3.6, -3.6], 1.0, 4), L.fill(0.4, DAY, [0, 5, 8], 12)],
      book: ['“Two girls dressed up as bears, and a lively girl, called Stepanida, with a stick in her hand”. (VIII.8)', '“The Jewish band with fiddles and zithers had come”. (VIII.8)', '“Grushenka settled herself just at the door. Mitya set an easy chair for her.” (VIII.8)'],
      ours: 'The bear heads. The book leaves the costume to you.',
      line: 'Champagne for the whole village, and two girls dancing as bears. Grushenka tells Mitya she loves him.',
      cast: [
        { ...A('bear', -0.75, -2.7, { size: 1.12 }, [0, 'stand', { armF: 80, foreF: 70, armB: 70, foreB: 60 }], ...[0.5, 1, 1.5, 2, 2.5, 3].map((t, i) => [t, i % 2 ? 'walkA' : 'walkB', { armF: 70 + (i % 2) * 26, foreF: 70, armB: 92 - (i % 2) * 26, foreB: 60, lean: i % 2 ? 7 : -7, y: i % 2 ? 14 : 0, head: i % 2 ? 14 : -6 }]), [4, 'walkA', { armF: 84, foreF: 74, armB: 66, foreB: 60, lean: 7, y: 14 }], [6, 'walkA', { armF: 84, foreF: 74, armB: 66, foreB: 60, lean: 7, y: 14 }]), loop: [0.5, 2.5] },
        { ...A('bear#2', 2.15, -2.4, { size: 1.06, face: -1 }, [0, 'stand', { armF: 80, foreF: 70, armB: 70, foreB: 60 }], ...[0.5, 1, 1.5, 2, 2.5, 3].map((t, i) => [t, i % 2 ? 'walkB' : 'walkA', { armF: 96 - (i % 2) * 26, foreF: 70, armB: 66 + (i % 2) * 26, foreB: 60, lean: i % 2 ? -7 : 8, y: i % 2 ? 0 : 14, head: i % 2 ? -4 : 14 }]), [4, 'walkB', { armF: 70, foreF: 70, armB: 92, foreB: 60, lean: -7 }], [6, 'walkB', { armF: 70, foreF: 70, armB: 92, foreB: 60, lean: -7 }]), loop: [0.5, 2.5] },
        { ...A('girlB', -3.4, -2.5, { size: 1.1 }, [0, 'offer', { armF: 90 }], [0.8, 'raise', { armF: 124, foreF: 20, torso: 4 }], [1.6, 'offer', { armF: 96, x: 10 }], [2.4, 'raise', { armF: 124, foreF: 20, torso: 4 }], [3.2, 'offer', { armF: 100, x: 10 }], [6, 'offer', { armF: 104, x: 10 }]), loop: [0.8, 2.4] },
        A('grushenka', 5.45, -3.25, { size: 1.12, face: -1, y: 0.18 }, [0, 'sit', { torso: 6, head: 4 }], [2.4, 'sit', { torso: 6, head: 10 }], [4.0, 'sit', { torso: -8, head: -8, armF: 66, foreF: 24, armB: 60, foreB: 30 }], [5.6, 'sit', { torso: -10, head: -10, armF: 68, foreF: 20, armB: 62, foreB: 26 }]),
        A('dmitri', 3.6, -2.85, { size: 1.16 }, [0, 'stand', { x: -20 }], [2.0, 'stand', { x: -10, head: -6 }], [3.2, 'kneel', { armF: 50, foreF: 30, armB: 60, foreB: 20 }], [4.4, 'kneel', { armF: 84, foreF: 20, armB: 90, foreB: 16, head: 14 }], [5.6, 'kneel', { armF: 86, foreF: 18, armB: 92, foreB: 14, head: 18, torso: -5 }]),
      ],
    },
    m3: {
      set: 'lodge', length: 5.8, cam: cam(-0.2, 4.0, 1, -1.0, 3.4, 1.16, 0.8, 4.8), phonePan: [[0, 1.8], [2.2, 1.8], [4.4, -1.5]],
      amb: [...COLD, 0.13], lights: [L.lamp([1.4, 3.9, -1.9], 1.9, 3.5), L.fill(1.2, COLD, [-7, 8, 2], 10), L.lamp([-2.4, 3.6, -2.2], 0.7, 2.8, { fade: [[2.2, 0.1], [4.6, 1]] })],
      book: ['She is woken “by a fearful epileptic scream from Smerdyakov, who was lying in the next room unconscious”. (IX.2)', '“She jumped up and ran half-awake to Smerdyakov’s room.” (IX.2)'],
      ours: 'Her lantern: the book says “it was dark there”. The card game at the police captain’s happens off stage.',
      line: 'Marfa wakes to the valet’s scream, reaches for her husband, and finds the bed empty. In town, Perkhotin is hammering on doors.',
      cast: [
        A('smerdyakovBed', -5.0, -4.15, { y: 1.12, size: 1.06, still: true }, [0, 'onBack', { armF: 30, foreF: 30 }], ...[0.6, 0.9, 1.2, 1.5, 1.8].map((t, i) => [t, 'onBack', { armF: 60 + (i % 2) * 40, foreF: 60, thF: 10 + (i % 2) * 24, shF: -40, torso: i % 2 ? -14 : 0, head: i % 2 ? 14 : -8, y: -166 }]), [2.6, 'onBack', { armF: 40, foreF: 50, thF: 14, shF: -24 }], [5.4, 'onBack', { armF: 44, foreF: 60, thF: 14, shF: -24, head: 4 }]),
        A('marfa', 3.4, -2.6, { size: 1.18, face: -1, hand: 'handB' }, [0, 'stand', { x: -110, armB: 40, foreB: 40 }], [1.6, 'stand', { x: -110, armB: 40, foreB: 40 }], [2.3, 'walkA', { x: -30, armB: 76, foreB: 24 }], [3.0, 'walkB', { x: 60, armB: 78, foreB: 24 }], [3.8, 'stand', { x: 120, armB: 92, foreB: 16, torso: -12, head: -4, armF: 30, foreF: 116 }], [5.0, 'recoil', { x: 104, armB: 96, foreB: 20, armF: 50, foreF: 122, torso: 6 }]),
      ],
    },
    m4: {
      set: 'inn', with: { board: false, shut: false, law: true }, length: 6.4, cam: cam(0, 4.1, 1, 0, 3.7, 1.12, 0.8, 4.8), phonePan: [[0, 2.4], [2.2, 2.4], [4.2, -0.6]],
      amb: [...COLD, 0.2], lights: [L.side(1.5, SNOWY, [-7.5, 7, 0], 10), L.lamp([3.4, 5.6, -1.0], 1.15, 4.6), L.fill(0.55, COLD, [1, 8, 7], 12)],
      book: ['“That tall, stout old man in the overcoat and forage-cap with a cockade—was the police captain”. (VIII.8)', 'The prosecutor is a “‘consumptive-looking’ trim dandy”; the investigator “that small young man in spectacles”. (VIII.8)', '“It’s my fault, mine first, mine most, my fault!” (IX.3)'],
      ours: 'In the book her cry comes a little after his; here you see both at once.',
      line: 'The curtains part and the room is full of officials. Grushenka throws herself at their feet: it was all through her.',
      cast: [
        A('captain', -6.05, -3.3, { size: 1.26 }, [0, 'stand', { head: 4 }], [2.6, 'stand'], [3.6, 'raise', { armF: 124, foreF: 40, torso: -6 }], [5.4, 'raise', { armF: 116, foreF: 30, torso: -8 }]),
        A('prosecutor', -4.35, -4.4, { size: 1.18 }, [0, 'folded'], [3.4, 'folded', { head: -6 }], [4.6, 'offer', { armF: 60, foreF: 40, armB: 90, foreB: 10 }]),
        A('nelyudov', -2.75, -3.2, { size: 1.18 }, [0, 'talk'], [1.4, 'point'], [2.8, 'talk'], [3.8, 'recoil', { x: -14, torso: 8 }], [5.6, 'stand', { x: -14, head: -16, torso: 4 }]),
        A('grushenka', 0.75, -2.35, { size: 1.14, face: -1 }, [0, 'stand', { x: -330 }], [1.8, 'stand', { x: -330 }], [2.8, 'walkA', { x: -120, armF: 60, armB: 70 }], [3.5, 'kneel', { x: 0, torso: -10, armF: 80, foreF: 20, armB: 90, foreB: 16, head: 12 }], [5.4, 'kneel', { x: 4, torso: -14, armF: 96, foreF: 20, armB: 104, foreB: 16, head: 18 }]),
        A('dmitri', 3.15, -3.1, { size: 1.22, face: -1 }, [0, 'stand', { x: -110 }], [0.8, 'walkA', { x: -50 }], [1.5, 'recoil', { x: 0 }], [2.8, 'headInHands', { x: 0 }], [4.2, 'plead', { x: 6, armF: 70, foreF: 20, torso: -6 }], [5.6, 'plead', { x: 10, armF: 76, foreF: 14, torso: -8 }]),
        A('peasantA', 6.1, -3.7, { size: 1.18, face: -1 }, [0, 'stand', { x: -60 }], [1.6, 'stand', { x: -50 }], [3, 'folded', { x: 10 }]),
      ],
    },
    m5: {
      set: 'train', length: 6, cam: cam(-0.4, 4.4, 1, -1.8, 3.9, 1.34, 0.8, 5.4), phoneX: -3.2,
      amb: [...DAWN, 0.14], lights: [L.side(1.6, DAWN, [2, 6, -4.6], 8), L.lamp([0, 7.2, -1.2], 0.9, 5.4), L.fill(0.45, COLD, [-6, 6, 5], 9)],
      book: ['“The train flew on, and only at daybreak, when he was approaching Moscow, he suddenly roused himself from his meditation.” (V.7)', '“‘I am a scoundrel,’ he whispered to himself.” (V.7)'],
      ours: 'The carriage, and the first churches of Moscow in the window.',
      line: 'Five hundred versts away, at daybreak, Ivan lifts his head in the Moscow train: “I am a scoundrel.”',
      cast: [
        A('ivan', -5.55, -3.95, { size: 1.2, y: 0.12 }, [0, 'sit', { armF: 60, foreF: 112, armB: 40, foreB: 60, torso: -14, head: -22 }], [2.8, 'sit', { armF: 60, foreF: 112, armB: 40, foreB: 60, torso: -14, head: -24 }], [3.6, 'sit', { armF: 40, foreF: 60, armB: 30, foreB: 50, torso: 4, head: 6 }], [5.4, 'sit', { armF: 34, foreF: 50, armB: 30, foreB: 50, torso: 6, head: 4 }]),
      ],
    },
    m6: {
      set: 'inn', with: { law: true, dawn: true, board: false, seat: [0.9, -3.2] }, length: 5.6, cam: cam(0.4, 4.0, 1, 0.9, 3.4, 1.22, 0.8, 4.8), phoneX: 1.0,
      amb: [0.95, 0.96, 1, 0.24], lights: [L.side(1.35, DAY, [-6, 6.5, -1], 9), L.fill(0.7, COLD, [3, 8, 6], 10)],
      book: ['“Mitya wrapped himself up in the quilt. He felt cold. His bare feet stuck out”. (IX.6)', 'He “was left alone with the peasants, who stood in silence, never taking their eyes off him”. (IX.6)', '“All were clothed, while he was naked”. (IX.6)'],
      ours: 'The number of peasants, and their faces.',
      line: 'They have searched him and carried off his clothes. He waits in a quilt, barefoot, while peasants stare at him.',
      cast: [
        A('dmitriQuilt', 0.9, -2.9, { size: 1.18, face: -1 }, [0, 'sit', { armF: 40, foreF: 104, head: -6 }], [1.8, 'sit', { armF: 40, foreF: 104, head: -18, torso: -6 }], [3.0, 'sit', { armF: 42, foreF: 108, head: 6, torso: 2 }], [4.4, 'sit', { armF: 40, foreF: 108, head: -22, torso: -14 }], [5.4, 'sit', { armF: 40, foreF: 108, head: -24, torso: -16 }]),
        A('prosecutorCoat', -3.1, -3.4, { size: 1.16, face: -1 }, [0, 'hold', { x: -330, armF: 60, foreF: 50 }], [0.7, 'walkA', { x: -220, armF: 60, foreF: 50 }], [1.4, 'walkB', { x: -110, armF: 60, foreF: 50 }], [2.4, 'hold', { x: -10, armF: 64, foreF: 46, head: -14 }], [5, 'hold', { x: 0, armF: 74, foreF: 40, head: -18 }]),
        A('peasantB', 4.3, -3.5, { size: 1.18, face: -1 }, [0, 'stand'], [3, 'stand', { head: -6 }], [5, 'folded', { head: -6 }]),
        A('peasantA', 5.75, -4.1, { size: 1.18, face: -1 }, [0, 'folded'], [5, 'folded', { head: -5 }]),
      ],
    },
    m7: {
      set: 'ring', length: 5.8, cam: cam(0, 4.0, 1, 0, 4.2, 1.18, 0.6, 4.8), phoneX: 0.2,
      amb: [...GOLD, 0.05], lights: [L.lamp([2.6, 4.0, -1.0], 2.0, 5.0), L.lamp([0.2, 8.4, -1.4], 1.5, 5.6, { flicker: 0 }), L.lamp([0.4, 4.4, -6.2], 1.0, 5, { flicker: 0.02 })],
      book: ['“I took it off my neck, gentlemen, off this very neck ... it was here, round my neck, sewn up in a rag”. (IX.7)', '“If you fold a hundred-rouble note in half, that would be the size.” (IX.7)'],
      ours: 'The darkness. In the book it is morning, and the room is as ordinary as ever.',
      line: 'Dmitri strikes his breast and tells them what he wore there for a month. He thinks it worse than murder. They write it down and do not believe him.',
      cast: [
        A('dmitriRag', 0.3, -3.4, { size: 1.5, y: -0.4 }, [0, 'stand', { head: -14 }], [1.0, 'heart', { armF: 30, foreF: 118, head: -8 }], [1.5, 'heart', { armF: 52, foreF: 96, torso: 4 }], [1.8, 'heart', { armF: 28, foreF: 128, torso: -2 }], [2.4, 'heart', { armF: 54, foreF: 92, torso: 4 }], [2.7, 'heart', { armF: 28, foreF: 128, torso: -2 }], [3.8, 'offer', { armF: 84, foreF: 26, handF: 30, armB: 30, foreB: 60, head: 4 }], [5.4, 'offer', { armF: 92, foreF: 26, handF: 34, armB: 40, foreB: 60, head: 6 }]),
      ],
    },
    m8: {
      set: 'steppe', length: 7, cam: cam(0, 4.1, 1, 0.2, 3.9, 1.08, 0.8, 5.6), phonePan: [[0, -2.4], [2.2, -2.4], [4.6, 2.6]], snow: 0.7,
      amb: [...SNOWY, 0.24], lights: [L.fill(1.15, SNOWY, [4, 12, 4], 15), L.lamp([-4.6, 5.0, -0.2], 1.0, 4.4, { color: DAY, flicker: 0 }), L.fill(0.4, SNOWY, [2, 4, 5], 8)],
      book: ['“Half the huts were burnt down, there were only the charred beams sticking up.” (IX.8)', '“A tall, bony woman … And in her arms was a little baby crying.” (IX.8)', '“Who put that pillow under my head? Who was so kind?” (IX.8)'],
      ours: 'His dream and the inn share one stage, and Grushenka stands beside him while he sleeps; in the book he only hears her voice.',
      line: 'Worn out, he sleeps on a chest and dreams of a burnt village in the snow. “Why is the babe poor?” He wakes to a pillow somebody has put under his head.',
      cast: [
        A('mother', 3.7, -3.4, { size: 1.36, face: -1 }, [0, 'hold', { armF: 40, foreF: 70, armB: 30, foreB: 76, head: -8 }], [2, 'hold', { armF: 44, foreF: 66, armB: 34, foreB: 72, head: 0, lean: 3 }], [3.4, 'hold', { armF: 40, foreF: 70, armB: 30, foreB: 76, head: -10, lean: -3 }], [4.8, 'hold', { armF: 44, foreF: 66, armB: 34, foreB: 72, head: 2, lean: 2 }], [6.6, 'hold', { armF: 40, foreF: 70, armB: 30, foreB: 76, head: -8 }]),
        A('grushenka', -5.35, -2.25, { size: 1.12 }, [0, 'stand', { x: -160 }], [3.6, 'stand', { x: -160 }], [5.0, 'bowed', { x: 0, armF: 50, foreF: 10, torso: -14 }], [6.6, 'bowed', { x: 6, armF: 62, foreF: 4, torso: -18, head: -16 }]),
        A('dmitriBare', -3.35, -1.3, { y: 1.52, size: 1.14, still: true }, [0, 'asleep', { armF: 40, foreF: 90, thF: 8, shF: -12 }], [2, 'asleep', { armF: 42, foreF: 92, thF: 8, shF: -12, torso: 2 }], [4, 'asleep', { armF: 40, foreF: 90, thF: 8, shF: -12 }], [6.6, 'asleep', { armF: 40, foreF: 90, thF: 8, shF: -12, head: 10 }]),
      ],
    },
  });
  KT.PLATES = KT.EVENTS.filter(e => KT.CUES[e.id]).map(e => e.id);
})();
