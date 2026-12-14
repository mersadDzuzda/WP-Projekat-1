(function () {
  const tank = document.getElementById('tank');

  /* ---------- Pijesak: zrnca ---------- */
  const grains = document.getElementById('sandGrains');
  const GR = ['#c9a35a', '#f5dc9b', '#b88a45', '#fff3cf', '#d9b36a'];
  for (let i = 0; i < 70; i++) {
    const g = document.createElement('span');
    const s = 3 + Math.random() * 5;
    g.className = 'grain';
    g.style.width = g.style.height = s + 'px';
    g.style.left = Math.random() * 98 + '%';
    g.style.bottom = Math.random() * 85 + '%';
    g.style.background = GR[Math.floor(Math.random() * GR.length)];
    grains.appendChild(g);
  }

  /* ---------- Pomoćne funkcije za crtanje (SVG) ---------- */
  const S = 'stroke="#10243b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  const grad = (id, a, b) =>
    '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a +
    '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
  const eye = (x, y, r) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" ' + S + '/>' +
    '<circle cx="' + (x + r * 0.25) + '" cy="' + y + '" r="' + (r * 0.55) + '" fill="#10243b"/>' +
    '<circle cx="' + (x + r * 0.4) + '" cy="' + (y - r * 0.3) + '" r="' + (r * 0.2) + '" fill="#fff"/>';
  const gloss = (cx, cy, rx, ry) =>
    '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" opacity=".35"/>';
  const svg = (vb, inner) =>
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + vb[0] + ' ' + vb[1] + '">' + inner + '</svg>';

  function starPoints(cx, cy, R, r) {
    let p = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r : R;
      p.push((cx + Math.cos(a) * rad).toFixed(1) + ',' + (cy + Math.sin(a) * rad).toFixed(1));
    }
    return p.join(' ');
  }
  function spikes(cx, cy, r1, r2) {
    let out = '';
    for (let a = 0; a < 360; a += 24) {
      const t = a * Math.PI / 180, d = 0.12;
      const p = (rad, ang) => (cx + Math.cos(ang) * rad).toFixed(1) + ',' + (cy + Math.sin(ang) * rad).toFixed(1);
      out += '<polygon points="' + p(r1, t - d) + ' ' + p(r2, t) + ' ' + p(r1, t + d) + '" fill="#c46d1f" stroke="#10243b" stroke-width="1.8" stroke-linejoin="round"/>';
    }
    return out;
  }

  /* ---------- Katalog: 6 riba, 3 biljke, 3 dekoracije ---------- */
  const VB_FISH = [120, 80];
  const CATALOG = [
    /* RIBE - POVRŠINA */
    { id: 'leptirica', kind: 'fish', zone: 'povrsina', name: 'Žuta leptirica', w: 10, vb: VB_FISH,
      art: '<defs>' + grad('gYel', '#fff27a', '#ffb300') + '</defs>' +
        '<path d="M30 40 L6 20 Q12 40 6 60 Z" fill="#ffb300" ' + S + '/>' +
        '<path d="M44 16 Q62 0 82 16 Z" fill="#ff9d00" ' + S + '/>' +
        '<path d="M46 66 Q60 80 76 66 Z" fill="#ff9d00" ' + S + '/>' +
        '<path d="M90 37 Q103 41 90 45 Z" fill="#ffb300" ' + S + '/>' +
        '<ellipse cx="60" cy="40" rx="32" ry="27" fill="url(#gYel)" ' + S + '/>' +
        '<path d="M75 19 Q82 40 75 61" fill="none" stroke="#10243b" stroke-width="6"/>' +
        '<path d="M60 46 Q52 59 66 58 Z" fill="#ffb300" ' + S + '/>' +
        eye(85, 33, 4.5) + gloss(50, 25, 16, 6) },
    { id: 'kirurg', kind: 'fish', zone: 'povrsina', name: 'Plavi kirurg', w: 12, vb: VB_FISH,
      art: '<defs>' + grad('gBlue', '#5aa2ff', '#0a3fb8') + '</defs>' +
        '<path d="M28 40 L4 18 Q12 40 4 62 Z" fill="#ffd23f" ' + S + '/>' +
        '<path d="M38 18 Q60 2 86 20 Z" fill="#0b2a7a" ' + S + '/>' +
        '<path d="M42 64 Q62 80 84 62 Z" fill="#0b2a7a" ' + S + '/>' +
        '<path d="M92 37 Q101 40 92 44 Z" fill="#0b2a7a" ' + S + '/>' +
        '<ellipse cx="60" cy="40" rx="34" ry="26" fill="url(#gBlue)" ' + S + '/>' +
        '<path d="M38 36 Q52 18 76 30 Q66 36 58 52 Q44 50 38 36 Z" fill="#081a52" opacity=".9"/>' +
        eye(82, 33, 5) + gloss(50, 24, 18, 6) },
    /* RIBE - SREDINA */
    { id: 'klaun', kind: 'fish', zone: 'sredina', name: 'Klaun riba', w: 13, vb: VB_FISH,
      art: '<defs>' + grad('gOr', '#ffb04a', '#f0560c') +
        '<clipPath id="cClown"><ellipse cx="60" cy="40" rx="36" ry="23"/></clipPath></defs>' +
        '<path d="M26 40 L6 18 Q14 40 6 62 Z" fill="#f0560c" ' + S + '/>' +
        '<path d="M40 18 Q58 2 80 18 Z" fill="#f0560c" ' + S + '/>' +
        '<path d="M46 62 Q60 76 74 62 Z" fill="#f0560c" ' + S + '/>' +
        '<ellipse cx="60" cy="40" rx="36" ry="23" fill="url(#gOr)"/>' +
        '<g clip-path="url(#cClown)" fill="none">' +
        '<path d="M72 14 Q79 40 72 66" stroke="#10243b" stroke-width="13"/><path d="M72 14 Q79 40 72 66" stroke="#fff" stroke-width="8"/>' +
        '<path d="M46 16 Q53 40 46 64" stroke="#10243b" stroke-width="13"/><path d="M46 16 Q53 40 46 64" stroke="#fff" stroke-width="8"/>' +
        '</g>' +
        '<ellipse cx="60" cy="40" rx="36" ry="23" fill="none" ' + S + '/>' +
        '<path d="M64 48 Q56 60 70 58 Z" fill="#f0560c" ' + S + '/>' +
        eye(86, 35, 4.5) + gloss(60, 28, 18, 5) },
    { id: 'zebrasta', kind: 'fish', zone: 'sredina', name: 'Zebrasta riba', w: 11, vb: VB_FISH,
      art: '<defs><clipPath id="cBanner"><ellipse cx="58" cy="42" rx="27" ry="30"/></clipPath></defs>' +
        '<path d="M32 42 L12 28 Q18 42 12 56 Z" fill="#10243b" ' + S + '/>' +
        '<path d="M48 15 Q36 3 12 7 Q34 11 46 22 Z" fill="#fffbe6" ' + S + '/>' +
        '<path d="M82 38 L99 41 L82 47 Z" fill="#ffd23f" ' + S + '/>' +
        '<ellipse cx="58" cy="42" rx="27" ry="30" fill="#fffbe6"/>' +
        '<g clip-path="url(#cBanner)">' +
        '<rect x="36" y="8" width="9" height="68" fill="#10243b"/>' +
        '<rect x="54" y="8" width="9" height="68" fill="#10243b"/>' +
        '<rect x="72" y="8" width="16" height="68" fill="#ffd23f"/></g>' +
        '<ellipse cx="58" cy="42" rx="27" ry="30" fill="none" ' + S + '/>' +
        eye(73, 31, 4.5) + gloss(50, 24, 12, 5) },
    /* RIBE - DNO */
    { id: 'andjeo', kind: 'fish', zone: 'dno', name: 'Zeleni anđeo', w: 12, vb: VB_FISH,
      art: '<defs>' + grad('gGreen', '#a6f06b', '#2f9c3a') + '</defs>' +
        '<path d="M30 40 L8 22 Q14 40 8 58 Z" fill="#ffcf3f" ' + S + '/>' +
        '<path d="M42 18 Q62 4 84 20 Z" fill="#ffcf3f" ' + S + '/>' +
        '<path d="M46 62 Q62 78 82 62 Z" fill="#ffcf3f" ' + S + '/>' +
        '<ellipse cx="60" cy="40" rx="33" ry="25" fill="url(#gGreen)" ' + S + '/>' +
        '<path d="M34 48 Q60 70 90 46 Q72 62 34 48 Z" fill="#fff08a" opacity=".85"/>' +
        '<path d="M52 16 Q60 40 52 64" fill="none" stroke="#1d6b2a" stroke-width="3" opacity=".7"/>' +
        '<path d="M66 15 Q74 40 66 65" fill="none" stroke="#1d6b2a" stroke-width="3" opacity=".7"/>' +
        '<path d="M93 41 Q89 45 86 44" fill="none" ' + S + '/>' +
        eye(82, 33, 5) + gloss(50, 24, 16, 5) },
    { id: 'napuhaca', kind: 'fish', zone: 'dno', name: 'Napuhača', w: 10, vb: VB_FISH,
      art: '<defs>' + grad('gPuff', '#ffe29a', '#e8892f') + '</defs>' +
        spikes(60, 42, 28, 37) +
        '<path d="M32 44 L12 34 Q16 46 12 58 Z" fill="#e8892f" ' + S + '/>' +
        '<circle cx="60" cy="42" r="30" fill="url(#gPuff)" ' + S + '/>' +
        '<ellipse cx="60" cy="58" rx="22" ry="12" fill="#fff6dc" opacity=".8"/>' +
        '<g fill="#8a4a16" opacity=".6"><circle cx="46" cy="32" r="3"/><circle cx="58" cy="26" r="3"/><circle cx="70" cy="34" r="3"/><circle cx="52" cy="44" r="2.5"/><circle cx="66" cy="46" r="2.5"/></g>' +
        '<path d="M62 50 Q52 62 66 62 Z" fill="#ffcf7a" ' + S + '/>' +
        '<path d="M88 48 Q93 50 88 54" fill="none" ' + S + '/>' +
        eye(77, 36, 6) + gloss(50, 26, 14, 5) },
    /* BILJKE */
    { id: 'trava', kind: 'plant', name: 'Morska trava', w: 9, vb: [100, 120],
      art: '<path d="M20 118 Q14 70 28 22 Q30 70 36 118 Z" fill="#3fb34f" ' + S + '/>' +
        '<path d="M36 118 Q34 60 54 8 Q56 64 54 118 Z" fill="#5fd35f" ' + S + '/>' +
        '<path d="M52 118 Q58 70 80 30 Q76 80 70 118 Z" fill="#2f9c3a" ' + S + '/>' +
        '<path d="M66 118 Q76 84 94 66 Q88 96 84 118 Z" fill="#4cc356" ' + S + '/>' },
    { id: 'alga', kind: 'plant', name: 'Alga', w: 7, vb: [80, 140],
      art: '<defs>' + grad('gKelp', '#4ee0c0', '#1c8f78') + '</defs>' +
        '<path d="M36 138 C20 110 52 96 36 70 C20 44 52 30 40 6 C56 28 64 46 52 70 C40 96 68 110 48 138 Z" fill="url(#gKelp)" ' + S + '/>' +
        '<path d="M42 134 C30 108 56 94 42 70 C30 46 54 32 43 12" fill="none" stroke="#0f5f50" stroke-width="2" opacity=".6"/>' +
        '<path d="M14 138 C6 118 24 110 16 92 C10 78 22 70 18 58 C28 72 30 84 24 96 C18 110 30 122 24 138 Z" fill="#35c9a8" ' + S + '/>' },
    { id: 'koral', kind: 'plant', name: 'Koral', w: 10, vb: [100, 110],
      art: '<path d="M30 108 Q50 94 70 108 Z" fill="#e0557a" ' + S + '/>' +
        '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M50 104 L50 58 M50 82 Q30 72 26 42 M50 72 Q70 62 76 32 M50 58 Q48 40 52 14 M26 42 Q20 32 16 24" stroke="#10243b" stroke-width="15"/>' +
        '<path d="M50 104 L50 58 M50 82 Q30 72 26 42 M50 72 Q70 62 76 32 M50 58 Q48 40 52 14 M26 42 Q20 32 16 24" stroke="#ff6f91" stroke-width="9"/>' +
        '<path d="M50 100 L50 62 M52 54 Q50 40 53 20" stroke="#ffb3c6" stroke-width="3" opacity=".8"/></g>' },
    /* DEKORACIJE */
    { id: 'skoljka', kind: 'decor', name: 'Školjka', w: 8, vb: [100, 90],
      art: '<defs>' + grad('gShell', '#ffd6e0', '#f08cae') + '</defs>' +
        '<path d="M38 82 L62 82 L58 89 L42 89 Z" fill="#f4a6bb" ' + S + '/>' +
        '<path d="M50 82 L12 50 Q10 20 50 10 Q90 20 88 50 Z" fill="url(#gShell)" ' + S + '/>' +
        '<g stroke="#c9667f" stroke-width="2" stroke-linecap="round" fill="none"><path d="M50 80 L20 40"/><path d="M50 80 L32 24"/><path d="M50 80 L50 14"/><path d="M50 80 L68 24"/><path d="M50 80 L80 40"/></g>' },
    { id: 'zvijezda', kind: 'decor', name: 'Morska zvijezda', w: 7, vb: [100, 100],
      art: '<polygon points="' + starPoints(50, 54, 46, 21) + '" fill="#ff8a3d" stroke="#10243b" stroke-width="3" stroke-linejoin="round"/>' +
        '<g fill="#ffd2a1"><circle cx="50" cy="26" r="3"/><circle cx="50" cy="42" r="3"/><circle cx="24" cy="46" r="3"/><circle cx="76" cy="46" r="3"/><circle cx="36" cy="76" r="3"/><circle cx="64" cy="76" r="3"/><circle cx="50" cy="56" r="4"/></g>' },
    { id: 'kamenje', kind: 'decor', name: 'Kamenje', w: 11, vb: [120, 70],
      art: '<path d="M6 66 Q4 40 28 34 Q50 30 56 66 Z" fill="#8b97a6" ' + S + '/>' +
        '<path d="M44 66 Q42 28 72 24 Q100 26 104 66 Z" fill="#aab4c2" ' + S + '/>' +
        '<path d="M86 66 Q88 44 106 44 Q120 48 116 66 Z" fill="#75808f" ' + S + '/>' +
        '<ellipse cx="26" cy="44" rx="10" ry="4" fill="#fff" opacity=".3"/><ellipse cx="68" cy="36" rx="14" ry="5" fill="#fff" opacity=".3"/>' }
  ];
  CATALOG.forEach(c => { c.svg = svg(c.vb, c.art); });

  /* ---------- Buttoni (Windows XP stil) ---------- */
  const GRID = { povrsina: 'gridPovrsina', sredina: 'gridSredina', dno: 'gridDno' };

  function makeButton(c) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'xp-btn ' + (c.kind === 'fish' ? 'fish' : '');
    b.title = 'Dodaj: ' + c.name;
    b.innerHTML = c.svg + '<span>' + c.name + '</span>';
    b.addEventListener('click', () => addItem(c.id));
    return b;
  }

  CATALOG.forEach(c => {
    let host;
    if (c.kind === 'fish') host = document.getElementById(GRID[c.zone]);
    else host = document.getElementById(c.kind === 'plant' ? 'gridPlants' : 'gridDecor');
    host.appendChild(makeButton(c));
  });

  /* ---------- Elementi: dodavanje, odabir, uklanjanje, pamćenje ---------- */
  const ZONE_TOP = { povrsina: [8, 22], sredina: [36, 52], dno: [60, 70] };
  const AR = 16 / 9;
  const STATE_KEY = 'akvarijum-stanje';
  const items = [];
  let uid = 0, selected = null;
  const rand = (a, b) => a + Math.random() * (b - a);
  const removeBtn = document.getElementById('removeBtn');
  const clearBtn = document.getElementById('clearBtn');

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(items.map(i => ({
        type: i.type, x: +i.x.toFixed(2), y: +i.y.toFixed(2), homeY: +i.homeY.toFixed(2)
      }))));
    } catch (e) {}
  }

  function select(it) {
    if (selected) selected.el.classList.remove('selected');
    selected = it || null;
    if (selected) selected.el.classList.add('selected');
    removeBtn.disabled = !selected;
  }

  function removeItem(it) {
    const k = items.indexOf(it);
    if (k >= 0) items.splice(k, 1);
    if (selected === it) select(null);
    it.el.remove();
    saveState();
  }

  function clearAll() {
    if (!items.length && !worms.length) return;
    if (!confirm('Ukloniti sve elemente iz akvarijuma?')) return;
    items.slice().forEach(it => it.el.remove());
    items.length = 0;
    select(null);
    worms.splice(0).forEach(w => w.el.remove());
    saveState();
  }

  function addItem(id, pos) {
    const c = CATALOG.find(x => x.id === id);
    const h = c.w * (c.vb[1] / c.vb[0]) * AR;
    let x, y, homeY;
    if (pos) {
      x = pos.x; y = pos.y; homeY = pos.homeY != null ? pos.homeY : pos.y;
    } else {
      x = rand(3, 97 - c.w);
      if (c.kind === 'fish') {
        y = rand(ZONE_TOP[c.zone][0], ZONE_TOP[c.zone][1]);
      } else {
        const bottom = (c.kind === 'plant' ? 93 : 95.5) + rand(-1.5, 1.5);
        y = bottom - h;
      }
      homeY = y;
    }
    const el = document.createElement('div');
    el.className = 'aq-item ' + c.kind;
    el.dataset.uid = ++uid;
    el.dataset.type = c.id;
    el.title = c.name + ' (klik: označi, dvoklik: ukloni)';
    el.style.left = x + '%';
    el.style.top = y + '%';
    el.style.width = c.w + '%';
    el.innerHTML = c.svg;
    tank.appendChild(el);

if (c.kind === 'fish') {
      el.classList.add('floating');
      el.style.animationDuration = rand(3, 5.5) + 's';
      el.style.animationDelay = (-rand(0, 5)) + 's';
    }
    const it = { uid: uid, type: c.id, kind: c.kind, w: c.w, h: h, x: x, y: y, homeY: homeY, speed: rand(0.12, 0.19), el: el };
    el.addEventListener('click', e => { e.stopPropagation(); select(it); });
    el.addEventListener('dblclick', e => { e.preventDefault(); removeItem(it); });
       
    items.push(it);
    if (!pos) saveState();
    return it;
  }

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STATE_KEY) || 'null');
      if (Array.isArray(s)) s.forEach(o => { if (CATALOG.some(c => c.id === o.type)) addItem(o.type, o); });
    } catch (e) {}
  }

  removeBtn.addEventListener('click', () => { if (selected) removeItem(selected); });
  clearBtn.addEventListener('click', clearAll);
  tank.addEventListener('click', () => select(null));
  addEventListener('keydown', e => {
    if ((e.key === 'Delete' || e.key === 'Backspace') && selected) { e.preventDefault(); removeItem(selected); }
  });
  addEventListener('pagehide', saveState);

  /* ---------- Prekidač svjetla ---------- */
  const powerBtn = document.getElementById('powerBtn');
  const LIGHT_KEY = 'akvarijum-svjetlo';

  function setLight(on) {
    tank.classList.toggle('off', !on);
    powerBtn.classList.toggle('off', !on);
    powerBtn.setAttribute('aria-pressed', String(on));
    localStorage.setItem(LIGHT_KEY, on ? 'on' : 'off');
  }
  powerBtn.addEventListener('click', () => setLight(tank.classList.contains('off')));
  setLight(localStorage.getItem(LIGHT_KEY) !== 'off');

  /* ---------- Voda: čista / prljava ---------- */
  const waterBtn = document.getElementById('waterBtn');
  const WATER_KEY = 'akvarijum-voda';

  function setWater(dirty) {
    tank.classList.toggle('dirty', dirty);
    waterBtn.classList.toggle('active', dirty);
    waterBtn.setAttribute('aria-pressed', String(dirty));
    localStorage.setItem(WATER_KEY, dirty ? 'dirty' : 'clean');
  }
  waterBtn.addEventListener('click', () => setWater(!tank.classList.contains('dirty')));
  setWater(localStorage.getItem(WATER_KEY) === 'dirty');

  /* ---------- Hranjenje: crvići ---------- */
  const feedBtn = document.getElementById('feedBtn');
  const WORM_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 16">' +
    '<path d="M4 10 Q9 2 14 10 T24 10 T32 10" fill="none" stroke="#10243b" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M4 10 Q9 2 14 10 T24 10 T32 10" fill="none" stroke="#d62d31" stroke-width="4.5" stroke-linecap="round"/>' +
    '<path d="M6 8.5 Q9 5 12 8.5 T20 8.5 T28 8.5" fill="none" stroke="#ff8a8a" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>' +
    '<circle cx="33" cy="10" r="3.2" fill="#8f1519" stroke="#10243b" stroke-width="1.6"/></svg>';
  const worms = [];
  let running = false, last = 0;

  function placeWorm(w) { w.el.style.left = w.x + '%'; w.el.style.top = w.y + '%'; }

  function dropWorms(n) {
    n = Math.min(n, 24 - worms.length);
    for (let i = 0; i < n; i++) {
      const el = document.createElement('div');
      el.className = 'worm';
      el.style.width = '3%';
      el.innerHTML = WORM_SVG;
      el.firstElementChild.style.animationDelay = (-Math.random() * 0.45) + 's';
      tank.appendChild(el);
      const w = { el: el, x: rand(5, 92), y: -3 - Math.random() * 6, restY: rand(82, 90), speed: rand(7, 12), phase: Math.random() * 6 };
      worms.push(w);
      placeWorm(w);
    }
    startLoop();
  }

  function eatWorm(w, fish) {
    const k = worms.indexOf(w);
    if (k >= 0) worms.splice(k, 1);
    w.el.remove();
    fish.el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 240 });
  }

  function frame(t) {
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    const tw = tank.clientWidth, th = tank.clientHeight;
    let busy = false;

    worms.forEach(w => {
      if (w.y < w.restY) {
        w.y = Math.min(w.restY, w.y + w.speed * dt);
        w.x += Math.sin(t / 400 + w.phase) * 0.04;
        placeWorm(w);
        busy = true;
      }
    });

    items.forEach(it => {
      if (it.kind !== 'fish') return;
      const cx = (it.x + it.w / 2) / 100 * tw, cy = (it.y + it.h / 2) / 100 * th;
      let best = null, bd = Infinity, bx = 0, by = 0;
      worms.forEach(w => {
        const wx = (w.x + 1.5) / 100 * tw, wy = (w.y + 1) / 100 * th;
        const d = Math.hypot(wx - cx, wy - cy);
        if (d < bd) { bd = d; best = w; bx = wx; by = wy; }
      });

      if (best) {
        busy = true;
        if (bd < 0.035 * tw) {
          eatWorm(best, it);
        } else {
          const step = Math.min(bd, it.speed * tw * dt);
          const nx = cx + (bx - cx) / bd * step, ny = cy + (by - cy) / bd * step;
          if (Math.abs(bx - cx) > 2) it.el.firstElementChild.style.transform = bx < cx ? 'scaleX(-1)' : '';
          it.x = Math.max(0, Math.min(100 - it.w, nx / tw * 100 - it.w / 2));
          it.y = Math.max(0, Math.min(88 - it.h / 2, ny / th * 100 - it.h / 2));
        }
      } else if (Math.abs(it.y - it.homeY) > 0.2) {
        busy = true;
        it.y += Math.sign(it.homeY - it.y) * Math.min(4 * dt, Math.abs(it.homeY - it.y));
      }
      it.el.style.left = it.x + '%';
      it.el.style.top = it.y + '%';
    });

    if (busy || worms.length) requestAnimationFrame(frame); else { running = false; saveState(); }
  }

  function startLoop() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }

  feedBtn.addEventListener('click', () => dropWorms(6));

  /* ---------- Učitavanje snimljenog akvarijuma ---------- */
  loadState();
  select(null);

    /* ---------- Pumpa: mjehurići ---------- */
  const pumpBtn = document.getElementById('pumpBtn');
  const PUMP_KEY = 'akvarijum-pumpa';
  let pumpTimer = null;

  function spawnBubble() {
    if (tank.querySelectorAll('.bubble').length > 45) return;
    const b = document.createElement('div');
    b.className = 'bubble';
    b.style.width = rand(0.7, 1.7) + '%';
    b.style.left = rand(89, 92.5) + '%';
    b.style.top = '86%';
    tank.appendChild(b);
    const sway = rand(6, 16) * (Math.random() < 0.5 ? -1 : 1);
    const anim = b.animate([
      { top: '86%', transform: 'translateX(0)', opacity: 0.95 },
      { top: '45%', transform: 'translateX(' + sway + 'px)', opacity: 0.85, offset: 0.5 },
      { top: '2%', transform: 'translateX(' + (-sway * 0.7) + 'px)', opacity: 0.15 }
    ], { duration: rand(3200, 5800), easing: 'ease-in' });
    anim.onfinish = () => b.remove();
  }

  function setPump(on) {
    pumpBtn.classList.toggle('active', on);
    pumpBtn.setAttribute('aria-pressed', String(on));
    clearInterval(pumpTimer);
    pumpTimer = null;
    if (on) {
      spawnBubble();
      pumpTimer = setInterval(spawnBubble, 260);
    }
    localStorage.setItem(PUMP_KEY, on ? 'on' : 'off');
  }
  pumpBtn.addEventListener('click', () => setPump(!pumpTimer));
  setPump(localStorage.getItem(PUMP_KEY) === 'on');
  

    /* ---------- Patrikova kuća ---------- */
   /* ---------- Patrikova kuća ---------- */
  const house = document.getElementById('patrickHouse');
  const HOUSE_KEY = 'akvarijum-patrik';
  let houseTimer = null;

  const patrickAudio = new Audio('../assets/sounds/patrik.mp3');
  patrickAudio.volume = 0.6;

  function patrickSound() {
    patrickAudio.currentTime = 0;
    patrickAudio.play().catch(() => {});
  }

  function setHouse(open) {
    house.classList.toggle('open', open);
    house.setAttribute('aria-expanded', String(open));
    localStorage.setItem(HOUSE_KEY, open ? 'open' : 'closed');
  }

  function toggleHouse(e) {
    e.stopPropagation();
    const open = !house.classList.contains('open');
    setHouse(open);
    clearTimeout(houseTimer);
    if (open) houseTimer = setTimeout(patrickSound, 450);
  }

  house.addEventListener('click', toggleHouse);
  house.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleHouse(e); }
  });
  setHouse(localStorage.getItem(HOUSE_KEY) === 'open');



  /* ---------- PDF, PNG i mail (shared.js) ---------- */
  Share.init({
    target: '#capture',
    name: 'akvarijum',
    title: 'Akvarijum - IPI Akademija',
    png: true,
    getSummary: () => {
      const names = items.map(i => CATALOG.find(c => c.id === i.type).name);
      return 'Akvarijum - IPI Akademija\nVoda: ' + (tank.classList.contains('dirty') ? 'prljava' : 'čista') +
        '\n\nElementi u akvariju (' + names.length + '):\n' +
        (names.length ? names.map(n => ' - ' + n).join('\n') : ' (prazan akvarij)');
    }
  });
})();
