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
const ANIMALS = {
  Panda: '<circle cx="15.5" cy="13.5" r="8.5" fill="#1A1A1A"/><circle cx="46.5" cy="13.5" r="8.5" fill="#1A1A1A"/><ellipse cx="31" cy="34" rx="26" ry="23" fill="#1A1A1A"/><ellipse cx="31" cy="34" rx="22.5" ry="19.5" fill="#FAFAFA"/><ellipse cx="22" cy="32" rx="6" ry="8" transform="rotate(30 22 32)" fill="#1A1A1A"/><ellipse cx="40" cy="32" rx="6" ry="8" transform="rotate(-30 40 32)" fill="#1A1A1A"/><circle cx="22.75" cy="31.75" r="2.25" fill="#FAFAFA"/><circle cx="39.25" cy="31.75" r="2.25" fill="#FAFAFA"/><ellipse cx="31" cy="42.75" rx="4" ry="2.75" fill="#1A1A1A"/><path d="M26 46C27.7 47.7 29.3 47.7 31 46C32.7 47.7 34.3 47.7 36 46" stroke-width="1.9" stroke-linecap="round" stroke="#1A1A1A"/>',
  Cheetah: '<circle cx="15.5" cy="13.5" r="6.5" fill="#1A1A1A"/><circle cx="46.5" cy="13.5" r="6.5" fill="#1A1A1A"/><ellipse cx="31" cy="33" rx="25" ry="23" fill="#1A1A1A"/><ellipse cx="31" cy="33" rx="22" ry="20" fill="#FAFAFA"/><circle cx="20.75" cy="17.75" r="1.75" fill="#1A1A1A"/><circle cx="27.5" cy="15.5" r="1.5" fill="#1A1A1A"/><circle cx="34.5" cy="15.5" r="1.5" fill="#1A1A1A"/><circle cx="41.75" cy="17.75" r="1.75" fill="#1A1A1A"/><circle cx="14.5" cy="31.5" r="1.5" fill="#1A1A1A"/><circle cx="47.5" cy="31.5" r="1.5" fill="#1A1A1A"/><path d="M22.9 31C21.9 36.3 22.7 41.3 25.4 46" stroke-width="2.6" stroke-linecap="round" stroke="#1A1A1A"/><path d="M38 31C39 36.3 38.2 41.3 35.5 46" stroke-width="2.6" stroke-linecap="round" stroke="#1A1A1A"/><path d="M27.5 38H34.5L31 42Z" fill="#1A1A1A"/><circle cx="23" cy="28" r="3" fill="#1A1A1A"/><circle cx="39" cy="28" r="3" fill="#1A1A1A"/><path d="M31 42V44M31 44C29.3 45.7 27.8 46 26.5 45M31 44C32.7 45.7 34.2 46 35.5 45" stroke-width="1.8" stroke-linecap="round" stroke="#1A1A1A"/>',
  Dog: '<path d="M15 11C7 12.3 3.4 19 4 31C4.7 37.7 7.4 40 12 38C14 30 16 22.3 18 15Z" fill="#1A1A1A"/><path d="M46 11C54 12.3 57.7 19 57 31C56.3 37.7 53.7 40 49 38C47 30 45 22.3 43 15Z" fill="#1A1A1A"/><ellipse cx="31" cy="31" rx="20" ry="23" fill="#1A1A1A"/><ellipse cx="31" cy="31" rx="17" ry="20" fill="#FAFAFA"/><ellipse cx="37.5" cy="26" rx="6.5" ry="6" fill="#1A1A1A"/><ellipse cx="31" cy="38.5" rx="5" ry="3.5" fill="#1A1A1A"/><circle cx="23.5" cy="27" r="2.5" fill="#1A1A1A"/><circle cx="37.5" cy="26.5" r="2.5" fill="#FAFAFA"/><path d="M31 42V44M31 44C29 46 27.3 46.3 26 45M31 44C33 46 34.7 46.3 36 45" stroke-width="1.8" stroke-linecap="round" stroke="#1A1A1A"/>',
  Cat: '<path d="M9 30 12 5 27 16Z" fill="#1A1A1A"/><path d="M53 30 50 5 35 16Z" fill="#1A1A1A"/><path d="M13.5 21 15 11 22 16Z" fill="#FAFAFA"/><path d="M48.5 21 47 11 40 16Z" fill="#FAFAFA"/><ellipse cx="31" cy="34" rx="23" ry="20" fill="#1A1A1A"/><path d="M28.5 37H33.5L31 40Z" fill="#FAFAFA"/><path d="M21 39 12 37M21 42 12 43M41 39 50 37M41 42 50 43" stroke-width="1.3" stroke-linecap="round" stroke="#FAFAFA"/><ellipse cx="22" cy="29" rx="5" ry="4" fill="#FAFAFA"/><ellipse cx="40" cy="29" rx="5" ry="4" fill="#FAFAFA"/><ellipse cx="22" cy="29" rx="1.5" ry="3.5" fill="#1A1A1A"/><ellipse cx="40" cy="29" rx="1.5" ry="3.5" fill="#1A1A1A"/><path d="M31 40V42M31 42C29.7 43.3 28.3 43.7 27 43M31 42C32.3 43.3 33.7 43.7 35 43" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/>',
  Sloth: '<ellipse cx="31" cy="32" rx="24" ry="23" fill="#1A1A1A"/><ellipse cx="31" cy="33" rx="19" ry="17" fill="#FAFAFA"/><path d="M13.8 23.1C18.5 19.8 22.8 20.4 26.8 25.1C24.1 28.4 20.1 29.8 14.8 29.1C12.8 27.8 12.5 25.8 13.8 23.1Z" fill="#1A1A1A"/><path d="M47 23.1C42.3 19.8 38 20.4 34 25.1C36.7 28.4 40.7 29.8 46 29.1C48 27.8 48.3 25.8 47 23.1Z" fill="#1A1A1A"/><ellipse cx="31" cy="37" rx="4" ry="3" fill="#1A1A1A"/><circle cx="22.25" cy="28.25" r="2.25" fill="#FAFAFA"/><circle cx="39.75" cy="28.25" r="2.25" fill="#FAFAFA"/><path d="M25 42C29 45.3 33 45.3 37 42" stroke-width="1.8" stroke-linecap="round" stroke="#1A1A1A"/>',
  Turtle: '<path d="M2 46C3.3 23.3 13 11.3 31 10C49 11.3 58.7 23.3 60 46Z" fill="#1A1A1A"/><path d="M13 38 18 24M18 24 31 19M18 24 10 20M31 19 44 24M31 19V12M44 24 49 38M44 24 52 20" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/><ellipse cx="31" cy="42" rx="16" ry="14" fill="#1A1A1A"/><ellipse cx="31" cy="42" rx="13.5" ry="11.5" fill="none" stroke-width="2.5" stroke="#FAFAFA"/><circle cx="24" cy="39" r="4" fill="#FAFAFA"/><circle cx="38" cy="39" r="4" fill="#FAFAFA"/><circle cx="24.25" cy="39.25" r="1.75" fill="#1A1A1A"/><circle cx="38.25" cy="39.25" r="1.75" fill="#1A1A1A"/><path d="M25 49C29 51 33 51 37 49" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/>',
  Snail: '<circle cx="31" cy="23" r="20" fill="#1A1A1A"/><path d="M31 23C33 23 34 22 34 20C34 17.3 32.7 16 30 16C26.7 16 25 17.7 25 21C25 25 27.3 27 32 27C36.7 27 39 24.7 39 20" stroke-width="2" stroke-linecap="round" stroke="#FAFAFA"/><path d="M24 33 19 24M38 33 43 24" stroke-width="1.8" stroke-linecap="round" stroke="#FAFAFA"/><circle cx="19" cy="23" r="2.5" fill="#FAFAFA"/><circle cx="43" cy="23" r="2.5" fill="#FAFAFA"/><ellipse cx="31" cy="44" rx="17" ry="13" fill="#1A1A1A"/><ellipse cx="31" cy="44" rx="14.5" ry="10.5" fill="none" stroke-width="2.5" stroke="#FAFAFA"/><circle cx="24" cy="41.5" r="3.5" fill="#FAFAFA"/><circle cx="38" cy="41.5" r="3.5" fill="#FAFAFA"/><circle cx="24.25" cy="41.75" r="1.75" fill="#1A1A1A"/><circle cx="38.25" cy="41.75" r="1.75" fill="#1A1A1A"/><path d="M27 49C29.7 51 32.3 51 35 49" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/>',
  Lizard: '<path d="M29.1 58C17.1 54.7 9.5 46 6.1 32C4.8 17.3 12.5 8.7 29.1 6C45.8 8.7 53.5 17.3 52.1 32C48.8 46 41.1 54.7 29.1 58Z" fill="#1A1A1A"/><circle cx="26" cy="12" r="1.5" fill="#FAFAFA"/><circle cx="31" cy="10.5" r="1.5" fill="#FAFAFA"/><circle cx="36" cy="12" r="1.5" fill="#FAFAFA"/><circle cx="28.5" cy="17" r="1.5" fill="#FAFAFA"/><circle cx="33.5" cy="17" r="1.5" fill="#FAFAFA"/><ellipse cx="17" cy="29.5" rx="6" ry="6.5" fill="#FAFAFA"/><ellipse cx="45" cy="29.5" rx="6" ry="6.5" fill="#FAFAFA"/><ellipse cx="17" cy="29.5" rx="1.5" ry="5.5" fill="#1A1A1A"/><ellipse cx="45" cy="29.5" rx="1.5" ry="5.5" fill="#1A1A1A"/><path d="M19 40C27 43.3 35 43.3 43 40" stroke-width="1.6" stroke-linecap="round" stroke="#FAFAFA"/>',
  Rock: '<path d="M4 48 11 27 24 14 42 17 54 31 58 48Z" fill="#1A1A1A" stroke="#1A1A1A" stroke-width="3" stroke-linejoin="round"/><path d="M24 14 29 25 42 17M29 25 11 27" fill="none" stroke="#FAFAFA" stroke-width="1.8" stroke-linejoin="round"/><circle cx="23" cy="36" r="2.6" fill="#FAFAFA"/><circle cx="40" cy="36" r="2.6" fill="#FAFAFA"/><path d="M27 42q4.5 3 9 0" fill="none" stroke="#FAFAFA" stroke-width="2" stroke-linecap="round"/>',
};
const HAPPY = {"Panda": "<circle cx=\"15.5\" cy=\"13.5\" r=\"8.5\" fill=\"#1A1A1A\"/><circle cx=\"46.5\" cy=\"13.5\" r=\"8.5\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"34\" rx=\"26\" ry=\"23\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"34\" rx=\"22.5\" ry=\"19.5\" fill=\"#FAFAFA\"/><ellipse cx=\"22\" cy=\"32\" rx=\"6\" ry=\"8\" transform=\"rotate(30 22 32)\" fill=\"#1A1A1A\"/><ellipse cx=\"40\" cy=\"32\" rx=\"6\" ry=\"8\" transform=\"rotate(-30 40 32)\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"42.75\" rx=\"4\" ry=\"2.75\" fill=\"#1A1A1A\"/><path d=\"M20 33C21.8 29 23.7 29 25.5 33\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M36.5 33C38.3 29 40.2 29 42 33\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M27 46.5C29.7 52.5 32.3 52.5 35 46.5Z\" fill=\"#1A1A1A\"/>", "Cheetah": "<circle cx=\"15.5\" cy=\"13.5\" r=\"6.5\" fill=\"#1A1A1A\"/><circle cx=\"46.5\" cy=\"13.5\" r=\"6.5\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"33\" rx=\"25\" ry=\"23\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"33\" rx=\"22\" ry=\"20\" fill=\"#FAFAFA\"/><circle cx=\"20.75\" cy=\"17.75\" r=\"1.75\" fill=\"#1A1A1A\"/><circle cx=\"27.5\" cy=\"15.5\" r=\"1.5\" fill=\"#1A1A1A\"/><circle cx=\"34.5\" cy=\"15.5\" r=\"1.5\" fill=\"#1A1A1A\"/><circle cx=\"41.75\" cy=\"17.75\" r=\"1.75\" fill=\"#1A1A1A\"/><circle cx=\"14.5\" cy=\"31.5\" r=\"1.5\" fill=\"#1A1A1A\"/><circle cx=\"47.5\" cy=\"31.5\" r=\"1.5\" fill=\"#1A1A1A\"/><path d=\"M22.9 31C21.9 36.3 22.7 41.3 25.4 46\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke=\"#1A1A1A\"/><path d=\"M38 31C39 36.3 38.2 41.3 35.5 46\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke=\"#1A1A1A\"/><path d=\"M27.5 38H34.5L31 42Z\" fill=\"#1A1A1A\"/><path d=\"M19.5 26.5C21.8 22.5 24.2 22.5 26.5 26.5\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke=\"#1A1A1A\"/><path d=\"M35.5 26.5C37.8 22.5 40.2 22.5 42.5 26.5\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke=\"#1A1A1A\"/><path d=\"M27 43C29.7 48.3 32.3 48.3 35 43Z\" fill=\"#1A1A1A\"/>", "Dog": "<path d=\"M15 11C7 12.3 3.4 19 4 31C4.7 37.7 7.4 40 12 38C14 30 16 22.3 18 15Z\" fill=\"#1A1A1A\"/><path d=\"M46 11C54 12.3 57.7 19 57 31C56.3 37.7 53.7 40 49 38C47 30 45 22.3 43 15Z\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"31\" rx=\"20\" ry=\"23\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"31\" rx=\"17\" ry=\"20\" fill=\"#FAFAFA\"/><ellipse cx=\"37.5\" cy=\"26\" rx=\"6.5\" ry=\"6\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"38.5\" rx=\"5\" ry=\"3.5\" fill=\"#1A1A1A\"/><path d=\"M20.5 25.5C22.5 21.5 24.5 21.5 26.5 25.5\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke=\"#1A1A1A\"/><path d=\"M34.5 25C36.5 21 38.5 21 40.5 25\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M26 43C29.3 49.7 32.7 49.7 36 43Z\" fill=\"#1A1A1A\"/>", "Lizard": "<path d=\"M29.1 58C17.1 54.7 9.5 46 6.1 32C4.8 17.3 12.5 8.7 29.1 6C45.8 8.7 53.5 17.3 52.1 32C48.8 46 41.1 54.7 29.1 58Z\" fill=\"#1A1A1A\"/><circle cx=\"26\" cy=\"12\" r=\"1.5\" fill=\"#FAFAFA\"/><circle cx=\"31\" cy=\"10.5\" r=\"1.5\" fill=\"#FAFAFA\"/><circle cx=\"36\" cy=\"12\" r=\"1.5\" fill=\"#FAFAFA\"/><circle cx=\"28.5\" cy=\"17\" r=\"1.5\" fill=\"#FAFAFA\"/><circle cx=\"33.5\" cy=\"17\" r=\"1.5\" fill=\"#FAFAFA\"/><ellipse cx=\"17\" cy=\"29.5\" rx=\"6\" ry=\"6.5\" fill=\"#FAFAFA\"/><ellipse cx=\"45\" cy=\"29.5\" rx=\"6\" ry=\"6.5\" fill=\"#FAFAFA\"/><path d=\"M13.5 28.5C15.8 24.5 18.2 24.5 20.5 28.5\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke=\"#1A1A1A\"/><path d=\"M41.5 28.5C43.8 24.5 46.2 24.5 48.5 28.5\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke=\"#1A1A1A\"/><path d=\"M24 39C28.7 45 33.3 45 38 39Z\" fill=\"#FAFAFA\"/>", "Cat": "<path d=\"M9 30 12 5 27 16Z\" fill=\"#1A1A1A\"/><path d=\"M53 30 50 5 35 16Z\" fill=\"#1A1A1A\"/><path d=\"M13.5 21 15 11 22 16Z\" fill=\"#FAFAFA\"/><path d=\"M48.5 21 47 11 40 16Z\" fill=\"#FAFAFA\"/><ellipse cx=\"31\" cy=\"34\" rx=\"23\" ry=\"20\" fill=\"#1A1A1A\"/><path d=\"M28.5 37H33.5L31 40Z\" fill=\"#FAFAFA\"/><path d=\"M21 39 12 37M21 42 12 43M41 39 50 37M41 42 50 43\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M18 27.25C20.7 22.6 23.3 22.6 26 27.25\" stroke-width=\"2\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M36 27.25C38.7 22.6 41.3 22.6 44 27.25\" stroke-width=\"2\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M27 41C29.7 46.3 32.3 46.3 35 41Z\" fill=\"#FAFAFA\"/>", "Sloth": "<ellipse cx=\"31\" cy=\"32\" rx=\"24\" ry=\"23\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"33\" rx=\"19\" ry=\"17\" fill=\"#FAFAFA\"/><path d=\"M13.8 23.1C18.5 19.8 22.8 20.4 26.8 25.1C24.1 28.4 20.1 29.8 14.8 29.1C12.8 27.8 12.5 25.8 13.8 23.1Z\" fill=\"#1A1A1A\"/><path d=\"M47 23.1C42.3 19.8 38 20.4 34 25.1C36.7 28.4 40.7 29.8 46 29.1C48 27.8 48.3 25.8 47 23.1Z\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"37\" rx=\"4\" ry=\"3\" fill=\"#1A1A1A\"/><path d=\"M19.75 27.25C21.4 23.9 23.1 23.9 24.75 27.25\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M37.25 27.25C38.9 23.9 40.6 23.9 42.25 27.25\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M26 41C29.3 47.7 32.7 47.7 36 41Z\" fill=\"#1A1A1A\"/>", "Turtle": "<path d=\"M2 46C3.3 23.3 13 11.3 31 10C49 11.3 58.7 23.3 60 46Z\" fill=\"#1A1A1A\"/><path d=\"M13 38 18 24M18 24 31 19M18 24 10 20M31 19 44 24M31 19V12M44 24 49 38M44 24 52 20\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><ellipse cx=\"31\" cy=\"42\" rx=\"16\" ry=\"14\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"42\" rx=\"13.5\" ry=\"11.5\" fill=\"none\" stroke-width=\"2.5\" stroke=\"#FAFAFA\"/><path d=\"M20.5 38C22.8 34 25.2 34 27.5 38\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M34.5 38C36.8 34 39.2 34 41.5 38\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M26 47C29.3 52.3 32.7 52.3 36 47Z\" fill=\"#FAFAFA\"/>", "Rock": "<path d=\"M4 48 11 27 24 14 42 17 54 31 58 48Z\" fill=\"#1A1A1A\" stroke=\"#1A1A1A\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M24 14 29 25 42 17M29 25 11 27\" fill=\"none\" stroke=\"#FAFAFA\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M19 37q4-5 8 0M36 37q4-5 8 0M25 41q6.5 7 13 0\" fill=\"none\" stroke=\"#FAFAFA\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>", "Snail": "<circle cx=\"31\" cy=\"23\" r=\"20\" fill=\"#1A1A1A\"/><path d=\"M31 23C33 23 34 22 34 20C34 17.3 32.7 16 30 16C26.7 16 25 17.7 25 21C25 25 27.3 27 32 27C36.7 27 39 24.7 39 20\" stroke-width=\"2\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M24 33 19 24M38 33 43 24\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><circle cx=\"19\" cy=\"23\" r=\"2.5\" fill=\"#FAFAFA\"/><circle cx=\"43\" cy=\"23\" r=\"2.5\" fill=\"#FAFAFA\"/><ellipse cx=\"31\" cy=\"44\" rx=\"17\" ry=\"13\" fill=\"#1A1A1A\"/><ellipse cx=\"31\" cy=\"44\" rx=\"14.5\" ry=\"10.5\" fill=\"none\" stroke-width=\"2.5\" stroke=\"#FAFAFA\"/><path d=\"M20.5 40.5C22.8 36.5 25.2 36.5 27.5 40.5\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M34.5 40.5C36.8 36.5 39.2 36.5 41.5 40.5\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke=\"#FAFAFA\"/><path d=\"M26.5 47C29.5 51.7 32.5 51.7 35.5 47Z\" fill=\"#FAFAFA\"/>"};
const RAYS = '<svg class="rays" viewBox="0 0 100 100" aria-hidden="true">' + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 - Math.PI / 2, c = Math.cos(a), s = Math.sin(a); return `<line x1="${(50 + c * 41).toFixed(1)}" y1="${(50 + s * 41).toFixed(1)}" x2="${(50 + c * 48).toFixed(1)}" y2="${(50 + s * 48).toFixed(1)}" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" style="animation-delay:${i * 30}ms"/>`; }).join('') + '</svg>';
const animal = (name, happy) => `<svg viewBox="0 0 62 62" width="100%" height="100%" fill="none" aria-hidden="true">${((happy ? HAPPY : ANIMALS)[name] || ANIMALS.Panda)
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
// A hand-scribbled tumbleweed: dozens of loose elliptical arcs and a few twigs, always the same (seeded).
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function bushPaths(seed = 7, stroke = 'currentColor') {
  const r = rng(seed); let s = '';
  const arc = (rx, ry, rot, a0, a1, w, o) => {
    const P = a => { const c = Math.cos(a), si = Math.sin(a), cr = Math.cos(rot), sr = Math.sin(rot); const x = rx * c, y = ry * si; return [(x * cr - y * sr).toFixed(1), (x * sr + y * cr).toFixed(1)]; };
    const [x0, y0] = P(a0), [x1, y1] = P(a1);
    s += `<path d="M${x0} ${y0}A${rx.toFixed(1)} ${ry.toFixed(1)} ${(rot * 57.3).toFixed(0)} ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}" stroke="${stroke}" stroke-width="${w.toFixed(2)}" opacity="${o.toFixed(2)}"/>`;
  };
  for (let i = 0; i < 30; i++) { const a0 = r() * 6.28; arc(24 + r() * 22, 14 + r() * 28, r() * 3.14, a0, a0 + 2.6 + r() * 2.8, 1.1 + r() * 1.3, .55 + r() * .45); }
  for (let i = 0; i < 12; i++) { const a0 = r() * 6.28; arc(7 + r() * 14, 6 + r() * 12, r() * 3.14, a0, a0 + 3 + r() * 2.5, 1 + r() * .9, .6 + r() * .4); }
  for (let i = 0; i < 16; i++) { const a = r() * 6.28, R0 = 36 + r() * 8, L = 4 + r() * 7, b = a + (r() - .5) * .6;
    s += `<path d="M${(Math.cos(a) * R0).toFixed(1)} ${(Math.sin(a) * R0).toFixed(1)}L${(Math.cos(b) * (R0 + L)).toFixed(1)} ${(Math.sin(b) * (R0 + L)).toFixed(1)}" stroke="${stroke}" stroke-width="1.2" opacity=".8"/>`; }
  return `<g fill="none" stroke-linecap="round">${s}</g>`;
}
const BUSH = bushPaths(7);
const WEED = (sw = 2.2) => `<svg viewBox="-50 -50 100 100" fill="none" aria-hidden="true" style="overflow:visible">${sw > 2.4 ? bushPaths(7).replace(/stroke-width="([\d.]+)"/g, (m, w) => `stroke-width="${(+w * 1.7).toFixed(2)}"`) : BUSH}</svg>`;

let anims = [];
function stopAnims() { anims.forEach(a => a.cancel()); anims = []; }
const play = (el, kf, dur, extra = {}) => { const a = el.animate(kf, { duration: dur * 1000, iterations: Infinity, ...extra }); anims.push(a); return a; };

// Rolls in from the left, three hops (slow rise, quick drop, a squash and a puff of dust on every landing), rolls out right.
function playRoll(stage, whole, slow = 1) { // whole: never leaves the screen, so it is never cut
  stopAnims();
  const W = stage.clientWidth, H = stage.clientHeight, S = 84, ground = H - 26, R = S / 2;
  stage.innerHTML = `<div class="ground"></div><div class="shadow"></div>${[0, 1, 2].map(i => `<div class="dust d${i}"><i></i><i></i><i></i></div>`).join('')}<div class="mover"><div class="squash"><svg viewBox="-50 -50 100 100" style="overflow:visible">${BUSH}</svg></div></div>`;
  const m = stage.querySelector('.mover'), sq = stage.querySelector('.squash'), sh = stage.querySelector('.shadow');
  const T = 5.4;
  // waypoints: [time, x as share of width (or px off-screen), hop height]
  const P = 24;
  const X = v => whole ? P + (v === 'in' ? 0 : v === 'out' ? 1 : v) * (W - S - 2 * P) : typeof v === 'string' ? (v === 'in' ? -S - 20 : W + 20) : v * (W - S);
  const seg = [[0, 'in', 0], [1.0, .1, 0], [1.6, .32, 74], [1.92, .42, 0], [2.42, .58, 54], [2.66, .66, 0], [3.04, .79, 34], [3.22, .85, 0], [4.1, 'out', 0], [T, 'out', 0]];
  const hops = [[1.0, 1.6, 1.92, 74], [1.92, 2.42, 2.66, 54], [2.66, 3.04, 3.22, 34]];
  const landings = hops.map(h => h[2]);
  const xAt = t => { for (let i = 1; i < seg.length; i++) if (t <= seg[i][0]) { const [t0, a] = seg[i - 1], [t1, b] = seg[i]; const u = (t - t0) / (t1 - t0 || 1); return X(a) + (X(b) - X(a)) * u; } return X('out'); };
  const yAt = t => { for (const [t0, tp, t1, h] of hops) { if (t >= t0 && t <= tp) return -h * Math.sin((t - t0) / (tp - t0) * Math.PI / 2); if (t > tp && t <= t1) return -h * Math.cos((t - tp) / (t1 - tp) * Math.PI / 2); } return 0; };
  const kf = [], ks = [], kq = [];
  for (let i = 0, n = Math.round(T * 60); i <= n; i++) {
    const t = i / 60, x = xAt(t), y = yAt(t), rot = x / R * 57.3;
    kf.push({ offset: i / n, transform: `translate(${x.toFixed(1)}px,${(ground - S + y).toFixed(1)}px) rotate(${rot.toFixed(1)}deg)` });
    const lift = Math.min(1, -y / 90);
    ks.push({ offset: i / n, transform: `translate(${(x + S / 2 - 30).toFixed(1)}px,${ground - 3}px) scaleX(${(1 - lift * .5).toFixed(3)})`, opacity: (.16 * (1 - lift * .7)).toFixed(3) });
    let s = 1; for (const L of landings) { const d = t - L; if (d >= 0 && d < .22) s = 1 - .14 * Math.sin(d / .22 * Math.PI); }
    kq.push({ offset: i / n, transform: `scale(${(2 - s).toFixed(3)},${s.toFixed(3)})` });
  }
  play(m, kf, T * slow); play(sh, ks, T * slow); play(sq, kq, T * slow);
  if (whole) play(m, [{ offset: 0, opacity: 0 }, { offset: .07, opacity: 1 }, { offset: .9, opacity: 1 }, { offset: 1, opacity: 0 }], T * slow);
  stage.querySelectorAll('.dust').forEach((d, k) => {
    const L = landings[k], x = xAt(L) + S / 2;
    d.style.left = x + 'px'; d.style.top = ground + 'px';
    d.querySelectorAll('i').forEach((p, j) => {
      const dx = (j - 1) * 22, o = L / T;
      play(p, [{ offset: 0, opacity: 0, transform: 'translate(0,0) scale(.3)' }, { offset: o, opacity: 0, transform: 'translate(0,0) scale(.3)' }, { offset: o + .015, opacity: .5, transform: `translate(${dx * .4}px,-4px) scale(.7)` }, { offset: Math.min(.99, o + .12), opacity: 0, transform: `translate(${dx}px,-14px) scale(1.5)` }, { offset: 1, opacity: 0, transform: `translate(${dx}px,-14px) scale(1.5)` }], T * slow);
    });
  });
}

// Stands still, catches fire slowly, blazes, burns out fast, leaves a pile of glowing ash with smoke, then starts over.
function playFire(stage) {
  stopAnims();
  const T = 7.2, o = t => +(t / T).toFixed(4);
  const tongues = [[0, 0, 1.0, 1.0], [-22, 6, .72, .66], [22, 6, .7, .74], [-11, 2, .82, .84], [12, 3, .8, .9]];
  const F = 'M12 0C14 6 18 9 21 14C24 19 25 24 24 29C23 35 18 39 12 39C6 39 1 35 0 29C-1 24 0 19 3 14C6 9 10 6 12 0Z';
  const layer = (col, f) => tongues.map(([dx, dy, sw, sh], i) => { const w = 70 * sw * f, h = 120 * sh * f; return `<g transform="translate(${(dx - w / 2).toFixed(1)} ${(dy - h).toFixed(1)}) scale(${(w / 24).toFixed(3)} ${(h / 39).toFixed(3)})"><path class="tg t${i}" d="${F}" fill="${col}"/></g>`; }).join('');
  stage.innerHTML = `<svg viewBox="-170 -175 340 200" preserveAspectRatio="xMidYMax meet" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">
    <defs><radialGradient id="glow"><stop offset="0" stop-color="#F3AC86" stop-opacity=".75"/><stop offset="1" stop-color="#F3AC86" stop-opacity="0"/></radialGradient></defs>
    <ellipse class="glow" cx="0" cy="-40" rx="120" ry="95" fill="url(#glow)"/>
    <ellipse cx="0" cy="2" rx="62" ry="5" fill="#3A2E2B" opacity=".12"/>
    <g class="smoke" style="filter:blur(4px)">${[0, 1, 2, 3, 4, 5].map(i => `<circle class="sm s${i}" cx="${(i % 3 - 1) * 12}" cy="-30" r="12" fill="#8B807A"/>`).join('')}</g>
    <g class="ash"><path d="M-62 2C-52 -14 -28 -24 0 -24C28 -24 52 -14 62 2Z" fill="#6E6460"/><path d="M-34 -6C-26 -16 -12 -20 0 -20C14 -20 26 -16 34 -6C22 -9 -22 -9 -34 -6Z" fill="#A39A93"/>
      ${[[-30, -4], [-8, -12], [14, -8], [32, -3], [2, -2]].map(([x, y], i) => `<circle class="coal c${i}" cx="${x}" cy="${y}" r="3.2" fill="#F3AC86"/>`).join('')}</g>
    <g class="bush" style="color:#3A2E2B"><g transform="translate(0 -52) scale(1.04)">${BUSH}<g class="burn" opacity="0">${bushPaths(7, '#E8916A')}</g></g></g>
    <g class="flames"><g class="fl">${layer('#E8916A', 1)}${layer('#F3AC86', .7)}${layer('#FFF1DA', .38)}</g></g>
    <g class="embers">${Array.from({ length: 12 }, (_, i) => `<circle class="em e${i}" cx="${((i * 37) % 80) - 40}" cy="-40" r="${1.6 + (i % 3) * .6}" fill="#F3AC86"/>`).join('')}</g>
  </svg>`;
  const $s = q => stage.querySelector(q), $$s = q => [...stage.querySelectorAll(q)];
  const origin = el => { el.style.transformBox = 'fill-box'; el.style.transformOrigin = '50% 100%'; };
  // master envelope of the fire
  const fl = $s('.flames'); origin(fl);
  play(fl, [{ offset: 0, transform: 'scale(0)' }, { offset: o(.8), transform: 'scale(0)', easing: 'ease-in' }, { offset: o(1.7), transform: 'scale(.35,.3)', easing: 'ease-in-out' }, { offset: o(2.6), transform: 'scale(1)' }, { offset: o(3.9), transform: 'scale(1.04,1.08)', easing: 'ease-in' }, { offset: o(4.25), transform: 'scale(.3,.18)', easing: 'ease-in' }, { offset: o(4.45), transform: 'scale(0)' }, { offset: 1, transform: 'scale(0)' }], T);
  // each tongue flickers on its own rhythm
  $$s('.tg').forEach((p, i) => { origin(p); const d = .34 + (i % 5) * .07; play(p, [{ transform: 'scale(1,1) skewX(0deg)' }, { transform: `scale(.9,1.14) skewX(${i % 2 ? 5 : -5}deg)` }, { transform: 'scale(1.06,.92) skewX(0deg)' }, { transform: `scale(.95,1.08) skewX(${i % 2 ? -4 : 4}deg)` }, { transform: 'scale(1,1) skewX(0deg)' }], d, { easing: 'ease-in-out', delay: -i * 90 }); });
  const glow = $s('.glow'); origin(glow);
  play(glow, [{ offset: 0, opacity: 0 }, { offset: o(1), opacity: 0 }, { offset: o(2.6), opacity: 1 }, { offset: o(3.0), opacity: .8 }, { offset: o(3.4), opacity: 1 }, { offset: o(3.9), opacity: .9 }, { offset: o(4.4), opacity: .15 }, { offset: o(6.2), opacity: .1 }, { offset: o(6.8), opacity: 0 }, { offset: 1, opacity: 0 }], T);
  play($s('.burn'), [{ offset: 0, opacity: 0 }, { offset: o(1.3), opacity: 0 }, { offset: o(2.8), opacity: .9 }, { offset: o(3.9), opacity: 1 }, { offset: 1, opacity: 1 }], T);
  const bush = $s('.bush'); origin(bush);
  play(bush, [{ offset: 0, opacity: 1, transform: 'none' }, { offset: o(3.85), opacity: 1, transform: 'none', easing: 'ease-in' }, { offset: o(4.3), opacity: .2, transform: 'scale(1.05,.45)' }, { offset: o(4.5), opacity: 0, transform: 'scale(1.1,.2)' }, { offset: o(6.7), opacity: 0, transform: 'scale(1.1,.2)', easing: 'ease-out' }, { offset: 1, opacity: 1, transform: 'none' }], T);
  const ash = $s('.ash'); origin(ash);
  play(ash, [{ offset: 0, opacity: 0, transform: 'scale(.2,0)' }, { offset: o(3.9), opacity: 0, transform: 'scale(.2,0)', easing: 'ease-out' }, { offset: o(4.5), opacity: 1, transform: 'scale(1)' }, { offset: o(6.5), opacity: 1, transform: 'scale(1)', easing: 'ease-in' }, { offset: o(7), opacity: 0, transform: 'scale(.6,.2)' }, { offset: 1, opacity: 0, transform: 'scale(.2,0)' }], T);
  $$s('.coal').forEach((c, i) => play(c, [{ opacity: .25 }, { opacity: 1 }, { opacity: .35 }], .9 + i * .23, { easing: 'ease-in-out', delay: -i * 170 }));
  // embers and smoke only while it burns / right after
  const emb = $s('.embers'); play(emb, [{ offset: 0, opacity: 0 }, { offset: o(1.9), opacity: 0 }, { offset: o(2.4), opacity: 1 }, { offset: o(4.3), opacity: 1 }, { offset: o(4.6), opacity: 0 }, { offset: 1, opacity: 0 }], T);
  $$s('.em').forEach((e, i) => { const d = 1.1 + (i % 4) * .25, dx = ((i * 53) % 50) - 25; play(e, [{ transform: 'translate(0,0)', opacity: 0 }, { offset: .15, opacity: 1 }, { transform: `translate(${dx}px,-${80 + (i % 5) * 14}px)`, opacity: 0 }], d, { delay: -i * 160, easing: 'ease-out' }); });
  const smoke = $s('.smoke'); play(smoke, [{ offset: 0, opacity: 0 }, { offset: o(2.2), opacity: 0 }, { offset: o(3.2), opacity: .25 }, { offset: o(4.4), opacity: .55 }, { offset: o(6.4), opacity: .3 }, { offset: o(7), opacity: 0 }, { offset: 1, opacity: 0 }], T);
  $$s('.sm').forEach((s, i) => { origin(s); const d = 2.2 + (i % 3) * .5, dx = (i % 2 ? 1 : -1) * (10 + i * 4); play(s, [{ transform: 'translate(0,0) scale(.4)', opacity: 0 }, { offset: .2, opacity: .7 }, { transform: `translate(${dx}px,-110px) scale(2.2)`, opacity: 0 }], d, { delay: -i * 420, easing: 'ease-out' }); });
}

/* ---------- storage ---------- */
const KEY = 'tumbleweed.site.v2-ui-3';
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
  return { v: 1, nick: 'You', animal: 'Panda', since: addDays(D.H[0][0], shift), posts, coins: 3, coinDay: null, level: 0, praised: {}, hidden: {}, streakShown: null, checkin: null, banner: true, praiseTotal: 132 };
}
let S = load() || seed(); S.seen = S.seen || {};
if (!S.coins3) { S.coins = Math.max(S.coins || 0, 3); S.coins3 = true; } // everyone starts with 3 coins
save();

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
const COIN_TEXT = 'Post 7 days in a row to get a coin, then one a day while you keep going. Spend a coin to read more mellows.';
const GOLD = '<svg class="gold" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#C8901F"/><circle cx="16" cy="15" r="13" fill="#F4C34A"/><circle cx="16" cy="15" r="9" fill="none" stroke="#C8901F" stroke-width="1.6"/><path d="M16 9.5l1.7 3.6 3.9.5-2.9 2.7.8 3.9-3.5-2-3.5 2 .8-3.9-2.9-2.7 3.9-.5z" fill="#FFF1C2"/></svg>';

/* ---------- router ---------- */
let stack = [], cur = null;
const NAV = { home: 'home', checkin: 'you', category: 'you', record: 'you', you: 'you', drift: 'you', mine: 'you', mellows: 'mellows', list: 'mellows', post: 'mellows', sent: 'mellows' };
function go(name, o = {}) {
  if (o.reset) stack = []; else if (cur && cur !== name && !o.replace) stack.push(cur);
  show(name, false, o);
}
function back() { const p = stack.pop(); show(p || 'home', true); }
function show(name, isBack, o = {}) {
  closeDay(); closeCompose(); closeMenu(); if (document.activeElement?.matches('[data-kb]')) document.activeElement.blur(); if (name !== 'record') stopRec(true); $('#popw').classList.remove('on'); $('#ssheet').classList.remove('on'); $('#ssheet-catch').classList.remove('on'); clearTimeout(sentT);
  $$('.screen').forEach(s => s.classList.toggle('on', s.id === 's-' + name));
  cur = name;
  const tab = NAV[name];
  $('#nav').classList.toggle('on', !!tab);
  const lit = name === 'home' || name === 'you' || name === 'mellows' || name === 'list' || name === 'post' || name === 'mine' || name === 'drift' || name === 'sent';
  $$('.nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab && lit));
  $('#plus').classList.toggle('here', tab === 'home'); closeWin();
  if (R[name]) R[name](isBack, o);
  window.TWMotion?.($('#s-' + name), isBack ? 'back' : o.reset ? 'tab' : 'fwd');
  // inside the iOS app (expo/): tell it whether to show its tab bar and which tab to select (none: keep the selection)
  window.ReactNativeWebView?.postMessage(JSON.stringify({ type: 'tab', tab: tab || null, select: lit ? tab : null }));
}
// the iOS app's tab bar opens a tab here
window.TWTab = t => go(t, { reset: true });
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { const t = g.dataset.go; go(t, { reset: t === 'you' || t === 'checkin' }); return; }
  if (e.target.closest('[data-back]')) { back(); return; }
  const tb = e.target.closest('[data-tab]'); if (tb) go(tb.dataset.tab, { reset: true });
});

// the keyboard shows up only while a field is being typed in
const typing = on => { $('#kbdock').classList.toggle('on', on); $('#app').classList.toggle('typing', on); if (on) $('#app').style.setProperty('--kbh', $('#kbdock').offsetHeight + 'px'); };
const settle = f => { window.scrollTo(0, 0); $('#app').scrollTop = 0; const s = f.closest('.screen'); if (s && s.id === 's-drift') s.scrollTop = 0; };
document.addEventListener('focusin', e => { if (e.target.matches('[data-kb]')) { typing(true); setTimeout(() => { TWKeyboard.refresh(); settle(e.target); }, 0); } });
document.addEventListener('focusout', e => { if (e.target.matches('[data-kb]')) setTimeout(() => { if (!document.activeElement?.matches('[data-kb]')) typing(false); }, 0); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input[data-kb]')) e.target.blur(); });

/* ---------- screens ---------- */
const R = {};
let draft = { title: '', body: '', cat: null };


// 06 write a mellow
R.write = isBack => {
  $('#w-sketch').innerHTML = animal(S.animal); // your animal keeps you company while you write
  if (isBack) return;
  draft = { title: '', body: '', cat: null };
  $('#w-prompt').textContent = D.PROMPTS[dayNo() % D.PROMPTS.length]; // today's prompt, the same one as on Home
  $('#w-title').value = ''; $('#w-body').value = ''; $('#w-body').placeholder = 'Tap to write…';
  typeInk(); $('#w-go').disabled = true;
};
// a hidden copy of the text, laid out like the text box, to find where the caret is
const inkTimes = []; let inkLen = 0;
function typeInk() {
  const ta = $('#w-body'), v = ta.value, now = performance.now();
  // keep the time each letter was typed, so only the new ones strike
  const prev = typeInk.last || ''; let p = 0; while (p < prev.length && p < v.length && prev[p] === v[p]) p++;
  let q = 0; while (q < prev.length - p && q < v.length - p && prev[prev.length - 1 - q] === v[v.length - 1 - q]) q++;
  inkTimes.splice(p, prev.length - p - q, ...Array(v.length - p - q).fill(now));
  typeInk.last = v; inkLen = v.length;
  let h = '', open = false; // letters of one word stay together, so lines wrap where the text box wraps them
  for (let i = 0; i < v.length; i++) {
    const c = v[i];
    if (c === '\n' || c === ' ') { if (open) { h += '</b>'; open = false; } h += c; continue; }
    if (!open) { h += '<b>'; open = true; }
    h += esc(c);
  }
  if (open) h += '</b>';
  const ink = $('#w-ink'); ink.innerHTML = h + '\u200b'; ink.scrollTop = ta.scrollTop;
}
$('#w-body').addEventListener('input', typeInk);
$('#w-body').addEventListener('scroll', () => { $('#w-ink').scrollTop = $('#w-body').scrollTop; });
$('#w-body').addEventListener('input', e => { $('#w-go').disabled = !e.target.value.trim(); });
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

// record a bummer (the audio is never kept); the title lives on the same screen and is optional
let rec = null, recTimer = null, recorded = false, tint = [], audio = null, waveF = 0;
// three soft waves behind the screen (each repeats every 400 units, so they drift forever)
$('#waves').innerHTML = '<svg viewBox="0 0 800 200" preserveAspectRatio="none">' + [[400, 0, 22, 44], [200, 70, 16, 62], [400, 210, 28, 36]].map(([len, off, hgt, mid]) => { let d = ''; for (let x = 0; x <= 1200; x += 10) d += (x ? 'L' : 'M') + x + ' ' + (mid + hgt * Math.sin((x + off) / len * 2 * Math.PI)).toFixed(1); return `<path d="${d}L1200 200L0 200Z"/>`; }).join('') + '</svg>';
let ampNow = .35;
const amp = v => { ampNow = +v; $('#waves').style.setProperty('--amp', v); $('#rec').style.setProperty('--amp', v); };
// the ring of bars around the button, each one a little different, all moving with your voice
if ($('#rec-bars')) $('#rec-bars').innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="transform:rotate(${i * 10}deg)"><em></em></i>`).join('');
let barsF = 0;
function dance(fake) {
  cancelAnimationFrame(barsF);
  const ems = $$('#rec-bars em'), seed = ems.map(() => Math.random());
  const step = t => {
    if (fake) amp((.55 + .22 * Math.sin(t / 260) * Math.sin(t / 610) + .12 * Math.sin(t / 97)).toFixed(2)); // no microphone: a calm made-up voice
    const lv = Math.max(0, ampNow - .45) * 1.8;
    ems.forEach((e, i) => { seed[i] += (Math.random() - .5) * .35; seed[i] = Math.max(0, Math.min(1, seed[i])); e.style.setProperty('--s', (.25 + lv * (.4 + seed[i] * 1.6)).toFixed(2)); });
    barsF = requestAnimationFrame(step);
  };
  barsF = requestAnimationFrame(step);
}
// the waves follow your voice (gentle default if there is no microphone)
function listen(stream) {
  amp(.65);
  try {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    const an = audio.createAnalyser(); an.fftSize = 512; audio.createMediaStreamSource(stream).connect(an);
    const buf = new Uint8Array(an.fftSize);
    const tick = () => { an.getByteTimeDomainData(buf); let s = 0; for (const v of buf) s += (v - 128) ** 2; amp(Math.min(1, .5 + Math.sqrt(s / buf.length) / 40).toFixed(2)); waveF = requestAnimationFrame(tick); };
    tick();
  } catch (e) {}
}
function hush() { cancelAnimationFrame(waveF); cancelAnimationFrame(barsF); audio?.close().catch(() => {}); audio = null; amp(.35); $$('#rec-bars em').forEach(e => e.style.setProperty('--s', .2)); }
// while you talk, the words that keep coming back are counted; at the end they make a short summary.
// Speech is turned into text by the browser itself; only the summary and the keywords are kept, never the audio.
const STOPW = new Set(('a about after again all also am an and any are as at be because been before being but by can could did do does doing done dont down even ever every for from get gets getting got had has have having he her here him his how i if im in into is it its ive just know like make me more most much my myself no not now of off oh ok okay on once one only or other our out over really right said same say says she should so some still such than that thats the their them then there these they thing things think this those though through to too up us very was way we well went were what when where which while who why will with would yeah yes you your youre ' +
  'anche ancora avere aveva avevo che chi con cosa cosi così come da dal dalla dei del della delle dello di dire dove ed era ero essere fare fatto gli già ha hai hanno ho il in io la le lei li lo loro lui ma me mi mia mie mio molto ne nei nel nella no noi non nostro o per perché però piu più poi proprio può quale quando quanto quella quelle quello questa queste questo qui se sei sempre si sia siamo sono sto su sua sue suo sul sulla te ti tra tu tua tuo tutti tutto un una uno va vabbè voi volta ' +
  'thinking feel felt feeling want wanted going something anything everything kind maybe today yesterday tomorrow pensavo pensando sento sentito voglio volevo qualcuno adesso allora bene cioè comunque dice dici dopo fa fai insomma niente nulla oggi okay po praticamente qualcosa quindi sai sì solo tipo troppo vero').split(' '));
let sr = null, said = [], heard = '', kwCount = {}, kwShown = [];
const words = t => (t.toLowerCase().match(/[\p{L}']+/gu) || []).map(w => w.replace(/^'+|'+$/g, '')).filter(w => w.length > 3 && !STOPW.has(w) && !STOPW.has(w.replace(/'.*$/, '')));
function popWord() {} // keywords are no longer shown while you record; they still shape the summary
function heardText(t) {
  said.push(t.trim());
  for (const w of words(t)) {
    kwCount[w] = (kwCount[w] || 0) + 1;
    if (!kwShown.includes(w) && (kwCount[w] >= 2 || w.length > 4)) popWord(w, kwCount[w] >= 3);
  }
}
// words still being spoken: show the longer ones straight away, they are counted once the sentence is done
function hearing(t) { for (const w of words(t)) if (w.length > 5 && !kwShown.includes(w)) popWord(w); }
let txFinal = '', txLive = '', txReal = false;
function showTx() { const el = $('#rec-tx'); if (el) el.innerHTML = esc(txFinal) + (txLive ? ' <em>' + esc(txLive) + '</em>' : ''); }
const recNote = () => {}; // the label always says just Listening…
function startSpeech() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { recNote('Listening… (this browser can’t show your words)'); return; }
  try {
    const me = sr = new SR(); sr.lang = navigator.language || 'en-US'; sr.continuous = true; sr.interimResults = true;
    sr.onresult = e => {
      amp((.7 + Math.random() * .3).toFixed(2)); clearTimeout(sr?.calm); if (sr) sr.calm = setTimeout(() => { if (recTimer) amp(.65); }, 600); // the waves move while you talk
      if (!txReal) { txReal = true; stopDemo(); txFinal = ''; }
      txLive = '';
      for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) { heardText(t); txFinal = (txFinal + ' ' + t.trim()).trim(); } else { hearing(t); txLive += t; } }
      showTx();
    };
    sr.onerror = e => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { sr = null; recNote('Listening… (allow the microphone and speech recognition to see your words)'); }
      else if (e.error === 'audio-capture') recNote('Listening… (no microphone found)');
      else if (e.error === 'network') { sr = null; recNote('Listening… (your words need an internet connection)'); }
    };
    sr.onend = () => { if (sr === me && recTimer) setTimeout(() => { if (sr === me && recTimer) try { me.start(); } catch (e) {} }, 150); }; // the browser stops after a pause: keep listening
    sr.start();
  } catch (e) { sr = null; }
}
// prototype: the recording doesn't really listen for words. It plays one of the made-up bummers in bummers.js:
// its keywords pop up one by one while you talk, and its summary is what gets saved.
let demo = null, demoT = [];
function startDemo() {
  const all = window.TW_BUMMERS.DEMOS; demo = all[Math.floor(Math.random() * all.length)]; demoAt = 0; demoGo();
}
let demoAt = 0;
function demoGo() { // types the made-up words from where it stopped
  let t = 500; demo.summary.split(/\s+/).slice(demoAt).forEach(w => { t += 170 + Math.random() * 260 + (/[.,!?]$/.test(w) ? 380 : 0); demoT.push(setTimeout(() => { if (recTimer && !txReal) { demoAt++; txFinal = (txFinal + ' ' + w).trim(); showTx(); } }, t)); });
}
function stopDemo() { demoT.forEach(clearTimeout); demoT = []; }
function stopSpeech() { stopDemo(); const s = sr; sr = null; try { s?.stop(); } catch (e) {} }
const topWords = n => Object.entries(kwCount).sort((a, b) => b[1] - a[1] || b[0].length - a[0].length).slice(0, n).map(x => x[0]);
// a short summary made from what you said: the sentences that carry the most of your keywords, in the order you said them
function summarize() {
  const top = topWords(8); if (!said.length) return null;
  const parts = said.flatMap(t => t.split(/(?<=[.!?])\s+/)).map(t => t.trim()).filter(Boolean);
  const scored = parts.map((t, i) => ({ t, i, s: words(t).reduce((a, w) => a + (top.includes(w) ? kwCount[w] : 0), 0) / Math.sqrt(words(t).length || 1) }));
  const pick = scored.filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 3).sort((a, b) => a.i - b.i);
  let text = (pick.length ? pick : scored.slice(0, 2)).map(x => x.t.charAt(0).toUpperCase() + x.t.slice(1)).map(t => /[.!?]$/.test(t) ? t : t + '.').join(' ');
  if (text.length > 420) text = text.slice(0, 417).replace(/\s+\S*$/, '') + '…';
  return { text, keywords: top.slice(0, 6) };
}
function clearWords() { said = []; kwCount = {}; kwShown = []; $('#kw').innerHTML = ''; txFinal = txLive = ''; txReal = false; showTx(); }
const untint = () => { tint.forEach(a => a.cancel()); tint = []; };
const MAX_MS = 180000;
function recUI(on) {
  $('#rec').classList.toggle('on', on); $('#s-record').classList.toggle('recing', on);
  $('#rec-label').textContent = on ? 'Listening… tap to pause' : paused ? 'Paused. Tap to keep going' : recorded ? 'Got it.' : 'Tap when you’re ready';
  $('#rec-btn').textContent = paused ? 'Go on' : recorded ? 'Redo' : 'Start';
  $('#rec-btn').setAttribute('aria-label', on ? 'Stop' : 'Record');
  $('#b-go').disabled = on || !recorded;
  const done = !on && recorded; $('#s-record').classList.toggle('done', done);
  if (done) { if (txLive) { txFinal = (txFinal + ' ' + txLive).trim(); txLive = ''; } $('#rec-note-t').textContent = txFinal || 'You said it out loud. That counts.'; }
}
$('#rec-redo').onclick = () => { stopRec(true); recorded = false; demo = null; untint(); clearWords(); recUI(false); startRec(); };
const bLabel = () => {};
$('#b-title').addEventListener('input', bLabel);
R.record = isBack => { stopRec(true); clearWords(); demo = null; recorded = false; untint(); $('#b-title').value = ''; bLabel(); recUI(false); };
// tap the button to pause; tap again to keep going. While paused you can read what you said and burn it.
let paused = false, recLeft = MAX_MS, recAt = 0, recStream = null;
function pauseRec() {
  recLeft -= Date.now() - recAt; clearTimeout(recTimer); recTimer = null;
  if (rec && rec.state === 'recording') rec.pause();
  stopSpeech(); tint.forEach(a => a.pause()); hush();
  paused = true; recorded = true; recUI(false);
}
function resumeRec() {
  paused = false;
  if (rec && rec.state === 'paused') { rec.resume(); listen(recStream); } else amp(.65);
  tint.forEach(a => a.play()); recAt = Date.now();
  recTimer = setTimeout(() => {}, 2147483647); recUI(true);
  startSpeech();
  if (demo && !txReal) demoGo();
}
async function startRec() {
  if (paused) return resumeRec();
  rec = null; clearWords(); recLeft = MAX_MS;
  try {
    const stream = recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    rec = new MediaRecorder(stream);
    rec.onstop = () => stream.getTracks().forEach(t => t.stop()); // the audio rolls away: never stored
    rec.start(); listen(stream); dance(false);
  } catch (e) { rec = null; amp(.65); dance(true); }
  if (cur !== 'record') { if (rec) rec.stop(); hush(); return; }
  // the ring around the button is eaten away over three minutes, no numbers
  // green slowly turns red as the time runs out
  untint();
  const over = (el, frames) => tint.push(el.animate(frames, { duration: MAX_MS, fill: 'forwards' }));
  // green blends into orange across the first half, orange into red across the second
  const G = '#3A2E2B', O = '#3A2E2B', Rd = '#3A2E2B'; // the button and its ring stay black
  const mix = k => [{ [k]: G, offset: 0 }, { [k]: O, offset: .5 }, { [k]: Rd, offset: 1 }];
  over($('#rec-ring'), mix('stroke'));
  over($('#rec-btn'), mix('backgroundColor'));
  over($('#rec'), mix('color'));
  recAt = Date.now(); recTimer = setTimeout(() => {}, 2147483647); recUI(true); startDemo(); startSpeech(); // real words where the browser can hear them, made-up ones otherwise
}
function stopRec(silent) {
  const was = !!recTimer || paused; clearTimeout(recTimer); recTimer = null; paused = false;
  if (rec && rec.state !== 'inactive') rec.stop(); rec = null; stopSpeech();
  tint.forEach(a => a.pause()); hush();
  if (was && !silent) recorded = true;
  recUI(false);
}
$('#rec-btn').onclick = () => { if (recTimer) pauseRec(); else startRec(); };
$('#b-go').onclick = () => {
  if (paused || recTimer) { const r = recorded; stopRec(true); recorded = r || true; }
  // the browser may hand over the last words a moment after you stop
  setTimeout(() => { const sum = demo ? { text: demo.summary, keywords: demo.keywords.slice(0, 6) } : summarize(); demo = null; const text = txFinal; post({ kind: 'b', title: $('#b-title').value.trim() || 'Untitled bummer', ...(sum ? { summary: sum.text, keywords: sum.keywords } : {}) }, { burn: text }); clearWords(); }, 300);
};

// save, then the tumbleweed the first time each day
function post(p, o = {}) {
  p.id = 'u' + Date.now(); p.date = today(); p.time = clock();
  S.posts.push(p); S.checkin = today();
  if (rolling() >= 7 && S.coinDay !== today()) { S.coins++; S.coinDay = today(); }
  save();
  if (p.kind === 'b' && o.burn != null) { burnHere(() => go('home', { reset: true })); return; } // a bummer: the note burns right where you read it, then Home
  go('streak', { reset: true, kind: p.kind }); // every post gets its tumbleweed: rolling or burning
}
R.streak = (isBack, o) => {
  stopAnims();
  const n = rolling();
  $('#st-title').textContent = rollText(n) + '.';
  $('#st-sub').textContent = n >= 7 ? 'You earned today’s coin.' : 'Seven days in a row earns a coin.';
  requestAnimationFrame(() => o.kind === 'b' ? playFire($('#stage')) : playRoll($('#stage'), true));
};

// the note you just said catches fire at a corner, chars, crumbles into ash and the ash blows away
let burnRaf = 0, burnT = 0;
R.burn = (isBack, o) => {
  cancelAnimationFrame(burnRaf); clearTimeout(burnT); $$('#b-wrap .flake').forEach(f => f.remove());
  const s = $('#s-burn'), n = $('#b-note'); s.classList.remove('out'); s.style.setProperty('--burnt', 0); n.style.display = ''; n.style.setProperty('--r', '-10%');
  $('#bn-title').textContent = o.p?.title || 'Untitled bummer';
  $('#bn-text').textContent = o.text || o.p?.summary || '';
  if (o.p) { (S.burned = S.burned || {})[o.p.id] = today(); save(); }
  const k = rolling(); $('#bn-sub').textContent = `Only ashes left. ${rollText(k)}.`;
  const T = 5200, t0 = performance.now() + 900, wrap = $('#b-wrap');
  let last = 0;
  const step = now => {
    const p = Math.max(0, (now - t0) / T), e = p < 1 ? p * p * (3 - 2 * p) : 1, r = -10 + e * 150; // % radius of the burnt hole
    n.style.setProperty('--r', r + '%'); s.style.setProperty('--burnt', e.toFixed(3)); // the light goes from warm to burnt grey
    if (p > 0 && p < 1 && now - last > 28) { last = now; flakes(n, wrap, r); }
    if (p < 1) burnRaf = requestAnimationFrame(step);
    else { n.style.display = 'none'; burnT = setTimeout(() => s.classList.add('out'), 500); }
  };
  burnRaf = requestAnimationFrame(step);
};
// the note on the record page catches fire at a corner: a ragged, glowing edge eats the paper, ash blows away
function burnHere(done) {
  const n = $('#rec-note'), wrap = $('#rec-ash'); $('#b-go').disabled = true;
  if (getComputedStyle(n).display === 'none') return done();
  const W = Math.ceil(n.offsetWidth), H = Math.ceil(n.offsetHeight), D = Math.hypot(W, H), ox = W * .3, oy = H * 1.12;
  const q = 2, w = Math.ceil(W / q), h = Math.ceil(H / q); // drawn at half size and stretched: much lighter on phones (iPhone above all)
  const cv = document.createElement('canvas'), mk = document.createElement('canvas'); cv.width = mk.width = w; cv.height = mk.height = h; cv.className = 'rburn'; n.appendChild(cv);
  const cx = cv.getContext('2d'), mx = mk.getContext('2d'), img = cx.createImageData(w, h), msk = mx.createImageData(w, h);
  // a few layers of soft noise make the burning edge ragged instead of a clean circle
  const noise = sc => { const gw = Math.ceil(W / sc) + 2, gh = Math.ceil(H / sc) + 2, g = Float32Array.from({ length: gw * gh }, Math.random);
    return (x, y) => { const fx = x / sc, fy = y / sc, i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, s = t => t * t * (3 - 2 * t), a = g[j * gw + i], b = g[j * gw + i + 1], c = g[(j + 1) * gw + i], d = g[(j + 1) * gw + i + 1];
      return a + (b - a) * s(u) + (c - a) * s(v) + (a - b - c + d) * s(u) * s(v); }; };
  const n1 = noise(56), n2 = noise(18), n3 = noise(6), base = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = x * q, Y = y * q; base[y * w + x] = Math.hypot(X - ox, Y - oy) / D + (n1(X, Y) - .5) * .32 + (n2(X, Y) - .5) * .12 + (n3(X, Y) - .5) * .05; }
  n.style.webkitMaskSize = n.style.maskSize = '100% 100%'; n.style.webkitMaskRepeat = n.style.maskRepeat = 'no-repeat';
  const T = 3000, t0 = performance.now() + 200; let last = 0;
  const paint = t => {
    const o = img.data, m = msk.data;
    for (let i = 0, k = 0; i < base.length; i++, k += 4) {
      const v = base[i] - t;
      if (v < 0) { m[k + 3] = 0; o[k + 3] = 0; continue; }
      m[k + 3] = 255;
      if (v < .012) { o[k] = 34; o[k + 1] = 24; o[k + 2] = 20; o[k + 3] = 255; } // charred rim
      else if (v < .04) { const f = .75 + Math.random() * .25, e = (v - .012) / .028; o[k] = 255 * f; o[k + 1] = (90 + 110 * e) * f; o[k + 2] = (20 + 60 * e) * f; o[k + 3] = 235 - 80 * e; } // glowing embers
      else if (v < .13) { const e = (v - .04) / .09; o[k] = 110; o[k + 1] = 62; o[k + 2] = 30; o[k + 3] = 150 * (1 - e) * (1 - e); } // scorched, browned paper
      else o[k + 3] = 0;
    }
    cx.putImageData(img, 0, 0); mx.putImageData(msk, 0, 0);
    const url = `url(${mk.toDataURL()})`; n.style.webkitMaskImage = n.style.maskImage = url;
  };
  const end = () => { n.style.visibility = 'hidden'; burnT = setTimeout(() => { n.removeChild(cv); ['webkitMaskImage', 'maskImage', 'webkitMaskSize', 'maskSize', 'webkitMaskRepeat', 'maskRepeat', 'visibility'].forEach(k => n.style[k] = ''); wrap.textContent = ''; done(); }, 1100); }; // let the last ash blow away
  const step = now => {
    const p = Math.max(0, (now - t0) / T), e = p < 1 ? p * p * (3 - 2 * p) : 1, t = -.08 + e * 1.45;
    paint(t);
    if (p > 0 && p < 1 && now - last > 28) { last = now; flakes(n, wrap, Math.max(0, t) * 100); }
    if (p < 1) burnRaf = requestAnimationFrame(step); else end();
  };
  burnRaf = requestAnimationFrame(step);
}
function flakes(n, wrap, r) {
  const b = n.getBoundingClientRect(), w0 = wrap.getBoundingClientRect();
  const cx = b.left + b.width * .3, cy = b.top + b.height * 1.12, R0 = Math.hypot(b.width, b.height) * r / 100 * 1.0;
  for (let i = 0; i < 3; i++) {
    const a = -Math.PI * (.05 + Math.random() * .9) - (Math.random() < .3 ? 0 : 0), x = cx + Math.cos(a) * R0, y = cy + Math.sin(a) * R0;
    if (x < b.left || x > b.right || y < b.top || y > b.bottom) continue;
    const f = document.createElement('i'), hot = Math.random() < .25, sz = hot ? 2 + Math.random() * 3 : 3 + Math.random() * 7;
    f.className = 'flake' + (hot ? ' hot' : ''); f.style.setProperty('--s', sz + 'px'); wrap.appendChild(f);
    const X = x - w0.left, Y = y - w0.top, dx = 60 + Math.random() * 220, dy = -(120 + Math.random() * 320), rot = Math.random() * 720 - 360;
    f.animate([{ transform: `translate(${X}px,${Y}px) rotate(0)`, opacity: 1 }, { transform: `translate(${X + dx * .35}px,${Y + dy * .3}px) rotate(${rot / 3}deg)`, opacity: .9, offset: .3 }, { transform: `translate(${X + dx}px,${Y + dy}px) rotate(${rot}deg) scale(.3)`, opacity: 0 }], { duration: 1800 + Math.random() * 1800, easing: 'cubic-bezier(.3,.1,.5,1)' }).onfinish = () => f.remove();
  }
}

/* ---------- You: today + earlier ---------- */
R.you = () => {
  stopAnims();
  $('#me-ani').innerHTML = animal(S.animal);
  $('#me-nick').textContent = S.nick; $('#me-sub').textContent = `Your animal: ${S.animal}`;
  { const n = rolling(); $('#y-roll-n').textContent = `${n} day${n === 1 ? '' : 's'}`; }
  $('#coin-n').textContent = S.coins + (S.coins === 1 ? ' coin' : ' coins');
  // so far: days rolling in a row (above) and your animal (moved here from Home)
  const ai = D.DRIFT.findIndex(x => x[0] === S.animal), nx = D.DRIFT[ai + 1], n = S.praiseTotal || 0;
  $('#y-ani').innerHTML = animal(S.animal); $('#y-next').textContent = nx ? `Next: ${nx[0]}` : S.animal;
  $('#y-bar').style.width = (nx ? Math.min(100, n / nx[1] * 100) : 100) + '%';
  renderCal();
  requestAnimationFrame(youHead);
};
const catChip = p => p.cat ? `<span class="cat-ic" style="width:18px;height:18px;display:inline-grid;vertical-align:-4px;margin-right:4px">${catIcon(p.cat)}</span>` : '';
const MARK = '<svg class="mark" viewBox="0 0 16 18" aria-hidden="true"><path d="M2 1.5h12v15l-6-4.5-6 4.5Z" fill="currentColor"/></svg>', MARK0 = MARK.replace('fill="currentColor"', 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"');
// each tab: the day, a dot for mellow and one for bummer (full when you posted one), the latest title and a bookmark if you saved something
const ASHPIC = '<svg class="ashpic" viewBox="0 0 104 88" aria-hidden="true" fill="none" stroke-linecap="round"><path d="M46 44c-5-5 3-9-1-15s3-10 0-16" stroke="#8d847d" stroke-width="1.8" opacity=".45"/><path d="M60 46c4-6-3-8 1-14" stroke="#8d847d" stroke-width="1.8" opacity=".3"/><path d="M10 80c3-4 7-5 10-8 3-2 4-6 8-7s6 1 9-2 6-6 10-5 5 4 9 3 6-3 9-1 3 5 7 6 6 2 8 5 6 5 9 9z" fill="#a39992"/><path d="M24 80c3-3 6-6 10-7s5-3 9-4 6 1 9 0 5-2 8 0 4 4 7 5 5 3 7 6z" fill="#857b74"/><path d="M38 74l4-3 3 2M58 72l3-2 4 3M48 77l3-2" stroke="#3A2E2B" stroke-width="1.6" opacity=".45"/><circle cx="52" cy="75" r="2.4" fill="#D9793F" opacity=".85"/><circle cx="63" cy="77" r="1.5" fill="#E9A060" opacity=".75"/><g fill="#a39992"><circle cx="16" cy="70" r="1.4"/><circle cx="88" cy="66" r="1.2"/><circle cx="80" cy="56" r="1"/><circle cx="26" cy="60" r=".9"/><circle cx="94" cy="76" r="1.5"/><circle cx="6" cy="78" r="1.2"/></g></svg>';
const burned = p => p.kind === 'b'; // every bummer is burnt: only ashes stay
const row = (d, ps) => { const p = ps[ps.length - 1], dt = parse(d), m = ps.some(x => x.kind === 'm'), bs = ps.filter(x => x.kind === 'b'), b = bs.length, ash = b && bs.every(burned);
  return `<button class="entry${p.feel === 'cute' ? ' loved' : ''}${burned(p) ? ' ash' : ''}" data-d="${d}" aria-label="${esc(longDay(d))}"><small>${WEEK[dt.getDay()].slice(0, 3)} ${dt.getDate()}</small><span class="dots">${m ? '<i class="dot m on"></i>' : ''}${b ? `<i class="dot b on${ash ? ' ash' : ''}"></i>` : ''}</span><strong>${esc(p.title)}</strong></button>`; };
// prototype: what you read, liked and saved each day is made up, the same for a given day every time
function dayStats(d) {
  let h = 0; for (const c of d) h = (h * 31 + c.charCodeAt(0)) | 0;
  const r = () => ((h = (h * 1103515245 + 12345) | 0) >>> 0) / 4294967296;
  const feed = D.FEED.filter(p => !p.demo), read = [];
  const n = 3 + Math.floor(r() * 5); while (read.length < n) { const p = feed[Math.floor(r() * feed.length)]; if (!read.includes(p)) read.push(p); }
  const liked = read.filter(() => r() < .45), saved = read.filter(() => r() < .25);
  return { read, liked, saved, got: Math.floor(r() * 15), minutes: 3 + Math.floor(r() * 20) };
}
function openWin(btn) {
  const d = btn.dataset.d, ps = byDate()[d] || [], st = dayStats(d), w = $('#dwin');
  const pane = (k, t, body) => `<div class="pane" role="button" tabindex="0" data-sec="${k}"><h5>${t} <span class="more">Open ›</span></h5>${body}</div>`;
  w.innerHTML = `<button class="x" aria-label="Close">×</button><h3>${esc(longDay(d))}</h3><p class="sub">Tap a box to open it</p><div class="panes">` +
    pane(0, 'Your day', ps.map((p, i) => `<div class="li${burned(p) ? ' ash' : ''}"><i class="dot ${p.kind}"></i><span>${esc(p.title)}</span><small>${p.kind === 'm' ? esc(p.cat) : 'Only you'}</small></div>`).join('') || '<p class="empty">Nothing posted yet.</p>') +
    pane(2, 'Saved', st.saved.length ? st.saved.map(p => `<div class="li">${MARK}<span>${esc(p.title)}</span></div>`).join('') : '<p class="empty">Nothing saved this day.</p>') +
    `</div>`;
  // grow out of the top corner of the tab you tapped
  const a = $('#app').getBoundingClientRect(), t = btn.getBoundingClientRect();
  const top = Math.max(16, Math.min(t.top - a.top, a.height - 420 - 120));
  w.style.top = top + 'px'; w.style.transformOrigin = `${t.left - a.left - 12}px ${t.top - a.top - top}px`;
  w.classList.add('on'); $('#dwin-catch').classList.add('on'); $$('.entry').forEach(e => e.classList.toggle('sel', e === btn));
  const panes = w.querySelector('.panes');
  w.querySelector('.x').onclick = closeWin;
  // each panel opens the whole day on its own page, at that panel's part
  w.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => openPart(d, +b.dataset.sec, b));
}
// the whole day: everything you posted, read and saved, in full
// each panel opens its own little window with just that part of the day, in full
function dayPart(d, sec, only) {
  const ps = (byDate()[d] || []).filter((x, k) => only == null || k === only), st = dayStats(d);
  const sum = p => p.summary ? [p.summary, p.keywords] : window.TW_BUMMERS?.SUMS[p.title] || null;
  const mine = p => p.kind === 'm'
    ? `<article class="dcard m"><div class="dk"><i class="dot m"></i>Mellow · ${catChip(p)}${esc(p.cat)}${p.time ? ' · ' + esc(p.time) : ''}</div><h3>${esc(p.title)}</h3><p>${esc(p.body || '')}</p></article>`
    : burned(p) ? `<article class="dcard ash"><div class="dk">Let go · only ashes left</div><h3>${esc(p.title)}</h3>${ASHPIC}</article>`
    : (() => { const s2 = sum(p), can = d !== today(); return `<article class="dcard b"${can ? ` data-burn="${esc(p.id)}"` : ''}><div class="dk"><i class="dot b"></i>Bummer · only you${p.time ? ' · ' + esc(p.time) : ''}</div><h3>${esc(p.title)}</h3>${s2 ? `<p>${esc(s2[0])}</p>${s2[1]?.length ? `<div class="tags">${s2[1].map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}` : '<p>No summary for this one.</p>'}<p class="burnhint">${can ? 'Slide right to let it go <b>→</b>' : 'From tomorrow you can let it go.'}</p></article>`; })();
  const theirs = (p, extra) => `<article class="dcard r"><div class="dk"><span class="av">${animal(p.animal, st.liked.includes(p))}</span>${esc(p.cat)}${st.liked.includes(p) ? ' · <b>Right on</b>' : ''}${extra || ''}</div><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></article>`;
  return [
    ['Your day', ps.length ? ps.map(mine).join('') : '<p class="small">Nothing posted this day.</p>'],
    [`You read · ${st.read.length}`, st.read.map(p => theirs(p)).join('')],
    [`Saved · ${st.saved.length}`, st.saved.length ? st.saved.map(p => theirs(p, ' · ' + MARK)).join('') : '<p class="small">Nothing saved this day.</p>'],
    ['In numbers', `<div class="dnums"><div><b>${st.read.length}</b><span>mellows read</span></div><div><b>${st.liked.length}</b><span>Right on given</span></div><div><b>${st.got}</b><span>Right on on yours</span></div><div><b>${st.minutes}′</b><span>slow reading</span></div></div>`],
  ][sec];
}
function openPart(d, sec, from, only) {
  const [t, html] = dayPart(d, sec, only), w = $('#dsec');
  w.innerHTML = `<div class="dsec-h"><button class="back" aria-label="Back to the day"><svg width="12" height="20" viewBox="0 0 12 20"><path d="M10 2 2 10l8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span><b>${esc(t)}</b><small>${esc(longDay(d))}</small></span></div><div class="dsec-b">${html}</div>`;
  // it grows out of the panel you tapped
  const a = w.getBoundingClientRect(), r = from.getBoundingClientRect();
  w.style.transformOrigin = `${r.left + r.width / 2 - a.left}px ${r.top + r.height / 2 - a.top}px`;
  w.classList.add('on');
  w.querySelector('.back').onclick = () => $('#dwin')?.classList.contains('on') ? closePart() : closeWin(); // opened on its own: close it all, so the next tap works
}
// slide a bummer to the right to let it go: it crumbles, then stays as ashes you can't open
{
  let card = null, x0 = 0, dx = 0;
  $('#dsec').addEventListener('pointerdown', e => { const c = e.target.closest('.dcard.b[data-burn]'); if (!c) return; card = c; x0 = e.clientX; dx = 0; c.classList.add('drag'); try { c.setPointerCapture(e.pointerId); } catch (er) {} });
  $('#dsec').addEventListener('pointermove', e => { if (!card) return; dx = Math.max(0, e.clientX - x0); card.style.transform = `translateX(${dx}px) rotate(${dx / 40}deg)`; card.style.opacity = 1 - Math.min(.35, dx / 600); });
  const end = () => {
    if (!card) return; const c = card; card = null; c.classList.remove('drag');
    if (dx < 110) { c.animate([{ transform: c.style.transform }, { transform: 'none' }], { duration: 250, easing: 'ease-out' }); c.style.transform = ''; c.style.opacity = ''; return; }
    const id = c.dataset.burn; c.style.transform = ''; c.style.opacity = '';
    const after = () => {
      (S.burned = S.burned || {})[id] = today(); save();
      const p = S.posts.find(x => x.id === id);
      c.outerHTML = `<article class="dcard ash"><div class="dk">Let go · only ashes left</div><h3>${esc(p ? p.title : '')}</h3>${ASHPIC}</article>`;
      renderCal(true); toast('Let go. Only ashes left.');
    };
    dust(c, after, true);
  };
  $('#dsec').addEventListener('pointerup', end); $('#dsec').addEventListener('pointercancel', end);
}
function closePart() { $('#dsec')?.classList.remove('on'); }
// everything you saved, all days together, in the same kind of window
// everything saved: the ones you bookmarked and the ones of past days, oldest first
function savedAll() {
  const mine = Object.entries(S.kept || {}).map(([id, d]) => [d, D.FEED.find(p => p.id === id)]).filter(x => x[1]);
  return [...Object.keys(byDate()).filter(d => d <= today()).flatMap(d => dayStats(d).saved.filter(p => !(S.kept || {})[p.id]).map(p => [d, p])), ...mine].sort((x, y) => x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0);
}
// your saved mellows live in folders: General, plus the ones you make
const FTINT = ['#F4CFB0', '#E3C6B2', 'var(--surf)'];
const BMK = '<svg viewBox="0 0 16 18" aria-hidden="true"><path d="M2 1.5h12v15l-6-4.5-6 4.5Z" fill="currentColor"/></svg>';
const folders = () => [{ id: 'general', name: 'General' }, ...(S.folders || [])];
const folderOf = p => (S.inFolder || {})[p.id] || 'general';
const inFolder = f => savedAll().filter(([, p]) => (S.kept || {})[p.id] ? folderOf(p) === f : f === 'general').reverse();
function makeFolder(name) {
  name = name.trim().slice(0, 28); if (!name) return null;
  const f = { id: 'f' + Date.now().toString(36), name };
  (S.folders = S.folders || []).push(f); save(); return f;
}
const BACK = '<svg width="12" height="20" viewBox="0 0 12 20"><path d="M10 2 2 10l8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function savedHead(t, sub) { return `<div class="dsec-h"><button class="back" aria-label="Back">${BACK}</button><span><b>${esc(t)}</b><small>${esc(sub)}</small></span></div>`; }
// the folders, as square tiles like the Mellows categories
function openSaved(from, typing) {
  const w = $('#dsec');
  const tiles = `<button class="tile ftile new" data-new style="--i:0"><span class="ti"><b>+</b></span><b>New folder</b><span class="small">Make your own archive</span></button>` + folders().map((f, i) => {
    const items = inFolder(f.id);
    return `<button class="tile ftile" data-f="${esc(f.id)}" style="--t:${FTINT[i % FTINT.length]};--i:${i + 1}"><span class="ti">${BMK}</span><b>${esc(f.name)}</b><span class="small">${items.length} saved</span><span class="who">${items.slice(0, 3).map(([, p]) => `<span>${animal(p.animal)}</span>`).join('')}</span></button>`;
  }).join('');
  w.innerHTML = savedHead('Saved mellows', 'Your folders') + `<div class="dsec-b">${typing ? newForm() : ''}<div class="tiles ftiles">${tiles}</div></div>`;
  if (from) { const a = w.getBoundingClientRect(), r = from.getBoundingClientRect(); w.style.transformOrigin = `${r.left + r.width / 2 - a.left}px ${r.top + r.height / 2 - a.top}px`; }
  w.classList.add('on'); w.querySelector('.back').onclick = closePart;
  w.querySelectorAll('[data-f]').forEach(b => b.onclick = () => openFolder(b.dataset.f));
  w.querySelector('[data-new]').onclick = () => openSaved(null, true);
  if (typing) wireNew(w, f => { toast(`Folder “${f.name}” made.`); openSaved(); }, () => openSaved());
}
const newForm = () => `<div class="fnew"><label for="fname">Name your folder</label><input id="fname" type="text" data-kb inputmode="none" autocomplete="off" maxlength="28" placeholder="e.g. Rainy days"><div class="frow"><button class="no">Cancel</button><button class="go">Create</button></div></div>`;
function wireNew(box, done, cancel) {
  const inp = box.querySelector('#fname');
  const ok = () => { const f = makeFolder(inp.value); if (!f) { inp.focus(); return; } inp.blur(); done(f); };
  box.querySelector('.fnew .go').onclick = ok;
  box.querySelector('.fnew .no').onclick = () => { inp.blur(); cancel(); };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ok(); } });
  setTimeout(() => TWKeyboard.focus(inp), 60);
}
// one folder: its mellows in full, newest first
function openFolder(id) {
  const w = $('#dsec'), f = folders().find(x => x.id === id), items = inFolder(id);
  w.innerHTML = savedHead(f.name, `${items.length} saved`) + '<div class="dsec-b">' +
    (items.length ? items.map(([d, p]) => `<article class="dcard r"><div class="dk"><span class="av">${animal(p.animal)}</span>${esc(p.cat)} · ${esc(longDay(d))}${(S.kept || {})[p.id] ? `<button class="fmove" data-mv="${esc(p.id)}">Move</button>` : ''}</div><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></article>`).join('')
      : '<p class="small">Nothing here yet. When you save a mellow, pick this folder.</p>') + '</div>';
  w.querySelector('.back').onclick = () => openSaved();
  w.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => saveSheet(D.FEED.find(p => p.id === b.dataset.mv), () => openFolder(id), 'Move to'));
}
// pick where to keep a mellow: General, one of your folders, or a new one
function saveSheet(p, done, title) {
  const sh = $('#ssheet'), c = $('#ssheet-catch');
  const close = () => { sh.classList.remove('on'); c.classList.remove('on'); if (document.activeElement?.matches('[data-kb]')) document.activeElement.blur(); };
  const pick = f => {
    S.kept = S.kept || {}; if (!S.kept[p.id]) S.kept[p.id] = today();
    (S.inFolder = S.inFolder || {})[p.id] = f.id; save(); close();
    toast(`Saved in ${f.name}. Find it on You → Saved.`); done && done();
  };
  const list = () => {
    sh.innerHTML = `<div class="grab"></div><h3>${title || 'Save to'}</h3>` +
      folders().map((f, i) => `<button class="sopt" data-f="${esc(f.id)}" style="--t:${FTINT[i % FTINT.length]}"><span class="ti">${BMK}</span><span><b>${esc(f.name)}</b><small>${inFolder(f.id).length} saved${S.kept?.[p.id] && folderOf(p) === f.id ? ' · it’s here now' : ''}</small></span></button>`).join('') +
      `<button class="sopt dash" data-new><span class="ti">+</span><span><b>New folder</b><small>Make it and save there</small></span></button>`;
    sh.querySelectorAll('[data-f]').forEach(b => b.onclick = () => pick(folders().find(f => f.id === b.dataset.f)));
    sh.querySelector('[data-new]').onclick = () => { sh.innerHTML = `<div class="grab"></div><h3>New folder</h3><p class="sub">“${esc(p.title)}” goes straight in.</p>` + newForm(); wireNew(sh, pick, list); };
  };
  list(); sh.classList.add('on'); c.classList.add('on'); c.onclick = close;
}
function closeWin() { closePart(); $('#dwin')?.classList.remove('on'); $('#dwin-catch')?.classList.remove('on'); $$('.entry').forEach(e => e.classList.remove('sel')); }
$('#dwin-catch').onclick = closeWin;
function dayLog() { if (!S.log || S.log.d !== today()) S.log = { d: today(), read: [], right: [] }; return S.log; }
// Home: hello, today's slow prompt with both ways to post, this month, the latest mellows from others, what you posted so far
const dayNo = () => Math.floor(parse(today()).getTime() / 864e5);
const TICK = '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>';
const CHEV = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>';
const ARROW = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
const SMALLHEART = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14S1.5 10 1.5 5.6A3.4 3.4 0 0 1 8 4a3.4 3.4 0 0 1 6.5 1.6C14.5 10 8 14 8 14Z" fill="currentColor"/></svg>';
const PEEK_TINT = ['#F2C9A9']; // every latest mellow in the same peach
let homePeek = [], homePrompt = 0;
R.home = () => {
  const t = today(), mon = t.slice(0, 7);
  $('#h-name').textContent = S.nick && S.nick !== 'You' ? S.nick : 'User'; // "Hello, User" until you give yourself a name
  homePrompt = dayNo() % D.PROMPTS.length; { const hp = $('#h-prompt'); if (hp) hp.textContent = D.PROMPTS[homePrompt]; } // a new prompt each day
  { const bs = S.posts.filter(x => x.kind === 'b' && x.date === t); $('.hc-p.b').classList.toggle('ash', bs.length > 0 && bs.every(burned)); } // a bummer let go today: the box turns to ash
  // this month: the days you posted, and how close the next animal is
  const days = new Set(S.posts.filter(p => p.date.startsWith(mon) && p.date <= t).map(p => p.date)).size;
  const ai = D.DRIFT.findIndex(x => x[0] === S.animal), nx = D.DRIFT[ai + 1], n = S.praiseTotal || 0;
  $('#h-ai').textContent = nx ? `${n} Right on so far. ${Math.max(0, nx[1] - n)} more and the ${nx[0]} is yours.` : `${n} Right on so far. You’re a ${S.animal} now.`;
  // from the mellows: today's first mellow of three categories, a different three each day
  const ref = refreshes(), k = dayNo() % D.CATS.length;
  homePeek = [0, 1, 2, 3, 4].map(i => openSet(D.CATS[(k + i) % D.CATS.length].id, ref).find(p => !DEMO.some(x => x.id === p.id))).filter(Boolean); // never the made-up posts that show how reporting works
  $('#h-peek').innerHTML = homePeek.map((p, i) => `<button type="button" class="hcard" data-hp="${i}" style="--t:${PEEK_TINT[i % PEEK_TINT.length]}"><span class="who"><i>${animal(p.animal)}</i>${esc(p.cat)}</span><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></button>`).join('');
  // so far: your latest three posts, mellows and bummers together
  const m = byDate(), mine = Object.keys(m).filter(d => d <= t).sort().reverse().flatMap(d => m[d].map((p, i) => [d, i, p]).reverse()).slice(0, 3);
  const all = S.posts.filter(p => p.date <= t).length;
  $('#h-count').innerHTML = all ? `${all} posted ${ARROW}` : 'Nothing yet';
  $('#h-sofar').innerHTML = mine.length ? mine.map(([d, i, p]) => {
    const x = parse(d), when = d === t ? 'Today' : `${WEEK[x.getDay()].slice(0, 3)} ${x.getDate()}`, b = p.kind === 'b', ash = b && burned(p);
    const meta = b ? `Bummer · ${ash ? 'let go' : 'only you see it'} · ${when}` : `Mellow${p.cat ? ' · ' + esc(p.cat) : ''} · ${when}`;
    return `<button type="button" class="hli" data-d="${d}" data-i="${i}"><span class="hck${b ? ' b' : ''}${ash ? ' ash' : ''}">${TICK}</span><span><b>${esc(p.title)}</b><small>${meta}</small></span>${CHEV}</button>`;
  }).join('') : '<div class="hempty"><i><b></b></i><p>What you post shows up here, mellows and bummers together.</p></div>';
};
// the Mellow / Bummer box on Home: tap a side or swipe; the dark pill rides along with the cards
{
  const box = $('#h-comp'), W = () => box.clientWidth;
  const setK = k => { box.dataset.k = k; box.style.setProperty('--x', k === 'b' ? 1 : 0); $$('#h-comp .seg button').forEach(x => x.setAttribute('aria-selected', x.dataset.k === k)); };
  $('#h-comp .seg').addEventListener('click', e => { const t = e.target.closest('[data-k]'); if (t) setK(t.dataset.k); });
  let x0 = null, y0 = 0, base = 0, dx = 0, lock = null;
  box.addEventListener('pointerdown', e => { if (e.target.closest('.seg,.hgo')) return; x0 = e.clientX; y0 = e.clientY; base = box.dataset.k === 'b' ? 1 : 0; dx = 0; lock = null; });
  box.addEventListener('pointermove', e => {
    if (x0 === null) return; dx = e.clientX - x0;
    if (!lock) { if (Math.abs(dx) < 6 && Math.abs(e.clientY - y0) < 6) return; lock = Math.abs(dx) > Math.abs(e.clientY - y0) ? 'x' : 'y'; if (lock === 'x') { box.classList.add('drag'); box.setPointerCapture(e.pointerId); } }
    if (lock !== 'x') return;
    box.style.setProperty('--x', Math.min(1.08, Math.max(-.08, base + dx / W()))); // finger, pill and cards all go the same way
  });
  const end = () => { if (x0 === null) return; box.classList.remove('drag'); if (lock === 'x') setK(Math.abs(dx) > W() * .18 ? (dx > 0 ? 'b' : 'm') : (base ? 'b' : 'm')); x0 = null; };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
}
// write a mellow from today's prompt: the writing page opens with it as the first line to answer
$('#h-write').addEventListener('click', () => {
  go('write');
  $('#w-body').placeholder = D.PROMPTS[homePrompt];
});
$('#h-peek').addEventListener('click', e => { const b = e.target.closest('[data-hp]'); if (!b) return; openPost = homePeek[+b.dataset.hp]; if (openPost) go('post'); });
$('#h-sofar').addEventListener('click', e => { const b = e.target.closest('.hli'); if (b) openPart(b.dataset.d, 0, b, +b.dataset.i); });
let calFilter = 'all';
$('#cfilter').addEventListener('click', e => {
  const v = e.target.closest('[data-v]'); // list or grid
  if (v) { S.calView = v.dataset.v; save(); $$('#cfilter [data-v]').forEach(x => { x.classList.toggle('on', x === v); x.setAttribute('aria-pressed', x === v); }); renderCal(); return; }
  const b = e.target.closest('[data-f]'); if (!b) return; calFilter = b.dataset.f; $$('#cfilter [data-f]').forEach(x => x.classList.toggle('on', x === b)); renderCal();
});
function renderCal(keep) { // keep: leave the list where the person had scrolled it
  const list = $('#months'), was = list.scrollTop, atNow = was < 5;
  const m = byDate(), t = today(), mine = m[t] || [], dt = parse(t);
  $('#todaycard').innerHTML = `<div class="thead"><span class="big display">Today</span><p>${WEEK[dt.getDay()]} ${dt.getDate()} ${MONTHS[dt.getMonth()]}</p></div>` +
    mine.map((p, i) => i < mine.length - 2 ? '' : `<button class="tline${p.feel === 'cute' ? ' loved' : ''}" data-i="${i}"><i class="dot ${p.kind}"></i><span>${catChip(p)}${esc(p.title)}</span><small>${esc(p.time || '')}</small></button>`).join('') +
    (mine.length > 2 ? `<button class="tmore">+${mine.length - 2} more</button>` : '');
  let month = '', html = '';
  const head = d => { const x = parse(d), name = MONTHS[x.getMonth()] + ' ' + x.getFullYear(); if (name !== month) { month = name; html += `<div class="mh">${name}</div>`; } };
  const pick = d => !m[d] ? [] : calFilter === 'all' ? m[d] : m[d].filter(x => x.kind === calFilter); // the filter keeps only mellows or only bummers
  const days = Object.keys(m).filter(d => d <= t && pick(d).length).sort().reverse(); // newest on top, older days below
  const grid = S.calView === 'grid';
  $$('#cfilter [data-v]').forEach(x => { const on = x.dataset.v === (grid ? 'grid' : 'list'); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  if (!grid) days.forEach(d => { head(d); html += row(d, pick(d)); });
  else if (days.length) {
    const months = [...new Set(days.map(d => d.slice(0, 7)))];
    if (!months.includes(t.slice(0, 7))) months.unshift(t.slice(0, 7));
    months.forEach(ym => {
      const first = parse(ym + '-01'), n = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      html += `<div class="mh">${MONTHS[first.getMonth()]} ${first.getFullYear()}</div><div class="gweek" aria-hidden="true"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div><div class="gmonth">`;
      html += '<span></span>'.repeat((first.getDay() + 6) % 7);
      for (let i = 1; i <= n; i++) {
        const d = `${ym}-${String(i).padStart(2, '0')}`, ps = pick(d), now = d === t ? ' now' : '';
        if (!ps.length) { html += `<span class="gcell${now}">${i}</span>`; continue; }
        const mm = ps.some(x => x.kind === 'm'), bs = ps.filter(x => x.kind === 'b'), ash = bs.length && bs.every(burned);
        html += `<button class="gcell has${now}" data-d="${d}" aria-label="${esc(longDay(d))}">${i}<span class="dots">${mm ? '<i class="dot m on"></i>' : ''}${bs.length ? `<i class="dot b on${ash ? ' ash' : ''}"></i>` : ''}</span></button>`;
      }
      html += '</div>';
    });
  }
  if (!html) html = `<p class="small" style="text-align:center;margin:24px 0">${{ b: 'No bummers yet.', m: 'No mellows yet.' }[calFilter] || ''}</p>`;
  $('#past').innerHTML = html;
  if (keep && !atNow) list.scrollTop = was; else requestAnimationFrame(() => { list.scrollTop = 0; });
}

function closeDay() { $('#dsheet').classList.remove('on'); $('#dsheet-in').classList.remove('exp'); $$('.entry').forEach(e => e.classList.remove('sel')); }
let openDay = null, openIdx = 0;
const REPLY = { cute: 'Kept close. It gets a little heart.', meh: 'Fair. Not every day is a postcard.', '': '' };
const face = f => f === 'cute' ? animal(S.animal, true) + RAYS : animal(S.animal);
function memory(p, d) {
  const ago = diffDays(today(), d), n = S.posts.filter(x => x.kind === 'm' && x.cat === p.cat && x.date <= p.date).length;
  const nth = n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th');
  const f = p.feel || '';
  return `<div class="memory"><div class="face${f === 'meh' ? ' meh' : ''}">${face(f)}</div><h4>${ago ? 'Remember this one?' : 'How does it feel now?'}</h4>
    <p class="facts">${ago === 0 ? 'Posted today' : ago === 1 ? 'Yesterday' : ago + ' days ago'} · your ${nth} ${esc(p.cat)} mellow</p>
    <div class="pick"><button data-feel="cute" class="${f === 'cute' ? 'on' : ''}">Cute!</button><button data-feel="meh" class="${f === 'meh' ? 'on' : ''}">Meh</button></div>
    <p class="reply" aria-live="polite">${REPLY[f]}</p><button class="another">Show me another one</button></div>`;
}
function feel(v) {
  const p = (byDate()[openDay] || [])[openIdx], box = $('#dsheet-in .memory'); if (!p || !box) return;
  const f = p.feel === v ? '' : v; p.feel = f; save(); // tap again to undo
  box.querySelectorAll('[data-feel]').forEach(b => b.classList.toggle('on', b.dataset.feel === f));
  const fc = box.querySelector('.face'); fc.innerHTML = face(f); fc.classList.toggle('meh', f === 'meh');
  box.querySelector('.reply').textContent = REPLY[f];
  $$(`.entry[data-d="${openDay}"], .tline[data-i="${openIdx}"]`).forEach(el => { if (el.matches('.entry') || openDay === today()) el.classList.toggle('loved', f === 'cute'); });
  if (f === 'cute') {
    fc.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 450, easing: 'ease-out' });
    for (let i = 0; i < 7; i++) { const q = document.createElement('i'); q.className = 'heart'; q.textContent = '♥'; fc.appendChild(q);
      q.animate([{ opacity: 0, transform: 'translate(-50%,0) scale(.5)' }, { offset: .2, opacity: 1 }, { opacity: 0, transform: `translate(${(i - 3) * 26 - 8}px,${-60 - (i % 3) * 22}px) scale(1.2)` }], { duration: 900, delay: i * 50, easing: 'ease-out', fill: 'both' }).onfinish = () => q.remove(); }
  }
}
function another() {
  const mine = S.posts.filter(x => x.kind === 'm' && !(x.date === openDay && byDate()[openDay][openIdx] === x));
  if (!mine.length) return;
  const x = mine[Math.floor(Math.random() * mine.length)];
  showDay(x.date, byDate()[x.date].indexOf(x)); $('#dsheet-in').classList.add('exp');
}
// a bummer shows only its title; slid open, it asks what to do with it
function decide(d, p) {
  const ago = diffDays(today(), d);
  const old = p && !p.summary && window.TW_BUMMERS?.SUMS[p.title]; // the bummers already in your history have a made-up summary too
  const text = p?.summary || old?.[0], keys = p?.summary ? p.keywords : old?.[1];
  const sum = text ? `<div class="bsum"><h5>What you said</h5><p>${esc(text)}</p>${keys?.length ? `<div class="tags">${keys.map(k => `<span>${esc(k)}</span>`).join('')}</div>` : ''}</div>` : '';
  return sum + `<div class="memory"><div class="face">${animal(S.animal)}</div><h4>Still carrying this one?</h4>
    <p class="facts">${ago === 0 ? 'Posted today' : ago === 1 ? 'Yesterday' : ago + ' days ago'} · only you can see it</p>
    ${ago === 0 ? '<p class="facts" style="margin:0">Sleep on it. From tomorrow you can choose to let it go.</p>' : '<div class="pick"><button data-let="go">Let it go</button><button data-let="keep">Keep it</button></div>'}</div>`;
}
function showDay(d, i) {
  const ps = byDate()[d] || []; if (!ps.length) return closeDay();
  openDay = d; openIdx = i ?? ps.length - 1; // opens on the latest thing posted
  const p = ps[openIdx], isM = p.kind === 'm';
  let h = `<div class="grab" aria-hidden="true"></div><button class="close" data-close aria-label="Close">×</button>`;
  if (ps.length > 1) h += `<div class="bubbles">${ps.map((x, k) => `<button class="${x.kind}${k === openIdx ? ' on' : ''}" data-i="${k}" aria-label="${x.kind === 'm' ? 'Mellow' : 'Bummer'} ${k + 1}">${k + 1}</button>`).join('')}</div>`;
  h += `<div class="drow"><span>${esc(d === today() ? 'Today' : shortDay(d))}${p.time ? ' · ' + esc(p.time) : ''}</span><span class="chip">${isM ? catChip(p) + 'Shared in ' + esc(p.cat) : 'Only you'}</span></div><h3>${esc(p.title)}</h3>`;
  h += isM ? `<div class="body"><p class="ex">${esc(p.body)}</p>${memory(p, d)}</div>` : `<div class="body">${decide(d, p)}</div><p class="hint">${d === today() ? 'Slide up to see what you said' : 'Slide up to keep it or let it go'}</p>`;
  const sh = $('#dsheet-in'); sh.innerHTML = h; sh.classList.remove('exp', 'm', 'b'); sh.classList.add(p.kind);
  sh.style.height = ''; sh.style.transform = ''; sh.style.opacity = '';
  $('#dsheet').classList.add('on'); $('#toast').classList.remove('on');
  sh.dataset.more = '1'; // a mellow opens onto its memory, a bummer onto the choice: keep it or let it go
  if (isM) sh.insertAdjacentHTML('beforeend', '<p class="hint">Slide up for more</p>');
  $$('.entry').forEach(e => e.classList.toggle('sel', e.dataset.d === d));
}
// the You page scrolls as one: the header stays on top and shrinks with the scroll into a small panda + You
const youHead = (() => {
  const you = $('#s-you'), head = $('#s-you .ytop'), spacer = $('#yspacer'), far = $('#yfar'); let big = 0, small = 0, farH = 0;
  const paint = () => {
    const p = big > small ? Math.min(1, Math.max(0, you.scrollTop / (big - small))) : 0;
    you.style.setProperty('--p', p.toFixed(3)); you.classList.toggle('folded', p > .5);
    const h = big - (big - small) * p; head.style.height = h + 'px'; head.style.marginBottom = -h + 'px';
    far.style.height = farH * (1 - p) + 'px';
  };
  const measure = () => { // the header's full height (panda, You and So far), and its height at the end: the small panda + You row
    you.style.setProperty('--p', 0); head.style.height = ''; head.style.marginBottom = ''; far.style.height = '';
    farH = far.offsetHeight;
    big = head.offsetHeight; const top = parseFloat(getComputedStyle(head).paddingTop) - 26;
    small = top + 10 + 36 + 10 + 22; // + the fade the rows dissolve into
    spacer.style.height = big + 'px'; head.style.marginBottom = -big + 'px';
    paint();
  };
  you.addEventListener('scroll', paint, { passive: true });
  head.addEventListener('click', e => { if (you.classList.contains('folded') && !e.target.closest('button')) you.scrollTo({ top: 0, behavior: 'smooth' }); });
  addEventListener('resize', () => { if (cur === 'you') measure(); });
  return measure;
})();
$('#months').addEventListener('click', e => { const b = e.target.closest('.entry, .gcell[data-d]'); if (!b) return; openPart(b.dataset.d, 0, b); }); // straight to your day: saved mellows live in Mellows now
$('#todaycard').addEventListener('click', e => { const b = e.target.closest('.tline'); if (b) showDay(today(), +b.dataset.i); else if (e.target.closest('.tmore')) showDay(today(), 0); });
$('#dsheet-in').addEventListener('click', e => {
  if (e.target.closest('[data-close]')) return closeDay();
  const f = e.target.closest('[data-feel]'); if (f) return feel(f.dataset.feel);
  if (e.target.closest('.another')) return another();
  const l = e.target.closest('[data-let]'); if (l) return l.dataset.let === 'go' ? burst() : closeDay();
  const b = e.target.closest('[data-i]'); if (b) showDay(openDay, +b.dataset.i);
});
let bursting = false;
function burst() {
  const sh = $('#dsheet-in'), p = (byDate()[openDay] || [])[openIdx]; if (!p || p.kind !== 'b' || bursting) return;
  bursting = true; sh.classList.add('lift');
  // the card crumbles into dust from top to bottom and the wind takes it
  const done = () => {
    bursting = false; sh.classList.remove('lift'); sh.style.maskImage = sh.style.webkitMaskImage = ''; sh.style.opacity = '';
    const at = S.posts.indexOf(p); if (at < 0) return;
    S.posts.splice(at, 1); save(); closeDay(); renderCal(true);
    toast('Gone.'); const u = document.createElement('button'); u.textContent = 'Undo';
    u.onclick = () => { S.posts.splice(at, 0, p); save(); renderCal(true); $('#toast').classList.remove('on'); };
    $('#toast').appendChild(u);
  };
  dust(sh, done);
}
function dust(sh, done, across) { // across: crumbles from left to right, like the slide
  const app = $('#app').getBoundingClientRect(), box = sh.getBoundingClientRect(), W = Math.round(box.width), H = Math.round(Math.min(box.height, app.bottom - box.top));
  // a rough picture of the card, only to give every grain the colour of the spot it comes from
  const pic = document.createElement('canvas'); pic.width = W; pic.height = H; const g = pic.getContext('2d', { willReadFrequently: true });
  g.fillStyle = getComputedStyle(sh).backgroundColor; g.fillRect(0, 0, W, H);
  sh.querySelectorAll('.memory, .memory button, .chip, .face svg').forEach(el => { const r = el.getBoundingClientRect(), c = getComputedStyle(el).backgroundColor;
    g.fillStyle = el.matches('svg') || el.matches('button') ? '#3A2E2B' : c; if (el.matches('button')) { g.strokeStyle = g.fillStyle; g.lineWidth = 2; g.strokeRect(r.left - box.left, r.top - box.top, r.width, r.height); } else if (el.matches('svg')) { g.beginPath(); g.arc(r.left - box.left + r.width / 2, r.top - box.top + r.height / 2, r.width * .4, 0, 7); g.fill(); } else g.fillRect(r.left - box.left, r.top - box.top, r.width, r.height); });
  sh.querySelectorAll('h3, h4, .facts, .memory button, .drow span, .dk, p').forEach(el => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; g.fillStyle = cs.color; g.textBaseline = 'middle'; const mid = el.matches('h4, .facts, button'); g.textAlign = mid ? 'center' : 'left';
    g.fillText(el.textContent.trim(), r.left - box.left + (mid ? r.width / 2 : 0), r.top - box.top + r.height / 2); });
  const px = g.getImageData(0, 0, W, H).data, SWEEP = 900, LIFE = 900, step = 4, bits = [];
  for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
    const i = (y * W + x) * 4; if (px[i + 3] < 40) continue;
    bits.push({ x, y, c: `rgb(${px[i]},${px[i + 1]},${px[i + 2]})`, t: (across ? x / W : y / H) * SWEEP + Math.random() * 220, vx: (across ? 60 : 30) + Math.random() * 130, vy: -20 - Math.random() * 110, w: Math.random() * 6.28, s: 2 + Math.random() * 2.5 });
  }
  const cv = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1); cv.width = app.width * dpr; cv.height = app.height * dpr;
  cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:39;pointer-events:none'; $('#app').appendChild(cv);
  const c = cv.getContext('2d'); c.scale(dpr, dpr);
  const ox = box.left - app.left, oy = box.top - app.top, t0 = performance.now();
  const frame = now => {
    const t = now - t0, edge = t / SWEEP * 100; // the part of the card that is still whole
    // mask positions are in pixels of the visible card (it may reach below the screen)
    const at = edge / 100 * (across ? W : H);
    const m = edge < 112 ? `linear-gradient(${across ? 90 : 180}deg,transparent ${at - 30}px,#000 ${at + 40}px)` : 'linear-gradient(transparent,transparent)';
    sh.style.maskImage = sh.style.webkitMaskImage = m;
    c.clearRect(0, 0, app.width, app.height);
    for (const b of bits) {
      const k = (t - b.t) / LIFE; if (k < 0 || k >= 1) continue;
      c.globalAlpha = 1 - k * k; c.fillStyle = b.c; const z = b.s * (1 - k * .6);
      c.fillRect(ox + b.x + b.vx * k * k + Math.sin(b.w + k * 6) * 5 * k, oy + b.y + b.vy * k * k, z, z);
    }
    if (t < SWEEP + 220 + LIFE) requestAnimationFrame(frame); else { cv.remove(); sh.style.opacity = '0'; done(); }
  };
  requestAnimationFrame(frame);
}
// drag the sheet. It stays attached to the bottom bar: sliding up grows it, mellow or bummer
{
  const sh = $('#dsheet-in'), ease = { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' };
  let y0 = null, dy = 0, h0 = 0;
  sh.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    const body = sh.querySelector('.body');
    if (sh.classList.contains('exp') && body && body.contains(e.target) && body.scrollTop > 0) return;
    e.preventDefault(); y0 = e.clientY; dy = 0; h0 = sh.offsetHeight; sh.classList.add('drag'); try { sh.setPointerCapture(e.pointerId); } catch (er) {}
  });
  sh.addEventListener('pointermove', e => {
    if (y0 === null) return; dy = e.clientY - y0;
    const exp = sh.classList.contains('exp'), up = dy < 0 && !exp;
    sh.style.transform = dy > 0 && !exp ? `translateY(${dy}px)` : '';
    sh.style.height = up ? `${h0 - dy * (sh.dataset.more ? 1 : .12)}px` : dy > 0 && exp ? `${h0 - dy}px` : '';
  });
  const end = e => {
    if (y0 === null) return; if (e.type === 'pointerup') dy = e.clientY - y0; y0 = null; sh.classList.remove('drag');
    const from = { height: sh.offsetHeight + 'px', transform: sh.style.transform || 'translateY(0px)' };
    sh.style.height = ''; sh.style.transform = ''; sh.style.opacity = ''; sh.classList.remove('lift');
    if (dy < -40 && sh.dataset.more) sh.classList.add('exp');
    else if (dy > 60) { if (sh.classList.contains('exp')) { sh.classList.remove('exp'); sh.querySelector('.body').scrollTop = 0; } else return closeDay(); }
    sh.animate([from, { height: sh.offsetHeight + 'px', transform: 'translateY(0px)' }], ease); // settles smoothly
  };
  sh.addEventListener('pointerup', end); sh.addEventListener('pointercancel', end);
}
function closeCompose() { $('#drawer').classList.remove('on'); $('#plus').classList.remove('on'); }
function toggleCompose() { closeDay(); const on = $('#drawer').classList.toggle('on'); $('#plus').classList.toggle('on', on); }
$('#plus').onclick = () => go('home', { reset: true }); // the middle of the bar is now Home
$('#drawer').addEventListener('click', e => { if (e.target.id === 'drawer') closeCompose(); });
let dy0 = null;
$('#drawer').addEventListener('touchstart', e => dy0 = e.touches[0].clientY, { passive: true });
$('#drawer').addEventListener('touchend', e => { if (dy0 !== null && e.changedTouches[0].clientY - dy0 > 50) closeCompose(); dy0 = null; });
($('#legend') || {}).onclick = () => {
  popover(`<div class="kinds"><b>Two kinds of moments</b><p><i class="dot m"></i><span><b>Mellow</b>: a good, slow moment. You write it, others can read it.</span></p><p><i class="dot b"></i><span><b>Bummer</b>: something to get off your chest. You say it, only you see it. The audio is never saved, only a short summary of what you said.</span></p></div>`);
  $('#pop').style.top = ($('#legend').getBoundingClientRect().bottom - $('#app').getBoundingClientRect().top + 6) + 'px';
};
$('#coin-btn').onclick = () => popover(`<b>Coins</b>${COIN_TEXT}`, $('#coin-btn'));
$('#saved-btn').onclick = e => openSaved(e.currentTarget);
$('#me').onclick = () => go('drift');
$('#p-name').addEventListener('input', e => { S.nick = e.target.value.trim() || 'You'; save(); });

/* ---------- 11.1 Your drift ---------- */
R.drift = () => {
  $('#p-name').value = S.nick === 'You' ? '' : S.nick; $('#p-name').placeholder = 'Type your name';
  const i = D.DRIFT.findIndex(a => a[0] === S.animal), nxt = D.DRIFT[i + 1];
  const n = S.praiseTotal || 0, cur = D.DRIFT[i], from = cur[1], to = nxt ? nxt[1] : n || 1, pct = nxt ? Math.min(100, n / to * 100) : 100;
  // where you are now, and how far to the next animal
  $('#drift-hero').innerHTML = `<div class="dhero"><span class="big-ani">${animal(S.animal)}</span><small>Stage ${i + 1} of ${D.DRIFT.length}</small><h2>You’re a ${esc(S.animal)}</h2></div>
    <div class="dwhy"><b>Why a ${esc(S.animal)}?</b><p>${esc(cur[2])} Your animal changes with the Right on people give to your mellows: the more slow moments you share, the slower it gets.</p></div>`;
  $('#drift-sub').innerHTML = `    <div class="dprog"><div class="dp-row"><span>${nxt ? `Next: <b>${esc(nxt[0])}</b>` : 'You found every animal'}</span><span><b>${n}</b>${nxt ? ' / ' + to : ''} Right on</span></div><div class="dp-bar"><u style="width:${pct}%"></u></div>${nxt ? `<p>${to - n} more Right on to become a ${esc(nxt[0])}. No rush.</p>` : ''}</div>
    <h4 class="dpath-h">Your path</h4>`;
  // the whole path: done ones are grey and quiet, yours is lit, the next ones wait
  $('#drift').innerHTML = D.DRIFT.map(([a, at, txt], k) => {
    const st = k < i ? 'done' : k === i ? 'now' : k === i + 1 ? 'next' : 'later';
    const tag = st === 'done' ? '<span class="dtag">✓ Done</span>' : st === 'now' ? '<span class="dtag on">You’re here</span>' : `<span class="dtag">at ${at}</span>`;
    return `<div class="dstep ${st}"><span class="ds-ani">${animal(a)}</span><span class="ds-t"><b>${k + 1}. ${a}</b><small>${st === 'done' ? 'Completed' : st === 'now' ? 'Your animal now' : st === 'next' ? `${at - n} Right on to go` : 'Later on'}</small></span>${tag}</div>`;
  }).join('');
};

/* ---------- 10 Mellows ---------- */
const CTINT = ['#F4CFB0']; // every category in the same mellow peach
const catTint = c => CTINT[Math.max(0, D.CATS.findIndex(x => x.id === c)) % CTINT.length];
R.mellows = () => {
  $('#banner').hidden = !S.banner;
  const TINT = CTINT;
  const ref = refreshes(); let fresh = 0, total = 0;
  $('#cat-rows').innerHTML = D.CATS.map((c, i) => {
    const open = openSet(c.id, ref), n = open.filter(p => !S.seen[p.id]).length; fresh += n; total += open.length;
    return `<button class="tile" data-cat="${esc(c.id)}" style="--t:${TINT[i % TINT.length]};--i:${i}"><span class="wm" aria-hidden="true">${catIcon(c.id)}</span><span class="ti"><span class="cat-ic">${catIcon(c.id)}</span></span><b>${esc(c.id)}</b><span class="small">${esc(c.desc)}</span><span class="who">${three(c.id, open).map(a => `<span>${animal(a)}</span>`).join('')}</span></button>`;
  }).join('');
  const read = total - fresh; // the count of new ones is the same every day, so say what changes: how much you've read
};
// Feed comes alive as you move: tiles drift at their own pace and the big icons turn
{
  const sc = $('#s-mellows .scroll'); let y0 = null, pull = 0, raf = 0;
  const paint = () => {
    raf = 0; const st = sc.scrollTop;
    $$('#cat-rows .tile').forEach((t, i) => {
      const row = Math.floor(i / 2), col = i % 2, k = 1 + row * .35 + col * .15;
      t.style.translate = `0 ${(pull * .12 * k).toFixed(1)}px`;
      t.style.rotate = `${(pull * .006 * (col ? 1 : -1)).toFixed(2)}deg`;
      const w = t.querySelector('.wm'); if (w) w.style.rotate = `${((st + pull) * .25 * (col ? 1 : -1)).toFixed(1)}deg`;
      const ic = t.querySelector('.ti .cat-ic'); if (ic) ic.style.translate = `0 ${(-pull * .05 * k).toFixed(1)}px`;
    });
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
  const settle = () => { $$('#cat-rows .tile, #cat-rows .wm, #cat-rows .cat-ic').forEach(x => x.style.transition = 'translate .6s cubic-bezier(.3,1.5,.5,1), rotate .6s cubic-bezier(.3,1.5,.5,1)'); pull = 0; ask(); };
  const live = () => $$('#cat-rows .tile, #cat-rows .wm, #cat-rows .cat-ic').forEach(x => x.style.transition = 'none');
  sc.addEventListener('scroll', ask, { passive: true });
  sc.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; live(); }, { passive: true });
  sc.addEventListener('touchmove', e => { if (y0 === null) return; const d = e.touches[0].clientY - y0; pull = Math.sign(d) * Math.min(90, Math.abs(d) * .6); ask(); }, { passive: true });
  sc.addEventListener('touchend', () => { y0 = null; settle(); }, { passive: true });
  let wt; sc.addEventListener('wheel', e => { live(); pull = Math.max(-60, Math.min(60, pull - e.deltaY * .3)); ask(); clearTimeout(wt); wt = setTimeout(settle, 120); }, { passive: true });
}
$('#banner-x').onclick = e => { e.stopPropagation(); S.banner = false; save(); $('#banner').hidden = true; };
$('#cat-rows').addEventListener('click', e => { const r = e.target.closest('[data-cat]'); if (r) { listCat = r.dataset.cat; go('list'); } });

let listCat = 'Friendship', openPost = null, sentT = null;
const isOpenCat = c => !!(S.unlocked && S.unlocked[c]), isOpen = () => isOpenCat(listCat);
const feedFor = cat => D.FEED.filter(p => p.cat === cat && !p.demo).slice(0, 6); // 6 per category: 3 open, 3 behind a coin
// two made-up posts that deserve a report, to show how reporting works; they sit on top of Friendship
const DEMO = [
  { id: 'demo-ad', demo: true, cat: 'Friendship', animal: 'Cheetah', title: '50% off slow candles!!!', body: 'Feeling stressed? Buy our Ultra Chill candles TODAY and get 50% off with code RELAX50. Limited time only, hurry up, only a few left! Click the link in my profile and tell all your friends. No refunds.' },
  { id: 'demo-mean', demo: true, cat: 'Friendship', animal: 'Lizard', title: 'My classmate is useless', body: 'Spent the whole group project watching this one guy mess everything up, as usual. He is so slow and clueless it is actually funny. We made a second group chat without him just to laugh about it. Honestly the best part of my week.' },
];
D.FEED.push(...DEMO);
// three random stories you haven't been shown yet; kept for the rest of the day
function draw(cat, ref) {
  const all = feedFor(cat), coin = all.slice(3, 6), pool = all.filter(p => !coin.includes(p));
  const n = ref.used[cat] || 0, key = cat + '|' + n;
  ref.sets = ref.sets || {};
  if (!ref.sets[key]) {
    S.shown = S.shown || {};
    let seen = S.shown[cat] || [], ids;
    if (!seen.length && !n) ids = pool.slice(0, 3).map(p => p.id); // very first visit
    else {
      let left = pool.filter(p => !seen.includes(p.id) && !S.hidden[p.id]);
      if (left.length < 3) { const today3 = Object.entries(ref.sets).filter(([k]) => k.startsWith(cat + '|')).flatMap(([, v]) => v); seen = today3; left = pool.filter(p => !seen.includes(p.id) && !S.hidden[p.id]); } // all read: start the pile again
      ids = left.map(p => [Math.random(), p.id]).sort((x, y) => x[0] - y[0]).slice(0, 3).map(x => x[1]);
    }
    ref.sets[key] = ids; S.shown[cat] = [...seen, ...ids]; save();
  }
  return ref.sets[key].map(id => all.find(p => p.id === id)).filter(Boolean);
}
// each category shows the same three all day, new ones the next day
// every tile shows the same number of animals: the ones waiting for you, topped up with others from the same category
function three(cat, open) {
  const a = open.map(p => p.animal);
  for (const p of D.FEED) { if (a.length >= 3) break; if (p.cat === cat && !a.includes(p.animal)) a.push(p.animal); }
  for (const x of D.DRIFT) { if (a.length >= 3) break; if (!a.includes(x[0])) a.push(x[0]); }
  return a.slice(0, 3);
}
function openSet(cat, ref) {
  ref.open = ref.open || {}; const key = cat + '|' + (ref.used[cat] || 0);
  if (!ref.open[key]) { ref.open[key] = [...DEMO.filter(p => p.cat === cat), ...draw(cat, ref)].filter(p => !S.hidden[p.id]).slice(0, 3).map(p => p.id); save(); }
  return ref.open[key].map(id => D.FEED.find(p => p.id === id)).filter(p => p && !S.hidden[p.id]);
}
function refreshes() { if (!S.ref || S.ref.day !== today() || typeof S.ref.used !== 'object') S.ref = { day: today(), used: {} }; return S.ref; }
if (location.search.includes('reset')) { delete S.ref; ['demo-ad', 'demo-mean'].forEach(id => delete S.hidden[id]); save(); } // for testing: .../?reset
R.list = () => {
  $('#list-h').textContent = listCat;
  const ref = refreshes(), base = feedFor(listCat);
  const fresh = openSet(listCat, ref); // the same 3 all day; a reported one just goes away
  const vis = [...fresh, ...(isOpen() ? base.slice(3, 6) : [])].filter(p => !S.hidden[p.id]), locked = isOpen() ? [] : base.slice(3, 6);
  if (!vis.length && !locked.length) {
    $('#list').innerHTML = `<div class="empty"><div style="width:84px;height:84px;margin:0 auto 14px">${animal('Snail')}</div><h3 style="margin:0 0 6px;font-size:22px">Nothing here.</h3><p class="small" style="margin:0 auto;max-width:280px">Nothing to catch up on. Take it easy.</p></div>`;
    return;
  }
  const li = (p, lock) => `<button class="pli${!lock && S.seen[p.id] ? ' seen' : ''}" data-post="${p.id}"${lock ? ' tabindex="-1" aria-hidden="true"' : ''}><span class="av">${animal(p.animal, !lock && S.praised[p.id])}${!lock && S.praised[p.id] ? RAYS : ''}</span><span><b>${esc(p.title)}</b><p>${esc(p.body)}</p></span><span class="chev">›</span></button>`;
  $('#list').innerHTML = vis.map(p => li(p)).join('') + (locked.length ? `<div class="locked">${locked.map(p => li(p, true)).join('')}<button class="btn unlock" id="unlock">${GOLD}Use 1 coin to read more</button></div>` : '');
  const u = $('#unlock'); if (u) u.onclick = () => {
    if (!S.coins) { popover(`<b>No coins yet</b>${COIN_TEXT}`); return; }
    S.coins--; (S.unlocked = S.unlocked || {})[listCat] = true; save(); R.list(); toast('More mellows unlocked.');
  };
};
$('#list').addEventListener('click', e => { const b = e.target.closest('[data-post]'); if (!b) return; openPost = D.FEED.find(p => p.id === b.dataset.post); if (openPost) go('post'); });

/* ---------- 20.x Post ---------- */
R.post = () => {
  const p = openPost; if (!p) return;
  S.seen[p.id] = true; { const lg = dayLog(); if (!lg.read.includes(p.id)) lg.read.push(p.id); } save();
  const on = !!S.praised[p.id];
  S.kept = S.kept || {}; const kept = !!S.kept[p.id];
  $('#s-post').style.setProperty('--pt', catTint(p.cat));
  $('#post').innerHTML = `<article class="post"><div class="pk"><span class="av">${animal(p.animal)}</span><span class="cat-ic">${catIcon(p.cat)}</span>${esc(p.cat)}</div><div class="post-h"><h2>${esc(p.title)}</h2></div><p>${esc(p.body)}</p></article><div class="pacts"><button class="ron${on ? ' on' : ''}" id="praise" aria-pressed="${on}" aria-label="Right on">${HEART}<span class="ron-t">Right on</span></button><button class="keep${kept ? ' on' : ''}" id="keep" aria-pressed="${kept}" aria-label="Save this mellow">${kept ? MARK : MARK0}<span>${kept ? 'Saved' : 'Save'}</span></button></div>`;
  $('#post').scrollTop = 0;
  // the bookmark in the corner keeps the mellow in your Saved
  $('#keep').onclick = () => {
    const k = $('#keep'), mark = on => { k.classList.toggle('on', on); k.setAttribute('aria-pressed', on); k.innerHTML = (on ? MARK : MARK0) + `<span>${on ? 'Saved' : 'Save'}</span>`; };
    if (S.kept[p.id]) { delete S.kept[p.id]; if (S.inFolder) delete S.inFolder[p.id]; save(); mark(false); toast('Removed from Saved.'); return; }
    saveSheet(p, () => mark(true));
  };
  $('#praise').onclick = () => {
    const b = $('#praise');
    // like a like: tap to colour it in, tap again to take it back; you stay on the mellow
    if (S.praised[p.id]) {
      delete S.praised[p.id]; { const lg = dayLog(); lg.right = lg.right.filter(x => x !== p.id); } save(); b.classList.remove('on'); b.setAttribute('aria-pressed', false); ronText(b, p, false); b.blur(); return;
    }
    S.praised[p.id] = true; { const lg = dayLog(); if (!lg.right.includes(p.id)) lg.right.push(p.id); } save(); b.classList.add('on'); b.setAttribute('aria-pressed', true); ronText(b, p, true);
    // the Right on! moment: the animal cheers up for a second, then you're back on the same mellow
    const y = $('#yay'); $('#yay-ani').innerHTML = animal(p.animal, true) + RAYS;
    y.classList.add('on'); requestAnimationFrame(() => requestAnimationFrame(() => y.classList.add('show')));
    setTimeout(() => { y.classList.remove('show'); setTimeout(() => y.classList.remove('on'), 380); }, 1300);
  };
};
// how many others said right on: a steady made-up number per mellow (prototype)
const ronBase = p => { let h = 0; for (const c of String(p.id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return 4 + h % 37; };
const ronText = () => {}; // the button always just says Right on, no count
const HEART = '<svg class="ron-heart" width="40" height="37" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20.5S2 14.4 2 7.6C2 4.5 4.4 2 7.4 2c2 0 3.6 1 4.6 2.7C13 3 14.6 2 16.6 2 19.6 2 22 4.5 22 7.6c0 6.8-10 12.9-10 12.9Z"/></svg>';
const WARN = '<svg width="20" height="18" viewBox="0 0 22 20" aria-hidden="true"><path d="M11 1.5 21 18.5H1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M11 7.5v5M11 15v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const STOP = '<svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M11 6v6.5M11 15.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const REPORT = {
  off: [WARN, 'Something’s off', ['It’s more of a bummer', 'Wrong category', 'Not mellow', 'Spam or an ad']],
  bad: [STOP, 'This is harmful', ['It’s pushing violence', 'It’s hateful, or it’s picking on someone', 'It’s encouraging self-harm', 'It’s sexually explicit', 'It’s sharing someone’s private stuff']],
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
$$('.goldslot').forEach(i => i.innerHTML = GOLD);
$$('.weed-ic').forEach(i => i.innerHTML = WEED(2.6));
$$('.weed-logo').forEach(i => i.innerHTML = WEED(2));
S.opens = (S.opens || 0) + 1; save();
show('home');
// the weed rolls by a little slower, the line turns up, then it all fades onto Home by itself
const SLOW = 1.25;
$('#splash').classList.add('on'); requestAnimationFrame(() => playRoll($('#splash-stage'), false, SLOW));
const splashT = [setTimeout(() => $('#splash').classList.add('ready'), 1700), setTimeout(() => leaveSplash(), 4.3 * SLOW * 1000)];
let splashGone = false;
function leaveSplash() { // a tap skips straight to Home
  if (splashGone) return; splashGone = true; splashT.forEach(clearTimeout);
  $('#splash').classList.add('leaving');
  setTimeout(() => { stopAnims(); $('#splash').classList.remove('on', 'ready', 'leaving'); }, 820);
}
$('#splash').addEventListener('click', leaveSplash);
// no pinch or double-tap zoom, like a native app
document.addEventListener('gesturestart', e => e.preventDefault());
// Phone back button / gesture stays inside the app, like a native one (matters most when launched from the home screen).
const anyOverlay = () => {
  if ($('#dsheet').classList.contains('on')) { closeDay(); return true; }
  if ($('#popw').classList.contains('on')) { $('#popw').classList.remove('on'); return true; }
  if ($('#menu')) { closeMenu(); return true; }
  if ($('#drawer').classList.contains('on')) { closeCompose(); return true; }
  return false;
};
try { history.replaceState({ tw: 0 }, ''); history.pushState({ tw: 1 }, ''); } catch (e) {}
addEventListener('popstate', e => {
  if (e.state && e.state.tw === 1) return;
  if (anyOverlay()) {}
  else if (stack.length) back();
  else { history.back(); return; }
  try { history.pushState({ tw: 1 }, ''); } catch (er) {}
});
addEventListener('resize', () => { if ($('#kbdock').classList.contains('on')) $('#app').style.setProperty('--kbh', $('#kbdock').offsetHeight + 'px'); });
if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }

/* ---------- the floating bar: one outline that goes all the way round and rises over the plus ---------- */
function drawNav() {
  const nav = $('#nav'), W = nav.clientWidth, H = nav.clientHeight; if (!W) return;
  const y = 1.5, cx = W / 2, R = 41, f = 14, d = Math.sqrt(R * R + 2 * R * f), tx = d * R / (R + f), ty = y - f * R / (R + f);
  const l = 12, r = W - 12, b = H - 2.5, c = 28;
  // white base under the bar: same shape on top, rounded top corners, straight down to the screen edge
  const o = 11, Y = y - o, R2 = R + o, f2 = 12, up = y - (Y - f2), d2 = Math.sqrt((R2 + f2) ** 2 - up * up), k = R2 / (R2 + f2), c2 = c + o;
  $('#nav-shape .base').setAttribute('d', `M0 ${Y + c2} A${c2} ${c2} 0 0 1 ${c2} ${Y} H${cx - d2} A${f2} ${f2} 0 0 0 ${cx - d2 * k} ${y - up * k} A${R2} ${R2} 0 0 1 ${cx + d2 * k} ${y - up * k} A${f2} ${f2} 0 0 0 ${cx + d2} ${Y} H${W - c2} A${c2} ${c2} 0 0 1 ${W} ${Y + c2} V${H + 90} H0 Z`);
  $('#nav-shape .bar').setAttribute('d', `M${l} ${y + c} A${c} ${c} 0 0 1 ${l + c} ${y} H${cx - d} A${f} ${f} 0 0 0 ${cx - tx} ${ty} A${R} ${R} 0 0 1 ${cx + tx} ${ty} A${f} ${f} 0 0 0 ${cx + d} ${y} H${r - c} A${c} ${c} 0 0 1 ${r} ${y + c} V${b - c} A${c} ${c} 0 0 1 ${r - c} ${b} H${l + c} A${c} ${c} 0 0 1 ${l} ${b - c} Z`);
}
new ResizeObserver(drawNav).observe($('#nav'));
// a short tour of the app: shown once, then from Edit profile → Help
function guide(on) { if (on) $('#guide .gpage').scrollTop = 0; $('#guide').classList.toggle('on', on); if (!on && !S.guided) { S.guided = true; save(); } }
$('#guide-x').onclick = () => guide(false);
$('#guide-back').onclick = () => guide(false);
$('#g-path').innerHTML = D.DRIFT.map(([a]) => `<span>${animal(a)}</span>`).join('');
$('#g-ash').innerHTML = ASHPIC;
$('#p-howto').onclick = () => guide(true);
}
