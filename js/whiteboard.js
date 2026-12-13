(function () {
  const cv = document.getElementById('board');
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  const wrap = document.getElementById('capture');
  const PAPER = '#fffdf5', KEY = 'whiteboard-img';
  const COLORS = ['#1b1b1b', '#e4572e', '#f2a900', '#17bebb', '#2e4057', '#7a9e3a', '#f08cae', '#7b4b94'];

  let tool = 'pen', color = COLORS[0], size = 4;
  let drawing = false, sx = 0, sy = 0, snap = null, undo = [], redo = [];

  function fillPaper() { ctx.fillStyle = PAPER; ctx.fillRect(0, 0, cv.width, cv.height); }

  function pos(e) {
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height };
  }

  function persist() { try { localStorage.setItem(KEY, cv.toDataURL('image/png')); } catch (e) {} }

  function pushUndo() {
    undo.push(ctx.getImageData(0, 0, cv.width, cv.height));
    if (undo.length > 20) undo.shift();
    redo = [];
    updateBtns();
  }

  function updateBtns() {
    document.getElementById('undoBtn').disabled = !undo.length;
    document.getElementById('redoBtn').disabled = !redo.length;
  }

  function doUndo() {
    if (!undo.length) return;
    redo.push(ctx.getImageData(0, 0, cv.width, cv.height));
    ctx.putImageData(undo.pop(), 0, 0);
    updateBtns(); persist();
  }

  function doRedo() {
    if (!redo.length) return;
    undo.push(ctx.getImageData(0, 0, cv.width, cv.height));
    ctx.putImageData(redo.pop(), 0, 0);
    updateBtns(); persist();
  }

  function setStyle() {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = tool === 'eraser' ? size * 3 : size;
    ctx.strokeStyle = tool === 'eraser' ? PAPER : color;
  }

  function drawShape(x, y) {
    ctx.beginPath();
    if (tool === 'line') { ctx.moveTo(sx, sy); ctx.lineTo(x, y); }
    else if (tool === 'rect') { ctx.rect(sx, sy, x - sx, y - sy); }
    else if (tool === 'ellipse') {
      ctx.ellipse((sx + x) / 2, (sy + y) / 2, Math.abs(x - sx) / 2, Math.abs(y - sy) / 2, 0, 0, Math.PI * 2);
    }
    ctx.stroke();
  }

  function startText(e, p) {
    const old = wrap.querySelector('.text-input'); if (old) old.blur();
    const fs = size * 3 + 14;
    const input = document.createElement('input');
    input.className = 'text-input'; input.type = 'text';
    const wr = wrap.getBoundingClientRect();
    input.style.left = (e.clientX - wr.left) + 'px';
    input.style.top = (e.clientY - wr.top) + 'px';
    input.style.fontSize = (fs * wr.width / cv.width) + 'px';
    input.style.color = color;
    wrap.appendChild(input);
    setTimeout(() => input.focus(), 0);
    let done = false;
    function commit(save) {
      if (done) return; done = true;
      const v = input.value.trim();
      input.remove();
      if (save && v) {
        pushUndo();
        ctx.fillStyle = color;
        ctx.font = 'bold ' + fs + 'px "Courier New", monospace';
        ctx.textBaseline = 'top';
        ctx.fillText(v, p.x, p.y);
        persist();
      }
    }
    input.addEventListener('keydown', ev => {
      if (ev.key === 'Enter') commit(true);
      if (ev.key === 'Escape') commit(false);
    });
    input.addEventListener('blur', () => commit(true));
  }

  cv.addEventListener('pointerdown', e => {
    const p = pos(e);
    if (tool === 'text') { e.preventDefault(); startText(e, p); return; }
    pushUndo();
    drawing = true; sx = p.x; sy = p.y;
    snap = ctx.getImageData(0, 0, cv.width, cv.height);
    cv.setPointerCapture(e.pointerId);
    setStyle();
    if (tool === 'pen' || tool === 'eraser') {
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 0.01, p.y); ctx.stroke();
    }
  });

  cv.addEventListener('pointermove', e => {
    if (!drawing) return;
    const p = pos(e);
    if (tool === 'pen' || tool === 'eraser') { ctx.lineTo(p.x, p.y); ctx.stroke(); }
    else { ctx.putImageData(snap, 0, 0); setStyle(); drawShape(p.x, p.y); }
  });

  function end() { if (!drawing) return; drawing = false; snap = null; persist(); }
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointercancel', end);

  // Kursori u obliku olovke i gumice
  const svgCur = (svg, x, y) => 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") ' + x + ' ' + y + ', crosshair';
  const PENCIL = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">' +
    '<path d="M3 29L5 21L22 4L28 10L11 27Z" fill="#f2a900" stroke="#1b1b1b" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<path d="M3 29L5 21L11 27Z" fill="#f3e0b5" stroke="#1b1b1b" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<path d="M3 29L4.2 25L7 27.8Z" fill="#1b1b1b"/>' +
    '<path d="M22 4L25 1L31 7L28 10Z" fill="#f08cae" stroke="#1b1b1b" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const ERASER = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">' +
    '<g transform="rotate(-45 16 16)">' +
    '<rect x="3" y="9" width="26" height="14" rx="2" fill="#17bebb" stroke="#1b1b1b" stroke-width="1.6"/>' +
    '<rect x="3" y="9" width="12" height="14" rx="2" fill="#f08cae" stroke="#1b1b1b" stroke-width="1.6"/></g></svg>';
  const CURSORS = { pen: svgCur(PENCIL, 3, 29), eraser: svgCur(ERASER, 6, 26), text: 'text' };
  const setCursor = () => { cv.style.cursor = CURSORS[tool] || 'crosshair'; };

  // Alati
  document.querySelectorAll('.tool').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.tool').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); tool = b.dataset.tool;
    setCursor();
  }));

  // Boje
  const cg = document.getElementById('colorGroup');
  function selectSwatch(el) {
    cg.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    el.classList.add('active');
  }
  COLORS.forEach((c, i) => {
    const s = document.createElement('button');
    s.className = 'swatch' + (i === 0 ? ' active' : ''); s.style.background = c; s.title = c;
    s.onclick = () => { color = c; selectSwatch(s); if (tool === 'eraser') document.querySelector('[data-tool="pen"]').click(); };
    cg.appendChild(s);
  });
  const custom = document.createElement('input');
  custom.type = 'color'; custom.className = 'swatch'; custom.value = '#ff0000'; custom.title = 'Vlastita boja';
  custom.oninput = () => { color = custom.value; selectSwatch(custom); };
  cg.appendChild(custom);

  // Debljina
  const sz = document.getElementById('size'), szv = document.getElementById('sizeVal');
  sz.oninput = () => { size = +sz.value; szv.textContent = size; };

  // Dugmad
  document.getElementById('undoBtn').onclick = doUndo;
  document.getElementById('redoBtn').onclick = doRedo;
  document.getElementById('clearBtn').onclick = () => {
    if (!confirm('Obrisati cijelu tablu?')) return;
    pushUndo(); fillPaper(); persist();
  };
  addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || e.target.tagName === 'INPUT') return;
    if (e.key.toLowerCase() === 'z') { e.preventDefault(); doUndo(); }
    if (e.key.toLowerCase() === 'y') { e.preventDefault(); doRedo(); }
  });

  Share.init({
    target: '#capture',
    name: 'whiteboard',
    title: 'Whiteboard - IPI Akademija',
    png: true,
    getSummary: () => 'Whiteboard - IPI Akademija\n(Priloži crtež nakon što ga snimiš kao PNG ili PDF.)'
  });

  fillPaper();
  const saved = localStorage.getItem(KEY);
  if (saved) {
    const img = new Image();
    img.onload = () => ctx.drawImage(img, 0, 0, cv.width, cv.height);
    img.src = saved;
  }
  setCursor();
  updateBtns();
})();