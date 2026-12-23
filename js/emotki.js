/* 30 emotek z kapibarą. Każda ma nazwę dla czytnika ekranu; katalog jest zamknięty, więc przez sieć idzie tylko krótki identyfikator. */
(() => {
  const KQ = globalThis.KQ = globalThis.KQ || {}, K = globalThis.KV.kapi, M = KQ.emo = { list: [] }, I = '#1b1230', s = `stroke="${I}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`, G = (t, x) => `<g ${t ? `transform="${t}"` : ''} ${s}>${x}</g>`;
  const paw = (x, y, r = 0) => G(`translate(${x} ${y}) rotate(${r})`, '<path d="M-11 14c-4-12-2-24 11-24s15 12 11 24z" fill="#b87a45"/><path d="M-4-8v7M4-8v7" stroke-width="3" fill="none"/>'), txt = (x, y, t, f = '#ffcf3a', z = 40) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="${z}" fill="${f}" stroke="${I}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const heart = (x, y, k = 1) => G(`translate(${x} ${y}) scale(${k})`, '<path d="M0 16C-22 2-18-14-8-14c5 0 8 5 8 7 0-2 3-7 8-7 10 0 14 16-8 30z" fill="#ff5a61"/>'), drop = (x, y, k = 1) => G(`translate(${x} ${y}) scale(${k})`, '<path d="M0-12c7 9 9 13 9 17a9 9 0 0 1-18 0c0-4 2-8 9-17z" fill="#6fd3ff"/>'), star = (x, y, k = 1, f = '#ffcf3a') => G(`translate(${x} ${y}) scale(${k})`, `<path d="m0-15 4.500 10 11 1-8 7.500 2.500 11L0 9l-10 5.500 2.500-11-8-7.500 11-1z" fill="${f}"/>`);
  const line = (d, w = 5) => `<path d="${d}" fill="none" stroke="${I}" stroke-width="${w}" stroke-linecap="round"/>`;
  const D = [
    ['klaszcze', 'brawo|well done', 'ok', (paw(24, 88, 24) + paw(48, 88, -24)) + line('M12 66l-7-7M36 60v-9M60 66l7-7', 4)],
    ['smiech', 'to było zabawne|that was funny', 'win', txt(24, 8, 'ha', '#ffcf3a', 26)],
    ['lzy', 'płaczę ze śmiechu|crying with laughter', 'win', drop(30, 72, 1) + drop(112, 60, .9) + txt(24, 8, 'ha!', '#ffcf3a', 26)],
    ['wow', 'wow, zaskoczenie|wow, a surprise', '', '<ellipse cx="100" cy="86" rx="9" ry="11" fill="#8e2f45" stroke="#1b1230" stroke-width="4"/>' + txt(26, 10, '!!', '#ff8a2b', 38)],
    ['mysli', 'myślę, trudne|thinking, tricky', '', paw(84, 100, 10) + '<g fill="#fff" stroke="#1b1230" stroke-width="3.500"><circle cx="18" cy="20" r="5"/><circle cx="28" cy="4" r="8"/></g>', 1],
    ['pytajnik', 'nie rozumiem|I do not understand', 'bad', txt(22, 20, '?', '#6fd3ff', 50), 1],
    ['zarowka', 'już wiem|got it', 'ok', G('translate(22 4)', '<path d="M-14-2a14 14 0 1 1 22 12v7H-8v-7c-4-3-6-7-6-12z" fill="#ffe14d"/><path d="M-6 23H6" />') + line('M-2-14l-5-5M46-14l5-5', 4)],
    ['ojej', 'ojej, wiedziałem to|oh, I knew that', 'sad', paw(64, 28, 100)],
    ['serce', 'lubię to|I like it', 'ok', heart(26, 4, 1.35)],
    ['kciuk', 'super|great', 'ok', G('translate(24 86)', '<path d="M-14-2h9v22h-9z" fill="#35c4b5"/><path d="M-5 0c6-4 8-10 8-18 7-1 9 6 6 14h10c6 0 6 7 3 9 2 3 1 7-2 8 1 4-1 7-5 7H-5z" fill="#b87a45"/>')],
    ['zrodlo', 'spokój, relaks|calm, relaxing', 'ok', '<path d="M-6 92c10-7 20-7 30 0s20 7 30 0 20-7 30 0 20 7 34 0v24H-6z" fill="#4fc7d9" stroke="#1b1230" stroke-width="4"/>' + line('M16 18c-6-8 6-12 0-22M34 10c-6-8 6-12 0-22', 4)],
    ['zen', 'luz, damy radę|easy, we can do it', 'ok', paw(42, 96, 18) + paw(56, 96, -18) + '<ellipse cx="62" cy="-14" rx="28" ry="7" fill="none" stroke="#ffcf3a" stroke-width="6"/>'],
    ['pomarancza', 'dobry humor|good mood', 'ok', '', 0, 'mandarin'],
    ['kaczuszka', 'przyjaźń|friendship', 'ok', G('translate(60 0)', '<path d="M-22 4c0 12 10 16 22 16s22-6 22-18c-6 4-10 3-12 0 3-6 1-20-10-20S-14-8-10 0c-5 3-9 3-12 4z" fill="#ffdf4d"/><path d="M8-10h12l-5 7H8z" fill="#ff8a2b"/><circle cx="3" cy="-10" r="1.500" fill="#1b1230"/>')],
    ['taniec', 'radość|joy', 'win', G('translate(20 4)', '<path d="M-6 16V-10l18-5v26" fill="none"/><ellipse cx="-11" cy="17" rx="7" ry="5" fill="#f2719a"/><ellipse cx="7" cy="12" rx="7" ry="5" fill="#f2719a"/>') + star(106, 0, .8)],
    ['okulary', 'luzik, było łatwe|easy one', 'ok', '<g transform="translate(1 2)"><path d="M37 38h72c2 14-4 27-15 27-9 0-14-7-15-15-1 9-8 17-19 17-14 0-23-13-23-29z" fill="#1b1230"/><path d="M46 44l12 14M88 43l9 11" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>'],
    ['korona', 'mistrzostwo|masterful', 'win', '', 0, 'crown'],
    ['ogien', 'jestem w formie|on a roll', 'win', G('translate(24 2)', '<path d="M0-22c4 10 16 14 16 28 0 10-7 16-16 16s-16-6-16-16c0-7 4-9 6-15 3 3 5 5 5 8 4-6 6-12 5-21z" fill="#ff8a2b"/><path d="M0 4c4 5 7 7 7 11s-3 6-7 6-7-2-7-6 4-6 7-11z" fill="#ffe14d" stroke="none"/>')],
    ['rakieta', 'szybko|fast', 'win', G('translate(24 10) rotate(35)', '<path d="M0-30c12 10 12 24 9 38H-9C-12-6-12-20 0-30z" fill="#fff"/><path d="M-9-2l-9 13 9-2M9-2l9 13-9-2" fill="#ff5a61"/><circle cy="-9" r="5" fill="#6fd3ff"/><path d="M-5 10 0 24 5 10z" fill="#ff8a2b"/>')],
    ['slimak', 'potrzebuję czasu|I need time', '', G('translate(32 92)', '<path d="M-36 16h58c10 0 12-12 8-24" fill="none" stroke-width="14"/><path d="M-36 16h58c10 0 12-12 8-24" fill="none" stroke="#d9c08a" stroke-width="7"/><circle cx="-6" cy="0" r="17" fill="#a983ee"/><path d="M-6 0c4-4 9 1 6 6s-13 3-13-5 9-13 16-8" fill="none"/>')],
    ['zzz', 'zmęczenie|tired', 'sad', txt(20, 28, 'z', '#a983ee', 26) + txt(36, 8, 'Z', '#a983ee', 36)],
    ['uff', 'uff, trudne|phew, hard', 'bad', drop(34, 20, 1.1) + drop(18, 44, .8) + drop(114, 28, .8)],
    ['strach', 'trochę się boję|a bit scared', 'sad', '<path d="M86 86l5-6 5 6 5-6 5 6 5-6" fill="none" stroke="#1b1230" stroke-width="4"/>' + line('M10 40l-8-4M10 54H1M12 68l-8 4', 4) + txt(24, 8, '!', '#6fd3ff', 34)],
    ['lupa', 'szukam odpowiedzi|looking for the answer', '', G('translate(98 88)', '<path d="M11 11l14 15" stroke-width="9"/><circle r="16" fill="#c9f3ff" fill-opacity=".85"/><path d="M-8-4c2-4 5-5 8-5" stroke="#fff"/>')],
    ['fiolka', 'naukowo|scientific', 'ok', G('translate(22 88)', '<path d="M-6-24H6v14l13 24c2 5-1 9-6 9h-26c-5 0-8-4-6-9l13-24z" fill="#e8fbff"/><path d="M-12 6h24l5 9c1 3 0 5-3 5h-28c-3 0-4-2-3-5z" fill="#7fc95a" stroke="none"/><path d="M-10-24h20"/>')],
    ['ksiazka', 'muszę to powtórzyć|I must review this', '', G('translate(34 94)', '<path d="M-32-12c12-6 24-4 32 3 8-7 20-9 32-3v26c-12-6-24-4-32 3-8-7-20-9-32-3z" fill="#fff"/><path d="M0-9v26M-24-3c6-2 12-1 16 1M24-3c-6-2-12-1-16 1"/>')],
    ['flaga', 'dopinguję drużynę|cheering for my team', 'win', G('translate(20 40)', '<path d="M0 60V-52" stroke-width="6"/><path d="M0-50c14-8 22 6 40-2v28c-18 8-26-6-40 2z" fill="var(--fl,#ff8a3d)"/>')],
    ['trabka', 'fanfary, gratulacje|fanfare, congratulations', 'win', G('translate(28 92) rotate(-14)', '<path d="M34-3H4C-8-4-18-10-26-16v34C-18 12-8 6 4 5h30z" fill="#ffcf3a"/><path d="M8 5v11h14V5" fill="none"/>') + star(16, 24, .7) + star(40, 4, .5, '#ff8a2b')],
    ['przytulas', 'dasz radę|you can do it', 'ok', '<g transform="translate(-6 56) scale(.5)">' + K.g.head({ c: 5, h: 'none' }, 'ok') + '</g>' + heart(24, 26, .9)],
    ['macha', 'cześć albo pa|hi or bye', 'ok', paw(20, 70, -18) + line('M2 50c0-6 3-10 7-12M38 40c4 2 6 6 6 11', 4)]
  ];
  for (const [id, name, mood, over, , hat] of D) M.list.push({ id, name, svg: `<svg viewBox="-10 -30 138 146" class="kapi emo">${`<g>${K.g.head({ c: 0, h: hat || 'none' }, mood)}</g>`.replace('<g>', `<g ${s}>`)}${over}</svg>` });
  M.map = Object.fromEntries(M.list.map(e => [e.id, e])); M.SETS = { all: M.list.map(e => e.id), mini: ['klaszcze', 'smiech', 'wow', 'pytajnik', 'serce', 'kciuk', 'mysli', 'taniec', 'uff', 'macha'] };
  M.ids = set => M.SETS[set] || M.SETS.all;
})();
