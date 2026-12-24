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
}), { threshold: .25 });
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
    g.fillStyle = g.strokeStyle = p.c; g.lineWidth = 2;
    const kind = p.a % 3 | 0;
    if (kind === 1) g.stroke(heart); else g.fill(heart);
    if (kind === 0) { g.translate(11, 6); g.scale(.55, .55); g.fill(heart); }
    g.restore();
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

// كل الحركات الزيادة
(() => {
if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
const app = document.getElementById('app');
const css = document.createElement('style');
css.textContent = `
.x{position:fixed;pointer-events:none;z-index:31}
#fxbtn{position:fixed;bottom:12px;left:12px;width:auto;z-index:40;border-radius:99px;padding:6px 14px;font-size:.85rem}
h1,h2{animation:pulse 2.2s ease-in-out infinite}
@keyframes pulse{15%{scale:1.06}30%{scale:1}45%{scale:1.04}60%{scale:1}}`;
document.head.append(css);

let on = !matchMedia('(max-width:600px)').matches; // الزيادة مقفولة على الموبايل
const btn = document.createElement('button');
btn.id = 'fxbtn'; btn.textContent = on ? 'وقف الزيادة' : 'رجع الحركات';
btn.onclick = () => { on = !on; btn.textContent = on ? 'وقف الزيادة' : 'رجع الحركات'; };
document.body.append(btn);

const R = (a, b) => a + Math.random() * (b - a);
function fx(icon, style, frames, ms) {
  if (!on || document.hidden || document.querySelectorAll('.x').length > 60) return;
  const s = document.createElement('span');
  s.className = 'x'; s.textContent = icon; s.style.cssText = style; document.body.append(s);
  s.animate(frames, { duration: ms, easing: 'ease-in-out' }).onfinish = () => s.remove();
}
// ورق ورد بينزل
setInterval(() => fx('🌸', `top:-30px;left:${R(0, 95)}vw;font-size:${R(12, 24)}px`,
  [{ transform: 'none' }, { transform: `translate(${R(-80, 80)}px,50vh) rotate(180deg)` }, { transform: `translate(${R(-80, 80)}px,108vh) rotate(360deg)` }], 9000), 800);
// بلالين قلوب
setInterval(() => fx('🎈', `top:100vh;left:${R(5, 90)}vw;font-size:${R(26, 40)}px`,
  [{ transform: 'none' }, { transform: `translate(${R(-60, 60)}px,-120vh)` }], 11000), 3500);
// فراشات
setInterval(() => fx('🦋', `top:${R(20, 70)}vh;left:-40px;font-size:24px`,
  [{ transform: 'none' }, { transform: 'translate(35vw,-70px) rotate(20deg)' }, { transform: 'translate(70vw,50px) rotate(-15deg)' }, { transform: 'translate(110vw,-40px)' }], 10000), 7000);
// شهب
setInterval(() => fx('', `top:${R(0, 30)}vh;left:${R(40, 90)}vw;width:120px;height:2px;background:linear-gradient(90deg,#ff9fc0,transparent)`,
  [{ transform: 'rotate(-30deg)', opacity: 1 }, { transform: 'translate(-300px,170px) rotate(-30deg)', opacity: 0 }], 1200), 4000);
// أثر لمعة ورا الماوس أو الصباع
let last = 0;
addEventListener('pointermove', e => { if (Date.now() - last > 70) { last = Date.now(); fx('✨', `left:${e.clientX}px;top:${e.clientY}px;font-size:14px`, [{ opacity: 1 }, { transform: 'translateY(30px) scale(.2)', opacity: 0 }], 700); } });
// دبل كليك: قلب كبير
addEventListener('dblclick', e => fx('💖', `left:${e.clientX - 60}px;top:${e.clientY - 70}px;font-size:110px`,
  [{ transform: 'scale(0)' }, { transform: 'scale(1.2)', opacity: 1 }, { transform: 'scale(1) translateY(-80px)', opacity: 0 }], 1300));
})();
