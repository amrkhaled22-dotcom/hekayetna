(() => {
const app = document.getElementById('app');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const make = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; };
const css = document.createElement('style');
css.textContent = `
.full{position:fixed;inset:0;z-index:50;background:#0f0820;color:#fff;display:grid;place-content:center;justify-items:center;gap:14px;text-align:center;padding:16px;overflow:hidden}
.full img{max-width:92vw;max-height:66vh;border-radius:8px}
.full button{width:auto}
#bar{position:fixed;top:0;right:0;height:4px;z-index:45;background:linear-gradient(90deg,#b95cf4,#ff5f92)}
.gift{text-align:center;margin:24px 0}
.gift button{font-size:6rem;background:none;width:auto;animation:wiggle 2.5s infinite}
@keyframes wiggle{70%,100%{rotate:0deg}75%,85%{rotate:-9deg}80%,90%{rotate:9deg}}`;
document.head.append(css);

// ١) الاسم بيتكوّن من نجوم
function intro() {
  const box = make('div', 'full'), cv = make('canvas', ''); box.append(cv); document.body.append(box);
  const W = cv.width = Math.min(document.documentElement.clientWidth, screen.width, 700) - 32, H = cv.height = 220, g = cv.getContext('2d');
  cv.style.maxWidth = '100%'; box.style.gridTemplateColumns = 'minmax(0,100%)';
  g.font = `700 ${W / 5}px "SF Mada",Mada,sans-serif`; g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('حكايتنا', W / 2, H / 2, W - 20);
  const d = g.getImageData(0, 0, W, H).data, pts = [];
  for (let y = 0; y < H; y += 4) for (let x = 0; x < W; x += 4) if (d[(y * W + x) * 4 + 3] > 128) pts.push({ x, y, sx: Math.random() * W, sy: Math.random() * H });
  const start = performance.now();
  let done = false;
  const end = () => { if (done) return; done = true; box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: 'forwards' }).onfinish = () => box.remove(); };
  box.onclick = end; setTimeout(end, 3600);
  (function draw(now) {
    const k = 1 - (1 - Math.min(1, Math.max(0, now - start) / 2200)) ** 4;
    g.clearRect(0, 0, W, H); g.fillStyle = '#ff9fc0';
    pts.forEach(p => g.fillRect(p.sx + (p.x - p.sx) * k, p.sy + (p.y - p.sy) * k, 3, 3));
    if (box.isConnected) requestAnimationFrame(draw);
  })(start);
}

// ٢) فيلم الذكريات
function film() {
  const cards = [...document.querySelectorAll('#memories .card')].filter(c => c.querySelector('img')).reverse();
  if (!cards.length) return alert('ضيفوا صور الأول');
  const box = make('div', 'full'), img = make('img', ''), name = make('h3', ''), x = make('button', '', 'اقفل');
  let i = 0;
  const show = () => {
    const c = cards[i++ % cards.length];
    img.src = c.querySelector('img').src; name.textContent = c.querySelector('h3').textContent;
    img.animate([{ opacity: 0, transform: 'scale(.9) rotate(-3deg)' }, { opacity: 1, transform: 'scale(1)', offset: .2 }, { opacity: 1, transform: 'scale(1.08)', offset: .9 }, { opacity: 0, transform: 'scale(1.12)' }], { duration: calm ? 1 : 4500, fill: calm ? 'forwards' : 'none' });
  };
  const t = setInterval(show, 4500); show();
  x.onclick = () => { clearInterval(t); box.remove(); };
  box.append(img, name, x); document.body.append(box);
}
const play = make('button', '', '🎬 شغّل فيلم ذكرياتنا'); play.onclick = film;

// ٣) هدية بتتفتح يوم ٢٨
const gift = make('div', 'gift'), g = make('button', '', '🎁'), note = make('p', '', 'في هدية مستنياكي... اضغطي عليها');
g.setAttribute('aria-label', 'افتحي الهدية');
g.onclick = () => {
  const d = new Date();
  if (d.getMonth() === 11 && d.getDate() >= 28) { g.textContent = '💐'; note.textContent = 'كل سنة وإنتي حبيبتي يا ندى ❤️'; video(); }
  else note.textContent = 'لسه بدري 😉 بتتفتح يوم ٢٨';
};
async function video() {
  const box = make('div', 'full'), x = make('button', '', 'اقفل'), wait = make('p', '', 'ثانية واحدة...');
  x.onclick = () => box.remove(); box.append(wait, x); document.body.append(box);
  try {
    const v = (await call({ action: 'list' })).filter(i => i.type === 'gift' && i.img).pop();
    if (!v) return box.remove();
    dispatchEvent(new Event('gift-video')); // بيوقف الأغنية
    const f = make('iframe', ''); f.src = 'https://drive.google.com/file/d/' + encodeURIComponent(v.img) + '/preview';
    f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true; f.style.cssText = 'width:min(92vw,720px);height:65vh;border:0';
    wait.replaceWith(f);
  } catch (e) { wait.textContent = e.message; }
}
gift.append(g, note);
document.getElementById('events').after(gift, play);

// ٤) الصور بتميل مع الماوس (3D)
if (calm) return;
app.addEventListener('pointermove', e => {
  const c = e.target.closest('.card'); if (!c || e.pointerType !== 'mouse') return;
  const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  c.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
});
app.addEventListener('pointerout', e => { const c = e.target.closest('.card'); if (c) c.style.transform = ''; });

// ٥) شريط بيتملي وإنت نازل
const bar = make('div', ''); bar.id = 'bar'; document.body.append(bar);
const progress = () => bar.style.width = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100 + '%';
addEventListener('scroll', progress, { passive: true }); progress();

new MutationObserver((_, o) => { if (!app.hidden) { o.disconnect(); setTimeout(() => document.fonts.load('700 40px Mada', 'حكايتنا').finally(intro), 1500); } }).observe(app, { attributes: true });
})();
