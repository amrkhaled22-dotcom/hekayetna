(() => {
const app = document.getElementById('app');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const SINCE = new Date(2025, 8, 12), NEWYEAR = new Date(2027, 0, 1);
const make = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; };
const R = (a, b) => a + Math.random() * (b - a);
const css = document.createElement('style');
css.textContent = `
.ny{position:relative;overflow:hidden;border-radius:28px;margin:20px 0;padding:26px 12px;text-align:center;color:#fff;background:radial-gradient(ellipse at 50% 0,#6b2a8a,#1b0c38 55%,#070314);border:1px solid #ffd16688;box-shadow:0 0 40px #b95cf455}
.ny .year{font-size:clamp(4.5rem,24vw,9rem);font-weight:700;line-height:1.1;background:linear-gradient(100deg,#ffd166,#fff,#ff7fab,#ffd166) 0/300%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:gold 5s linear infinite;filter:drop-shadow(0 0 18px #ffd16677)}
.ny h2{color:#ffd1e0;margin:8px 0}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:420px;margin:10px auto}
.tiles div{background:#ffffff14;border:1px solid #ffffff26;border-radius:16px;padding:8px}
.tiles b{display:block;font-size:2rem;color:#ffd166;font-variant-numeric:tabular-nums}
.ny button{width:auto;border-radius:99px;padding:10px 28px;margin-top:8px}
.show{position:fixed;inset:0;z-index:58;background:#05020f}
.show canvas{position:absolute;inset:0;width:100%;height:100%}
.show div{position:absolute;inset:25vh 0 0;overflow:auto;text-align:center;color:#fff6ee;padding:0 24px 40px}
.show p{margin:0 auto 14px;max-width:460px;font-size:clamp(1.15rem,5vw,1.5rem);line-height:1.8;opacity:0;text-shadow:0 2px 12px #000,0 0 18px #ff5f9266}
.show p.big{font-size:clamp(2.4rem,12vw,3.6rem);font-weight:700;color:#ffd166}
.show div::before{content:'إلى ندى';display:block;color:#ff9fc0;letter-spacing:2px;margin-bottom:18px}
.show button{width:auto;border-radius:99px;padding:10px 30px;background:none;border:1px solid #ffd166;color:#ffd166;opacity:0}
body:has(.show)>button{display:none}
@keyframes gold{to{background-position:300%}}`;
document.head.append(css);

// مدة حكايتنا بالسنين والشهور والأيام
function together(now) {
  let months = (now.getFullYear() - SINCE.getFullYear()) * 12 + now.getMonth() - SINCE.getMonth();
  if (now.getDate() < SINCE.getDate()) months--;
  const mark = new Date(SINCE.getFullYear(), SINCE.getMonth() + months, SINCE.getDate());
  return [Math.floor(months / 12), months % 12, Math.floor((now - mark) / 864e5), now.getHours(), now.getMinutes(), now.getSeconds()];
}
function tiles(labels) {
  const box = make('div', 'tiles');
  const nums = labels.map(l => { const d = make('div', ''), b = make('b', ''); d.append(b, make('span', '', l)); box.append(d); return b; });
  return [box, nums];
}

// عرض ٢٠٢٧: الرقم بيتكون من نقط وحواليه ألعاب نارية
let opened = false;
function show() {
  if (opened) return; opened = true;
  const box = make('div', 'show'), cv = make('canvas', ''), foot = make('div', ''), x = make('button', '', 'ادخلي حكايتنا');
  const words = ['أنا بحبك', 'أنا اخترتك', 'أنا عاوزك', 'معلش... مش بإيدي', 'بحبك، بحبك أوي', 'افهمي حبي ده، والله مش بإيدي يا ندى', 'عدّينا بـ ٢٠٢٥ و ٢٠٢٦', 'ودلوقتي ٢٠٢٧', 'ولسه العمر كله', 'بحبك ❤️'];
  const lines = words.map((t, i) => make('p', i === words.length - 1 ? 'big' : '', t));
  foot.append(...lines, x);
  [...lines, x].forEach((e, i) => {
    const delay = calm ? 0 : 2600 + i * 2100;
    e.animate([{ opacity: 0, transform: 'translateY(22px)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: calm ? 1 : 1400, delay, easing: 'ease-out', fill: 'forwards' });
    setTimeout(() => { if (box.isConnected) e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, delay + 100);
  }); box.append(cv, foot); document.body.append(box);
  const g = cv.getContext('2d'), W = cv.width = document.documentElement.clientWidth, H = cv.height = innerHeight;
  const off = make('canvas', ''); off.width = W; off.height = H;
  const o = off.getContext('2d'); o.font = `900 ${Math.min(W / 3.4, H * .16, 220)}px sans-serif`; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText('2027', W / 2, H * .14);
  const data = o.getImageData(0, 0, W, H).data, step = W < 600 ? 5 : 7, pts = [];
  for (let y = 0; y < H; y += step) for (let i = 0; i < W; i += step) if (data[(y * W + i) * 4 + 3] > 128) pts.push({ x: i, y, px: R(0, W), py: H + R(0, H) });
  const colors = ['#ffd166', '#ff5f92', '#b95cf4', '#6ee7ff', '#fff'];
  let sparks = [], next = 0;
  x.onclick = () => { box.remove(); opened = false; };
  (function draw(now) {
    if (!box.isConnected) return;
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#05020f55'; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    if (!calm && now > next) {
      next = now + 1100;
      const cx = R(W * .1, W * .9), cy = R(H * .05, H * .4), c = colors[Math.random() * 4 | 0];
      for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, v = R(1, 4.5); sparks.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c }); }
    }
    sparks = sparks.filter(s => s.life > 0);
    sparks.forEach(s => { s.x += s.vx; s.y += s.vy; s.vy += .04; s.vx *= .98; s.life -= .014; g.globalAlpha = Math.max(0, s.life); g.fillStyle = s.c; g.fillRect(s.x, s.y, 3, 3); });
    g.globalAlpha = 1;
    pts.forEach((p, i) => {
      p.px += (p.x - p.px) * (calm ? 1 : .045); p.py += (p.y - p.py) * (calm ? 1 : .045);
      g.fillStyle = (i + (now / 90 | 0)) % 9 ? '#ffd166' : '#fff'; g.fillRect(p.px, p.py, step - 2, step - 2);
    });
    requestAnimationFrame(draw);
  })(0);
}

const sec = make('section', 'ny'), label = make('h2', ''), [left, leftNums] = tiles(['ساعة', 'دقيقة', 'ثانية']);
const [since, sinceNums] = tiles(['سنة', 'شهر', 'يوم', 'ساعة', 'دقيقة', 'ثانية']);
const open = make('button', '', '🎆 شوفي مفاجأة ٢٠٢٧'); open.onclick = show;
sec.append(make('div', 'year', '2027'), label, left, make('h2', '', 'وإحنا مع بعض من ١٢ سبتمبر ٢٠٢٥'), since, open);
app.querySelector('h1').after(sec);

let wasBefore = Date.now() < NEWYEAR;
(function tick() {
  const now = new Date(), rest = Math.max(0, Math.floor((NEWYEAR - now) / 1000));
  [Math.floor(rest / 3600), Math.floor(rest / 60) % 60, rest % 60].forEach((v, i) => leftNums[i].textContent = v);
  left.hidden = !rest;
  label.textContent = rest ? 'فاضل على سنتنا الجديدة' : 'كل سنة وإحنا سوا ❤️';
  together(now).forEach((v, i) => sinceNums[i].textContent = v);
  if (!rest && wasBefore && !app.hidden) { wasBefore = false; show(); } // الساعة جت ١٢
  setTimeout(tick, 1000);
})();

// لو فتحتوا في أول أسبوع من ٢٠٢٧ العرض بيظهر لوحده
new MutationObserver((_, o) => {
  if (app.hidden) return;
  o.disconnect();
  const n = new Date();
  if (n >= NEWYEAR && n < new Date(2027, 0, 8)) setTimeout(show, 5500);
}).observe(app, { attributes: true });
})();
