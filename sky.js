(() => {
const app = document.getElementById('app');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const NS = 'http://www.w3.org/2000/svg';
const node = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

const css = document.createElement('style');
css.textContent = `
.sky{background:radial-gradient(circle,#4a2670,#130a26);border-radius:20px;padding:14px;margin:24px 0;text-align:center;color:#fff}
.sky h2{color:#ffd1e0;margin:0}.sky svg{width:100%;max-width:520px;overflow:visible}
.sky .star{cursor:pointer;outline:none}.sky .star text{font-size:26px;fill:#fff;animation:tw 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.sky .star:hover text,.sky .star:focus text{fill:#ffd166}
@keyframes tw{50%{scale:1.35;opacity:.7}}
@media(prefers-reduced-motion:reduce){.sky .star text{animation:none}}`;
document.head.append(css);

function open(card) {
  const box = document.createElement('div'); box.className = 'full';
  const copy = card.cloneNode(true); copy.className = 'card seen'; copy.style.cssText = 'max-width:min(90vw,420px);max-height:85vh;overflow:auto;color:var(--ink)';
  const x = document.createElement('button'); x.textContent = 'اقفل'; x.onclick = () => box.remove();
  box.append(copy, x); document.body.append(box);
  copy.animate([{ transform: 'rotateY(90deg) scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: calm ? 1 : 700, easing: 'cubic-bezier(.2,1.3,.4,1)' });
}

function build() {
  const cards = [...document.querySelectorAll('#memories .card')].reverse(); // الأقدم الأول
  if (!cards.length) return;
  const sec = document.createElement('section'); sec.className = 'sky';
  const h = document.createElement('h2'); h.textContent = 'سما ذكرياتنا';
  const p = document.createElement('p'); p.textContent = 'كل نجمة ذكرى، دوسوا عليها';
  const svg = node('svg', { viewBox: '-190 -170 380 340' });
  const at = t => [11 * 16 * Math.sin(t) ** 3, -11 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 20];
  const line = node('path', { d: 'M' + Array.from({ length: 101 }, (_, i) => at(i / 100 * Math.PI * 2)).join('L'), fill: 'none', stroke: '#ff9fc0', 'stroke-width': 1.5, pathLength: 1, 'stroke-dasharray': 1 });
  svg.append(line);
  const stars = cards.map((c, i) => {
    // لو الذكريات كتير بتتوزع على قلوب جوه بعض
    const ring = Math.floor(i / 14), inRing = Math.min(14, cards.length - ring * 14);
    const [x, y] = at((i % 14) / inRing * Math.PI * 2), k = Math.max(.3, 1 - ring * .28);
    const g = node('g', { class: 'star', tabindex: 0, role: 'button', 'aria-label': c.querySelector('h3').textContent });
    const t = node('text', { x: x * k, y: y * k, 'text-anchor': 'middle', 'dominant-baseline': 'central' });
    t.textContent = '★'; t.style.animationDelay = i * .2 + 's';
    g.append(node('circle', { cx: x * k, cy: y * k, r: 17, fill: 'transparent' }), t);
    g.onclick = () => open(c);
    g.onkeydown = e => { if (e.key === 'Enter') open(c); };
    svg.append(g); return g;
  });
  sec.append(h, p, svg);
  document.getElementById('memories').previousElementSibling.before(sec);
  if (calm) return;
  new IntersectionObserver((es, o) => {
    if (!es[0].isIntersecting) return;
    o.disconnect();
    line.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 3500, easing: 'ease-in-out', fill: 'backwards' });
    stars.forEach((s, i) => s.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: i * 3000 / stars.length, fill: 'backwards' }));
  }, { threshold: .4 }).observe(sec);
}

new MutationObserver((_, o) => { if (!app.hidden) { o.disconnect(); setTimeout(build, 0); } }).observe(app, { attributes: true });
})();
