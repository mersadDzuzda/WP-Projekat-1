(function () {
  const KEY = 'bingo-state';
  const POOL = [
    'Putovao je van zemlje', 'Leti avionom', 'Ima više od troje braće i sestara', 'Ima pet kućnih ljubimaca',
    'Voli jesti kisele krastavce', 'Igra košarku', 'Voli Disneyeve crtane filmove', 'Voli crtati',
    'Voli HTML', 'Zna roniti', 'Omiljena boja je narandžasta', 'Ne voli plažu',
    'Dobar je u matematici', 'Nema kućne ljubimce', 'Ne voli čokoladu', 'Boji se pauka',
    'Voli peći kolače', 'Svira instrument', 'Alergičan je na mačke ili pse', 'Slavi rođendan u oktobru',
    'Voli jesti sir', 'Igra online igre', 'Ne voli pizzu', 'Voli pjevati',
    'Govori tri jezika', 'Voli planinarenje', 'Prati Formulu 1', 'Ustaje prije 6 sati',
    'Voli kuhati', 'Ima bicikl'
  ];
  const FREE = 12;
  const table = document.getElementById('bingoTable');
  const win = document.getElementById('win');
  let state = JSON.parse(localStorage.getItem(KEY) || 'null');

  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  function newBoard() {
    const cells = shuffle(POOL).slice(0, 24);
    cells.splice(FREE, 0, 'SLOBODAN PROSTOR');
    state = { cells, marked: [FREE] };
    save(); render();
  }

  function resetMarks() { state.marked = [FREE]; save(); render(); }

  function lines() {
    const L = [];
    for (let i = 0; i < 5; i++) {
      L.push([0, 1, 2, 3, 4].map(c => i * 5 + c));
      L.push([0, 1, 2, 3, 4].map(r => r * 5 + i));
    }
    L.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
    return L;
  }

  function countLines() {
    return lines().filter(l => l.every(i => state.marked.includes(i))).length;
  }

  function showWin() {
    win.hidden = false;
    requestAnimationFrame(() => win.classList.add('show'));
    setTimeout(() => win.classList.remove('show'), 2200);
  }

  function render() {
    table.innerHTML = '';
    const winning = new Set();
    lines().forEach(l => {
      if (l.every(i => state.marked.includes(i))) l.forEach(i => winning.add(i));
    });
    for (let r = 0; r < 5; r++) {
      const tr = document.createElement('tr');
      for (let c = 0; c < 5; c++) {
        const i = r * 5 + c, td = document.createElement('td');
        td.textContent = state.cells[i];
        if (i === FREE) td.classList.add('free');
        if (state.marked.includes(i)) td.classList.add('marked');
        if (winning.has(i)) td.classList.add('line');
        td.onclick = () => toggle(i);
        tr.appendChild(td);
      }
      table.appendChild(tr);
    }
    document.getElementById('markedCount').textContent = state.marked.length;
  }

  function toggle(i) {
    if (i === FREE) return;
    const before = countLines();
    const k = state.marked.indexOf(i);
    if (k >= 0) state.marked.splice(k, 1); else state.marked.push(i);
    save();
    render();
    if (countLines() > before) showWin();
  }

  const btn = (t, fn) => {
    const b = document.createElement('button');
    b.className = 'btn'; b.textContent = t; b.onclick = fn; return b;
  };

  Share.init({
    target: '#contentToConvert',
    name: 'Bingo',
    title: 'Bingo - IPI Akademija',
    extra: [btn('Nova tabla', newBoard), btn('Očisti oznake', resetMarks)],
    getSummary: () => 'Moj Bingo (' + state.marked.length + '/25 označeno):\n' +
      state.marked.map(i => ' - ' + state.cells[i]).join('\n')
  });

  if (!state || !state.cells || state.cells.length !== 25) newBoard(); else render();
})();