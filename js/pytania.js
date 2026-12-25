/* Pytania: rodzaje, kontrola, widok bez klucza, ocena odpowiedzi, zapis tekstowy i CSV.
   Nie dotyka strony ani sieci, dlatego działa też w testach (Node).
   Pytanie: { id, type, text, code?, lang?, tex?, img?, audio?, video?, app?, options?, correct?, items?, pairs?, groups?, answer?, tol?, min?, max?, unit?, accept?, typos?, gaps?, zones?, near?, time, points, cat?, why?, note?, src? } */
(() => {
  const KQ = globalThis.KQ = globalThis.KQ || {}, P = KQ.pyt = {};
  /* rodzaj: nazwa, opis, czy bez punktów */
  P.TYPES = {
    single: ['Jedna odpowiedź|Single choice', 'Od 2 do 6 kafelków, jeden dobry.|2 to 6 tiles, one is right.'],
    multi: ['Kilka odpowiedzi|Multiple choice', 'Kilka dobrych kafelków, punkty także za część.|Several right tiles, partial points.'],
    tf: ['Prawda czy fałsz|True or false', 'Szybkie pytanie na rozgrzewkę.|A quick warm-up question.'],
    order: ['Kolejność|Ordering', 'Ułóż od pierwszego do ostatniego.|Arrange from first to last.'],
    match: ['Pary|Matching', 'Połącz lewą stronę z prawą.|Match the left side with the right.'],
    group: ['Koszyki|Sorting', 'Wrzuć każdy element do dobrego koszyka.|Drop each item into the right basket.'],
    number: ['Liczba|Number', 'Dokładnie albo w podanym przedziale.|Exact or within a range.'],
    slider: ['Oś i suwak|Line and slider', 'Rok na osi czasu, liczba na osi, szacowanie.|A year, a number on a line, an estimate.'],
    text: ['Krótka odpowiedź|Short answer', 'Wpisywane słowo, literówki do wyboru.|A typed word, typos optional.'],
    gaps: ['Luki w zdaniu|Fill the gaps', 'Kilka luk oznaczonych ___.|Several gaps marked ___.'],
    formula: ['Wzór|Formula', 'Np. H2SO4 albo 2x+1.|E.g. H2SO4 or 2x+1.'],
    spot: ['Wskaż na obrazku|Point at the picture', 'Dotknij właściwego miejsca.|Tap the right place.'],
    poll: ['Ankieta|Poll', 'Bez dobrej odpowiedzi i bez punktów.|No right answer, no points.', 1],
    rank: ['Ranking klasy|Class ranking', 'Każdy układa po swojemu, widać średnią.|Everyone sorts their own way, the average shows.', 1],
    cloud: ['Chmura skojarzeń|Word cloud', 'Krótkie słowa, pokazywane po zgodzie prowadzącego.|Short words, shown once the host approves.', 1]
  };
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k), str = (v, n = 400) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, '').slice(0, n), num = v => { const x = typeof v === 'number' ? v : parseFloat(String(v == null ? '' : v).replace(/[\s\u00a0]/g, '').replace(',', '.')); return Number.isFinite(x) ? x : null; };
  P.str = str; P.num = num; P.free = q => !!(P.TYPES[q.type] && P.TYPES[q.type][2]);
  P.uid = (p = 'p') => p + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3);
  /* 'polski ¦ english' */
  P.tl = (s, lang) => { const p = String(s == null ? '' : s).split('¦'); return (p.length > 1 && lang === 'en' ? p[1] : p[0]).trim(); };

  /* ---- losowość z ziarna: ta sama gra ma zawsze ten sam układ odpowiedzi ---- */
  P.hash = s => { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; };
  P.rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  P.perm = (n, seed) => { const r = P.rng(P.hash(seed)), a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const noId = (n, seed) => { let a = P.perm(n, seed); for (let i = 0; n > 1 && a.every((x, j) => x === j) && i < 9; i++) a = P.perm(n, seed + '/' + i); return a; };

  /* ---- porządkowanie pytania z zewnątrz ---- */
  const list = (v, max, n = 160) => (Array.isArray(v) ? v : []).slice(0, max).map(x => str(x, n).trim()).filter(Boolean);
  const media = v => typeof v === 'string' && /^(data:(image\/(png|jpeg|webp|gif|svg\+xml)|audio\/[\w.+-]+|video\/[\w.+-]+)[;,]|https:\/\/|m:[\w-]+$|(?:media|obrazy)\/[\w./-]+$)/.test(v) ? v : '';
  P.clean = q => {
    q = q && typeof q === 'object' ? q : {}; const type = has(P.TYPES, q.type) ? q.type : 'single', o = { id: typeof q.id === 'string' && /^[\w+-]{1,40}$/.test(q.id) ? q.id : P.uid(), type, text: str(q.text, 1200).trim() };
    for (const k of ['code', 'tex', 'why', 'note', 'src', 'cat', 'unit', 'alt', 'lang']) { const v = str(q[k], k === 'code' ? 4000 : k === 'why' || k === 'note' ? 1200 : 240); if (v.trim()) o[k] = k === 'code' ? v : v.trim(); }
    for (const k of ['img', 'audio', 'video', 'app']) { const v = media(q[k]); if (v && (k !== 'app' || /^https:\/\/app\.cappysoft\.pl\//.test(v))) o[k] = v; }
    if (o.video) for (const k of ['from', 'stop']) { const v = num(q[k]); if (v > 0) o[k] = v; }
    o.time = Math.min(600, Math.max(5, Math.round(num(q.time) || 25))); o.points = Math.min(5000, Math.max(0, Math.round(num(q.points) == null ? 1000 : num(q.points)))); const d = num(q.level); if (d >= 1 && d <= 3) o.level = Math.round(d);
    if (['single', 'multi', 'poll'].includes(type)) {
      const a = (Array.isArray(q.options) ? q.options : []).slice(0, 6).map(x => typeof x === 'string' ? { text: x } : x || {}).map(x => { const r = { text: str(x.text, 200).trim() }, i = media(x.img); if (i) r.img = i; if (str(x.why).trim()) r.why = str(x.why, 400).trim(); return r; }), keep = a.map((x, i) => x.text || x.img ? i : -1).filter(i => i >= 0);
      o.options = keep.map(i => a[i]); if (type !== 'poll') { o.correct = [...new Set((Array.isArray(q.correct) ? q.correct : [q.correct]).map(i => keep.indexOf(i)).filter(i => i >= 0))].sort((x, y) => x - y); if (type === 'single') o.correct = o.correct.slice(0, 1); }
    }
    if (type === 'tf') o.correct = [q.correct === true || q.correct === 0 || (Array.isArray(q.correct) && q.correct[0] === 0) ? 0 : 1];
    if (type === 'order' || type === 'rank') o.items = list(q.items, 8);
    if (type === 'match') o.pairs = (Array.isArray(q.pairs) ? q.pairs : []).slice(0, 6).map(p => [str(p && p[0], 120).trim(), str(p && p[1], 120).trim()]).filter(p => p[0] && p[1]);
    if (type === 'group') o.groups = (Array.isArray(q.groups) ? q.groups : []).slice(0, 4).map(g => ({ name: str(g && g.name, 60).trim(), items: list(g && g.items, 8, 80) })).filter(g => g.name);
    if (type === 'number' || type === 'slider') {
      o.answer = num(q.answer); const t = q.tol && typeof q.tol === 'object' ? q.tol : {}, v = num(t.v); o.tol = { k: ['abs', 'pct', 'log'].includes(t.k) ? t.k : 'abs', v: v > 0 ? v : t.k === 'log' ? 2 : 0 }; if (o.tol.k === 'log' && o.tol.v <= 1) o.tol.v = 2; if (q.near) o.near = 1;
      if (type === 'slider') { const a = o.answer || 0; o.min = num(q.min); o.max = num(q.max); if (o.min == null) o.min = 0; if (o.max == null || o.max <= o.min) o.max = Math.max(o.min + 10, a * 2); const st = num(q.step); o.step = st > 0 ? st : o.max - o.min > 20 ? 1 : (o.max - o.min) / 100; }
    }
    if (type === 'text' || type === 'formula') { o.accept = list(q.accept, 12, 80); if (q.typos) o.typos = 1; }
    if (type === 'gaps') { o.gaps = (Array.isArray(q.gaps) ? q.gaps : []).slice(0, 6).map(g => list(Array.isArray(g) ? g : [g], 6, 60)).filter(g => g.length); if (q.typos) o.typos = 1; if (q.bank) o.bank = 1; }
    if (type === 'spot') { o.zones = (Array.isArray(q.zones) ? q.zones : []).slice(0, 6).map(z => { const [x, y, r] = [z && z.x, z && z.y, z && z.r].map(num); return x == null || y == null ? null : { x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)), r: Math.min(.5, Math.max(.02, r || .08)) }; }).filter(Boolean); if (q.near) o.near = 1; }
    return o;
  };
  /* '' albo komunikat, co poprawić */
  P.check = q => {
    if (!q.text && !q.img && !q.audio && !q.video) return 'Brakuje treści pytania.|The question text is missing.'; const n = (q.options || []).length, dup = a => new Set(a).size !== a.length;
    if (['single', 'multi', 'poll'].includes(q.type)) { if (n < 2) return 'Potrzebne są co najmniej 2 odpowiedzi.|At least 2 answers are needed.'; if (dup(q.options.map(o => o.text + '|' + (o.img || '')))) return 'Dwie odpowiedzi są takie same.|Two answers are identical.'; if (q.type !== 'poll' && !q.correct.length) return 'Zaznacz dobrą odpowiedź.|Mark the right answer.'; }
    if (q.type === 'multi' && q.correct.length === n) return 'Zostaw co najmniej jedną błędną odpowiedź.|Leave at least one wrong answer.';
    if (['order', 'rank'].includes(q.type)) { if (q.items.length < 3) return 'Potrzebne są co najmniej 3 elementy.|At least 3 items are needed.'; if (dup(q.items)) return 'Dwa elementy są takie same.|Two items are identical.'; }
    if (q.type === 'match') { if (q.pairs.length < 2) return 'Potrzebne są co najmniej 2 pary.|At least 2 pairs are needed.'; if (dup(q.pairs.map(p => p[1])) || dup(q.pairs.map(p => p[0]))) return 'Elementy w parach muszą się różnić.|The items in pairs must differ.'; }
    if (q.type === 'group') { if (q.groups.filter(g => g.items.length).length < 2) return 'Potrzebne są co najmniej 2 koszyki z elementami.|At least 2 baskets with items are needed.'; const a = q.groups.flatMap(g => g.items); if (a.length > 12) return 'Najwyżej 12 elementów razem.|At most 12 items in total.'; if (dup(a)) return 'Ten sam element jest w dwóch miejscach.|The same item appears twice.'; }
    if (['number', 'slider'].includes(q.type)) { if (q.answer == null) return 'Podaj liczbę.|Give the number.'; if (q.tol.k === 'log' && q.answer <= 0) return 'Rząd wielkości wymaga liczby większej od zera.|Order of magnitude needs a number above zero.'; if (q.type === 'slider' && (q.answer < q.min || q.answer > q.max)) return 'Odpowiedź leży poza osią.|The answer is outside the line.'; }
    if (['text', 'formula'].includes(q.type) && !q.accept.length) return 'Podaj co najmniej jedną dobrą odpowiedź.|Give at least one right answer.';
    if (q.type === 'gaps') { const g = (q.text.split('¦')[0].match(/_{3,}/g) || []).length; if (!g) return 'Zaznacz lukę trzema znakami ___.|Mark a gap with three characters ___.'; if (g !== q.gaps.length) return `Luk w zdaniu: ${g}, odpowiedzi: ${q.gaps.length}.|Gaps in the sentence: ${g}, answers: ${q.gaps.length}.`; }
    if (q.type === 'spot') { if (!q.img) return 'Dodaj obrazek.|Add a picture.'; if (!q.zones.length) return 'Zaznacz dobre miejsce na obrazku.|Mark the right place on the picture.'; }
    return '';
  };

  /* ---- widok dla graczy ---- bez klucza; kolejność z ziarna, którego gracze nie dostają */
  P.maps = (q, seed, mix = true) => {
    const s = seed + ':' + q.id; if (['single', 'multi', 'poll'].includes(q.type)) return { o: mix && q.type !== 'poll' ? P.perm(q.options.length, s) : q.options.map((_, i) => i) };
    if (q.type === 'order' || q.type === 'rank') return { o: q.type === 'rank' ? P.perm(q.items.length, s) : noId(q.items.length, s) }; if (q.type === 'match') return { o: noId(q.pairs.length, s) };
    if (q.type === 'group') return { o: P.perm(q.groups.reduce((a, g) => a + g.items.length, 0), s) }; if (q.type === 'gaps') return { o: P.perm(q.gaps.length, s) }; return {};
  };
  const flat = q => q.groups.flatMap((g, i) => g.items.map(t => [t, i]));
  P.pub = (q, seed, mix) => {
    const m = P.maps(q, seed, mix), v = { type: q.type, text: q.text }; for (const k of ['code', 'lang', 'tex', 'img', 'audio', 'video', 'app', 'alt', 'unit', 'from', 'stop']) if (q[k] != null) v[k] = q[k];
    if (q.options) v.options = m.o.map(i => ({ text: q.options[i].text, ...(q.options[i].img ? { img: q.options[i].img } : {}) }));
    if (q.items) v.items = m.o.map(i => q.items[i]); if (q.pairs) { v.left = q.pairs.map(p => p[0]); v.right = m.o.map(i => q.pairs[i][1]); }
    if (q.groups) { const f = flat(q); v.items = m.o.map(i => f[i][0]); v.groups = q.groups.map(g => g.name); }
    if (q.type === 'slider') Object.assign(v, { min: q.min, max: q.max, step: q.step }); if (q.type === 'gaps') { v.n = q.gaps.length; if (q.bank) v.bank = m.o.map(i => q.gaps[i][0]); }
    if (q.type === 'number') v.dec = !Number.isInteger(q.answer) || undefined; return v;
  };
  /* klucz w układzie widzianym przez graczy; wysyłany dopiero po zamknięciu pytania */
  P.key = (q, seed, mix) => {
    const m = P.maps(q, seed, mix), k = {}; if (P.free(q)) return k; if (q.type === 'tf') k.a = q.correct;
    if (['single', 'multi'].includes(q.type)) { k.a = q.correct.map(i => m.o.indexOf(i)).sort((a, b) => a - b); k.whys = m.o.map(i => q.options[i].why || ''); }
    if (q.type === 'order') k.a = q.items.map((_, i) => m.o.indexOf(i)); if (q.type === 'match') k.a = q.pairs.map((_, i) => m.o.indexOf(i)); if (q.type === 'group') { const f = flat(q); k.a = m.o.map(i => f[i][1]); }
    if (['number', 'slider'].includes(q.type)) { k.a = q.answer; k.lo = P.range(q)[0]; k.hi = P.range(q)[1]; } if (['text', 'formula'].includes(q.type)) k.a = q.accept.slice(0, 4); if (q.type === 'gaps') k.a = q.gaps.map(g => g[0]); if (q.type === 'spot') k.a = q.zones; return k;
  };
  P.range = q => { const a = q.answer, t = q.tol; return t.k === 'pct' ? [a - Math.abs(a) * t.v / 100, a + Math.abs(a) * t.v / 100] : t.k === 'log' ? [a / t.v, a * t.v] : [a - t.v, a + t.v]; };

  /* ---- odpowiedź gracza ---- niezaufana: wraca uporządkowana albo null */
  const idx = (v, n) => Number.isInteger(v) && v >= 0 && v < n;
  P.answer = (q, a) => {
    switch (q.type) {
      case 'single': case 'poll': return idx(a, q.options.length) ? a : null; case 'tf': return idx(a, 2) ? a : null;
      case 'multi': { if (!Array.isArray(a) || a.length > 6) return null; const s = [...new Set(a)]; return s.length && s.every(i => idx(i, q.options.length)) ? s.sort((x, y) => x - y) : null; }
      case 'order': case 'rank': { const n = q.items.length; return Array.isArray(a) && a.length === n && new Set(a).size === n && a.every(i => idx(i, n)) ? a.slice() : null; }
      case 'match': { const n = q.pairs.length; return Array.isArray(a) && a.length === n && a.every(i => i === -1 || idx(i, n)) && a.some(i => i >= 0) ? a.slice() : null; }
      case 'group': { const n = flat(q).length; return Array.isArray(a) && a.length === n && a.every(i => i === -1 || idx(i, q.groups.length)) && a.some(i => i >= 0) ? a.slice() : null; }
      case 'number': case 'slider': return typeof a === 'number' && Number.isFinite(a) && Math.abs(a) < 1e15 ? a : null;
      case 'text': case 'formula': case 'cloud': { const s = typeof a === 'string' ? str(a, q.type === 'cloud' ? 24 : 80).replace(/\s+/g, ' ').trim() : ''; return s || null; }
      case 'gaps': { if (!Array.isArray(a) || a.length !== q.gaps.length) return null; const s = a.map(x => typeof x === 'string' ? str(x, 60).trim() : ''); return s.some(Boolean) ? s : null; }
      case 'spot': return Array.isArray(a) && a.length === 2 && a.every(x => typeof x === 'number' && x >= 0 && x <= 1) ? a.map(x => Math.round(x * 1e4) / 1e4) : null;
    } return null;
  };
  P.norm = s => String(s).toLowerCase().normalize('NFKC').replace(/[„”"'’`.,;:!?()]/g, ' ').replace(/[-–—]/g, ' ').replace(/\s+/g, ' ').trim();
  P.lev = (a, b) => { if (Math.abs(a.length - b.length) > 2) return 9; let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; };
  P.word = (a, acc, typos) => { const x = P.norm(a); if (!x) return 0; let r = 0; for (const s of acc.flatMap(t => String(t).split('¦'))) { const y = P.norm(s); if (x === y) return 1; if (typos && y.length > 3 && !/\d/.test(y) && P.lev(x, y) <= (y.length <= 6 ? 1 : 2)) r = .99; } return r; };
  const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'; P.fnorm = s => String(s).replace(/[₀-₉]/g, c => SUB.indexOf(c)).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => '^' + SUP.indexOf(c)).replace(/[−–—]/g, '-').replace(/[·×*]/g, '').replace(/[\s_{}]/g, '').replace(/→|=>|->/g, '->').replace(/,/g, '.');
  /* część 0–1 */
  P.grade = (q, a, seed, mix) => {
    if (a == null || P.free(q)) return { part: 0, ok: false }; const m = P.maps(q, seed, mix), r = (part, extra) => { part = Math.max(0, Math.min(1, part)); return { part: Math.round(part * 1000) / 1000, ok: part >= .985, ...extra }; };
    switch (q.type) {
      case 'single': return r(m.o[a] === q.correct[0] ? 1 : 0); case 'tf': return r(a === q.correct[0] ? 1 : 0);
      case 'multi': { const hit = a.filter(i => q.correct.includes(m.o[i])).length; return r((hit - (a.length - hit)) / q.correct.length); }
      case 'order': { const s = a.map(i => m.o[i]); let g = 0, n = 0; for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) { n++; if (s[i] < s[j]) g++; } return r(g === n ? 1 : Math.max(0, (g / n - .5) * 2) * .9); }
      case 'match': return r(a.filter((x, i) => x >= 0 && m.o[x] === i).length / a.length); case 'group': { const f = flat(q); return r(a.filter((x, i) => x === f[m.o[i]][1]).length / a.length); }
      case 'number': case 'slider': { const [lo, hi] = P.range(q), e = 1e-9 * Math.max(1, Math.abs(q.answer)); if (q.near) { if (q.tol.k === 'log') return a <= 0 ? r(0) : r(1 - Math.abs(Math.log(a / q.answer)) / Math.log(q.tol.v) * .95, { d: Math.abs(a - q.answer) }); const w = Math.max((hi - lo) / 2, e); return r(Math.abs(a - q.answer) <= e ? 1 : 1 - Math.abs(a - q.answer) / w * .95, { d: Math.abs(a - q.answer) }); } return r(a >= lo - e && a <= hi + e ? 1 : 0, { d: Math.abs(a - q.answer) }); }
      case 'text': { const w = P.word(a, q.accept, q.typos); return r(w, w && w < 1 ? { typo: 1 } : {}); } case 'formula': return r(q.accept.some(x => P.fnorm(x) === P.fnorm(a)) ? 1 : 0);
      case 'gaps': { const w = a.map((x, i) => P.word(x, q.gaps[i], q.typos)); return r(w.filter(Boolean).length / w.length, w.some(x => x && x < 1) ? { typo: 1 } : {}); }
      case 'spot': { const d = Math.min(...q.zones.map(z => Math.hypot(a[0] - z.x, a[1] - z.y) - z.r)); return r(d <= 0 ? 1 : q.near ? Math.max(0, .8 - d * 4) : 0); }
    } return r(0);
  };
  /* odpowiedź jako tekst: raport, plik wyników */
  P.show = (q, a, seed, mix, lang) => {
    if (a == null) return ''; const m = P.maps(q, seed, mix), t = s => P.tl(s, lang), o = i => t(q.options[m.o[i]].text) || 'obrazek ' + (m.o[i] + 1);
    switch (q.type) { case 'single': case 'poll': return o(a); case 'multi': return a.map(o).join(' + '); case 'tf': return a === 0 ? (lang === 'en' ? 'true' : 'prawda') : lang === 'en' ? 'false' : 'fałsz'; case 'order': case 'rank': return a.map(i => t(q.items[m.o[i]])).join(' → '); case 'match': return a.map((x, i) => t(q.pairs[i][0]) + ' – ' + (x < 0 ? '?' : t(q.pairs[m.o[x]][1]))).join('; '); case 'group': { const f = flat(q); return q.groups.map((g, gi) => t(g.name) + ': ' + a.map((x, i) => x === gi ? t(f[m.o[i]][0]) : '').filter(Boolean).join(', ')).join('; '); } case 'number': case 'slider': return String(a) + (q.unit ? ' ' + q.unit : ''); case 'gaps': return a.join(' / '); case 'spot': return Math.round(a[0] * 100) + '%, ' + Math.round(a[1] * 100) + '%'; } return String(a);
  };

  /* ---- zapis tekstowy, zgodny z CappyVerSus ---- */
  const KIND = { '': 'single', P: 'tf', F: 'tf', L: 'gaps', D: 'match', K: 'order', N: 'number', T: 'slider', H: 'spot', G: 'group', X: 'text', Z: 'formula', A: 'poll', R: 'rank', C: 'cloud' };
  P.parse = text => {
    const lines = String(text).replace(/^\uFEFF/, '').split(/\r?\n/), list = [], errors = []; let q = null, cat = '', src = '', at = 0; const err = (line, msg) => errors.push({ line, msg });
    const end = () => { if (!q) return; const x = P.clean(q), bad = P.check(x); q = null; if (bad) err(at, bad); else list.push(x); };
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i].trimEnd(), n = i + 1, m = l.match(/^\?([A-Z]?)\s+(?:\[([123])\]\s*)?(.+)$/); if (!l.trim() || l.startsWith('# ')) continue;
      if (l.startsWith('= ')) { end(); cat = l.slice(2).trim(); } else if (l.startsWith('@ ')) { end(); src = l.slice(2).trim(); }
      else if (m) { end(); at = n; if (!has(KIND, m[1])) { err(n, `Nieznany rodzaj pytania ?${m[1]}, pomijam.|Unknown question kind ?${m[1]}, skipped.`); continue; } q = { type: KIND[m[1]], text: m[3], cat, src, options: [], correct: [], items: [], pairs: [], groups: [], accept: [], gaps: [], zones: [] }; if (m[2]) q.level = +m[2]; if (q.type === 'tf') q.correct = [m[1] === 'P' ? 0 : 1]; }
      else if (!q) { if (!errors.length || errors[errors.length - 1].line !== n - 1) err(n, 'Najpierw pytanie: wiersz ze znakiem ?|A question line starting with ? must come first'); }
      else if (/^~\w*$/.test(l)) { if (l.length > 1) q.lang = l.slice(1); const b = []; for (i++; i < lines.length && lines[i].trimEnd() !== '~'; i++) b.push(lines[i]); q.code = b.join('\n'); }
      else if (/^\+=? /.test(l) || l.startsWith('- ')) {
        const plus = l[0] === '+', [a, w] = l.replace(/^(\+=?|-) /, '').split('§').map(x => x.trim());
        if (['single', 'multi', 'poll'].includes(q.type)) { if (plus && q.type !== 'poll') { q.correct.push(q.options.length); if (q.correct.length > 1) q.type = 'multi'; } q.options.push({ text: a, why: w }); }
        else if (q.type === 'gaps') q.gaps.push(a.split('|').map(x => x.trim())); else if (q.type === 'text' || q.type === 'formula') q.accept.push(...a.split('|').map(x => x.trim()));
        else if (q.type === 'number' || q.type === 'slider') { const x = a.match(/^([-+]?[\d\s.,]+)\s*(?:(?:±|\+-)\s*([\d.,]+)\s*(%?)|x\s*([\d.,]+))?\s*(.*)$/); if (!x) err(n, 'Nie rozumiem liczby.|This number is not understood.'); else { q.answer = x[1]; if (x[2]) q.tol = { k: x[3] ? 'pct' : 'abs', v: num(x[2]) }; if (x[4]) { q.tol = { k: 'log', v: num(x[4]) }; q.near = 1; } if (x[5]) q.unit = x[5]; } }
        else err(n, 'Ten rodzaj pytania nie ma wierszy + i -.|This kind has no + and - lines.');
      } else if (l.startsWith(': ') && l.includes('=>')) q.pairs.push(l.slice(2).split('=>').map(x => x.trim())); else if (/^\d+\. /.test(l)) q.items.push(l.replace(/^\d+\. /, ''));
      else if (/^\[.+\]/.test(l) && q.type === 'group') { const g = l.match(/^\[(.+?)\]\s*(.*)$/); let k = q.groups.find(x => x.name === g[1]); if (!k) q.groups.push(k = { name: g[1], items: [] }); k.items.push(...g[2].split(';').map(x => x.trim()).filter(Boolean)); }
      else if (l.startsWith('> ')) q.why = l.slice(2); else if (/^\* (czas|time) /.test(l)) q.time = num(l.split(' ')[2]); else if (/^\* (punkty|points) /.test(l)) q.points = num(l.split(' ')[2]); else if (/^\* (literówki|typos)/.test(l)) q.typos = 1; else if (/^\* (blisko|near)/.test(l)) q.near = 1; else if (/^\* (bank)/.test(l)) q.bank = 1;
      else if (/^t [-\d.,]+ [-\d.,]+/.test(l)) { const x = l.split(/\s+/); q.min = x[1]; q.max = x[2]; if (x[3]) q.step = x[3]; } else if (/^o [\d.,]+ [\d.,]+/.test(l)) { const x = l.split(/\s+/); q.zones.push({ x: x[1], y: x[2], r: x[3] }); }
      else if (/^%(img|audio|video|tex|app) /.test(l)) { const k = l.match(/^%(\w+) /)[1], [a, b] = l.slice(k.length + 2).split(k === 'tex' ? '\u0000' : ' | '); q[k] = a.trim(); if (b && k === 'img') q.alt = b.trim(); }
      else if (/^[%^&]/.test(l)) { /* sprawdziany i rysunki CappyVerSus: pomijane */ } else err(n, 'Nie rozumiem tego wiersza.|This line is not understood.');
    }
    end(); return { list, errors };
  };
  P.write = qs => { const K = Object.fromEntries(Object.entries(KIND).reverse().map(([a, b]) => [b, a])), o = []; let cat = null; for (const q of qs) { if ((q.cat || '') !== (cat || '')) { cat = q.cat || ''; o.push('= ' + (cat || '-')); } const one = s => String(s).replace(/\n+/g, ' '); o.push(`?${q.type === 'tf' ? (q.correct[0] === 0 ? 'P' : 'F') : q.type === 'multi' ? '' : K[q.type]} ${q.level ? `[${q.level}] ` : ''}${one(q.text)}`);
    if (q.code) o.push('~' + (q.lang || ''), q.code, '~'); if (q.tex) o.push('%tex ' + q.tex); for (const k of ['img', 'audio', 'video', 'app']) if (q[k]) o.push(`%${k} ${q[k]}${k === 'img' && q.alt ? ' | ' + q.alt : ''}`);
    (q.options || []).forEach((x, i) => o.push(`${q.correct && q.correct.includes(i) ? '+' : '-'} ${x.text}${x.why ? ' § ' + x.why : ''}`)); (q.items || []).forEach((x, i) => o.push(`${i + 1}. ${x}`)); (q.pairs || []).forEach(p => o.push(`: ${p[0]} => ${p[1]}`)); (q.groups || []).forEach(g => o.push(`[${g.name}] ${g.items.join('; ')}`)); (q.gaps || []).forEach(g => o.push('+ ' + g.join(' | '))); if (q.accept) o.push('+ ' + q.accept.join(' | '));
    if (q.answer != null) o.push(`+ ${q.answer}${q.tol.k === 'log' ? ` x${q.tol.v}` : q.tol.v ? ` ± ${q.tol.v}${q.tol.k === 'pct' ? '%' : ''}` : ''}${q.unit ? ' ' + q.unit : ''}`); if (q.type === 'slider') o.push(`t ${q.min} ${q.max} ${q.step}`); (q.zones || []).forEach(z => o.push(`o ${z.x} ${z.y} ${z.r}`)); if (q.typos) o.push('* literówki'); if (q.near && q.answer == null || q.near && q.tol.k !== 'log') o.push('* blisko'); if (q.bank) o.push('* bank');
    o.push(`* czas ${q.time}`); if (q.points !== 1000) o.push(`* punkty ${q.points}`); if (q.why) o.push('> ' + one(q.why)); o.push(''); } return o.join('\n'); };

  /* ---- CSV ---- pytanie; odpowiedzi…; dobra (numer albo litera, kilka po przecinku); czas */
  P.csvRows = text => { text = String(text).replace(/^\uFEFF/, ''); const f = text.split(/\r?\n/).find(l => l.trim()) || '', cnt = c => f.split(c).length, sep = [';', '\t', ','].sort((a, b) => cnt(b) - cnt(a))[0], rows = []; let r = [], c = '', q = false; for (let i = 0; i < text.length; i++) { const x = text[i]; if (q) { if (x === '"') { if (text[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; } else if (x === '"' && !c) q = true; else if (x === sep) { r.push(c); c = ''; } else if (x === '\n') { r.push(c.replace(/\r$/, '')); rows.push(r); r = []; c = ''; } else c += x; } if (c || r.length) { r.push(c); rows.push(r); } return rows.map(r => r.map(x => x.trim())); };
  P.fromCsv = text => {
    const rows = P.csvRows(text), list = [], errors = [], low = s => s.toLowerCase(); let h = -1, col = null;
    for (let i = 0; i < Math.min(rows.length, 15) && h < 0; i++) { const r = rows[i].map(low), q = r.findIndex(x => /^(question|pytanie|treść)/.test(x)), a = r.map((x, j) => /^(answer|odpowied[źz]|option|opcja)\s*\(?[1-6a-f]\b/.test(x) ? j : -1).filter(j => j >= 0), c = r.findIndex(x => /correct|poprawn|dobra/.test(x)), t = r.findIndex(x => /^(time|czas)/.test(x)); if (q >= 0 && a.length > 1 && c >= 0) { h = i; col = { q, a, c, t }; } }
    if (!col) { const n = Math.max(0, ...rows.map(r => r.length)), k = n >= 7 ? 2 : 1; if (n < 4) return { list, errors: [{ line: 1, msg: 'W pliku powinny być kolumny: pytanie, odpowiedzi, numer dobrej, czas.|The file needs columns: question, answers, number of the right one, time.' }] }; col = { q: 0, a: [...Array(n - 1 - k).keys()].map(i => i + 1), c: n - k, t: k === 2 ? n - 1 : -1 }; }
    rows.forEach((r, i) => { if (i <= h || !r[col.q]) return; const op = col.a.map(j => r[j] || ''), raw = String(r[col.c] || ''), ids = raw.split(/[,;+\s]+/).filter(Boolean).map(x => /^[1-6]$/.test(x) ? +x - 1 : /^[a-f]$/i.test(x) ? low(x).charCodeAt(0) - 97 : -1), cor = ids.length && ids.every(x => x >= 0) ? ids : [op.findIndex(x => x && low(x) === low(raw))].filter(x => x >= 0); const q = P.clean({ type: cor.length > 1 ? 'multi' : 'single', text: r[col.q], options: op, correct: cor, time: col.t >= 0 ? r[col.t] : 20 }), bad = P.check(q); bad ? errors.push({ line: i + 1, msg: bad }) : list.push(q); });
    return { list, errors };
  };
  P.csvCell = v => { let s = String(v == null ? '' : v); if (/^[=+\-@\t]/.test(s) && !/^-?\d+([.,]\d+)?$/.test(s)) s = "'" + s; return /[";\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }; P.toCsv = rows => '\uFEFF' + rows.map(r => r.map(P.csvCell).join(';')).join('\r\n') + '\r\n';

  /* ---- quiz ---- */
  P.quiz = z => { z = z && typeof z === 'object' ? z : {}; const o = { kind: 'KapiQuiz', schemaVersion: 1, id: typeof z.id === 'string' && /^[\w-]{1,60}$/.test(z.id) ? z.id : P.uid('q'), title: str(z.title, 120).trim() || 'Quiz', subject: str(z.subject, 60).trim(), tags: list(z.tags, 12, 90), questions: (Array.isArray(z.questions) ? z.questions : []).slice(0, 300).map(P.clean), media: {}, at: num(z.at) || Date.now() }; for (const k in z.media || {}) if (/^[\w-]{1,40}$/.test(k)) { const v = media(z.media[k]); if (v.startsWith('data:')) o.media[k] = v; } const ids = new Set(); for (const q of o.questions) { while (ids.has(q.id)) q.id = P.uid(); ids.add(q.id); } if (num(z.used)) o.used = num(z.used); if (z.demo) o.demo = 1; return o; };
})();
