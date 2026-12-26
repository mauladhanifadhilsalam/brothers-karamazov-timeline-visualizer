/* The two months, November, the trial, the epilogue. See cues.js for what a cue holds, poses.js for the shorthand. */
(() => {
  const KT = (window.KT ||= {});
  const { P, A, walk, L, HUES: { GOLD, DAY, COLD, DAWN, DUSK, SNOWY } } = KT;
  const cam = (x0, y0, z0, x1 = x0, y1 = y0, z1 = z0, a = 0.8, b = 5) => ({ from: [x0, y0, z0], to: [x1, y1, z1], over: [a, b] });
  const throb = (t0, t1, step, a, b) => { const o = []; for (let t = t0, i = 0; t <= t1 + 0.001; t += step, i++) o.push([t, ...(i % 2 ? b : a)]); return o; };
  const HIDE = { y: -30 };
  /* The telegram runs along the wire: the same sagging line the set draws. */
  const wire = () => { const E = [[-18, 9.4], [-11.5, 9.4], [-5.2, 9.1], [1.4, 8.9], [8.2, 9.2], [15, 9.2]], out = []; for (let i = 0; i <= 26; i++) { const x = -15 + i * 1.1, k = E.findIndex((e, j) => j < 5 && x <= E[j + 1][0]), a = E[k], b = E[k + 1], u = (x - a[0]) / (b[0] - a[0]); out.push([0.7 + i * 0.13, { x: x + 15, y: a[1] + (b[1] - a[1]) * u - Math.sin(u * 3.14) * 0.75 + 0.36 - 8.75 }]); } return out; };
  /* How the public sits: chairs are out of sight behind the row in front. */
  const SEAT = { y: -84 };

  Object.assign(KT.CUES, {
    /* ==================== The two months ==================== */
    g1: {
      set: 'sickbed', length: 5.8, cam: cam(0, 4.3, 1, 0.6, 3.7, 1.14, 0.8, 5), phonePan: [[0, -4.6], [1.6, -4.6], [3.4, 3.4]],
      amb: [...COLD, 0.17], lights: [L.side(1.2, COLD, [-7, 9, 1], 11), L.lamp([0.9, 5.2, -5.0], 1.3, 3.8), L.lamp([3.6, 5.0, -2.2], 1.1, 4.2, { color: [1, 0.88, 0.7], flicker: 0 })],
      book: ['“Three days after Mitya’s arrest, Grushenka was taken very ill and was ill for nearly five weeks. For one whole week she was unconscious.” (XI.1)', 'Old Maximov “arrived with her in rain and sleet, sat down on the sofa, drenched and scared, and gazed mutely at her with a timid, appealing smile”. (XI.1)', '“She called Fenya and told her to give him something to eat.” (XI.1)'],
      ours: 'The bedroom itself. In the book he arrives with her from Mokroye and she falls ill about three days after; the stage shows both.',
      line: 'Three days after the arrest Grushenka falls ill for nearly five weeks. Old Maximov, who came back with her soaked and frightened, simply stays.',
      cast: [
        A('grushenka', 4.5, -4.75, { y: 1.42, size: 1.1, still: true, when: { skU: [99, 100] } }, ...throb(0, 5.6, 0.8, ['onBack', { head: -8, armF: 34, foreF: 60 }], ['onBack', { head: 16, armF: 74, foreF: 88, torso: 3 }])),
        A('maximov', -6.3, -5.0, { size: 1.14, still: true }, ...throb(0, 1.5, 0.12, ['sit', 'hold', { y: -96, torso: -6, head: 2 }], ['sit', 'hold', { y: -96, torso: -3, head: 4 }]), [2.4, 'sit', 'hold', { y: -96, torso: -2, head: 10 }], [3.4, 'sit', { torso: -8, armF: 60, foreF: 40, armB: 54, foreB: 46, head: 8 }], [5.8, 'sit', { torso: -6, armF: 60, foreF: 44, armB: 54, foreB: 50, head: 12 }]),
        A('fenyaBread', -2.9, -3.7, { size: 1.12, face: -1 }, ...walk(0.6, 2.6, -200, 0, { armF: 50, foreF: 40 }), [3.2, 'offer', { torso: -6, head: -6 }], [5.8, 'offer', { torso: -7, head: -8 }]),
      ],
    },
    g2: {
      set: 'burial', length: 6.0, cam: cam(0, 4.5, 0.98, 0.3, 4.3, 1.08, 0.8, 5.2), phonePan: [[0, -1.6], [5.0, 2.0]],
      amb: [...COLD, 0.3], lights: [L.side(1.2, SNOWY, [7, 12, 3], 15), L.fill(0.6, DAY, [-6, 8, 6], 12)],
      book: ['Ivan “was not present at the funeral, which took place the day before he came back”. (XI.6)', 'Katerina, not knowing Ivan’s Moscow address, “telegraphed to her sister and aunt, reckoning on Ivan’s going to see them as soon as he arrived in Moscow. But he did not go to them till four days after his arrival.” (XI.6)'],
      ours: 'Everything you see. The book gives the burial half a sentence and names no mourners, so the stage shows none of the sons.',
      line: 'Fyodor Pavlovich is buried without Ivan. Nobody knows his Moscow address, and Katerina’s telegram waits four days for him at her aunt’s.',
      moves: { coffin: [[0, { x: -3.6 }], [0.3, { x: -3.6 }], [5.2, { x: 0 }]], pulse: wire() },
      cast: [
        A('priest', 4.1, -3.7, { size: 1.06 }, ...walk(0.2, 5.0, -340, 0, { armF: 60, foreF: 70 }), [6, 'pray', { head: -20 }]),
        A('peasantA#2', -2.3, -4.6, { size: 0.93 }, ...walk(0.3, 5.2, -387, 0, { armF: 150, foreF: 20, armB: 150, foreB: 16 }, 0.5)),
        A('peasantB#2', 2.2, -4.6, { size: 0.9 }, ...walk(0.3, 5.2, -400, 0, { armF: 150, foreF: 20, armB: 150, foreB: 16 }, 0.5)),
        A('peasantA', -1.6, -3.9, { size: 0.93 }, ...walk(0.3, 5.2, -387, 0, { armF: 158, foreF: 12 }, 0.5)),
        A('peasantB', 1.6, -3.9, { size: 0.9 }, ...walk(0.3, 5.2, -400, 0, { armF: 158, foreF: 12 }, 0.5)),
        A('grigory', -5.3, -3.6, { size: 1.06 }, ...walk(0.4, 5.4, -340, 0, { head: -18, torso: -8 }, 0.55)),
        A('marfa', -6.7, -3.9, { size: 1.0 }, ...walk(0.5, 5.6, -350, 0, { head: -16, torso: -6 }, 0.55)),
      ],
    },
    g3: {
      set: 'ward', length: 6.0, cam: cam(0, 4.3, 1, -0.9, 3.7, 1.18, 0.8, 5), phonePan: [[0, 5.0], [0.8, 5.0], [2.4, -2.3]],
      amb: [...DAY, 0.24], lights: [L.side(1.3, DAY, [-2, 11, 2], 13), L.fill(0.5, COLD, [6, 7, 5], 10), L.lamp([-3.6, 4.4, -1.8], 0.7, 3.4, { color: DAY, flicker: 0 })],
      book: ['“Smerdyakov was lying on a truckle-bed in a separate ward. There was only one other bed in the room, and in it lay a tradesman of the town, swollen with dropsy, who was obviously almost dying”. (XI.6)', '“Smerdyakov grinned uncertainly on seeing Ivan, and for the first instant seemed nervous.” (XI.6)'],
      ours: 'The windows and the size of the ward. Alyosha has already named Smerdyakov to Ivan, out in the town, and is not here.',
      line: 'Five days too late, Ivan is back. In the hospital the valet reminds him, very calmly, that he gave warning of the fit, and that Ivan went away all the same.',
      cast: [
        A('smerdyakovBed', -5.1, -3.95, { y: 1.12, size: 1.14, still: true }, [0, { y: -166, thF: 88, shF: 2, thB: 82, shB: 4, torso: 26, head: -6, armF: 30, foreF: 40, armB: 24, foreB: 50 }], [1.6, { y: -166, thF: 88, shF: 2, thB: 82, shB: 4, torso: 16, head: 2, armF: 30, foreF: 50, armB: 30, foreB: 60 }], [3.0, { y: -166, thF: 88, shF: 2, thB: 82, shB: 4, torso: 8, head: 2, armF: 60, foreF: 84, handF: 10, armB: 30, foreB: 60 }], [6, { y: -166, thF: 88, shF: 2, thB: 82, shB: 4, torso: 9, head: 6, armF: 58, foreF: 92, handF: 10, armB: 30, foreB: 60 }]),
        A('ivan', 1.1, -3.5, { size: 1.24, face: -1 }, ...walk(0, 1.4, -260, 0), [2.2, 'stand', { torso: -18, head: 6, armF: 70, foreF: 30, armB: 20, foreB: 50, x: 40 }], [3.4, 'stand', { torso: -8, x: 34, armF: 36, foreF: 60 }], [4.6, 'recoil', { torso: 6, x: 10, armF: 36, foreF: 112, armB: 10, foreB: 20, head: -10 }], [6, 'stand', { torso: 4, x: 6, armF: 40, foreF: 124, head: -18 }]),
      ],
    },
    g4: {
      set: 'cottage', length: 6.0, cam: cam(0.3, 4.3, 1, 2.2, 3.7, 1.18, 0.8, 4.4), phonePan: [[0, -1.2], [1.6, 0.4], [3.0, 3.6]],
      amb: L.dim, lights: [L.lamp([1.0, 3.5, -2.4], 2.2, 5.0), L.lamp([-7.4, 1.4, -4.4], 1.4, 3.4, { color: [1, 0.6, 0.3] }), L.fill(0.55, COLD, [5, 8, 6], 11), L.side(0.5, COLD, [-6, 9, 3], 12)],
      book: ['“The walls were gay with blue paper, which was a good deal used however, and in the cracks under it cockroaches swarmed in amazing numbers, so that there was a continual rustling from them.” (XI.7)', '“Ivan jumped up and struck him with all his might on the shoulder, so that he fell back against the wall.” (XI.7)', '“He dried his eyes with a very dirty blue check handkerchief and sank into quiet weeping.” (XI.7)'],
      ours: 'Nothing much: the stove, the pink cloth, the geraniums, the ikons and the little samovar are all on the page.',
      line: 'A fortnight later Ivan goes to him again. Smerdyakov tells him to his face that he wanted his father dead. Ivan hits him, and the valet weeps.',
      cast: [
        A('ivan', -1.3, -2.8, { size: 1.24 }, [0, 'folded'], [1.1, 'listen', { x: 20, torso: -10 }], [1.8, 'strike', { x: 90, torso: 10 }], [2.1, 'strike', { x: 180, torso: 12 }], [2.35, 'struck', { x: 236, armF: 82, foreF: 6, torso: -20, head: 0 }], [3.2, 'stand', { x: 210, torso: -6, armF: 24, foreF: 60 }], [6, 'folded', { x: 206, head: -6 }]),
        A('smerdyakovHanky', 4.1, -3.7, { size: 1.18, face: -1, when: { held: [3.0, 99] } }, [0, 'behind', { head: 6 }], [1.2, 'talk', { head: 8 }], [2.1, 'talk', { head: 8 }], [2.3, 'recoil', { x: -40, torso: 18, head: 14 }], [2.6, 'recoil', { x: -90, torso: 14, head: 22 }], [3.4, 'sit', { x: -96, torso: -6, head: -10, armF: 62, foreF: 118 }], ...throb(3.8, 6, 0.36, ['sit', { x: -96, torso: -12, head: -16, armF: 62, foreF: 124, armB: 40, foreB: 60 }], ['sit', { x: -96, torso: -7, head: -10, armF: 62, foreF: 124, armB: 40, foreB: 60 }])),
      ],
    },
    g5: {
      set: 'proof', length: 6.0, cam: cam(0, 4.6, 0.98, 0.8, 4.2, 1.1, 0.8, 5), phonePan: [[0, -2.6], [1.6, -2.6], [3.6, 3.6]],
      amb: [1, 0.95, 0.85, 0.24], lights: [L.lamp([-4.8, 4.2, -2.0], 1.8, 4.4), L.fill(0.75, DAY, [2, 9, 5], 13), L.side(0.7, GOLD, [8, 6, 1], 10)],
      book: ['Katerina “went to her writing-table, opened a box standing on it, took out a sheet of paper and laid it before Ivan”. (XI.7)', '“The letter was written on a dirty piece of ordinary paper of the cheapest kind. It had been provided by the tavern and there were figures scrawled on the back of it.” (XI.7)', 'Ivan “had spoken of” it as a “mathematical proof”. (XII.5)'],
      ours: 'The letter as large as the wall, with the drunken writer cut out of it. The scribble is not real writing.',
      line: 'Katerina shows Ivan a letter Dmitri wrote her, drunk, in a tavern: he will kill his father if he must. Ivan is relieved. So the murderer is Dmitri.',
      cast: [
        A('katerinaLetter', -1.9, -2.7, { size: 1.26 }, [0, 'stand', { x: -110, armF: 40, foreF: 40 }], [1.2, 'walkA', { x: -60, armF: 60, foreF: 40 }], [1.8, 'stand', { x: -20, armF: 70, foreF: 30 }], [2.6, 'offer', { x: 0, armF: 92, foreF: 4, torso: -5, head: 6 }], [6, 'offer', { x: 0, armF: 94, foreF: 4, torso: -5, head: 9 }]),
        A('ivan', 5.2, -2.9, { size: 1.26, face: -1 }, [0, 'headInHands', { torso: -8 }], [1.8, 'folded', { torso: -4 }], [3.0, 'listen', { x: 40, torso: -14, armF: 70, foreF: 30, head: 8 }], [4.4, 'stand', { x: 36, torso: 4, armF: 28, foreF: 110, head: 10 }], [6, 'stand', { x: 34, torso: 8, armF: 14, foreF: 40, armB: 6, foreB: 26, head: 16 }]),
      ],
    },

    /* ==================== November ==================== */
    n1: {
      set: 'market', length: 6.2, cam: cam(-0.4, 4.4, 0.98, 0.2, 3.8, 1.12, 0.8, 5), phonePan: [[0, -2.6], [2.0, -0.6], [4.8, 1.2]], snow: 0.9,
      amb: [...SNOWY, 0.34], lights: [L.side(1.5, SNOWY, [-7, 12, 4], 15), L.fill(0.7, DAY, [6, 8, 6], 12), L.lamp([0.2, 3.4, -0.8], 0.7, 4, { color: SNOWY, flicker: 0 })],
      book: ['“That peasant’s beard’s frozen”; “his long fair beard was all white with frost”. (X.3)', 'The dog “walked on his hind legs, lay on his back with his paws in the air, rigid as though he were dead … He was blind in his right eye, and his left ear was torn.” (X.1)', '“What’s blasted my reputation more than anything here was that cursed goose.” (X.5)'],
      ours: 'The goose under the cart is from an earlier market day, a story Kolya tells later that morning.',
      line: 'Kolya Krasotkin, nearly fourteen and proud of it, has kept away from the dying Ilyusha for a reason. Today he is going, with a shaggy dog he calls Perezvon.',
      cast: [
        A('perezvon', 0.4, -2.5, { size: 1.12 }, ...throb(0, 1.4, 0.18, [{ x: -120, armF: 24, thF: -18, armB: -18, thB: 20, tails: 14 }], [{ x: -60, armF: -18, thF: 18, armB: 22, thB: -16, tails: -8 }]), [1.8, { x: 0, tails: 10 }], [2.4, { x: 0, torso: 62, head: -46, armF: 34, armB: 50, tails: -20, thF: -8, thB: 6 }], ...throb(2.8, 6.0, 0.32, [{ x: 0, torso: 66, head: -50, armF: 30, armB: 60, tails: -30, thF: -8, thB: 6 }], [{ x: 0, torso: 60, head: -44, armF: 54, armB: 36, tails: 4, thF: -8, thB: 6 }])),
        A('kolya', -2.0, -2.9, { size: 1.12 }, ...walk(0, 1.6, -200, 0), [2.4, 'point', { armF: 74, handF: 10, head: -8 }], [3.6, 'raise', { armF: 116, foreF: 40, head: -4 }], [4.8, 'hip', { head: -6, armB: 60, foreB: 30 }], [6.2, 'hip', { head: 2, armB: 64, foreB: 30, torso: 4 }]),
        A('boySmurov', -4.2, -3.4, { size: 1.04 }, ...walk(0, 1.8, -220, 0), [2.6, 'recoil', { torso: 6, armF: 60, foreF: 90, head: -4 }], [4.0, 'rejoice', { armF: 100, armB: 110 }], [6.2, 'talk', { head: -6 }]),
        A('peasantFrost', 2.75, -3.9, { size: 1.18, face: -1 }, ...throb(0, 5.8, 0.34, ['stand', { armF: 62, foreF: 44, armB: 66, foreB: 40 }], ['stand', { armF: 40, foreF: 30, armB: 86, foreB: 20 }])),
        A('alyoshaOut', -6.6, -3.9, { size: 1.18 }, [0, 'stand', { x: -160 }], [3.0, 'stand', { x: -160 }], ...walk(3.4, 5.2, -160, 0), [6.2, 'talk', { head: -4 }]),
      ],
    },
    n2: {
      set: 'captainroom', length: 7.4, cam: cam(1.6, 4.3, 1.02, -0.4, 3.9, 1.08, 3.6, 6.2), phonePan: [[0, 3.6], [3.8, 3.6], [5.6, -3.2]],
      amb: [...DAY, 0.24], lights: [L.side(1.2, SNOWY, [-3, 9, 2], 11), L.lamp([4.6, 4.8, -2.6], 1.5, 4.6, { color: [1, 0.9, 0.74], flicker: 0.02 }), L.fill(0.5, DAY, [7, 8, 5], 11), L.lamp([-3.4, 3.2, -1.2], 0.9, 3.4, { color: COLD, flicker: 0, fade: [[4, 0.25], [5.4, 1.1]] })],
      book: ['“‘It’s ... Zhutchka!’ he cried suddenly, in a voice breaking with joy and suffering.” (X.5)', '“‘I don’t want a good boy! I don’t want another boy!’ he muttered in a wild whisper”. (X.7)', '“He broke off with a sob and sank on his knees before the wooden bench.” (X.7)', '“A large Russian stove … a string running across the room, and on it there were rags hanging.” (IV.6)'],
      ours: 'Joy and sentence share the stage. In the book the doctor speaks later, out in the passage.',
      line: 'Ilyusha believes he killed a dog with a pin in a crust of bread. Kolya’s Perezvon is that dog, alive. Then the doctor from Moscow gives his father the truth.',
      cast: [
        A('ilyushaBed', 5.9, -4.6, { y: 1.02, size: 1.1, face: -1, still: true }, [0, { y: -118, thF: 88, shF: 2, thB: 82, shB: 4, torso: 30, head: 8, armF: 30, foreF: 30 }], [1.8, { y: -118, thF: 88, shF: 2, thB: 82, shB: 4, torso: 20, head: 0, armF: 30, foreF: 40 }], [2.6, { y: -118, thF: 88, shF: 2, thB: 82, shB: 4, torso: -14, head: 4, armF: 84, foreF: 16, armB: 78, foreB: 20 }], [3.4, { y: -118, thF: 88, shF: 2, thB: 82, shB: 4, torso: -24, head: -8, armF: 78, foreF: 40, armB: 70, foreB: 50 }], [7.4, { y: -118, thF: 88, shF: 2, thB: 82, shB: 4, torso: -26, head: -10, armF: 78, foreF: 44, armB: 70, foreB: 54 }]),
        A('perezvon', 3.5, -4.1, { size: 1.16 }, ...throb(0, 1.4, 0.18, [{ x: -520, y: -4, armF: 26, thF: -20, armB: -20, thB: 22 }], [{ x: -330, y: 4, armF: -20, thF: 20, armB: 24, thB: -18 }]), [1.7, { x: -170, y: 60, torso: 24, armF: 60, armB: 50, thF: -40, thB: -30 }], [2.1, { x: -30, y: 128, torso: 4, armF: 20, thF: -14 }], ...throb(2.4, 7.4, 0.22, [{ x: 0, y: 124, torso: 12, head: 10, tails: 26, armF: 8 }], [{ x: 0, y: 124, torso: 12, head: 14, tails: -16, armF: 8 }])),
        A('kolya', 0.9, -3.3, { size: 1.12 }, [0, 'behind', { head: 6 }], [1.3, 'raise', { armF: 120 }], [2.4, 'point', { torso: -8 }], [3.6, 'hip', { head: 8, torso: 5 }], [7.4, 'hip', { head: 4, torso: 4 }]),
        A('boySmurov', 3.0, -5.5, { size: 1.06 }, [0, 'stand'], [2.6, 'rejoice'], [4, 'stand', { armF: 60, foreF: 90 }], [7.4, 'stand', { armF: 60, foreF: 90, head: -8 }]),
        A('alyoshaCoat', -0.7, -4.9, { size: 1.18 }, [0, 'stand', { head: -6 }], [2.6, 'pray', { head: -4 }], [4.8, 'stand', { armF: 30, foreF: 100 }], [5.2, 'stand', { armF: 30, foreF: 100, turn: -1 }], [7.4, 'stand', { armF: 60, foreF: 30, head: -16, turn: -1 }]),
        A('snegiryovBare', -1.7, -2.7, { size: 1.16 }, [0, 'plead'], [2.6, 'rejoice', { head: 10 }], [3.6, 'rejoice', { armF: 120, head: 6 }], [3.9, 'stand', { turn: 1 }], [4.15, 'stand', { turn: -1 }], [4.7, 'plead', { turn: -1, x: -20 }], [5.3, 'rejoice', { turn: -1, head: 20, x: -20 }], [6.2, 'kneel', { turn: -1, x: -60, torso: -34, head: -20, armF: 80, foreF: 130, armB: 76, foreB: 128 }], [6.8, 'kneel', { turn: -1, x: -60, torso: -40, head: -26, armF: 80, foreF: 130, armB: 76, foreB: 128 }], [7.4, 'kneel', { turn: -1, x: -60, torso: -35, head: -22, armF: 80, foreF: 130, armB: 76, foreB: 128 }]),
        A('doctorMoscow', -6.0, -3.5, { size: 1.2 }, [0, 'stand', { x: -200 }], [3.4, 'stand', { x: -200 }], [4.2, 'stand', { x: 0, armF: 20, foreF: 90 }], [5.2, 'stand', { x: 0, head: -10, armF: 60, foreF: 60, handF: 20 }], [6.2, 'stand', { x: 0, armF: 16, foreF: 80, torso: 5, head: 6 }], [7.4, 'stand', { x: 0, armF: 16, foreF: 80, torso: 6, head: 8 }]),
      ],
    },
    n3: {
      set: 'cardroom', length: 5.8, cam: cam(0, 4.4, 0.98, -0.6, 4.0, 1.12, 0.8, 5), phonePan: [[0, 3.0], [1.0, 3.0], [2.8, -3.0]],
      amb: L.dim, lights: [L.lamp([0, 3.9, -1.2], 2.4, 5.4), L.lamp([6.2, 3.9, -2.2], 1.0, 3.4), L.fill(0.6, DAY, [-6, 8, 6], 12), L.side(0.4, COLD, [7, 9, 2], 10)],
      book: ['“A pack of cards dealt for a game of ‘fools’ lay on the table.” (XI.1)', 'Maximov “lay, half-reclining, on it. He wore a dressing-gown and a cotton nightcap, and was evidently ill and weak”. (XI.1)', '“She leapt up from her chair to meet him”. (XI.1)'],
      ours: 'Mme Khokhlakova and her injured foot come next, in another house. This stage keeps to Grushenka.',
      line: 'It is the day before the trial, and Grushenka is jealous of everyone. Ivan and Mitya have a secret, she says, and Alyosha must find out what it is.',
      cast: [
        A('grushenka', -4.4, -2.9, { size: 1.24 }, [0, 'sit', { y: -60 }], [0.8, 'stand', { x: 20, armF: 60, foreF: 50 }], [1.8, 'beckon', { x: 30, torso: -6 }], [3.0, 'talk2', { x: 30, torso: -10, head: 4 }], [4.0, 'heart', { x: 24, torso: 6, head: 12 }], [5.0, 'plead', { x: 36 }], [5.8, 'plead', { x: 36, torso: -14 }]),
        A('alyoshaCoat', 4.5, -3.0, { size: 1.24, face: -1 }, ...walk(0, 1.3, -230, 0), [2.4, 'listen'], [4.2, 'stand', { armF: 30, foreF: 90, head: -6 }], [5.8, 'talk', { head: -2 }]),
        A('maximovCap', -1.5, -4.75, { y: 1.1, size: 1.14, still: true }, [0, { y: -166, thF: 84, shF: -6, thB: 88, shB: 2, torso: 36, head: -14, armF: 40, foreF: 50 }], [2.0, { y: -166, thF: 84, shF: -6, thB: 88, shB: 2, torso: 28, head: -4, armF: 60, foreF: 90 }], [5.8, { y: -166, thF: 84, shF: -6, thB: 88, shB: 2, torso: 32, head: 4, armF: 44, foreF: 70 }]),
      ],
    },
    n4: {
      set: 'liseroom', with: { night: true }, length: 6.4, cam: cam(-0.6, 4.2, 1.02, 1.2, 3.8, 1.2, 0.8, 4.6), phonePan: [[0, -1.6], [1.6, -1.2], [3.2, 1.6]],
      amb: [1, 0.86, 0.72, 0.12], lights: [L.lamp([-4.6, 4.6, -2.6], 1.5, 4.6), L.lamp([1.2, 3.6, -1.4], 1.5, 3.4, { fade: [[1.6, 0.35], [3.4, 1]] }), L.lamp([5.6, 6.0, -1.8], 0.8, 4), L.fill(0.4, COLD, [-6, 8, 6], 11)],
      book: ['“He would hang there moaning and I would sit opposite him eating pineapple compote.” (XI.3)', '“As soon as Alyosha had gone, Lise unbolted the door, opened it a little, put her finger in the crack and slammed the door with all her might, pinching her finger.” (XI.3)', 'She “looked intently at her blackened finger and at the blood that oozed from under the nail”. (XI.3)'],
      ours: 'The same cut-away room as on Day 2, now after dark. The book has her walking again, and so does the stage.',
      line: 'Lise tells Alyosha she wants to do something wicked and be loved for it. When he has gone she shuts her own finger in the door, on purpose.',
      cast: [
        A('lise', 1.55, -3.7, { size: 1.18, still: true }, [0, 'stand', { x: -190, armF: 60, foreF: 60 }], [1.0, 'talk2', { x: -190, head: 8 }], [1.8, 'walkA', { x: -110 }], [2.4, 'stand', { x: -12, armF: 70, foreF: 16 }], [3.2, 'stand', { x: 0, armF: 84, foreF: 8, torso: -4, head: -6 }], [3.35, 'recoil', { x: 0, armF: 86, foreF: 4, armB: -30, foreB: 60, torso: 14, head: 24 }], ...throb(3.5, 4.5, 0.12, ['recoil', { x: 0, armF: 86, foreF: 4, armB: 40, foreB: 110, torso: 12, head: 22 }], ['recoil', { x: 0, armF: 86, foreF: 4, armB: 40, foreB: 114, torso: 15, head: 26 }]), [5.2, 'stand', { x: -30, armF: 58, foreF: 100, handF: 10, head: -8 }], [6.4, 'stand', { x: -34, armF: 60, foreF: 104, handF: 10, head: -12, torso: -4 }]),
        A('alyoshaCoat', 4.4, -2.9, { size: 1.18 }, [0, 'listen', { x: -40, turn: -1 }], [1.2, 'stand', { x: -40, turn: -1, head: -8 }], [1.45, 'stand', { x: -40, turn: 1 }], ...walk(1.7, 4.4, -40, 330, { head: -10 }), [6.4, 'stand', { x: 330 }]),
      ],
    },
    n5: {
      set: 'underground', length: 6.6, cam: cam(0, 5.4, 1.0, 0, 4.1, 0.98, 1.6, 5), phonePan: [[0, -1.6], [6, -0.6]],
      amb: [0.95, 0.92, 1, 0.13], lights: [L.lamp([1.2, 8.6, -4.6], 1.8, 4.6, { color: COLD, flicker: 0 }), L.lamp([-0.6, 6.8, -4.0], 1.0, 3.8, { color: DAY, flicker: 0 }), L.lamp([2.2, 2.0, -4.2], 2.0, 4.6, { fade: [[1.6, 0.2], [3.8, 1]] }), L.lamp([-3.4, 2.2, -4.2], 1.9, 4.4, { fade: [[1.6, 0.2], [3.8, 1]] })],
      moves: { hymn: [[0, { y: -30 }], [3.1, { y: -30 }], [3.15, { y: -1.2 }], [4.4, { y: 0 }]] },
      book: ['“These last two months I’ve found in myself a new man.” (XI.4)', '“There are numbers of them there, hundreds of them underground, with hammers in their hands.” (XI.4)', '“And then we men underground will sing from the bowels of the earth a glorious hymn to God, with Whom is joy.” (XI.4)'],
      ours: 'The earth cut open under the prison. The mines are in Siberia; Mitya only imagines them, and his cell stands on the thought.',
      line: 'Mitya has found a new man in himself. If they send him to the mines he will sing to God from under the ground. But Ivan has a plan: escape to America.',
      cast: [
        A('dmitri', -0.1, -6.3, { y: 5.0, size: 0.84, face: -1 }, [0, 'talk'], [1.2, 'heart', { torso: 4 }], [2.4, 'talk2', { head: 8 }], [3.4, 'talk2', { head: 18, armF: 84, foreF: 16, armB: 78, foreB: 16, torso: 6 }], [5, 'talk2', { head: 24, armF: 98, foreF: 10, armB: 90, foreB: 12, torso: 9 }], [6.6, 'talk2', { head: 22, armF: 92, foreF: 12, armB: 84, foreB: 14, torso: 8 }]),
        A('alyoshaCoat', -3.4, -6.7, { y: 5.12, size: 0.9 }, [0, 'sit', { torso: -4 }], [2.6, 'sit', { torso: -8, armF: 40, foreF: 80 }], [4.4, 'sit', { torso: 4, head: 14, armF: 40, foreF: 90 }], [6.6, 'sit', { torso: 5, head: 16, armF: 40, foreF: 90 }]),
        A('miner', -4.7, -5.6, { size: 0.86 }, ...throb(0, 3.0, 0.5, ['strike', { torso: 12 }], ['struck', { armF: 74, foreF: 10, torso: -26 }]), [3.8, 'lookUp', { armF: 20, foreF: 100 }], [6.6, 'lookUp', { armF: 30, foreF: 96, head: 30 }]),
        A('minerB', -1.8, -5.5, { size: 0.84 }, [0, 'stand', { torso: -10, head: -10, armF: 60, foreF: 20 }], [3.2, 'stand', { torso: -8, armF: 60, foreF: 20 }], [4.2, 'raise', { torso: 8, head: 26, armF: 128, foreF: 10 }], [6.6, 'raise', { torso: 10, head: 30, armF: 132, foreF: 10 }]),
        A('miner#2', 4.4, -5.5, { size: 0.86, face: -1 }, ...throb(0.25, 3.25, 0.5, ['strike', { torso: 12 }], ['struck', { armF: 74, foreF: 10, torso: -26 }]), [4.0, 'lookUp', { armF: 24, foreF: 100 }], [6.6, 'lookUp', { armF: 34, foreF: 96, head: 30 }]),
        A('peasantA', 1.9, -5.7, { size: 0.84, face: -1 }, [0, 'bowed', { torso: -40 }], [3.0, 'bowed', { torso: -36 }], [4.2, 'lookUp', 'heart', { head: 28 }], [6.6, 'lookUp', 'heart', { head: 32 }]),
      ],
    },
    n6: {
      set: 'lamppost', length: 6.6, cam: cam(-1.2, 4.6, 0.98, 0.2, 3.9, 1.16, 0.8, 5), phoneX: 0.1,
      amb: L.night, lights: [L.lamp([0, 6.6, -2.9], 2.7, 5.6), L.side(0.7, COLD, [8, 10, 3], 13), L.lamp([-6.4, 5.6, -5.8], 1.3, 3.2), L.fill(0.35, COLD, [-6, 8, 6], 11)],
      moves: Object.fromEntries([['bitsA', -1, 0, 0], ['bitsB', -0.4, 0.9, 0.18], ['bitsC', 0.2, -0.5, 0.36]].map(([id, dx, dy, d]) => [id, [[0, HIDE], [1.95 + d, HIDE], [1.96 + d, { x: 1.0, y: 4.0 }], [3.0 + d, { x: 4.2 + dx, y: 5.6 + dy, r: 1.6 }], [4.4 + d, { x: 9.6 + dx, y: 4.4 + dy * 2, r: 4.2 }], [5.6 + d, { x: 15, y: 6.4, r: 7 }]]])),
      book: ['“They were just under a lamp-post … he tore it into bits and threw it in the air. The bits were scattered by the wind.” (XI.5)', '“‘It was not you killed father, not you!’ Alyosha repeated firmly.” (XI.5)', '“You’ve said so to yourself many times, when you’ve been alone”. (XI.5)'],
      ours: 'Katerina watching from her window, and one lamp-post where the book has two.',
      line: 'Ivan tears up Lise’s letter unread. Alyosha stops him under a lamp: he knows what Ivan has been accusing himself of, alone at night. It was not you.',
      cast: [
        A('ivanLetter', 1.75, -3.0, { size: 1.3, when: { held: [0, 1.95] } }, ...walk(0, 1.0, -160, 0, { armF: 40, foreF: 70 }), [1.4, 'hold', { foreF: 90 }], [1.8, 'hold', { armF: 60, foreF: 70, armB: 66, foreB: 60 }], [2.05, 'raise', { armF: 120, armB: 90, foreB: 20 }], [2.8, 'stand'], [3.3, 'stand', { turn: -1 }], [4.2, 'recoil', { turn: -1, torso: 8 }], [5.4, 'recoil', { turn: -1, torso: 12, armF: 66, foreF: 100, x: 26 }], [6.6, 'stand', { turn: -1, torso: 8, armF: 40, foreF: 112, head: -10, x: 34 }]),
        A('alyoshaOut', -2.75, -2.9, { size: 1.28 }, ...walk(0.1, 1.2, -170, 0), [2.4, 'stand'], [3.4, 'talk', { torso: -4 }], [3.9, 'point', { armF: 78, foreF: 10, torso: -8, head: 4 }], [4.6, 'point', { armF: 84, foreF: 6, torso: -10, head: 6 }], [6.6, 'point', { armF: 82, foreF: 8, torso: -10, head: 6 }]),
        A('katerina', -6.55, -6.95, { y: 1.75, size: 1.02 }, [0, 'stand'], [2, 'stand', { armF: 50, foreF: 110 }], [6.6, 'stand', { armF: 52, foreF: 114, head: -8, torso: -5 }]),
      ],
    },
    n7: {
      set: 'cottage', with: { state: 'sofa' }, length: 7.4, cam: cam(-0.4, 4.3, 1.04, 0.8, 3.9, 1.14, 0.8, 5.4), phonePan: [[0, -2.4], [3.0, -2.4], [4.6, 3.2]],
      amb: [0.9, 0.86, 0.9, 0.1], lights: [L.lamp([1.55, 3.3, -2.3], 2.7, 5.2), L.lamp([-7.4, 1.4, -4.4], 1.2, 3.2, { color: [1, 0.55, 0.28] }), L.lamp([0.6, 5.4, -4.6], 1.2, 4, { fade: [[3.4, 0.1], [4.8, 1.2]] }), L.fill(0.3, COLD, [-5, 8, 6], 11)],
      moves: { shadow: [[0, { y: 14 }], [3.6, { y: 14 }], [4.8, { y: 0 }]], book: [[0, { x: 0 }], [5.8, { x: 0 }], [6.4, { x: 0.9 }]] },
      book: ['“He was wearing long white stockings and slippers. Slowly he took off his garter and fumbled to the bottom of his stocking.” (XI.8)', 'Ivan “knocked his back against the wall”. (XI.8)', '“He leaned right out of the window. I snatched up that iron paper-weight from his table … I swung it”. (XI.8)', 'He covers the money with The Sayings of the Holy Father Isaac the Syrian, “a thick book in yellow cover”. (XI.8)'],
      ours: 'The shadow on the wallpaper. He tells it; the stage lets the wall act it.',
      line: 'Smerdyakov draws three thousand roubles out of his stocking. He did it, he says, but Ivan was the real murderer: he taught him that everything is allowed.',
      cast: [
        A('smerdyakovNotes', -2.4, -4.3, { size: 1.18, still: true, when: { held: [2.5, 99] } }, [0, 'sit', { armF: 20, foreF: 40 }], [1.0, 'sit', { torso: -26, head: -6, armF: 44, foreF: 10, armB: 40, foreB: 10 }], [1.6, 'sit', { torso: -38, head: 0, armF: 36, foreF: -6, armB: 40, foreB: 0, shF: -70 }], [2.4, 'sit', { torso: -40, head: 2, armF: 34, foreF: -4, armB: 40, foreB: 0, shF: -64 }], [3.0, 'sit', { torso: -4, head: 6, armF: 74, foreF: 20, armB: 30, foreB: 50 }], [4.6, 'sit', { torso: 2, head: 10, armF: 78, foreF: 14, armB: 30, foreB: 50 }], [7.4, 'sit', { torso: 3, head: 13, armF: 76, foreF: 18, armB: 30, foreB: 54 }]),
        A('ivan', 4.7, -3.6, { size: 1.24, face: -1 }, [0, 'sit', { y: -70, x: 60 }], [1.2, 'sit', { y: -70, x: 60, torso: -8 }], [2.5, 'stand', { x: 50, torso: -6 }], [3.0, 'recoil', { x: -20, torso: 12, head: 10 }], [3.4, 'stand', { x: -78, torso: 8, head: 16, armF: -20, foreF: 6, armB: -34, foreB: 6 }], [5.6, 'stand', { x: -80, torso: 8, head: 14, armF: -22, foreF: 6, armB: -36, foreB: 6 }], [7.4, 'stand', { x: -80, torso: 6, head: 6, armF: 50, foreF: 124, armB: -30, foreB: 10 }]),
      ],
    },
    n8: {
      set: 'blizzard', length: 9.0, cam: cam(-0.8, 4.4, 0.98, 1.6, 3.9, 1.06, 1.2, 6), phonePan: [[0, -2.6], [2.4, -1.4], [6.0, 2.4], [9.0, 4.0]], snow: -5,
      amb: [0.76, 0.84, 1, 0.2], lights: [L.side(1.2, COLD, [-8, 9, 3], 14), L.fill(0.7, COLD, [5, 8, 5], 12), L.lamp([5.6, 2.8, -6.6], 1.6, 4), L.lamp([4.6, 2.6, -1.8], 1.4, 3.4, { fade: [[5.0, 0], [6.2, 1]] })],
      book: ['“Fine dry snow began falling thickly … soon there was a regular snowstorm.” (XI.8)', '“He made out at his feet the peasant he had knocked down, still lying senseless and motionless. The snow had almost covered his face.” (XI.8)', '“Ivan seized him and lifted him in his arms. Seeing a light in the little house to the right he went up, knocked at the shutters”. (XI.8)'],
      ours: 'The tree, the fence, the lantern, and how far off the light is.',
      line: 'Going to Smerdyakov, Ivan had knocked a singing drunkard into the snow and left him there. Going home, he picks the man up and pays to have him saved.',
      cast: [
        A('singer', 0.1, -2.9, { size: 1.16, still: true }, [0, 'onBack', { armF: 60 }], [2.6, 'onBack', { armF: 60 }], [3.8, 'onBack', { y: 8, x: -10, lean: 80, thF: 40, shF: -60, thB: 30, shB: -60, armF: -30, head: 20 }], [4.6, 'onBack', { y: 14, x: 20, lean: 78, thF: 44, shF: -64, thB: 34, shB: -60, armF: -36, head: 24 }], [6.4, 'onBack', { y: 14, x: 180, lean: 78, thF: 44, shF: -64, thB: 34, shB: -60, armF: -30, head: 22 }], [7.0, 'onBack', { y: 14, x: 184, lean: 82, thF: 14, shF: -10, thB: 8, shB: -8, armF: -30, head: 22 }], [9.0, 'onBack', { y: 14, x: 440, lean: 82, thF: 14, shF: -10, thB: 8, shB: -8, armF: -30, head: 22 }]),
        A('ivan', -0.5, -3.1, { size: 1.28 }, ...walk(0, 1.9, -520, -60, { torso: -14, head: 6, armF: 50, foreF: 100 }), [2.5, 'kneel', { x: -40, torso: -36, armF: 60, foreF: 20, armB: 60, foreB: 20 }], [3.0, 'kneel', { x: -40, torso: -34, armF: 70, foreF: 40, armB: 70, foreB: 40 }], [3.8, 'stand', { x: -30, torso: 6, armF: 40, foreF: 52, armB: 50, foreB: 40 }], ...walk(4.6, 6.4, 0, 145, { torso: 4, armF: 40, foreF: 52, armB: 50, foreB: 40 }, 0.45), [7.0, 'stand', { x: 148, torso: 4, armF: 40, foreF: 52, armB: 50, foreB: 40 }], ...walk(7.1, 9.0, 148, 380, { torso: -4, armF: 40, foreF: 52, armB: 50, foreB: 40 }, 0.38)),
        A('driver', 9.2, -3.3, { size: 1.16, face: -1 }, [0, 'stand'], [4.8, 'stand'], ...walk(4.9, 6.4, 0, 330, { armF: 100, foreF: 30 }, 0.3), [6.6, 'raise', { x: 340, armF: 110, foreF: 20 }], [7.0, 'bowed', { x: 360, torso: -26, armF: 60, foreF: 10, armB: 60, foreB: 10 }], ...walk(7.1, 9.0, 360, 104, { torso: -10, armF: 54, foreF: 30, armB: 50, foreB: 30 }, 0.38)),
      ],
    },
    n9: {
      set: 'cottage', with: { state: 'after' }, length: 6.0, cam: cam(-1.2, 5.0, 1.0, 0.2, 3.3, 1.42, 1.2, 5.6), phonePan: [[0, -3.4], [1.6, -3.4], [4.2, 0.4]],
      amb: [0.7, 0.8, 1, 0.13], lights: [L.lamp([0.3, 3.2, -2.3], 1.9, 3.6), L.side(0.7, COLD, [-7, 10, 3], 13), L.fill(0.4, COLD, [6, 8, 5], 12)],
      moves: { cord: [[0, { r: 0.05 }], [1, { r: -0.045 }], [2, { r: 0.036 }], [3, { r: -0.026 }], [4.2, { r: 0.016 }], [6, { r: 0 }]] },
      book: ['“On the table lay a note: ‘I destroy my life of my own will and desire, so as to throw no blame on any one.’” (XI.10)', '“I went in to clear away the samovar”. (XI.10)'],
      ours: 'He is not shown. In this theatre a life is a string, and his has been cut.',
      line: 'The night before the trial, a note is found on Smerdyakov’s table. It blames no one. It does not clear anyone either.',
      cast: [],
    },
    n10: {
      set: 'ivanroom', length: 7.2, cam: cam(0.4, 4.4, 1, 0.1, 4.0, 1.12, 0.8, 5), phonePan: [[0, -3.6], [1.2, -3.6], [2.6, 3.8], [4.2, 3.8], [5.4, -0.2]],
      amb: [0.9, 0.88, 1, 0.12], lights: [L.lamp([-2.0, 3.2, -2.4], 2.5, 5.0), L.lamp([4.8, 4.6, -2.4], 1.5, 4.4, { color: [1, 0.86, 0.66], fade: [[4.7, 1], [5.4, 0.25]] }), L.side(0.5, COLD, [-7, 10, 3], 12), L.lamp([0, 5.4, -6.9], 1.6, 3.2, { color: COLD, flicker: 0, fade: [[3.8, 0], [4.8, 1]] })],
      moves: { glass: [[0, HIDE], [2.39, HIDE], [2.4, { x: -2.6, y: 4.2 }], [2.7, { x: 1.0, y: 5.4, r: -3 }], [3.0, { x: 4.0, y: 3.9, r: -6 }], [3.01, HIDE]], shards: [[0, HIDE], [3.0, HIDE], [3.01, { x: 4.3, y: 3.8 }], [3.5, { x: 4.6, y: 1.0, r: 1 }], [3.9, { x: 4.6, y: -2.4, r: 1.4 }], [3.91, HIDE]] },
      book: ['“A brownish reefer jacket, rather shabby”; the visitor “sat exactly like a poor relation who had come down from his room to keep his host company at tea”. (XI.9)', '“With a wet towel on his head”. (XI.9)', '“Ivan suddenly snatched a glass from the table and flung it at the orator.” (XI.9)', '“Both candles had almost burnt out”. (XI.9)'],
      ours: 'His exit. In the book he is simply not there any more; in a theatre of strings he can be hauled up.',
      line: 'A shabby gentleman has let himself in, and he is the devil, or a fever. He bores Ivan with Ivan’s own ideas until Ivan throws a glass at him. Then someone knocks.',
      cast: [
        A('devil', 4.7, -4.35, { size: 1.2, face: -1, still: true }, [0, 'sit', { thF: 98, shF: -58, torso: 10, armF: 46, foreF: 96 }], [1.2, 'sit', { thF: 98, shF: -58, torso: 12, head: 8, armF: 74, foreF: 60 }], [2.2, 'sit', { thF: 98, shF: -58, torso: 12, head: 10, armF: 60, foreF: 96 }], [2.9, 'sit', { thF: 98, shF: -58, torso: 12, head: 10, armF: 62, foreF: 90 }], [3.2, 'recoil', { torso: 16, head: 12 }], ...throb(3.5, 4.3, 0.14, ['recoil', { torso: 6, armF: 40, foreF: 40 }], ['recoil', { torso: 2, armF: 60, foreF: 20 }]), [4.7, 'talk2', { head: 8 }], [4.9, 'limp', { y: 20 }], [5.5, 'limp', { y: 760 }], [7.2, 'limp', { y: 760 }]),
        A('ivanTowel', -4.7, -3.4, { size: 1.24, when: { held: [0, 2.4] } }, [0, 'headInHands', { torso: -10 }], [1.0, 'folded', { torso: -4, head: 4 }], [1.8, 'stand', { torso: -6, armF: 60, foreF: 40 }], [2.15, 'strike', { torso: 14 }], [2.4, 'struck', { armF: 84, foreF: 4, torso: -18, head: 8 }], [3.4, 'struck', { armF: 60, foreF: 20, torso: -14, head: 10 }], [4.8, 'recoil', { torso: 6, head: 6 }], [5.8, 'stand', { x: 60, torso: -4, head: 8, armF: 60, foreF: 30 }], [7.2, 'stand', { x: 64, torso: -5, head: 8, armF: 64, foreF: 30 }]),
        A('alyoshaOut', 0.1, -7.5, { y: 1.5, size: 1.1, face: -1 }, [0, 'stand', { y: -420 }], [3.6, 'stand', { y: -420 }], [4.3, 'stand', { y: 0, armF: 90, foreF: 70 }], ...throb(4.5, 6.3, 0.18, ['stand', { armF: 92, foreF: 74 }], ['stand', { armF: 84, foreF: 50 }]), [7.2, 'stand', { armF: 70, foreF: 80, head: -6 }]),
      ],
    },

    /* ==================== The trial ==================== */
    t1: {
      set: 'court', with: { view: 'wide' }, length: 6.4, cam: cam(-0.6, 4.7, 0.96, 0.6, 4.2, 1.1, 0.8, 5), phonePan: [[0, -4.0], [3.2, 2.2], [4.6, 4.2]],
      amb: [...DAY, 0.26], lights: [L.side(1.3, DAY, [6, 12, 3], 15), L.fill(0.6, DAY, [-6, 8, 5], 12), L.lamp([0, 4.2, -2.0], 1.3, 4.2, { color: DAY, flicker: 0 })],
      book: ['“He looked an awful dandy in a brand-new frock-coat.” “He walked in with his yard-long strides, looking stiffly straight in front of him”. (XII.1)', 'On the table lay “Fyodor Pavlovitch’s white silk dressing-gown, stained with blood; the fatal brass pestle”. (XII.1)', 'The President was “a short, stout, thick-set man of fifty … and a red ribbon”; Fetyukovitch “a tall, spare man, with long thin legs”. (XII.1)'],
      ours: 'The three witnesses waiting together in front. In the book they are called one by one.',
      line: 'Two months later the court is packed. Mitya strides in like a dandy, in a new coat and black gloves, and pleads not guilty beside his father’s bloody dressing-gown.',
      cast: [
        A('president', 0.2, -7.6, { y: 1.5, size: 1.0 }, [0, 'stand', { armF: 40, foreF: 60 }], [4.6, 'stand', { armF: 70, foreF: 30, torso: -6 }], [6.4, 'stand', { armF: 72, foreF: 30, torso: -7 }]),
        A('judge', 2.6, -7.6, { y: 1.5, size: 0.94, face: -1 }, [0, 'folded'], [6, 'folded', { head: -8 }]),
        A('judgeB', -3.6, -7.6, { y: 1.5, size: 0.94 }, [0, 'folded'], [6, 'folded', { head: 6 }]),
        A('fetyukovich', 3.9, -4.7, { size: 1.12, face: -1 }, [0, 'stand', { armF: 20, foreF: 80 }], [3.6, 'bowed', { torso: -14, armF: 30, foreF: 40 }], [6.4, 'stand', { torso: -5, armF: 26, foreF: 96, head: -4 }]),
        A('prosecutor', -2.95, -4.7, { size: 1.12 }, [0, 'folded'], [4.0, 'point', { armF: 74, foreF: 20 }], [6.4, 'folded', { torso: 4 }]),
        A('dmitriCourt', 5.7, -3.2, { size: 1.24 }, ...walk(0, 3.0, -840, 0, { head: 4, torso: 4 }, 0.5), [3.4, 'stand', { torso: 5, head: 6 }], [3.7, 'stand', { turn: -1, torso: 5 }], [4.8, 'raise', { turn: -1, armF: 128, torso: 5, head: 8 }], [6.4, 'raise', { turn: -1, armF: 124, foreF: 20, torso: 5, head: 8 }]),
        A('katerinaBlack', -3.7, -2.5, { size: 1.12 }, [0, 'sit', SEAT], [3.0, 'sit', SEAT, { head: 6 }], [6.4, 'sit', SEAT, { head: -10 }]),
        A('grushenkaBlack', -5.2, -2.6, { size: 1.12 }, [0, 'sit', SEAT, { head: 6 }], [2.4, 'sit', SEAT, { head: 10, torso: -8 }], [6.4, 'sit', SEAT, { armF: 40, foreF: 116 }]),
        A('alyoshaCoat', -6.7, -2.7, { size: 1.12 }, [0, 'sit', SEAT], [6.4, 'sit', SEAT, { head: 4, torso: -5 }]),
      ],
    },
    t2: {
      set: 'court', with: { view: 'nuts' }, length: 6.6, cam: cam(-0.4, 4.9, 0.98, 0.6, 4.7, 1.12, 0.8, 5), phonePan: [[0, -3.4], [1.4, -3.4], [3.0, 1.0], [5.0, 4.6]],
      amb: [1, 0.94, 0.84, 0.15], lights: [L.lamp([-3.6, 5.0, -2.2], 1.7, 4.2, { color: DAY, flicker: 0 }), L.lamp([1.4, 6.6, -6.6], 1.8, 5.2, { color: [1, 0.9, 0.7], flicker: 0, fade: [[0.6, 0.2], [2.0, 1]] }), L.lamp([5.6, 4.6, -1.8], 1.4, 3.6, { color: DAY, flicker: 0 }), L.fill(0.4, DAY, [0, 8, 6], 12)],
      book: ['“No one had ever bought the boy a pound of nuts before. And I lifted my finger and said to him, ‘Boy, Gott der Vater.’” (XII.3)', 'He remembers “the poor child in the yard, without boots on his feet”. (XII.3)', '“‘And I am weeping now, German, I am weeping now, too, you saintly man,’ Mitya cried suddenly.” (XII.3)', 'Katerina: “All in black, she advanced modestly, almost timidly.” (XII.4)'],
      ours: 'The memory hung up in the courtroom like a picture.',
      line: 'The old doctor remembers a barefoot boy nobody looked after, and a pound of nuts. Then Katerina tells the court of her bow, and shames herself to help Mitya.',
      cast: [
        A('boyMitya', 0.9, -7.5, { y: 3.42, size: 0.98, face: -1 }, ...walk(0.6, 2.2, -330, 0, {}, 0.26), [2.6, 'offer', { armF: 80, foreF: 40, head: 10 }], ...throb(3.0, 6.6, 0.4, ['stand', { armF: 70, foreF: 70, armB: 60, foreB: 80, head: 12, y: 0 }], ['stand', { armF: 84, foreF: 60, armB: 74, foreB: 70, head: 18, y: 14 }])),
        A('herzenstube', -3.9, -3.9, { size: 1.16 }, [0, 'stand', { armF: 30, foreF: 60 }], [1.2, 'talk', { head: 8 }], [2.4, 'beckon', { armF: 74, foreF: 84, handF: 0, head: 10 }], [4.4, 'heart', { head: 6 }], [6.6, 'heart', { head: -4, torso: -5 }]),
        A('dmitriCourt', 5.8, -3.3, { size: 1.22, face: -1 }, [0, 'folded', { torso: 5 }], [2.4, 'stand', { torso: -6, head: 8 }], [3.6, 'plead', { torso: -14, head: 12 }], [4.6, 'hideFace'], [6.6, 'hideFace', { torso: -12 }]),
        A('grushenkaBlack', -6.5, -2.6, { size: 1.12 }, [0, 'sit', SEAT], [3, 'sit', SEAT, { armF: 60, foreF: 120 }], [6.6, 'sit', SEAT, { armF: 62, foreF: 124, head: -8 }]),
        A('katerinaBlack', 1.4, -2.7, { size: 1.14, face: -1 }, [0, 'sit', SEAT, { x: -20 }], [4.4, 'sit', SEAT, { x: -20, head: -10 }], [5.4, 'stand', { x: -10, armF: 24, foreF: 90, head: -12 }], [6.6, 'bowed', { x: 6, torso: -18, head: -18 }]),
        A('alyoshaCoat', -1.0, -2.6, { size: 1.12 }, [0, 'sit', SEAT], [3, 'sit', SEAT, { head: 14, torso: 5 }], [6.6, 'sit', SEAT, { head: 6 }]),
      ],
    },
    t3: {
      set: 'court', with: { view: 'stand' }, length: 8.8, cam: cam(-0.6, 4.5, 1, 1.2, 4.0, 1.14, 0.8, 4.6), phonePan: [[0, -1.6], [2.4, -1.4], [3.8, 1.8], [6.4, 1.8], [8.6, 4.0]],
      amb: [1, 0.9, 0.76, 0.2], lights: [L.side(1.5, [1, 0.84, 0.6], [3, 12, -2], 15), L.lamp([0.6, 4.6, -1.6], 1.3, 4.2, { color: [1, 0.92, 0.8], flicker: 0 }), L.fill(0.6, DAY, [-6, 8, 6], 12)],
      moves: { notes: [[0, HIDE], [2.29, HIDE], [2.3, { y: 0.8 }], [2.7, { y: 0 }]] },
      book: ['“Ivan suddenly pulled out a roll of notes. ‘Here’s the money ... the notes that lay in that envelope’ (he nodded towards the table on which lay the material evidence)”. (XII.5)', '“Suddenly seizing him by the shoulders, he flung him violently to the floor.” (XII.5)', '“But the police were on the spot and he was seized.” (XII.5)'],
      ours: 'The low sun, and the court seen from the side.',
      line: 'Ivan lays the money on the table. Smerdyakov killed him, he says, and I taught him to. Asked for his witness, he offers the devil. They carry him out screaming.',
      cast: [
        A('ivanNotes', 1.5, -2.9, { size: 1.28, face: -1, when: { held: [0.9, 2.3] } }, ...walk(0, 0.8, -100, 0, { head: -12 }), [1.3, 'stand', { armF: 40, foreF: 90 }], [1.9, 'offer', { torso: -8, x: 30 }], [2.4, 'struck', { x: 44, armF: 70, foreF: -10 }], [3.0, 'talk2', { x: 20, head: 14 }], [3.5, 'talk2', { x: 6, torso: 6, head: 16 }], [3.7, 'recoil', { x: 0, turn: -1 }], [4.0, 'plead', { x: -30, turn: -1, armF: 84, foreF: 10, armB: 84, foreB: 10 }], [4.4, 'strike', { x: -20, turn: -1, armB: 120, torso: 14 }], [4.75, 'struck', { x: -50, turn: -1, armF: 60, armB: 70, foreB: 6, torso: -34 }], [5.3, 'talk2', { x: -20, turn: -1, head: 20, torso: 10 }],
          [5.8, 'recoil', { x: 10, turn: -1, z: -0.3, head: 20, torso: 10 }], [6.2, 'rejoice', { x: 20, turn: -1, z: -0.5, head: 26, torso: 18, armF: 150, armB: 130 }], ...walk(6.5, 8.8, 10, -540, { turn: -1, z: -0.6, torso: 26, head: 30, armF: 146, foreF: 24, armB: 118, foreB: 40 }, 0.28)),
        A('usher', 4.6, -2.7, { size: 1.18, face: -1 }, [0, 'stand', { x: -420 }], [2.6, 'stand', { x: -420 }], [3.0, 'walkA', { x: -240 }], [3.3, 'walkB', { x: -90 }], [3.6, 'offer', { x: 40, armF: 86, foreF: 6 }], [4.4, 'recoil', { x: 50, torso: 4 }], [4.75, 'recoil', { x: 10, y: -30, lean: -40 }], [5.05, 'recoil', { x: -40, y: -168, lean: -86, armF: 120, armB: 90, thF: 60, shF: -30, thB: 30 }], [8.8, 'recoil', { x: -40, y: -168, lean: -86, armF: 70, foreF: 90, armB: 90, thF: 40, shF: -60, thB: 10 }]),
        A('policeman', 9.4, -3.15, { size: 1.24, face: -1 }, [0, 'stand'], [4.9, 'stand'], ...walk(4.9, 6.0, 0, 480, { armF: 70, foreF: 30, armB: 60, foreB: 30, torso: -12 }, 0.26), [6.2, 'offer', { x: 520, armF: 88, foreF: 4, armB: 76, foreB: 10, torso: -8 }], ...walk(6.5, 8.8, 520, -20, { armF: 86, foreF: 8, armB: 70, foreB: 16, torso: 14 }, 0.28)),
        A('policemanB', 9.9, -3.9, { size: 1.24, face: -1 }, [0, 'stand'], [4.8, 'stand'], ...walk(4.8, 6.0, 0, 800, { torso: -12 }, 0.26), [6.1, 'stand', { x: 806, turn: 1 }], [6.3, 'offer', { x: 800, turn: -1, armF: 88, foreF: 4, armB: 74, foreB: 10, torso: -14 }], ...walk(6.5, 8.8, 800, 250, { turn: -1, armF: 88, foreF: 6, armB: 74, foreB: 10, torso: -18 }, 0.28)),
        A('president', -7.0, -5.3, { y: 2.2, size: 0.98 }, [0, 'folded'], [2.0, 'recoil', { torso: 4 }], [3.2, 'talk', { torso: -8 }], [5.2, 'raise', { torso: -6 }], [8.8, 'raise', { torso: -4, armF: 130 }]),
        A('dmitriCourt', 5.6, -6.1, { size: 1.12, face: -1 }, [0, 'folded'], [2.4, 'recoil', { torso: -8 }], [5.4, 'plead'], [8.8, 'plead', { torso: -14 }]),
        A('katerinaBlack', -3.7, -2.6, { size: 1.16 }, [0, 'sit', SEAT], [2.6, 'sit', SEAT, { torso: -8 }], [4.8, 'stand', { armF: 70, foreF: 126, armB: 60, foreB: 126 }], [8.8, 'plead', { torso: -16, x: 26 }]),
        A('alyoshaCoat', -5.6, -2.7, { size: 1.16 }, [0, 'sit', SEAT], [3.4, 'sit', SEAT, { torso: -8 }], [4.4, 'stand'], [8.8, 'stand', { x: 40, armF: 80, foreF: 20, torso: -12 }]),
      ],
    },
    t4: {
      set: 'court', with: { view: 'letter' }, length: 6.6, cam: cam(-1.4, 4.7, 0.98, 0.4, 4.3, 1.14, 0.8, 4.6), phonePan: [[0, -4.4], [1.0, -4.4], [2.2, -1.8], [4.0, -1.0], [5.4, 3.0]],
      amb: [1, 0.86, 0.74, 0.14], lights: [L.lamp([-1.8, 6.0, -1.8], 2.3, 4.6, { color: [1, 0.92, 0.8], flicker: 0 }), L.lamp([0, 7.4, -5.2], 1.4, 5.0, { color: [1, 0.84, 0.6], flicker: 0 }), L.lamp([5.6, 4.6, -1.8], 1.2, 3.6, { color: DAY, flicker: 0 }), L.fill(0.35, COLD, [-6, 8, 6], 12)],
      book: ['“Here is a document, a letter ... take it, read it quickly, quickly! It’s a letter from that monster ... that man there, there!” (XII.5)', 'Its “mathematical conclusiveness was recognized, and had it not been for that letter, Mitya might have escaped his doom”. (XII.5)'],
      ours: 'The eagle, and a judges’ bench as high as she must have felt it.',
      line: 'To save Ivan, Katerina destroys Mitya. She gives the judges his drunken letter: he wrote that he would kill his father, and he did it just as he wrote.',
      cast: [
        A('katerinaBlackLetter', -2.3, -2.9, { size: 1.34 }, [0, 'hideFace'], [1.0, 'recoil', { torso: 10 }], [1.7, 'raise', { armF: 142, foreF: 8, torso: 6, head: 16 }], ...throb(2.1, 2.9, 0.16, ['raise', { armF: 142, foreF: 8, torso: 6, head: 16 }], ['raise', { armF: 152, foreF: 4, torso: 8, head: 20 }]), [3.5, 'raise', { armF: 146, foreF: 6, armB: 88, foreB: 2, torso: -4, head: 4 }], [4.6, 'raise', { armF: 146, foreF: 6, armB: 90, foreB: 2, torso: -9, head: 6 }], [6.6, 'raise', { armF: 144, foreF: 8, armB: 88, foreB: 4, torso: -8, head: 4 }]),
        A('dmitriCourt', 5.6, -3.4, { size: 1.24, face: -1 }, [0, 'stand'], [1.8, 'recoil'], [3.4, 'recoil', { torso: 14, head: 10 }], [4.6, 'stand', { torso: -10, head: -20 }], [6.6, 'limp', { torso: -14, head: -28 }]),
        A('president', 0.4, -6.5, { y: 2.6, size: 1.08, face: -1 }, [0, 'stand'], [2.0, 'listen', { torso: -10, head: -14, armF: 70, foreF: 40 }], [6.6, 'listen', { torso: -12, head: -18, armF: 78, foreF: 20 }]),
        A('judge', 3.4, -6.5, { y: 2.3, size: 1.06, face: -1 }, [0, 'folded'], [3, 'folded', { head: -12, torso: -8 }], [6.6, 'folded', { head: -12, torso: -8 }]),
        A('judgeB', -4.0, -6.5, { y: 2.3, size: 1.06 }, [0, 'folded'], [3, 'folded', { head: -12, torso: -8 }], [6.6, 'folded', { head: -12, torso: -8 }]),
        A('ivan', -4.6, -3.0, { size: 1.24 }, [0, 'limp', { lean: 24, head: 20, armF: -30, armB: -40, thF: 20, shF: -10 }], [2.4, 'limp', { x: -150, lean: 30, head: 26, armF: -36, armB: -50, thF: 24, shF: -10 }], [3.8, 'limp', { x: -420, lean: 32, head: 26, armF: -36, armB: -50 }], [6.6, 'limp', { x: -420, lean: 32 }]),
        A('usher', -5.7, -3.2, { size: 1.18 }, [0, 'offer', { armB: 60 }], [2.4, 'offer', { x: -160, armB: 60, torso: 8 }], [3.8, 'offer', { x: -440, armB: 60, torso: 8 }], [6.6, 'offer', { x: -440 }]),
      ],
    },
    t5: {
      set: 'court', with: { view: 'troika' }, length: 6.8, cam: cam(0, 4.9, 0.94, 0, 4.5, 1.02, 0.8, 5), phonePan: [[0, -3.6], [2.0, -3.6], [4.4, 3.6]],
      amb: [...DUSK, 0.24], lights: [L.lamp([-4.0, 4.8, -2.0], 1.8, 4.2, { fade: [[2.6, 1], [3.8, 0.45]] }), L.lamp([4.4, 4.8, -2.0], 1.8, 4.2, { fade: [[2.6, 0.45], [3.8, 1]] }), L.fill(0.5, DUSK, [0, 8, 6], 12), L.side(0.8, DUSK, [9, 8, -6], 14)],
      book: ['“Our fatal troika dashes on in her headlong flight perhaps to destruction”. (XII.9)', 'The prosecutor: “particularly pale, almost green”. (XII.1)', 'Of Fetyukovitch, “there was something strikingly birdlike”. (XII.1)'],
      ours: 'The troika behind them. It is a figure of speech, borrowed from Gogol, and it has no one in the seat.',
      line: 'The prosecutor makes the Karamazovs a portrait of Russia, a troika galloping to ruin. The defence says there was no money, no robbery, and no proof.',
      cast: [
        A('prosecutor', -4.9, -3.6, { size: 1.24 }, [0, 'talk'], [1.0, 'point', { armF: 96, torso: -6 }], [1.9, 'raise', { torso: 6 }], [2.8, 'point', { armF: 80, torso: -8 }], [3.6, 'folded', { head: -6 }], [6.8, 'folded', { head: 4 }]),
        A('fetyukovich', 5.3, -3.6, { size: 1.18, face: -1 }, [0, 'folded', { torso: 4 }], [2.8, 'folded', { torso: 4 }], [3.8, 'bowed', { torso: -26, armF: 80, foreF: 10, armB: 60, foreB: 20, head: 14 }], [4.8, 'talk2', { torso: 4, armF: 80, armB: 60 }], [5.8, 'bowed', { torso: -24, armF: 96, foreF: 4, armB: 90, foreB: 10, head: 14 }], [6.8, 'bowed', { torso: -20, armF: 90, foreF: 8, armB: 90, foreB: 10, head: 12 }]),
        A('dmitriCourt', -0.1, -2.7, { size: 1.18 }, [0, 'sit', SEAT, { torso: -8, head: -10 }], [2.4, 'sit', SEAT, { torso: -18, head: -20, armF: 60, foreF: 110 }], [4.6, 'sit', SEAT, { torso: -4, head: 6 }], [6.8, 'sit', SEAT, { torso: -8, head: 0 }]),
      ],
    },
    t6: {
      set: 'court', with: { view: 'verdict' }, length: 7.2, cam: cam(-1.2, 4.9, 0.98, 1.2, 4.6, 1.06, 1.6, 5.2), phonePan: [[0, -3.8], [2.0, -3.8], [3.4, 4.2], [5.4, 4.2]],
      amb: [1, 0.84, 0.64, 0.13], lights: [L.lamp([-4.8, 6.6, -1.8], 2.1, 5.4), L.lamp([4.8, 6.2, -1.8], 2.1, 5.2), L.lamp([4.9, 7.2, -7.2], 1.5, 3.4, { fade: [[4.6, 0.2], [5.2, 1]] }), L.fill(0.4, GOLD, [0, 8, 6], 12)],
      book: ['“The foreman of the jury, the youngest of the clerks, pronounced, in a clear, loud voice, amidst the deathlike stillness of the court: ‘Yes, guilty!’” (XII.14)', '“I swear by God and the dreadful Day of Judgment I am not guilty of my father’s blood! Katya, I forgive you!” (XII.14)', '“From the farthest corner at the back of the gallery came a piercing shriek—it was Grushenka.” (XII.14)'],
      ours: 'The clock. The book only says it was almost one.',
      line: 'Almost one in the morning. The peasants on the jury stand firm: guilty, on every count. We know they are wrong. From the back of the gallery comes a scream.',
      cast: [
        A('foreman', -3.2, -3.7, { size: 1.18 }, [0, 'stand', { armF: 50, foreF: 80 }], [1.2, 'stand', { armF: 58, foreF: 84, torso: 4, head: 4 }], [2.0, 'stand', { armF: 60, foreF: 80, torso: 5, head: 14 }], [7.2, 'stand', { armF: 40, foreF: 60, head: -10 }]),
        A('president', 0.6, -7.6, { y: 1.0, size: 1.02 }, [0, 'folded'], [7, 'folded', { head: -14 }]),
        A('judge', 2.0, -7.6, { y: 1.0, size: 0.98, face: -1 }, [0, 'folded'], [7, 'folded', { head: -10 }]),
        A('dmitriCourt', 5.2, -3.3, { size: 1.26, face: -1 }, [0, 'stand', { torso: 5 }], [2.0, 'stand', { torso: 5, head: 4 }], [2.5, 'recoil'], [3.4, 'rejoice', { armF: 96, foreF: 6, armB: 88, foreB: 8, torso: -6, head: 16 }], [4.6, 'rejoice', { armF: 98, foreF: 6, armB: 92, foreB: 8, torso: -8, head: 18 }], [5.4, 'hideFace', { torso: -20 }], ...throb(5.8, 7.2, 0.34, ['hideFace', { torso: -26, head: -26 }], ['hideFace', { torso: -20, head: -20 }])),
        A('grushenkaBlack', 6.5, -8.12, { y: 4.55, size: 0.86, face: -1 }, [0, 'stand', { y: -20 }], [4.5, 'stand', { y: -20 }], [5.0, 'rejoice', { head: 24, torso: 10 }], [5.6, 'hideFace', { armF: 90, armB: 100 }], [6.2, 'rejoice', { head: 26, torso: 12 }], [7.2, 'rejoice', { head: 22, torso: 10 }]),
        A('katerinaBlack', -1.0, -2.7, { size: 1.14 }, [0, 'sit', SEAT], [3.6, 'sit', SEAT, { head: 8 }], [4.8, 'sit', SEAT, { head: -30, torso: -18, armF: 60, foreF: 124 }], [7.2, 'sit', SEAT, { head: -32, torso: -20, armF: 60, foreF: 124 }]),
        A('alyoshaCoat', 1.4, -2.6, { size: 1.14 }, [0, 'sit', SEAT], [2.4, 'sit', SEAT, { torso: -4, head: 6 }], [5.4, 'sit', SEAT, { torso: -12, head: 10 }], [7.2, 'sit', SEAT, { torso: -20, head: 8, armF: 74, foreF: 20 }]),
      ],
    },

    /* ==================== Epilogue ==================== */
    e1: {
      set: 'captainroom', with: { empty: true }, length: 6.0, cam: cam(0.6, 4.6, 0.98, 2.9, 2.7, 1.5, 0.9, 5.6), phonePan: [[0, 0.6], [4, 3.2]],
      amb: [...COLD, 0.17], lights: [L.side(1.0, SNOWY, [-3, 9, 1], 12), L.lamp([5.4, 5.0, -4.8], 1.1, 3.4), L.lamp([3.4, 3.0, -1.6], 1.2, 3.0, { color: SNOWY, flicker: 0, fade: [[0.8, 0.2], [4, 1]] })],
      book: ['“In the corner, by the little bed, Ilusha’s little boots, which the landlady had put tidily side by side”. (Epilogue, 3)', '“Ilusha, old man, dear old man, where are your little feet?” (Epilogue, 3)'],
      ours: 'The emptiness. The book fills this room with flowers and boys; the stage waits until they have gone.',
      line: 'Ilyusha dies two days after the sentence. He is buried on a clear, frosty morning, and when his father comes home the boots are still by the bed.',
      cast: [],
    },
    e2: {
      set: 'nextroom', length: 6.0, cam: cam(0, 4.4, 1, 0, 3.9, 1.14, 0.8, 5), phonePan: [[0, -2.8], [1.4, -2.8], [3.0, 0], [4.6, 2.8]],
      amb: [...DAY, 0.22], lights: [L.side(1.3, DAY, [7, 9, 1], 12), L.lamp([-0.6, 3.8, -5.6], 1.6, 3.2, { color: [1, 0.9, 0.76], flicker: 0.02 }), L.fill(0.6, DAY, [-6, 8, 6], 12)],
      book: ['“In the next room Ivan Fyodorovitch lay unconscious in a high fever.” (Epilogue, 1)', 'They talk “in the very room in which she had once received Grushenka”. (Epilogue, 1)', 'Of Mitya: “he is afraid you won’t approve of his escape on moral grounds”. (Epilogue, 1)'],
      ours: 'The open curtain between the two rooms.',
      line: 'Ivan lies unconscious in her house, whatever people say. Katerina holds his plan and his money: bribe the convoy, and get Mitya to America. She is ashamed of herself.',
      cast: [
        A('ivanSick', 0.95, -6.68, { y: 1.42, size: 1.04, still: true, when: { thF: [99, 100], thB: [99, 100] } }, ...throb(0, 5.8, 0.9, ['onBack', { head: -6, armF: 40, foreF: 70 }], ['onBack', { head: 14, armF: 58, foreF: 40, torso: 3 }])),
        A('katerina', 3.5, -3.0, { size: 1.26, face: -1 }, [0, 'stand', { armF: 24, foreF: 96 }], [1.4, 'talk', { torso: 4 }], [2.6, 'point', { armF: 70, foreF: 20, head: 6 }], [3.8, 'stand', { armF: 60, foreF: 124, head: -14 }], [4.4, 'stand', { armF: 60, foreF: 124, head: -16 }], [6, 'hideFace', { torso: -4, head: -12 }]),
        A('alyoshaCoat', -3.1, -3.0, { size: 1.24 }, [0, 'stand', { armF: 20, foreF: 80 }], [2.0, 'listen'], [4.2, 'talk', { torso: -5 }], [6, 'plead', { torso: -8 }]),
      ],
    },
    e3: {
      set: 'ward', with: { small: true }, length: 7.4, cam: cam(-0.8, 4.2, 1.04, 1.4, 3.9, 1.12, 2.6, 6), phonePan: [[0, -1.4], [4.0, -1.2], [5.6, 3.4]],
      amb: [...COLD, 0.16], lights: [L.side(1.2, SNOWY, [-4, 10, 0], 12), L.lamp([-1.2, 4.6, -1.8], 1.6, 4.4, { color: [1, 0.92, 0.8], flicker: 0 }), L.lamp([5.8, 4.8, -4.4], 1.8, 3.6, { fade: [[4.2, 0.1], [5.0, 1]] }), L.fill(0.4, COLD, [6, 8, 6], 12)],
      book: ['“With an irresistible impulse he held out both hands to Katya. Seeing it, she flew impetuously to him.” (Epilogue, 2)', 'He sits “in a hospital dressing-gown, rather feverish, with a towel, soaked in vinegar and water, on his head”. (Epilogue, 2)', '“‘Forgive me!’ Grushenka stared at her … ‘We are full of hatred, my girl, you and I!’” (Epilogue, 2)'],
      ours: 'The light through the grating.',
      line: 'She holds his hands. They love each other for the length of a few sentences, and both know it is over. Then Grushenka is in the doorway, and will not forgive.',
      cast: [
        A('dmitriWard', -2.7, -4.0, { size: 1.2 }, [0, 'sit', { torso: -14, head: -14 }], [1.0, 'sit', { torso: 4, head: 8 }], [1.7, 'sit', { torso: -8, head: 10, armF: 84, foreF: 8, armB: 78, foreB: 10 }], [2.6, 'sit', { torso: -8, head: 10, armF: 78, foreF: 16, armB: 72, foreB: 18 }], [4.6, 'sit', { torso: -8, head: 8, armF: 74, foreF: 20, armB: 70, foreB: 20 }], [5.4, 'sit', { torso: 6, head: 12, armF: 60, foreF: 40 }], [7.4, 'sit', { torso: 4, head: 10, armF: 56, foreF: 50 }]),
        A('katerinaBlack', -0.1, -3.7, { size: 1.2, face: -1 }, [0, 'stand', { x: -330 }], [0.6, 'stand', { x: -330, armF: 50, foreF: 100 }], ...walk(1.1, 2.1, -330, -10, { armF: 70, foreF: 20 }, 0.25), [2.6, 'stand', { x: 0, torso: -10, armF: 74, foreF: 8, armB: 68, foreB: 10 }], [4.6, 'stand', { x: 0, torso: -10, armF: 72, foreF: 12, armB: 66, foreB: 14 }], [5.0, 'stand', { x: -10 }], [5.25, 'stand', { x: -10, turn: -1 }], [5.9, 'plead', { x: -40, turn: -1, head: 0 }], [6.5, 'plead', { x: -46, turn: -1, torso: -20, head: -6 }], [7.4, 'plead', { x: -46, turn: -1, torso: -20, head: -10 }]),
        A('grushenka', 6.0, -5.5, { size: 1.2, face: -1 }, [0, 'stand', { x: -300 }], [4.2, 'stand', { x: -300 }], [4.9, 'recoil', { x: 0 }], [5.8, 'folded', { x: 0, torso: 5 }], [6.6, 'folded', { x: 0, torso: 9, head: 10 }], [7.4, 'folded', { x: 0, torso: 9, head: 12 }]),
        A('alyoshaCoat', 3.7, -5.7, { size: 1.12, face: -1 }, [0, 'stand', { armF: 30, foreF: 90 }], [2.4, 'stand', { armF: 30, foreF: 90, head: -14 }], [5.4, 'stand', { armF: 30, foreF: 100, head: -8 }], [7.4, 'stand', { armF: 34, foreF: 106, head: -16 }]),
      ],
    },
    e4: {
      set: 'stone', with: { snow: true, kites: false }, length: 7.0, cam: cam(0, 4.6, 0.98, 0, 4.1, 1.08, 0.8, 5.4), phonePan: [[0, -1.0], [3.2, -1.0], [6.2, 1.4]], snow: 0.12,
      amb: [...SNOWY, 0.36], lights: [L.side(1.5, DAY, [-6, 12, 4], 15), L.fill(0.8, DAY, [6, 9, 6], 13), L.lamp([-0.4, 4.4, -1.6], 0.8, 4.4, { color: DAY, flicker: 0 })],
      book: ['“If one has only one good memory left in one’s heart, even that may sometime be the means of saving us.” (Epilogue, 3)', '“‘Well, let us go! And now we go hand in hand.’ ‘And always so, all our lives hand in hand! Hurrah for Karamazov!’” (Epilogue, 3)'],
      ours: 'About twelve boys came; the stage holds seven. It is the stone where the captain once trampled the money.',
      line: 'By Ilyusha’s stone Alyosha asks the boys to remember one another, and this day, all their lives. “Hurrah for Karamazov!” It is the last line of the novel.',
      cast: [
        A('alyoshaOut', -0.4, -3.3, { size: 1.26 }, [0, 'stand', { armF: 20, foreF: 90 }], [1.2, 'talk', { torso: -3 }], [2.4, 'heart', { head: 8 }], [3.6, 'talk2', { armB: 60, foreB: 30, head: 6 }], [4.8, 'stand', { armF: 62, foreF: 6, armB: -58, foreB: -4, head: 8 }], [7, 'stand', { armF: 64, foreF: 6, armB: -60, foreB: -4, head: 12 }]),
        A('kolya', 2.0, -2.8, { size: 1.16, face: -1 }, [0, 'stand', { head: 8 }], [3.4, 'heart', { head: 10 }], [4.4, 'offer', { head: 10 }], ...throb(5.0, 7, 0.3, ['offer', { armB: 160, foreB: 10, head: 16, y: 0 }], ['offer', { armB: 172, foreB: 4, head: 20, y: 12 }])),
        A('boySmurov', -2.6, -2.8, { size: 1.06 }, [0, 'stand', { head: 10 }], [4.4, 'offer', { armF: 70 }], ...throb(5.1, 7, 0.32, ['offer', { armB: 150, head: 16, y: 0 }], ['offer', { armB: 168, head: 20, y: 12 }])),
        A('boyFat', -4.2, -3.3, { size: 1.06 }, [0, 'stand', { head: 8 }], [3.0, 'hideFace', { torso: 0 }], [4.6, 'offer'], ...throb(5.2, 7, 0.3, ['rejoice', { y: 0 }], ['rejoice', { y: 14, armF: 160 }])),
        A('boyCap#2', -5.9, -2.9, { size: 1.04 }, [0, 'stand', { head: 8 }], [4.6, 'offer'], ...throb(5.1, 7, 0.34, ['rejoice', { y: 0 }], ['rejoice', { y: 12, armF: 160 }])),
        A('boyFat#2', 3.9, -3.2, { size: 1.0, face: -1 }, [0, 'stand', { head: 10 }], [4.6, 'offer'], ...throb(5.3, 7, 0.32, ['rejoice', { y: 0 }], ['rejoice', { y: 14, armF: 160 }])),
        A('boyCap', 5.4, -2.7, { size: 1.08, face: -1 }, [0, 'stand', { head: 8 }], [2.6, 'stand', { armF: 60, foreF: 122 }], [4.6, 'offer'], ...throb(5.2, 7, 0.36, ['rejoice', { y: 0 }], ['rejoice', { y: 12, armF: 158 }])),
        A('boySmurov#2', 6.8, -3.4, { size: 1.0, face: -1 }, [0, 'stand', { head: 8 }], [4.6, 'offer'], ...throb(5.4, 7, 0.3, ['rejoice', { y: 0 }], ['rejoice', { y: 14 }])),
      ],
    },
  });
  KT.PLATES = KT.EVENTS.filter(e => KT.CUES[e.id]).map(e => e.id);
})();
