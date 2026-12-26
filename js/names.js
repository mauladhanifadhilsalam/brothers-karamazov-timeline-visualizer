/* Who is who on the page: the names over the puppets' heads, and the People room. The words are in who.js. */
(() => {
  const KT = window.KT, ui = KT.ui, { $, esc, HUE } = ui;

  /* ---------- names over the heads ---------- */
  const box = $('tags'); let scene = null, on = null, tags = [], roomy = false, full = true;
  function hang(id) { // one label for each named person on stage
    if (id !== scene) full = true;
    scene = id; on = ui.opts.names; box.innerHTML = ''; tags = [];
    if (!on || !id || KT.CUES[id].plain) return;
    const list = KT.CUES[id].cast.map(c => [c.who, KT.whoIs(id, c.who)]).filter(x => x[1]);
    roomy = full && list.length <= 4 && box.clientWidth >= 760;
    tags = list.map(([who, w]) => {
      const el = document.createElement('div'); el.className = 'tag'; if (HUE[w.id]) el.style.setProperty('--c', HUE[w.id]);
      el.innerHTML = `${esc(roomy ? w.name : w.tag || w.name)}${roomy && w.role ? `<small>${esc(w.role)}</small>` : ''}`; box.append(el);
      return { who, el, w: 0, h: 0 };
    });
  }
  const cross = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  /* A label hangs over its own head and gives way, sideways or upwards, to other faces and other labels. */
  function place(heads) {
    const W = box.clientWidth, faces = heads.filter(h => h.on).map(h => ({ who: h.who, x: h.cx - h.r * 0.8, y: h.cy - h.r, w: h.r * 1.6, h: h.r * 2 })), done = [];
    for (const t of tags) {
      const h = heads.find(q => q.who === t.who); t.on = !!h?.on; if (!t.on) continue;
      if (!t.w) { t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; }
      const top = Math.min(h.y, h.cy - h.r * 0.9) - 5, block = [...faces.filter(f => f.who !== t.who), ...done], most = Math.max(0, t.w / 2 - 10); let best = null;
      for (let up = 0; up <= 150; up += 6) for (const dx of [0, -0.5, 0.5, -1, 1]) {
        const x = Math.max(4, Math.min(W - t.w - 4, h.cx - t.w / 2 + dx * most)), y = Math.max(4, top - t.h - up), q = { x, y, w: t.w, h: t.h, up: top - t.h - y };
        const mine = Math.abs(x + t.w / 2 - h.cx), stray = heads.some(f => f.on && f.who !== t.who && Math.abs(x + t.w / 2 - f.cx) < mine + 12 && f.cy > y && f.cy - f.r - y - t.h < 46); // it would seem to belong to the neighbour
        const cost = up + Math.abs(dx) * 14 + (stray ? 60 : 0) + (t.best && Math.abs(t.best.up - up) < 7 && t.best.dx === dx ? -9 : 0) + block.reduce((n, b) => n + (cross(q, b) ? 400 : 0), 0);
        if (!best || cost < best.cost) best = { ...q, cost, dx, up };
      }
      t.best = best; done.push({ x: best.x - 3, y: best.y - 2, w: t.w + 6, h: t.h + 4 });
      if (t.x === undefined || !t.was) { t.x = best.x; t.y = best.y; } else for (const k of ['x', 'y']) { const d = best[k] - t[k]; if (Math.abs(d) > 2.5 || t['m' + k]) { t[k] += d * 0.22; t['m' + k] = Math.abs(d) > 0.6; } }
      const gap = top + 5 - (t.y + t.h); t.el.style.transform = `translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px)`;
      t.el.style.setProperty('--l', gap > 13 ? (gap - 3).toFixed(0) + 'px' : '0px'); t.el.style.setProperty('--x', Math.max(6, Math.min(t.w - 6, h.cx - t.x)).toFixed(0) + 'px');
    }
    if (roomy && tags.some(t => t.on && t.best.cost > 45)) { full = false; hang(scene); return; } // too close together for more than the names
    for (const t of tags) { if (t.on !== t.was) t.el.classList.toggle('on', t.on); t.was = t.on; }
  }
  function step() {
    requestAnimationFrame(step); const st = KT.stage; if (!st || document.hidden) return;
    if (st.state.id !== scene || ui.opts.names !== on) hang(st.state.id);
    if (tags.length) place(st.heads());
  }
  requestAnimationFrame(step);
  new ResizeObserver(() => { scene = null; }).observe(box);

  /* ---------- the People room ---------- */
  const P = KT.PEOPLE, FIRST = {}, MEET = {};
  for (const e of ui.SC) for (const c of KT.CUES[e.id].cast) { const w = KT.whoIs(e.id, c.who); if (w) (FIRST[w.id] ||= []).push(e.id); }
  for (const m of KT.MEET) if (!m.at) for (const i of m.who) MEET[i] = m.id;
  let all = false;
  const FAMILY = ['fy', 'dm', 'iv', 'al', 'adelaida', 'sofia'];
  const met = i => all || FAMILY.includes(i) || (FIRST[i] || []).some(ui.known) || !ui.place && ui.been.has(MEET[i]);
  const face = (i, cls = '') => `<img class="face ${cls}" src="img/who-${i}.webp" alt="" width="88" height="88" loading="lazy" decoding="async"${HUE[i] ? ` style="--c:${HUE[i]}"` : ''}>`;
  const link = i => ui.index(MEET[i]) >= 0 ? `<button class="link" type="button" data-go="${MEET[i]}">Introduction</button>` : FIRST[i] ? `<button class="link" type="button" data-go="${FIRST[i][0]}">First scene</button>` : '';
  const node = (i, role, at) => `<div class="kin" style="grid-column:${at}">${face(i)}<b>${esc(P[i].name)}</b><span>${esc(role)}</span></div>`;
  function tree() { // the father, the three women, the four children
    const four = met('sm') || met('lizaveta'), n = four ? 4 : 3, u = 100 / n, mid = [u / 2, 2 * u], x = v => v.toFixed(2);
    const wire = (d, cls = '') => `<path d="${d}" vector-effect="non-scaling-stroke"${cls && ` class="${cls}"`}/>`;
    const top = `M50 0V12M${x(mid[0])} 24V12H${x(Math.max(50, mid[1]))}M${x(mid[1])} 12V24`;
    return `<div class="tree" style="--n:${n}"><div class="kin" style="grid-column:1/-1">${face('fy')}<b>Fyodor</b><span>the father</span></div>
      <svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">${wire(top)}${four ? wire(`M50 12H${x(3.5 * u)}V24`, 'said') : ''}</svg>
      ${node('adelaida', 'his first wife', 1)}${node('sofia', 'his second wife', '2 / span 2')}${four ? node('lizaveta', 'never his wife, but the town talks', 4) : ''}
      <svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">${wire(`M${x(u / 2)} 0V24M${x(2 * u)} 0V12M${x(1.5 * u)} 24V12H${x(2.5 * u)}V24${four ? `M${x(3.5 * u)} 0V24` : ''}`)}</svg>
      ${node('dm', 'the eldest', 1)}${node('iv', 'the middle son', 2)}${node('al', 'the youngest', 3)}${four ? node('sm', 'the cook', 4) : ''}</div>`;
  }
  KT.people = () => {
    let hidden = 0;
    const rooms = KT.ROOMS.map(r => { const l = r.ids.filter(i => met(i) || !++hidden); return l.length ? `<section><h3>${esc(r.name)}</h3><ol>${l.map(i => `<li>${face(i)}<div><b>${esc(P[i].name)}</b>${P[i].role ? `<span>${esc(P[i].role)}</span>` : ''}${P[i].about ? `<p>${esc(P[i].about)}</p>` : ''}${P[i].full && P[i].full !== P[i].name ? `<p class="soft">${esc(P[i].full)}</p>` : ''}${link(i)}</div></li>`).join('')}</ol></section>` : ''; }).join('');
    $('folk').innerHTML = `${tree()}${rooms}${hidden ? `<p class="more">${hidden === 1 ? 'One more person comes' : `${hidden} more people come`} in later. <button class="link" id="everyone" type="button">Show them all now</button></p>` : ''}
      <section class="how"><h3>How the names work</h3>
      <p>Everyone in the novel has three names. Fyodor Pavlovich Karamazov is Fyodor, son of Pavel, of the Karamazov family. The middle name comes from the father, so all of Fyodor’s sons are Fyodorovich. A daughter’s middle name ends in -ovna or -evna, and a woman’s surname usually ends in -a.</p>
      <p>Friends and family use short forms, and one person can have several. Dmitri is also Mitya, Alexei is Alyosha, Katerina is Katya, and Grushenka’s real name is Agrafena. The novel moves between them without warning. This theatre keeps to one name for each person.</p>
      <p>Quotations keep the spelling of the 1912 translation: Pavlovitch for Pavlovich, Hohlakov for Khokhlakova, Ilusha for Ilyusha.</p></section>`;
    if ($('everyone')) $('everyone').onclick = () => { all = true; KT.people(); $('folk').querySelector('h3').focus?.(); };
  };
})();
