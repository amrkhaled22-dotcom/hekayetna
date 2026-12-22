const API = 'https://script.google.com/macros/s/AKfycbwOyua2s8nlAN1Qk3U3w5P64Wk_RHMkixpcrsAGf1LCqWE7LDKegsMnDROwxLYq7iMt/exec';

const $ = s => document.querySelector(s);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
let pass = sessionStorage.getItem('pass') || '';

async function call(data) {
  const r = await fetch(API, { method: 'POST', body: JSON.stringify({ ...data, pass }) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.items;
}

function login(render) {
  const run = async () => {
    $('#msg').textContent = 'ثانية واحدة...';
    try {
      const items = await call({ action: 'list' });
      if (document.body.dataset.admin) await call({ action: 'check' });
      sessionStorage.setItem('pass', pass);
      $('#gate').hidden = true;
      $('#app').hidden = false;
      render(items);
    } catch (e) { sessionStorage.removeItem('pass'); $('#msg').textContent = e.message; }
  };
  $('#gate').onsubmit = e => {
    e.preventDefault();
    pass = $('#pw').value.trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    run();
  };
  if (pass) run();
}

function card(it) {
  const c = el('article', '', 'card');
  if (it.img) {
    const i = el('img'); i.src = 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(it.img) + '&sz=w1200';
    i.alt = it.title; i.loading = 'lazy'; c.append(i);
  }
  c.append(el('h3', it.title));
  if (it.date) c.append(el('time', new Date(it.date + 'T00:00').toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })));
  if (it.note) c.append(el('p', it.note));
  return c;
}
