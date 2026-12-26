/* Before the novel, the stories told inside it, and the author's years. See cues.js for what a cue holds, poses.js for the shorthand. */
(() => {
  const KT = (window.KT ||= {});
  const { A, M, walk, deep, drive, L, HUES: { GOLD, DAY, COLD, DAWN, DUSK, SNOWY } } = KT;
  const cam = (x0, y0, z0, x1 = x0, y1 = y0, z1 = z0, a = 0.8, b = 5) => ({ from: [x0, y0, z0], to: [x1, y1, z1], over: [a, b] });
  const throb = (t0, t1, step, a, b) => { const o = []; for (let t = t0, i = 0; t <= t1 + 0.001; t += step, i++) o.push([t, ...(i % 2 ? b : a)]); return o; };
  const HIDE = { y: -30 }, UP = { y: 2600 }; // UP: waiting out of sight above the valance, its string with it
  const FIRE = [1, 0.55, 0.22];
  /* hand over hand, up or down a ladder or a fence; y in hundredths of the puppet's size */
  const climb = (t0, t1, y0, y1, base = {}, n = 6) => { const o = []; for (let i = 0; i <= n; i++) { const k = i % 2; o.push([t0 + (t1 - t0) * i / n, 'stand', { armF: k ? 160 : 118, foreF: k ? 6 : 60, armB: k ? 118 : 160, foreB: k ? 60 : 6, skU: k ? 14 : 2, skL: k ? -20 : -6, thF: k ? 40 : 6, shF: k ? -50 : -8, thB: k ? 6 : 40, shB: k ? -8 : -50 }, base, { y: y0 + (y1 - y0) * i / n }]); } return o; };

  Object.assign(KT.CUES, {
    /* ==================== Before the novel ==================== */
    b1: {
      set: 'elope', length: 9.0, cam: cam(0.2, 4.3, 1, -1.3, 3.9, 1.1, 2.4, 7.4), phonePan: [[0, 2.0], [2.6, 1.8], [4.6, -2.6], [6.8, -2.8], [9.0, -5.2]],
      amb: L.night, lights: [L.side(1.1, COLD, [-6, 10, -2], 13), L.lamp([2.4, 6.4, -5.6], 1.5, 4.6), L.fill(0.7, COLD, [2, 6, 5], 10), L.fill(0.8, COLD, [-4, 5, 2], 7)],
      moves: drive([[6.8, 0], [9.0, -2.8]], [0.69, 0.56], ['coachBack', 'coach', 'horse', 'trunk']),
      book: ['She wanted “to override class distinctions and the despotism of her family”. (I.1)', 'She was “a hot-tempered, bold, dark-browed, impatient woman, possessed of remarkable physical strength”; he was “a worthless, puny weakling”. (I.1)', 'He “got hold of all her money up to twenty-five thousand roubles as soon as she received it”. (I.1)'],
      ours: 'The ladder, the coach, the bag and the moon on its string. The book only says they eloped.',
      cast: [
        A('adelaida', 2.5, -6.35, { size: 1.0, face: -1, ride: 'coach' }, ...climb(0, 2.4, 330, 0), ...deep(walk(2.6, 4.2, 0, 580, { armF: 24, foreF: 50, head: -4 }), 0, 2.35), [4.5, 'stand', { x: 582, y: 36, z: 2.35, thF: 74, shF: -66, skU: 26, skL: -40, armF: 100, foreF: 10, torso: -10 }], [4.9, 'stand', { x: 560, y: 92, z: 1.35, armF: 60 }], [5.4, 'sit', { x: 430, y: -72, z: 1.35, armF: 40, foreF: 40 }], [5.6, 'sit', { x: 430, y: -72, z: 1.35, armB: 92, foreB: 4, torso: -14, armF: 30, foreF: 50 }], [6.2, 'sit', { x: 430, y: -72, z: 1.35, armB: 70, foreB: 30, torso: 4, armF: 30, foreF: 50 }], [6.8, 'sit', { x: 430, y: -72, z: 1.35, armF: 50, foreF: 14, head: 8 }], [9.0, 'sit', { x: 430, y: -72, z: 1.35, armF: 52, foreF: 12, head: 18, torso: 6 }]),
        A('fyodorYoung', 0.95, -5.2, { size: 1.05, ride: 'coach' }, ...throb(0, 2.0, 0.5, ['lookUp', { armF: 96, foreF: 14, armB: 88, foreB: 20 }], ['lookUp', { armF: 92, foreF: 20, armB: 92, foreB: 14, torso: -4 }]), [2.6, 'offer', { torso: -14, armB: 70, foreB: 20 }], [3.0, 'offer', { torso: -16, armB: 80, foreB: 10, turn: 1 }], [3.2, 'offer', { torso: -16, armB: 80, foreB: 20, turn: -1 }], ...deep(walk(3.3, 4.8, 0, -400, { turn: -1, armF: 84, foreF: 10, armB: 74, foreB: 16, torso: -16 }, 0.3), 0, 1.2), [5.4, 'stand', { x: -404, y: 10, z: 1.2, turn: -1, thF: 60, shF: -70, armF: 110, foreF: 10, armB: 90, foreB: 20 }], [5.7, 'stand', { x: -404, y: 26, z: 1.2, turn: -1, thF: 80, shF: -70, thB: -20, armF: 96, foreF: 20, armB: 90, foreB: 20, torso: -14 }], [6.05, 'stand', { x: -392, y: 84, z: 0.2, turn: -1, lean: -10, armF: 80, armB: 80 }], [6.35, 'sit', { x: -396, y: -34, z: 0.2, turn: -1 }], [6.5, 'sit', { x: -396, y: -34, z: 0.2, turn: 1 }], [7.2, 'sit', { x: -396, y: -34, z: 0.2, turn: 1, armF: 58, foreF: 26, armB: 50, foreB: 30, torso: 6, head: -14 }], [9.0, 'sit', { x: -396, y: -34, z: 0.2, turn: 1, armF: 66, foreF: 14, armB: 56, foreB: 24, torso: 2, head: -20 }]),
        A('coachman', -4.42, -4.95, { size: 1.02, face: -1, ride: 'coach' }, [0, 'sit', { y: -44, head: -14 }], [5.4, 'sit', { y: -44, head: -6 }], [6.4, 'sit', { y: -44, armF: 140, foreF: 40 }], [6.7, 'sit', { y: -44, armF: 74, foreF: 14, torso: -8 }], [7.6, 'sit', { y: -44, armF: 74, foreF: 26 }], [8.2, 'sit', { y: -44, armF: 130, foreF: 40 }], [8.5, 'sit', { y: -44, armF: 74, foreF: 14, torso: -8 }], [9.0, 'sit', { y: -44, armF: 74, foreF: 26 }]),
      ],
    },
    b2: {
      set: 'tub', length: 13.4, cam: cam(1.6, 4.2, 1, 0, 4.1, 1.05, 5, 8.4), phonePan: [[0, 4.2], [2.8, 4.7], [5.2, 3.4], [7.0, 1.6], [8.7, -2.6], [10.0, -2.6], [11.0, 4.9], [13.4, 4.9]],
      amb: [...DUSK, 0.19], lights: [L.lamp([-3.6, 6.0, -1.8], 1.7, 5.4), L.side(1.2, DUSK, [10, 8, 1], 12), L.fill(0.6, DAY, [2, 8, 6], 12)],
      moves: { news: [[0, { y: 9 }], [9.6, { y: 9 }], [10.4, { y: 0 }]] },
      book: ['She “ran away from Fyodor Pavlovitch with a destitute divinity student, leaving Mitya, a child of three years old, in her husband’s hands”. (I.1)', '“Grigory, took the three-year-old Mitya into his care. If he hadn’t looked after him there would have been no one even to change the baby’s little shirt.” (I.2)', 'Grigory “combed his hair and washed him in a tub with his own hands”. (III.1)', 'At the news of her death Fyodor “ran out into the street and began shouting with joy, raising his hands to Heaven”; “but others say he wept without restraint like a little child”. (I.1)'],
      ours: 'The boy watching her go, and pulling at his father’s coat. Between her leaving and the letter there is time for a good deal of drinking.',
      cast: [
        M('dmitriTot', -3.9, { size: 1.05 }, ...throb(0, 2.8, 0.7, [2.3, 'stand', { armF: 84, foreF: 8, armB: 66, foreB: 12, head: 4 }], [2.4, 'stand', { armF: 72, foreF: 24, armB: 78, foreB: 6, head: 8, torso: -6 }]), [3.6, 2.4, 'stand', { head: -16, torso: -6 }], [4.6, 2.5, 'stand', { head: 14 }], ...throb(5.0, 6.2, 0.4, [2.8, { armF: 112, foreF: 10, armB: 20, head: 18 }], [2.7, { armF: 104, foreF: 30, armB: 20, head: 12, torso: 6 }]), [6.8, 2.5, 'stand', { head: -14 }], ['walk', 8.3, -1.6, { head: 0 }], [8.7, -2.2, { y: 118, turn: 1, thF: 40, shF: -50, thB: 24, shB: -50, armF: 60, armB: 50 }], [9.2, -3.0, 'stand', { y: 11, z: 0.3 }], ...throb(9.5, 13.4, 0.55, [-3.0, 'stand', { armF: 30, foreF: 40, armB: 30, foreB: 40, head: 6 }], [-3.0, 'stand', { armF: 74, foreF: 30, armB: 14, foreB: 60, head: -10, torso: -4 }])),
        M('grigory', -3.1, { size: 1.16 }, [0, -0.9, 'folded', { turn: -1, head: -8 }], [5.4, -0.9, 'folded', { turn: 1, head: 0 }], ['walk', 6.9, 3.4, { turn: -1 }], [7.2, 3.3, 'bowed', { turn: -1, armF: 46, foreF: 10, torso: -20 }], ['walk+', 8.4, -0.7, { armF: 44, foreF: 16, torso: -12 }], [8.75, -1.1, 'stand', { armF: 92, foreF: 10, armB: 86, foreB: 12, torso: -8 }], [9.3, -1.0, 'kneel', { armF: 84, foreF: 8, armB: 70, foreB: 14, torso: -16 }], ...throb(9.6, 13.4, 0.6, [-1.0, 'kneel', { torso: -14, armF: 86, foreF: 4, armB: 60, foreB: 24, head: 0 }], [-1.0, 'kneel', { torso: -20, armF: 98, foreF: 14, armB: 76, foreB: 8, head: -4 }])),
        M('fyodorGlass', -4.4, { size: 1.14, on: [2.7, 99], when: { held: [0, 10.4] } }, [2.7, 10.2, 'stand'], ['walk+', 4.6, 4.4, { armF: 60, foreF: 74, torso: 4 }], [5.0, 4.3, { armF: 78, foreF: 106, torso: 12, head: 22, armB: 6, foreB: 20 }], [5.7, 4.3, { armF: 74, foreF: 110, torso: 14, head: 24, armB: 6, foreB: 20 }], [6.2, 4.4, 'stand', { turn: 1, armF: 40, foreF: 60, head: 4 }], ...throb(6.8, 9.6, 0.7, [4.5, 'talk2', { armB: 28, foreB: 122, torso: 8, head: -10 }], [4.6, 'talk', { armB: 28, foreB: 126, torso: -6, head: 8 }]), [10.4, 4.5, 'listen', { head: 4 }], [10.9, 4.5, 'listen', { head: 6, torso: -14 }], [11.25, 4.0, 'rejoice', { y: 10, head: 18 }], [11.55, 3.9, 'rejoice', { y: 0, head: 10 }], [11.85, 3.9, 'rejoice', { y: 10, head: 18 }], [12.15, 3.9, 'rejoice', { y: 0 }], [12.6, 3.9, 'hideFace'], [13.0, 3.9, 'hideFace', { torso: -24 }], [13.4, 3.9, 'hideFace', { torso: -14 }]),
        M('seminarist', -4.9, { size: 1.12, on: [0, 3.2] }, [0, 5.4, 'beckon', { turn: -1 }], [0.5, 5.5, 'offer', { turn: -1 }], ['walk', 3.2, 11.6]),
        M('adelaida', -4.5, { size: 1.14, on: [0, 3.6] }, [0, 3.5, 'walkA'], ['walk', 3.5, 11.4]),
      ],
    },
    b3: {
      set: 'bathhouse', length: 7.0, cam: cam(0, 4.3, 1, 0.8, 3.7, 1.16, 1.4, 6), phonePan: [[0, -1.6], [2.0, -1.0], [3.4, 2.6]],
      amb: L.night, lights: [L.side(1.0, COLD, [-6, 10, 0], 13), L.lamp([2.0, 3.0, -3.0], 1.9, 5.2, { fade: [[2.8, 0], [4.0, 1]] }), L.fill(0.6, COLD, [4, 7, 5], 10)],
      book: ['“How, in her condition, she managed to climb over the high, strong fence remained a mystery.” (III.2)', 'Grigory “distinctly heard groans coming from the garden”. (III.1)', '“They saved the baby, but Lizaveta died at dawn.” (III.2)', '“A child of God—an orphan is akin to all,” Grigory said. (III.2)'],
      ours: 'The climb, which nobody saw. The green string is ours: from tonight there is one more puppet.',
      cast: [
        A('lizaveta', -1.5, -6.05, { size: 1.15 }, [0, 'stand', { y: 300, armF: 60, foreF: 60, armB: 50, foreB: 60, torso: -30 }], [0.7, 'stand', { y: 330, x: 6, torso: -16, armF: 40, foreF: 20, skU: 40, skL: -30, thF: 60, shF: -40 }], [1.3, 'stand', { y: 160, x: 14, armF: 160, foreF: 10, armB: 150, foreB: 10 }], [1.7, 'stand', { y: -20, x: 20, torso: -30, armF: 60, foreF: 30, armB: 40, foreB: 40 }], [2.1, 'walkA', { x: 110, torso: -30, armF: 30, foreF: 100, head: -10 }], [2.5, 'walkB', { x: 210, torso: -34, armF: 30, foreF: 100, head: -14 }], [2.9, 'walkA', { x: 330, torso: -36, armF: 60, foreF: 30, head: -14 }], [3.5, 'sit', { x: 470, y: -80, torso: 24, head: -8 }], [4.2, 'onSide', { x: 480, lean: 80, y: -160 }], [7, 'onSide', { x: 480, lean: 84, y: -164 }]),
        A('babySm', 3.4, -4.4, { size: 1.15, quiet: [0, 4.4] }, [0, {}, UP], [4.0, {}, UP], [4.01, {}, { y: 0 }], [4.5, {}, { y: 4 }], [5.4, {}, { y: 170, x: -10 }], [7, {}, { y: 184, x: -10 }]),
        A('grigory', 1.7, -4.7, { size: 1.18 }, [0, 'stand', { x: -820 }], ...walk(2.2, 4.0, -820, 0, { armF: 30, foreF: 50 }), [4.5, 'kneel', { torso: -30, armF: 60, foreF: 10, armB: 50, foreB: 20 }], [5.4, 'offer', { torso: -6, armF: 60, foreF: 40, armB: 52, foreB: 50, head: -12 }], [7, 'offer', { torso: -8, armF: 58, foreF: 44, armB: 52, foreB: 50, head: -16 }]),
        A('marfa', -0.8, -4.4, { size: 1.14 }, [0, 'stand', { x: -840 }], ...walk(2.6, 4.5, -840, 0, { armF: 60, foreF: 40 }), [5.4, 'offer', { torso: -8, armF: 90, foreF: 10 }], [7, 'offer', { torso: -10, armF: 92, foreF: 8 }]),
      ],
    },
    b4: {
      set: 'wedding', length: 9.2, cam: cam(-1.2, 4.5, 0.98, 0.5, 4.3, 1.06, 2.6, 6), phonePan: [[0, -4.6], [2.5, -3.9], [4.0, 0.6], [6.2, 1.9], [7.4, 3.6], [9.2, 2.7]],
      amb: [...GOLD, 0.17], lights: [L.lamp([-3.4, 4.4, -4.6], 1.6, 5.4), L.lamp([6.2, 4.4, -4.8], 1.5, 5.2), L.side(0.8, COLD, [-9, 11, -3], 7), L.fill(0.7, DAY, [0, 7, 6], 12)],
      moves: { crowns: [[0, { y: 5 }], [4.6, { y: 5 }], [5.6, { y: 0 }]], cradle: [[0, { x: 9 }], [6.2, { x: 9 }], [7.6, { x: 0 }]] },
      book: ['Sofia, an orphan, “was once cut down from a halter in which she was hanging from a nail in the loft”. (I.3)', 'The widow “was at once her benefactress and tormentor”; when Sofia ran away, “she gave them nothing and cursed them both”. (I.3)', 'Fyodor said he had taken her “from the halter,” and that “Those innocent eyes slit my soul up like a razor”. (I.3)'],
      ours: 'One stage for all of it: the loft, the flight, the church, and a cradle that comes in before the service is over. Ivan was born in the first year.',
      cast: [
        M('sofia', -4.9, { size: 1.2 }, [0, -4.6, 'folded', { head: -18 }], [1.2, -4.6, 'folded', { head: -24, torso: -6 }], [2.0, -4.6, 'folded', { head: -2 }], [2.5, -4.5, 'stand', { head: 8 }], ['run', 3.9, 0.5], [4.4, 0.6, 'heart', { head: -6 }], [5.4, 0.6, 'folded', { head: -14 }], [6.8, 0.6, 'folded', { head: -10 }], [7.6, 0.6, 'heart', { head: 0 }], [9.2, 0.6, 'heart', { head: -8 }]),
        M('fyodorYoung', -5.0, { size: 1.18 }, [0, 2.7, 'stand', { turn: -1 }], [0.7, 2.6, 'beckon', { torso: -10 }], ...throb(1.1, 2.7, 0.4, [2.6, 'beckon', { armF: 66, foreF: 20, torso: -14 }], [2.6, 'beckon', { armF: 60, foreF: 90, torso: -8 }]), [3.7, 2.5, 'offer', { torso: -6 }], [4.6, 2.6, 'folded', { turn: 1, head: 6 }], [6.6, 2.6, 'folded', { head: 0 }], [7.6, 2.6, 'hip', { torso: 6 }], [9.2, 2.6, 'hip', { torso: 8, head: 10 }]),
        M('priest', -5.6, { size: 1.2 }, [0, 5.1, 'folded', { turn: -1, head: -8 }], [4.4, 5.1, 'folded'], [5.0, 5.1, 'raise', { armF: 124 }], [6.2, 5.1, 'raise', { armF: 100, foreF: 20 }], [7.4, 5.1, 'folded', { head: -14 }], [9.2, 5.1, 'folded', { head: -18 }]),
        M('generalWidow', -4.6, { size: 1.16 }, ...throb(0, 2.4, 0.4, [-6.6, 'point', { turn: 1, armF: 74, foreF: 44, torso: -8, head: 8 }], [-6.5, 'point', { turn: 1, armF: 80, foreF: 8, torso: -13, head: 0 }]), [3.0, -6.6, 'recoil'], ['walk+', 3.8, -5.4, { armF: 80, foreF: 6 }], ...throb(4.1, 6.2, 0.35, [-5.4, 'raise', { armF: 150, foreF: 44, torso: -4 }], [-5.4, 'raise', { armF: 140, foreF: 10, torso: -13, head: 4 }]), [6.9, -5.6, 'folded', { turn: -1, head: 6 }], [9.2, -5.7, 'folded', { head: 8 }]),
        A('babyIv', 5.2, -3.5, { size: 1.15, y: 1.1 }, [0, {}, { x: 783 }], [6.2, {}, { x: 783 }], [7.6, {}, { x: 0 }], [8.4, {}, { x: 0, y: 5 }], [9.2, {}, { x: 0, y: 0 }]),
      ],
    },
    b5: {
      set: 'tornmemory', length: 8.4, cam: cam(0, 4.1, 0.98, 0.2, 4.1, 1.06, 0.6, 5), phonePan: [[0, 0.6], [4.0, 1.0], [6.0, 1.8]],
      amb: [...DUSK, 0.18], lights: [L.side(1.4, DUSK, [-7, 8, -2], 12), L.lamp([3.5, 4.6, -4.8], 1.6, 3.8), L.fill(0.5, DUSK, [0, 5, 3], 8)],
      book: ['The memory was “like a corner torn out of a huge picture, which has all faded and disappeared except that fragment”. (I.4)', '“He remembered one still summer evening, an open window, the slanting rays of the setting sun”. (I.4)', 'She was “snatching him up in both arms, squeezing him close till it hurt”, then “holding him out in both arms to the image as though to put him under the Mother’s protection”. (I.4)', '“And suddenly a nurse runs in and snatches him from her in terror.” (I.4)'],
      ours: 'Only the wallpaper. The torn edge, the window, the light, the lamp and the icon are all in the text.',
      cast: [
        A('sofiaLoose', -0.4, -4.7, { size: 1.3 }, ...throb(0, 1.8, 0.45, ['kneel', { armF: 54, foreF: 78, armB: 62, foreB: 66, torso: -10, head: -20 }], ['kneel', { armF: 56, foreF: 82, armB: 64, foreB: 70, torso: 2, head: -10 }]), [2.5, 'kneel', { armF: 100, foreF: 14, armB: 96, foreB: 16, torso: -8, head: 14 }], ...throb(2.9, 5.0, 0.42, ['kneel', { armF: 106, foreF: 10, armB: 102, foreB: 12, torso: -12, head: 16 }], ['kneel', { armF: 100, foreF: 16, armB: 96, foreB: 18, torso: -4, head: 22 }]), [5.5, 'kneel', { armF: 94, foreF: 4, armB: 84, foreB: 8, torso: -24, head: 8 }], [6.3, 'kneel', { armF: 88, foreF: 8, armB: 74, foreB: 14, torso: -28, head: 12 }], [8.4, 'kneel', { armF: 78, foreF: 16, armB: 58, foreB: 30, torso: -26, head: 0 }]),
        A('alyoshaTot', 1.0, -4.5, { size: 0.94, carry: [[0, 'sofiaLoose', 'torso', 0.5, 0.06], [2.2, 'sofiaLoose', 'handF', 0.2, -1.22], [5.3, 'nurse', 'handF', 0.02, -1.3]] }, ...throb(0, 1.8, 0.45, [{ turn: -1, thF: 40, shF: -50, thB: 26, shB: -40, armF: 96, foreF: 40, armB: 84, foreB: 50, head: -10 }], [{ turn: -1, thF: 34, shF: -46, thB: 20, shB: -36, armF: 98, foreF: 44, armB: 86, foreB: 54, head: -16 }]), [2.4, { turn: 1, thF: 20, shF: -30, thB: 6, shB: -26, armF: 40, foreF: 20, armB: 30, foreB: 20, head: 10 }], [5.3, { turn: 1, thF: 10, shF: -24, thB: -4, shB: -20, armF: 34, foreF: 20, armB: 24, foreB: 20, head: 14 }], [5.5, { turn: -1, thF: 40, shF: -40, thB: 10, shB: -40, armF: 100, foreF: 6, armB: 84, foreB: 10, head: 4 }], [8.4, { turn: -1, thF: 24, shF: -34, thB: 8, shB: -30, armF: 96, foreF: 4, armB: 84, foreB: 10, head: 0 }]),
        M('nurse', -4.9, { size: 1.18, on: [3.4, 99] }, [3.4, 7.4, 'stand', { turn: -1 }], ['run+', 4.9, 3.0, { armF: 84, foreF: 10, armB: 74, foreB: 20, torso: -14 }], [5.2, 2.7, 'offer', { armF: 96, foreF: 4, armB: 88, foreB: 8, torso: -20 }], [5.7, 3.1, 'hold', { torso: 6, armF: 52, foreF: 66, armB: 46, foreB: 70 }], ['walk+', 6.6, 3.7, { turn: -1, torso: 8, armF: 52, foreF: 66, armB: 46, foreB: 70 }], [8.4, 3.8, 'hold', { torso: 4, armF: 52, foreF: 68, armB: 46, foreB: 72, head: -10 }]),
      ],
    },
    b6: {
      set: 'widowcoach', length: 14.4, cam: cam(-0.9, 4.3, 1, 0.9, 4.1, 1.05, 5, 9), phonePan: [[0, -3.6], [1.4, -4.2], [5.0, -4.0], [6.4, -0.2], [8.2, 1.6], [10.2, 2.5], [12.4, 2.2], [14.4, 3.7]],
      amb: [...DUSK, 0.21], lights: [L.side(1.3, DUSK, [9, 7, 1], 13), L.lamp([-7.4, 4.0, -4.6], 1.2, 4.4), L.fill(0.75, DAY, [-3, 7, 6], 12), L.lamp([3.2, 4.6, -4.0], 1.0, 3.4, { flicker: 0 })],
      moves: (() => { const D = [[12.3, 0], [14.4, 2.3]], m = drive(D, [0.96, 0.8], ['coachBack', 'coach', 'horse']); return { ...m, door: [[0, { w: 0.2 }], [11.1, { w: 0.2 }], [11.6, { w: 1 }], [12.3, { w: 1 }], [14.4, { w: 1, x: 2.3 }]], step: [[0, {}], [10.9, {}], [11.3, { y: 1.1 }], [12.3, { y: 1.1 }], [14.4, { y: 1.1, x: 2.3 }]] }; })(),
      book: ['Fyodor “came in to her drunk”. “She gave him two good, resounding slaps on the face, seized him by a tuft of hair, and shook him three times up and down.” (I.3)', 'The boys were “unwashed and in dirty linen”; she “promptly gave Grigory, too, a box on the ear”. (I.3)', '“She wrapped them just as they were in a rug, put them in the carriage, and drove off to her own town.” (I.3)', 'Grigory “made her a low bow”; “You are a blockhead all the same,” she shouted. (I.3)'],
      ours: 'The crest on the carriage door, and Grigory holding the rug.',
      cast: [
        M('fyodorGlass', -3.8, { size: 1.12, when: { held: [0, 1.95] } }, [0, -6.9, 'stand', { armF: 50, foreF: 80, z: -0.5 }], ['walk+', 1.3, -5.0, { armF: 60, foreF: 84, torso: 8, head: 8, z: 0 }], [1.7, -5.0, 'hip', { armF: 80, foreF: 60, torso: 6 }], [1.95, -5.0, 'struck', { head: 26, torso: 12 }], [2.3, -5.0, 'stand', { torso: 2 }], [2.6, -5.1, 'struck', { head: 28, torso: 15 }], [3.1, -5.0, 'recoil', { torso: -14 }], ...[0, 1, 2].flatMap(k => [[3.35 + k * 0.5, -4.95, 'recoil', { torso: -2, y: 14, head: 10 }], [3.6 + k * 0.5, -4.95, 'recoil', { torso: -26, y: 0, head: -10 }]]), [5.1, -5.1, 'heart', { head: 6, torso: 4 }], [7.0, -5.1, 'headInHands', { head: -8, torso: -6 }], [9.5, -5.1, 'folded', { head: 0 }], [14.4, -5.1, 'folded', { head: 6 }]),
        M('generalWidowRug', -3.9, { size: 1.14, ride: 'coach', when: { held: [7.15, 7.75] } }, [0, 0.4, 'stand', { turn: -1 }], ['walk', 1.4, -2.95], [1.7, -2.95, 'strike', { torso: 8 }], [1.95, -2.95, 'offer', { torso: -14, armF: 96, foreF: 0 }], [2.35, -2.95, 'strike', { torso: 8 }], [2.6, -2.95, 'offer', { torso: -16, armF: 98, foreF: 0 }], [3.1, -3.0, 'offer', { armF: 104, foreF: 4, torso: -8 }], ...[0, 1, 2].flatMap(k => [[3.35 + k * 0.5, -3.0, 'offer', { armF: 118, foreF: 4, torso: -2 }], [3.6 + k * 0.5, -3.0, 'offer', { armF: 94, foreF: 4, torso: -12 }]]), [4.9, -2.9, 'stand', { torso: 4, head: 6 }], ['walk', 6.1, -1.25], [6.35, -1.25, 'strike', { torso: 8 }], [6.6, -1.2, 'offer', { torso: -14, armF: 94, foreF: 0 }], [6.95, -1.1, 'offer', { armF: 70, foreF: 20 }], [7.2, -0.9, 'hold', { torso: 4 }], [7.55, 0.6, { armF: 128, foreF: 10, armB: 134, foreB: 8, torso: 6, thF: 20, thB: -18 }], [7.85, 0.75, { armF: 80, foreF: 14, armB: 74, foreB: 18, torso: -22, thF: 20, thB: -18 }], [8.3, 0.8, { armF: 74, foreF: 20, armB: 66, foreB: 26, torso: -18 }], ['walk+', 10.2, 2.5, { armF: 74, foreF: 14, armB: 66, foreB: 20, torso: -12 }],
          [10.45, 3.0, { y: 40, thF: 70, shF: -60, skU: 24, skL: -40, torso: -20, armF: 90 }], [10.75, 3.2, 'bowed', { y: 100, z: -1.4, torso: -34 }], [11.1, 3.6, 'sit', { y: -8, z: -1.4, turn: -1, torso: -2 }], [12.2, 3.6, 'sit', { y: -8, torso: -4, head: 4, armF: 40, foreF: 60 }], ...throb(12.5, 14.4, 0.3, [3.62, 'sit', { y: -4, armF: 70, foreF: 60, torso: -8, head: 10 }], [3.54, 'sit', { y: -10, armF: 78, foreF: 30, torso: -14, head: -2 }])),
        M('grigoryRug', -4.5, { size: 1.14, when: { held: [0, 7.15] } }, [0, 0.2, 'stand', { turn: -1, armF: 30, foreF: 70, head: -4 }], [6.4, 0.2, 'stand', { armF: 30, foreF: 70, head: -4 }], [6.62, 0.28, 'struck', { head: 26, torso: 12, armF: 30, foreF: 70 }], [7.0, 0.2, 'stand', { head: -14, armF: 40, foreF: 50 }], [7.4, 0.1, 'stand', { head: -12 }], [8.6, 0.1, 'stand', { turn: 1, head: -10 }], ['walk', 10.4, 1.0], [11.6, 1.0, 'stand', { head: 2 }], [12.4, 1.0, 'bowed', { torso: -66, head: -16, armF: 20, armB: 14 }], [13.4, 1.0, 'bowed', { torso: -60, head: -16, armF: 20, armB: 14 }], [14.4, 1.0, 'bowed', { torso: -62, head: -14, armF: 20, armB: 14 }]),
        M('ivanBoy', -3.8, { size: 1.08, ride: 'coach', when: { rug: [7.8] } }, [0, 1.35, 'stand', { turn: -1, head: 8 }], [6.4, 1.35, 'stand', { head: 14 }], [6.7, 1.45, 'recoil', { head: 10 }], [7.4, 1.4, 'stand', { head: 16 }], [7.85, 1.4, 'folded', { head: 0 }], [8.5, 1.4, 'folded', { turn: 1 }], ['walk+', 9.6, 3.0, 'folded', { head: -4 }], [9.8, 3.1, 'folded', { y: 60, thF: 60, shF: -50 }], [10.05, 3.15, 'folded', { y: 116, z: -1.4 }], [10.5, 1.55, 'folded', { turn: 1, y: 98 }], [11.4, 1.7, 'folded', { turn: -1, y: 98, head: -4 }], [14.4, 1.7, 'folded', { y: 98, head: -8 }]),
        M('alyoshaBoy', -3.7, { size: 1.06, ride: 'coach', when: { rug: [7.8] } }, [0, 2.15, 'stand', { turn: -1, head: 4 }], [6.4, 2.15, 'stand', { head: 12 }], [6.7, 2.25, 'recoil', { head: 10 }], [7.4, 2.1, 'stand', { head: 14 }], [7.85, 2.05, 'folded', { head: 0 }], [8.3, 2.05, 'folded', { turn: 1 }], ['walk+', 9.0, 3.1, 'folded', { head: 0 }], [9.25, 3.15, 'folded', { y: 64, thF: 60, shF: -50 }], [9.5, 3.18, 'folded', { y: 124, z: -1.5 }], [9.95, 4.95, 'folded', { turn: 1, y: 124 }], [14.4, 4.95, 'folded', { y: 124, head: 6 }]),
        A('coachman', 6.75, -4.55, { size: 1.0, ride: 'coach' }, [0, 'sit', { y: 60, head: -12 }], [11.4, 'sit', { y: 60, head: 0 }], [11.9, 'sit', { y: 60, armF: 140, foreF: 40 }], [12.2, 'sit', { y: 60, armF: 74, foreF: 14, torso: -8 }], [14.4, 'sit', { y: 60, armF: 74, foreF: 26 }]),
      ],
    },
    b7: {
      set: 'quarters', length: 8.0, cam: cam(0, 4.2, 1, 0.6, 3.6, 1.18, 0.8, 6), phonePan: [[0, 1.6], [1.6, -1.8], [3.0, -0.6], [5.0, 2.2]],
      amb: [...COLD, 0.13], lights: [L.side(1.2, SNOWY, [-7, 8, -2], 10), L.lamp([-2.4, 3.4, -3.0], 1.6, 5.2), L.lamp([4.6, 5.0, -2.6], 1.1, 4.6, { flicker: 0 })],
      book: ['“I went to the window, put my forehead against the frozen pane”, says Dmitri, then “took out a banknote for five thousand roubles (it was lying in a French dictionary)”. (III.4)', 'He “opened the door into the passage, and, stepping back, made her a deep bow, a most respectful, a most impressive bow”. (III.4)', 'She “bowed down to my feet—not a boarding-school curtsey, but a Russian bow, with her forehead to the floor. She jumped up and ran away.” (III.4)'],
      ours: 'The room. He tells this story himself, so every kindness in it is by his own account.',
      cast: [
        A('dmitriBanknote', 0.6, -4.7, { size: 1.24, face: -1, when: { held: [2.7, 4.3] } }, [0, 'hip', { turn: -1 }], [0.5, 'hip', { turn: -1 }], [0.7, 'stand', { turn: 1 }], [1.1, 'walkA', { x: 120 }], [1.5, 'walkB', { x: 240 }], [1.8, 'bowed', { x: 285, torso: -14, armF: 130, foreF: 40 }], [2.5, 'bowed', { x: 288, torso: -16, armF: 134, foreF: 40 }], [2.7, 'offer', { x: 270, turn: 1 }], [2.9, 'stand', { x: 260, turn: -1 }], [3.2, 'walkA', { x: 160, turn: -1, armF: 60, foreF: 30 }], [3.6, 'walkB', { x: 60, turn: -1, armF: 70, foreF: 20 }], [3.9, 'offer', { x: 10, turn: -1 }], [4.3, 'offer', { x: 10, turn: -1 }], [4.8, 'stand', { x: 30, turn: -1 }], [5.4, 'bowed', { x: 40, turn: -1, torso: -62, head: -20, armF: 10, armB: 10 }], [6.2, 'bowed', { x: 40, turn: -1, torso: -58, head: -20 }], [7.0, 'stand', { x: 40, turn: -1 }], [8.0, 'heart', { x: 40, turn: -1, head: -6 }]),
        A('katerinaShawl', 3.2, -4.4, { size: 1.2, face: -1, when: {} }, [0, 'folded', { head: -4 }], [2.6, 'folded', { head: 2 }], [3.9, 'recoil', { torso: 2 }], [4.3, 'offer'], [4.8, 'heart'], [5.8, 'heart', { head: -8 }], [6.3, 'kneelLow', { x: 14 }], [6.9, 'kneelLow', { x: 14 }], [7.2, 'stand', { turn: 1 }], [7.35, 'walkA', { turn: -1, x: -50, torso: -10 }], [7.7, 'walkB', { turn: -1, x: -130, torso: -12 }], [8.0, 'walkA', { turn: -1, x: -210, torso: -12 }]),
      ],
    },
    b8: {
      set: 'samsonov', length: 6.6, cam: cam(0, 4.4, 1, 0.4, 4.1, 1.08, 1, 5.4), phonePan: [[0, -4.4], [2.0, -3.4], [3.8, 2.4]],
      amb: [...COLD, 0.14], lights: [L.side(1.2, SNOWY, [-9, 8, -7], 11), L.lamp([2.6, 4.8, -2.6], 1.4, 5.0, { flicker: 0.02 }), L.fill(0.6, COLD, [-3, 7, 5], 11)],
      book: ['She had been “at seventeen betrayed by some one, some sort of officer, and immediately afterwards abandoned by him”. (VII.3)', 'The merchant “had brought the slim, delicate, shy, timid, dreamy, and sad girl of eighteen from the chief town of the province”. (VII.3)', 'She lay “clenching my teeth and crying all night, thinking, ‘I’ll pay him out, I’ll pay him out!’” (VII.3)'],
      ours: 'The officer leaving through one door as she reaches the other. In the book a year or so lies between them, and Samsonov lodges her in a relative’s house.',
      cast: [
        A('officerPole', -5.0, -9.1, { size: 0.82, face: -1 }, ...walk(0, 6.6, -30, 340, {}, 0.4)),
        A('grushenkaGirl', -2.6, -4.2, { size: 1.18 }, [0, 'stand', { turn: -1, head: -4 }], [1.2, 'plead', { turn: -1, torso: -6 }], [2.2, 'stand', { turn: -1, head: -20 }], [2.45, 'stand', { turn: 1, head: -20 }], ...walk(2.6, 4.0, 0, 190, { head: -20 }), [4.6, 'folded', { x: 190, head: -26 }], [5.4, 'hideFace', { x: 190 }], [6.6, 'hideFace', { x: 190, torso: -16 }]),
        A('samsonov', 5.35, -4.6, { size: 1.24, face: -1 }, [0, 'sit', { y: -76, torso: 6, armF: 50, foreF: 20 }], [3.4, 'sit', { y: -76, torso: 6, armF: 50, foreF: 20, head: -8 }], [4.4, 'sit', { y: -76, torso: -4, armF: 76, foreF: 20 }], [5.0, 'sit', { y: -76, torso: -6, armF: 70, foreF: 40 }], [6.6, 'sit', { y: -76, torso: -2, armF: 74, foreF: 24 }]),
      ],
    },
    b9: {
      set: 'novice', length: 13.4, cam: cam(-1.6, 4.4, 1, 1.4, 4.2, 1.06, 3, 11), phonePan: [[0, -5.8], [3.0, -5.6], [4.8, -0.2], [9.4, 0.2], [10.9, 5.9], [13.4, 6.0]],
      amb: L.day, lights: [L.side(1.1, DAY, [9, 11, 2], 14), L.fill(0.7, DAY, [-6, 8, 6], 13), L.lamp([0, 6.4, -4.0], 0.8, 4.6)],
      moves: { hooks: [[0, { y: 9 }], [5.6, { y: 9 }], [6.5, { y: 0 }], [7.8, { y: 0 }], [8.5, { y: 9 }]] },
      book: ['Grigory had put up the tombstone “at his own expense”. Alyosha “stood with bowed head and walked away without uttering a word”. (I.4)', '“It’s impossible, I think, for the devils to forget to drag me down to hell with their hooks when I die. Then I wonder—hooks? Where would they get them? What of? Iron hooks? Where do they forge them?” (I.4)', '“But there are no hooks there,” said Alyosha. (I.4)', 'The pilgrims “fell down before him, wept, kissed his feet, kissed the earth on which he stood, and wailed”. (I.5)'],
      ours: 'The hooks and devils on their strings: they are only in Fyodor’s talk. The name on the stone, and Zosima bringing the novice’s robe himself.',
      cast: [
        M('alyoshaSchool', -4.2, { size: 1.18 }, [0, -4.3, 'stand', { turn: -1 }], [0.9, -4.3, 'folded', { head: -10 }], [1.7, -4.3, 'folded', { torso: -10, head: -24 }], [3.2, -4.3, 'folded', { torso: -10, head: -24 }], ['walk', 4.7, -0.7, { head: -4 }], [5.1, -0.7, 'talk', { head: 4 }], [5.8, -0.7, 'folded', { head: 4 }], [6.8, -0.7, 'folded', { head: 12 }], [7.3, -0.7, 'talk', { head: -8 }], [7.6, -0.7, 'talk', { head: 6 }], [7.9, -0.7, 'talk', { head: -4 }], [8.8, -0.5, 'offer', { armF: 84, torso: -4 }], [9.5, -0.5, 'offer', { armF: 80, torso: -4 }], ['walk', 11.2, 4.4], [11.7, 4.5, 'kneel', { head: 6 }], [12.4, 4.5, 'kneel', { armF: 92, foreF: 6, armB: 84, foreB: 10, head: 6 }], [13.4, 4.5, 'kneel', { armF: 88, foreF: 12, armB: 80, foreB: 16, head: -14 }]),
        M('fyodorGlass', -4.5, { size: 1.12, when: { held: [0, 8.3] } }, [0, 1.3, 'stand', { turn: -1, armF: 40, foreF: 80 }], [4.8, 1.3, 'listen', { armF: 40, foreF: 80 }], [5.7, 1.3, 'stand', { armF: 50, foreF: 70, head: 8 }], [6.3, 1.3, 'raise', { armF: 60, foreF: 70, armB: 150, foreB: 6, head: 18, torso: 8 }], ...throb(6.6, 7.6, 0.25, [1.3, { armF: 60, foreF: 70, armB: 152, foreB: 6, head: 20, torso: 11 }], [1.3, { armF: 60, foreF: 74, armB: 146, foreB: 10, head: 14, torso: 5 }]), [8.0, 1.3, 'stand', { head: 6 }], [8.6, 1.2, 'hideFace'], [9.4, 1.2, 'hideFace', { torso: -16 }], [10.2, 1.5, 'offer', { turn: 1, armF: 84 }], [11.2, 1.5, 'wave'], [12.0, 1.5, 'heart', { head: -6 }], [13.4, 1.5, 'heart', { head: -10 }]),
        M('grigory', -4.8, { size: 1.14 }, [0, -7.9, 'point', { armF: 66 }], [0.9, -7.9, 'talk', { armF: 58, foreF: 20 }], [2.0, -7.9, 'folded', { head: -16 }], [13.4, -7.9, 'folded', { head: -18 }]),
        M('zosimaCassock', -5.2, { size: 1.18, quiet: [0, 9.6] }, [0, 6.9, 'stand', { turn: -1, z: -0.9 }], [9.8, 6.9, 'stand'], ['walk+', 11.2, 6.2, { z: 0.5, armF: 50, foreF: 40, handF: -84 }], [11.9, 6.1, 'offer', { armF: 74, foreF: 6, handF: -72, torso: -6 }], [12.6, 6.0, 'offer', { armF: 80, foreF: 6, handF: -72, torso: -14 }], [13.4, 6.0, 'offer', { armF: 78, foreF: 8, handF: -72, torso: -13, head: -10 }]),
        A('pilgrimOld', 8.3, -4.2, { size: 1.08, face: -1 }, [0, 'kneel', 'pray', { y: -98 }], [10.6, 'kneel', 'pray', { y: -98 }], [11.4, 'kneelLow'], [13.4, 'kneelLow']),
      ],
    },
    b10: {
      set: 'storm', length: 6.8, cam: cam(0, 4.4, 1, -1.6, 3.9, 1.14, 1.4, 5.4), phonePan: [[0, 1.6], [1.4, 0.4], [2.6, -1.8], [4.6, -3.0]],
      amb: [...COLD, 0.11], lights: [L.lamp([-5.4, 5.2, -2.4], 1.4, 4.6), L.side(3.0, SNOWY, [-0.5, 9, 0], 13, { fade: [[2.5, 0.04], [2.66, 1], [2.86, 0.2], [3.0, 0.9], [4.2, 0.22]] }), L.fill(0.24, COLD, [4, 7, 5], 11)],
      moves: { bolt: [[0, { y: 14 }], [2.5, { y: 14 }], [2.72, { y: 0 }], [4.6, { y: 0 }], [6.8, { y: 0 }]] },
      book: ['“I went to beat her, and I stayed. The storm broke—it struck me down like the plague. I’m plague-stricken still”. (III.5)', '“That captain, father’s agent, had given Grushenka an I.O.U. of mine for her to sue me for payment”. (III.5)'],
      ours: 'The lightning is Dmitri’s own phrase, cut out of pasteboard. The room is ours too, and so is the paper in her hand.',
      cast: [
        A('grushenkaPaper', -5.4, -4.6, { size: 1.18 }, [0, 'sit', { y: -92, torso: 8, head: -8, armF: 40, foreF: 90 }], [1.4, 'sit', { y: -92, torso: 10, head: 8, armF: 40, foreF: 90 }], [2.8, 'sit', { y: -92, torso: 4, head: 4, armF: 40, foreF: 110 }], [4.6, 'sit', { y: -92, torso: 2, head: -6, armF: 56, foreF: 60 }], ...throb(5.0, 6.8, 0.6, ['sit', { y: -92, torso: 4, head: 0, armF: 58, foreF: 74 }], ['sit', { y: -92, torso: 0, head: -8, armF: 58, foreF: 50 }])),
        A('dmitri', 5.2, -4.2, { size: 1.26, face: -1 }, [0, 'strike', { x: -200 }], [0.5, 'stride', 'strike', { x: -70 }], [1.0, 'walkB', 'strike', { x: 60 }], [1.5, 'stride', 'strike', { x: 200 }], [2.0, 'strike', { x: 330, torso: -12 }], [2.6, 'strike', { x: 340, torso: -4 }], [2.8, 'recoil', { x: 334, torso: 14, head: 20, armF: 120, armB: 60 }], [3.4, 'kneel', { x: 352, torso: 8, head: 14, armF: 40, foreF: 20 }], [4.4, 'kneel', { x: 360, torso: -6, armF: 50, foreF: 110, head: 4 }], [6.8, 'kneel', { x: 372, torso: -10, armF: 84, foreF: 16, armB: 60, foreB: 40, head: 8 }]),
      ],
    },
    b11: {
      set: 'dollhouse', length: 6.4, cam: cam(0, 4.6, 0.96, 0.5, 4.6, 1.04, 0.8, 5), phonePan: [[0, -4.4], [2.6, -2.2], [4.4, 1.4]],
      amb: [...DUSK, 0.2], lights: [L.side(1.0, DUSK, [-9, 8, 1], 13), L.lamp([2.6, 3.4, -5.2], 1.5, 4.8), L.lamp([0.8, 6.8, -5.0], 1.6, 3.8, { fade: [[3.6, 0], [4.4, 1]] }), L.fill(0.55, DAY, [4, 9, 6], 13)],
      moves: { lamp: [[0, HIDE], [3.6, HIDE], [3.61, { y: 0 }]] },
      book: ['The house had “all sorts of unexpected little cupboards and closets and staircases. There were rats in it, but Fyodor Pavlovitch did not altogether dislike them.” (III.1)', '“Why Ivan Fyodorovitch had come amongst us I remember asking myself at the time with a certain uneasiness.” (I.3)', '“They get on so well together!” (I.3)'],
      ours: 'The house cut open. The lamp lit upstairs says that the guest is expected.',
      cast: [
        A('ivanBag', -4.4, -5.6, { size: 0.86 }, ...walk(0, 2.8, -420, 0), [3.2, 'stand', { x: 0, head: 4 }], ...walk(3.4, 4.4, 0, 250, { y: 23 }), [4.9, 'stand', { x: 270, y: 23, head: -2 }], [6.4, 'stand', { x: 270, y: 23, head: -4 }]),
        A('fyodorGlass', 0.8, -5.7, { size: 0.82, face: -1, y: 0.2 }, [0, 'sit', { y: -86 }], [2.2, 'sit', { y: -86 }], [2.9, 'stand'], [3.4, 'rejoice'], [4.2, 'offer', { armF: 90, armB: 100, foreB: 10 }], [4.9, 'offer', { armF: 80, foreF: 30, armB: 90, foreB: 20, torso: -6 }], [6.4, 'raise', { armF: 126 }]),
        A('grigory', 6.4, -5.8, { size: 0.82, face: -1, y: 0.2 }, [0, 'folded'], [4, 'folded'], [5, 'bowed', { torso: -20 }], [6.4, 'folded', { head: -10 }]),
      ],
    },
    b12: {
      set: 'spree', length: 7.0, cam: cam(0, 4.4, 1, 0, 4.1, 1.1, 0.8, 5.6), phonePan: [[0, -3.2], [2.8, -2.6], [4.6, 1.2], [6.4, 4.4]],
      amb: [...COLD, 0.1], lights: [L.lamp([-0.7, 2.6, -4.2], 2.4, 8, { color: FIRE, flicker: 0.16 }), L.lamp([-3.4, 5.2, -1.6], 1.4, 6, { color: FIRE, flicker: 0.1 }), L.lamp([5.8, 5.4, -3.0], 1.4, 5.4, { color: GOLD }), L.fill(0.4, COLD, [0, 12, 5], 14)],
      moves: { cashA: [[0, { y: 11 }], [0.8, { y: 10 }], [7.0, { y: -5.5, x: 0.8 }]], cashB: [[0, { y: 12 }], [2.2, { y: 11 }], [7.0, { y: 0.5, x: -0.9 }]] },
      book: ['“I had three thousand just then in my pocket. I drove with Grushenka to Mokroe, a place twenty-five versts from here. I got gypsies there and champagne and made all the peasants there drunk on it, and all the women and girls. I sent the thousands flying.” (III.5)', '“In three days’ time I was stripped bare, but a hero.” (III.5)', 'All he got for it, he told the tavern, was “permission to kiss her foot”. (VIII.5)'],
      ours: 'A spree in the street, with the banknotes falling like snow. Three thousand is his own figure.',
      cast: [
        A('dmitriNotes', -3.2, -4.2, { size: 1.26 }, ...throb(0, 3.2, 0.4, ['raise', { armF: 60, foreF: 80, torso: -8 }], ['rejoice', { y: 8, armF: 160, head: 12 }]), [3.8, 'rejoice', { x: 20 }], ...throb(4.2, 7.0, 0.4, ['rejoice', { x: 24, y: 10, armF: 160, armB: 140 }], ['raise', { x: 20, armF: 70, foreF: 70, torso: -10 }])),
        A('grushenka', 6.5, -4.3, { size: 1.12, face: -1 }, [0, 'hip', { head: 8 }], [1.6, 'talk2', { torso: 6, head: 10 }], [2.6, 'rejoice', { armF: 100, foreF: 50 }], [3.6, 'hip', { head: 10, torso: 6 }], [4.6, 'rejoice', { armF: 110, foreF: 40, head: 12 }], [5.6, 'hip', { torso: 4 }], [7.0, 'talk2', { head: 12 }]),
        A('gypsy', 1.9, -3.9, { size: 1.14, face: -1 }, ...throb(0, 7.0, 0.35, ['raise', { armF: 150, foreF: 20, armB: 40, foreB: 80, skU: 10, x: 0, y: 6, torso: 6 }], ['raise', { armF: 120, foreF: 60, armB: 70, foreB: 60, skU: -8, x: 14, y: 0, torso: -6 }])),
        A('gypsyMan', -5.9, -4.8, { size: 1.12 }, ...throb(0, 7.0, 0.3, ['hold', { armF: 34, foreF: 60, armB: 50, foreB: 70, torso: 2 }], ['hold', { armF: 28, foreF: 72, armB: 50, foreB: 66, torso: -4 }])),
        A('peasantB', 4.15, -2.7, { size: 1.06, face: -1 }, ...throb(0, 7.0, 0.6, ['kneel', { torso: -50, armF: 60, foreF: 10, armB: 40 }], ['kneel', { torso: -18, armF: 140, foreF: 6, armB: 60, head: 14 }])),
      ],
    },
    b13: {
      set: 'tavernfront', length: 7.4, cam: cam(-0.6, 4.3, 1, 0.2, 3.7, 1.16, 0.8, 4.8), phonePan: [[0, -3.6], [1.0, -3.2], [3.0, -0.6], [7.4, -0.2]],
      amb: L.grey, lights: [L.side(1.1, SNOWY, [8, 11, 3], 14), L.fill(0.9, DAY, [-6, 8, 6], 13), L.lamp([-2.2, 4.6, -0.8], 1.5, 6.5, { color: DAY, flicker: 0 })],
      book: ['“He dragged me out of the tavern into the market-place; at that moment the boys were coming out of school, and with them Ilusha.” (IV.7)', '“‘Let go, let go, it’s my father, forgive him!’” He “clutched at that hand, that very hand, in his little hands and kissed it”. (IV.7)', 'The beard was “very much like a wisp of tow”. (IV.6)'],
      ours: 'The sign over the school. The rest is on the page: the tavern’s name, the market-place, the crowd that laughs.',
      cast: [
        A('dmitri', -4.6, -4.0, { size: 1.26 }, [0, 'stand', { armB: -64, foreB: 24, torso: -10 }], ...walk(0.3, 2.7, 0, 400, { armB: -62, foreB: 26, torso: -14, armF: 40, foreF: 60 }, 0.4), [3.1, 'stand', { x: 440, armB: -60, foreB: 28, torso: -6 }], [3.3, 'offer', { x: 440, turn: -1, armF: 58, foreF: 10, torso: 4 }], ...throb(3.6, 4.6, 0.33, ['offer', { x: 440, turn: -1, armF: 62, foreF: 10, torso: 6, head: 2 }], ['offer', { x: 440, turn: -1, armF: 54, foreF: 14, torso: 0, head: -4 }]), [5.2, 'offer', { x: 440, turn: -1, armF: 52, foreF: 16, torso: -4, head: -18 }], [5.9, 'offer', { x: 440, turn: -1, armF: 46, foreF: 20, torso: -2, head: -18 }], [6.4, 'stand', { x: 452, turn: -1, armF: 14, foreF: 30, torso: 6, head: -14 }], [7.4, 'stand', { x: 460, turn: -1, armF: 10, foreF: 40, torso: 8, head: -16 }]),
        A('snegiryov', -7.1, -4.15, { size: 1.16, when: { held: [98, 99] } }, [0, 'stand', { torso: -46, head: 34, armF: 50, foreF: 40, armB: 30 }], ...walk(0.3, 2.7, 0, 432, { torso: -48, head: 34, armF: 60, foreF: 30, armB: 40, foreB: 30 }, 0.3), [3.1, 'stand', { x: 452, torso: -46, head: 32, armF: 60 }], ...throb(3.4, 4.9, 0.3, ['stand', { x: 456, torso: -42, head: 34, armF: 84, foreF: 30, armB: 70, foreB: 40 }], ['stand', { x: 450, torso: -48, head: 28, armF: 76, foreF: 44, armB: 64, foreB: 50 }]), [5.9, 'stand', { x: 450, torso: -44, head: 26, armF: 50, foreF: 60 }], [6.4, 'kneel', { x: 444, torso: -22, head: -16, armF: 50, foreF: 80 }], [7.4, 'kneel', { x: 444, torso: -16, head: -22, armF: 70, foreF: 40, armB: 60, foreB: 40 }]),
        A('ilyusha', 7.4, -3.5, { size: 1.12, face: -1 }, [0, 'stand', { x: -160 }], ...walk(1.0, 1.9, -160, 60, {}, 0.3), [2.1, 'recoil', { x: 70, torso: 4 }], ...walk(2.3, 3.8, 70, 716, { armF: 110, foreF: 20, armB: 100, foreB: 20, head: 14, torso: -14 }, 0.22), [4.0, 'plead', { x: 724, turn: 1, head: 16 }], [4.2, 'plead', { x: 724, turn: -1, armF: 120, foreF: 10, armB: 116, foreB: 12, head: 20 }], [4.7, 'kneel', { x: 712, turn: -1, armF: 118, foreF: 30, armB: 112, foreB: 34, torso: -4, head: 22 }], [5.0, 'kneel', { x: 712, turn: -1, armF: 124, foreF: 34, armB: 118, foreB: 38, torso: -8, head: 20 }], [5.9, 'kneel', { x: 712, turn: -1, armF: 124, foreF: 34, armB: 118, foreB: 38, torso: -6, head: 18 }], [6.5, 'kneel', { x: 736, turn: 1, armF: 80, foreF: 30, armB: 70, foreB: 30, torso: -14, head: 0 }], [7.4, 'kneel', { x: 760, turn: 1, armF: 78, foreF: 40, armB: 68, foreB: 40, torso: -20, head: -6 }]),
        A('peasantA', 4.0, -5.0, { size: 1.14, face: -1 }, ...throb(0, 7.4, 0.4, ['hip', { torso: 8, head: 10, armF: 60, foreF: 80 }], ['hip', { torso: -2, head: 2, armF: 64, foreF: 84 }])),
        A('boyFat', 5.6, -4.2, { size: 1.1, face: -1 }, [0, 'stand', { x: -240 }], ...walk(0.8, 2.0, -240, 0), ...throb(2.4, 7.4, 0.35, ['point', { torso: 4, y: 4 }], ['point', { torso: -6, y: 0, armF: 100 }])),
        A('boyCap', 2.9, -5.6, { size: 1.06, face: -1 }, [0, 'stand', { x: -420 }], ...walk(0.4, 2.0, -420, 0), ...throb(2.3, 7.4, 0.35, ['raise', { y: 8 }], ['raise', { y: 0, armF: 120 }])),
      ],
    },
    b14: {
      set: 'envelope', length: 6.0, cam: cam(0, 4.4, 1, 0.3, 4.2, 1.06, 1, 5), phonePan: [[0, -1.6], [1.4, -1.4], [2.4, 3.2], [3.2, 3.2], [4.2, -3.4]],
      amb: [...GOLD, 0.12], lights: [L.lamp([-0.6, 5.6, -3.4], 1.9, 8.4), L.lamp([5.4, 3.4, -1.8], 1.5, 5.0), L.lamp([-6.4, 3.6, -1.6], 0.8, 3.4, { color: [0.7, 1, 0.75], flicker: 0 })],
      moves: { bow: [[0, { y: 19 }], [1.8, { y: 19 }], [2.7, { y: 0 }]] },
      book: ['Three thousand roubles, “packed into a large envelope, sealed with five seals, and tied across with red tape”. (III.5)', '“On the envelope is written: ‘To my angel, Grushenka, when she will come to me.’ He scrawled it himself in silence and in secret, and no one knows that the money’s there except the valet, Smerdyakov, whom he trusts like himself.” (III.5)', 'Smerdyakov himself says there were three seals. (V.6)'],
      ours: 'Its size. Everyone in the novel will end up thinking about this envelope, so here it fills the room.',
      cast: [
        A('fyodorGown', 5.0, -4.0, { size: 1.08, face: -1 }, [0, 'raise', { armF: 100, foreF: 20, armB: 90, foreB: 30 }], [1.0, 'raise', { armF: 116, foreF: 20, armB: 80, foreB: 40 }], [2.0, 'raise', { armF: 96, foreF: 30, armB: 106, foreB: 20 }], [2.8, 'raise', { armF: 112, foreF: 10, armB: 104, foreB: 10, torso: -6 }], [3.6, 'heart', { head: 8 }], [4.6, 'heart', { head: 12, y: 6 }], [6.0, 'heart', { head: 14 }]),
        A('smerdyakov', -6.4, -3.4, { size: 1.12 }, [0, 'folded', { x: -90 }], [2.6, 'folded', { x: -90 }], [3.4, 'listen', { x: 0, torso: -10 }], [4.0, 'listen', { armF: 100, foreF: 40, torso: -8 }], [4.2, 'listen', { armF: 100, foreF: 26, torso: -8 }], [4.5, 'listen', { armF: 100, foreF: 40, torso: -8 }], [4.7, 'listen', { armF: 100, foreF: 26, torso: -8 }], [5.0, 'listen', { armF: 100, foreF: 44, torso: -8 }], [5.15, 'listen', { armF: 100, foreF: 26, torso: -8 }], [6.0, 'folded', { torso: -4, head: -4 }]),
      ],
    },

    /* ==================== Stories told inside the novel ==================== */
    x1: {
      set: 'orchard', length: 6.0, cam: cam(0, 4.4, 1, -1.4, 4.1, 1.14, 0.8, 5), phonePan: [[0, -4.0], [3.0, -3.4], [5.0, 0.6]],
      amb: L.day, lights: [L.side(1.3, DAY, [-3, 10, 0], 14), L.fill(0.8, DAWN, [5, 7, 5], 12)],
      moves: { birds: [[0, { x: -5, y: -1.4 }], [6.0, { x: 5, y: 0.6 }]] },
      book: ['“The first birds of spring were flitting in the branches, chirruping and singing at the windows.” (VI.1)', '“Birds of heaven, happy birds, forgive me, for I have sinned against you too.” (VI.1)', '“Every one of us has sinned against all men, and I more than any.” (VI.1)'],
      ours: 'The room. The windows on the garden, the old trees in bud and the birds are in the text.',
      cast: [
        A('markel', -5.0, -4.3, { size: 1.24 }, [0, 'sit', { y: -76, torso: 12, head: 4 }], [1.2, 'sit', { y: -76, torso: 8, head: 14, armF: 90, foreF: 20 }], [2.6, 'sit', { y: -76, torso: 2, head: 18, armF: 116, foreF: 10, armB: 60, foreB: 40 }], [3.8, 'sit', { y: -76, torso: 0, head: 0, armF: 70, foreF: 20 }], [4.6, 'sit', { y: -76, torso: -4, head: -12, armF: 72, foreF: 10 }], [6.0, 'sit', { y: -76, torso: -4, head: -14, armF: 72, foreF: 10 }]),
        A('zosimaBoy', -1.5, -4.0, { size: 1.2, face: -1 }, [0, 'stand', { x: -30 }], [2.4, 'lookUp', { x: -30 }], [3.2, 'walkA', { x: 10 }], [3.8, 'stand', { x: 40, armF: 70 }], [4.6, 'offer', { x: 46, armF: 74 }], [6.0, 'offer', { x: 46, armF: 74, head: 8 }]),
        A('markelMother', 1.0, -4.6, { size: 1.18, face: -1 }, [0, 'folded'], [2.0, 'folded', { head: -14 }], [3.0, 'hideFace'], [6.0, 'hideFace', { torso: -14 }]),
        A('nurse', 4.6, -4.8, { size: 1.12, face: -1 }, [0, 'folded'], [2.4, 'folded', { head: 8 }], [4, 'heart'], [6.0, 'heart', { head: -10 }]),
      ],
    },
    x2: {
      set: 'duelwood', length: 6.8, cam: cam(0, 4.4, 1, -0.4, 4.2, 1.06, 0.8, 5), phonePan: [[0, 4.2], [1.5, 4.0], [2.5, -4.0]],
      amb: [...DAWN, 0.2], lights: [L.side(1.4, DAWN, [1.4, 6, -9], 14), L.fill(1.0, DAWN, [-6, 7, 5], 12), L.fill(0.7, DAY, [7, 7, 5], 11)],
      moves: { smoke: [[0, HIDE], [1.29, HIDE], [1.3, { x: -0.5, y: -0.2 }], [2.0, { x: -0.7, y: 0.6 }], [3.4, { x: -0.4, y: 5 }], [3.5, HIDE]], pistol: [[0, HIDE], [3.29, HIDE], [3.3, { x: -6.3, y: 5.0, r: 0 }], [3.6, { x: -7.3, y: 7.0, r: 4 }], [3.95, { x: -8.4, y: 6.6, r: 9 }], [4.3, { x: -9.6, y: 3.4, r: 14 }], [4.5, { x: -10.2, y: 0.6, r: 16 }]] },
      book: ['“We were placed twelve paces apart; he had the first shot.” (VI.2)', '“His shot just grazed my cheek and ear.” (VI.2)', '“I seized my pistol, turned back and flung it far away into the wood. ‘That’s the place for you,’ I cried.” (VI.2)'],
      ours: 'The birches and the sunrise. Before it, that same morning, he had bowed to the ground before the servant he had struck.',
      cast: [
        A('zosimaOfficer', -5.0, -4.0, { size: 1.24, when: { held: [0, 3.3] } }, [0, 'stand', { torso: 4, armF: 6 }], [1.3, 'stand', { torso: 4, armF: 6 }], [1.45, 'struck', { head: 24, torso: 8 }], [2.2, 'stand', { armB: 60, foreB: 130 }], [2.7, 'stand', { turn: 1, armF: 30 }], [2.9, 'strike', { turn: -1, armF: 30, foreF: 60 }], [3.3, 'raise', { turn: -1, armF: 140, foreF: 0, torso: -10 }], [3.9, 'stand', { turn: -1, armF: 60 }], [4.1, 'stand', { turn: 1 }], [4.9, 'plead', { x: 16, armF: 60, armB: 50 }], [6.8, 'plead', { x: 30, armF: 66, foreF: 20, armB: 56, foreB: 20, head: 0 }]),
        A('rival', 5.6, -4.1, { size: 1.24, face: -1 }, [0, 'offer', { armF: 60, foreF: 20 }], [0.8, 'offer', { armF: 88, foreF: 0, torso: 2 }], [1.3, 'offer', { armF: 88, foreF: 0, torso: 2 }], [1.42, 'offer', { armF: 108, foreF: 6, torso: 8 }], [2.4, 'stand', { armF: 20 }], [3.6, 'recoil', { torso: 4 }], [5.0, 'talk', { torso: -4 }], [6.8, 'stand', { armF: 14, head: -8 }]),
        A('second', -7.0, -5.4, { size: 1.08 }, [0, 'folded'], [1.4, 'folded'], [1.6, 'recoil'], [2.6, 'folded'], [3.6, 'recoil'], [5.0, 'raise', { armF: 96 }], [6.8, 'raise', { armF: 110 }]), // each second stands behind his man, out of the line of fire
        A('secondB', 7.3, -5.6, { size: 1.08, face: -1 }, [0, 'folded'], [3.4, 'folded'], [3.8, 'talk2'], [6.8, 'hip', { torso: 6 }]),
      ],
    },
    x3: {
      set: 'birthday', length: 6.6, cam: cam(0, 4.4, 1, 0.4, 4.0, 1.14, 0.8, 5), phonePan: [[0, 0], [3.0, 0.4], [4.4, 3.4]],
      amb: L.room, lights: [L.lamp([0, 7.6, -4.4], 1.9, 9, { flicker: 0.03 }), L.lamp([-0.6, 5.0, -1.2], 1.2, 5.5, { flicker: 0.02 }), L.fill(0.7, DAY, [2, 7, 6], 12)],
      moves: { proofs: [[0, { y: 0.7, x: -1.6 }], [0.01, HIDE], [2.6, HIDE], [2.61, { y: 0.9, x: -1.4 }], [3.1, { y: 0 , x: 0 }]] },
      book: ['“After dinner he walked into the middle of the room, with a paper in his hand”. (VI.2)', 'He “brought out and laid on the table all the things he had been keeping for fourteen years”: her jewels, “a cross and a locket”, “her notebook and two letters”. (VI.2)', '“Fourteen years I’ve been in hell. I want to suffer.” (VI.2)'],
      ours: 'Zosima at the edge of the party. He tells the story, but never says he was in the room.',
      cast: [
        A('mikhail', -1.5, -3.9, { size: 1.28 }, [0, 'offer', { armF: 70, foreF: 50, x: -60 }], ...walk(0.2, 1.2, -60, 0, { armF: 64, foreF: 56 }), [2.0, 'talk', { armF: 66, foreF: 56, armB: 40 }], [2.6, 'offer', { armB: 80, foreB: 10, torso: -10 }], [3.1, 'offer', { armB: 70, foreB: 4, torso: -22, armF: 60 }], [3.8, 'stand', { armF: 20, armB: 20, head: -4 }], [4.8, 'plead', { torso: 2, head: 8 }], [6.6, 'bowed', { torso: -14 }]),
        A('guestLady', 4.0, -4.1, { size: 1.16, face: -1 }, [0, 'folded'], [2.6, 'folded', { head: 4 }], [3.3, 'recoil', { x: -14 }], [4.4, 'hideFace', { x: -14, torso: 6 }], [6.6, 'hideFace', { x: -14, torso: 6 }]),
        A('guestFat', 5.9, -4.7, { size: 1.16, face: -1 }, [0, 'hip'], [2.6, 'hip'], [3.4, 'recoil'], [4.6, 'talk2', { torso: 4 }], [6.6, 'talk2', { torso: 6, head: 10 }]),
        A('guestGlass', 2.7, -5.6, { size: 1.12, face: -1 }, [0, 'raise', { armF: 110 }], [2.0, 'raise', { armF: 90 }], [3.4, 'recoil', { torso: 6 }], [6.6, 'recoil', { torso: 2, armF: 60 }]),
        A('guestWife', -3.7, -5.2, { size: 1.14 }, [0, 'folded'], [2.8, 'folded'], [3.6, 'plead'], [4.6, 'headInHands'], [6.6, 'headInHands', { torso: -18 }]),
        A('zosimaCivil', -6.3, -3.4, { size: 1.18 }, [0, 'folded', { head: -10 }], [2.6, 'pray', { head: -6 }], [6.6, 'pray', { head: -14 }]),
      ],
    },
    x4: {
      set: 'seville', length: 7.0, cam: cam(-0.4, 4.4, 1, 0.8, 4.2, 1.08, 0.8, 5.6), phonePan: [[0, -1.8], [3.6, 0.4], [5.6, 4.4]],
      amb: [1, 0.97, 0.88, 0.32], lights: [L.side(1.5, [1, 0.94, 0.78], [-7, 12, 2], 16), L.fill(0.5, DAY, [6, 7, 6], 12)],
      book: ['“On the day before almost a hundred heretics had” been burnt here. (V.5)', '“‘Maiden, arise!’ and the maiden arises. The little girl sits up in the coffin and looks round, smiling with wide-open wondering eyes, holding a bunch of white roses they had put in her hand.” (V.5)', 'The Inquisitor is “tall and erect, with a withered face and sunken eyes”, in “his coarse, old, monk’s cassock”. (V.5)'],
      ours: 'The smoking stakes behind the crowd. In the poem the fires were the day before.',
      cast: [
        A('prisoner', -2.7, -4.3, { size: 1.34 }, [0, 'folded', { head: -10 }], [1.4, 'offer', { armF: 74, foreF: 10, head: -8 }], [2.4, 'offer', { armF: 96, foreF: 4, head: -4 }], [4.4, 'offer', { armF: 90, foreF: 8 }], [5.6, 'folded', { head: -4 }], [7.0, 'folded', { head: -4 }]),
        A('maiden', 1.4, -4.35, { size: 1.14, y: 1.7 }, [0, 'onBack', { y: -92, armF: 40, foreF: 100, armB: 40, foreB: 100 }], [2.0, 'onBack', { y: -92, armF: 40, foreF: 100, armB: 40, foreB: 100 }], [3.4, 'sit', { y: -70, turn: 1, torso: 8, armF: 50, foreF: 70, thF: 88, shF: 2 }], [3.8, 'sit', { y: -70, torso: 0, armF: 50, foreF: 70, head: 6 }], [4.6, 'sit', { y: -70, turn: 1, armF: 54, foreF: 70 }], [4.8, 'sit', { y: -70, turn: -1, armF: 54, foreF: 70, head: 4 }], [7.0, 'sit', { y: -70, turn: -1, armF: 60, foreF: 60, head: 8 }]),
        A('sevMother', 3.9, -3.5, { size: 1.14, face: -1 }, [0, 'kneel', 'plead', { y: -98 }], [2.4, 'kneel', 'pray', { y: -98 }], [3.4, 'kneel', 'recoil', { y: -98 }], [4.2, 'kneel', 'rejoice', { y: -98 }], [7.0, 'kneel', 'rejoice', { y: -98, head: 16 }]),
        A('sevOld', -5.0, -4.7, { size: 1.12 }, [0, 'folded'], [2.6, 'lookUp'], [3.6, 'rejoice', { armF: 90 }], [7.0, 'raise', { armF: 100 }]),
        A('sevMan', -6.6, -5.2, { size: 1.12 }, [0, 'folded'], [3.2, 'recoil'], [4.6, 'recoil', { torso: 4 }], [5.6, 'bowed'], [7.0, 'bowed', { torso: -40 }]),
        A('inquisitorDay', 5.9, -5.4, { size: 1.3, y: 0.9, face: -1 }, [0, 'stand', { x: -400 }], ...walk(3.4, 5.2, -400, 0), [5.8, 'point', { torso: 2 }], [7.0, 'point', { torso: 2, armF: 94 }]),
        A('sevGuard', 7.5, -5.0, { size: 1.18, y: 0.9, face: -1 }, [0, 'stand', { x: -400 }], ...walk(3.8, 5.6, -400, 0, { armF: 34, foreF: 40, handF: -72 }), [7.0, 'stand', { armF: 34, foreF: 40, handF: -72 }]),
      ],
    },
    x5: {
      set: 'firelake', length: 6.8, cam: cam(0, 4.4, 0.98, 0.2, 4.4, 1.08, 0.8, 4.6), phoneX: 2.1,
      amb: [1, 0.72, 0.5, 0.18], lights: [L.lamp([0, 0.6, -3.4], 2.2, 9, { color: FIRE, flicker: 0.14 }), L.lamp([3.4, 8.4, -3.2], 1.6, 6.4, { color: DAY, flicker: 0 }), L.lamp([-5, 1.5, -2.6], 1.4, 6, { color: FIRE, flicker: 0.12 })],
      moves: { cloud: [[0, { x: 0.5, y: -0.5 }]], bulb: [[0, HIDE], [4.09, HIDE], [4.1, { x: 1.7, y: 5.3 }], [4.9, { x: 1.4, y: -1.6, r: 3 }]] },
      book: ['“She once pulled up an onion in her garden” and gave it to a beggar: the one good deed of her life. (VII.3)', '“He had just pulled her right out, when the other sinners in the lake, seeing how she was being drawn out, began catching hold of her so as to be pulled out with her.” (VII.3)', '“‘I’m to be pulled out, not you. It’s my onion, not yours.’ As soon as she said that, the onion broke.” (VII.3)'],
      ours: 'She wears Grushenka’s shawl and hangs on Grushenka’s string. Telling it, Grushenka says that she is that wicked woman herself.',
      cast: [
        A('angel', 3.4, -5.2, { size: 1.12, y: 4.0, face: -1, when: { held: [0, 4.1], stalk: [4.1, 99] } }, [0, 'offer', { armF: 40, foreF: 6, torso: -14, handF: -32 }], [3.2, 'offer', { armF: 92, foreF: 10, torso: -4, handF: -98 }], [4.0, 'offer', { armF: 92, foreF: 10, torso: -4, handF: -98 }], [4.3, 'recoil', { armF: 96, foreF: 30, torso: 2, handF: -128 }], [5.4, 'hideFace', { handF: -40 }], [6.8, 'hideFace', { torso: -14, handF: -40 }]),
        A('wicked', 1.65, -5.0, { size: 0.98, quiet: [4.8, 99] }, [0, 'stand', { y: -200, armF: 168, foreF: 4, head: 16 }], [3.0, 'stand', { y: 118, armF: 168, foreF: 4, head: 14, armB: 30 }], [3.25, 'stand', { y: 118, armF: 168, foreF: 4, thF: 30, skU: 16, head: -10 }], [3.45, 'stand', { y: 118, armF: 168, foreF: 4, skU: -14, head: -14 }], [3.65, 'stand', { y: 120, armF: 168, foreF: 4, skU: 20, head: -16, armB: 60 }], [3.9, 'stand', { y: 120, armF: 168, foreF: 4, skU: -14, head: -16, armB: 70 }], [4.1, 'stand', { y: 118, armF: 160, foreF: 10, head: 16 }], [4.7, 'rejoice', { y: -330, head: 20 }], [5.0, 'rejoice', { y: -430 }], [6.8, 'rejoice', { y: -430 }]),
        A('sinner', 0.5, -5.1, { size: 1.05 }, [0, 'rejoice', { y: -270 }], [1.4, 'rejoice', { y: -240 }], [2.4, 'offer', { y: -170, armF: 130, foreF: 6, armB: 110, foreB: 10, head: 16 }], [4.0, 'offer', { y: -160, armF: 134, foreF: 6, armB: 114, foreB: 10, head: 18 }], [4.8, 'rejoice', { y: -290 }], [6.8, 'rejoice', { y: -270 }]),
        A('sinnerB', 3.1, -4.9, { size: 1.05, face: -1 }, [0, 'rejoice', { y: -290 }], [1.8, 'rejoice', { y: -250 }], [2.7, 'offer', { y: -200, armF: 130, foreF: 6, armB: 110, foreB: 10, head: 16 }], [4.0, 'offer', { y: -190, armF: 134, foreF: 6, armB: 114, foreB: 10, head: 18 }], [4.8, 'rejoice', { y: -300 }], [6.8, 'rejoice', { y: -280 }]),
        ...[[-4.4, -5.0, 1], [-2.7, -3.4, 1], [4.6, -3.3, -1], [6.2, -5.1, -1]].map(([x, z, face], i) => A((i % 2 ? 'sinnerB#' : 'sinner#') + (i + 2), x, z, { size: 1.05, face }, ...throb(i * 0.13, 6.7, 0.9, ['rejoice', { y: -270 + i * 12, armF: 150 }], ['rejoice', { y: -244 + i * 12, armF: 128, head: 18 }]))),
      ],
    },

    /* ==================== The author's years ==================== */
    f1: {
      set: 'cot', length: 5.0, cam: cam(0.6, 4.3, 1, 1.6, 3.9, 1.16, 0.8, 4.6), phoneX: 3.0,
      amb: [...COLD, 0.15], lights: [L.side(1.0, SNOWY, [-2, 8, -3], 11), L.lamp([-4.3, 3.4, -2.8], 1.2, 4.2), L.fill(1.2, COLD, [1, 7, 4], 11)],
      moves: { thread: [[0, { y: 17 }], [2.2, { y: 17 }], [4.6, { y: 0 }]] },
      book: ['Outside the novel. Dostoevsky’s son Alyosha died in May 1878, not yet three years old, after an epileptic seizure.', 'The hero of the novel he began that summer has the boy’s name.'],
      ours: 'The room, the toy, and the green string.',
      cast: [
        A('dostoevsky', 2.6, -4.4, { size: 1.22 }, [0, 'kneel', { torso: -14, head: -16, armF: 50, foreF: 40, armB: 44, foreB: 40 }], [2.4, 'kneel', { torso: -26, head: -22, armF: 60, foreF: 30, armB: 54, foreB: 30 }], [5.0, 'kneel', { torso: -28, head: -24, armF: 60, foreF: 30, armB: 54, foreB: 30 }]),
      ],
    },
    f2: {
      set: 'optina', length: 5.6, cam: cam(0, 4.3, 1, 0.4, 4.2, 1.08, 0.6, 5), phonePan: [[0, -4.8], [5.0, -1.4]],
      amb: L.day, lights: [L.side(1.2, DAY, [8, 11, 2], 14), L.fill(0.7, DAY, [-6, 7, 6], 12)],
      moves: Object.fromEntries(['nag', 'cartA', 'cartB'].map(k => [k, [[0, { x: -3.2 }], [5.6, { x: 0.6 }]]])),
      book: ['Outside the novel. In June 1878, a month after the boy’s death, Dostoevsky travelled to the monastery of Optina Pustyn with the young philosopher Vladimir Solovyov.', 'There he met the elder Amvrosy, one of the models for Zosima.'],
      ours: 'The cart and the pines. The monastery does stand across a river, at the edge of a pine forest.',
      cast: [
        { ...A('dostoevskyHat', -5.1, -5.0, { y: 1.5, size: 1.02 }, [0, 'sit', { y: -96, x: -314, head: -14, armF: 40, foreF: 60 }], [2.8, 'sit', { y: -96, x: -128, head: -12, armF: 40, foreF: 60 }], [5.6, 'sit', { y: -96, x: 59, head: 6, armF: 40, foreF: 60 }]), jog: { rate: 5, up: 0.05, phase: 1 } },
        { ...A('solovyov', -3.7, -4.9, { y: 1.5, size: 1.06 }, [0, 'sit', { y: -96, x: -302, torso: 4 }], [2.0, 'sit', 'talk2', { y: -96, x: -174 }], [3.6, 'sit', { y: -96, x: -72, torso: 2, armF: 80, foreF: 20 }], [5.6, 'sit', { y: -96, x: 57, torso: -2, armF: 90, foreF: 10 }]), jog: { rate: 5, up: 0.05, phase: 1 } },
      ],
    },
    f3: {
      set: 'press', length: 6.0, cam: cam(0, 4.5, 1, 0.3, 4.3, 1.08, 0.8, 5), phonePan: [[0, -1.6], [3.0, -0.8], [5.0, 2.6]],
      amb: L.room, lights: [L.side(1.2, DAY, [-7, 9, 1], 13), L.lamp([0, 5.6, -2.8], 1.2, 6, { flicker: 0.02 }), L.fill(0.6, DAY, [6, 7, 5], 12)],
      moves: { platen: throb(0, 5.6, 0.7, [{ y: 0 }], [{ y: -0.42 }]), bar: throb(0, 5.6, 0.7, [{ x: 0, r: 0 }], [{ x: -0.5, y: -0.16, r: 0.03 }]) },
      book: ['Outside the novel. It ran in The Russian Messenger, Mikhail Katkov’s Moscow monthly, from January 1879 to November 1880.', 'The first instalments were in print before the last ones were written.'],
      ours: 'A hand press, for the look of it: a big monthly of 1879 was printed on larger machines.',
      cast: [
        A('printer', -4.9, -4.0, { size: 1.2 }, ...throb(0, 5.6, 0.7, ['offer', { armF: 84, foreF: 10, armB: 78, foreB: 14, torso: -10 }], ['offer', { armF: 74, foreF: 40, armB: 70, foreB: 40, torso: 12, x: -10 }])),
        A('printerSheet', 3.7, -4.3, { size: 1.16, face: -1 }, [0, 'offer', { armF: 80, foreF: 30 }], [2.0, 'lookDown', { armF: 70, foreF: 60 }], [3.4, 'lookDown', { armF: 74, foreF: 60 }], [4.4, 'raise', { armF: 126, foreF: 10 }], [6.0, 'raise', { armF: 130, foreF: 10 }]),
        A('printerBoy', 6.3, -4.4, { size: 1.12 }, [0, 'stand', { x: -300 }], [3.4, 'stand', { x: -140, y: -3000 }], [3.41, 'stand', { x: -140, y: -3000 }], [6.0, 'stand', { y: -3000 }]),
      ],
    },
    f4: {
      set: 'prologue', length: 5.4, cam: cam(0, 4.4, 1, 0.5, 4.2, 1.1, 0.8, 5), phonePan: [[0, -1.8], [2.0, -1.2], [4.0, 0.7]],
      amb: [...GOLD, 0.14], lights: [L.lamp([-1.6, 4.0, -2.2], 1.7, 6.0), L.lamp([3.2, 5.6, -2.6], 1.3, 5.2, { flicker: 0.02 }), L.fill(0.5, GOLD, [-5, 3, 3], 9)],
      book: ['Fyodor’s “gloomy and tragic death, which happened thirteen years ago”. (I.1)', 'He never gives his name, but he is one of the neighbours: Fyodor was “well known in our district in his own day”. (I.1)'],
      ours: 'His face, the candle and the toy town. The tally on the wall counts the thirteen years.',
      cast: [
        A('narrator', -3.0, -3.8, { size: 1.26 }, [0, 'stand', { armB: 34, foreB: 30, handB: -62, turn: -1 }], [0.6, 'stand', { armB: 34, foreB: 30, handB: -62, turn: -1 }], [0.85, 'stand', { armB: 34, foreB: 30, handB: -62, turn: 1 }], [1.6, 'talk', { armB: 34, foreB: 30, handB: -62 }], [2.4, 'offer', { armB: 34, foreB: 30, handB: -62, armF: 86 }], [3.8, 'point', { armB: 34, foreB: 30, handB: -62 }], [4.6, 'raise', { armB: 34, foreB: 30, handB: -62, armF: 70, foreF: 110, head: -4 }], [5.4, 'raise', { armB: 34, foreB: 30, handB: -62, armF: 70, foreF: 116, head: -6 }]),
      ],
    },
    f5: {
      set: 'lastdesk', length: 5.4, cam: cam(0, 4.6, 1, 0, 4.3, 1.14, 0.6, 5.2), phoneX: 0,
      amb: [...COLD, 0.15], lights: [L.side(1.0, SNOWY, [0, 8, -5], 10), L.lamp([2.6, 4.0, -2.8], 1.4, 5.0, { fade: [[0.8, 1], [2.6, 0]] }), L.fill(0.8, COLD, [-3, 8, 4], 12)],
      moves: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map(i => [`str${i}`, [[0, { y: -1.2 }], [1.6 + i * 0.14, { y: -1.2 }], [2.0 + i * 0.14, { y: 0.35 }], [2.4 + i * 0.14, { y: -0.1 }], [2.8 + i * 0.14, { y: 0 }]]])),
      book: ['Outside the novel. Dostoevsky died in St Petersburg on 9 February 1881 (28 January in the old calendar), less than three months after the last instalment.', 'He had said that this was only the first of two novels about Alyosha.'],
      ours: 'The empty room and the slack strings.',
      cast: [],
    },
  });
  /* Running order: the novel's own time. A story told inside a scene plays just before that scene; Zosima tells his before he dies,
     Ivan's poem comes before its answer. The onion is the exception: it is what Grushenka says once Alyosha has called her sister. */
  const inner = (id, after) => KT.EVENTS.filter(e => e.told === id && (e.id === 'x5') === after);
  KT.ORDER = KT.EVENTS.filter(e => e.layer !== 'emb').flatMap(e => [...inner(e.id, false), e, ...inner(e.id, true)]);
  KT.PLATES = KT.ORDER.filter(e => KT.CUES[e.id]).map(e => e.id);
})();
