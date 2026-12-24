/* The front of house: captions, the thread chart, the wall of scenes, the reader's place, the tour and the curtain. */
(() => {
  const KT = window.KT, $ = id => document.getElementById(id), byId = l => Object.fromEntries(l.map(x => [x.id, x]));
  const EV = byId(KT.EVENTS), CH = byId(KT.CHARS), ERA = byId(KT.ERAS), RUN = KT.PLATES.map(id => EV[id]), N = RUN.length;
  const HUE = { iv: '#3987e5', dm: '#d95926', al: '#199e70', zo: '#c98500', gr: '#d55181', sm: '#2f9a2f', ka: '#9085e9', fy: '#e66767', il: '#bdb5a7' };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), still = matchMedia('(prefers-reduced-motion: reduce)');
  const store = { get(k) { try { return JSON.parse(localStorage.getItem('kt:' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('kt:' + k, JSON.stringify(v)); } catch { /* private window: nothing is kept */ } } };

  /* ---------- where the book tells it ---------- */
  const BOOKS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'Ep'], CHAPTERS = [5, 8, 11, 7, 7, 3, 4, 8, 9, 7, 10, 14, 3];
  const told = e => { if (!e.ref) return null; const [b, c] = e.ref.split(';')[0].trim().split('.'); return [BOOKS.indexOf(b), parseInt(c, 10) || 1]; };
  const later = (a, b) => a[0] - b[0] || a[1] - b[1];
  const bookName = b => b === 12 ? 'the Epilogue' : `Book ${BOOKS[b]}`;
  const chapter = k => k[0] === 12 ? `Epilogue, chapter ${k[1]}` : `Book ${BOOKS[k[0]]}, chapter ${k[1]}`;
  const eraOf = e => e.layer === 'emb' ? EV[e.told].era : e.era;
  const small = s => s.replace('≈', 'about').replace(/^(?=[A-Z])(?!Zosima|Optina)(.)/, c => c.toLowerCase());
  const cap = s => s[0].toUpperCase() + s.slice(1);
  function when(e) {
    if (e.layer === 'emb') return `Told on ${ERA[eraOf(e)].name}: ${e.when.startsWith('Zosima') ? e.when : small(e.when)}`;
    if (e.layer === 'frame') return e.id === 'f4' ? 'Thirteen years after the murder' : e.when;
    const w = small(e.when);
    if (e.era === 'back') return cap(`${w} the novel opens`);
    if (e.era === 'gap') return cap(w.replace(/^\+(\d+) days/, '$1 days later'));
    if (e.era === 'epi') return cap(w.replace(/^\+(\d+) days/, '$1 days after the trial'));
    if (e.era === 'nov') return /^n[12]$/.test(e.id) ? `November, ${w.replace('sunday', 'Sunday').replace(/^Sunday/, 'the same Sunday')}` : /^eve/.test(w) ? 'The eve of the trial' : `The eve of the trial, ${w}`;
    return `${e.era === 'mok' ? 'The night at Mokroye' : ERA[e.era].name}, ${w}`;
  }

  /* ---------- the reader's place: scenes the book has not told yet stay behind the curtain ---------- */
  let place = store.get('place'), peeked = new Set(); // null: show everything; [book, chapter]: read this far
  if (!Array.isArray(place) || place.length !== 2) place = null;
  const past = k => !place || !k || later(k, place) <= 0;
  const veiled = e => !past(told(e)) && !peeked.has(e.id);
  const secret = e => { const r = e.revealAt && EV[e.revealAt]; return !!r && veiled(r) && !peeked.has(e.id + '!'); };
  const readingOrder = RUN.filter(e => e.ref && !e.layer).map(e => ({ e, k: told(e) })).sort((a, b) => later(a.k, b.k) || RUN.indexOf(a.e) - RUN.indexOf(b.e)).map(x => x.e);
  function neighbour(i, d) {
    for (let j = i + d; j >= 0 && j < N; j += d) if (!veiled(RUN[j])) return j;
    if (d < 0) return -1;
    const n = readingOrder.find(e => veiled(e) && e !== RUN[i]); return n ? RUN.indexOf(n) : -1; // nothing left to see: the next thing the book will tell
  }
  const short = e => veiled(e) ? cap(chapter(told(e))) : e.title.split(':')[0];
  const thumb = e => `img/${veiled(e) ? 'curtain' : e.id}.webp`;

  /* ---------- the two sums of money ---------- */
  const money = e => KT.MONEY.flatMap(m => { const b = m.beats[e.id]; return b && !(b[1] && veiled(EV[m.revealAt])) ? [[m.name, b[0]]] : []; });

  /* ---------- the caption and the card ---------- */
  let at = 0, stage = null, ahead = 0, seen = 0;
  const cast = e => [...e.chars, ...(e.secret && !secret(e) ? e.secret : [])];
  const people = l => l.map(i => `<span style="--c:${HUE[i]}">${esc(CH[i].name)}</span>`).join('');
  function where(e) {
    if (!e.ref) return 'A dated event in Dostoevsky’s life, outside the novel.';
    const k = `${chapter(told(e))}${e.chap ? `, “${esc(e.chap.replace(/[“”]/g, ''))}”` : ''}`;
    return e.layer === 'emb' ? `A story told inside the novel, in ${k}.` : `${k}. ${e.timing === 'stated' ? 'The text gives the time.' : 'The time is worked out from the order of events.'}`;
  }
  function card(e) {
    const c = KT.CUES[e.id], cash = money(e), out = [e.reveal && `<p>${esc(e.reveal)}</p>`, e.rquote && `<blockquote>${esc(e.rquote)}<footer>${esc(e.rcite)}</footer></blockquote>`].filter(Boolean).join('');
    $('card').innerHTML = `<button id="close" type="button">Close</button><p class="soft">${esc(when(e))}${e.place ? `<br>${esc(e.place)}` : ''}</p><h2>${esc(e.title)}</h2>
      <p class="soft">${where(e)}</p>
      <p>${esc(e.text)}</p>${e.quote ? `<blockquote>${esc(e.quote)}<footer>${esc(e.cite)}</footer></blockquote>` : ''}
      ${out ? secret(e) ? `<p class="soft">More about this scene comes out in ${esc(chapter(told(EV[e.revealAt])))}. <button class="link" data-tell="${e.id}" type="button">Tell me now</button></p>` : `<h3>${e.revealAt ? 'What comes out later' : 'What happens'}</h3>${out}` : ''}
      ${cash.length ? `<h3>The money</h3>${cash.map(([n, t]) => `<p><b>${esc(n)}.</b> ${esc(t)}</p>`).join('')}` : ''}
      ${e.chars.length || e.minor?.length ? `<h3>In this scene</h3>${cast(e).length ? `<p class="who">${people(cast(e))}</p>` : ''}${e.minor?.length ? `<p class="soft">${esc(cast(e).length ? 'With ' + e.minor.join(', ') : cap(e.minor.join(', ')))}</p>` : ''}` : ''}
      <h3>${e.ref ? 'Taken from the book' : 'What is known'}</h3><ul>${c.book.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
      ${e.note ? `<h3>A note on the text</h3><p>${esc(e.note)}</p>` : ''}
      <h3>Invented for the stage</h3><p>${esc(c.ours)}</p>
      ${e.ref ? '<p class="soft">Quotations are from Constance Garnett’s 1912 translation.</p>' : ''}`;
  }
  function openCard(on) { $('card').hidden = !on; $('read').setAttribute('aria-expanded', on); if (on) { $('card').scrollTop = 0; $('close').focus({ preventScroll: true }); } else if (document.activeElement === document.body || $('card').contains(document.activeElement)) $('read').focus(); }
  const prepare = () => { if (!stage) return; if (stage.busy) return ahead = setTimeout(prepare, 400); const n = neighbour(at, 1); if (n >= 0 && !veiled(RUN[n])) stage.warm(RUN[n].id); }; // the next set waits in the wings

  function go(i, o = {}) {
    if (i < 0 || i >= N) return;
    at = i; seen = performance.now(); const e = RUN[i], hid = veiled(e), a = neighbour(i, -1), b = neighbour(i, 1);
    $('when').textContent = hid ? 'Behind the curtain' : when(e); $('title').textContent = hid ? cap(chapter(told(e))) : e.title;
    $('line').textContent = hid ? 'You have not read this far, so the scene stays covered.' : KT.CUES[e.id].line;
    $('acts').hidden = hid; $('gate').hidden = !hid;
    for (const [id, j, w] of [['prev', a, 'Previous'], ['next', b, 'Next']]) { $(id).disabled = j < 0; $(id).innerHTML = j < 0 ? '' : `<small>${w}</small>${esc(short(RUN[j]))}`; $(id).dataset.to = j; }
    if (hid) { openCard(false); $('card').innerHTML = ''; } else card(e);
    mark();
    if (stage) {
      if (hid) stage.curtain(true); else { const was = stage.covered; stage.show(e.id, o); if ($('bill').hidden) { if (was) KT.Sound.curtain(); stage.curtain(false); } }
    }
    KT.Sound.scene(hid ? null : e.id, !$('bill').hidden);
    clearTimeout(ahead); ahead = setTimeout(prepare, 1500);
    if (!hid && !o.quiet) store.set('last', e.id);
    try { history.replaceState(null, '', '#' + e.id); } catch { /* sandboxed */ }
  }
  const visit = i => { raise(); go(i); }; // anything a person presses also lifts the curtain
  const turn = d => { const j = neighbour(at, d); if (j >= 0) { tour(false); visit(j); } };

  /* ---------- the thread chart: a strip along the bottom, and full size ---------- */
  const eraIndex = RUN.map(e => KT.ERAS.findIndex(x => x.id === eraOf(e)));
  const cols = (left, cw, gap) => i => left + (i + 0.5) * cw + eraIndex[i] * gap;
  const alive = (c, e) => e.layer !== 'frame';
  function spans(c) { // first and last scene on stage, as far as the reader has got
    const l = RUN.map((e, i) => alive(c, e) && e.layer !== 'emb' && !veiled(e) && cast(e).includes(c.id) ? i : -1).filter(i => i >= 0);
    return l.length ? { from: l[0], to: l[l.length - 1], on: l, end: c.end && RUN[l[l.length - 1]].id === c.end || c.end && !veiled(EV[c.end]) } : null;
  }
  function strip() {
    const w = $('strip').clientWidth, phone = w < 700, gap = phone ? 5 : 12, cw = (w - gap * (KT.ERAS.length - 1)) / N, x = cols(0, cw, gap), pitch = phone ? 3.6 : 4.4, H = pitch * 9 + 4;
    let s = '';
    KT.CHARS.forEach((c, k) => {
      const p = spans(c), y = 3 + k * pitch; if (!p) return;
      s += `<path d="M${(x(p.from) - cw / 2).toFixed(1)} ${y}H${(x(p.to) + cw / 2).toFixed(1)}" stroke="${HUE[c.id]}" stroke-width="1" opacity=".5"/><path d="${RUN.map((e, i) => !veiled(e) && cast(e).includes(c.id) ? `M${(x(i) - cw / 2 + (phone ? 0.3 : 1.5)).toFixed(1)} ${y}h${Math.max(1.6, cw - (phone ? 0.6 : 3)).toFixed(1)}` : '').join('')}" stroke="${HUE[c.id]}" stroke-width="${phone ? 2.4 : 3}"/>`;
    });
    if (place) s += RUN.map((e, i) => veiled(e) ? `<path d="M${x(i).toFixed(1)} 2v${H - 6}" stroke="#3b362d" stroke-width="${Math.max(1, cw - 2).toFixed(1)}"/>` : '').join('');
    const names = w < 1180 ? '' : KT.ERAS.map((r, k) => { const l = eraIndex.indexOf(k), z = eraIndex.lastIndexOf(k); return `<span style="left:${(x(l) - cw / 2).toFixed(1)}px;width:${((z - l + 1) * cw + gap).toFixed(1)}px" data-era="${r.id}">${esc(r.short === 'Author' ? 'Dostoevsky' : r.short === '2 months' ? 'Two months' : r.short)}</span>`; }).join('');
    $('strip').innerHTML = `<svg width="${w}" height="${H}" aria-hidden="true">${s}</svg><i id="here" style="height:${H + 4}px"></i>${names ? `<div class="eras" aria-hidden="true">${names}</div>` : ''}`;
    strip.x = x; mark();
  }
  function mark() {
    const h = $('here'), e = RUN[at]; if (h && strip.x) h.style.left = strip.x(at).toFixed(1) + 'px';
    document.querySelectorAll('.eras span').forEach(s => s.classList.toggle('on', s.dataset.era === eraOf(e)));
    const t = $('strip'); t.setAttribute('aria-valuemax', N); t.setAttribute('aria-valuenow', at + 1); t.setAttribute('aria-valuetext', veiled(e) ? `Behind the curtain, ${chapter(told(e))}` : `${e.title}, ${when(e)}`);
  }
  const nearest = (x, px) => { let b = 0, d = 1e9; for (let i = 0; i < N; i++) { const q = Math.abs(x(i) - px); if (q < d) { d = q; b = i; } } return b; };
  { // hovering or dragging along the strip shows the scene; letting go opens it
    const t = $('strip'), tip = $('tip'); let down = false, on = -1;
    const show = ev => {
      const r = t.getBoundingClientRect(), i = nearest(strip.x, ev.clientX - r.left), e = RUN[i]; if (i === on) return; on = i;
      tip.innerHTML = `<img src="${thumb(e)}" alt="" width="200" height="125"><b>${esc(short(e))}</b><span>${esc(veiled(e) ? 'Not read yet' : when(e))}</span>`; tip.hidden = false;
      const w = tip.offsetWidth; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + strip.x(i) - w / 2)) + 'px'; tip.style.bottom = innerHeight - r.top + 8 + 'px';
    };
    const hide = () => { tip.hidden = true; on = -1; };
    t.addEventListener('pointerdown', ev => { down = true; try { t.setPointerCapture(ev.pointerId); } catch { /* synthetic */ } show(ev); });
    t.addEventListener('pointermove', ev => { if (down || ev.pointerType === 'mouse') show(ev); });
    t.addEventListener('pointerup', ev => { if (!down) return; down = false; const i = on; if (ev.pointerType !== 'mouse') hide(); if (i >= 0) { tour(false); visit(i); } });
    t.addEventListener('pointercancel', () => { down = false; hide(); }); t.addEventListener('pointerleave', () => { if (!down) hide(); });
  }

  const chart = { sel: 0, only: null };
  function drawChart() {
    const box = $('plot'), wide = box.clientWidth, gap = 16, cw = Math.max(10, (wide - 30 - gap * (KT.ERAS.length - 1)) / N), W = Math.ceil(cw * N + gap * (KT.ERAS.length - 1) + 30), x = cols(6, cw, gap), lane = 27, top = 34, y = k => top + 14 + k * lane, L = y(9) + 6, rh = 15, by = k => L + 52 + (k[0] + (k[1] - 0.5) / CHAPTERS[k[0]]) * rh, H = L + 52 + 13 * rh + 10;
    chart.x = x; let s = '';
    KT.ERAS.forEach((r, k) => { const a = x(eraIndex.indexOf(k)) - cw / 2, b = x(eraIndex.lastIndexOf(k)) + cw / 2, n = r.id === 'frame' ? (cw < 12 ? 'Author' : 'Dostoevsky') : r.id === 'mok' ? 'Mokroye' : r.id === 'gap' ? '2 months' : r.id === 'epi' && cw < 12 ? 'Epil.' : r.id === 'back' ? 'Before the novel' : r.short; s += `<path d="M${a} ${top - 8}H${b}" class="rule"/><text x="${a}" y="${top - 15}">${esc(n)}</text>`; });
    for (let b = 0; b < 13; b++) s += `<path d="M0 ${(L + 52 + b * rh).toFixed(1)}H${W}" class="grid"/>`;
    if (place) { const yy = by(place) + rh / 2; s += `<path d="M0 ${yy.toFixed(1)}H${W}" stroke="#efb75c" stroke-dasharray="2 5"/>`; }
    KT.CHARS.forEach((c, k) => {
      const p = spans(c), dim = chart.only && chart.only !== c.id ? ' class="dim"' : ''; if (!p) return;
      s += `<g${dim}><path d="M${x(p.from)} ${y(k)}H${x(p.to)}" stroke="${HUE[c.id]}" stroke-width="2" opacity=".6"/>${p.end ? `<path d="M${x(p.to) + 11} ${y(k) - 7}v14m-4.5 -9.5h9" stroke="#f3ecdb" stroke-width="1.6"/>` : ''}</g>`;
    });
    RUN.forEach((e, i) => { // one column per scene; everyone in it is tied together
      if (veiled(e)) { s += `<rect x="${x(i) - cw / 2 + 1.5}" y="${top}" width="${cw - 3}" height="${L - top - 8}" class="cover"/>`; return; }
      const l = cast(e).map(c => KT.CHARS.findIndex(q => q.id === c)).sort((a, b) => a - b); if (!l.length) return;
      if (l.length > 1) s += `<path d="M${x(i)} ${y(l[0])}V${y(l[l.length - 1])}" stroke="#f3ecdb" stroke-width="1" opacity=".45"/>`;
      for (const k of l) s += `<circle cx="${x(i)}" cy="${y(k)}" r="${Math.min(5, cw * 0.36)}" fill="${e.layer ? '#131112' : HUE[KT.CHARS[k].id]}" stroke="${e.layer ? HUE[KT.CHARS[k].id] : '#131112'}" stroke-width="${e.layer ? 2 : 1.5}"${chart.only && chart.only !== KT.CHARS[k].id ? ' class="dim"' : ''}/>`;
    });
    const col = id => RUN.indexOf(EV[id]), li = id => KT.CHARS.findIndex(c => c.id === id);
    if ($('gold').checked) KT.MONEY.forEach((m, n) => { // the money rides just under the thread of whoever has it
      const open = !veiled(EV[m.revealAt]), dash = n ? ' stroke-dasharray="7 4"' : ''; let last = null; const Y = c => y(li(c)) + 9 + n * 0;
      for (const g of m.legs) { if (g.secret && !open || veiled(EV[g.from])) continue; let b = col(g.to); if (veiled(EV[g.to])) for (b = at; b > col(g.from) && veiled(RUN[b]); b--); if (b < col(g.from)) b = col(g.from); s += `<path d="${last ? `M${x(col(g.from))} ${last}V${Y(g.c)}` : ''}M${x(col(g.from))} ${Y(g.c)}H${x(b)}" class="gold"${dash}/>`; last = Y(g.c); }
      for (const id in m.beats) { if (veiled(EV[id]) || m.beats[id][1] && !open) continue; const i = col(id), g = m.legs.filter(q => (!q.secret || open) && col(q.from) <= i && col(q.to) >= i).pop() || m.legs[m.legs.length - 1]; s += `<circle cx="${x(i)}" cy="${Y(g.c)}" r="4" class="coin"/>`; }
    });
    s += `<text x="0" y="${L + 30}" class="head">Where the book tells each scene</text>`;
    const path = readingOrder.filter(e => !veiled(e)); let d = '', back = '';
    path.forEach((e, n) => { const i = RUN.indexOf(e), X = x(i).toFixed(1), Y = by(told(e)).toFixed(1); if (n) { const q = path[n - 1], j = RUN.indexOf(q), seg = `M${x(j).toFixed(1)} ${by(told(q)).toFixed(1)}L${X} ${Y}`; if (i < j) back += seg; else d += seg; } });
    s += `<path d="${d}" stroke="#b9b09d" stroke-width="1" opacity=".55"/><path d="${back}" stroke="#efb75c" stroke-width="1" stroke-dasharray="3 3" opacity=".8"/>`;
    RUN.forEach((e, i) => { if (e.ref && !veiled(e)) s += `<rect x="${(x(i) - 3.5).toFixed(1)}" y="${(by(told(e)) - 3.5).toFixed(1)}" width="7" height="7" fill="${e.layer ? '#131112' : '#f3ecdb'}" stroke="${e.layer ? '#f3ecdb' : '#131112'}"/>`; });
    box.innerHTML = `<svg width="${W}" height="${H}" fill="none" aria-hidden="true"><rect id="column" y="${top - 6}" width="${cw}" height="${H - top}" />${s}</svg>`;
    $('lanes').style.height = H + 'px';
    $('lanes').innerHTML = KT.CHARS.map((c, k) => `<button type="button" data-c="${c.id}" aria-pressed="${chart.only === c.id}" style="top:${y(k) - 14}px;--c:${HUE[c.id]}">${esc(c.name)}</button>`).join('') + BOOKS.map((b, k) => `<span style="top:${L + 52 + k * rh}px;height:${rh}px">${k === 12 ? 'Epilogue' : k % 2 === 0 ? 'Book ' + b : ''}</span>`).join('');
    pick(chart.sel);
  }
  function pick(i) {
    chart.sel = Math.max(0, Math.min(N - 1, i)); const e = RUN[chart.sel], h = veiled(e), r = $('column'), cash = h ? [] : money(e); if (!r) return;
    r.setAttribute('x', chart.x(chart.sel) - r.getAttribute('width') / 2);
    $('about').innerHTML = `<img src="${thumb(e)}" alt="" width="240" height="150"><div><p class="soft">${esc(h ? 'Behind the curtain' : when(e))}${!h && e.ref ? ` <span>${esc(chapter(told(e)))}</span>` : ''}</p><h3>${esc(h ? cap(chapter(told(e))) : e.title)}</h3><p class="say">${esc(h ? 'You have not read this far.' : KT.CUES[e.id].line)}</p>${cash.map(([n, t]) => `<p class="cash"><b>${esc(n)}.</b> ${esc(t)}</p>`).join('')}</div><button type="button" class="solid" data-go="${chart.sel}">Go to this scene</button>`;
    $('plot').setAttribute('aria-valuenow', chart.sel + 1); $('plot').setAttribute('aria-valuetext', h ? `Behind the curtain, ${chapter(told(e))}` : `${e.title}, ${when(e)}${e.chars.length ? '. ' + cast(e).map(c => CH[c].name).join(', ') : ''}`);
  }
  $('plot').setAttribute('aria-valuemax', N);
  { const p = $('plot'), idx = ev => nearest(chart.x, ev.clientX - p.getBoundingClientRect().left + p.scrollLeft);
    p.addEventListener('pointermove', ev => { if (ev.pointerType === 'mouse') { const i = idx(ev); if (i !== chart.sel) pick(i); } });
    p.addEventListener('click', ev => { const i = idx(ev), touch = matchMedia('(hover: none)').matches; pick(i); if (!touch) enter(i); });
    p.addEventListener('keydown', ev => { const k = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (k) { ev.preventDefault(); pick(chart.sel + k); const X = chart.x(chart.sel); if (X < p.scrollLeft + 40 || X > p.scrollLeft + p.clientWidth - 40) p.scrollLeft = X - p.clientWidth / 2; } if (ev.key === 'Enter') { ev.preventDefault(); enter(chart.sel); } /* or the same key press would open the chart again */ }); }
  $('lanes').onclick = ev => { const c = ev.target.dataset.c; if (c) { chart.only = chart.only === c ? null : c; drawChart(); $('lanes').querySelector(`[data-c=${c}]`).focus(); } };
  $('gold').onchange = drawChart;

  /* ---------- the wall of scenes ---------- */
  const hay = e => (veiled(e) ? chapter(told(e)) : [e.title, e.text, KT.CUES[e.id].line, e.place, when(e), e.chap, e.ref && chapter(told(e)), ...(e.minor || []), ...cast(e).map(i => CH[i].name)].join(' ')).toLowerCase();
  function wall() {
    const q = $('find').value.trim().toLowerCase().split(/\s+/).filter(Boolean), hit = RUN.filter(e => { const h = hay(e); return q.every(w => h.includes(w)); });
    $('found').textContent = q.length ? `${hit.length} of ${N}` : '';
    $('rows').innerHTML = KT.ERAS.map(r => { const l = hit.filter(e => eraOf(e) === r.id); return l.length ? `<section><h3>${esc(r.name)} <span>${esc(r.span.replace('≈', 'About').replace(/^About (.)/, 'About $1'))}. ${esc(r.books.replace(/^Told/, 'Told'))}.</span></h3><ol>${l.map(e => { const i = RUN.indexOf(e), h = veiled(e); return `<li><button type="button" data-go="${i}"${i === at ? ' aria-current="true"' : ''}><img src="${thumb(e)}" alt="" width="480" height="300" loading="lazy" decoding="async"><b>${esc(h ? cap(chapter(told(e))) : e.title)}</b><span>${esc(h ? 'Not read yet' : when(e))}</span></button></li>`; }).join('')}</ol></section>` : ''; }).join('') || `<p>No scene matches “${esc($('find').value)}”. Try a name, a place or a book number.</p>`;
  }
  $('find').oninput = wall;

  /* ---------- the two rooms off the stage ---------- */
  let held = false;
  function room(id) { tour(false); openCard(false); $('tip').hidden = true; held = !!KT.paused; KT.paused = true; $(id).showModal(); if (id === 'scenes') { wall(); $('rows').querySelector('[aria-current]')?.scrollIntoView({ block: 'center' }); } else { chart.sel = at; drawChart(); const p = $('plot'); p.scrollLeft = chart.x(at) - p.clientWidth / 2; } }
  const enter = i => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); visit(i); };
  for (const d of document.querySelectorAll('dialog')) { d.addEventListener('close', () => { KT.paused = held; }); d.addEventListener('click', ev => { const b = ev.target.closest('[data-go]'); if (b) enter(+b.dataset.go); else if (ev.target.closest('[data-shut]')) d.close(); }); }
  $('b-scenes').onclick = () => room('scenes'); $('b-threads').onclick = () => room('threads');

  /* ---------- how far the reader has got ---------- */
  function fill() {
    const whole = place && place[1] >= CHAPTERS[place[0]], v = !place ? 'all' : whole ? place[0] : 'mid';
    for (const s of document.querySelectorAll('select.upto')) { s.innerHTML = `<option value="all">every scene</option>${BOOKS.map((b, i) => `<option value="${i}">up to ${bookName(i)}</option>`).join('')}${v === 'mid' ? `<option value="mid">up to ${esc(chapter(place))}</option>` : ''}`; s.value = v; }
  }
  function setPlace(p) { place = p; peeked.clear(); store.set('place', p); fill(); strip(); go(at, { instant: true, quiet: true }); }
  for (const s of document.querySelectorAll('select.upto')) s.onchange = () => { tour(false); setPlace(s.value === 'all' ? null : [+s.value, CHAPTERS[+s.value]]); };
  $('g-read').onclick = () => { place = told(RUN[at]); store.set('place', place); fill(); strip(); go(at); };
  $('g-peek').onclick = () => { peeked.add(RUN[at].id); strip(); go(at); };

  /* ---------- the tour ---------- */
  let touring = false, rested = 0;
  function tour(on) { if (on === touring) return; touring = on; rested = 0; seen = performance.now(); $('b-tour').setAttribute('aria-pressed', on); $('b-tour').textContent = on ? 'Stop tour' : 'Tour'; }
  $('b-tour').onclick = () => { if (touring) return tour(false); raise(); openCard(false); if (at === N - 1 || veiled(RUN[at])) { const f = RUN.findIndex(e => !veiled(e)); go(at === N - 1 ? 0 : f); } else if (stage?.done) stage.replay(); tour(true); };
  setInterval(() => {
    if (stage && !stage.covered) KT.Sound.tick(stage.state.run);
    if (!touring || document.hidden || KT.paused && stage) return;
    const words = KT.CUES[RUN[at].id].line.split(' ').length, t = performance.now(); if (stage && !stage.done) { rested = 0; return; } rested ||= t;
    if (t - rested < 1900 || t - seen < 1800 + words * 270) return; // long enough to read the caption
    const n = neighbour(at, 1); if (n < 0 || veiled(RUN[n])) return tour(false); rested = 0; go(n);
  }, 80);

  /* ---------- sound ---------- */
  if (!KT.Sound.available) $('b-sound').hidden = true;
  $('b-sound').onclick = () => { const on = KT.Sound.toggle(); $('b-sound').setAttribute('aria-pressed', on); $('b-sound').textContent = on ? 'Sound on' : 'Sound'; };

  /* ---------- the curtain ---------- */
  function raise() { if ($('bill').hidden) return; $('bill').hidden = true; $('bill').inert = true; document.body.classList.remove('waiting'); store.set('last', RUN[at].id); if (!veiled(RUN[at])) { KT.Sound.curtain(); stage?.curtain(false); } }
  $('raise').onclick = () => { raise(); go(at); $('next').focus({ preventScroll: true }); };
  $('begin').onclick = () => { go(0); raise(); $('next').focus({ preventScroll: true }); };

  $('prev').onclick = $('next').onclick = ev => { const j = +ev.currentTarget.dataset.to; if (j >= 0) { tour(false); visit(j); } };
  $('again').onclick = () => stage?.replay();
  $('read').onclick = () => { tour(false); openCard($('card').hidden); };
  $('card').onclick = ev => { if (ev.target.id === 'close') openCard(false); if (ev.target.dataset.tell) { peeked.add(ev.target.dataset.tell + '!'); card(RUN[at]); strip(); $('close').focus({ preventScroll: true }); } };
  addEventListener('keydown', ev => {
    if (document.querySelector('dialog[open]')) return;
    if (ev.key === 'Escape' && !$('card').hidden) return openCard(false);
    if (ev.metaKey || ev.ctrlKey || ev.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(ev.target.tagName)) return;
    if (ev.key === 'ArrowRight') turn(1); else if (ev.key === 'ArrowLeft') turn(-1); else if (ev.key === 'Home') { ev.preventDefault(); tour(false); visit(0); } else if (ev.key === 'End') { ev.preventDefault(); tour(false); visit(N - 1); }
  });
  addEventListener('hashchange', () => { const i = KT.PLATES.indexOf(location.hash.slice(1)); if (i >= 0 && i !== at) { tour(false); visit(i); } });
  let sized = 0; new ResizeObserver(() => { cancelAnimationFrame(sized); sized = requestAnimationFrame(() => { strip(); if ($('threads').open) drawChart(); }); }).observe($('strip'));

  /* ---------- opening ---------- */
  const linked = KT.PLATES.indexOf(location.hash.slice(1)), last = KT.PLATES.indexOf(store.get('last'));
  fill(); at = Math.max(0, linked >= 0 ? linked : last);
  if (linked < 0) { // the front door: a playbill on the curtain
    if (last > 0) { $('raise').textContent = 'Carry on'; $('from').hidden = false; $('from').textContent = `You were at ${veiled(RUN[last]) ? chapter(told(RUN[last])) : '“' + RUN[last].title + '”'}.`; $('begin').hidden = false; }
    document.body.classList.add('waiting');
  } else $('bill').hidden = true;
  go(at, { quiet: true });
  import('three').then(THREE => {
    stage = KT.boot(THREE, $('stage')); KT.stage = stage; $('wait').hidden = true; stage.curtain(true, true); go(at, { quiet: true });
  }).catch(err => { console.error(err); $('bill').hidden = true; document.body.classList.remove('waiting'); $('wait').hidden = false; $('wait').textContent = 'The stage could not open: this browser did not allow 3D graphics. The scenes can still be read below.'; });
  KT.ui = { go, visit, veiled, setPlace, get at() { return at; }, get touring() { return touring; }, RUN, when, neighbour };
})();
