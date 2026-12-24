(() => {
if (sessionStorage.getItem('pass')) return; // دخلتوا خلاص
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
// ✏️ الكلام التشويقي، غيّره براحتك
const LINES = ['استني...', 'فيه حاجة معمولة علشانك إنتي بس', 'كل ضحكة... كل خروجة... كل لحظة', 'اتجمعت هنا', 'جاهزة تفتحي حكايتنا؟'];
const css = document.createElement('style');
css.textContent = `
.tease{position:fixed;inset:0;z-index:60;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;padding:24px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 45%,#5a2266,#1a0b30 60%,#07030f)}
.tease p{position:relative;margin:0;font-size:clamp(1.6rem,7vw,2.8rem);font-weight:700;min-height:3.2em;display:grid;place-content:center;text-shadow:0 0 24px #ff5f92}
.tease button{position:relative;width:auto;border-radius:99px;padding:12px 34px}
.tease .skip{position:absolute;top:14px;left:14px;background:#fff2;color:#fff;padding:4px 16px;font-size:.85rem}
.tease .shape{position:absolute;pointer-events:none}
.tease .ring{position:absolute;width:200px;height:200px;border:2px solid #ff9fc0;border-radius:50%;pointer-events:none;opacity:0}`;
document.head.append(css);
const make = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls || ''; if (text) e.textContent = text; return e; };
const box = make('div', 'tease'), line = make('p'), go = make('button', '', 'افتحي الحكاية 💌'), skip = make('button', 'skip', 'تخطي');
line.setAttribute('aria-live', 'polite'); go.style.visibility = 'hidden';
const R = (a, b) => a + Math.random() * (b - a);
if (!calm) {
  const shapes = ['💗', '✨', '🌹', '💫', '🤍', '💜', '🌙', '⭐'];
  for (let i = 0; i < 28; i++) {
    const s = make('span', 'shape', shapes[i % shapes.length]);
    s.style.cssText = `left:${R(0, 94)}%;top:${R(0, 94)}%;font-size:${R(12, 34)}px`;
    s.animate([{ transform: 'translate(0,0) rotate(-20deg) scale(.6)', opacity: .2 }, { transform: `translate(${R(-50, 50)}px,${R(-70, 70)}px) rotate(30deg) scale(1.2)`, opacity: .9 }],
      { duration: R(2500, 5000), iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    box.append(s);
  }
  for (let i = 0; i < 3; i++) {
    const r = make('div', 'ring');
    r.animate([{ transform: 'scale(.2)', opacity: .8 }, { transform: 'scale(4)', opacity: 0 }], { duration: 3600, delay: i * 1200, iterations: Infinity });
    box.append(r);
  }
}
let i = 0, timer, closed = false;
function next() {
  line.replaceChildren(make('span', '', LINES[i]));
  if (!calm) line.animate([{ opacity: 0, transform: 'scale(.6)', filter: 'blur(14px)', letterSpacing: 'normal' }, { opacity: 1, transform: 'scale(1)', filter: 'blur(0)' }], { duration: 900, easing: 'cubic-bezier(.2,1.4,.4,1)' });
  if (++i < LINES.length) timer = setTimeout(next, 2200);
  else { go.style.visibility = 'visible'; skip.hidden = true; if (!calm) go.animate([{ scale: 1 }, { scale: 1.1 }, { scale: 1 }], { duration: 1100, iterations: Infinity }); }
}
function close() {
  if (closed) return; closed = true; clearTimeout(timer);
  box.animate([{ clipPath: 'circle(150% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)' }], { duration: calm ? 1 : 900, easing: 'ease-in', fill: 'forwards' }).onfinish = () => box.remove();
}
go.onclick = skip.onclick = close;
box.append(line, go, skip); document.body.append(box); next();
})();
