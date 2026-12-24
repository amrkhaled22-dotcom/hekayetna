(() => {
const gate = document.getElementById('gate'), app = document.getElementById('app'), msg = document.getElementById('msg');
const song = new Audio('song.mp3'); song.loop = true; song.preload = 'auto';

const btn = document.createElement('button');
btn.style.cssText = 'position:fixed;bottom:12px;right:12px;width:auto;z-index:60;border-radius:99px;padding:8px 14px';
const label = () => btn.textContent = song.paused || song.muted ? '🔇 شغّل الأغنية' : '🎵 وقف الأغنية';
btn.onclick = e => { e.stopPropagation(); if (song.paused || song.muted) { song.muted = false; song.play(); } else song.pause(); };
['play', 'pause', 'volumechange'].forEach(n => song.addEventListener(n, label));
label(); document.body.append(btn);
addEventListener('gift-video', () => song.pause());

// المتصفح مش بيسمح بالصوت غير بعد ضغطة، فبنبدأها صامتة مع زرار الدخول
gate.addEventListener('submit', () => { song.muted = true; song.play().catch(() => {}); });
new MutationObserver(() => { if (msg.textContent.includes('غلط')) song.pause(); }).observe(msg, { childList: true });
new MutationObserver((_, o) => {
  if (app.hidden) return;
  o.disconnect();
  song.muted = false; song.currentTime = 0;
  song.play().catch(() => addEventListener('pointerup', e => { if (e.target !== btn && song.paused) song.play(); }, { once: true }));
}).observe(app, { attributes: true });

// الذكريات بتتحرك
const css = document.createElement('style');
css.textContent = `
#memories .card:not(.seen){translate:110px 40px;rotate:8deg}
#memories .card:nth-child(even):not(.seen){translate:-110px 40px;rotate:-8deg}
#memories .card,#todos .card{transition:opacity 1s,translate 1s cubic-bezier(.2,1.4,.4,1),rotate 1s cubic-bezier(.2,1.4,.4,1),scale .4s}
#memories .card img{animation:ken 9s ease-in-out infinite alternate}
#memories .card h3{animation:sway 4s ease-in-out infinite}
#todos .card.seen{animation:bob 4s ease-in-out infinite}
#todos .card:nth-child(even){animation-delay:-2s}
@keyframes ken{to{transform:scale(1.12) translate(2%,-2%)}}
@keyframes sway{50%{translate:-6px 0}}
@keyframes bob{50%{transform:translateY(-8px)}}
@media(prefers-reduced-motion:reduce){#memories .card:not(.seen){translate:0;rotate:0deg}}`;
css.textContent += `
#memories .card.seen img{animation:develop 2s ease both,ken 9s ease-in-out 2s infinite alternate}
#memories .card.seen h3{animation:rise .7s .8s both}
#memories .card.seen time{display:inline-block;animation:rise .7s 1.1s both}
#memories .card.seen p{animation:rise .7s 1.4s both}
@keyframes develop{from{filter:brightness(2.4) sepia(1) blur(10px);clip-path:inset(0 0 100% 0)}45%{clip-path:inset(0)}to{filter:none;clip-path:inset(0)}}
@keyframes rise{from{opacity:0;transform:translateY(18px)}}`;
document.head.append(css);
})();
