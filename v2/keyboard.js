// Tumbleweed keyboard: an iOS-style on-screen keyboard in the app's light palette.
// It types into the focused <input>/<textarea data-kb>. The phone's own keyboard is kept away with inputmode="none";
// a physical keyboard (laptop) still works normally.
window.TWKeyboard = (() => {
  const LAYOUTS = {
    abc: [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], ['⇧', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '⌫'], ['123', 'space', 'return']],
    num: [['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'], ['-', '/', ':', ';', '(', ')', '€', '&', '@', '"'], ['#+=', '.', ',', '?', '!', '’', '⌫'], ['ABC', 'space', 'return']],
    sym: [['[', ']', '{', '}', '#', '%', '^', '*', '+', '='], ['_', '\\', '|', '~', '<', '>', '$', '£', '¥', '•'], ['123', '.', ',', '?', '!', '’', '⌫'], ['ABC', 'space', 'return']],
  };
  let el, layout = 'abc', shift = 1, caps = false, target = null, lastShiftTap = 0, lastSpace = 0, repeatT, repeatI;

  const buzz = () => { try { navigator.vibrate && navigator.vibrate(4); } catch (e) {} };
  const field = () => (target && document.contains(target)) ? target : null;
  function insert(text) {
    const f = field(); if (!f) return;
    const s = f.selectionStart ?? f.value.length, e = f.selectionEnd ?? f.value.length;
    const max = f.maxLength > 0 ? f.maxLength : Infinity;
    if (f.value.length - (e - s) + text.length > max) return;
    f.setRangeText(text, s, e, 'end');
    f.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function backspace() {
    const f = field(); if (!f) return;
    let s = f.selectionStart, e = f.selectionEnd;
    if (s === e) { if (!s) return; s = s - 1; if (/[\uDC00-\uDFFF]/.test(f.value[s]) && s > 0) s--; }
    f.setRangeText('', s, e, 'end');
    f.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function autoShift() {
    const f = field(); if (!f || caps) return;
    const before = f.value.slice(0, f.selectionStart ?? f.value.length);
    const want = !before.trim() || /[.!?]\s+$/.test(before) || /\n\s*$/.test(before);
    if (layout === 'abc' && shift !== (want ? 1 : 0)) { shift = want ? 1 : 0; render(); }
  }
  function press(k) {
    buzz();
    if (k === '⇧') {
      const now = Date.now();
      if (now - lastShiftTap < 320) { caps = true; shift = 1; } else if (caps) { caps = false; shift = 0; } else shift = shift ? 0 : 1;
      lastShiftTap = now; render(); return;
    }
    if (k === '⌫') { backspace(); autoShift(); return; }
    if (k === '123') { layout = 'num'; render(); return; }
    if (k === '#+=') { layout = 'sym'; render(); return; }
    if (k === 'ABC') { layout = 'abc'; render(); autoShift(); return; }
    if (k === 'space') {
      const f = field(), now = Date.now();
      if (f && now - lastSpace < 350 && /[A-Za-z0-9’'")] $/.test(f.value.slice(0, f.selectionStart))) { backspace(); insert('. '); }
      else insert(' ');
      lastSpace = now; if (layout !== 'abc') { layout = 'abc'; render(); } autoShift(); return;
    }
    if (k === 'return') {
      const f = field(); if (!f) return;
      if (f.tagName === 'TEXTAREA') { insert('\n'); autoShift(); }
      else {
        f.dispatchEvent(new CustomEvent('kbreturn', { bubbles: true }));
        const close = () => { removeEventListener('pointerup', close); removeEventListener('pointercancel', close); setTimeout(() => f.blur(), 120); };
        addEventListener('pointerup', close); addEventListener('pointercancel', close);
      }
      return;
    }
    insert(layout === 'abc' && shift ? k.toUpperCase() : k);
    if (layout === 'abc' && shift && !caps) { shift = 0; render(); }
    autoShift();
  }
  function label(k) {
    if (k === 'space') return 'space';
    if (k === 'return') return field() && field().tagName === 'INPUT' ? 'done' : 'return';
    if (k === '⇧') return `<svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true"><path d="M11 2 2 11h5v7h8v-7h5Z" fill="${shift ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>${caps ? '<path d="M7 19h8" stroke="currentColor" stroke-width="1.8"/>' : ''}</svg>`;
    if (k === '⌫') return '<svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true"><path d="M8 2h15a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 23 18H8l-6.5-8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m11.5 6.5 7 7m0-7-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    return layout === 'abc' && shift && k.length === 1 ? k.toUpperCase() : k;
  }
  const ARIA = { '⇧': 'Shift', '⌫': 'Delete', space: 'Space', return: 'Return', '123': 'Numbers', '#+=': 'Symbols', ABC: 'Letters' };
  let drawn = null;
  function render() {
    if (!el) return;
    if (drawn === layout) { // same keys: only update what they show
      el.querySelectorAll('.kb-key').forEach(b => { const k = b.dataset.k, h = label(k); if (b._h !== h) { b.innerHTML = h; b._h = h; } if (k === '⇧') b.classList.toggle('kb-on', !!(shift || caps)); });
      return;
    }
    drawn = layout;
    el.innerHTML = LAYOUTS[layout].map((row, r) => `<div class="kb-row kb-r${r}${layout !== 'abc' && r === 2 ? ' kb-wide' : ''}">${row.map(k => {
      const fn = ['⇧', '⌫', '123', '#+=', 'ABC', 'return'].includes(k);
      const cls = 'kb-key' + (fn ? ' kb-fn' : '') + (k === 'space' ? ' kb-space' : '') + (k === 'return' ? ' kb-ret' : '') + (k === '⇧' && (shift || caps) ? ' kb-on' : '');
      return `<button type="button" class="${cls}" data-k="${k.replace(/"/g, '&quot;')}" aria-label="${ARIA[k] || k}">${label(k)}</button>`;
    }).join('')}</div>`).join('');
  }
  function mount(container) {
    el = document.createElement('div'); el.className = 'kb'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Keyboard');
    container.appendChild(el); render();
    // iPhone drops the field's focus unless the touch itself is cancelled
    ['touchstart', 'touchend', 'mousedown'].forEach(t => el.addEventListener(t, e => e.preventDefault(), { passive: false }));
    const nearest = e => { // a tap in the gap between keys goes to the closest one
      let best = null, min = 14;
      el.querySelectorAll('.kb-key').forEach(b => { const r = b.getBoundingClientRect(), d = Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom)); if (d < min) { min = d; best = b; } });
      return best;
    };
    el.addEventListener('pointerdown', e => {
      e.preventDefault(); // keep the caret in the field
      const b = e.target.closest('.kb-key') || nearest(e); if (!b) return;
      up();
      const k = b.dataset.k;
      b.classList.add('kb-down');
      if (k.length === 1 && k !== '⌫' && k !== '⇧') { b.dataset.pop = label(k); }
      press(k);
      if (k === '⌫') { clearTimeout(repeatT); clearInterval(repeatI); repeatT = setTimeout(() => { repeatI = setInterval(() => { backspace(); }, 70); }, 420); }
    });
    const up = () => { clearTimeout(repeatT); clearInterval(repeatI); el.querySelectorAll('.kb-down').forEach(b => { b.classList.remove('kb-down'); delete b.dataset.pop; }); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', up);
    document.addEventListener('focusin', e => { const f = e.target.closest && e.target.closest('[data-kb]'); if (f) { target = f; if (layout !== 'abc') { layout = 'abc'; } caps = false; render(); autoShift(); } });
  }
  return { mount, refresh: render, focus: f => { target = f; f.focus({ preventScroll: true }); autoShift(); }, autoShift };
})();
