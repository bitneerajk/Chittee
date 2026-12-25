/* Run "npm test" after any change to the engine or the fact files. It fails if a paper breaks a rule. */
const E = require('./public/engine.js').exam('sainik-9'), TIMES = +process.argv[2] || 300;
let bad = 0; const say = (...a) => { if (bad++ < 12) console.log('PROBLEM', ...a); }, kinds = {}, topics = E.sections.map(s => Object.fromEntries(s.topics.map(t => [t, 0])));
let prev, same = 0, most = 0, easy = 0, hard = 0; const all = new Set(), key = q => q.q + [...q.o].sort().join() + (q.fig || '');
for (let i = 1; i <= TIMES; i++) {
  let p; try { p = E.paper(i * 7919); } catch (e) { say('seed', i * 7919, e.stack.split('\n').slice(0, 3).join(' ')); continue; }
  E.sections.forEach((s, k) => { const n = p.filter(q => q.s === k); if (n.length !== s.q) say('count', s.n, n.length); if (k !== 2 && s.topics.some(t => !n.some(q => q.topic === t))) say('topic missing', s.n, s.topics.filter(t => !n.some(q => q.topic === t))); });
  p.forEach(q => { const t = JSON.stringify(q); if (q.o.length !== 4 || new Set(q.o).size !== 4 || !(q.a >= 0 && q.a < 4) || !q.steps.length || q.steps.some(x => !x) || /undefined|NaN|Infinity|null|− −|\+ −\d/.test(t.replace(/− \(−/g, ''))) say(t.slice(0, 420)); if (!(q.topic in topics[q.s])) say('not in the syllabus', q.topic); else topics[q.s][q.topic]++; if (q.kind) kinds[q.kind] = (kinds[q.kind] || 0) + 1; all.add(key(q)); });
  if (new Set(p.map(q => q.q + (q.fig || '') + q.o[q.a])).size !== E.count) say('repeated question, seed', i * 7919);
  const m = p.filter(q => q.s === 0), e = m.filter(q => q.lv === 1).length, h = m.filter(q => q.lv === 3).length; easy += e; hard += h; if (e > 7 || h < 16) say('level', e, h);
  if (p.filter(q => q.s > 2 && q.kind !== 'single').length < 26) say('too much recall', i);
  const now = new Set(p.map(key)); if (prev) { const n = p.filter(q => prev.has(key(q))).length; same += n; most = Math.max(most, n); } prev = now;
}
if (JSON.stringify(E.paper(5)) !== JSON.stringify(E.paper(5))) say('the same seed gave two different papers');
console.log({ papers: TIMES, problems: bad, differentQuestions: all.size, sharedWithLastPaper: +(same / (TIMES - 1)).toFixed(1), mostShared: most, mathsOneStep: +(easy / TIMES).toFixed(1), mathsHard: +(hard / TIMES).toFixed(1), topicsUsed: topics.map(t => Object.values(t).filter(Boolean).length + '/' + Object.keys(t).length).join(' '), scienceAndSocial: Object.fromEntries(Object.entries(kinds).map(([k, v]) => [k, +(v / TIMES).toFixed(1)])) });
process.exit(bad ? 1 : 0);
