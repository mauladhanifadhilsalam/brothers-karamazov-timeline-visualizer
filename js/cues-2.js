/* Days 1 and 2. See cues.js for what a cue holds, poses.js for the shorthand. */
(() => {
  const KT = (window.KT ||= {});
  const { P, A, M, walk, L, HUES: { GOLD, DAY, COLD, DAWN, DUSK, SNOWY } } = KT;
  const cam = (x0, y0, z0, x1 = x0, y1 = y0, z1 = z0, a = 0.8, b = 5) => ({ from: [x0, y0, z0], to: [x1, y1, z1], over: [a, b] });
  const throb = (t0, t1, step, a, b) => { const o = []; for (let t = t0, i = 0; t <= t1 + 0.001; t += step, i++) o.push([t, ...(i % 2 ? b : a)]); return o; };

  Object.assign(KT.CUES, {
    /* ==================== Day 1 ==================== */
    d1a: {
      set: 'portico', length: 6.4, cam: cam(-0.8, 4.4, 0.98, 0.2, 4.1, 1.1, 0.8, 5), phonePan: [[0, -4.6], [1.2, -4.6], [2.8, -0.4]],
      amb: [...DAY, 0.3], lights: [L.side(1.4, DAY, [-7, 11, 5], 14), L.fill(0.5, DAY, [6, 8, 6], 10), L.lamp([0.2, 4.6, -2.4], 0.8, 3, { color: DAY, flicker: 0 })],
      book: ['“Father Zossima stood on the top step, put on his stole, and began blessing the women who thronged about him.” (II.3)', '“Laying the stole on her forehead, he read a short prayer over her, and she was at once soothed and quieted.” (II.3)', 'Lise “was wheeled about in a long reclining chair”. (II.3)'],
      ours: 'Fyodor and Ivan beside the crowd. The gentlemen were waiting in the cell by then; the stage shows both arrivals at once.',
      cast: [
        A('zosimaStole', 1.4, -4.1, { y: 1.3, size: 1.2, face: -1 }, [0, 'stand', { torso: -6, armF: 30, foreF: 40 }], [1.6, 'stand', { torso: -8, armF: 30, foreF: 40 }], [2.8, 'stand', { torso: -26, head: -8, armF: 72, foreF: 2, armB: 30, foreB: 60 }], [6.4, 'stand', { torso: -28, head: -10, armF: 70, foreF: 2, armB: 34, foreB: 66 }]),
        A('crazed', -1.75, -3.1, { size: 1.12 }, [0, 'rejoice', { torso: 16, head: 26, armF: 130, armB: 150 }], [0.4, 'recoil', { torso: -20, head: -18, armF: 150, armB: 90 }], [0.8, 'rejoice', { torso: 20, head: 30, armF: 110, armB: 160 }], [1.2, 'recoil', { torso: -16, head: 20, armF: 160, armB: 120 }], [1.7, 'rejoice', { torso: 14, head: 28 }], [2.7, 'kneel', { armF: 60, foreF: 40, armB: 70, foreB: 30, head: 8 }], [3.8, 'kneel', 'pray', { torso: -6, head: -10 }], [6.4, 'kneel', 'pray', { torso: -9, head: -16 }]),
        A('mother', -3.75, -3.5, { size: 1.14 }, [0, 'hold', { armF: 40, foreF: 70, armB: 30, foreB: 76, head: -6 }], [2.4, 'hold', { armF: 40, foreF: 70, armB: 30, foreB: 76, head: 6, torso: 4 }], [6, 'hold', { armF: 48, foreF: 60, armB: 36, foreB: 72, head: 10 }]),
        A('fyodor', -5.5, -2.1, { size: 1.18 }, [0, 'stand', { x: -160 }], [0.8, 'walkA', { x: -80 }], [1.4, 'stand', { x: 0, armF: 60, foreF: 120 }], [2.1, 'bowed', { torso: -44, armF: 100, foreF: 10, armB: 60 }], [3.0, 'talk', { torso: 6, head: 12, foreF: 116, armF: 50 }], [3.8, 'bowed', { torso: -50, armF: 104, foreF: 10, armB: 66 }], [5, 'talk', { torso: 5, head: 10, armF: 56, foreF: 104 }], [6.2, 'talk', { torso: 7, head: 14, armF: 48, foreF: 118 }]),
        A('ivan', -7.0, -2.7, { size: 1.16 }, [0, 'stand', { x: -160 }], [0.9, 'walkA', { x: -70 }], [1.6, 'folded', { x: 0 }], [6, 'folded', { torso: 4, head: 6 }]),
        A('khokhlakova', 3.15, -4.5, { y: 1.3, size: 1.02, face: -1 }, [0, 'pray'], [2.8, 'stand', { armF: 64, foreF: 126, head: -8 }], [6, 'stand', { armF: 66, foreF: 128, head: -12 }]),
        A('lise', 4.6, -4.05, { y: 1.3, size: 1.0, still: true }, [0, 'sit', { y: -58, torso: 10 }], [2.6, 'sit', { y: -58, torso: 6, armF: 80, foreF: 10, head: 6 }], [3.6, 'sit', { y: -58, torso: 12, armF: 64, foreF: 124, head: 8 }], [6, 'sit', { y: -58, torso: 8, armF: 78, foreF: 20, head: 8 }]),
        A('alyosha', 7.0, -4.2, { y: 1.3, size: 1.06, face: -1 }, [0, 'stand'], [2.8, 'stand', { head: -14 }], [3.6, 'stand', { head: -24, torso: 6, armF: 40, foreF: 110 }], [6, 'stand', { head: -20, torso: 5, armF: 40, foreF: 112 }]),
      ],
    },
    d1b: {
      set: 'ikonwall', length: 6.2, cam: cam(0.3, 4.3, 1, 0.45, 4.0, 1.14, 0.8, 5), phoneX: 1.4,
      amb: [...DAY, 0.24], lights: [L.side(1.3, DAY, [8, 10, 2], 12), L.lamp([0.0, 4.2, -5.4], 1.2, 3), L.fill(0.55, DAY, [-5, 8, 6], 10), L.lamp([1.6, 3.6, -1.8], 0.7, 2.6, { color: DAY, flicker: 0, fade: [[2, 0.1], [4, 1]] })],
      book: ['“The elder raised his hand and would have made the sign of the cross over Ivan … But the latter rose from his seat, went up to him, received his blessing, and kissing his hand went back to his place in silence.” (II.6)', 'Dmitri has just come in and sits “on the only empty chair, near Father Païssy”. (II.6)', '“One huge ancient ikon of the Virgin”; “engravings from the great Italian artists” beside “the roughest Russian prints of saints”. (II.2)'],
      ours: 'The order of the ikons on the wall. This is the same cell as in the next scene, seen from its other side.',
      cast: [
        A('zosima', -0.35, -4.45, { size: 1.24 }, [0, 'sit', { y: -72 }], [1.4, 'sit', { y: -72, head: 4 }], [2.4, 'stand', { x: 40, torso: -8, armF: 60, foreF: 40 }], [3.2, 'stand', { x: 44, torso: -8, armF: 104, foreF: 40, handF: 14 }], [4.0, 'stand', { x: 24, torso: -3, head: -6, armF: 62, foreF: 18, armB: 20, foreB: 60 }], [6.2, 'stand', { x: 24, torso: -4, head: -14, armF: 60, foreF: 18, armB: 20, foreB: 60 }]),
        A('ivan', 4.7, -3.9, { size: 1.22, face: -1 }, [0, 'folded', { head: -4 }], [1.6, 'stand', { head: -8 }], [2.3, 'walkA', { x: 60 }], [3.0, 'stand', { x: 92 }], [3.6, 'stand', { x: 96, head: -14 }], [4.6, { x: 98, torso: -62, head: 2, armF: 74, foreF: 40, armB: 24, foreB: 20 }], [6.2, { x: 98, torso: -64, head: 0, armF: 74, foreF: 40, armB: 24, foreB: 20 }]),
        A('paissy', -3.85, -4.1, { size: 1.18 }, [0, 'folded'], [3, 'folded', { head: 4 }], [5, 'stand', { armF: 30, foreF: 100, head: 6, torso: 4 }]),
        A('dmitriHat', -5.6, -4.45, { size: 1.12 }, [0, 'sit', { torso: -16, head: -6, armF: 40, foreF: 66 }], [2.2, 'sit', { torso: -18, head: -10, armF: 40, foreF: 66 }], [3.4, 'sit', { torso: -8, head: 2, armF: 34, foreF: 60 }], [6.2, 'sit', { torso: -10, head: 4, armF: 34, foreF: 60 }]),
        A('alyosha', -6.9, -3.1, { size: 1.2 }, [0, 'stand'], [3, 'stand', { head: 2, armF: 20, foreF: 90 }], [4.8, 'listen', { armF: 26, foreF: 116, x: 14 }]),
        A('fyodor', 6.1, -4.35, { size: 1.12, face: -1 }, [0, 'sit', 'talk'], [2.4, 'sit'], [4.6, 'sit', { torso: 8, head: 12, armF: 60, foreF: 70 }]),
        A('miusov', 7.45, -3.4, { size: 1.18, face: -1 }, [0, 'folded', { torso: 4 }], [4.4, 'folded', { torso: 9, head: 8 }]),
      ],
    },
    d1d: {
      set: 'refectory', length: 6.2, cam: cam(-0.3, 4.4, 1, -0.6, 4.2, 1.12, 0.8, 5), phonePan: [[0, 0.6], [1.0, 0.6], [2.2, -2.4]],
      amb: [...DAY, 0.27], lights: [L.side(1.2, DAY, [-6, 9, 3], 12), L.fill(0.7, DAY, [6, 9, 5], 11), L.lamp([-3.0, 4.6, -1.4], 0.9, 3.4, { color: DAY, flicker: 0 })],
      book: ['“He thumped the table with his fist in a paroxysm of simulated feeling.” (II.8)', '“There were three kinds of well-baked bread, two bottles of wine, two of excellent mead, and a large glass jug of kvas”. (II.8)', 'The Father Superior is “a tall, thin, but still vigorous old man, with black hair streaked with gray”. (II.8)'],
      ours: 'Where people stand. Alyosha is outside; his father shouts to him from the carriage afterwards.',
      cast: [
        A('superior', 0.75, -5.2, { size: 1.24, face: -1 }, [0, 'pray'], [0.8, 'pray'], [1.6, 'stand', { armF: 24, foreF: 70, armB: 20, foreB: 70 }], [3.0, 'stand', { armF: 24, foreF: 70, armB: 20, foreB: 70, head: -4 }], [4.6, 'bowed', { torso: -20, armF: 50, foreF: 100, head: -8 }], [6.2, 'bowed', { torso: -23, armF: 50, foreF: 100, head: -8 }]),
        A('maximov', -2.75, -5.5, { size: 1.2, face: -1 }, [0, 'pray'], [0.9, 'pray'], [1.8, 'plead'], [3.2, 'talk', { head: 14, torso: 6 }], [6, 'plead', { head: 10 }]),
        A('paissy', -1.05, -5.35, { size: 1.2, face: -1 }, [0, 'pray'], [1.0, 'pray'], [1.8, 'folded', { torso: 6 }], [6, 'folded', { torso: 4, head: -10 }]),
        A('miusov', 2.95, -5.2, { size: 1.24, face: -1 }, [0, 'folded', { head: -10 }], [1.0, 'folded', { head: -10 }], [1.6, 'recoil', { head: 10 }], [3.4, 'point', { torso: 6, foreF: 20 }], [6, 'recoil', { torso: 16, head: 10 }]),
        A('ivan', 4.7, -5.1, { size: 1.18, face: -1 }, [0, 'folded', { head: -12 }], [1.4, 'folded', { head: -12 }], [2.4, 'folded', { torso: 4, head: 2 }], [5, 'folded', { torso: 6, head: -14 }]),
        A('kalganov', 6.4, -5.3, { size: 1.18, face: -1 }, [0, 'pray'], [1.0, 'pray'], [2, 'stand', { torso: 6, armF: 50, foreF: 110 }]),
        A('fyodor', -4.95, -2.7, { size: 1.26 }, [0, 'stand', { x: -300, armF: 100 }], [0.9, 'stand', { x: -300, armF: 100 }], [1.4, 'stride', { x: -140, armF: 120, armB: 60 }], [2.0, 'talk2', { x: 0, armF: 110, armB: 90 }], [2.5, 'strike', { torso: 10 }], [2.75, 'struck', { armF: 66, foreF: 14, torso: -14, head: 4 }], [3.1, 'strike', { torso: 10 }], [3.35, 'struck', { armF: 66, foreF: 14, torso: -14, head: 4 }], [3.8, 'talk2', { armF: 96, armB: 120, foreB: 20, torso: 10, head: 14 }], [4.4, 'strike', { torso: 10 }], [4.65, 'struck', { armF: 66, foreF: 14, torso: -16, head: 6 }], [6.2, 'struck', { armF: 66, foreF: 14, armB: 130, foreB: 20, torso: -14, head: 10 }]),
      ],
    },
    d1e: {
      set: 'summerhouse', length: 6.6, cam: cam(0, 4.4, 1, -0.3, 4.0, 1.16, 0.8, 5), phoneX: -0.2,
      amb: [...DUSK, 0.2], lights: [L.side(1.35, [1, 0.8, 0.52], [8, 8, 3], 13), L.fill(0.75, DAY, [-6, 7, 5], 11), L.lamp([0, 4.4, -2.0], 0.9, 4, { color: [1, 0.86, 0.62], flicker: 0 })],
      book: ['“A tumble-down green summer-house, blackened with age. Its walls were of lattice-work”. (III.3)', '“He saw half a bottle of brandy and a wineglass on the table.” (III.3)', '“I’m not drinking, I’m only ‘indulging’”. (III.3)'],
      ours: 'The holes in the roof. The book says only that it was “all in decay”.',
      cast: [
        A('dmitriGlass', -2.75, -3.85, { size: 1.24 }, [0, 'sit', 'talk'], [1.0, 'sit', { armF: 60, foreF: 100, head: 6 }], [1.8, 'stand', { x: 30, armF: 90, foreF: 40 }], [2.8, 'rejoice', { x: 50, armF: 150, foreF: 10, armB: 60, foreB: 40, head: 18 }], [4.0, 'rejoice', { x: 50, armF: 140, foreF: 20, armB: 100, foreB: 20, head: 20, torso: 8 }], [5.2, 'rejoice', { x: 40, armF: 154, foreF: 8, armB: 24, foreB: 124, head: 22, torso: 8 }], [6.6, 'rejoice', { x: 40, armF: 150, foreF: 10, armB: 26, foreB: 122, head: 24, torso: 9 }]),
        A('alyosha', 3.1, -3.85, { size: 1.18, face: -1 }, [0, 'sit'], [2.4, 'sit', { torso: -6, head: 6 }], [4.4, 'sit', { torso: -12, head: 10, armF: 44, foreF: 60 }], [6.4, 'sit', { torso: -14, head: 12, armF: 60, foreF: 40 }]),
      ],
    },
    d1f: {
      set: 'dining', with: { state: 'dinner', night: true }, length: 6.4, cam: cam(-0.6, 4.3, 1, -0.7, 4.0, 1.12, 0.8, 5), phonePan: [[0, 0.8], [1.4, 0.8], [3.4, -1.7]],
      amb: [...GOLD, 0.2], lights: [L.lamp([-0.4, 4.6, -2.6], 1.5, 5), L.lamp([2.7, 4.6, -2.6], 1.4, 5), L.fill(0.8, DAY, [-6, 8, 5], 11), L.lamp([-4.6, 5.0, -1.2], 0.7, 3, { color: DAY, flicker: 0 })],
      book: ['“Balaam’s ass has begun talking to us here—and how he talks! How he talks!” (III.6)', '“Grigory was thunderstruck and looked at the orator, his eyes nearly starting out of his head.” (III.7)', 'White furniture in old red silk, mirrors in white and gilt frames, white paper “torn in many places”, a prince and a bishop. (III.6)'],
      ours: 'The napkin on Smerdyakov’s arm, and who sits where.',
      cast: [
        A('alyosha', -1.35, -4.55, { size: 1.14 }, [0, 'sit', { y: -86 }], [3, 'sit', { y: -86, head: -10 }], [5, 'sit', { y: -86, head: -14, torso: 4 }]),
        A('fyodor', 1.5, -4.5, { size: 1.18, face: -1 }, [0, 'sit', { y: -76 }], ...throb(0.8, 6.4, 0.7, ['sit', { y: -76, torso: 12, head: 22, armF: 60, foreF: 60 }], ['sit', { y: -78, torso: -6, head: 4, armF: 74, foreF: 20, armB: 60, foreB: 40 }])),
        A('ivan', 4.6, -4.4, { size: 1.16, face: -1 }, [0, 'sit', { y: -86 }], [2, 'sit', { y: -86, torso: 6, armF: 40, foreF: 110, head: -2 }], [6, 'sit', { y: -86, torso: 7, armF: 40, foreF: 112, head: 2 }]),
        A('smerdyakovNapkin', -4.35, -2.9, { size: 1.22 }, [0, 'behind', { armB: 34, foreB: 84 }], [1, 'talk', { armB: 34, foreB: 84, thF: 14, shF: -4 }], [2.2, 'talk2', { armB: 34, foreB: 84, thF: 14, shF: -4, handF: 20 }], [3.4, 'talk', { armB: 34, foreB: 84, armF: 60, foreF: 70, thF: 14, shF: -4 }], [4.8, 'talk2', { armB: 34, foreB: 84, torso: 5, head: 6, thF: 14, shF: -4 }], [6.4, 'talk', { armB: 34, foreB: 84, armF: 70, foreF: 40, torso: 5, head: 6, thF: 14, shF: -4 }]),
        A('grigory', -6.6, -3.5, { size: 1.24 }, [0, 'stand'], [2.2, 'recoil', { torso: 10 }], [4, 'raise', { armF: 120, foreF: 50, armB: 40, foreB: 40 }], [5.6, 'recoil', { torso: 13, head: 10, armF: 100, armB: 110 }]),
      ],
    },
    d1g: {
      set: 'dining', with: { state: 'brandy', night: true, side: true }, length: 6.4, cam: cam(0.4, 4.2, 1.06, 0.9, 4.1, 1.3, 0.6, 4.6), phoneX: 1.3,
      amb: [...GOLD, 0.09], lights: [L.lamp([1.35, 4.4, -4.6], 1.8, 5), L.lamp([-3.2, 4.2, -2.4], 1.2, 3.8), L.fill(0.35, COLD, [6, 7, 5], 10), L.lamp([1.7, 3.0, -1.6], 0.7, 2.8, { color: DAY, flicker: 0, fade: [[1.6, 0], [3.4, 1]] })],
      book: ['“He jumped up from his seat exactly as his mother was said to have done, wrung his hands, hid his face in them, and fell back in his chair, shaking all over”. (III.8)', '“‘But she was my mother, too, I believe, his mother. Was she not?’ said Ivan, with uncontrolled anger and contempt.” (III.8)', '“In the corner opposite the door there were several ikons, before which a lamp was lighted at nightfall”. (III.6)'],
      ours: 'Alyosha’s chair under the ikons, because the story that breaks him is about his mother and an ikon.',
      cast: [
        A('fyodorGlass', -2.7, -4.4, { size: 1.2 }, [0, 'sit', 'talk', { y: -76, head: 10 }], [1.0, 'sit', { y: -76, armF: 90, foreF: 40, head: 12, torso: 6 }], [2.4, 'sit', { y: -76, armF: 70, foreF: 60, head: 0 }], [3.4, 'recoil', { y: -20, torso: 6 }], [4.6, 'point', { y: 0, torso: -10, armF: 80, armB: 60, foreB: 60 }], [5.6, 'recoil', { torso: 13, head: 2 }]),
        A('alyosha', 1.6, -3.9, { size: 1.2, face: -1 }, [0, 'sit', { head: -8 }], [1.4, 'sit', { head: -14 }], [2.1, 'stand', { armF: 70, foreF: 90, armB: 74, foreB: 86, head: 14, torso: 6 }], [2.6, 'stand', { armF: 90, foreF: 80, armB: 60, foreB: 96, head: 10, torso: -4 }], [3.2, 'hideFace', { torso: -8 }], [3.8, 'sit', 'hideFace', { y: -96, torso: 4 }], ...throb(4.0, 6.4, 0.2, ['sit', 'hideFace', { torso: -12, head: -22 }], ['sit', 'hideFace', { torso: -6, head: -16 }])),
        A('ivan', 4.5, -3.3, { size: 1.24, face: -1 }, [0, 'folded', { head: 2 }], [2.4, 'folded', { torso: -4 }], [3.6, 'stand', { x: 20, torso: -6, armF: 30, foreF: 40 }], [4.8, 'point', { x: 40, armF: 92, torso: -12, head: 2 }], [6.4, 'point', { x: 40, armF: 90, torso: -14, head: 2, armB: -20, foreB: 60 }]),
      ],
    },
    /* Step by step as in III.9: he bursts in and stops; Grigory runs round the table and bars the double doors; the struggle, the blow; Dmitri breaks in;
       Fyodor runs after him and is dragged back; the vase; Dmitri comes out again; Fyodor rushes at him; the hair, the floor, the heel; the brothers. */
    d1h: {
      set: 'dining', with: { state: 'doors', night: true }, length: 14.4, cam: cam(-0.7, 4.2, 1, 1.0, 3.7, 1.14, 1.6, 10), phonePan: [[0, -2.9], [1.0, -2.6], [2.6, 1.7], [6.6, 1.7], [8.2, 0.7], [14.4, 0.85]],
      amb: [...GOLD, 0.19], lights: [L.lamp([-2.4, 6.4, -0.8], 1.75, 6.6), L.lamp([2.7, 5.6, -1.4], 1.6, 5.8), L.fill(0.6, DAY, [5, 8, 6], 11), L.lamp([2.6, 4.2, -8.4], 0.9, 3.2)],
      moves: {
        leafL: [[0, { w: 0.35 }], [1.45, { w: 0.35 }], [1.9, { w: 1 }], [5.2, { w: 1 }], [5.32, { w: 0.14 }]],
        leafR: [[0, { w: 0.35 }], [1.55, { w: 0.35 }], [2.0, { w: 1 }], [5.2, { w: 1 }], [5.32, { w: 0.2, r: -0.05, y: -0.1 }]],
        vase: [[6.05, {}], [6.4, { x: -0.9, y: -2.6, r: 1.7 }], [6.41, { y: -30 }]], shards: [[6.4, { y: -30 }], [6.41, {}]],
      },
      book: ['Grigory “stood before the closed doors, stretching wide his arms, prepared to defend the entrance, so to speak, with the last drop of his blood”. (III.9)', 'Dmitri “hit Grigory with all his might. The old man fell like a log, and Dmitri, leaping over him, broke in the door”. Smerdyakov stayed “pale and trembling”. (III.9)', 'Then he “clutched the old man by the two tufts of hair that remained on his temples, tugged at them, and flung him with a crash on the floor. He kicked him two or three times with his heel in the face”. (III.9)', 'Ivan “threw his arms round him”; Alyosha helped, “holding Dmitri in front”. (III.9)'],
      ours: 'Where people stand. In the book the glass vase stands two rooms further in, and you only hear it break.',
      cast: [
        M('dmitri', -2.5, { size: 1.27, quiet: [5.9, 8.1] }, [0, -6.1, 'stride', { armF: 60, torso: -10 }], [0.35, -5.8, 'stand', { torso: 5, head: 10, armF: 30, armB: 26 }], [0.8, -5.8, 'stand', { turn: -1, head: 2, armF: 30 }], [1.3, -5.8, 'stand', { turn: 1, head: 12, torso: 4 }], [1.95, -5.8, 'recoil', { armF: 100, foreF: 40, armB: 110, foreB: 30, head: 12 }],
          ['run', 2.75, -0.4, { z: -0.2 }], ['run+', 3.05, 1.25, { z: -2.6, armF: 92, foreF: 8, armB: 84, foreB: 14, torso: -14 }], [3.35, 0.95, { armF: 92, foreF: 10, armB: 84, foreB: 16, torso: 14, head: 4, thF: 18, thB: -14 }], [3.6, 1.15, { armF: 88, foreF: 24, armB: 80, foreB: 30, torso: -6 }], [3.82, 0.35, 'recoil', { torso: 18, armF: 70, thB: -20 }],
          [4.12, 0.7, 'strike', { armF: 168, foreF: 50, torso: 12 }], [4.28, 1.15, { armF: 98, foreF: 0, armB: -20, foreB: 40, torso: -22, thF: 26, thB: -24 }], [4.65, 1.05, 'stand', { torso: -4, head: -8, armF: 40, foreF: 40 }], [4.85, 1.2, { y: -26, thF: 48, shF: -70, thB: 20, shB: -66, torso: -20, armF: -30, armB: -36 }], [5.1, 2.2, { y: 78, z: -3.2, thF: 78, shF: -70, thB: -26, shB: -50, torso: -12, armF: 116, foreF: 20, armB: 104, foreB: 24 }], [5.34, 2.5, 'stride', { z: -4.4, torso: -20, armF: 96, foreF: 8, armB: 90 }],
          ['run', 6.1, 5.9, { z: -5.6 }], [7.7, 5.9, 'stand', { turn: -1 }], ['run', 8.3, 2.9, { z: -5.2 }], [8.65, 2.5, 'stand', { z: -4.6, torso: 6, head: 8, armF: 50, armB: 40 }], ['walk', 9.1, 1.75, { z: -1.6 }],
          [9.5, 1.8, { armF: 158, foreF: 14, armB: 166, foreB: 10, torso: 10, head: 6 }], [9.75, 1.75, { armF: 78, foreF: 6, armB: 72, foreB: 14, torso: -12, head: -4 }], [9.95, 1.95, { armF: 58, foreF: 26, armB: 52, foreB: 34, torso: 12, head: -10 }], [10.15, 1.75, { armF: 76, foreF: 8, armB: 70, foreB: 16, torso: -10, head: -4 }], [10.35, 2.0, { armF: 54, foreF: 28, armB: 48, foreB: 36, torso: 14, head: -12 }], [10.62, 1.6, { armF: 44, foreF: 4, armB: 52, foreB: 4, torso: -36, head: -8 }],
          ...[0, 1, 2].flatMap(k => [[11.0 + k * 0.5, 1.75, { thF: 74, shF: -84, torso: 10, head: -18, armF: 30, foreF: 50, armB: 44, foreB: 40 }], [11.22 + k * 0.5, 1.6, { thF: 27, shF: -5, torso: 4, head: -22, armF: 10, foreF: 50, armB: 30, foreB: 40 }]]),
          [12.85, 1.85, 'recoil', { torso: 6, armF: 96, foreF: 20, armB: 100, foreB: 20 }], [13.5, 2.4, { torso: -8, armF: 104, foreF: 10, armB: 70, foreB: 30, thF: 30, shF: -10, thB: 10, head: -4 }], [14.4, 2.75, { torso: 2, armF: 112, foreF: 6, armB: 60, foreB: 40, thF: 34, shF: -12, thB: 14, head: -6 }]),
        M('grigory', -5.1, { size: 1.2 }, [0, -4.9, 'stride', { z: -0.8 }], ['run', 1.4, 2.45, { z: -0.6, armF: 90, foreF: 10, armB: 80 }], [1.95, 2.55, { armF: 104, foreF: 0, armB: 96, foreB: 0, torso: -10 }], [2.3, 2.6, 'bar', { turn: -1, z: 0 }], [3.05, 2.6, 'bar', { torso: 8 }], [3.35, 2.1, { armF: 82, foreF: 30, armB: -84, torso: -14, head: 8, thF: 20, thB: -16 }], [3.62, 2.45, { armF: 66, foreF: 60, armB: 70, foreB: 56, torso: 4 }], [3.8, 2.3, { armF: 94, foreF: 2, armB: 88, foreB: 4, torso: -16, thF: 22, thB: -18 }], [4.1, 2.6, 'bar'], [4.28, 2.62, 'bar', { torso: 10, head: 26 }], [4.42, 2.8, { lean: 22, y: -10, head: 20, armF: 30, foreF: 10, armB: -30, foreB: 4 }], [4.78, 3.7, 'onBack'], [6.1, 3.7, 'onBack'],
          [6.8, 4.3, { y: -166, thF: 88, shF: 2, thB: 78, shB: 6, torso: 12, armF: 20, foreF: 20, armB: -30, foreB: 6 }], [7.3, 4.5, 'kneel', { torso: -16, armF: 50, foreF: 60 }], [8.0, 5.0, 'stand', { torso: -14, head: -22, armF: 62, foreF: 128 }], [10.6, 5.05, 'stand', { torso: -10, head: -14, armF: 64, foreF: 128 }], [14.4, 5.05, 'stand', { torso: -16, head: -24, armF: 62, foreF: 130 }]),
        M('fyodor', -3.9, { size: 1.18 }, ...throb(0, 4.6, 0.33, [-1.75, { turn: -1, y: -16, torso: -20, head: 10, armF: 78, foreF: 14, armB: 70, foreB: 18, thF: 26, shF: -44, thB: 6, shB: -34 }], [-1.7, { turn: -1, y: -18, torso: -23, head: 4, armF: 78, foreF: 18, armB: 70, foreB: 22, thF: 28, shF: -47, thB: 8, shB: -38 }]), [5.6, -1.5, 'recoil', { turn: 1, head: 16, torso: 6 }], ['run+', 6.5, 1.7, { armF: 98, foreF: 6, armB: 70, foreB: 30, torso: -12 }], [6.75, 1.65, { armF: 102, foreF: 0, armB: 84, foreB: 10, torso: -22, thF: 24, thB: -24 }], ['walk+', 7.9, -1.3, { turn: 1, armF: 98, foreF: 10, armB: 90, foreB: 20, torso: 10 }], [8.5, -1.3, 'plead', { torso: -4 }],
          [8.85, -1.2, 'point', { armF: 100, armB: 60, torso: -14 }], ['run+', 9.35, 0.0, { z: -0.1, armF: 96, foreF: 10, armB: 90, foreB: 14, torso: -12 }], [9.75, 0.0, { torso: -8, head: 0, armF: 96, foreF: 74, armB: 100, foreB: 66 }], [9.95, 0.15, { torso: -24, head: -12, armF: 96, foreF: 70, armB: 100, foreB: 64 }], [10.15, -0.05, { torso: -6, head: 6, armF: 96, foreF: 74, armB: 100, foreB: 66 }], [10.35, 0.2, { torso: -28, head: -16, armF: 92, foreF: 64, armB: 96, foreB: 60 }], [10.68, -1.1, 'onSide', { lean: -78, y: -150, z: 0.6 }], [10.85, -1.35, 'onSide', { y: -162 }],
          ...[0, 1, 2].flatMap(k => [[11.18 + k * 0.5, -1.35, 'onSide', { y: -164, armF: 110, foreF: 90, armB: 100, foreB: 80, head: 4 }], [11.27 + k * 0.5, -1.55, 'onSide', { y: -160, armF: 126, foreF: 80, armB: 116, foreB: 80, head: 30 }]]), [12.8, -1.5, 'onSide', { y: -164, armF: 116, foreF: 96, armB: 104, foreB: 90, head: 6 }], [14.4, -1.5, 'onSide', { y: -164, armF: 122, foreF: 100, armB: 104, foreB: 92, head: 10 }]),
        M('ivan', -4.1, { size: 1.22 }, [0, -3.05, 'stand', { turn: -1, armF: 30, foreF: 70, armB: 20 }], [4.5, -3.05, 'stand', { torso: 4, armF: 30, foreF: 74 }], [5.5, -3.0, 'stand', { turn: 1 }], ['run+', 6.7, 0.85, { z: -0.1, armF: 88, foreF: 12, armB: 82, foreB: 16, torso: -12 }], ['walk+', 7.9, -2.15, { turn: 1, armF: 80, foreF: 24, armB: 76, foreB: 28, torso: 12 }], [8.8, -2.1, { armF: 78, foreF: 28, armB: 74, foreB: 30, torso: 4 }], [9.2, -2.3, 'recoil', { torso: 12 }], [10.7, -2.2, 'recoil', { armF: 90, foreF: 40 }], [11.55, -2.1, 'recoil', { armF: 90, foreF: 40 }],
          ['run', 12.5, 3.7, { z: -1.7 }], [12.85, 2.75, { turn: -1, z: 0.12, armF: 92, foreF: 30, armB: 86, foreB: 34, torso: -14 }], [13.5, 3.2, { armF: 88, foreF: 40, armB: 84, foreB: 44, torso: 10, thF: 22, thB: -16 }], [14.4, 3.55, { armF: 88, foreF: 42, armB: 84, foreB: 46, torso: 14, thF: 26, thB: -16, head: 4 }]),
        M('alyosha', -4.5, { size: 1.18 }, [0, -4.6, 'stand', { turn: -1, armF: 30, foreF: 80 }], [2.4, -4.5, 'stand', { turn: 1, armF: 30, foreF: 80, head: 4 }], [4.4, -4.5, 'recoil'], [5.6, -4.4, 'stand'], ['run+', 6.75, 2.75, { z: -0.4, armF: 80, foreF: 20, armB: 76 }], [7.0, 2.6, { turn: -1, armF: 84, foreF: 10, armB: 78, foreB: 14, torso: -12 }], ['walk+', 7.9, -0.25, { turn: -1, armF: 82, foreF: 12, armB: 76, foreB: 16, torso: -8 }], [8.8, -0.3, { turn: -1, armF: 76, foreF: 20, armB: 70, foreB: 24, torso: -4 }], [9.3, -0.9, 'recoil', { turn: 1, z: -0.7 }], [11.7, -1.3, 'plead'], ['run+', 12.7, 0.4, { z: 0.45, armF: 84, foreF: 4, armB: 78, foreB: 8, torso: -10 }], [13.5, 0.85, { armF: 82, foreF: 4, armB: 76, foreB: 8, torso: -18, skU: 8, skL: -8 }], [14.4, 1.15, { armF: 82, foreF: 4, armB: 76, foreB: 8, torso: -21, skU: 9, skL: -9 }]),
        M('smerdyakov', -4.4, { size: 1.16 }, ...throb(0, 5.2, 0.3, [-0.4, 'recoil', { turn: -1, y: -8, torso: -8, thF: 16, shF: -26, armF: 60, foreF: 100, armB: 54, foreB: 104, head: 6 }], [-0.36, 'recoil', { turn: -1, y: -10, torso: -11, thF: 18, shF: -30, armF: 62, foreF: 104, armB: 56, foreB: 108, head: 0 }]), ['walk+', 7.0, -3.6, { z: 0.2, armF: 60, foreF: 104, armB: 54, foreB: 106 }], ...throb(7.4, 14.4, 0.35, [-3.6, 'recoil', { turn: 1, y: -8, torso: -6, thF: 16, shF: -26, armF: 60, foreF: 104, armB: 54, foreB: 106, head: 4 }], [-3.63, 'recoil', { turn: 1, y: -10, torso: -9, thF: 18, shF: -30, armF: 62, foreF: 108, armB: 56, foreB: 110, head: -2 }])),
      ],
    },
    d1i: {
      set: 'katroom', length: 6.4, cam: cam(0.2, 4.4, 1, -0.1, 4.3, 1.2, 0.6, 4.4), phoneX: 0.4,
      amb: [...DUSK, 0.16], lights: [L.lamp([-5.4, 4.4, -1.8], 1.5, 5.4), L.lamp([0, 6.2, -0.6], 1.3, 5, { flicker: 0.02 }), L.lamp([5.9, 3.6, -5.2], 1.0, 3.4, { color: [0.7, 1, 0.96] }), L.fill(0.4, DAY, [5, 8, 6], 10)],
      book: ['“Do you know, after all, I think I won’t kiss your hand?” (III.10)', '“So that you may be left to remember that you kissed my hand, but I didn’t kiss yours.” (III.10)', '“Masses of flowers, and even an aquarium in the window”; on the table “two unfinished cups of chocolate”. (III.10)'],
      ours: 'The colour of Katerina’s dress only matches her string. The fish are mine.',
      cast: [
        A('grushenka', -1.75, -2.75, { size: 1.18 }, [0, 'stand', { armF: 74, foreF: 40, armB: 60, foreB: 50, head: 4 }], [1.0, 'stand', { armF: 62, foreF: 66, armB: 56, foreB: 66, head: -8, torso: -4 }], [2.6, 'stand', { armF: 62, foreF: 68, armB: 56, foreB: 66, head: -10, torso: -5 }], [3.4, 'stand', { x: -30, armF: 40, foreF: 60, armB: 30, foreB: 60, head: 16, torso: 9 }], [3.9, 'stand', { x: -40, armF: 40, foreF: 80, armB: 30, foreB: 60, head: 10, torso: 5 }], [4.4, 'stand', { x: -56, armF: 44, foreF: 70, armB: 30, foreB: 60, head: 18, torso: 10 }], [5.4, 'wave', { x: -90, armF: 96, foreF: 60, head: 14, torso: 8 }], [6.4, 'wave', { x: -100, armF: 90, foreF: 80, head: 16, torso: 9 }]),
        A('katerina', 1.35, -2.85, { size: 1.18, face: -1 }, [0, 'stand', { armF: 78, foreF: 6, armB: 60, foreB: 30, head: 4 }], [1.0, 'stand', { armF: 84, foreF: 10, head: 4 }], [2.8, 'stand', { armF: 84, foreF: 10, head: 6 }], [3.5, 'recoil', { torso: 10 }], [4.4, 'recoil', { torso: 4, armF: 100, armB: 60 }], [5.0, 'stride', { x: 46, armF: 112, foreF: 10, armB: 104, foreB: 10, torso: -16, head: 8 }], [6.4, 'stand', { x: 40, armF: 114, foreF: 6, armB: 100, foreB: 14, torso: -20, head: 14, skU: 10, skL: -10 }]),
        A('alyosha', 4.2, -3.4, { size: 1.2, face: -1 }, [0, 'stand'], [3.4, 'stand', { head: -4 }], [4.4, 'walkA', { x: 50, armF: 70, armB: 74 }], [5.0, 'stand', { x: 120, armF: 78, foreF: 24, armB: 80, foreB: 26, torso: 6 }], [6.4, 'stand', { x: 116, armF: 78, foreF: 28, armB: 80, foreB: 30, torso: 10 }]),
      ],
    },
    d1j: {
      set: 'crossroads', length: 6.4, cam: cam(0.4, 4.6, 0.98, 1.2, 4.0, 1.2, 0.8, 5), phoneX: 1.4,
      amb: L.night, lights: [L.fill(1.35, COLD, [6, 10, 4], 14), L.side(0.7, COLD, [-9, 7, 4], 12), L.lamp([1.6, 4.4, -0.6], 0.85, 3.6, { color: [0.9, 0.94, 1], flicker: 0, fade: [[1.6, 0.2], [3.4, 1]] })],
      book: ['“A figure came into sight under a solitary willow at the cross-roads.” (III.11)', '“Dmitri struck his chest with his fist with a strange air, as though the dishonor lay precisely on his chest”. (III.11)', '“You see what a dark night, what clouds, what a wind has risen.” (III.11)'],
      ours: 'The signpost. The letter from Lise is not shown; Alyosha opens it later, in the cell.',
      cast: [
        A('dmitri', -1.5, -3.0, { size: 1.26 }, [0, 'stand', { x: -190 }], [0.8, 'stride', { x: -80, armF: 120, armB: 130 }], [1.4, 'rejoice', { x: 60, torso: -12 }], [2.2, 'stand', { x: 90, torso: 8, head: 14, armF: 40, foreF: 60 }], [2.9, 'stand', { x: 100, armF: 60, foreF: 60, torso: 4 }], ...throb(3.4, 5.4, 0.4, ['heart', { x: 104, armF: 24, foreF: 128, torso: -4, head: -8 }], ['heart', { x: 104, armF: 50, foreF: 96, torso: 6, head: 4 }]), [6.2, 'heart', { x: 104, armF: 24, foreF: 128, torso: 6, head: 10, armB: 50, foreB: 20 }]),
        A('alyosha', 3.5, -3.0, { size: 1.2, face: -1 }, [0, 'walkA', { x: -120 }], [0.7, 'walkB', { x: -50 }], [1.4, 'recoil', { x: -20 }], [2.4, 'stand', { x: 0 }], [3.6, 'listen', { armF: 30, foreF: 40 }], [5.4, 'plead', { armF: 60, foreF: 40, armB: 50 }]),
      ],
    },

    /* ==================== Day 2 ==================== */
    d2a: {
      set: 'hermits', length: 6.8, cam: cam(-1.6, 4.4, 1, 0.9, 4.5, 1.06, 1.4, 5), phonePan: [[0, -4.2], [2.0, -4.2], [3.8, 3.6]],
      amb: [...DUSK, 0.18], lights: [L.lamp([-4.2, 4.6, -2.0], 1.6, 5, { color: [1, 0.88, 0.62], flicker: 0 }), L.fill(1.0, COLD, [6.5, 9, 3], 9), L.fill(0.4, DAY, [-6, 9, 6], 10), L.lamp([4.0, 3.2, -1.6], 0.9, 3.6, { color: [0.95, 0.94, 1], flicker: 0 })],
      book: ['“A huge old elm was lightly rustling overhead.” (IV.1)', '“You see those two branches? In the night it is Christ holding out His arms to me”. (IV.1)', 'He once caught a devil behind the Superior’s door “and slammed the door, pinching his tail in it”. (IV.1)'],
      ours: 'The devils. In the book only Ferapont sees them. The elder’s morning and Ferapont’s evening share one stage.',
      moves: { imp1: [[0, { x: 1.8 }], [3.0, { x: 1.8 }], [3.8, { x: 0 }], [5.4, { x: 0.05 }], [6.0, { x: 0 }]], imp2: [[0, { x: 0.4, y: -3.6 }], [2.4, { x: 0.4, y: -3.6 }], [3.0, { x: 0.1, y: 0 }], [4.2, { x: -1.5, y: 0 }], [6, { x: -1.8, y: 0 }]], imp3: [[0, { x: 3.4, y: -4 }], [4.4, { x: 3.4, y: -4 }], [5.2, { x: 3.3, y: 0 }], [6.6, { x: 3.0, y: 0 }]] },
      cast: [
        A('zosima', -5.1, -4.2, { size: 1.14 }, [0, 'sit', { y: -72, head: 4 }], [1.2, 'sit', { y: -72, armF: 96, foreF: 40, handF: 14 }], [3.4, 'sit', { y: -72, armF: 88, foreF: 44, handF: 14, head: -4 }], [6, 'sit', { y: -72, armF: 40, foreF: 50, head: 4 }]),
        A('alyosha', -2.75, -3.6, { size: 1.14, face: -1 }, [0, 'kneel', 'pray'], [2.2, 'kneel', 'pray', { torso: -14 }], [3.6, 'stand', { torso: -10, armF: 30, foreF: 90, head: -10 }], [6, 'stand', { torso: -4, armF: 24, foreF: 100, head: -8 }]),
        A('obdorsk', 1.95, -2.9, { size: 1.16 }, [0, 'kneelLow'], [1.8, 'kneelLow'], [2.8, 'stand', { armF: 30, foreF: 90, armB: 34, foreB: 84, head: 4 }], [4.6, 'recoil', { torso: 12, head: 8 }], [6.4, 'recoil', { torso: 17, head: 10, armF: 74, armB: 80 }]),
        A('ferapont', 5.55, -3.6, { size: 1.24, face: -1 }, [0, 'sit', { y: -108, armF: 40, foreF: 20, armB: 40, foreB: 20 }], [2.4, 'sit', { y: -108, armF: 40, foreF: 20, armB: 40, foreB: 20, head: -8 }], [3.4, 'sit', { y: -108, armF: 98, foreF: 10, torso: -6 }], [4.4, 'sit', { y: -108, armF: 150, foreF: 10, torso: 4, head: 14 }], [5.4, 'sit', { y: -108, armF: 76, foreF: 14, torso: -14, head: 0 }], [6.6, 'sit', { y: -108, armF: 84, foreF: 10, torso: -14, head: 4 }]),
      ],
    },
    d2b: {
      set: 'dining', with: { state: 'coffee', night: false }, length: 5.8, cam: cam(0, 4.2, 1.1, 0.4, 4.1, 1.42, 0.6, 4.4), phoneX: 0.9,
      amb: [...DAY, 0.3], lights: [L.side(1.5, DAY, [-7, 8, 2], 12), L.fill(0.8, DAY, [6, 8, 5], 11)],
      book: ['“His forehead, upon which huge purple bruises had come out during the night, was bandaged with a red handkerchief; his nose too had swollen terribly”. (IV.2)', '“I’m afraid of Ivan. I’m more afraid of Ivan than the other.” (III.9)', 'He is alone at his coffee, “looking through some accounts”. (IV.2)'],
      ours: 'The looking-glass. He asks for it the night before; here he is still at it over breakfast.',
      cast: [
        A('fyodorBandage', 1.2, -4.45, { size: 1.24, face: -1 }, [0, 'sit', { y: -76, armF: 58, foreF: 88, head: -4 }], [1.6, 'sit', { y: -76, armF: 58, foreF: 92, head: 8, torso: 4 }], [2.8, 'sit', { y: -76, armF: 62, foreF: 84, head: -12, torso: -6 }], [3.8, 'sit', { y: -76, armF: 40, foreF: 60, head: 6, armB: 60, foreB: 90 }], [5.0, 'sit', { y: -76, armF: 60, foreF: 88, armB: 56, foreB: 126, head: 0 }], [5.8, 'sit', { y: -76, armF: 60, foreF: 88, armB: 56, foreB: 124, head: 4 }]),
        A('alyosha', -4.1, -3.2, { size: 1.24 }, [0, 'stand', { x: -160 }], [1.0, 'walkA', { x: -70 }], [1.8, 'stand', { x: 0, head: -4 }], [4, 'listen', { x: 4, armF: 24, foreF: 70 }]),
      ],
    },
    d2c: {
      set: 'ditch', length: 6.2, cam: cam(0, 4.2, 1, 0.9, 3.7, 1.14, 1.4, 4.8), phonePan: [[0, -4.0], [1.4, -4.0], [3.2, 3.2]],
      amb: L.day, lights: [L.side(1.3, DAY, [-6, 11, 4], 14), L.fill(0.7, COLD, [7, 8, 5], 12), L.lamp([3.2, 3.6, -1.0], 0.6, 2.8, { color: DAY, flicker: 0, fade: [[2.8, 0], [4, 1]] })],
      book: ['“He was dressed in a rather shabby old overcoat, which he had monstrously outgrown. His bare arms stuck out beyond his sleeves.” (IV.3)', '“He fixed his teeth in it and it was ten seconds before he let go.” (IV.3)', 'The street “is divided by a small ditch”; the boys stand “at the bridge”. (IV.3)'],
      ours: 'The houses and the boys’ faces.',
      moves: {
        s1: [[0, { y: -5 }], [0.55, { y: -5 }], [0.6, { x: -3.4, y: 3.6 }], [1.0, { x: 0.4, y: 5.4 }], [1.4, { x: 4.0, y: 3.0 }], [1.7, { x: 5.0, y: 0.35 }], [6, { x: 5.0, y: 0.35 }]],
        s2: [[0, { y: -5 }], [1.35, { y: -5 }], [1.4, { x: 3.6, y: 3.2 }], [1.75, { x: 1.0, y: 5.0 }], [2.1, { x: -2.2, y: 3.4 }], [2.4, { x: -3.0, y: 0.35 }], [6, { x: -3.0, y: 0.35 }]],
        s3: [[0, { y: -5 }], [2.15, { y: -5 }], [2.2, { x: -2.4, y: 3.4 }], [2.55, { x: -0.2, y: 4.6 }], [2.9, { x: 1.7, y: 3.2 }], [3.2, { x: 1.2, y: 0.35 }], [6, { x: 1.2, y: 0.35 }]],
      },
      cast: [
        { ...A('boyCap', -4.5, -2.4, { size: 1.12 }, [0, 'strike', { torso: 12 }], [0.6, 'struck', { armF: 80, foreF: 10, torso: -20, thF: 20 }], [1.6, 'stand'], [2.4, 'recoil'], [3.4, 'point', { armF: 80 }], [5.6, 'point', { armF: 86, torso: 6, head: 10 }]), when: { held: [0, 0.6] } },
        { ...A('boySmurov', -3.0, -3.1, { size: 1.08 }, [0, 'stand', { armB: 40, foreB: 60 }], [1.7, 'stand', { armB: 150, foreB: 60, torso: 12 }], [2.2, 'stand', { armB: 80, foreB: 10, torso: -18 }], [3.2, 'recoil'], [5, 'stand', { torso: 6, armF: 40, foreF: 110 }]), when: { held: [0, 2.2] } },
        A('boyFat', -6.1, -3.0, { size: 1.12 }, [0, 'rejoice'], [0.8, 'stand'], [1.6, 'rejoice'], [2.4, 'recoil'], [3.6, 'talk', { head: 12, torso: 8 }], [5.6, 'rejoice', { armF: 120, armB: 130 }]),
        A('alyosha', 2.0, -3.0, { size: 1.22 }, ...walk(0.2, 2.6, -330, 0, { armF: 20, foreF: 20 }), [2.9, 'recoil', { torso: -10 }], [3.4, 'stand', { armF: 74, foreF: 4, torso: -6 }], [3.8, 'stand', { armF: 82, foreF: 2, torso: 4, head: 8, armB: 50, foreB: 90 }], ...throb(4.2, 6.2, 0.5, ['stand', { armF: 84, foreF: 2, torso: 11, head: 20, armB: 96, foreB: 60 }], ['stand', { armF: 84, foreF: 0, torso: 8, head: 26, armB: 116, foreB: 40 }])),
        A('ilyusha', 4.75, -2.7, { size: 1.12, face: -1 }, [0, 'stand'], [1.0, 'strike', { torso: 10 }], [1.4, 'struck', { armF: 84, foreF: 8, torso: -18 }], [2.4, 'stand', { torso: -6, head: -4 }], [3.2, 'stride', { x: 20, armF: 70, armB: 74 }], [3.7, 'stand', { x: 74, armF: 66, foreF: 70, armB: 60, foreB: 74, torso: -24, head: 4 }], ...throb(4.2, 6.2, 0.5, ['stand', { x: 74, armF: 66, foreF: 70, armB: 60, foreB: 74, torso: -27, head: 6 }], ['stand', { x: 70, armF: 62, foreF: 78, armB: 56, foreB: 80, torso: -21, head: -4 }])),
      ],
    },
    d2d: {
      set: 'salon', with: { night: false }, length: 6.4, cam: cam(0, 4.2, 1, 0.4, 4.1, 1.18, 0.8, 5), phoneX: 1.0,
      amb: [...DAY, 0.3], lights: [L.side(1.2, DAY, [-7, 9, 3], 13), L.side(1.0, DAY, [7, 9, 3], 12), L.lamp([0.2, 4.4, -0.8], 0.8, 3.6, { color: DAY, flicker: 0 })],
      book: ['“I will become nothing but a means for his happiness, or—how shall I say?—an instrument, a machine for his happiness”. (IV.5)', '“You’re torturing Ivan, simply because you love him”. (IV.5)', '“Good-by! I don’t want your hand.” (IV.5)'],
      ours: 'The room’s furniture, and Katerina holding out her hand.',
      cast: [
        A('khokhlakova', -5.7, -3.2, { size: 1.14 }, [0, 'pray', { head: 6 }], [2.2, 'plead'], [3.4, 'rejoice', { armF: 100, armB: 110 }], [5, 'hideFace', { armF: 60, foreF: 120, head: 0 }], [6.4, 'plead', { armF: 90, armB: 100 }]),
        A('alyosha', -2.9, -2.9, { size: 1.22 }, [0, 'stand', { head: -6 }], [2.4, 'stand', { head: -6 }], [3.2, 'talk2', { armF: 84, foreF: 10, torso: -8 }], [4.2, 'plead', { armF: 92, foreF: 10, armB: 84, foreB: 20 }], [6.4, 'plead', { armF: 94, foreF: 8, armB: 80, foreB: 24, head: 8 }]),
        A('katerina', 0.1, -2.75, { size: 1.18 }, [0, 'raise', { armF: 130, armB: 24, foreB: 120, head: 10 }], [1.4, 'raise', { armF: 146, armB: 24, foreB: 122, head: 16 }], [2.8, 'raise', { armF: 138, armB: 24, foreB: 120, head: 12 }], [3.8, 'recoil', { torso: 6 }], [4.8, 'offer', { armF: 82, foreF: 6, torso: -8, armB: 20, foreB: 110 }], [6.4, 'offer', { armF: 84, foreF: 4, torso: -12, head: 6, armB: 20, foreB: 114 }]),
        A('ivan', 3.4, -2.9, { size: 1.24, face: -1 }, [0, 'folded', { head: 2 }], [3, 'folded', { torso: 4 }], [4.6, 'stand', { x: -30, armF: 58, foreF: 86, handF: 40, torso: 8, head: 4 }], [6.4, 'stand', { x: -70, armF: 54, foreF: 96, handF: 40, torso: 13, head: -4, armB: -18, foreB: 30, thF: -8, thB: 14 }]),
      ],
    },
    d2e: {
      set: 'stone', length: 6.8, cam: cam(0.4, 4.4, 0.98, 0.6, 3.7, 1.14, 1.8, 5.4), phoneX: 0.5,
      amb: L.day, lights: [L.side(1.5, DAY, [-6, 12, 5], 15), L.fill(0.6, DAY, [8, 8, 5], 12)],
      book: ['“He threw the crumpled notes on the sand … And with wild fury he began trampling them under his heel”. (IV.7)', '“In the air there were lots of kites flapping and whirling.” (IV.7)', '“That great stone which lies alone in the road under the hurdle”; “checked trousers of an extremely light color”. (IV.6–7)'],
      ours: 'The kites flew on another evening, the one the captain has just described. Ilyusha is at home, ill.',
      moves: { n1: [[0, { y: -5 }], [3.35, { y: -5 }], [3.4, { x: 0.9, y: 2.6, r: 1 }], [3.9, { x: 0, y: 0, r: 0 }]], n2: [[0, { y: -5 }], [3.35, { y: -5 }], [3.4, { x: -0.1, y: 2.9, r: -1.4 }], [4.05, { x: 0, y: 0, r: 0 }]] },
      cast: [
        { ...A('snegiryov', -1.2, -2.5, { size: 1.24 }, [0, 'offer', { armF: 80, foreF: 40, head: -6 }], [0.7, 'rejoice', { y: 20 }], [1.1, 'rejoice', { thF: 40, shF: -60, armF: 160 }], [1.5, 'rejoice', { y: 24, thB: 30, shB: -60 }], [2.0, 'rejoice', { armF: 130 }], [2.8, 'heart', { armF: 40, foreF: 110, torso: -10, head: -14 }], [3.2, 'strike', { torso: 12 }], [3.45, 'struck', { armF: 50, foreF: 8, torso: -26, head: -10 }], ...throb(4.0, 6.2, 0.36, ['stand', { thF: 74, shF: -84, torso: 6, armF: 110, foreF: 40, armB: 120, foreB: 40, head: -18, x: 20 }], ['stand', { thF: 14, shF: -2, torso: -12, armF: 60, foreF: 60, armB: 70, foreB: 60, head: -22, x: 20, y: -4 }]), [6.8, 'stand', { thF: 70, shF: -80, torso: 6, armF: 120, foreF: 40, armB: 130, foreB: 40, head: -18, x: 20 }]), when: { held: [0, 3.4] } },
        A('alyosha', 3.2, -2.9, { size: 1.24, face: -1 }, [0, 'offer', { armF: 70 }], [1.2, 'stand', { head: 6 }], [2.8, 'stand', { head: 4 }], [3.6, 'recoil', { torso: 8 }], [5, 'plead', { armF: 74, armB: 60, torso: -6 }], [6.8, 'plead', { armF: 78, foreF: 34, armB: 60, torso: -4 }]),
      ],
    },
    d2f: {
      set: 'forester', length: 6.4, cam: cam(0.2, 4.4, 1, 0.8, 4.0, 1.14, 0.8, 5), phonePan: [[0, 2.6], [1.8, 2.6], [4.4, 0.2]],
      amb: [...GOLD, 0.09], lights: [L.lamp([0.95, 3.2, -2.0], 1.7, 5.6, { flicker: 0.16, fade: [[2, 1], [6, 0.62]] }), L.lamp([-6.0, 1.4, -4.4], 1.6, 3.8, { color: [1, 0.5, 0.25], flicker: 0.12 }), L.fill(0.5, COLD, [2, 9, 5], 11)],
      book: ['The visitor “lay stretched at full length on the bench, with his coat crushed up under his head for a pillow, snoring heavily”. (VIII.2)', 'He has “a very long face, flaxen curls, and a long, thin, reddish beard”. (VIII.2)', '“The room was full of charcoal fumes from the stove … The candle guttered and was about to go out.” (VIII.2)'],
      ours: 'Smoke you can see. Real charcoal fumes are invisible.',
      cast: [
        A('lyagavy', 5.0, -4.55, { y: 1.36, size: 1.16, still: true }, [0, 'asleep', { armF: 20, foreF: 30, torso: 0, thF: 24, shF: -40 }], [1.4, 'asleep', { armF: 30, foreF: 30, torso: 4, head: 12, thF: 24, shF: -40 }], [2.8, 'asleep', { armF: 20, foreF: 30, torso: 0, thF: 24, shF: -40 }], [4.2, 'asleep', { armF: 30, foreF: 30, torso: 4, head: 12, thF: 24, shF: -40 }], [6.4, 'asleep', { armF: 20, foreF: 30, torso: 0, thF: 24, shF: -40 }]),
        A('dmitriBare', 1.0, -2.3, { size: 1.24 }, ...throb(0, 1.8, 0.45, ['plead', { x: 60, armF: 58, foreF: 10, armB: 66, foreB: 8, torso: -26, head: -4 }], ['plead', { x: 40, armF: 76, foreF: 10, armB: 84, foreB: 8, torso: -14, head: 4 }]), [2.6, 'stand', { x: 0, head: -20 }], [3.3, 'headInHands', { x: -60, torso: 10, head: 4 }], [4.0, 'walkB', { x: -150, armF: 60, foreF: 122, armB: 80, foreB: 10, torso: 14, head: 12 }], [4.8, 'walkA', { x: -240, armF: 60, foreF: 122, armB: 96, foreB: 10, torso: -14, head: -10 }], [5.6, 'stand', { x: -300, armF: 62, foreF: 122, armB: 74, foreB: 10, torso: 13, head: 14, thF: 16, shF: -20 }], [6.4, 'stand', { x: -310, armF: 62, foreF: 122, armB: 84, foreB: 14, torso: 16, head: 18, thF: 18, shF: -24 }]),
      ],
    },
    d2g: {
      set: 'liseroom', length: 5.8, cam: cam(-0.2, 4.2, 1, 0.2, 3.8, 1.14, 0.8, 4.8), phonePan: [[0, -1.6], [3.9, -1.6], [5.4, 3.4]],
      amb: [...DAY, 0.24], lights: [L.side(1.5, DAY, [-6, 9, 1], 11), L.lamp([-1.6, 4.4, -1.0], 0.7, 4, { color: DAY, flicker: 0 }), L.lamp([5.6, 6.0, -1.8], 1.15, 4.4)],
      book: ['“Suddenly he stooped down and kissed her on her lips.” (V.1)', 'Her mother: “I’ve run down to meet you on the stairs … I heard it all; I almost dropped.” (V.1)', '“Sitting in your invalid chair you must have thought over many things already.” (V.1)'],
      ours: 'The missing wall, and how close to the door the mother stands.',
      cast: [
        A('lise', -3.0, -4.0, { size: 1.12, still: true }, [0, 'sit', { y: -62, torso: 6, armF: 60, foreF: 126 }], [1.4, 'sit', { y: -62, torso: 4, armF: 66, foreF: 30 }], [2.6, 'sit', { y: -62, torso: 6, armF: 60, foreF: 34, head: 10 }], [4.2, 'sit', { y: -62, torso: 8, armF: 58, foreF: 40, armB: 60, foreB: 50, head: 14 }], [5.8, 'sit', { y: -62, torso: 8, armF: 58, foreF: 40, armB: 60, foreB: 50, head: 14 }]),
        A('alyosha', -0.35, -3.85, { size: 1.2, face: -1 }, [0, 'stand', { x: -40 }], [1.4, 'stand', { x: -10, armF: 60, foreF: 20, head: -8 }], [2.4, 'bowed', { armF: 60, foreF: 20, torso: -30 }], [3.2, { torso: -66, head: 6, armF: 84, foreF: 30, armB: 30, foreB: 30, x: 14 }], [5.8, { torso: -67, head: 6, armF: 84, foreF: 30, armB: 30, foreB: 30, x: 14 }]),
        A('khokhlakova', 4.6, -2.9, { size: 1.18, face: -1 }, [0, 'stand', { x: -160, head: -4 }], [1.0, 'walkA', { x: -60 }], [1.8, 'listen', { x: 10, torso: -14, armF: 66, foreF: 126, head: -4 }], [3.4, 'listen', { x: 14, torso: -18, armF: 66, foreF: 126, head: -8 }], [4.4, 'recoil', { x: 0, torso: 10, head: 16, armF: 70, foreF: 116 }], [5.8, 'recoil', { x: -4, torso: 14, head: 20, armF: 66, foreF: 126, armB: 110, foreB: 30 }]),
      ],
    },
    d2h: {
      set: 'gardenseat', length: 6.0, cam: cam(-0.8, 4.2, 1, 0.2, 3.9, 1.14, 0.8, 5), phonePan: [[0, -3.6], [1.4, -3.6], [3.2, 2.8]],
      amb: L.day, lights: [L.side(1.4, DAY, [7, 11, 4], 14), L.fill(0.7, DAY, [-7, 8, 5], 12)],
      book: ['“A man’s voice suddenly began singing in a sugary falsetto, accompanying himself on the guitar”. (V.2)', 'She wears “a light-blue dress with a train two yards long … her face was so round and terribly freckled”. (V.2)', '“An old green low garden-seat among the bushes on the left, by the fence.” (V.2)'],
      ours: 'How far away Alyosha is. In the book the seat is “not more than twenty paces” from him.',
      cast: [
        A('alyosha', -5.6, -7.1, { size: 1.24 }, [0, 'stand', { head: -8 }], [2.4, 'stand', { head: 4 }], [3.6, 'listen', { x: 40, armF: 60, foreF: 126, torso: -12 }], [6, 'listen', { x: 40, armF: 60, foreF: 126, torso: -14 }]),
        { ...A('smerdyakovGuitar', 1.15, -3.6, { size: 1.24, loop: [0.4, 2.0] }, ...throb(0, 6, 0.4, ['sit', { armF: 22, foreF: 66, armB: 58, foreB: 40, head: 14, torso: 4, thF: 90, shF: -70 }], ['sit', { armF: 14, foreF: 84, armB: 60, foreB: 44, head: 18, torso: 7, thF: 90, shF: -70 }])) },
        A('marya', 4.5, -3.2, { size: 1.14, face: -1 }, [0, 'pray', { head: 4 }], [1.8, 'stand', { armF: 40, foreF: 120, head: -10, torso: 5 }], [3.6, 'pray', { head: 6, torso: -4 }], [5.4, 'stand', { armF: 44, foreF: 118, head: -6, torso: 6 }]),
      ],
    },
    d2i: {
      set: 'tavern', length: 6.6, cam: cam(0.4, 4.3, 1, 1.0, 4.4, 1.28, 1, 5.4), phoneX: 1.6,
      amb: [...DAY, 0.2], lights: [L.side(1.35, DAY, [6, 9, 1], 11), L.fill(0.75, DAY, [-3, 7, 6], 10), L.lamp([0.6, 6.4, -2.2], 1.1, 2.8, { color: [1, 0.9, 0.66], flicker: 0, fade: [[3.4, 0], [5.4, 1]] })],
      book: ['“It’s not God that I don’t accept, Alyosha, only I most respectfully return Him the ticket.” (V.4)', '“‘That’s rebellion,’ murmured Alyosha, looking down.” (V.4)', '“And cherry jam? They have it here.” Behind a screen, near the buffet; “an old retired military man drinking tea in a corner”. (V.3)'],
      ours: 'The ticket itself. In the book it is only a figure of speech.',
      cast: [
        { ...A('ivanTicket', -0.55, -4.0, { size: 1.22 }, [0, 'sit', 'talk'], [1.2, 'sit', 'talk2', { torso: -6 }], [2.4, 'sit', { torso: -12, armF: 70, foreF: 50, armB: 60, foreB: 60 }], [3.2, 'sit', { torso: 2, armF: 30, foreF: 60 }], [4.4, 'stand', { x: 26, torso: 4, armF: 130, foreF: 20, head: 14, y: -10 }], [5.2, 'stand', { x: 26, torso: 7, armF: 150, foreF: 8, head: 22 }], [6.6, 'stand', { x: 26, torso: 7, armF: 152, foreF: 6, head: 22, armB: 20, foreB: 30 }]), when: { held: [3.7, 99] } },
        A('alyosha', 4.4, -4.0, { size: 1.18, face: -1 }, [0, 'sit', { armF: 50, foreF: 60 }], [2.4, 'sit', { torso: -4, head: 2 }], [4.2, 'sit', { torso: 2, head: 4 }], [5.6, 'sit', { torso: -8, head: -26, armF: 44, foreF: 60 }]),
      ],
    },
    d2j: {
      set: 'dungeon', length: 7.4, cam: cam(-1.2, 4.6, 1.02, 0.9, 4.3, 1.1, 3.6, 6.4), phonePan: [[0, -2.2], [4.4, -2.2], [6.0, 4.4]],
      amb: L.night, lights: [L.lamp([-3.2, 4.4, -6.0], 2.0, 5.2, { flicker: 0.08 }), L.lamp([4.95, 3.6, -2.0], 1.6, 4.4, { fade: [[3.6, 0.45], [5.6, 1]] }), L.fill(0.45, COLD, [-3, 11, 2], 12)],
      book: ['“The iron door of the prison is suddenly opened and the Grand Inquisitor himself comes in with a light in his hand.” (V.5)', '“He suddenly approached the old man in silence and softly kissed him on his bloodless aged lips.” (V.5)', '“‘That’s plagiarism,’ cried Ivan, highly delighted. ‘You stole that from my poem.’” (V.5)'],
      ours: 'Playing the poem and the tavern side by side, so that the second kiss can answer the first.',
      cast: [
        A('inquisitor', -4.95, -7.4, { size: 1.42 }, [0, 'stand', { x: -130, armF: 60, foreF: 70 }], [0.8, 'walkA', { x: -60, armF: 60, foreF: 70 }], [1.5, 'stand', { armF: 70, foreF: 66, head: 4 }], [2.6, 'stand', { armF: 70, foreF: 66, armB: 84, foreB: 20, torso: -6 }], [3.4, 'stand', { armF: -14, foreF: 14, head: 2 }], [4.6, 'stand', { armF: -20, foreF: 12, head: 2, torso: 3 }], [7.4, 'stand', { armF: -20, foreF: 12, head: 2, torso: 3 }]),
        A('prisoner', -1.0, -7.4, { size: 1.44, face: -1 }, [0, 'stand', { armF: 20, foreF: 60, armB: 20, foreB: 60, head: -8 }], [3.0, 'stand', { armF: 20, foreF: 60, armB: 20, foreB: 60, head: -4 }], [3.6, 'walkA', { x: 80 }], [4.2, 'stand', { x: 146, armF: 70, foreF: 50, armB: 60, foreB: 50, torso: -4, head: 2 }], [7.4, 'stand', { x: 152, armF: 70, foreF: 50, armB: 60, foreB: 50, torso: -5, head: 2 }]),
        A('ivan', 3.1, -4.0, { size: 1.16 }, [0, 'sit', 'talk'], [1.6, 'sit', 'talk2'], [3.2, 'sit', 'talk', { head: -6 }], [5.0, 'sit', { head: -10 }], [6.2, 'sit', { head: 6, torso: 4 }], [7.4, 'sit', { head: 8, torso: 4 }]),
        A('alyosha', 6.75, -3.9, { size: 1.14, face: -1 }, [0, 'sit'], [3.8, 'sit', { torso: -6 }], [4.8, 'stand', { x: 10 }], [5.4, 'bowed', { x: 90, torso: -34 }], [6.2, { x: 124, torso: -62, head: 4, armF: 80, foreF: 30, armB: 60, foreB: 30 }], [7.4, { x: 126, torso: -62, head: 4, armF: 80, foreF: 30, armB: 60, foreB: 30 }]),
      ],
    },
    d2k: {
      set: 'gate', length: 6.4, cam: cam(-0.6, 4.4, 1, 0.8, 3.9, 1.18, 1.4, 5), phoneX: 1.0,
      amb: [...DUSK, 0.17], lights: [L.side(1.3, DUSK, [-8, 6, 3], 14), L.fill(0.6, COLD, [7, 9, 4], 11), L.lamp([1.6, 4.2, -1.2], 0.7, 3.8, { color: [1, 0.8, 0.6], flicker: 0 })],
      book: ['“On a bench in the gateway the valet Smerdyakov was sitting enjoying the coolness of the evening”. (V.6)', '“His left eye winked and he grinned as if to say, ‘Where are you going? You won’t pass by; you see that we two clever people have something to say to each other.’” (V.6)', '“The little curls combed forward on his forehead.” (V.6)'],
      ours: 'The shape of the gate.',
      cast: [
        A('ivan', -2.2, -2.9, { size: 1.24 }, ...walk(0, 1.8, -380, 0, {}), [2.4, 'stand', { head: 4, torso: 4 }], [3.8, 'stand', { torso: 8, head: 2, armF: 30, foreF: 80 }], [5.0, 'stand', { torso: 10, head: -8, armF: 40, foreF: 100, armB: 20, foreB: 90 }], [6.4, 'stand', { torso: 12, head: -10, armF: 40, foreF: 104, armB: 20, foreB: 92 }]),
        A('smerdyakov', 3.3, -3.7, { size: 1.2, face: -1 }, [0, 'sit', { thF: 100, shF: -60 }], [1.8, 'sit', { thF: 100, shF: -60, head: 8 }], [2.6, 'behind', { x: 10, torso: 3 }], [3.6, 'behind', { x: 60, torso: -5, head: 8, thF: 16, shF: -2 }], [4.6, 'talk', { x: 120, armB: -26, foreB: 40, torso: -8, head: 8, armF: 44, foreF: 80 }], [6.4, 'talk', { x: 130, armB: -26, foreB: 40, torso: -11, head: 10, armF: 50, foreF: 84, handF: 20, thF: 12 }]),
      ],
    },
    d2l: {
      set: 'ikonwall', with: { night: true }, length: 7.0, cam: cam(0, 4.4, 1, 0.9, 3.5, 1.2, 1.4, 6), phoneX: 1.4,
      amb: [...COLD, 0.06], lights: [L.lamp([0.0, 4.3, -5.0], 1.9, 5.2, { flicker: 0.05 }), L.lamp([-6.2, 3.6, -3.4], 1.3, 4.6), L.lamp([2.0, 2.8, -1.2], 1.5, 4.4, { fade: [[2.4, 0.1], [5.6, 1]], flicker: 0.03 }), L.fill(0.3, COLD, [7, 9, 5], 11)],
      book: ['He “sank slowly from his chair on to his knees, then bowed his face to the ground, stretched out his arms and as though in joyful ecstasy, praying and kissing the ground, quietly and joyfully gave up his soul to God”. (VI.3)', '“He turned pale and pressed his hands to his heart.” (VI.3)'],
      ours: 'His string breaks after this scene. It is the first of three.',
      cast: [
        A('zosima', 0.1, -4.0, { size: 1.24 }, [0, 'sit', 'talk', { y: -70 }], [1.0, 'sit', { y: -70, armF: 70, foreF: 40, head: 6 }], [2.0, 'sit', { y: -70, armF: 34, foreF: 122, armB: 30, foreB: 118, head: -8, torso: -6 }], [3.2, 'kneel', { x: 96, y: -78, armF: 34, foreF: 116, armB: 30, foreB: 112, skU: 40, skL: -130, torso: -14 }], [4.6, { x: 90, y: -72, torso: -72, head: -4, skU: 40, skL: -130, armF: 120, foreF: 20, armB: 130, foreB: 16 }], [5.6, { x: 92, y: -72, torso: -103, head: -8, skU: 40, skL: -130, armF: 172, foreF: 4, armB: 182, foreB: 4 }], [7.0, { x: 92, y: -72, torso: -103, head: -8, skU: 40, skL: -130, armF: 174, foreF: 2, armB: 184, foreB: 2 }]),
        A('alyosha', 5.35, -3.5, { size: 1.18, face: -1 }, [0, 'sit', { y: -150, skU: 60, skL: -110 }], [2.2, 'kneel'], [3.2, 'kneel', 'plead'], [5.4, 'kneel', 'plead', { torso: -18, armF: 56, foreF: 10 }], [6.8, 'kneel', 'hideFace', { torso: -16 }]),
        A('paissy', 6.95, -4.0, { size: 1.18, face: -1 }, [0, 'folded'], [2.4, 'stand', { torso: -10, armF: 60, foreF: 30 }], [5.4, 'pray', { torso: -12 }], [7, 'bowed', 'pray', { torso: -22 }]),
        A('monk', -2.55, -4.0, { size: 1.18 }, [0, 'folded', { head: -6 }], [2.4, 'recoil', { torso: -10 }], [4.4, 'kneel', 'pray'], [6.8, 'kneel', 'pray', { torso: -22 }]),
        A('monkYoung', -4.35, -3.3, { size: 1.2 }, [0, 'stand'], [2.6, 'stand', { torso: -10, armF: 40 }], [5.0, 'kneel', 'pray'], [6.8, 'kneel', 'hideFace', { torso: -14 }]),
      ],
    },
  });
  KT.PLATES = KT.EVENTS.filter(e => KT.CUES[e.id]).map(e => e.id);
})();
