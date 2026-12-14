/* Motion layer: softer screen changes, things arriving one after the other,
   springy presses, a glow on the Home cards and a small burst on Right on.
   It only adds movement: the app works the same without this file. */
(() => {
  const css = `
@media (prefers-reduced-motion: no-preference) {
  /* a new screen slides in, the way you came; tabs rise and fade */
  .screen.m-fwd { animation: mFwd .52s cubic-bezier(.2,.85,.25,1) both }
  .screen.m-back { animation: mBack .52s cubic-bezier(.2,.85,.25,1) both }
  .screen.m-tab { animation: mTab .5s cubic-bezier(.2,.85,.25,1) both }
  @keyframes mFwd { from { opacity: 0; transform: translateX(34px) scale(.985) } }
  @keyframes mBack { from { opacity: 0; transform: translateX(-34px) scale(.985) } }
  @keyframes mTab { from { opacity: 0; transform: translateY(18px) scale(.985) } }

  /* lists and cards arrive one after the other */
  .m-in { animation: mIn .6s cubic-bezier(.2,.85,.25,1) both; animation-delay: calc(var(--mi, 0) * 55ms + 80ms) }
  @keyframes mIn { from { opacity: 0; transform: translateY(16px) scale(.98) } }

  /* presses feel springy */
  .btn, .go, .coin, .ysave, .prompt, .chip, .tile, #cat-rows [data-cat], #list [data-post], #months .entry, .ron, #keep, .hcard, .hli, .hmonth {
    transition: transform .45s cubic-bezier(.34,1.56,.64,1), box-shadow .3s, background-color .25s;
  }
  .btn:active, .go:active, .coin:active, .ysave:active, .prompt:active, .chip:active, .tile:active,
  #cat-rows [data-cat]:active, #list [data-post]:active, #months .entry:active, #keep:active, .hcard:active, .hli:active, .hmonth:active {
    transform: scale(.955); transition-duration: .12s;
  }

  /* the tab you pick hops */
  .nav button.on i { animation: mHop .55s cubic-bezier(.34,1.56,.64,1) }
  @keyframes mHop { 40% { transform: translateY(-5px) scale(1.12) } }

  /* a slow sunset glow moves inside today's prompt; the hand waves hello */
  .hprompt .blob { animation: mGlow 9s ease-in-out infinite alternate }
  @keyframes mGlow { 0% { transform: translate(0, 0) scale(.9) } 50% { transform: translate(-60%, 25%) scale(1.15) } 100% { transform: translate(-25%, 55%) scale(1) } }

  /* Right on: little sparks fly out of the heart */
  .m-spark { position: fixed; z-index: 90; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; pointer-events: none;
    animation: mSpark .7s cubic-bezier(.15,.8,.3,1) forwards }
  @keyframes mSpark { from { transform: translate(0,0) scale(1); opacity: 1 } to { transform: translate(var(--dx), var(--dy)) scale(.2); opacity: 0 } }
  .ron.on .ron-heart { animation: mHeart .6s cubic-bezier(.34,1.56,.64,1) }
  @keyframes mHeart { 0% { transform: scale(.6) } 45% { transform: scale(1.3) } 100% { transform: none } }
}`;
  // iPhone and iPad: Safari renders the springy, scaling motion badly (blurry text, jumps, cards shrinking while you scroll),
  // so there the motion is calmer: plain slides and fades, no overshoot, no moving glow
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) document.documentElement.classList.add('ios');
  const iosCss = `
  html.ios, html.ios * { -webkit-tap-highlight-color: transparent }
  @media (prefers-reduced-motion: no-preference) {
  html.ios .screen.m-fwd { animation: iFwd .34s cubic-bezier(.25,.8,.3,1) both }
  html.ios .screen.m-back { animation: iBack .34s cubic-bezier(.25,.8,.3,1) both }
  html.ios .screen.m-tab { animation: iFade .26s ease-out both }
  @keyframes iFwd { from { opacity: 0; transform: translate3d(24px,0,0) } }
  @keyframes iBack { from { opacity: 0; transform: translate3d(-24px,0,0) } }
  @keyframes iFade { from { opacity: 0 } }
  html.ios .m-in { animation: iIn .4s ease-out both; animation-delay: calc(var(--mi, 0) * 35ms) }
  @keyframes iIn { from { opacity: 0; transform: translate3d(0,8px,0) } }
  html.ios .btn, html.ios .go, html.ios .coin, html.ios .ysave, html.ios .prompt, html.ios .chip, html.ios .tile, html.ios .ron, html.ios #keep, html.ios .hcard, html.ios .hli, html.ios .hmonth,
  html.ios #cat-rows [data-cat], html.ios #list [data-post], html.ios #months .entry { transition: transform .18s ease-out, background-color .2s }
  html.ios .hprompt .blob { animation: none }
  html.ios .nav button.on i { animation: none }
  html.ios .ron.on .ron-heart { animation: iHeart .3s ease-out }
  @keyframes iHeart { 50% { transform: scale(1.18) } }
  }`;
  const st = document.createElement('style'); st.id = 'motion'; st.textContent = css + iosCss; document.head.appendChild(st);

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  // what arrives one after the other on each screen
  const ITEMS = '#cat-rows > *, #list > *, #list .locked > *, #months .entry, #s-home > *, #h-peek > *, .yhero, #drift .dstep, #drift-hero > *, #drift-sub > *, .fgrid > *, .dcard';

  window.TWMotion = (screen, how) => {
    if (still.matches || !screen) return;
    screen.classList.remove('m-fwd', 'm-back', 'm-tab'); void screen.offsetWidth;
    screen.classList.add('m-' + how);
    setTimeout(() => screen.classList.remove('m-' + how), 600);
    let i = 0;
    screen.querySelectorAll(ITEMS).forEach(el => {
      if (!el.offsetParent || i > 14) return;
      el.classList.remove('m-in'); el.style.setProperty('--mi', i++); void el.offsetWidth; el.classList.add('m-in');
    });
    setTimeout(() => screen.querySelectorAll('.m-in').forEach(el => el.classList.remove('m-in')), 1600);
  };

  // sparks for Right on
  document.addEventListener('click', e => {
    const b = e.target.closest('.ron'); if (!b || still.matches) return;
    requestAnimationFrame(() => {
      if (!b.classList.contains('on')) return;
      const h = (b.querySelector('.ron-heart') || b).getBoundingClientRect(), x = h.left + h.width / 2, y = h.top + h.height / 2;
      const cols = ['#F3AC86', '#C98F80', '#F4C34A', '#8C5A4F'];
      for (let k = 0; k < 12; k++) {
        const s = document.createElement('i'), a = k / 12 * Math.PI * 2 + Math.random() * .4, d = 34 + Math.random() * 26;
        s.className = 'm-spark'; s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.background = cols[k % cols.length];
        s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
        document.body.appendChild(s); setTimeout(() => s.remove(), 800);
      }
    });
  }, true);
})();
