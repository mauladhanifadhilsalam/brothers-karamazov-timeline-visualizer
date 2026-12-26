/* The front of house: captions, introductions, the thread chart, the wall of scenes, the reader's place, the tour and the curtain. */
(() => {
  const KT = window.KT, $ = id => document.getElementById(id), byId = l => Object.fromEntries(l.map(x => [x.id, x]));
  const EV = byId(KT.EVENTS), CH = byId(KT.CHARS), ERA = byId(KT.ERAS), SC = KT.PLATES.map(id => EV[id]), N = SC.length; // SC: the scenes, in the order things happen
  const HUE = { iv: '#3987e5', dm: '#d95926', al: '#199e70', zo: '#c98500', gr: '#d55181', sm: '#2f9a2f', ka: '#9085e9', fy: '#e66767', il: '#bdb5a7' };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const store = { get(k) { try { return JSON.parse(localStorage.getItem('kt:' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('kt:' + k, JSON.stringify(v)); } catch { /* private window: nothing is kept */ } } };
  const opts = { meet: true, names: true, ...store.get('opts') }; // introductions; names over the puppets
  for (const m of KT.MEET) m.meet = true;

  /* ---------- where the book tells it ---------- */
  const BOOKS = Object.keys(KT.TITLES), CHAPTERS = BOOKS.map(b => KT.TITLES[b].length); // I to XII, and Ep for the Epilogue
  const span = e => { if (!e.ref) return [null, null]; const [b, c] = e.ref.split(';')[0].trim().split('.'), [x, y] = c.split('–').map(Number), k = BOOKS.indexOf(b); return [[k, x], [k, y || x]]; };
  const told = e => span(e)[0], ends = e => span(e)[1]; // the first and the last chapter of it
  const later = (a, b) => a[0] - b[0] || a[1] - b[1];
  const bookName = b => b === 12 ? 'the Epilogue' : `Book ${BOOKS[b]}`, book = b => b === 12 ? 'Epilogue' : `Book ${BOOKS[b]}`;
  const chapter = k => `${book(k[0])}, chapter ${k[1]}`;
  const chapters = e => { const [a, b] = span(e); return a[1] === b[1] ? chapter(a) : `${book(a[0])}, chapters ${a[1]} ${b[1] - a[1] > 1 ? 'to' : 'and'} ${b[1]}`; };
  const titles = e => { const [a, b] = span(e), t = k => `“${KT.TITLES[BOOKS[k[0]]][k[1] - 1]}”`; return a[1] === b[1] ? t(a) : b[1] - a[1] > 1 ? `from ${t(a)} to ${t(b)}` : `${t(a)} and ${t(b)}`; };
  const eraOf = e => e.meet ? eraOf(EV[KT.CUES[e.id].before]) : e.layer === 'emb' ? EV[e.told].era : e.era;
  const small = s => s.replace('≈', 'about').replace(/^(?=[A-Z])(?!Zosima|Optina)(.)/, c => c.toLowerCase());
  const cap = s => s[0].toUpperCase() + s.slice(1);
  function when(e) {
    if (e.meet) return e.now ? 'Introduction, as the novel opens' : 'Introduction';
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
  let place = store.get('place'); // null: show everything; [book, chapter]: read this far
  if (!Array.isArray(place) || place.length !== 2) place = null;
  const peeked = new Set(), been = new Set(store.get('been') || []); // been: scenes already watched here
  const past = k => !place || !k || later(k, place) <= 0;
  const veiled = e => !past(ends(e)) && !peeked.has(e.id);
  const known = id => place ? !veiled(EV[id]) : been.has(id) || peeked.has(id); // what comes out in this scene is no longer a surprise
  const secret = e => !!e.revealAt && !known(e.revealAt) && !peeked.has(e.id + '!');
  const readingOrder = SC.filter(e => e.ref && !e.layer).map(e => ({ e, k: told(e) })).sort((a, b) => later(a.k, b.k) || SC.indexOf(a.e) - SC.indexOf(b.e)).map(x => x.e);

  /* ---------- the running order: the scenes, and an introduction before the first scene of each person ---------- */
  let RUN = SC, at = 0;
  const index = id => RUN.findIndex(e => e.id === id);
  function build() {
    const here = RUN[at].id, lead = {};
    if (opts.meet) for (const m of KT.MEET) {
      if (!past(ends(m))) continue;
      const who = m.by ? [m.by] : m.who, f = SC.find(e => !veiled(e) && !m.skip?.includes(e.id) && (m.at ? e.id === m.at : KT.CUES[e.id].cast.some(c => who.includes(KT.whoIs(e.id, c.who)?.id))));
      if (f) { (lead[f.id] ||= []).push(m); KT.CUES[m.id].before = f.id; }
    }
    RUN = SC.flatMap(e => [...(lead[e.id] || []), e]);
    at = index(here); if (at < 0) at = index(KT.CUES[here].before);
  }
  const sceneOf = i => { while (RUN[i].meet) i++; return SC.indexOf(RUN[i]); }; // an introduction belongs to the scene after it
  function neighbour(i, d) {
    for (let j = i + d; j >= 0 && j < RUN.length; j += d) if (!veiled(RUN[j])) return j;
    if (d < 0) return -1;
    const n = readingOrder.find(e => veiled(e) && e !== RUN[i]); return n ? RUN.indexOf(n) : -1; // nothing left to see: the next thing the book will tell
  }
  const firstUnmet = i => { while (i > 0 && RUN[i - 1].meet && !been.has(RUN[i - 1].id)) i--; return i; };
  const short = e => veiled(e) ? cap(chapter(told(e))) : e.title;
  const thumb = e => `img/${veiled(e) ? 'curtain' : e.id}.webp`;

  /* ---------- the two sums of money ---------- */
  const money = e => KT.MONEY.flatMap(m => { const b = m.beats[e.id]; return b && !(b[1] && !known(m.revealAt)) ? [[m.name, b[0]]] : []; });

  /* ---------- the caption and the card ---------- */
  let stage = null, ahead = 0, seen = 0;
  const cast = e => [...e.chars, ...(e.secret && !secret(e) ? e.secret : [])];
  const onStage = e => [...new Map(KT.CUES[e.id].cast.map(c => KT.whoIs(e.id, c.who)).filter(w => w && !(secret(e) && e.secret?.includes(w.id))).map(w => [w.name, w])).values()];
  const says = (t, c) => t ? `<blockquote>${esc(t)}<footer>${esc(c)}</footer></blockquote>` : '', para = t => t ? `<p>${esc(t)}</p>` : '', head = (t, html) => html ? `<h3>${esc(t)}</h3>${html}` : '';
  function where(e) {
    if (!e.ref) return 'A dated event in Dostoevsky’s life, outside the novel.';
    const k = `${chapters(e)}, ${esc(titles(e))}`;
    return e.meet ? `${k}.` : e.layer === 'emb' ? `A story told inside the novel, in ${k}.` : `${k}. ${e.timing === 'stated' ? 'The text gives the time.' : 'The time is worked out from the order of events.'}`;
  }
  function company(e) { // everyone on stage, and those the scene is about who are somewhere else
    const on = onStage(e), off = cast(e).filter(i => !on.some(w => w.id === i)).map(i => ({ id: i, name: CH[i].name, role: 'not on stage' })), rest = KT.CROWD[e.id], all = [...on, ...off];
    return (all.length ? `<ul class="who">${all.map(w => `<li${HUE[w.id] ? ` style="--c:${HUE[w.id]}"` : ''}><b>${esc(w.name)}</b>${w.role ? `, ${esc(w.role)}` : ''}</li>`).join('')}</ul>` : '') + (rest ? `<p class="soft">${esc(all.length ? `With ${rest}.` : cap(rest) + '.')}</p>` : '');
  }
  function card(e) {
    const c = KT.CUES[e.id], cash = e.meet ? [] : money(e), out = para(e.reveal) + says(e.rquote, e.rcite);
    $('card').innerHTML = `<button id="close" type="button">Close</button><p class="soft">${esc(when(e))}${e.place ? `<br>${esc(e.place)}` : ''}</p><h2>${esc(e.title)}</h2>${para(e.text)}
      ${e.meet ? head(e.whose, para(e.why)) + head('The name', para(e.names)) : head('Why', para(e.why)) + head('Who is on stage', company(e))}
      ${says(e.quote, e.cite)}
      ${out ? secret(e) ? `<p class="soft">More about this scene comes out in ${esc(chapter(told(EV[e.revealAt])))}. <button class="link" data-tell="${e.id}" type="button">Tell me now</button></p>` : head('What comes out later', out) : ''}
      ${head('The money', cash.map(([n, t]) => `<p><b>${esc(n)}.</b> ${esc(t)}</p>`).join(''))}
      ${head(e.meet ? 'Where the book explains this' : 'Where it is in the book', `<p>${where(e)}</p>`)}
      ${head(e.ref ? 'Taken from the book' : 'What is known', `<ul>${c.book.map(b => `<li>${esc(b)}</li>`).join('')}</ul>`)}
      ${head('A note on the text', para(e.note))}
      ${head('Invented for the stage', para(c.ours))}
      ${e.ref ? '<p class="soft">Quotations are from Constance Garnett’s 1912 translation.</p>' : ''}`;
  }
  function openCard(on) { $('card').hidden = !on; $('read').setAttribute('aria-expanded', on); if (on) { $('card').scrollTop = 0; $('close').focus({ preventScroll: true }); } else if (document.activeElement === document.body || $('card').contains(document.activeElement)) $('read').focus(); }
  const prepare = () => { if (!stage) return; if (stage.busy) return ahead = setTimeout(prepare, 400); const n = neighbour(at, 1); if (n >= 0 && !veiled(RUN[n])) stage.warm(RUN[n].id); }; // the next set waits in the wings
  const REVEALS = new Set([...KT.EVENTS.map(e => e.revealAt), ...KT.MONEY.map(m => m.revealAt), ...KT.CHARS.map(c => c.end)]);
  function watched() { const id = RUN[at].id; if (been.has(id) || veiled(RUN[at]) || !$('bill').hidden) return; been.add(id); store.set('been', [...been]); if (REVEALS.has(id)) strip(); }

  function go(i, o = {}) {
    if (i < 0 || i >= RUN.length) return;
    at = i; seen = performance.now(); const e = RUN[i], hid = veiled(e), a = neighbour(i, -1), b = neighbour(i, 1);
    $('when').textContent = hid ? 'Behind the curtain' : when(e); $('title').textContent = hid ? cap(chapter(told(e))) : e.title;
    $('line').textContent = hid ? 'You have not read this far, so the scene stays covered.' : e.line; $('line').parentElement.scrollTop = 0;
    $('acts').hidden = hid; $('gate').hidden = !hid; $('skip').hidden = !e.meet; $('names').hidden = !!e.meet || !onStage(e).length;
    $('read').textContent = e.meet ? `More about ${e.at ? 'this' : e.who.length > 1 ? 'them' : KT.PEOPLE[e.who[0]].name}` : 'What happens and why';
    $('stage').setAttribute('aria-label', hid ? 'The stage, with the curtain down' : `On stage: ${onStage(e).map(w => w.name).join(', ') || KT.CROWD[e.id] || 'nobody'}`);
    for (const [id, j, w] of [['prev', a, 'Previous'], ['next', b, 'Next']]) { $(id).disabled = j < 0; $(id).innerHTML = j < 0 ? '' : `<small>${w}</small>${esc(short(RUN[j]))}`; $(id).dataset.to = j; }
    if (hid) { openCard(false); $('card').innerHTML = ''; } else card(e);
    mark();
    if (stage) {
      if (hid) stage.curtain(true); else { const was = stage.covered; stage.show(e.id, o); if ($('bill').hidden) { if (was) KT.Sound.curtain(); stage.curtain(false); } }
    }
    KT.Sound.scene(hid ? null : e.id, !$('bill').hidden);
    clearTimeout(ahead); ahead = setTimeout(prepare, 1500);
    if (!hid && !o.quiet) store.set('last', e.id);
    watched();
    try { history.replaceState(null, '', '#' + e.id); } catch { /* sandboxed */ }
  }
  const visit = i => { raise(); go(i); }; // anything a person presses also lifts the curtain
  const turn = d => { const j = neighbour(at, d); if (j >= 0) { tour(false); visit(j); } };
  function set(k, on) { // the two switches: introductions, names
    opts[k] = on; store.set('opts', opts); label();
    if (k !== 'meet') return;
    const was = RUN[at]; build(); go(at, was === RUN[at] ? { instant: true, quiet: true } : {});
  }
  function label() { $('names').textContent = opts.names ? 'Hide names' : 'Show names'; $('o-names').checked = opts.names; $('o-meet').checked = opts.meet; }

  /* ---------- the thread chart: a strip along the bottom, and full size ---------- */
  const eraIndex = SC.map(e => KT.ERAS.findIndex(x => x.id === eraOf(e)));
  const cols = (left, cw, gap) => i => left + (i + 0.5) * cw + eraIndex[i] * gap;
  function spans(c) { // first and last scene on stage, as far as the reader has got
    const l = SC.map((e, i) => !e.layer && !veiled(e) && cast(e).includes(c.id) ? i : -1).filter(i => i >= 0);
    return l.length ? { from: l[0], to: l[l.length - 1], end: c.end && known(c.end) } : null;
  }
  function strip() {
    const w = $('strip').clientWidth, phone = w < 700, gap = phone ? 5 : 12, cw = (w - gap * (KT.ERAS.length - 1)) / N, x = cols(0, cw, gap), pitch = phone ? 3.6 : 4.4, H = pitch * 9 + 4;
    let s = '';
    KT.CHARS.forEach((c, k) => {
      const p = spans(c), y = 3 + k * pitch; if (!p) return;
      s += `<path d="M${(x(p.from) - cw / 2).toFixed(1)} ${y}H${(x(p.to) + cw / 2).toFixed(1)}" stroke="${HUE[c.id]}" stroke-width="1" opacity=".5"/><path d="${SC.map((e, i) => !veiled(e) && cast(e).includes(c.id) ? `M${(x(i) - cw / 2 + (phone ? 0.3 : 1.5)).toFixed(1)} ${y}h${Math.max(1.6, cw - (phone ? 0.6 : 3)).toFixed(1)}` : '').join('')}" stroke="${HUE[c.id]}" stroke-width="${phone ? 2.4 : 3}"/>`;
    });
    if (place) s += SC.map((e, i) => veiled(e) ? `<path d="M${x(i).toFixed(1)} 2v${H - 6}" stroke="#3b362d" stroke-width="${Math.max(1, cw - 2).toFixed(1)}"/>` : '').join('');
    const names = w < 1180 ? '' : KT.ERAS.map((r, k) => { const l = eraIndex.indexOf(k), z = eraIndex.lastIndexOf(k); return `<span style="left:${(x(l) - cw / 2).toFixed(1)}px;width:${((z - l + 1) * cw + gap).toFixed(1)}px" data-era="${r.id}">${esc(r.short === 'Author' ? 'Dostoevsky' : r.short)}</span>`; }).join('');
    $('strip').innerHTML = `<svg width="${w}" height="${H}" aria-hidden="true">${s}</svg><i id="here" style="height:${H + 4}px"></i>${names ? `<div class="eras" aria-hidden="true">${names}</div>` : ''}`;
    strip.x = x; strip.cw = cw; mark();
  }
  function mark() {
    const h = $('here'), e = RUN[at], k = sceneOf(at); if (h && strip.x) h.style.left = (strip.x(k) - (e.meet ? strip.cw / 2 : 0)).toFixed(1) + 'px';
    document.querySelectorAll('.eras span').forEach(s => s.classList.toggle('on', s.dataset.era === eraOf(e)));
    const t = $('strip'); t.setAttribute('aria-valuemax', N); t.setAttribute('aria-valuenow', k + 1); t.setAttribute('aria-valuetext', veiled(e) ? `Behind the curtain, ${chapter(told(e))}` : `${e.title}, ${when(e)}`);
  }
  const nearest = (x, px) => { let b = 0, d = 1e9; for (let i = 0; i < N; i++) { const q = Math.abs(x(i) - px); if (q < d) { d = q; b = i; } } return b; };
  { // hovering or dragging along the strip shows the scene; letting go opens it
    const t = $('strip'), tip = $('tip'); let down = false, on = -1;
    const show = ev => {
      const r = t.getBoundingClientRect(), i = nearest(strip.x, ev.clientX - r.left), e = SC[i]; if (i === on) return; on = i;
      tip.innerHTML = `<img src="${thumb(e)}" alt="" width="200" height="125"><b>${esc(short(e))}</b><span>${esc(veiled(e) ? 'Not read yet' : when(e))}</span>`; tip.hidden = false;
      const w = tip.offsetWidth; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + strip.x(i) - w / 2)) + 'px'; tip.style.bottom = innerHeight - r.top + 8 + 'px';
    };
    const hide = () => { tip.hidden = true; on = -1; };
    t.addEventListener('pointerdown', ev => { down = true; try { t.setPointerCapture(ev.pointerId); } catch { /* synthetic */ } show(ev); });
    t.addEventListener('pointermove', ev => { if (down || ev.pointerType === 'mouse') show(ev); });
    t.addEventListener('pointerup', ev => { if (!down) return; down = false; const i = on; if (ev.pointerType !== 'mouse') hide(); if (i >= 0) { tour(false); visit(index(SC[i].id)); } });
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
    SC.forEach((e, i) => { // one column per scene; everyone in it is tied together
      if (veiled(e)) { s += `<rect x="${x(i) - cw / 2 + 1.5}" y="${top}" width="${cw - 3}" height="${L - top - 8}" class="cover"/>`; return; }
      const l = cast(e).map(c => KT.CHARS.findIndex(q => q.id === c)).sort((a, b) => a - b); if (!l.length) return;
      if (l.length > 1) s += `<path d="M${x(i)} ${y(l[0])}V${y(l[l.length - 1])}" stroke="#f3ecdb" stroke-width="1" opacity=".45"/>`;
      for (const k of l) s += `<circle cx="${x(i)}" cy="${y(k)}" r="${Math.min(5, cw * 0.36)}" fill="${e.layer ? '#131112' : HUE[KT.CHARS[k].id]}" stroke="${e.layer ? HUE[KT.CHARS[k].id] : '#131112'}" stroke-width="${e.layer ? 2 : 1.5}"${chart.only && chart.only !== KT.CHARS[k].id ? ' class="dim"' : ''}/>`;
    });
    const col = id => SC.indexOf(EV[id]), li = id => KT.CHARS.findIndex(c => c.id === id);
    for (const m of KT.MONEY) $('k-' + m.id).hidden = true; // the key names only what is drawn
    if ($('gold').checked) KT.MONEY.forEach((m, n) => { // the money rides just under the thread of whoever has it
      const open = known(m.revealAt), dash = n ? ' stroke-dasharray="7 4"' : ''; let last = null; const Y = c => y(li(c)) + 9;
      for (const g of m.legs) { if (g.secret && !open || veiled(EV[g.from])) continue; let b = col(g.to); if (veiled(EV[g.to])) for (b = sceneOf(at); b > col(g.from) && veiled(SC[b]); b--); if (b < col(g.from)) b = col(g.from); s += `<path d="${last ? `M${x(col(g.from))} ${last}V${Y(g.c)}` : ''}M${x(col(g.from))} ${Y(g.c)}H${x(b)}" class="gold"${dash}/>`; last = Y(g.c); }
      $('k-' + m.id).hidden = last === null;
      for (const id in m.beats) { if (veiled(EV[id]) || m.beats[id][1] && !open) continue; const i = col(id), g = m.legs.filter(q => (!q.secret || open) && col(q.from) <= i && col(q.to) >= i).pop() || m.legs[m.legs.length - 1]; if (g.secret && !open) continue; s += `<circle cx="${x(i)}" cy="${Y(g.c)}" r="4" class="coin"/>`; }
    });
    s += `<text x="0" y="${L + 30}" class="head">Where the book tells each scene</text>`;
    const path = readingOrder.filter(e => !veiled(e)); let d = '', back = '';
    path.forEach((e, n) => { const i = SC.indexOf(e), X = x(i).toFixed(1), Y = by(told(e)).toFixed(1); if (n) { const q = path[n - 1], j = SC.indexOf(q), seg = `M${x(j).toFixed(1)} ${by(told(q)).toFixed(1)}L${X} ${Y}`; if (i < j) back += seg; else d += seg; } });
    s += `<path d="${d}" stroke="#b9b09d" stroke-width="1" opacity=".55"/><path d="${back}" stroke="#efb75c" stroke-width="1" stroke-dasharray="3 3" opacity=".8"/>`;
    SC.forEach((e, i) => { if (e.ref && !veiled(e)) s += `<rect x="${(x(i) - 3.5).toFixed(1)}" y="${(by(told(e)) - 3.5).toFixed(1)}" width="7" height="7" fill="${e.layer ? '#131112' : '#f3ecdb'}" stroke="${e.layer ? '#f3ecdb' : '#131112'}"/>`; });
    box.innerHTML = `<svg width="${W}" height="${H}" fill="none" aria-hidden="true"><rect id="column" y="${top - 6}" width="${cw}" height="${H - top}" />${s}</svg>`;
    $('lanes').style.height = H + 'px';
    $('lanes').innerHTML = KT.CHARS.map((c, k) => `<button type="button" data-c="${c.id}" aria-pressed="${chart.only === c.id}" style="top:${y(k) - 14}px;--c:${HUE[c.id]}">${esc(c.name)}</button>`).join('') + BOOKS.map((b, k) => `<span style="top:${L + 52 + k * rh}px;height:${rh}px">${k === 12 ? 'Epilogue' : k % 2 === 0 ? 'Book ' + b : ''}</span>`).join('');
    pick(chart.sel);
  }
  function pick(i) {
    chart.sel = Math.max(0, Math.min(N - 1, i)); const e = SC[chart.sel], h = veiled(e), r = $('column'), cash = h ? [] : money(e); if (!r) return;
    r.setAttribute('x', chart.x(chart.sel) - r.getAttribute('width') / 2);
    $('about').innerHTML = `<img src="${thumb(e)}" alt="" width="240" height="150"><div><p class="soft">${esc(h ? 'Behind the curtain' : when(e))}${!h && e.ref ? ` <span>${esc(chapters(e))}</span>` : ''}</p><h3>${esc(h ? cap(chapter(told(e))) : e.title)}</h3><p class="say">${esc(h ? 'You have not read this far.' : e.line)}</p>${cash.map(([n, t]) => `<p class="cash"><b>${esc(n)}.</b> ${esc(t)}</p>`).join('')}</div><button type="button" class="solid" data-go="${e.id}">Go to this scene</button>`;
    $('plot').setAttribute('aria-valuenow', chart.sel + 1); $('plot').setAttribute('aria-valuetext', h ? `Behind the curtain, ${chapter(told(e))}` : `${e.title}, ${when(e)}${e.chars.length ? '. ' + cast(e).map(c => CH[c].name).join(', ') : ''}`);
  }
  $('plot').setAttribute('aria-valuemax', N);
  { const p = $('plot'), idx = ev => nearest(chart.x, ev.clientX - p.getBoundingClientRect().left + p.scrollLeft);
    p.addEventListener('pointermove', ev => { if (ev.pointerType === 'mouse') { const i = idx(ev); if (i !== chart.sel) pick(i); } });
    p.addEventListener('click', ev => { const i = idx(ev), touch = matchMedia('(hover: none)').matches; pick(i); if (!touch) enter(SC[i].id); });
    p.addEventListener('keydown', ev => { const k = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (k) { ev.preventDefault(); pick(chart.sel + k); const X = chart.x(chart.sel); if (X < p.scrollLeft + 40 || X > p.scrollLeft + p.clientWidth - 40) p.scrollLeft = X - p.clientWidth / 2; } if (ev.key === 'Enter') { ev.preventDefault(); enter(SC[chart.sel].id); } /* or the same key press would open the chart again */ }); }
  $('lanes').onclick = ev => { const c = ev.target.dataset.c; if (c) { chart.only = chart.only === c ? null : c; drawChart(); $('lanes').querySelector(`[data-c=${c}]`).focus(); } };
  $('gold').onchange = drawChart;

  /* ---------- the wall of scenes ---------- */
  const hay = e => (veiled(e) ? chapter(told(e)) : [e.title, e.text, e.line, e.place, when(e), e.ref && `${chapters(e)} ${titles(e)}`, KT.CROWD[e.id], ...onStage(e).map(w => `${w.name} ${KT.PEOPLE[w.id].full || ''}`)].join(' ')).toLowerCase();
  function wall() {
    const q = $('find').value.trim().toLowerCase().split(/\s+/).filter(Boolean), hit = RUN.filter(e => { const h = hay(e); return q.every(w => h.includes(w)); });
    $('found').textContent = q.length ? `${hit.length} found` : '';
    $('rows').innerHTML = KT.ERAS.map(r => { const l = hit.filter(e => eraOf(e) === r.id); return l.length ? `<section><h3>${esc(r.name)} <span>${esc(r.span.replace('≈', 'About').replace(/^About (.)/, 'About $1'))}. ${esc(r.books.replace(/^Told/, 'Told'))}.</span></h3><ol>${l.map(e => { const h = veiled(e); return `<li><button type="button" data-go="${e.id}"${e === RUN[at] ? ' aria-current="true"' : ''}><img src="${thumb(e)}" alt="" width="480" height="300" loading="lazy" decoding="async"><b>${esc(h ? cap(chapter(told(e))) : e.title)}</b><span>${esc(h ? 'Not read yet' : e.meet ? 'Introduction' : when(e))}</span></button></li>`; }).join('')}</ol></section>` : ''; }).join('') || `<p>No scene matches “${esc($('find').value)}”. Try a name, a place or a book number.</p>`;
  }
  $('find').oninput = wall;

  /* ---------- the rooms off the stage ---------- */
  let held = false;
  function room(id) {
    tour(false); openCard(false); $('tip').hidden = true; held = !!KT.paused; KT.paused = true; $(id).showModal();
    if (id === 'scenes') { wall(); $('rows').querySelector('[aria-current]')?.scrollIntoView({ block: 'center' }); }
    if (id === 'threads') { chart.sel = sceneOf(at); drawChart(); const p = $('plot'); p.scrollLeft = chart.x(chart.sel) - p.clientWidth / 2; }
    if (id === 'people') { KT.people(); $('people').scrollTop = 0; }
  }
  const enter = id => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); const i = index(id); if (i >= 0) visit(i); };
  for (const d of document.querySelectorAll('dialog')) { d.addEventListener('close', () => { KT.paused = held; }); d.addEventListener('click', ev => { const b = ev.target.closest('[data-go]'); if (b) enter(b.dataset.go); else if (ev.target.closest('[data-shut]')) d.close(); }); }
  for (const id of ['scenes', 'people', 'threads']) $('b-' + id).onclick = () => room(id);
  $('o-names').onchange = ev => set('names', ev.target.checked); $('o-meet').onchange = ev => { set('meet', ev.target.checked); KT.people(); };

  /* ---------- how far the reader has got ---------- */
  function fill() {
    const whole = place && place[1] >= CHAPTERS[place[0]], v = !place ? 'all' : whole ? place[0] : 'mid';
    for (const s of document.querySelectorAll('select.upto')) { s.innerHTML = `<option value="all">every scene</option>${BOOKS.map((b, i) => `<option value="${i}">up to ${bookName(i)}</option>`).join('')}${v === 'mid' ? `<option value="mid">up to ${esc(chapter(place))}</option>` : ''}`; s.value = v; }
  }
  function setPlace(p) { place = p; peeked.clear(); store.set('place', p); build(); fill(); strip(); go(at, { instant: true, quiet: true }); if ($('scenes').open) wall(); }
  for (const s of document.querySelectorAll('select.upto')) s.onchange = () => { tour(false); setPlace(s.value === 'all' ? null : [+s.value, CHAPTERS[+s.value]]); };
  $('g-read').onclick = () => { place = ends(RUN[at]); store.set('place', place); build(); fill(); strip(); go(firstUnmet(at)); };
  $('g-peek').onclick = () => { peeked.add(RUN[at].id); build(); strip(); go(firstUnmet(at)); };

  /* ---------- the tour ---------- */
  let touring = false, rested = 0;
  function tour(on) { if (on === touring) return; touring = on; rested = 0; seen = performance.now(); $('b-tour').setAttribute('aria-pressed', on); $('b-tour').textContent = on ? 'Stop tour' : 'Tour'; }
  $('b-tour').onclick = () => { if (touring) return tour(false); raise(); openCard(false); if (at === RUN.length - 1 || veiled(RUN[at])) go(at === RUN.length - 1 ? 0 : RUN.findIndex(e => !veiled(e))); else if (stage?.done) stage.replay(); tour(true); };
  setInterval(() => {
    if (stage && !stage.covered) KT.Sound.tick(stage.state.run);
    if (!touring || document.hidden || KT.paused && stage) return;
    const words = RUN[at].line.split(' ').length, t = performance.now(); if (stage && !stage.done) { rested = 0; return; } rested ||= t;
    if (t - rested < 1900 || t - seen < 1800 + words * 270) return; // long enough to read the caption
    const n = neighbour(at, 1); if (n < 0 || veiled(RUN[n])) return tour(false); rested = 0; go(n);
  }, 80);

  /* ---------- sound ---------- */
  if (!KT.Sound.available) $('b-sound').hidden = true;
  $('b-sound').onclick = () => { const on = KT.Sound.toggle(); $('b-sound').setAttribute('aria-pressed', on); $('b-sound').textContent = on ? 'Sound on' : 'Sound'; };

  /* ---------- the curtain ---------- */
  function raise() { if ($('bill').hidden) return; $('bill').hidden = true; $('bill').inert = true; document.body.classList.remove('waiting'); store.set('last', RUN[at].id); if (!veiled(RUN[at])) { KT.Sound.curtain(); stage?.curtain(false); } }
  $('raise').onclick = () => { raise(); go(at); $('next').focus({ preventScroll: true }); };
  $('begin').onclick = () => { go(0); raise(); watched(); $('next').focus({ preventScroll: true }); };

  $('prev').onclick = $('next').onclick = ev => { const j = +ev.currentTarget.dataset.to; if (j >= 0) { tour(false); visit(j); } };
  $('again').onclick = () => stage?.replay();
  $('read').onclick = () => { tour(false); openCard($('card').hidden); };
  $('names').onclick = () => set('names', !opts.names);
  $('skip').onclick = () => { tour(false); openCard(false); set('meet', false); $('next').focus({ preventScroll: true }); };
  $('card').onclick = ev => { if (ev.target.id === 'close') openCard(false); if (ev.target.dataset.tell) { peeked.add(ev.target.dataset.tell + '!'); card(RUN[at]); strip(); $('close').focus({ preventScroll: true }); } };
  addEventListener('keydown', ev => {
    if (document.querySelector('dialog[open]')) return;
    if (ev.key === 'Escape' && !$('card').hidden) return openCard(false);
    if (ev.metaKey || ev.ctrlKey || ev.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(ev.target.tagName)) return;
    if (ev.key === 'ArrowRight') turn(1); else if (ev.key === 'ArrowLeft') turn(-1); else if (ev.key === 'Home') { ev.preventDefault(); tour(false); visit(0); } else if (ev.key === 'End') { ev.preventDefault(); tour(false); visit(RUN.length - 1); }
  });
  addEventListener('hashchange', () => { const i = index(location.hash.slice(1)); if (i >= 0 && i !== at) { tour(false); visit(i); } });
  let sized = 0; new ResizeObserver(() => { cancelAnimationFrame(sized); sized = requestAnimationFrame(() => { strip(); if ($('threads').open) drawChart(); }); }).observe($('strip'));

  /* ---------- opening ---------- */
  build();
  const linked = index(location.hash.slice(1)), last = index(store.get('last'));
  fill(); label(); at = Math.max(0, linked >= 0 ? linked : last);
  if (linked < 0) { // the front door: a playbill on the curtain
    if (last > 0) { $('raise').textContent = 'Carry on'; $('from').hidden = false; $('from').textContent = `You were at ${veiled(RUN[last]) ? chapter(told(RUN[last])) : '“' + RUN[last].title + '”'}.`; $('begin').hidden = false; }
    document.body.classList.add('waiting');
  } else $('bill').hidden = true;
  go(at, { quiet: true });
  import('three').then(THREE => {
    stage = KT.boot(THREE, $('stage')); KT.stage = stage; $('wait').hidden = true; stage.curtain(true, true); go(at, { quiet: true });
  }).catch(err => { console.error(err); $('bill').hidden = true; document.body.classList.remove('waiting'); $('wait').hidden = false; $('wait').textContent = 'The stage could not open: this browser did not allow 3D graphics. The scenes can still be read below.'; });
  KT.ui = { $, esc, HUE, EV, SC, opts, store, been, known, veiled, go, visit, enter, index, setPlace, set, when, neighbour, get RUN() { return RUN; }, get at() { return at; }, get place() { return place; }, get touring() { return touring; } };
})();
