import { DAY_NAMES, DAY_SHORT, MONTH_NAMES, mod7, daysInMonth, solve } from './doomsday.js';
import { LESSONS } from './lessons.js';

const app = document.getElementById('app');
const $ = (s, el = document) => el.querySelector(s);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};
const CHEV_L = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg>';
const CHEV_R = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4.5 13 10l-5.5 5.5"/></svg>';
const back = (href, label) => `<a class="back" href="${href}">${CHEV_L}${label}</a>`;

// ---------- explanations (shared by calculator and practice) ----------
const dn = (n) => `<b>${DAY_NAMES[n]}</b> (${n})`;
function oddText(yy) {
  let t = yy, s = `${yy}`;
  if (t % 2) { t += 11; s += ` +11 → ${t}`; }
  t /= 2; s += ` ÷2 → ${t}`;
  if (t % 2) { t += 11; s += ` +11 → ${t}`; }
  const r = t % 7;
  return s + ` → mod 7 = ${r} → ${r ? `7−${r} = ` : ''}<b>${mod7(-r)}</b>`;
}
function explainYear(s) {
  return `<li>Century ${Math.floor(s.y / 100)}00s → ${dn(s.anchor)}</li>
<li>Year shift '${String(s.yy).padStart(2, '0')}: ${oddText(s.yy)}</li>
<li>Doomsday: ${s.anchor} + ${s.odd.shift} = ${dn(s.doomsday)}</li>`;
}
const leapNote = (s) => (s.m < 3 ? (s.leap ? ' (leap year)' : ' (non-leap)') : '');
function explainOffset(s) {
  return `<li>${MONTH_NAMES[s.m - 1]}'s doomsday${leapNote(s)}: the <b>${s.mdd}th</b></li>
<li>${s.d} − ${s.mdd} = ${s.diff} → mod 7 = <b>${mod7(s.diff)}</b></li>`;
}
function explainFull(s) {
  return explainOffset(s) + explainYear(s) +
    `<li>${mod7(s.diff)} + ${s.doomsday} = ${mod7(s.diff) + s.doomsday} → ${dn(s.weekday)}</li>`;
}
const fmtDate = (s) => `${MONTH_NAMES[s.m - 1]} ${s.d}, ${s.y}`;

// ---------- donut weekday input: Sunday at 12 o'clock, clockwise ----------
function donutSVG() {
  const R = 98, r = 50, g = 2.5, mid = (R + r) / 2, step = (2 * Math.PI) / 7;
  const pt = (a, rad) => `${(Math.sin(a) * rad).toFixed(2)} ${(-Math.cos(a) * rad).toFixed(2)}`;
  return `<svg viewBox="-100 -100 200 200">${DAY_SHORT.map((n, i) => {
    // constant-width gap between slices: shift each edge sideways by g
    const a0 = (i - 0.5) * step, a1 = (i + 0.5) * step, [x, y] = pt(i * step, mid).split(' ');
    const go = Math.asin(g / R), gi = Math.asin(g / r);
    return `<g class="sl" data-v="${i}" role="button" aria-label="${DAY_NAMES[i]}">
      <path d="M${pt(a0 + go, R)} A${R} ${R} 0 0 1 ${pt(a1 - go, R)} L${pt(a1 - gi, r)} A${r} ${r} 0 0 0 ${pt(a0 + gi, r)}Z"/>
      <text x="${x}" y="${+y - 3}">${n}</text><text class="dn" x="${x}" y="${+y + 12}">${i}</text></g>`;
  }).join('')}</svg>`;
}
function bindDonut(el, onPick) {
  el.querySelectorAll('.sl').forEach((g) => g.addEventListener('click', () => { if (!el.classList.contains('locked')) onPick(+g.dataset.v); }));
}
function markDonut(el, right, picked) {
  el.classList.add('locked');
  el.querySelectorAll('.sl').forEach((g) => { const i = +g.dataset.v; g.classList.toggle('right', i === right); g.classList.toggle('wrong', i === picked && i !== right); });
}
function resetDonut(el) {
  el.classList.remove('locked');
  el.querySelectorAll('.sl').forEach((g) => g.classList.remove('right', 'wrong'));
}

// ---------- practice (full date only, three modes) ----------
const DEFAULT_RANGE = [1900, 2099];
const MIN_YEAR = 1583, MAX_YEAR = 9999;
const rangeKey = 'ds-range';
const getRange = () => { const r = store.get(rangeKey, DEFAULT_RANGE); return Array.isArray(r) && r[0] <= r[1] ? r : DEFAULT_RANGE; };
function randDate() {
  const [lo, hi] = getRange();
  const y = rnd(lo, hi), m = rnd(1, 12), d = rnd(1, daysInMonth(m, y));
  return solve(y, m, d);
}
const MODES = {
  easy: { title: 'Easy', target: 10 },
  med: { title: 'Medium', target: 10 },
  hard: { title: 'Hard', target: 10 },
};

const statsKey = 'ds-stats-v2';
function record(id, ok, ms) {
  const all = store.get(statsKey, {});
  const s = all[id] || { n: 0, ok: 0, recent: [], best: null };
  s.n++; if (ok) s.ok++;
  if (ok) { s.recent = [...s.recent, ms].slice(-20); s.best = s.best == null ? ms : Math.min(s.best, ms); }
  all[id] = s;
  store.set(statsKey, all);
}

function renderPracticeMenu() {
  const [lo, hi] = getRange();
  app.innerHTML = `<h1>Practice</h1>
  <div class="modes">${Object.entries(MODES).map(([id, d]) => `<a href="#/practice/${id}">${d.title}</a>`).join('')}</div>
  <div class="range">
    <h3>Years</h3>
    <div class="rrow">
      <label>From<input id="rlo" type="number" inputmode="numeric" value="${lo}"></label>
      <span class="dash">–</span>
      <label>To<input id="rhi" type="number" inputmode="numeric" value="${hi}"></label>
      <button type="button" class="sec" id="rdef">Reset</button>
    </div>
    <p class="rmsg" id="rmsg"></p>
  </div>`;
  const save = () => {
    const lo = +$('#rlo').value, hi = +$('#rhi').value;
    const ok = Number.isInteger(lo) && Number.isInteger(hi) && lo >= MIN_YEAR && hi <= MAX_YEAR && lo <= hi;
    $('#rmsg').textContent = ok ? '' : `Use years from ${MIN_YEAR} to ${MAX_YEAR}, with From no later than To.`;
    if (ok) store.set(rangeKey, [lo, hi]);
    $('#rdef').hidden = ok && lo === DEFAULT_RANGE[0] && hi === DEFAULT_RANGE[1];
  };
  $('#rlo').oninput = $('#rhi').oninput = save;
  $('#rdef').onclick = () => { $('#rlo').value = DEFAULT_RANGE[0]; $('#rhi').value = DEFAULT_RANGE[1]; save(); };
  save();
}

function runPractice(id) {
  const def = MODES[id];
  if (!def) return renderPracticeMenu();
  const sess = { n: 0, ok: 0, ms: 0, streak: 0 };
  let q, t0, locked, tick, hideT;
  app.className = 'session ' + id;
  app.innerHTML = `<div class="dtop">${back('#/practice', 'Modes')}<span class="mode">${def.title}</span><span class="sc" id="sc"></span></div>
  <div class="stage">
    <div class="qdate" id="q"></div>
  </div>
  <div class="hints" id="hint" hidden></div>
  <div class="donut" id="in">${donutSVG()}<button class="dc" id="nx" disabled><span id="tm">0.0s</span><span class="nxl">Next</span></button></div>
  <div class="res" id="fb"></div>
  <div id="ex"></div>`;
  bindDonut($('#in'), answer);
  $('#nx').onclick = next;

  const updateSess = () => {
    const parts = sess.n ? [`${sess.ok}/${sess.n}`] : [];
    if (sess.ok) parts.push(`${(sess.ms / sess.ok / 1000).toFixed(1)}s avg`);
    if (sess.streak > 1) parts.push(`${sess.streak} in a row`);
    $('#sc').textContent = parts.join(' · ');
  };
  function buildHints() {
    const cards = [
      { key: 'a', title: 'Date offset', answer: mod7(q.diff), ok: () => 'Correct', steps: explainOffset(q) },
      { key: 'b', title: `${q.y} doomsday`, answer: q.doomsday, ok: (i) => DAY_NAMES[i], steps: explainYear(q) },
    ];
    const box = $('#hint');
    box.hidden = false;
    box.innerHTML = cards.map((c) => `<div class="hint" id="h-${c.key}">
      <div class="hhead"><span class="l">${c.title}<span class="hmsg"></span></span><button class="link sa">Show</button></div>
      <div class="hrow">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<button data-i="${i}">${i}</button>`).join('')}</div>
      <ol class="steps"></ol></div>`).join('');
    cards.forEach((c) => {
      const el = $('#h-' + c.key), btns = el.querySelectorAll('.hrow button'), msg = $('.hmsg', el);
      const lock = () => btns.forEach((x) => (x.disabled = true));
      btns.forEach((b) => (b.onclick = () => {
        const i = +b.dataset.i, ok = i === c.answer;
        b.classList.add(ok ? 'right' : 'wrong');
        if (ok) lock();
        msg.className = 'hmsg ' + (ok ? 'ok' : 'bad');
        msg.textContent = ok ? c.ok(i) : `Not ${i}`;
      }));
      $('.sa', el).onclick = () => {
        lock();
        btns.forEach((b) => { b.classList.remove('wrong'); b.classList.toggle('right', +b.dataset.i === c.answer); });
        msg.className = 'hmsg'; msg.textContent = '';
        $('.steps', el).innerHTML = c.steps;
        $('.sa', el).remove();
      };
    });
  }
  function next() {
    clearTimeout(hideT);
    if (!$('#q')) return clearInterval(tick);
    q = randDate(); locked = false;
    const qe = $('#q');
    qe.className = 'qdate';
    qe.innerHTML = `<span class="md">${MONTH_NAMES[q.m - 1]} ${q.d}</span><span class="yr">${q.y}</span>`;
    $('#fb').innerHTML = ''; $('#ex').innerHTML = '';
    $('#hint').innerHTML = ''; $('#hint').hidden = true;
    resetDonut($('#in'));
    $('#nx').disabled = true;
    if (id === 'easy') buildHints();
    if (id === 'hard') hideT = setTimeout(() => { const el = $('#q'); if (el) el.classList.add('gone'); }, 2000);
    t0 = performance.now(); clearInterval(tick);
    $('#tm').textContent = '0.0s';
    tick = setInterval(() => { const el = $('#tm'); if (!el) return clearInterval(tick); if (!locked) el.textContent = ((performance.now() - t0) / 1000).toFixed(1) + 's'; }, 100);
    updateSess();
  }
  function answer(v) {
    if (locked) return;
    locked = true;
    const ms = performance.now() - t0, ok = v === q.weekday;
    sess.n++; if (ok) { sess.ok++; sess.ms += ms; sess.streak++; } else sess.streak = 0;
    record(id, ok, ms);
    clearTimeout(hideT); $('#q').classList.remove('gone');
    $('#tm').textContent = (ms / 1000).toFixed(1) + 's';
    markDonut($('#in'), q.weekday, v);
    $('#fb').innerHTML = `<span class="msg ${ok ? 'ok' : 'bad'}">${ok ? 'Correct' : `It was ${DAY_NAMES[q.weekday]}`}</span>`;
    $('#ex').innerHTML = `<details class="how" ${ok ? '' : 'open'}><summary>Steps for ${fmtDate(q)}</summary><ol class="steps">${explainFull(q)}</ol></details>`;
    $('#nx').disabled = false;
    $('#nx').focus({ preventScroll: true });
    updateSess();
  }
  const keyHandler = (e) => {
    if (!$('#q')) return document.removeEventListener('keydown', keyHandler);
    if (!locked && /^[0-6]$/.test(e.key)) answer(+e.key);
    else if (e.key === 'Enter' && locked) { e.preventDefault(); next(); }
  };
  document.addEventListener('keydown', keyHandler);
  next();
}

// ---------- calculator ----------
function calcHTML(q) {
  const a = mod7(q.diff), t = a + q.doomsday;
  return `<div class="cpart"><div class="cph"><span>A · Date value</span><b>${a}</b></div><ol class="steps">${explainOffset(q)}</ol></div>
    <div class="cpart"><div class="cph"><span>B · Year value</span><b>${q.doomsday}</b></div><ol class="steps">${explainYear(q)}</ol></div>
    <div class="cans"><span>${a} + ${q.doomsday} = ${t}${t > 6 ? ` → mod 7 = ${q.weekday}` : ''}</span><b>${DAY_NAMES[q.weekday]}</b></div>`;
}
function mountWorked() {
  app.querySelectorAll('.worked[data-date]').forEach((el) => {
    const [y, m, d] = el.dataset.date.split('-').map(Number);
    el.innerHTML = calcHTML(solve(y, m, d));
  });
}
function mountCalc() {
  const box = $('#calc'); if (!box) return;
  const now = new Date();
  box.innerHTML = `<div class="calc"><select id="cm" aria-label="Month">${MONTH_NAMES.map((n, i) => `<option value="${i + 1}" ${i === now.getMonth() ? 'selected' : ''}>${n}</option>`).join('')}</select>
  <input id="cd" type="number" inputmode="numeric" aria-label="Day" value="${now.getDate()}"><input id="cy" type="number" inputmode="numeric" aria-label="Year" value="${now.getFullYear()}"></div><div id="co"></div>`;
  const upd = () => {
    const m = +$('#cm').value, d = +$('#cd').value, y = +$('#cy').value;
    const out = $('#co');
    if (!(y >= 1583 && y <= 9999) || !(d >= 1 && d <= daysInMonth(m, y))) { out.innerHTML = `<p class="dim small">Enter a valid date (Gregorian, 1583 or later).</p>`; return; }
    out.innerHTML = calcHTML(solve(y, m, d));
  };
  ['cm', 'cd', 'cy'].forEach((i) => ($('#' + i).oninput = upd));
  upd();
}

// ---------- pages ----------
function renderLearn(i) {
  if (i == null || isNaN(i)) {
    app.innerHTML = `<h1>Learn</h1>
    <p class="lead">The Doomsday rule gets the weekday of any date from a few memorized facts and some arithmetic mod 7. Six lessons, meant to be read in order. Each one explains why its step works.</p>
    <ol class="toc">${LESSONS.map((l, k) => `<li><a href="#/learn/${k}"><span class="num">${k + 1}</span><span>${l.title}</span></a></li>`).join('')}</ol>`;
    return;
  }
  const l = LESSONS[i]; if (!l) return renderLearn();
  const n = LESSONS.length;
  app.innerHTML = `<div class="lnav">${back('#/learn', 'Lessons')}<span class="dim small tnum">${i + 1} / ${n}</span></div>
  <div class="segs">${LESSONS.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>
  <article class="prose"><h1>${l.title}</h1>${l.html}</article>
  ${l.drill ? `<p class="cta"><a class="btn" href="#/practice">Practice</a></p>` : ''}
  <div class="pager">${i > 0 ? `<a class="btn sec" href="#/learn/${i - 1}">Previous</a>` : ''}${i < n - 1 ? `<a class="btn sec" href="#/learn/${i + 1}">Next</a>` : ''}</div>`;
  wrapTables();
  mountWorked();
  if (l.calc) mountCalc();
  scrollTo(0, 0);
}

function wrapTables() {
  app.querySelectorAll('.prose table').forEach((t) => { const w = document.createElement('div'); w.className = 'tw'; t.replaceWith(w); w.append(t); });
}

function renderOverview() {
  const ex = [
    { date: 'July 15', kind: 'After the anchor', rows: [['July anchor', '11'], ['15 − 11', '4']], v: 4 },
    { date: 'March 10', kind: 'Before the anchor', rows: [['March anchor', '14'], ['10 − 14', '−4'], ['−4 (mod 7) = 3 (mod 7)']], v: 3 },
    { date: 'December 26', kind: 'Whole weeks apart', rows: [['December anchor', '12'], ['26 − 12', '14'], ['14 (mod 7) = 0 (mod 7)']], v: 0 },
  ];
  app.innerHTML = `<section class="hero">
  <h1>Name the weekday of any date, in your head.</h1>
  <p class="lead">The Doomsday rule turns a date into a weekday using a few memorized anchors and some addition. With practice it takes a few seconds.</p>
  <div class="hook" id="hook"></div>
  <div class="hcta"><a class="btn" href="#/learn/0">Start lesson 1</a><a class="btn sec" href="#/practice">Practice</a></div>
  <p class="dim small origin">John Conway devised the method in 1973. He could usually answer in under two seconds, and had his computer quiz him with random dates each time he logged in.</p>
  </section>

  <h1 class="h-method">How it works</h1>

  <div class="sec-block">
  <p>Think of the days of the week as numbers mod 7: Sunday is 0, Monday is 1, and so on up to Saturday, 6.</p>
  <div class="days-key">${DAY_SHORT.map((n, i) => `<div>${n}<span>${i}</span></div>`).join('')}</div>
  <p>To find the weekday of any date, you need two numbers:</p>
  <ul>
    <li><b>A</b> · the date's doomsday value</li>
    <li><b>B</b> · the year's doomsday value</li>
  </ul>
  <p>Add them, mod 7, and you have the weekday.</p>
  </div>

  <div class="sec-block box"><h2>A · Date doomsday value (0–6)</h2>
  <p class="sub">How does the date compare to its month's doomsday date?</p>
  <div class="step"><b>1 · Monthly doomsday anchors to remember</b><span class="tag">Memorize</span></div>
  <table class="mtab"><tr><td>Jan</td><td class="n">3 / 4 leap</td><td>Feb</td><td class="n">28 / 29 leap</td></tr>
  <tr><td>Mar</td><td class="n">14</td><td>Apr</td><td class="n">4</td></tr>
  <tr><td>May</td><td class="n">9</td><td>Jun</td><td class="n">6</td></tr>
  <tr><td>Jul</td><td class="n">11</td><td>Aug</td><td class="n">8</td></tr>
  <tr><td>Sep</td><td class="n">5</td><td>Oct</td><td class="n">10</td></tr>
  <tr><td>Nov</td><td class="n">7</td><td>Dec</td><td class="n">12</td></tr></table>
  <div class="mnem">
    <div class="mh">Mnemonic</div>
    <div class="mr"><b>Even months</b><span>4/4 · 6/6 · 8/8 · 10/10 · 12/12</span></div>
    <div class="mr"><b>“I work 9-to-5 at the 7-Eleven”</b><span>5/9 · 9/5 · 7/11 · 11/7</span></div>
    <div class="mr"><b>Pi Day</b><span>3/14</span></div>
    <div class="mr"><b>January &amp; February</b><span>1/3 · 2/28 (leap year: 1/4 · 2/29)</span></div>
  </div>
  <div class="step"><b>2 · Compare date to anchors</b></div>
  <div class="exs">
    ${ex.map((e) => `<div class="ex"><div class="exh"><b>${e.date}</b><span>${e.kind}</span></div>
      ${e.rows.map(([l, r]) => (r == null ? `<div class="exr modr"><span class="n">${l}</span></div>` : `<div class="exr"><span>${l}</span><span class="n">${r}</span></div>`)).join('')}
      <div class="exr tot"><span>Date value</span><span class="n">${e.v}</span></div></div>`).join('')}
  </div>
  </div>

  <div class="sec-block box"><h2>B · Year doomsday value (0–6)</h2>
  <p class="sub">For a given year, what is its doomsday value?</p>
  <div class="step"><b>3 · Century anchors to remember</b><span class="tag">Memorize</span></div>
  <div class="anchors">
    <div><span>1800s</span><b>Fri 5</b></div>
    <div><span>1900s</span><b>Wed 3</b></div>
    <div><span>2000s</span><b>Tue 2</b></div>
    <div><span>2100s</span><b>Sun 0</b></div>
  </div>
  <p class="dim small">Repeats every 400 years: the 1600s match the 2000s, the 1700s match the 2100s.</p>
  <div class="step"><b>4 · Year shift</b><span class="note">(last two digits)</span></div>
  <pre class="code"><i># last two digits of the year</i>
y = year % 100
<em>if</em> y is odd:
    y = y + 11
y = y / 2
<em>if</em> y is odd:
    y = y + 11
shift = 7 - (y % 7)</pre>
  <div class="step"><b>5 · Year doomsday value</b></div>
  <div class="sum">
    <div class="sh">Example: 1987</div>
    <div class="sr"><span>Century anchor <em>step 3</em></span><b>3</b></div>
    <div class="sr"><span>+ Year shift <em>step 4</em></span><b>3</b></div>
    <div class="sr tot"><span>Year value <em>mod 7</em></span><b>6 · Sat</b></div>
  </div>
  </div>

  <div class="sec-block box"><h2>C · Weekday</h2>
  <p class="sub">Add the two values together.</p>
  <div class="sum">
    <div class="sh">Example: Dec 25, 1987</div>
    <div class="sr"><span>Date value <em>A</em></span><b>6</b></div>
    <div class="sr"><span>+ Year value <em>B</em></span><b>6</b></div>
    <div class="sr tot"><span>Weekday <em>mod 7</em></span><b>12 → 5 · Fri</b></div>
  </div>
  </div>

  <div class="sec-block"><h2>Try any date</h2>
  <div class="card" id="calc"></div></div>

  <p class="cta"><a class="btn" href="#/practice">Practice</a></p>`;
  mountCalc();
  mountHook();
}

const HOOK_DATES = [
  ['the Moon landing', 1969, 7, 20], ['the fall of the Berlin Wall', 1989, 11, 9], ['the first Wright Flyer flight', 1903, 12, 17],
  ['D-Day', 1944, 6, 6], ['the sinking of the Titanic', 1912, 4, 15], ['the adoption of the Declaration of Independence', 1776, 7, 4],
  ['Y2K', 2000, 1, 1], ['the first iPhone release', 2007, 6, 29],
];
let hookIdx = rnd(0, HOOK_DATES.length - 1);
function mountHook() {
  const box = $('#hook'); if (!box) return;
  const [what, y, m, d] = HOOK_DATES[hookIdx], q = solve(y, m, d);
  box.innerHTML = `<div class="hq"><span class="dim small">What day of the week was ${what}?</span><b>${fmtDate(q)}</b></div>
    <div class="donut sm" id="hd">${donutSVG()}<div class="dc hc" id="hc">?</div></div>
    <div class="hres" id="hr"></div>`;
  bindDonut($('#hd'), (v) => {
    const a = mod7(q.diff), t = a + q.doomsday, ok = v === q.weekday;
    markDonut($('#hd'), q.weekday, v);
    $('#hc').textContent = DAY_SHORT[q.weekday];
    $('#hr').innerHTML = `<span class="msg ${ok ? 'ok' : 'bad'}">${ok ? 'Correct' : `It was ${DAY_NAMES[q.weekday]}`}</span>
      <span class="hm">Date value ${a} + year value ${q.doomsday} = ${t}${t > 6 ? ` → ${q.weekday}` : ''} → ${DAY_NAMES[q.weekday]}</span>
      <button class="link" id="ha">Try another</button>`;
    $('#ha').onclick = () => { hookIdx = (hookIdx + 1) % HOOK_DATES.length; mountHook(); };
  });
}

function renderStats() {
  const all = store.get(statsKey, {});
  const avg = (a) => (a.length ? (a.reduce((x, y) => x + y, 0) / a.length / 1000).toFixed(1) + 's' : '–');
  const target = MODES.med.target;
  app.innerHTML = `<h1>Stats</h1>
  <table class="stats"><thead><tr><th>Mode</th><th>Tries</th><th>Accuracy</th><th>Avg</th><th>Best</th></tr></thead><tbody>
  ${Object.entries(MODES).map(([id, d]) => { const s = all[id];
    return `<tr><td><a href="#/practice/${id}">${d.title}</a></td><td>${s ? s.n : 0}</td><td>${s ? Math.round((s.ok / s.n) * 100) + '%' : '–'}</td><td>${s ? avg(s.recent) : '–'}</td><td>${s && s.best != null ? (s.best / 1000).toFixed(1) + 's' : '–'}</td></tr>`; }).join('')}
  </tbody></table>
  <p class="dim small">Avg is over your last 20 correct answers. The goal is under ${target}s. Stats are saved in this browser only.</p>
  <div class="foot"><span></span><button class="sec" id="rs">Reset stats</button></div>`;
  $('#rs').onclick = () => { if (confirm('Reset all stats?')) { localStorage.removeItem(statsKey); renderStats(); } };
}

function route() {
  let [, page = 'overview', arg] = location.hash.split('/');
  if (!page) page = 'overview';
  const cur = page === 'cheat' ? 'overview' : page === 'drill' ? 'practice' : page;
  app.className = '';
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('on', a.dataset.p === cur));
  if (page === 'learn') renderLearn(arg === undefined ? null : +arg);
  else if (page === 'practice' || page === 'drill') arg ? runPractice(arg) : renderPracticeMenu();
  else if (page === 'overview' || page === 'cheat') renderOverview();
  else if (page === 'stats') renderStats();
  else renderOverview();
  if (!(page === 'learn' && arg !== undefined)) scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();
