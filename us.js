(() => {
// ✏️ غيروا الكلام ده بكلامكم
const LOVE = ['بحبك يا ندى', 'إنتي أماني', 'ضحكتك بتظبط يومي', 'وحشتيني حتى وإنتي معايا', 'اختارتك وهختارك كل مرة', 'إنتي أحلى صدفة', 'وجودك مخلي الدنيا أهون', 'نفسي أكبر معاكي', 'قلبي عارف طريقك', 'إنتي بيتي'];
const LETTERS = [
  ['تكوني زعلانة', 'مهما كان اللي مزعلك، أنا في صفك. كلميني ونحلها سوا.'],
  ['أكون واحشك', 'وإنتي كمان واحشاني. رني عليا دلوقتي، من غير ما تفكري.'],
  ['تكوني متضايقة مني', 'حقك عليا. قوليلي اللي ضايقك، وأنا هسمعك للآخر.'],
  ['ماتعرفيش تنامي', 'غمضي عينك وافتكري أحلى يوم لينا. تصبحي على خير يا حبيبتي.'],
  ['تشكي في نفسك', 'بصي لنفسك بعيني: شاطرة وجميلة وتقدري.']
];
const app = document.getElementById('app');
const make = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const anim = (e, frames, opts) => { if (!calm) return e.animate(frames, opts); };
const css = document.createElement('style');
css.textContent = `
.love{text-align:center;margin:48px 0}
.bigheart{width:auto;background:none;font-size:8rem;line-height:1.2;padding:0;animation:beat 1.2s infinite;filter:drop-shadow(0 0 24px #ff5f9288)}
.words{font-size:1.6rem;color:var(--rose);min-height:3.4em}
.letters{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}
.env{background:linear-gradient(160deg,#ff8fb3,#b95cf4);color:#fff;padding:30px 8px 14px;border-radius:12px;position:relative;overflow:hidden;transition:translate .3s}
.env::before{content:'';position:absolute;inset:0 0 auto;height:34px;background:#ffffff55;clip-path:polygon(0 0,100% 0,50% 100%)}
.env:hover{translate:0 -6px}
.paper{background:#fff8f0;color:#3a1648;border-radius:10px;padding:28px 22px;max-width:380px;font-size:1.3rem}`;
document.head.append(css);

const sec = make('section', 'love');
const heart = make('button', 'bigheart', '❤️'); heart.setAttribute('aria-label', 'دوسي على القلب');
const words = make('p', 'words', 'دوسي على قلبي'); words.setAttribute('aria-live', 'polite');
const shapes = ['❤️', '💖', '💘', '💝', '💗', '💓', '💞', '❤️‍🔥', '🫶'];
let bag = [], k = 0;
heart.onclick = () => {
  if (!bag.length) bag = [...LOVE].sort(() => Math.random() - .5); // من غير تكرار لحد ما يخلصوا
  words.textContent = bag.pop();
  heart.textContent = shapes[++k % shapes.length];
  anim(words, [{ transform: 'scale(.3) rotate(-8deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 600, easing: 'cubic-bezier(.2,1.6,.4,1)' });
  const r = heart.getBoundingClientRect();
  for (let i = 0; i < 14 && !calm; i++) {
    const s = make('span', '', shapes[i % shapes.length]), a = i / 14 * Math.PI * 2;
    s.style.cssText = `position:fixed;pointer-events:none;z-index:32;left:${r.left + r.width / 2 - 12}px;top:${r.top + r.height / 2 - 12}px;font-size:22px`;
    document.body.append(s);
    s.animate([{ transform: 'scale(.2)' }, { transform: `translate(${Math.cos(a) * 140}px,${Math.sin(a) * 140}px) scale(1.2)`, opacity: 0 }], { duration: 900, easing: 'ease-out' }).onfinish = () => s.remove();
  }
};

const grid = make('div', 'letters');
LETTERS.forEach(([when, text]) => {
  const b = make('button', 'env', 'لما ' + when);
  b.onclick = () => {
    const box = make('div', 'full'), paper = make('div', 'paper', text), x = make('button', '', 'اقفلي الجواب');
    x.onclick = () => box.remove(); box.append(paper, x); document.body.append(box);
    anim(paper, [{ transform: 'translateY(60vh) rotate(-12deg) scale(.3)' }, { transform: 'none' }], { duration: 800, easing: 'cubic-bezier(.2,1.3,.4,1)' });
  };
  grid.append(b);
});
sec.append(heart, words, make('h2', '', 'جوابات ليكي: افتحيها...'), grid);
app.append(sec);
})();
