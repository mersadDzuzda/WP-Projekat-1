const Share = (() => {
  const saved = localStorage.getItem('theme');
  document.documentElement.dataset.theme =
    saved || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  let opts = {};

  function capture(el) {
    return html2canvas(el, {
      backgroundColor: getComputedStyle(document.body).backgroundColor,
      scale: 2,
      useCORS: true
    });
  }

  function download(href, filename) {
    const a = document.createElement('a');
    a.href = href; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
  }

  async function withBusy(btn, fn) {
    const old = btn.textContent;
    btn.disabled = true; btn.textContent = 'Radim...';
    try { await fn(); }
    catch (e) { console.error(e); alert('Došlo je do greške pri snimanju.'); }
    finally { btn.disabled = false; btn.textContent = old; }
  }

  async function savePNG(el, name) {
    const canvas = await capture(el);
    download(canvas.toDataURL('image/png'), name + '.png');
  }

  async function savePDF(el, name) {
    const canvas = await capture(el);
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: canvas.width > canvas.height ? 'l' : 'p',
      unit: 'pt', format: 'a4'
    });
    const pw = pdf.internal.pageSize.getWidth(), ph = pdf.internal.pageSize.getHeight(), m = 24;
    const r = Math.min((pw - 2 * m) / canvas.width, (ph - 2 * m) / canvas.height);
    const w = canvas.width * r, h = canvas.height * r;
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', (pw - w) / 2, (ph - h) / 2, w, h);
    pdf.save(name + '.pdf');
  }

  function buildModal() {
    const bg = document.createElement('div');
    bg.className = 'modal-bg';
    bg.id = 'mailModal';
    bg.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true">
        <h2>Pošalji mailom</h2>
        <p>Unesi e-mail adresu primaoca. Otvorit će se tvoj mail klijent.</p>
        <input type="email" id="mailInput" placeholder="ime@primjer.com">
        <div class="err" id="mailErr"></div>
        <div class="actions">
          <button class="btn" id="mailCancel">Poništi</button>
          <button class="btn primary" id="mailSend">Pošalji</button>
        </div>
      </div>`;
    document.body.appendChild(bg);

    const input = bg.querySelector('#mailInput'), err = bg.querySelector('#mailErr');
    const close = () => { bg.classList.remove('show'); input.value = ''; err.textContent = ''; };

    bg.querySelector('#mailCancel').onclick = close;
    bg.addEventListener('click', e => { if (e.target === bg) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') bg.querySelector('#mailSend').click(); });

    bg.querySelector('#mailSend').onclick = () => {
      const email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        err.textContent = 'Unesi ispravnu e-mail adresu.'; return;
      }
      const body = (opts.getSummary ? opts.getSummary() : '') +
        '\n\n(Sliku/PDF možeš dodati ručno nakon što klikneš "Snimi kao PDF".)';
      location.href = 'mailto:' + email +
        '?subject=' + encodeURIComponent(opts.title || 'IPI Akademija') +
        '&body=' + encodeURIComponent(body);
      close();
    };
    return { open: () => { bg.classList.add('show'); setTimeout(() => input.focus(), 50); } };
  }

  function init(o) {
    opts = o;
    const tools = document.querySelector('#toolbar .tools');
    const target = () => document.querySelector(o.target);
    const modal = buildModal();

    (o.extra || []).forEach(b => tools.appendChild(b));

    if (o.png) {
      const png = document.createElement('button');
      png.className = 'btn'; png.textContent = 'Snimi kao PNG';
      png.onclick = () => withBusy(png, () => savePNG(target(), o.name));
      tools.appendChild(png);
    }
    const pdf = document.createElement('button');
    pdf.className = 'btn'; pdf.textContent = 'Snimi kao PDF';
    pdf.onclick = () => withBusy(pdf, () => savePDF(target(), o.name));
    tools.appendChild(pdf);

    const mail = document.createElement('button');
    mail.className = 'btn primary'; mail.textContent = 'Pošalji mailom';
    mail.onclick = modal.open;
    tools.appendChild(mail);
  }

  return { init, savePNG, savePDF };
})();
