(() => {
const css = document.createElement('style');
css.textContent = `
body{overflow-x:hidden}
.fx{position:fixed;pointer-events:none;z-index:9;will-change:transform,opacity}
h1{animation:beat 1.6s ease-in-out infinite,glow 3s ease-in-out infinite alternate}
h1::after{content:' ❤️'}
.count{animation:halo 2.4s ease-in-out infinite}
.units b{animation:beat 1s ease-in-out infinite}
.card{opacity:0;transform:translateY(40px) rotate(-3deg);transition:.7s}
.card.seen{opacity:1;transform:none}
.card.seen:hover{transform:scale(1.04) rotate(1deg);box-shadow:0 0 28px #f27a9f88}
h2::before{content:'💕 '}
@keyframes beat{0%,40%,100%{scale:1}15%{scale:1.08}28%{scale:1.02}}
@keyframes glow{to{text-shadow:0 0 22px #f27a9f}}
@keyframes halo{50%{box-shadow:0 0 36px #f27a9f99}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.card{opacity:1;transform:none}}`;
document.head.append(css);

const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const icons = ['❤️','💖','💕','💘','🌹','✨','💞'];
const app = document.getElementById('app');

function fly(x, y, dx, dy, ms, size) {
  if (calm || document.querySelectorAll('.fx').length > 90) return;
  const h = document.createElement('span');
  h.className = 'fx'; h.textContent = icons[Math.random() * icons.length | 0];
  h.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px`;
  document.body.append(h);
  h.animate([
    { transform: 'translate(0,0) scale(.3)', opacity: 0 },
    { opacity: 1, offset: .15 },
    { transform: `translate(${dx}px,${dy}px) rotate(${dx / 3}deg) scale(1)`, opacity: 0 }
  ], { duration: ms, easing: 'ease-out' }).onfinish = () => h.remove();
}
const rnd = n => (Math.random() - .5) * n;

// قلوب طايرة طول الوقت
setInterval(() => { if (!document.hidden) fly(Math.random() * innerWidth, innerHeight, rnd(160), -innerHeight, 7000, 14 + Math.random() * 20); }, 500);
// انفجار قلوب مع كل لمسة
addEventListener('pointerdown', e => { for (let i = 0; i < 12; i++) fly(e.clientX, e.clientY, rnd(240), rnd(240), 1100, 20); });
// أثر ورا الماوس أو الصباع
let last = 0;
addEventListener('pointermove', e => { if (Date.now() - last > 90) { last = Date.now(); fly(e.clientX, e.clientY, rnd(40), 50, 900, 13); } });

// مطر قلوب أول ما تدخل
new MutationObserver((_, o) => {
  if (app.hidden) return;
  o.disconnect();
  for (let i = 0; i < 60; i++) setTimeout(() => fly(Math.random() * innerWidth, -40, rnd(200), innerHeight + 80, 3500, 18 + Math.random() * 22), i * 40);
}).observe(app, { attributes: true });

// الكروت بتظهر وإنت بتنزل
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }));
new MutationObserver(() => app.querySelectorAll('.card').forEach(c => io.observe(c))).observe(app, { childList: true, subtree: true });
})();

// لمسات زيادة
(() => {
const css = document.createElement('style');
css.textContent = `
body{background:radial-gradient(circle at 20% 10%,#b8386240,transparent 45%),radial-gradient(circle at 80% 80%,#7b4bc240,transparent 45%),var(--bg) fixed}
#gate::before{content:'💖';font-size:6rem;animation:beat 1.2s infinite}
.typed{text-align:center;min-height:2em;font-size:1.3rem;color:var(--rose)}
.typed::after{content:'|';animation:blink .8s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.card img{transition:scale .5s}.card:hover img{scale:1.05}.card{overflow:hidden}`;
document.head.append(css);

const app = document.getElementById('app');
const line = document.createElement('p');
line.className = 'typed';
app.querySelector('h1').after(line);
const words = ['بحبك يا ندى ❤️', 'إنتي أحلى حاجة حصلتلي 🌹', 'كل يوم معاكي حكاية ✨', 'ولسه اللي جاي أحلى 💕'];
let w = 0, n = 0, step = 1;
(function type() {
  const chars = Array.from(words[w]);
  n += step;
  line.textContent = chars.slice(0, n).join('');
  let wait = step > 0 ? 90 : 40;
  if (n >= chars.length) { step = -1; wait = 2200; }
  else if (n <= 0) { step = 1; w = (w + 1) % words.length; }
  setTimeout(type, wait);
})();

// ألعاب نارية على شكل قلب
if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
function firework() {
  if (document.hidden || app.hidden) return;
  const x = innerWidth * (.15 + Math.random() * .7), y = innerHeight * (.15 + Math.random() * .4);
  for (let i = 0; i < 26; i++) {
    const t = i / 26 * Math.PI * 2;
    const dx = 16 * Math.sin(t) ** 3 * 7;
    const dy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 7;
    const s = document.createElement('span');
    s.className = 'fx'; s.textContent = '💗';
    s.style.cssText = `left:${x}px;top:${y}px;font-size:14px`;
    document.body.append(s);
    s.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px,${dy}px)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px,${dy + 40}px)`, opacity: 0 }],
      { duration: 2000, easing: 'ease-out' }).onfinish = () => s.remove();
  }
}
setTimeout(firework, 1500);
setInterval(firework, 5000);
})();
