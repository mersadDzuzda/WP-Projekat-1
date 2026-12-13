(function () {
  const KEY = 'kanban-tasks';
  const NAMES = { todo: 'To Do', progress: 'In Progress', done: 'Done' };
  const DEFAULTS = [
    { id: 1, text: 'Napraviti Akvarijum stranicu', status: 'todo' },
    { id: 2, text: 'Napisati README dokumentaciju', status: 'todo' },
    { id: 3, text: 'Napraviti PDF izvještaj (3-5 str.)', status: 'todo' },
    { id: 5, text: 'Dovršiti Kanban stranicu', status: 'progress' },
    { id: 6, text: 'Uskladiti stranice s retro temom', status: 'progress' },
    { id: 7, text: 'Napraviti početnu stranicu', status: 'done' },
    { id: 8, text: 'Napraviti Bingo i Kviz', status: 'done' }
  ];

  let tasks = load();
  let dragId = null;

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (Array.isArray(s)) return s;
    } catch (e) {}
    return DEFAULTS.map(t => Object.assign({}, t));
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(tasks)); }

  function render() {
    document.querySelectorAll('.column').forEach(col => {
      const list = col.querySelector('.taskList');
      const items = tasks.filter(t => t.status === col.dataset.status);
      col.querySelector('.count').textContent = items.length;
      list.innerHTML = '';
      if (!items.length) {
        const e = document.createElement('div');
        e.className = 'empty'; e.textContent = 'Nema zadataka';
        list.appendChild(e);
      }
      items.forEach(t => list.appendChild(createTask(t)));
    });
  }

  function createTask(t) {
    const el = document.createElement('div');
    el.className = 'task'; el.draggable = true; el.dataset.id = t.id;
    const span = document.createElement('span'); span.textContent = t.text;
    const del = document.createElement('button');
    del.className = 'del'; del.title = 'Ukloni zadatak'; del.textContent = '×';
    del.addEventListener('click', () => {
      tasks = tasks.filter(x => x.id !== t.id); save(); render();
    });
    el.append(span, del);
    el.addEventListener('dragstart', e => {
      dragId = t.id; el.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', String(t.id));
    });
    el.addEventListener('dragend', () => {
      el.classList.remove('dragging');
      document.querySelectorAll('.taskList').forEach(l => l.classList.remove('over'));
    });
    return el;
  }

  function nextElement(list, y) {
    return [...list.querySelectorAll('.task:not(.dragging)')].find(el => {
      const b = el.getBoundingClientRect();
      return y < b.top + b.height / 2;
    });
  }

  document.querySelectorAll('.column').forEach(col => {
    const list = col.querySelector('.taskList');
    col.addEventListener('dragover', e => { e.preventDefault(); list.classList.add('over'); });
    col.addEventListener('dragleave', e => { if (!col.contains(e.relatedTarget)) list.classList.remove('over'); });
    col.addEventListener('drop', e => {
      e.preventDefault(); list.classList.remove('over');
      const task = tasks.find(t => t.id === dragId); if (!task) return;
      const next = nextElement(list, e.clientY);
      tasks = tasks.filter(t => t.id !== dragId);
      task.status = col.dataset.status;
      if (next) tasks.splice(tasks.findIndex(t => t.id === Number(next.dataset.id)), 0, task);
      else tasks.push(task);
      save(); render();
    });
  });

  // Modali
  const taskModal = document.getElementById('taskModal');
  const clearModal = document.getElementById('clearModal');
  const input = document.getElementById('taskInput');

  function openAdd() { input.value = ''; taskModal.classList.add('open'); setTimeout(() => input.focus(), 0); }
  function closeAdd() { taskModal.classList.remove('open'); }
  function addTask() {
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    tasks.push({ id: Date.now(), text, status: 'todo' });
    save(); render(); closeAdd();
  }

  document.getElementById('addTaskBtn').onclick = openAdd;
  document.getElementById('modalAdd').onclick = addTask;
  document.getElementById('modalCancel').onclick = closeAdd;
  input.addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });

  document.getElementById('clearBoardBtn').onclick = () => clearModal.classList.add('open');
  document.getElementById('clearNo').onclick = () => clearModal.classList.remove('open');
  document.getElementById('clearYes').onclick = () => {
    tasks = []; save(); render(); clearModal.classList.remove('open');
  };

  [taskModal, clearModal].forEach(m => m.addEventListener('click', e => {
    if (e.target === m) m.classList.remove('open');
  }));
  addEventListener('keydown', e => {
    if (e.key === 'Escape') [taskModal, clearModal].forEach(m => m.classList.remove('open'));
  });

  // Snimi kao PNG
  document.getElementById('saveBoardBtn').onclick = () => {
    if (typeof html2canvas === 'undefined') { alert('Biblioteka za snimanje nije učitana (provjeri internet).'); return; }
    html2canvas(document.getElementById('capture'), {
      backgroundColor: getComputedStyle(document.body).backgroundColor, scale: 2
    }).then(canvas => {
      const a = document.createElement('a');
      a.download = 'kanban-ploca.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
    });
  };

  // PDF i mail iz shared.js
  Share.init({
    target: '#capture',
    name: 'kanban',
    title: 'Kanban ploča - IPI Akademija',
    png: false,
    getSummary: () => Object.keys(NAMES).map(s =>
      NAMES[s] + ':\n' + (tasks.filter(t => t.status === s).map(t => ' - ' + t.text).join('\n') || ' (prazno)')
    ).join('\n\n')
  });

  render();
})();
