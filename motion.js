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
  .btn, .go, .coin, .ysave, .prompt, .chip, .tile, #cat-rows [data-cat], #list [data-post], #months .entry, .ron, #keep, .quote {
    transition: transform .45s cubic-bezier(.34,1.56,.64,1), box-shadow .3s, background-color .25s;
  }
  .btn:active, .go:active, .coin:active, .ysave:active, .prompt:active, .chip:active, .tile:active,
  #cat-rows [data-cat]:active, #list [data-post]:active, #months .entry:active, #keep:active, .quote:active {
    transform: scale(.955); transition-duration: .12s;
  }

  /* the tab you pick hops */
  .nav button.on i { animation: mHop .55s cubic-bezier(.34,1.56,.64,1) }
  @keyframes mHop { 40% { transform: translateY(-5px) scale(1.12) } }

  /* a slow sunset glow moves inside the Home cards */
  .hbox .maker { position: relative; isolation: isolate }
  .hbox .maker::before {
    content: ""; position: absolute; z-index: -1; width: 120%; aspect-ratio: 1; left: -10%; top: -45%;
    border-radius: 50%; pointer-events: none; filter: blur(6px);
    background: radial-gradient(circle at center, rgba(243,172,134,.75), rgba(243,172,134,0) 62%);
    animation: mGlow 9s ease-in-out infinite alternate;
  }
  .hbox .maker.b::before { background: radial-gradient(circle at center, rgba(243,140,96,.55), rgba(243,140,96,0) 60%); animation-duration: 6s }
  @keyframes mGlow { 0% { transform: translate(-18%, 0) scale(.9) } 50% { transform: translate(14%, 8%) scale(1.05) } 100% { transform: translate(-4%, 18%) scale(.95) } }

  /* Right on: little sparks fly out of the heart */
  .m-spark { position: fixed; z-index: 90; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; pointer-events: none;
    animation: mSpark .7s cubic-bezier(.15,.8,.3,1) forwards }
  @keyframes mSpark { from { transform: translate(0,0) scale(1); opacity: 1 } to { transform: translate(var(--dx), var(--dy)) scale(.2); opacity: 0 } }
  .ron.on .ron-heart { animation: mHeart .6s cubic-bezier(.34,1.56,.64,1) }
  @keyframes mHeart { 0% { transform: scale(.6) } 45% { transform: scale(1.3) } 100% { transform: none } }
}`;
  const st = document.createElement('style'); st.id = 'motion'; st.textContent = css; document.head.appendChild(st);

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  // what arrives one after the other on each screen
  const ITEMS = '#cat-rows > *, #list > *, #list .locked > *, #months .entry, #h-today > *, .yhero, #drift .dstep, #drift-hero > *, #drift-sub > *, .fgrid > *, .dcard';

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
