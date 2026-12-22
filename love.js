(() => {
const app = document.getElementById('app');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

const css = document.createElement('style');
css.textContent = `
body{overflow-x:hidden;background:radial-gradient(circle at 20% 10%,#b8386233,transparent 45%),radial-gradient(circle at 80% 80%,#7b4bc233,transparent 45%),var(--bg) fixed}
#sky{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:30}
h1{animation:glow 4s ease-in-out infinite alternate}
.typed{text-align:center;min-height:2em;font-size:1.3rem;color:var(--rose)}
.count{animation:halo 4s ease-in-out infinite}
.units b{display:block}
.card{overflow:hidden;opacity:0;translate:0 36px;transition:opacity .8s,translate .8s cubic-bezier(.2,.8,.2,1),scale .4s,box-shadow .4s}
.card.seen{opacity:1;translate:0}
.card img{transition:scale .9s cubic-bezier(.2,.8,.2,1)}
.card:hover{scale:1.025;box-shadow:0 16px 40px #b8386255}.card:hover img{scale:1.07}
@keyframes glow{to{text-shadow:0 0 28px #f27a9f}}
@keyframes halo{50%{box-shadow:0 0 40px #f27a9f66}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.card{opacity:1;translate:0}}`;
document.head.append(css);

// الكروت بتظهر واحد ورا التاني
const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
  e.target.style.transitionDelay = i * 110 + 'ms';
  e.target.classList.add('seen'); io.unobserve(e.target);
  setTimeout(() => e.target.style.transitionDelay = '', 900 + i * 110);
}));
new MutationObserver(() => app.querySelectorAll('.card:not(.seen)').forEach(c => io.observe(c))).observe(app, { childList: true, subtree: true });

// جمل الحب
const line = document.createElement('p'); line.className = 'typed';
app.querySelector('h1').after(line);
const words = ['بحبك يا ندى ❤️', 'إنتي أحلى حاجة حصلتلي 🌹', 'كل يوم معاكي حكاية ✨', 'ولسه اللي جاي أحلى 💕'];
let w = 0, n = 0, step = 1;
(function type() {
  const c = Array.from(words[w]);
  n += step; line.textContent = c.slice(0, n).join('');
  let wait = step > 0 ? 80 : 35;
  if (n >= c.length) { step = -1; wait = 2400; }
  else if (n <= 0) { step = 1; w = (w + 1) % words.length; wait = 350; }
  setTimeout(type, wait);
})();

if (calm) return;

// أرقام العداد بتتقلب بنعومة
new MutationObserver(list => list.forEach(m => {
  const b = m.target;
  if (b.matches('.units b') && b.textContent !== b.dataset.v) {
    b.dataset.v = b.textContent;
    b.animate([{ transform: 'translateY(-45%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 400, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
})).observe(app, { childList: true, subtree: true });

// محرك القلوب (canvas واحد بدل مئات العناصر)
const cv = document.createElement('canvas'); cv.id = 'sky'; document.body.append(cv);
const g = cv.getContext('2d');
const size = () => { const d = Math.min(devicePixelRatio, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; g.setTransform(d, 0, 0, d, 0, 0); };
addEventListener('resize', size); size();

const heart = new Path2D('M0 9C-13 0-12-10-6-10C-2-10 0-7 0-5C0-7 2-10 6-10C12-10 13 0 0 9Z');
const colors = ['#ff5f92', '#ff9fc0', '#c86bf0', '#ffd1e0'];
const ps = [];
function add(x, y, vx, vy, s, life, grav = 0, alpha = 1) {
  if (ps.length < 220) ps.push({ x, y, vx, vy, s, life, t: 0, grav, alpha, c: colors[Math.random() * 4 | 0], a: Math.random() * 6 });
}
const R = (a, b) => a + Math.random() * (b - a);
function burst(x, y, count, power) {
  for (let i = 0; i < count; i++) { const a = i / count * Math.PI * 2; add(x, y, Math.cos(a) * power * R(.5, 1), Math.sin(a) * power * R(.5, 1), R(.5, 1), R(.7, 1.3), 240); }
}

let prev = performance.now(), next = 0;
requestAnimationFrame(function frame(now) {
  const dt = Math.min((now - prev) / 1000, .05); prev = now;
  if (now > next) { next = now + 900; add(R(0, innerWidth), innerHeight + 20, R(-8, 8), R(-75, -35), R(.5, 1.4), 16, 0, .45); }
  g.clearRect(0, 0, innerWidth, innerHeight);
  for (let i = ps.length - 1; i >= 0; i--) {
    const p = ps[i]; p.t += dt;
    if (p.t > p.life) { ps.splice(i, 1); continue; }
    p.vy += p.grav * dt; p.x += (p.vx + Math.sin(p.t * 1.6 + p.a) * 14) * dt; p.y += p.vy * dt;
    g.save(); g.translate(p.x, p.y); g.rotate(Math.sin(p.t * 2 + p.a) * .35); g.scale(p.s, p.s);
    g.globalAlpha = p.alpha * Math.min(1, p.t * 4, (p.life - p.t) * 2);
    g.fillStyle = p.c; g.fill(heart); g.restore();
  }
  requestAnimationFrame(frame);
});

addEventListener('click', e => { if (e.clientX || e.clientY) burst(e.clientX, e.clientY, 12, 150); });

// احتفال مرة واحدة بعد الدخول
new MutationObserver((_, o) => {
  if (app.hidden) return;
  o.disconnect();
  [[.5, .3], [.2, .45], [.8, .45]].forEach(([x, y], i) => setTimeout(() => burst(innerWidth * x, innerHeight * y, 36, 260), 1200 + i * 350));
}).observe(app, { attributes: true });
})();
