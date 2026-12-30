#!/usr/bin/env node
// Draws every card in cards/. No dependencies: `node scripts/render.mjs`.
// Pass --offline to redraw from data/contributions.json without asking GitHub.
// Card layout inspired by github.com/AVIVASHISHTA29.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const USER = 'Ramshankar07', DATA = 'data/contributions.json';
const PAPER = '#f4f4f1', INK = '#111111', MUT = '#5f5f5b', LINE = '#dddcd5', BLUE = '#2f55f5', RED = '#d92b17', GREEN = '#76b900';
const LEVELS = ['#e4e3dd', '#c3ceff', '#8fa3ff', '#4f6dfa', '#1b36c9'];

const file = f => readFileSync(new URL('../' + f, import.meta.url));
const FACES = {
  serif: ["'Instrument Serif'", 400, 'normal', 'serif-400'], italic: ["'Instrument Serif'", 400, 'italic', 'serif-italic'],
  sans: ['Geist', 400, 'normal', 'geist-400'], semi: ['Geist', 600, 'normal', 'geist-600'], mono: ["'Geist Mono'", 400, 'normal', 'geistmono-400'],
};
const face = k => { const [f, w, s, n] = FACES[k]; return `@font-face{font-family:${f};font-weight:${w};font-style:${s};src:url(data:font/woff;base64,${file(`fonts/${n}.woff`).toString('base64')}) format('woff')}`; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const n1 = x => +x.toFixed(2);
const text = (cls, x, y, s, more = '') => `<text class="${cls}" x="${n1(x)}" y="${n1(y)}"${more}>${s}</text>`;
const delay = s => ` style="animation-delay:${n1(s)}s"`;
const em = s => `<tspan class="i">${esc(s)}</tspan>`;

const BASE = `text{fill:${INK}}.h{font-family:'Instrument Serif',Georgia,serif;letter-spacing:-.015em}.i{font-style:italic}
.b{font-family:Geist,-apple-system,'Segoe UI',sans-serif}.s{font-weight:600}.m{font-family:'Geist Mono',ui-monospace,Menlo,Consolas,monospace}.mut{fill:${MUT}}
.up{animation:up .7s cubic-bezier(.2,.7,.2,1) backwards}@keyframes up{from{opacity:0;transform:translateY(14px)}}
.ne{animation:ne 1.8s ease-in-out infinite}@keyframes ne{50%{transform:translate(3px,-3px)}}
.live{animation:live 1.8s ease-in-out infinite}@keyframes live{50%{opacity:.25}}`;

// A card is drawn w wide. The 12px gap below it, and between three in a row, is part of the picture.
function svg(w, h, label, faces, css, body, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h + 12}" width="${w}" height="${h + 12}" role="img" aria-label="${esc(label)}">
<style>${faces.map(face).join('')}
${BASE}
${css}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<defs>${defs}</defs>
${body}
</svg>
`;
}
const paper = (w, h, x = 0) => `<rect x="${x + .5}" y=".5" width="${n1(w - 1)}" height="${h - 1}" rx="14" fill="${PAPER}" stroke="${LINE}"/>`;
const THIRD = 880 / 3, SLOT = (880 - 24) / 3;
const slotX = i => i * (SLOT + 12 - THIRD);

function hero() {
  const rows = file('scripts/portrait.txt').toString().replace(/\n$/, '').split('\n'), cols = 124, W = 268, x0 = 580, y0 = 42, lh = 3.84;
  const art = rows.map((r, i) => r.trim() && `<text class="a" xml:space="preserve" x="${n1(x0 + (r.length - r.trimStart().length) * W / cols)}" y="${n1(y0 + i * lh)}" textLength="${n1(r.trim().length * W / cols)}"${delay(.3 + i * .015)}>${esc(r.trim())}</text>`).filter(Boolean).join('\n');
  const second = `<text class="h i" x="46" y="232" style="font-size:85px">Bhuvaneswaran</text>`;
  const band = (id, w, cls, tall) => `<linearGradient id="${id}g"${tall ? ' x2="0" y2="1"' : ''}><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="880" height="420"><rect class="${cls}" ${tall ? `x="570" y="0" width="300" height="${w}"` : `x="0" y="140" width="${w}" height="140"`} fill="url(#${id}g)"/></mask>`;
  return svg(880, 420, 'Ramshankar Bhuvaneswaran. Research Collaborator at Cincinnatus. I build LLM systems with customers, and the training, serving and GPU kernels underneath them.', ['serif', 'italic', 'sans', 'mono'],
    `.a{font:3.6px 'Geist Mono',ui-monospace,Menlo,monospace;white-space:pre;animation:on .35s ease-out backwards}@keyframes on{from{opacity:0}}
.sw{transform:translateX(-170px);animation:sw 7s 1.4s ease-in-out infinite backwards}@keyframes sw{0%{transform:translateX(-170px)}45%,100%{transform:translateX(620px)}}
.sd{transform:translateY(-90px);animation:sd 7s 4.5s ease-in-out infinite backwards}@keyframes sd{0%{transform:translateY(-90px)}45%,100%{transform:translateY(420px)}}
.blue,.blue text{fill:${BLUE}}.blue .a{animation:none}`,
    `${paper(880, 420)}
<rect class="live" x="48" y="47" width="8" height="8" rx="1.5" fill="${BLUE}"/>${text('m mut', 66, 56, 'RESEARCH COLLABORATOR AT CINCINNATUS', ' style="font-size:12.5px;letter-spacing:.06em"')}
<g class="up"><text class="h" x="46" y="152" style="font-size:85px">Ramshankar</text></g>
<g class="up"${delay(.12)}>${second}<g class="blue" mask="url(#s)">${second}</g></g>
<g class="up"${delay(.24)}>${text('b', 48, 296, 'I build LLM systems with customers, and the', ' style="font-size:18.5px"')}${text('b', 48, 323, 'training, serving and GPU kernels underneath them.', ' style="font-size:18.5px"')}</g>
<g class="up"${delay(.36)}>${text('m', 48, 372, 'ramshankar-bhuvaneswaran.com', ' style="font-size:13.5px"')}<g class="ne"><path d="M291 372l8-8m-6.500 0h6.500v6.500" fill="none" stroke="${BLUE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g></g>
<g id="art">${art}</g><g class="blue" mask="url(#v)"><use href="#art"/></g>`.replace(/6\.500/g, '6.5'),
    band('s', 160, 'sw') + band('v', 80, 'sd', true));
}

const month = (d, o = {}) => new Date(d + 'T12:00Z').toLocaleString('en-US', { month: 'short', timeZone: 'UTC', ...o });

function heatmap(d) {
  const weeks = Math.max(...d.days.map(x => x.week)) + 1, pitch = 792 / weeks, size = pitch * .82;
  let months = '', seen = '', lastX = -99;
  const cols = Array.from({ length: weeks }, (_, w) => {
    const days = d.days.filter(x => x.week === w), m = days[0].date.slice(0, 7), x = 44 + pitch * w;
    if (m !== seen && days[0].date.slice(8) <= '07' && x - lastX > 40 && x < 680) { months += text('m mut', x, 219, month(days[0].date), ' style="font-size:11.5px"'); lastX = x; }
    seen = m;
    return `<g class="wk"${delay(w * .07)}>${days.map(q => `<rect class="c"${delay(.2 + w * .022 + q.dow * .03)} x="${n1(x)}" y="${n1(94 + q.dow * pitch)}" width="${n1(size)}" height="${n1(size)}" rx="2.500" fill="${LEVELS[q.level]}"/>`).join('')}</g>`;
  }).join('\n').replace(/rx="2\.500"/g, 'rx="2.5"');
  const key = LEVELS.map((c, i) => `<rect x="${738 + i * 14.5}" y="209.5" width="11.5" height="11.5" rx="2.5" fill="${c}"/>`).join('');
  return svg(880, 246, `${d.total} contributions on GitHub in the last year, shown day by day and refreshed daily`, ['serif', 'italic', 'mono'],
    `.c{transform-box:fill-box;transform-origin:center;animation:pop .45s ease-out backwards}@keyframes pop{from{opacity:0;transform:scale(.2)}70%{transform:scale(1.15)}}
.wk{animation:wk 10s 3s ease-in-out infinite}@keyframes wk{0%,8%,100%{transform:none}4%{transform:translateY(-4px)}}`,
    `${paper(880, 246)}${text('h', 43, 60, `One year, <tspan class="i" fill="${BLUE}">day by day</tspan>`, ' style="font-size:36px"')}${text('m mut', 836, 57, 'REFRESHED DAILY', ' text-anchor="end" style="font-size:12px;letter-spacing:.06em"')}
${cols}
${months}${text('m mut', 730, 219, 'less', ' text-anchor="end" style="font-size:11.5px"')}${key}${text('m mut', 814, 219, 'more', ' style="font-size:11.5px"')}`);
}

function activity(d) {
  const sums = new Map();
  for (const x of d.days) sums.set(x.date.slice(0, 7), (sums.get(x.date.slice(0, 7)) ?? 0) + x.count);
  const bars = [...sums].slice(-12), max = Math.max(...bars.map(b => b[1]), 1), step = 47.6, base = 292;
  const best = Math.max(...d.days.map(x => x.count));
  let run = 0, streak = 0;
  for (const x of d.days) { run = x.count ? run + 1 : 0; streak = Math.max(streak, run); }
  const chart = bars.map(([m, n], i) => {
    const h = Math.max(3, 132 * n / max), x = 44 + i * step, top = n === max, fill = top ? BLUE : i === bars.length - 1 ? '#c9c8c1' : INK;
    return `<rect class="bar"${delay(.2 + i * .06)} x="${n1(x)}" y="${n1(base - h)}" width="38" height="${n1(h)}" rx="3" fill="${fill}"/>${text('m mut', x + 19, 315, month(m + '-01'), ' text-anchor="middle" style="font-size:11.5px"')}${text(top ? 'm up' : 'm mut up', x + 19, base - h - 8, n, ` text-anchor="middle" style="font-size:11.5px;animation-delay:${n1(.8 + i * .06)}s${top ? `;fill:${BLUE}` : ''}"`)}`;
  }).join('\n');
  const stat = (y, big, it, small, i) => `<g class="up"${delay(.3 + i * .12)}>${text('h', 650, y, `${esc(big)} ${em(it)}`, ' style="font-size:42px"')}${text('b mut', 651, y + 24, small, ' style="font-size:13.5px"')}${i < 2 ? `<path d="M650 ${y + 45.5}h190" stroke="${LINE}"/>` : ''}</g>`;
  return svg(880, 344, `${d.total} contributions in the last 12 months. Longest streak ${streak} days, ${best} contributions on the busiest day, and 2 pull requests merged upstream.`, ['serif', 'italic', 'sans', 'mono'],
    `.bar{transform-box:fill-box;transform-origin:bottom;animation:bar .8s cubic-bezier(.2,.7,.2,1) backwards}@keyframes bar{from{transform:scaleY(0)}}`,
    `${paper(880, 344)}${text('m mut', 44, 58, 'THE LAST 12 MONTHS ON GITHUB', ' style="font-size:12.5px;letter-spacing:.06em"')}<g class="up">${text('h', 42, 112, `${d.total.toLocaleString('en-US')} ${em('contributions')}`, ' style="font-size:54px"')}</g>
${chart}
${stat(92, streak, 'days', 'longest streak', 0)}${stat(186, best, 'in a day', 'on the busiest day', 1)}${stat(280, 2, 'merged', 'into transformers and LLVM', 2)}`);
}

function repo(i, dot, name, lines, meta) {
  const x = slotX(i), L = x + 24;
  return svg(n1(THIRD), 176, `${name}. ${lines.join(' ')} ${meta}`, ['sans', 'semi', 'mono'], '',
    `${paper(SLOT, 176, n1(x))}<g class="up"${delay(.1 + i * .12)}><rect class="live"${delay(i * .4)} x="${n1(L)}" y="30" width="8" height="8" rx="1.5" fill="${dot}"/>${text('b s', L + 16, 40, esc(name), ' style="font-size:18px;letter-spacing:-.01em"')}
${lines.map((s, k) => text('b', L, 72 + k * 21, esc(s), ` style="font-size:14.2px;fill:#3b3b38"`)).join('')}
${text('m mut', L, 152, esc(meta), ' style="font-size:12px"')}</g>`);
}

const title = ink => svg(880, 52, "What I'm working on", ['serif', 'italic'], `text{fill:${ink}}`, `<g class="up">${text('h', 2, 44, `What I'm ${em('working on')}`, ' style="font-size:36px"')}</g>`);

// The same public page a visitor sees, so the total here matches the one GitHub prints below the README.
async function contributions() {
  const r = await fetch(`https://github.com/users/${USER}/contributions`, { headers: { 'user-agent': 'profile-readme' } });
  if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
  const html = await r.text(), counts = {};
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contribution/g)) counts[m[1]] = m[2] === 'No' ? 0 : +m[2].replace(/,/g, '');
  const days = [...html.matchAll(/<td[^>]*\bdata-date=[^>]*>/g)].map(([td]) => {
    const get = k => td.match(new RegExp(`\\b${k}="([^"]*)"`))[1], id = get('id');
    return { date: get('data-date'), level: +get('data-level'), count: counts[id], week: +get('data-ix'), dow: +id.split('-').at(-2) };
  }).sort((a, b) => a.date < b.date ? -1 : 1);
  const total = +html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1].replace(/,/g, '');
  if (days.length < 360 || !(total >= 0) || days.some(x => !(x.level in LEVELS) || !(x.count >= 0))) throw new Error(`GitHub's contributions page has changed: read ${days.length} days, total ${total}`);
  return { total, days };
}

if (!process.argv.includes('--offline')) { const d = await contributions(); mkdirSync('data', { recursive: true }); writeFileSync(DATA, JSON.stringify(d) + '\n'); }
const data = JSON.parse(readFileSync(DATA, 'utf8'));
const cards = {
  hero: hero(), heatmap: heatmap(data), activity: activity(data),
  'title-light': title(INK), 'title-dark': title('#f4f4f1'),
  'repo-kernel-writer-rl': repo(0, BLUE, 'Kernel-Writer-RL', ['An LLM agent writes Triton kernels.', 'A GPU benchmark is the reward.'], 'Python / GRPO, SFT'),
  'repo-tts-engine-dig': repo(1, RED, 'tts-engine-dig', ['One text-to-speech model served on', 'three engines and compared.'], 'Python / vLLM, SGLang'),
  'repo-bitskip': repo(2, GREEN, 'bitskip', ['How quantization and early exit', 'behave when one LLM uses both.'], 'Python / arXiv 2510.23766'),
};
mkdirSync('cards', { recursive: true });
for (const [name, s] of Object.entries(cards)) writeFileSync(`cards/${name}.svg`, s);
console.log(`Drew ${Object.keys(cards).length} cards. ${data.total} contributions, ${data.days.length} days.`);
