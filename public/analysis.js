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

/* advice for one test; before = the student's earlier tests, oldest first */
const advise = (E, pass, t, before = []) => { const out = [], n = answered(t), S = E.sections, add = (head, text) => out.push({ head, text });
  if (n < E.count / 2) { add(`Finish a full test`, `You answered ${n} of ${E.count} questions here. Answer at least half the paper and this page can compare your subjects properly.`); }
  else {
    const lost = S.map((x, i) => ({ i, n: x.n, of: x.q * x.m, lost: (x.q - t.cw[i][0]) * x.m, share: share(E, t, i) })), all = lost.reduce((a, x) => a + x.lost, 0);
    if (!all) add('Full marks', 'Every answer was right. Try to finish the next paper faster.');
    else { const top = lost.slice().sort((a, b) => b.lost - a.lost || a.share - b.share)[0], low = lost.slice().sort((a, b) => a.share - b.share)[0];
      add(`Work on ${top.n} first`, `It cost you ${top.lost} of the ${all} marks you lost.${low.i !== top.i && low.share < top.share ? ` ${low.n} has your lowest percentage, ${pc(low.share)}%, so make it your second subject.` : ''}`); }
    if (pass) { const u = lost.filter(x => x.share < pass.section).map(x => x.n); if (u.length) add('Reach the qualifying marks', `You are below ${pc(pass.section)}% in ${list(u)}. The exam needs ${pc(pass.section)}% in every subject.`); }
    const blank = E.count - n; if (blank) add('Answer every question', `You left ${qs(blank)} blank. A wrong answer costs nothing in this exam, so always choose an option.`);
    const last = before.filter(x => full(E, x)).pop();
    if (last) { const d = S.map((x, i) => ({ n: x.n, d: pc(share(E, t, i)) - pc(share(E, last, i)) })), up = d.filter(x => x.d >= 8).sort((a, b) => b.d - a.d)[0], dn = d.filter(x => x.d <= -8).sort((a, b) => a.d - b.d)[0];
      if (dn) add(`${dn.n} went down`, `You scored ${-dn.d} percentage points less than in your last full test. Look through your wrong answers in it.`); if (up) add(`${up.n} is improving`, `You scored ${up.d} percentage points more than in your last full test. Keep practising it the same way.`); }
  }
  /* pace, for tests that recorded the time on each question */
  const P = S.map((x, i) => ({ n: x.n, lim: E.limit(i, t.level), w: 0, ws: 0, a: 0, as: 0 })); let timed = false;
  for (const [s, , r, w, , sec, ws] of t.topics || []) if (sec != null) { timed = true; P[s].a += r + w; P[s].as += sec; P[s].w += w; P[s].ws += ws; }
  if (timed) { const fast = P.filter(p => p.w >= 4 && p.ws / p.w < p.lim * .35).sort((a, b) => b.w - a.w)[0], slow = P.filter(p => p.a >= 5 && p.as / p.a > p.lim).sort((a, b) => b.as / b.a / b.lim - a.as / a.a / a.lim)[0];
    if (fast) add(`Slow down in ${fast.n}`, `Your ${fast.w} wrong answers there took ${Math.round(fast.ws / fast.w)} seconds each on average, and you have ${fast.lim}. Read the question again before you answer.`);
    if (slow) add(`Get faster in ${slow.n}`, `You took ${Math.round(slow.as / slow.a)} seconds a question, more than the ${slow.lim} it is given. Practise until the method is quick.`); }
  return out; };
const pace = (E, t) => E.sections.map((_, i) => { let n = 0, s = 0, ok = false; for (const [k, , r, w, , sec] of t.topics || []) if (k === i && sec != null) { ok = true; n += r + w; s += sec; } return ok && n ? s / n : null; });
return { topics, advise, pace, full, share, answered };
});
