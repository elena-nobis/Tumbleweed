// Tumbleweed – the full app, built from the Figma prototype.
{
const D = window.TW_DATA;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- dates (local, never UTC) ---------- */
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
const diffDays = (a, b) => Math.round((parse(a) - parse(b)) / 864e5);
const today = () => ymd(new Date());
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const nice = s => { const d = parse(s); return MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); };
const longDay = s => { const d = parse(s); return WEEK[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; };
const shortDay = s => { const d = parse(s); return WEEK[d.getDay()].slice(0, 3) + ', ' + d.getDate() + ' ' + MON[d.getMonth()]; };
const clock = () => { const d = new Date(); return d.getHours() + ':' + pad(d.getMinutes()); };

/* ---------- artwork ---------- */
const WEED = (sw = 2.2) => `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="${sw}" stroke-linecap="round"><path d="M5 22C8 8 30 2 41 12C48 20 44 38 30 43C16 47 4 36 7 25"/><path d="M10 14C20 6 38 10 40 24C42 36 26 44 15 37C7 31 11 20 22 17"/><path d="M22 17C32 15 36 28 28 33C20 37 15 27 21 23"/><path d="M4 30C14 40 34 42 44 30"/><path d="M14 5C10 20 16 38 30 45"/><path d="M34 4C40 16 36 34 22 44"/><path d="M6 16 13 19M42 15 35 20M40 36 33 32M9 37 16 32M24 3 25 10M26 46 24 39"/></g></svg>`;
const ANIMALS = {
  Panda: '<circle cx="15.5" cy="13.5" r="8.5" fill="#1A1A1A"/><circle cx="46.5" cy="13.5" r="8.5" fill="#1A1A1A"/><ellipse cx="31" cy="34" rx="26" ry="23" fill="#1A1A1A"/><ellipse cx="31" cy="34" rx="22.5" ry="19.5" fill="#FAFAFA"/><ellipse cx="22" cy="32" rx="6" ry="8" transform="rotate(30 22 32)" fill="#1A1A1A"/><ellipse cx="40" cy="32" rx="6" ry="8" transform="rotate(-30 40 32)" fill="#1A1A1A"/><circle cx="22.75" cy="31.75" r="2.25" fill="#FAFAFA"/><circle cx="39.25" cy="31.75" r="2.25" fill="#FAFAFA"/><ellipse cx="31" cy="42.75" rx="4" ry="2.75" fill="#1A1A1A"/><path d="M26 46C27.7 47.7 29.3 47.7 31 46C32.7 47.7 34.3 47.7 36 46" stroke-width="1.9" stroke-linecap="round" stroke="#1A1A1A"/>',
  Cheetah: '<circle cx="15.5" cy="13.5" r="6.5" fill="#1A1A1A"/><circle cx="46.5" cy="13.5" r="6.5" fill="#1A1A1A"/><ellipse cx="31" cy="33" rx="25" ry="23" fill="#1A1A1A"/><ellipse cx="31" cy="33" rx="22" ry="20" fill="#FAFAFA"/><circle cx="20.75" cy="17.75" r="1.75" fill="#1A1A1A"/><circle cx="27.5" cy="15.5" r="1.5" fill="#1A1A1A"/><circle cx="34.5" cy="15.5" r="1.5" fill="#1A1A1A"/><circle cx="41.75" cy="17.75" r="1.75" fill="#1A1A1A"/><circle cx="14.5" cy="31.5" r="1.5" fill="#1A1A1A"/><circle cx="47.5" cy="31.5" r="1.5" fill="#1A1A1A"/><path d="M22.9 31C21.9 36.3 22.7 41.3 25.4 46" stroke-width="2.6" stroke-linecap="round" stroke="#1A1A1A"/><path d="M38 31C39 36.3 38.2 41.3 35.5 46" stroke-width="2.6" stroke-linecap="round" stroke="#1A1A1A"/><path d="M27.5 38H34.5L31 42Z" fill="#1A1A1A"/><circle cx="23" cy="28" r="3" fill="#1A1A1A"/><circle cx="39" cy="28" r="3" fill="#1A1A1A"/><path d="M31 42V44M31 44C29.3 45.7 27.8 46 26.5 45M31 44C32.7 45.7 34.2 46 35.5 45" stroke-width="1.8" stroke-linecap="round" stroke="#1A1A1A"/>',
  Dog: '<path d="M15 11C7 12.3 3.4 19 4 31C4.7 37.7 7.4 40 12 38C14 30 16 22.3 18 15Z" fill="#1A1A1A"/><path d="M46 11C54 12.3 57.7 19 57 31C56.3 37.7 53.7 40 49 38C47 30 45 22.3 43 15Z" fill="#1A1A1A"/><ellipse cx="31" cy="31" rx="20" ry="23" fill="#1A1A1A"/><ellipse cx="31" cy="31" rx="17" ry="20" fill="#FAFAFA"/><ellipse cx="37.5" cy="26" rx="6.5" ry="6" fill="#1A1A1A"/><ellipse cx="31" cy="38.5" rx="5" ry="3.5" fill="#1A1A1A"/><circle cx="23.5" cy="27" r="2.5" fill="#1A1A1A"/><circle cx="37.5" cy="26.5" r="2.5" fill="#FAFAFA"/><path d="M31 42V44M31 44C29 46 27.3 46.3 26 45M31 44C33 46 34.7 46.3 36 45" stroke-width="1.8" stroke-linecap="round" stroke="#1A1A1A"/>',
  Cat: '<path d="M9 30 12 5 27 16Z" fill="#1A1A1A"/><path d="M53 30 50 5 35 16Z" fill="#1A1A1A"/><path d="M13.5 21 15 11 22 16Z" fill="#FAFAFA"/><path d="M48.5 21 47 11 40 16Z" fill="#FAFAFA"/><ellipse cx="31" cy="34" rx="23" ry="20" fill="#1A1A1A"/><path d="M28.5 37H33.5L31 40Z" fill="#FAFAFA"/><path d="M21 39 12 37M21 42 12 43M41 39 50 37M41 42 50 43" stroke-width="1.3" stroke-linecap="round" stroke="#FAFAFA"/><ellipse cx="22" cy="29" rx="5" ry="4" fill="#FAFAFA"/><ellipse cx="40" cy="29" rx="5" ry="4" fill="#FAFAFA"/><ellipse cx="22" cy="29" rx="1.5" ry="3.5" fill="#1A1A1A"/><ellipse cx="40" cy="29" rx="1.5" ry="3.5" fill="#1A1A1A"/><path d="M31 40V42M31 42C29.7 43.3 28.3 43.7 27 43M31 42C32.3 43.3 33.7 43.7 35 43" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/>',
  Sloth: '<ellipse cx="31" cy="32" rx="24" ry="23" fill="#1A1A1A"/><ellipse cx="31" cy="33" rx="19" ry="17" fill="#FAFAFA"/><path d="M13.8 23.1C18.5 19.8 22.8 20.4 26.8 25.1C24.1 28.4 20.1 29.8 14.8 29.1C12.8 27.8 12.5 25.8 13.8 23.1Z" fill="#1A1A1A"/><path d="M47 23.1C42.3 19.8 38 20.4 34 25.1C36.7 28.4 40.7 29.8 46 29.1C48 27.8 48.3 25.8 47 23.1Z" fill="#1A1A1A"/><ellipse cx="31" cy="37" rx="4" ry="3" fill="#1A1A1A"/><circle cx="22.25" cy="28.25" r="2.25" fill="#FAFAFA"/><circle cx="39.75" cy="28.25" r="2.25" fill="#FAFAFA"/><path d="M25 42C29 45.3 33 45.3 37 42" stroke-width="1.8" stroke-linecap="round" stroke="#1A1A1A"/>',
  Turtle: '<path d="M2 46C3.3 23.3 13 11.3 31 10C49 11.3 58.7 23.3 60 46Z" fill="#1A1A1A"/><path d="M13 38 18 24M18 24 31 19M18 24 10 20M31 19 44 24M31 19V12M44 24 49 38M44 24 52 20" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/><ellipse cx="31" cy="42" rx="16" ry="14" fill="#1A1A1A"/><ellipse cx="31" cy="42" rx="13.5" ry="11.5" fill="none" stroke-width="2.5" stroke="#FAFAFA"/><circle cx="24" cy="39" r="4" fill="#FAFAFA"/><circle cx="38" cy="39" r="4" fill="#FAFAFA"/><circle cx="24.25" cy="39.25" r="1.75" fill="#1A1A1A"/><circle cx="38.25" cy="39.25" r="1.75" fill="#1A1A1A"/><path d="M25 49C29 51 33 51 37 49" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/>',
  Snail: '<circle cx="31" cy="23" r="20" fill="#1A1A1A"/><path d="M31 23C33 23 34 22 34 20C34 17.3 32.7 16 30 16C26.7 16 25 17.7 25 21C25 25 27.3 27 32 27C36.7 27 39 24.7 39 20" stroke-width="2" stroke-linecap="round" stroke="#FAFAFA"/><path d="M24 33 19 24M38 33 43 24" stroke-width="1.8" stroke-linecap="round" stroke="#FAFAFA"/><circle cx="19" cy="23" r="2.5" fill="#FAFAFA"/><circle cx="43" cy="23" r="2.5" fill="#FAFAFA"/><ellipse cx="31" cy="44" rx="17" ry="13" fill="#1A1A1A"/><ellipse cx="31" cy="44" rx="14.5" ry="10.5" fill="none" stroke-width="2.5" stroke="#FAFAFA"/><circle cx="24" cy="41.5" r="3.5" fill="#FAFAFA"/><circle cx="38" cy="41.5" r="3.5" fill="#FAFAFA"/><circle cx="24.25" cy="41.75" r="1.75" fill="#1A1A1A"/><circle cx="38.25" cy="41.75" r="1.75" fill="#1A1A1A"/><path d="M27 49C29.7 51 32.3 51 35 49" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/>',
  Lizard: '<path d="M29.1 58C17.1 54.7 9.5 46 6.1 32C4.8 17.3 12.5 8.7 29.1 6C45.8 8.7 53.5 17.3 52.1 32C48.8 46 41.1 54.7 29.1 58Z" fill="#1A1A1A"/><circle cx="26" cy="12" r="1.5" fill="#FAFAFA"/><circle cx="31" cy="10.5" r="1.5" fill="#FAFAFA"/><circle cx="36" cy="12" r="1.5" fill="#FAFAFA"/><circle cx="28.5" cy="17" r="1.5" fill="#FAFAFA"/><circle cx="33.5" cy="17" r="1.5" fill="#FAFAFA"/><ellipse cx="17" cy="29.5" rx="6" ry="6.5" fill="#FAFAFA"/><ellipse cx="45" cy="29.5" rx="6" ry="6.5" fill="#FAFAFA"/><ellipse cx="17" cy="29.5" rx="1.5" ry="5.5" fill="#1A1A1A"/><ellipse cx="45" cy="29.5" rx="1.5" ry="5.5" fill="#1A1A1A"/><path d="M19 40C27 43.3 35 43.3 43 40" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/>',
  Rock: '<path d="M5 43C2.3 33.7 5 26.3 13 21C18.3 13 25.7 10.3 35 13C45.7 14.3 51.7 20.3 53 31C55.7 40.3 52.3 46.3 43 49H15C9.7 49 6.3 47 5 43Z" fill="#1A1A1A"/><path d="M40 21C44 22.3 46.7 24.7 48 28" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/><circle cx="24" cy="32" r="2" fill="#FAFAFA"/><circle cx="38" cy="32" r="2" fill="#FAFAFA"/><path d="M27 40H35" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/>',
};
const animal = name => `<svg viewBox="0 0 62 62" width="100%" height="100%" fill="none" aria-hidden="true">${(ANIMALS[name] || ANIMALS.Panda)
  .replace(/fill="#1A1A1A"/g, 'fill="currentColor"').replace(/stroke="#1A1A1A"/g, 'stroke="currentColor"')
  .replace(/fill="#FAFAFA"/g, 'style="fill:var(--bg)"').replace(/stroke="#FAFAFA"/g, 'style="stroke:var(--bg)"')}</svg>`;
const ICON = {
  'Friendship': '<circle cx="12" cy="11" r="5"/><circle cx="25" cy="11" r="5"/><path d="M3 30c0-7 4-11 9-11 3 0 5 1 6.5 3M18 30c0-7 3-11 7-11s8 4 8 11"/>',
  'Family': '<path d="M4 17 18 5l14 12M8 14v16h20V14M15 30v-8h6v8"/>',
  'Arts & Crafts': '<path d="M18 4C9 4 3 10 3 17c0 8 7 14 14 14 3 0 3.6-2.3 2.4-4.7-1.2-2.3.6-4.6 3.6-4.6H27c3.5 0 4.7-2.4 4.7-4.7C31.7 9.4 25.8 4 18 4Z"/><circle cx="10" cy="15" r="1.6"/><circle cx="16" cy="10" r="1.6"/><circle cx="24" cy="11" r="1.6"/>',
  'Nature': '<path d="M2 30 13 12l6 9 5-7 10 16Z"/><circle cx="27" cy="7" r="3"/>',
  'Love': '<path d="M18 31C7 24 3 18 3 12c0-5 3.6-8.5 8-8.5 3 0 5.6 1.8 7 4.2 1.4-2.4 4-4.2 7-4.2 4.4 0 8 3.5 8 8.5 0 6-4 12-15 19Z"/>',
  'Sanctuary': '<path d="M13 31V15h10v16M10 31h16M18 15v-3"/><path d="M18 11c-2-2-2-4.5 0-7 2 2.5 2 5 0 7Z"/>',
};
const catIcon = c => `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[c] || ''}</svg>`;

/* ---------- tumbleweed animations ---------- */
let anims = [];
function stopAnims() { anims.forEach(a => a.cancel()); anims = []; }
function playRoll(stage) {
  stage.innerHTML = '<div class="shadow"></div><div class="mover">' + WEED(2.4) + '</div>';
  const m = stage.querySelector('.mover'), sh = stage.querySelector('.shadow');
  const k = stage.clientWidth / 334, T = 4.8;
  // time, x, y (up = negative), easing into next key: slow rise, fast fall
  const P = [[0, -90, 0, 'linear'], [.8, 20, 0, 'ease-in-out'], [1.4, 80, -72, 'ease-in'], [1.64, 140, 0, 'ease-in-out'], [2.14, 195, -54, 'ease-in'], [2.35, 245, 0, 'ease-in-out'], [2.77, 290, -38, 'ease-in'], [2.96, 330, 0, 'linear'], [3.6, 430, 0, 'linear'], [T, 430, 0, 'linear']];
  anims.push(m.animate(P.map(([t, x, y, e]) => ({ offset: t / T, transform: `translate(${x * k}px,${y}px) rotate(${x * 1.6}deg)`, easing: e })), { duration: T * 1000, iterations: Infinity }));
  anims.push(sh.animate(P.map(([t, x, y, e]) => ({ offset: t / T, transform: `translateX(${x * k + 6}px) scaleX(${1 + y / 150})`, opacity: .14 * (1 + y / 110), easing: e })), { duration: T * 1000, iterations: Infinity }));
}
function playFire(stage) {
  const F = 'M12 0C14 8 24 14 24 24C24 31 18.6 36 12 36C5.4 36 0 31 0 24C0 14 10 8 12 0Z';
  const fl = [['C', 167, 76, 124], ['L', 141, 48, 76], ['R', 193, 44, 66]];
  const layers = [['#C98F80', 1], ['#F3AC86', .66], ['#FBF3DC', .34]];
  let flames = '';
  for (const [c, f] of layers) for (const [n, cx, w, h] of fl) {
    const W = w * f, H = h * f;
    flames += `<g transform="translate(${cx - W / 2} ${150 - H}) scale(${W / 24} ${H / 36})"><path class="fl fl-${n}" d="${F}" fill="${c}"/></g>`;
  }
  stage.innerHTML = `<svg viewBox="0 0 334 170" preserveAspectRatio="xMidYMax meet" style="position:absolute;inset:0;overflow:visible">
    <ellipse cx="167" cy="150" rx="44" ry="3" fill="#3A2E2B" opacity=".12"/>
    <g class="ash"><path d="M119 151C125 139 139 129 167 129C195 129 209 139 215 151Z" fill="#6E6460"/><path d="M147 146C150 140 158 136 167 136C176 136 184 140 187 146Z" fill="#A39A93"/></g>
    ${flames}
    <g class="weed" style="color:#3A2E2B"><svg x="125" y="66" width="84" height="84" viewBox="0 0 48 48" fill="none">${WEED(2).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>
    <g class="emb"><circle cx="152" cy="141" r="2.6" fill="#F3AC86"/><circle cx="173" cy="137" r="2.6" fill="#F3AC86"/><circle cx="187" cy="144" r="2.6" fill="#F3AC86"/></g>
  </svg>`;
  const T = 5.8, o = t => t / T, opt = { duration: T * 1000, iterations: Infinity };
  const css = el => { el.style.transformBox = 'fill-box'; el.style.transformOrigin = '50% 100%'; };
  const mul = { C: [1, 1], L: [1.08, .9], R: [.92, 1.12] };
  stage.querySelectorAll('.fl').forEach(p => {
    css(p); const [a, b] = mul[p.classList[1].slice(3)];
    const K = [[0, 0, 0, 'linear'], [.6, 0, 0, 'ease-in-out'], [1.6, .5, .42, 'ease-in-out'], [2.4, 1, 1, 'ease-in-out'], [2.7, .92 * a, 1.12 * b, 'ease-in-out'], [3, 1.04, .94, 'ease-in-out'], [3.3, .95 * b, 1.08 * a, 'ease-in'], [3.55, .42, .3, 'ease-in'], [3.8, 0, 0, 'linear'], [T, 0, 0, 'linear']];
    anims.push(p.animate(K.map(([t, x, y, e]) => ({ offset: o(t), transform: `scale(${x},${y})`, easing: e })), opt));
  });
  const w = stage.querySelector('.weed');
  anims.push(w.animate([{ offset: 0, opacity: 1, transform: 'none' }, { offset: o(3.3), opacity: 1, transform: 'none', easing: 'ease-in' }, { offset: o(3.55), opacity: .3, transform: 'translateY(8px)' }, { offset: o(3.8), opacity: 0, transform: 'translateY(16px)' }, { offset: o(5.1), opacity: 0, transform: 'translateY(16px)', easing: 'ease-in-out' }, { offset: 1, opacity: 1, transform: 'none' }], opt));
  const ash = stage.querySelector('.ash'); css(ash);
  anims.push(ash.animate([{ offset: 0, transform: 'scale(0)' }, { offset: o(3.3), transform: 'scale(0)', easing: 'ease-in' }, { offset: o(3.55), transform: 'scale(.6)' }, { offset: o(3.8), transform: 'scale(1)' }, { offset: o(5.1), transform: 'scale(1)', easing: 'ease-in-out' }, { offset: 1, transform: 'scale(0)' }], opt));
  const em = stage.querySelector('.emb');
  anims.push(em.animate([{ offset: 0, opacity: 0 }, { offset: o(3.75), opacity: 0 }, { offset: o(3.9), opacity: 1 }, { offset: o(4.3), opacity: .4 }, { offset: o(4.7), opacity: 1 }, { offset: o(5.1), opacity: 0 }, { offset: 1, opacity: 0 }], opt));
}
/* ---------- storage ---------- */
const KEY = 'tumbleweed.site.v1';
let MEM = null;
const load = () => { try { const r = localStorage.getItem(KEY); return r ? JSON.parse(r) : MEM; } catch (e) { return MEM; } };
const save = () => { MEM = S; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
function seed() {
  const shift = diffDays(addDays(today(), -1), D.SEED_END);
  const posts = [];
  D.H.forEach(([d, v], i) => {
    const date = addDays(d, shift);
    if (v.m) posts.push({ id: 'h' + i + 'm', date, time: (8 + (i * 5) % 14) + ':' + pad((i * 17) % 60), kind: 'm', title: v.m[0], cat: v.m[1], body: v.m[2] });
    if (v.b) posts.push({ id: 'h' + i + 'b', date, kind: 'b', title: v.b });
  });
  return { v: 1, nick: 'Everyman', animal: 'Panda', since: addDays(D.H[0][0], shift), posts, coins: 1, coinDay: null, level: 0, praised: {}, hidden: {}, streakShown: null, checkin: null, banner: true, praiseTotal: 132 };
}
let S = load() || seed(); save();

/* ---------- helpers ---------- */
const byDate = () => { const m = {}; for (const p of S.posts) (m[p.date] = m[p.date] || []).push(p); return m; };
function rolling() {
  const m = byDate(); let d = today();
  if (!m[d]) d = addDays(d, -1);
  let n = 0; while (m[d]) { n++; d = addDays(d, -1); }
  return n;
}
const rollText = n => n ? `${n} day${n > 1 ? 's' : ''} rolling` : 'Not rolling yet';
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function popover(html, anchor) {
  const p = $('#pop'); p.innerHTML = html; p.classList.toggle('mid', !anchor);
  const app = $('#app').getBoundingClientRect();
  if (anchor) { const r = anchor.getBoundingClientRect(); p.style.top = (r.bottom - app.top + 10) + 'px'; p.style.left = ''; p.style.right = ''; }
  else { p.style.top = '38%'; p.style.right = 'auto'; p.style.left = '50%'; p.style.transform = 'translateX(-50%)'; }
  if (anchor) p.style.transform = '';
  $('#popw').classList.add('on');
}
$('#popw').addEventListener('click', () => $('#popw').classList.remove('on'));
const COIN_TEXT = 'Seven days rolling and you get your first coin. After that it’s one a day, as long as you keep rolling.';

/* ---------- router ---------- */
let stack = [], cur = null;
const NAV = { checkin: 'you', category: 'you', record: 'you', you: 'you', drift: 'you', mine: 'you', mellows: 'mellows', list: 'mellows', post: 'mellows', sent: 'mellows' };
const KB = { write: '#w-title', bname: '#b-title' };
function go(name, o = {}) {
  if (o.reset) stack = []; else if (cur && cur !== name && !o.replace) stack.push(cur);
  show(name, false, o);
}
function back() { const p = stack.pop(); show(p || 'you', true); }
function show(name, isBack, o = {}) {
  closeDay(); closeCompose(); closeMenu(); $('#popw').classList.remove('on'); clearTimeout(sentT);
  $$('.screen').forEach(s => s.classList.toggle('on', s.id === 's-' + name));
  cur = name;
  const tab = NAV[name];
  $('#nav').classList.toggle('on', !!tab);
  $$('.nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab && (name === 'you' || name === 'mellows' || name === 'list' || name === 'post' || name === 'mine' || name === 'drift' || name === 'sent')));
  const kb = KB[name];
  $('#kbdock').classList.toggle('on', !!kb);
  if (kb) requestAnimationFrame(() => { $('#app').style.setProperty('--kbh', $('#kbdock').offsetHeight + 'px'); });
  if (R[name]) R[name](isBack, o);
  if (kb && !isBack) setTimeout(() => TWKeyboard.focus($(kb)), 60);
}
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { const t = g.dataset.go; go(t, { reset: t === 'you' || t === 'checkin' }); return; }
  if (e.target.closest('[data-back]')) { back(); return; }
  const tb = e.target.closest('[data-tab]'); if (tb) go(tb.dataset.tab, { reset: true });
});

/* ---------- screens ---------- */
const R = {};
let draft = { title: '', body: '', cat: null };

R.checkin = () => { S.checkin = today(); save(); };

// 06 write a mellow
$('#prompts').innerHTML = D.PROMPTS.map((p, i) => `<button class="prompt" data-p="${i}">${esc(p)}</button>`).join('');
let promptT = null;
function autoPrompts() {
  clearInterval(promptT); let i = 0;
  promptT = setInterval(() => { const c = $('#prompts'); if (cur !== 'write') return clearInterval(promptT); i = (i + 1) % D.PROMPTS.length; c.scrollTo({ left: c.children[i].offsetLeft - c.children[0].offsetLeft, behavior: 'smooth' }); }, 3800);
}
$('#prompts').addEventListener('pointerdown', () => clearInterval(promptT));
$('#prompts').addEventListener('click', e => {
  const b = e.target.closest('.prompt'); if (!b) return;
  $$('.prompt').forEach(x => x.classList.toggle('on', x === b));
  $('#w-body').placeholder = b.textContent; TWKeyboard.focus($('#w-body'));
});
R.write = isBack => {
  if (isBack) return;
  draft = { title: '', body: '', cat: null };
  $('#w-title').value = ''; $('#w-body').value = ''; $('#w-body').placeholder = 'Lay it on me, man…';
  $$('.prompt').forEach(x => x.classList.remove('on')); $('#prompts').scrollLeft = 0; $('#w-go').disabled = true; autoPrompts();
};
$('#w-body').addEventListener('input', e => { $('#w-go').disabled = !e.target.value.trim(); });
$('#w-title').addEventListener('kbreturn', () => TWKeyboard.focus($('#w-body')));
$('#w-title').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); TWKeyboard.focus($('#w-body')); } });
$('#w-go').onclick = () => {
  draft.body = $('#w-body').value.trim();
  draft.title = $('#w-title').value.trim() || draft.body.split(/\s+/).slice(0, 5).join(' ').replace(/[.,;:!?]$/, '') + '…';
  go('category');
};

// 07.1 category
$('#cat-opts').innerHTML = D.CATS.map(c => `<button class="cat-opt" data-c="${esc(c.id)}"><span class="cat-ic">${catIcon(c.id)}</span>${esc(c.id)}<span class="rad"></span></button>`).join('');
$('#cat-opts').addEventListener('click', e => {
  const b = e.target.closest('.cat-opt'); if (!b) return;
  draft.cat = b.dataset.c; $$('.cat-opt').forEach(x => x.classList.toggle('on', x === b)); $('#cat-go').disabled = false;
});
R.category = isBack => { if (!isBack) { $$('.cat-opt').forEach(x => x.classList.toggle('on', x.dataset.c === draft.cat)); $('#cat-go').disabled = !draft.cat; } };
$('#cat-go').onclick = () => post({ kind: 'm', title: draft.title, body: draft.body, cat: draft.cat });

// 06b record a bummer (nothing is kept but the title)
let rec = null, recT = 0, recTimer = null;
const fmt = s => Math.floor(s / 60) + ':' + pad(s % 60);
function recUI(on) {
  $('#rec').classList.toggle('on', on);
  $('#rec-label').textContent = on ? 'I’m all ears… tap when you’re done' : 'Whenever you’re ready, man';
  $('#rec-btn').setAttribute('aria-label', on ? 'Stop' : 'Record');
}
R.record = isBack => { stopRec(true); recUI(false); $('#rec-time').innerHTML = '&nbsp;'; };
async function startRec() {
  rec = null;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    rec = new MediaRecorder(stream);
    rec.onstop = () => stream.getTracks().forEach(t => t.stop()); // the audio rolls away: never stored
    rec.start();
  } catch (e) { rec = null; }
  recT = 0; $('#rec-time').textContent = '0:00'; recUI(true);
  recTimer = setInterval(() => { recT++; $('#rec-time').textContent = fmt(recT); if (recT >= 180) stopRec(); }, 1000);
}
function stopRec(silent) {
  const was = !!recTimer; clearInterval(recTimer); recTimer = null;
  if (rec && rec.state !== 'inactive') rec.stop(); rec = null;
  recUI(false);
  if (was && !silent) setTimeout(() => go('bname'), 300);
}
$('#rec-btn').onclick = () => { if (recTimer) stopRec(); else startRec(); };

// 06c name the bummer
R.bname = isBack => { if (isBack) return; $('#b-title').value = ''; $('#b-go').disabled = true; };
$('#b-title').addEventListener('input', e => { $('#b-go').disabled = !e.target.value.trim(); });
const nameDone = () => { if (!$('#b-go').disabled) $('#b-go').click(); };
$('#b-title').addEventListener('kbreturn', nameDone);
$('#b-title').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); nameDone(); } });
$('#b-go').onclick = () => post({ kind: 'b', title: $('#b-title').value.trim() });

// save, then the tumbleweed the first time each day
function post(p) {
  p.id = 'u' + Date.now(); p.date = today(); p.time = clock();
  S.posts.push(p); S.checkin = today();
  if (rolling() >= 7 && S.coinDay !== today()) { S.coins++; S.coinDay = today(); }
  const first = S.streakShown !== today();
  S.streakShown = today(); save();
  if (first) go('streak', { reset: true, kind: p.kind });
  else { go('you', { reset: true }); toast(p.kind === 'm' ? 'Nice one, man. It’s on the calendar.' : 'Let it roll away, man.'); }
}
R.streak = (isBack, o) => {
  stopAnims();
  const n = rolling();
  $('#st-title').textContent = rollText(n) + '.';
  $('#st-sub').textContent = n >= 7 ? 'There’s a coin in it for you today, man.' : 'Keep rolling all week and there’s a coin in it for you.';
  requestAnimationFrame(() => (o.kind === 'b' ? playFire : playRoll)($('#stage')));
};

/* ---------- 11.2 You ---------- */
R.you = () => {
  stopAnims();
  $('#me-ani').innerHTML = animal(S.animal); $('#nav-ani').innerHTML = animal(S.animal);
  $('#me-nick').textContent = S.nick;
  $('#me-since').textContent = 'Taking it easy since ' + nice(S.since);
  const n = rolling();
  $('#me-roll').textContent = rollText(n);
  $('#me-meter').style.width = Math.max(4, Math.min(100, n / 7 * 100)) + '%';
  $('#coin-n').textContent = S.coins;
  renderCal();
};
function renderCal() {
  const m = byDate(), t = today();
  const first = parse(S.since); first.setDate(1);
  const end = parse(t);
  let html = '';
  for (let y = end.getFullYear(), mo = end.getMonth(); ; mo--) {
    if (mo < 0) { mo = 11; y--; }
    if (new Date(y, mo, 1) < first) break;
    const n = new Date(y, mo + 1, 0).getDate();
    let mc = 0, bc = 0, cells = '';
    const lead = (new Date(y, mo, 1).getDay() + 6) % 7;
    for (let i = 0; i < lead; i++) cells += '<span></span>';
    for (let d = 1; d <= n; d++) {
      const ds = y + '-' + pad(mo + 1) + '-' + pad(d), ps = m[ds] || [];
      const hasM = ps.some(p => p.kind === 'm'), hasB = ps.some(p => p.kind === 'b');
      if (hasM) mc++; if (hasB) bc++;
      const cls = (hasM && hasB ? 'x' : hasM ? 'm' : hasB ? 'b' : '') + (ds === t ? ' today' : '');
      cells += ps.length ? `<button class="day ${cls}" data-d="${ds}" aria-label="${esc(longDay(ds))}">${d}</button>` : `<span class="day ${cls}">${d}</span>`;
    }
    html += `<section><div class="mh"><b>${MONTHS[mo]}<span>${y}</span></b><small>${mc} mellow${mc === 1 ? '' : 's'} · ${bc} bummer${bc === 1 ? '' : 's'}</small></div><div class="mgrid">${cells}</div></section>`;
  }
  $('#months').innerHTML = html;
  $('#months').scrollTop = 0;
}
function closeDay() { $('#dsheet').classList.remove('on'); }
let minePost = null;
$('#dsheet').addEventListener('click', e => {
  const b = e.target.closest('[data-mine]');
  if (b) { minePost = S.posts.find(p => p.id === b.dataset.mine); closeDay(); if (minePost) go('mine'); return; }
  if (e.target.id === 'dsheet' || e.target.closest('[data-xday]')) closeDay();
});
$('#months').addEventListener('click', e => {
  const b = e.target.closest('button.day'); if (!b) return;
  const d = b.dataset.d, ps = byDate()[d] || [];
  const ms = ps.filter(p => p.kind === 'm'), bs = ps.filter(p => p.kind === 'b');
  const when = longDay(d) + (d === today() ? ' · today' : '');
  let h = `<div class="grab"></div><button class="x" data-xday aria-label="Close">×</button>`;
  if (ms.length) {
    const p = ms[ms.length - 1];
    h += `<div class="drow"><span>${esc(when)}</span><span class="chip">Mellow</span></div><h3>${esc(p.title)}</h3><p class="ex">${esc(p.body)}</p><p class="t">${p.date === today() ? 'Just rolled in · ' : ''}${esc(p.time || '')}</p>`;
    h += bs.map(x => `<div class="brow"><span class="chip b">Bummer</span><span>${esc(x.title)}</span></div>`).join('');
    h += `<button class="btn" data-mine="${p.id}">Take a peek <span aria-hidden="true">→</span></button>`;
  } else {
    h += `<div class="drow"><span>${esc(when)}</span><span class="chip b">Bummer</span></div>` + bs.map(x => `<h3>${esc(x.title)}</h3>`).join('') + `<p class="t" style="font-size:14px;margin-top:2px">Let it roll away, man.</p>`;
  }
  $('#dsheet-in').innerHTML = h; $('#dsheet').classList.add('on'); $('#toast').classList.remove('on');
});
R.mine = () => {
  const p = minePost; if (!p) return;
  $('#mine-h').textContent = shortDay(p.date) + (p.date === today() ? ' · today' : '');
  $('#mine').innerHTML = `<div style="display:flex;align-items:center;gap:10px;margin-top:8px"><span class="chip">Mellow</span><span class="small">${esc(p.time || '')}</span></div>
    <h2 style="font-size:clamp(22px,6.6vw,26px);line-height:1.2;margin:12px 0 0">${esc(p.title)}</h2><div class="note">${esc(p.body)}</div>`;
};
function closeCompose() { $('#compose').classList.remove('on'); }
$('#plus').onclick = () => $('#compose').classList.toggle('on');
$('#coin-btn').onclick = e => popover(`<b>The coin thing</b>${COIN_TEXT}`, $('#coin-btn'));
$('#me').onclick = () => go('drift');

/* ---------- 11.1 Your drift ---------- */
R.drift = () => {
  const i = D.DRIFT.findIndex(a => a[0] === S.animal), nxt = D.DRIFT[i + 1];
  $('#drift-sub').textContent = `${S.praiseTotal} praise so far.${nxt ? ` ${nxt[0]} at ${nxt[1]}.` : ''} No rush.`;
  $('#drift').innerHTML = D.DRIFT.map(([a, at, txt], k) => `<article class="stagecard${k === i ? ' now' : ''}"><small>STAGE ${k + 1} OF ${D.DRIFT.length}</small><div class="ani">${animal(a)}</div><h3>${a}</h3>
    <span class="chip"${k > i ? ' style="background:var(--surf);box-shadow:inset 0 0 0 1.5px var(--clay)"' : ''}>${k < i ? 'Been there, man' : k === i ? 'That’s you, man' : 'Shows up at ' + at + ' praise'}</span><p>${esc(txt)}</p></article>`).join('');
  requestAnimationFrame(() => { const c = $('#drift'), card = c.children[i]; c.scrollLeft = card.offsetLeft - (c.clientWidth - card.offsetWidth) / 2; });
};

/* ---------- 10 Mellows ---------- */
R.mellows = () => {
  $('#banner').hidden = !S.banner;
  $('#cat-rows').innerHTML = D.CATS.map(c => `<button class="row" data-cat="${esc(c.id)}"><span class="cat-ic">${catIcon(c.id)}</span><span><b>${esc(c.id)}</b><span class="small">${esc(c.desc)}</span></span><span class="chev">›</span></button>`).join('');
};
$('#banner-x').onclick = e => { e.stopPropagation(); S.banner = false; save(); $('#banner').hidden = true; };
$('#cat-rows').addEventListener('click', e => { const r = e.target.closest('[data-cat]'); if (r) { listCat = r.dataset.cat; go('list'); } });

let listCat = 'Friendship', openPost = null, sentT = null;
const feedFor = cat => D.FEED.filter(p => p.cat === cat && !S.hidden[p.id]);
R.list = () => {
  $('#list-h').textContent = listCat;
  const all = feedFor(listCat), open = 3 + 3 * S.level;
  const vis = all.slice(0, open), locked = all.slice(open, open + 3);
  if (!vis.length) {
    $('#list').innerHTML = `<div class="empty"><div style="width:84px;height:84px;margin:0 auto 14px">${animal('Snail')}</div><h3 style="margin:0 0 6px;font-size:22px">Huh. Nothing here, man.</h3><p class="small" style="margin:0 auto;max-width:280px">No mellows left in here. Nothing to scroll, nothing to catch up on. Just take it easy.</p></div>`;
    return;
  }
  const li = p => `<button class="pli" data-post="${p.id}"><span class="av">${animal(p.animal)}</span><span><b>${esc(p.title)}</b><p>${esc(p.body)}</p></span><span class="chev">›</span></button>`;
  $('#list').innerHTML = vis.map(li).join('') + (locked.length ? `<div class="locked">${locked.map(li).join('')}<button class="unlock" id="unlock"><i></i><span><b>Open up three more mellows</b><span>One coin, fresh stuff everywhere</span></span></button></div>` : '');
  const u = $('#unlock'); if (u) u.onclick = () => {
    if (!S.coins) { popover(`<b>No coins yet, man. No sweat.</b>${COIN_TEXT}`); return; }
    S.coins--; S.level++; save(); R.list(); toast('Fresh stuff everywhere, man.');
  };
};
$('#list').addEventListener('click', e => { const b = e.target.closest('[data-post]'); if (!b) return; openPost = D.FEED.find(p => p.id === b.dataset.post); if (openPost) go('post'); });

/* ---------- 20.x Post ---------- */
R.post = () => {
  const p = openPost; if (!p) return;
  const on = !!S.praised[p.id];
  $('#post').innerHTML = `<article class="post"><h2>${esc(p.title)}</h2><p>${esc(p.body)}</p></article><button class="btn${on ? ' pressed' : ''}" id="praise" aria-pressed="${on}" style="width:100%;margin-top:16px">Right on!</button>`;
  $('#post').scrollTop = 0;
  $('#praise').onclick = () => { S.praised[p.id] = !S.praised[p.id]; save(); const b = $('#praise'); b.classList.toggle('pressed', !!S.praised[p.id]); b.setAttribute('aria-pressed', !!S.praised[p.id]); };
};
const WARN = '<svg width="20" height="18" viewBox="0 0 22 20" aria-hidden="true"><path d="M11 1.5 21 18.5H1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M11 7.5v5M11 15v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const STOP = '<svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M11 6v6.5M11 15.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const REPORT = {
  off: [WARN, 'Something’s kinda off here', ['Feels more like a bummer, man', 'It wandered into the wrong spot', 'Not very mellow, if you ask me', 'Smells like spam, or an ad']],
  bad: [STOP, 'Not cool, man. Not cool.', ['It’s pushing violence', 'It’s hateful, or it’s picking on someone', 'It’s encouraging self-harm', 'It’s sexually explicit', 'It’s sharing someone’s private stuff']],
};
function menu(html) { closeMenu(); const m = document.createElement('div'); m.className = 'menu'; m.id = 'menu'; m.innerHTML = html; $('#app').appendChild(m); $('#menu-catch').classList.add('on'); }
function closeMenu() { $('#menu')?.remove(); $('#menu-catch').classList.remove('on'); }
$('#menu-catch').onclick = closeMenu;
$('#post-menu').onclick = () => menu(`<button data-rep="off">${REPORT.off[0]} ${REPORT.off[1]}</button><button class="hot" data-rep="bad">${REPORT.bad[0]} ${REPORT.bad[1]}</button>`);
$('#app').addEventListener('click', e => {
  const r = e.target.closest('#menu [data-rep]');
  if (r) { const [ic, h, opts] = REPORT[r.dataset.rep]; menu(`<div class="hd${r.dataset.rep === 'bad' ? ' hot' : ''}">${ic} ${h}</div>` + opts.map(o => `<button data-why>${esc(o)}</button>`).join('')); return; }
  if (e.target.closest('#menu [data-why]') && openPost) {
    closeMenu(); S.hidden[openPost.id] = true; save();
    go('sent', { replace: true });
    sentT = setTimeout(() => { if (cur === 'sent') back(); }, 2600);
  }
});

/* ---------- start ---------- */
TWKeyboard.mount($('#kbdock'));
$$('.weed-ic').forEach(i => i.innerHTML = WEED(2.6));
$('#nav-ani').innerHTML = animal(S.animal);
show(S.checkin === today() ? 'you' : 'checkin');
addEventListener('resize', () => { if (KB[cur]) $('#app').style.setProperty('--kbh', $('#kbdock').offsetHeight + 'px'); });
if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }
}
