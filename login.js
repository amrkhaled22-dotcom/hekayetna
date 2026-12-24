(() => {
const gate = document.getElementById('gate'), app = document.getElementById('app');
const pw = document.getElementById('pw'), msg = document.getElementById('msg');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

const css = document.createElement('style');
css.textContent = `
#gate{position:fixed;inset:0;max-width:none;margin:0;padding:24px;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:14px;color:#fbeff6;
background:radial-gradient(ellipse at 50% 115%,#d4507c 0,#6b2a68 30%,#2a1548 60%,#0f0820 100%)}
#gate::before{content:none}
#gate>*{position:relative;width:100%;max-width:300px;flex:none}
#gate h1{font-size:3.4rem;margin:0}
#gate .sub{margin:0 0 6px;opacity:.85}
#gate input,#gate button{border-radius:99px;padding:14px 22px;text-align:center}
#gate input{background:#ffffff18;border:1px solid #ffffff55;color:#fff;backdrop-filter:blur(8px);letter-spacing:3px}
#gate input::placeholder{color:#ffffffaa;letter-spacing:0}
#gate input:focus{outline:2px solid #ff9fc0;box-shadow:0 0 30px #ff7fab88}
#gate button{background:linear-gradient(100deg,#ff5f92,#b95cf4,#ff5f92);background-size:200%;color:#fff;animation:slide 4s linear infinite}
#gate .eye{background:none;animation:none;border:0;font-weight:400;font-size:.9rem;padding:4px;opacity:.8}
#gate .lock{width:150px;filter:drop-shadow(0 0 24px #ff6f9f);animation:float 3.5s ease-in-out infinite}
.lock .shackle{transition:transform .5s cubic-bezier(.3,1.8,.5,1);transform-origin:85px 62px}
.open .shackle{transform:translateY(-14px) rotate(28deg)}
#gate i{position:absolute;width:3px;height:3px;max-width:3px;border-radius:50%;background:#fff;animation:twinkle 3s infinite}
#gate.no{animation:shake .45s}
.veil{position:fixed;inset:0;z-index:20;display:grid;place-content:center;background:#2a1548;pointer-events:none}
.veil svg{width:190px}
@keyframes slide{to{background-position:200%}}
@keyframes float{50%{transform:translateY(-12px)}}
@keyframes twinkle{50%{opacity:.1}}
@keyframes shake{20%,60%{transform:translateX(-12px)}40%,80%{transform:translateX(12px)}}`;
document.head.append(css);

gate.insertAdjacentHTML('afterbegin', `<svg class="lock" viewBox="0 0 120 130" aria-hidden="true">
<path class="shackle" d="M35 62V38a25 25 0 0 1 50 0v24" fill="none" stroke="#ffd9e6" stroke-width="10" stroke-linecap="round"/>
<path d="M60 124C22 100 8 82 8 66c0-15 11-24 24-24 12 0 22 7 28 18 6-11 16-18 28-18 13 0 24 9 24 24 0 16-14 34-52 58z" fill="#ff5f92"/>
<circle cx="60" cy="76" r="8" fill="#3a1648"/><path d="M56 80h8l3 18H53z" fill="#3a1648"/></svg>`);
const lock = gate.querySelector('.lock');

const sub = document.createElement('p'); sub.className = 'sub'; sub.textContent = 'المكان ده لقلبين بس';
gate.querySelector('h1').after(sub);
pw.placeholder = 'اكتبوا كلمة السر';

const eye = document.createElement('button');
eye.type = 'button'; eye.className = 'eye'; eye.textContent = 'إظهار كلمة السر';
eye.onclick = () => { const hide = pw.type === 'text'; pw.type = hide ? 'password' : 'text'; eye.textContent = hide ? 'إظهار كلمة السر' : 'إخفاء كلمة السر'; };
msg.before(eye);

for (let k = 0; k < 60; k++) {
  const s = document.createElement('i');
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 75}%;animation-delay:${Math.random() * 3}s`;
  gate.append(s);
}

new MutationObserver(() => {
  if (!msg.textContent.includes('غلط')) return;
  gate.classList.remove('no'); void gate.offsetWidth; gate.classList.add('no');
  pw.select();
}).observe(msg, { childList: true });

new MutationObserver((_, o) => {
  if (app.hidden) return;
  o.disconnect();
  if (calm) return;
  const veil = document.createElement('div'); veil.className = 'veil';
  veil.append(lock.cloneNode(true)); document.body.append(veil);
  setTimeout(() => veil.firstChild.classList.add('open'), 150);
  veil.animate([{ opacity: 1 }, { opacity: 1, offset: .6 }, { opacity: 0 }], { duration: 1800, fill: 'forwards' }).onfinish = () => veil.remove();
}).observe(app, { attributes: true });
})();

// العرض المبهر في صفحة الدخول
(() => {
if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
const gate = document.getElementById('gate'), app = document.getElementById('app'), pw = document.getElementById('pw');
const css = document.createElement('style');
css.textContent = `
#gate canvas{position:fixed;inset:0;width:100%;height:100%;max-width:none;pointer-events:none}
#gate h1{background:linear-gradient(90deg,#fff,#ff9fc0,#d9a6ff,#fff) 0/300%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:slide 5s linear infinite}
#gate>h1,#gate>.sub,#gate>input,#gate>button{transition:opacity .8s,translate .8s cubic-bezier(.2,1.5,.4,1)}
@starting-style{#gate>h1,#gate>.sub,#gate>input,#gate>button{opacity:0;translate:0 50px}}`;
document.head.append(css);

const cv = document.createElement('canvas'), g = cv.getContext('2d');
gate.prepend(cv);
let W, H;
const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
size(); addEventListener('resize', size);
const R = (a, b) => a + Math.random() * (b - a);
const colors = ['#ff5f92', '#ff9fc0', '#d9a6ff', '#ffffff', '#ffd166'];
// نقط بترسم قلب
const dots = Array.from({ length: innerWidth < 600 ? 450 : 900 }, (_, i) => {
  const t = R(0, Math.PI * 2), k = i % 4 ? R(.92, 1.04) : R(.2, 1);
  return { x: 16 * Math.sin(t) ** 3 * k, y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k,
    px: R(0, innerWidth), py: R(0, innerHeight), c: colors[i % 5], s: R(1, 3), vx: 0, vy: 0 };
});
// قلوب جاية من العمق
const deep = Array.from({ length: 30 }, () => ({ x: R(-1, 1), y: R(-1, 1), z: R(.1, 1) }));
let kick = 0, boom = 0, prev = performance.now();
pw.addEventListener('input', () => kick = 1); // القلب بينط مع كل حرف

requestAnimationFrame(function draw(now) {
  const dt = Math.min((now - prev) / 1000, .05); prev = now;
  if (boom && now - boom > 2200) return cv.remove();
  g.clearRect(0, 0, W, H);
  g.textAlign = 'center';
  deep.forEach(d => {
    d.z -= dt * .18; if (d.z < .08) Object.assign(d, { x: R(-1, 1), y: R(-1, 1), z: 1 });
    g.globalAlpha = (1 - d.z) * .7; g.font = `${Math.min(60, 8 / d.z)}px serif`;
    g.fillText('💗', W / 2 + d.x / d.z * W * .25, H / 2 + d.y / d.z * H * .25);
  });
  kick *= .92;
  const beat = 1 + Math.max(0, Math.sin(now / 190)) ** 8 * .08 + kick * .15;
  const scale = Math.min(W / 36, H / 40) * beat;
  dots.forEach(p => {
    if (boom) { p.px += p.vx * dt; p.py += p.vy * dt; p.vy += 300 * dt; }
    else { p.px += (W / 2 + p.x * scale - p.px) * .04; p.py += (H / 2 + p.y * scale - p.py) * .04; }
    g.globalAlpha = boom ? Math.max(0, 1 - (now - boom) / 2200) : .85;
    g.fillStyle = p.c; g.beginPath(); g.arc(p.px, p.py, p.s, 0, 7); g.fill();
  });
  requestAnimationFrame(draw);
});

new MutationObserver((_, o) => {
  if (app.hidden) return;
  o.disconnect();
  boom = performance.now();
  dots.forEach(p => { const a = Math.atan2(p.py - H / 2, p.px - W / 2) + R(-.3, .3), v = R(150, 900); p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v; });
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:25;pointer-events:none';
  document.body.append(cv);
}).observe(app, { attributes: true });
})();
