(function () {
  const KEY = 'visualboard-items';
  const board = document.getElementById('board');
  const status = document.getElementById('status');
  const QUOTES = [
    '"Svaka dovoljno napredna tehnologija jednaka je magiji." - Arthur C. Clarke',
    '"Tehnologija je riječ koja opisuje nešto što još ne funkcionira." - Douglas Adams',
    '"Najbolji način da predvidiš budućnost je da je izmisliš." - Alan Kay',
    '"Prvo riješi problem, zatim napiši kod." - John Johnson',
    '"Jednostavnost je krajnja sofisticiranost." - Leonardo da Vinci'
  ];

  const OUT = 'stroke="#1b1b1b" stroke-width="4" stroke-linejoin="round"';
  let sunRays = '';
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    sunRays += '<line x1="' + (60 + Math.cos(a) * 36).toFixed(1) + '" y1="' + (60 + Math.sin(a) * 36).toFixed(1) +
      '" x2="' + (60 + Math.cos(a) * 52).toFixed(1) + '" y2="' + (60 + Math.sin(a) * 52).toFixed(1) +
      '" stroke="#1b1b1b" stroke-width="5" stroke-linecap="round"/>';
  }
  const SVGS = [
    sunRays + '<circle cx="60" cy="60" r="27" fill="#f2a900" ' + OUT + '/>',
    '<polygon points="60,10 74,45 111,48 82,71 92,108 60,87 28,108 38,71 9,48 46,45" fill="#e4572e" ' + OUT + '/>',
    '<rect x="12" y="30" width="96" height="62" rx="8" fill="#17bebb" ' + OUT + '/><rect x="26" y="40" width="68" height="24" rx="3" fill="#fffdf5" ' + OUT + '/><circle cx="44" cy="52" r="7" fill="#1b1b1b"/><circle cx="76" cy="52" r="7" fill="#1b1b1b"/><path d="M34 92L42 74H78L86 92Z" fill="#f3e9d2" ' + OUT + '/>',
    '<rect x="18" y="14" width="84" height="62" rx="8" fill="#f3e9d2" ' + OUT + '/><rect x="28" y="24" width="64" height="42" rx="3" fill="#2e4057" ' + OUT + '/><rect x="46" y="82" width="28" height="10" fill="#f3e9d2" ' + OUT + '/><rect x="28" y="92" width="64" height="12" rx="4" fill="#f08cae" ' + OUT + '/>'
  ].map(s => 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="240" height="240">' + s + '</svg>'));

  let items = [], zTop = 1, dirty = false;

  function setStatus(msg, isDirty) {
    status.textContent = msg; status.classList.toggle('dirty', !!isDirty);
  }
  function markDirty() { dirty = true; setStatus('● nesnimljene promjene', true); }

  function rand(min, max) { return Math.floor(min + Math.random() * (max - min)); }
  function newId() { return Date.now() + '-' + Math.random().toString(16).slice(2); }

  function addItem(partial) {
    const w = board.clientWidth, h = board.clientHeight;
    const it = Object.assign({ id: newId(), x: rand(20, Math.max(40, w - 260)), y: rand(24, Math.max(44, h - 220)), z: ++zTop }, partial);
    items.push(it);
    build(it);
    return it;
  }

  function build(it) {
    const el = document.createElement('div');
    el.dataset.id = it.id;
    el.style.left = it.x + 'px'; el.style.top = it.y + 'px'; el.style.zIndex = it.z;
    if (it.z > zTop) zTop = it.z;

    if (it.type === 'img') {
      el.className = 'item pinned-img';
      const img = document.createElement('img'); img.src = it.src; img.alt = 'Slika';
      el.appendChild(img);
    } else {
      el.className = 'item ' + (it.type === 'note' ? 'note ' + it.color : 'quote');
      const grip = document.createElement('div'); grip.className = 'grip'; grip.textContent = '📌';
      const text = document.createElement('div'); text.className = 'text'; text.contentEditable = 'true';
      text.textContent = it.text || '';
      text.addEventListener('input', () => { it.text = text.innerText; markDirty(); });
      el.append(grip, text);
    }

    const del = document.createElement('button');
    del.className = 'delete-btn'; del.title = 'Ukloni'; del.textContent = '×';
    del.addEventListener('click', e => {
      e.stopPropagation();
      items = items.filter(x => x.id !== it.id);
      el.remove(); markDirty();
    });
    el.appendChild(del);

    el.addEventListener('pointerdown', e => {
      if (e.target.closest('.delete-btn')) return;
      if (!(e.target.closest('.grip') || it.type === 'img')) return;
      e.preventDefault();
      it.z = ++zTop; el.style.zIndex = it.z;
      const br = board.getBoundingClientRect();
      const offX = e.clientX - br.left - it.x, offY = e.clientY - br.top - it.y;
      el.setPointerCapture(e.pointerId);
      const move = ev => {
        const b = board.getBoundingClientRect();
        it.x = Math.max(0, Math.min(board.clientWidth - el.offsetWidth, ev.clientX - b.left - offX));
        it.y = Math.max(0, Math.min(board.clientHeight - el.offsetHeight, ev.clientY - b.top - offY));
        el.style.left = it.x + 'px'; el.style.top = it.y + 'px';
      };
      const up = () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', up);
        el.removeEventListener('pointercancel', up);
        markDirty();
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
    });

    board.appendChild(el);
  }

  function addNote() {
    addItem({ type: 'note', color: 'color' + rand(1, 7), text: 'Nova bilješka...' }); markDirty();
  }
  function addSticker() {
    addItem({ type: 'img', src: SVGS[rand(0, SVGS.length)] }); markDirty();
  }
  function addQuote() {
    addItem({ type: 'quote', text: QUOTES[rand(0, QUOTES.length)] }); markDirty();
  }

  const fileInput = document.getElementById('fileInput');
  fileInput.addEventListener('change', () => {
    const f = fileInput.files[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        const k = Math.min(1, 400 / img.width);
        c.width = img.width * k; c.height = img.height * k;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        addItem({ type: 'img', src: c.toDataURL('image/jpeg', 0.8) }); markDirty();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(f);
    fileInput.value = '';
  });

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
      dirty = false; setStatus('✓ snimljeno', false);
    } catch (e) {
      alert('Nema dovoljno prostora u pregledniku. Ukloni neku sliku pa pokušaj ponovo.');
    }
  }

  function clearBoard() {
    if (!confirm('Očistiti cijelu ploču?')) return;
    items = []; board.innerHTML = '';
    localStorage.removeItem(KEY);
    dirty = false; setStatus('ploča očišćena', false);
  }

  function load() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (saved && saved.length) {
      items = saved; items.forEach(build); setStatus('✓ učitano snimljeno', false);
    } else {
      addItem({ type: 'note', color: 'color1', text: 'Dobrodošao na Visual Board! Dvaput klikni u tekst za uređivanje.', x: 30, y: 40 });
      addItem({ type: 'quote', text: QUOTES[0], x: 260, y: 60 });
      addItem({ type: 'img', src: SVGS[0], x: 520, y: 40 });
      dirty = false; setStatus('', false);
    }
  }

  document.getElementById('addNoteBtn').onclick = addNote;
  document.getElementById('addImageBtn').onclick = addSticker;
  document.getElementById('uploadBtn').onclick = () => fileInput.click();
  document.getElementById('addQuoteBtn').onclick = addQuote;
  document.getElementById('saveBtn').onclick = save;
  document.getElementById('clearBtn').onclick = clearBoard;

  Share.init({
    target: '#capture',
    name: 'visual-board',
    title: 'Visual Board - IPI Akademija',
    png: true,
    getSummary: () => 'Visual Board - IPI Akademija\n\n' +
      (items.filter(i => i.text).map(i => ' - ' + i.text.trim()).join('\n') || '(ploča nema tekstualnih elemenata)')
  });

  load();
})();
