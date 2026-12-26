/* Reads finished tests and says what to work on. No drawing here, so it runs in the browser and in Node.
   A test is { id, mode, d, s, cw: [[right, wrong] per section], topics: [[section, topic, right, wrong, blank, seconds, seconds on wrong ones], ...] or null } */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.Analysis = make(); })(this, () => {
const pc = x => Math.round(x * 100), list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1], qs = n => n + (n === 1 ? ' question' : ' questions');
const answered = t => t.cw.reduce((a, c) => a + c[0] + c[1], 0);
/* below half the paper, the blanks say "stopped early", not "weak", so they are left out */
const full = (E, t) => answered(t) >= E.count / 2;
const share = (E, t, i) => t.cw[i][0] / E.sections[i].q;

/* topics of one or more tests, the ones that cost most first */
const topics = (E, tests) => { const m = new Map();
  for (const t of tests) { const f = full(E, t); for (const [s, name, r, w, b] of t.topics || []) { const k = s + name, v = m.get(k) || { s, name, right: 0, asked: 0 }; v.right += r; v.asked += r + w + (f ? b : 0); m.set(k, v); } }
  return [...m.values()].filter(v => v.asked).map(v => { const miss = v.asked - v.right; return { ...v, miss, lost: miss * E.sections[v.s].m, rank: miss * E.sections[v.s].m * miss / (v.asked + 1) }; }).sort((a, b) => b.rank - a.rank || b.lost - a.lost || a.s - b.s); };

/* advice for one test; before = the student's earlier tests, oldest first. With a name it is written about the student, for parents */
const advise = (E, t, before = [], name = '') => { const out = [], n = answered(t), w = (you, about) => name ? about : you, S = E.sections, add = (head, text) => out.push({ head, text });
  if (n < E.count / 2) { add(`Finish a full test`, w(`You answered ${n} of ${E.count} questions here. Answer at least half the paper and this page can compare your subjects properly.`, `${name} answered ${n} of ${E.count} questions in this test. Subjects can only be compared properly when at least half the paper is answered.`)); }
  else {
    const lost = S.map((x, i) => ({ i, n: x.n, of: x.q * x.m, lost: (x.q - t.cw[i][0]) * x.m, share: share(E, t, i) })), all = lost.reduce((a, x) => a + x.lost, 0);
    if (!all) add('Full marks', w('Every answer was right. Try to finish the next paper faster.', `Every answer was right. ${name} can now try to finish the next paper faster.`));
    else { const top = lost.slice().sort((a, b) => b.lost - a.lost || a.share - b.share)[0], low = lost.slice().sort((a, b) => a.share - b.share)[0];
      add(`Work on ${top.n} first`, w(`It cost you ${top.lost} of the ${all} marks you lost.`, `${name} lost ${all} marks in this test, and ${top.lost} of them were in ${top.n}.`) + (low.i !== top.i && low.share < top.share ? w(` ${low.n} has your lowest percentage, ${pc(low.share)}%, so make it your second subject.`, ` ${low.n} has the lowest percentage, ${pc(low.share)}%, so it should be the second subject.`) : '')); }
    if (E.pass) { const u = lost.filter(x => x.share < E.pass - 1e-9); if (u.length) add('Reach the pass mark', w('You are', `${name} is`) + ` below ${pc(E.pass)}% in ${list(u.map(x => `${x.n} (${pc(x.share)}%)`))}. To pass, every subject needs ${pc(E.pass)}%.`); }
    const blank = E.count - n; if (blank) add('Answer every question', w('You', name) + ` left ${qs(blank)} unattempted. A wrong answer costs nothing in this exam, so ` + w('always choose an option.', 'it is better to choose an option every time.'));
    const last = before.filter(x => full(E, x)).pop();
    if (last) { const d = S.map((x, i) => ({ n: x.n, d: pc(share(E, t, i)) - pc(share(E, last, i)) })), up = d.filter(x => x.d >= 8).sort((a, b) => b.d - a.d)[0], dn = d.filter(x => x.d <= -8).sort((a, b) => a.d - b.d)[0];
      if (dn) add(`${dn.n} went down`, w(`You scored ${-dn.d} percentage points less than in your last full test. Look through your wrong answers in it.`, `${name} scored ${-dn.d} percentage points less than in the full test before. The wrong answers in it are worth going through again.`)); if (up) add(`${up.n} is improving`, w(`You scored ${up.d} percentage points more than in your last full test. Keep practising it the same way.`, `${name} scored ${up.d} percentage points more than in the full test before. The way of practising it is working.`)); }
  }
  /* pace, for tests that recorded the time on each question */
  const P = S.map((x, i) => ({ n: x.n, lim: E.limit(i, t.level), w: 0, ws: 0, a: 0, as: 0 })); let timed = false;
  for (const [s, , r, w, , sec, ws] of t.topics || []) if (sec != null) { timed = true; P[s].a += r + w; P[s].as += sec; P[s].w += w; P[s].ws += ws; }
  if (timed) { const fast = P.filter(p => p.w >= 4 && p.ws / p.w < p.lim * .35).sort((a, b) => b.w - a.w)[0], slow = P.filter(p => p.a >= 5 && p.as / p.a > p.lim).sort((a, b) => b.as / b.a / b.lim - a.as / a.a / a.lim)[0];
    if (fast) add(`Slow down in ${fast.n}`, w(`Your ${fast.w} wrong answers there took ${Math.round(fast.ws / fast.w)} seconds each on average, and you have ${fast.lim}. Read the question again before you answer.`, `The ${fast.w} wrong answers there took ${Math.round(fast.ws / fast.w)} seconds each on average, out of ${fast.lim} allowed. Reading each question twice would help.`));
    if (slow) add(`Get faster in ${slow.n}`, w('You', name) + ` took ${Math.round(slow.as / slow.a)} seconds a question, more than the ${slow.lim} it is given. ` + w('Practise until the method is quick.', 'Regular practice will make the method quicker.')); }
  return out; };
const pace = (E, t) => E.sections.map((_, i) => { let n = 0, s = 0, ok = false; for (const [k, , r, w, , sec] of t.topics || []) if (k === i && sec != null) { ok = true; n += r + w; s += sec; } return ok && n ? s / n : null; });
/* first and latest full tests side by side, or null when there are not two yet */
const progress = (E, tests) => { const l = tests.filter(t => full(E, t)); if (l.length < 2) return null; const a = l[0], b = l[l.length - 1]; return { a, b, n: l.length, rows: [...E.sections.map((x, i) => ({ n: x.n, a: pc(share(E, a, i)), b: pc(share(E, b, i)) })), { n: 'All subjects', a: pc(a.s / E.total), b: pc(b.s / E.total) }] }; };
/* all finished tests of one student together, oldest first (z, a and zt are the marks, percentage and time of the last one), and the order of the leaderboard: last test score, then tests passed, then the time of the last test */
const stats = (E, tests) => { const n = tests.length, p = tests.filter(t => E.passed(t.cw)).length, b = tests.slice().sort((a, c) => c.s - a.s || a.t - c.t)[0]; return n ? { n, p, f: n - p, a: Math.round(tests[n - 1].s / E.total * 1000) / 10, s: b.s, t: b.t, m: b.mode, l: b.level || null, z: tests[n - 1].s, zt: tests[n - 1].t } : { n: 0 }; };
const order = (x, y) => !x.n - !y.n || (y.z - x.z) || (y.p - x.p) || (x.zt - y.zt) || 0;
/* a level opens when each of the last 3 Exam mode tests of this exam scored above 95% within that level's time. The first level is always open.
   tests: this exam's finished tests, oldest first. run: how many tests in a row, up to the latest one, meet the rule */
const NEED = 3, ABOVE = .95;
const levels = (E, tests) => { const l = tests.filter(t => t.mode === 'exam'); return E.levels.map((v, i) => { let run = 0; for (let k = l.length - 1; k >= 0 && run < NEED && l[k].s / E.total > ABOVE && l[k].t <= v.minutes * 60; k--) run++; return { ...v, run, open: !i || run >= NEED }; }); };
return { NEED, ABOVE, levels, stats, order, progress, topics, advise, pace, full, share, answered };
});
