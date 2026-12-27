(() => {
const app = document.getElementById('app');
const make = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; };
const R = (a, b) => a + Math.random() * (b - a);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const css = document.createElement('style');
css.textContent = `
.party{position:fixed;inset:0;z-index:55;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:16px;padding:24px;text-align:center;color:#fff;background:radial-gradient(circle,#7a1f6b,#24093d 60%,#0a0316)}
.party>*{flex:none}
.party h1{font-size:clamp(2rem,9vw,4rem)!important;color:#ffd166;animation:beat 1.2s infinite}
.party .cake{font-size:7rem;animation:beat 1s infinite}
.party img{max-width:min(80vw,360px);max-height:40vh;border-radius:50% 50% 16px 16px;border:5px solid #ffd166;box-shadow:0 0 50px #ff5f92}
.party iframe{width:min(92vw,720px);height:55vh;border:0;border-radius:14px}
.party button{width:auto;border-radius:99px;padding:14px 34px}
.ribbon{display:block;width:100%;margin:0 0 16px;background:linear-gradient(90deg,#ff5f92,#ffb347,#b95cf4,#ff5f92)!important;background-size:300%!important;color:#fff!important;animation:slide 5s linear infinite}
body.partyday{background:radial-gradient(circle at 20% 0,#ffb34755,transparent 40%),radial-gradient(circle at 80% 30%,#ff5f9255,transparent 40%),var(--bg)}
.bit{position:fixed;pointer-events:none;z-index:57;top:-20px}
body:has(.party)>button{display:none}
@keyframes slide{to{background-position:300%}}`;
document.head.append(css);

const today = () => { const d = new Date(); return String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

function rain(n) { // قصاصات وبلالين
  if (calm || document.hidden) return;
  const icons = theme[2], colors = ['#ff5f92', '#ffd166', '#b95cf4', '#6ee7ff'];
  for (let i = 0; i < n; i++) {
    const c = make('span', 'bit', i % 3 ? '' : icons[(i / 3) % icons.length]);
    c.style.left = R(0, 98) + 'vw';
    if (i % 3) c.style.cssText += `width:8px;height:14px;background:${colors[i % 4]}`;
    else c.style.fontSize = R(18, 34) + 'px';
    document.body.append(c);
    c.animate([{ transform: 'none' }, { transform: `translate(${R(-120, 120)}px,108vh) rotate(${R(-720, 720)}deg)` }], { duration: R(3000, 6000), delay: R(0, 1200), fill: 'backwards' }).onfinish = () => c.remove();
  }
}

const KINDS = {
  birthday: ['🎂', 'كل سنة وإنتي طيبة', ['🎈', '🎂', '🎁', '🎉', '💖']],
  anniversary: ['💞', 'كل سنة وإحنا سوا', ['💞', '❤️', '🌹', '💘', '✨']],
  engagement: ['💍', 'مبروك علينا', ['💍', '💐', '🕊️', '🤍', '✨']],
  other: ['🎉', 'يوم مميز لينا', ['🎉', '🎊', '✨', '🎈', '💖']]
};
let theme = KINDS.other;
async function celebrate(ev) {
  theme = KINDS[ev.done] || KINDS[/ميلاد/.test(ev.title) ? 'birthday' : 'other'];
  document.body.classList.add('partyday');
  let song = null, box = null, timer = null;
  const getSong = ev.audio ? call({ action: 'song', id: ev.id }).then(src => { song = new Audio(src); song.loop = true; }).catch(() => {}) : Promise.resolve();

  function open() {
    if (box) return;
    box = make('div', 'party');
    const start = make('button', '', 'بنجهز المفاجأة...'); start.disabled = true;
    box.append(make('div', 'cake', theme[0]), make('h1', '', 'النهارده ' + ev.title), make('h2', '', theme[1]), start);
    document.body.append(box);
    getSong.then(() => { start.disabled = false; start.textContent = 'ابدأ الاحتفال 🎉'; });
    start.onclick = () => {
      if (song) { dispatchEvent(new Event('gift-video')); song.play().catch(() => {}); } // أغنية المناسبة مكان أغنية الموقع
      start.remove(); rain(90); timer = setInterval(() => rain(24), 1800);
      if (ev.img) { const i = make('img', ''); i.src = 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(ev.img) + '&sz=w1200'; i.alt = ev.title; box.append(i); }
      if (ev.note) box.append(make('p', '', ev.note));
      if (ev.video) {
        const v = make('button', '', '🎬 شوفي الفيديو');
        v.onclick = () => {
          if (song) song.pause(); else dispatchEvent(new Event('gift-video'));
          const f = make('iframe', ''); f.src = 'https://drive.google.com/file/d/' + encodeURIComponent(ev.video) + '/preview';
          f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true; v.replaceWith(f);
        };
        box.append(v);
      }
      const x = make('button', '', 'ادخلي الحكاية');
      x.onclick = () => { clearInterval(timer); box.querySelector('iframe')?.remove(); if (song) song.play().catch(() => {}); box.remove(); box = null; };
      box.append(x);
    };
  }
  // شريط يفضل طول اليوم يرجّع الاحتفال
  const ribbon = make('button', 'ribbon', '🎉 النهارده ' + ev.title + '، دوسي للاحتفال'); ribbon.onclick = open;
  app.prepend(ribbon);
  setInterval(() => rain(8), 4000);
  open();
}

const done = new Set();
let started = false;
async function check(items) {
  const ev = items.find(i => i.type === 'event' && i.date.slice(5) === today() && !done.has(i.id));
  if (ev) { done.add(ev.id); celebrate(ev); }
}
new MutationObserver((_, o) => {
  if (app.hidden || started) return;
  started = true; o.disconnect();
  let day = today();
  call({ action: 'list' }).then(check).catch(() => {});
  // لو الموقع مفتوح والساعة جت ١٢
  setInterval(() => { if (today() !== day) { day = today(); call({ action: 'list' }).then(check).catch(() => { day = ''; }); } }, 5000);
}).observe(app, { attributes: true });
})();
