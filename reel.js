(() => {
const app = document.getElementById('app');
const make = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; };
const css = document.createElement('style');
css.textContent = `
.reel{margin:32px 0;rotate:-2deg}
.strip{direction:ltr;overflow:hidden;background:#111;padding:22px 0;position:relative;box-shadow:0 14px 40px #0008}
.strip::before,.strip::after{content:'';position:absolute;left:0;right:0;height:10px;background:repeating-linear-gradient(90deg,#f4eff8 0 12px,transparent 12px 26px)}
.strip::before{top:6px}.strip::after{bottom:6px}
.track{display:flex;width:max-content;animation:roll var(--t) linear infinite}
.strip:hover .track,.strip:active .track,.strip:focus-within .track{animation-play-state:paused}
.shot{width:220px;aspect-ratio:4/3;margin-right:10px;padding:0;position:relative;overflow:hidden;background:#333;border-radius:6px;flex:none;color:#fff;transition:scale .3s}
.shot:hover{scale:1.08}
.shot img{width:100%;height:100%;object-fit:cover}
.shot span{position:absolute;inset:auto 0 0;background:#000a;padding:2px 8px;direction:rtl}
.shot::after{content:'▶';position:absolute;inset:0;display:grid;place-content:center;font-size:2.4rem;text-shadow:0 0 16px #000;animation:beat 1.6s infinite}
@keyframes roll{to{translate:-50% 0}}
@media(max-width:600px){.shot{width:160px}}
@media(prefers-reduced-motion:reduce){.track{animation:none}.strip{overflow-x:auto}}`;
document.head.append(css);

function play(v) {
  dispatchEvent(new Event('gift-video')); // بيوقف الأغنية
  const box = make('div', 'full'), f = make('iframe', ''), x = make('button', '', 'اقفل');
  f.src = 'https://drive.google.com/file/d/' + encodeURIComponent(v.img) + '/preview';
  f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true; f.style.cssText = 'width:min(92vw,720px);height:65vh;border:0';
  x.onclick = () => box.remove();
  box.append(make('h3', '', v.title), f, x); document.body.append(box);
  box.animate([{ clipPath: 'circle(0%)' }, { clipPath: 'circle(100%)' }], { duration: 600, easing: 'ease-out' });
}

async function build() {
  const vids = (await call({ action: 'list' })).filter(i => i.type === 'reel' && i.img);
  if (!vids.length) return;
  const sec = make('section', 'reel'), strip = make('div', 'strip'), track = make('div', 'track');
  // بنكرر الفيديوهات علشان الشريط يلف من غير ما يقطع
  const half = Array.from({ length: Math.ceil(6 / vids.length) }, () => vids).flat();
  track.style.setProperty('--t', half.length * 5 + 's');
  [...half, ...half].forEach(v => {
    const b = make('button', 'shot'), img = make('img', '');
    img.src = 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(v.img) + '&sz=w600'; img.alt = v.title;
    b.onclick = () => play(v);
    b.append(img, make('span', '', v.title)); track.append(b);
  });
  strip.append(track); sec.append(make('h2', '', 'شريط حكايتنا 🎞️'), strip);
  document.getElementById('events').after(sec);
}

new MutationObserver((_, o) => { if (!app.hidden) { o.disconnect(); build().catch(() => {}); } }).observe(app, { attributes: true });
})();
