/* Run "npm test" after any change to the engine or the fact files. It fails if a paper breaks a rule. */
const Engine = require('./public/engine.js'), Who = require('./public/exams.js'), TIMES = +process.argv[2] || 300;
/* for each exam: which sections may leave out a topic, how many one-step and level 3 questions Mathematics has, and how many fact questions must go beyond recall */
const RULES = { 'sainik-9': { partial: [2], maths: 0, easy: 7, hard: 16, facts: s => s > 2, beyond: 26 }, 'sainik-6': { partial: [0], maths: 1, easy: 10, hard: 12, facts: s => s === 3, beyond: 13 } };
let bad = 0;
for (const [id, R] of Object.entries(RULES)) {
  const E = Engine.exam(id), say = (...a) => { if (bad++ < 12) console.log('PROBLEM', id, ...a); }, kinds = {}, topics = E.sections.map(s => Object.fromEntries(s.topics.map(t => [t, 0])));
  let prev, same = 0, most = 0, easy = 0, hard = 0; const all = new Set(), key = q => q.q + [...q.o].sort().join() + (q.fig || ''), before = bad;
  for (let i = 1; i <= TIMES; i++) {
    let p; try { p = E.paper(i * 7919); } catch (e) { say('seed', i * 7919, e.stack.split('\n').slice(0, 3).join(' ')); continue; }
    E.sections.forEach((s, k) => { const n = p.filter(q => q.s === k); if (n.length !== s.q) say('count', s.n, n.length); if (!R.partial.includes(k) && s.topics.some(t => !n.some(q => q.topic === t))) say('topic missing', s.n, s.topics.filter(t => !n.some(q => q.topic === t))); });
    p.forEach(q => { const t = JSON.stringify(q); if (q.o.length !== 4 || new Set(q.o).size !== 4 || !(q.a >= 0 && q.a < 4) || !q.steps.length || q.steps.some(x => !x) || /undefined|NaN|Infinity|null|\{\}|− −|\+ −\d/.test(t.replace(/− \(−/g, ''))) say(t.slice(0, 420)); if (!(q.topic in topics[q.s])) say('not in the syllabus', q.topic); else topics[q.s][q.topic]++; if (q.kind) kinds[q.kind] = (kinds[q.kind] || 0) + 1; all.add(key(q)); });
    if (new Set(p.map(q => q.q + (q.fig || '') + q.o[q.a])).size !== E.count) say('repeated question, seed', i * 7919);
    const m = p.filter(q => q.s === R.maths), e = m.filter(q => q.lv === 1).length, h = m.filter(q => q.lv === 3).length; easy += e; hard += h; if (e > R.easy || h < R.hard) say('level', e, h);
    if (p.filter(q => R.facts(q.s) && q.kind !== 'single').length < R.beyond) say('too much recall', i);
    const now = new Set(p.map(key)); if (prev) { const n = p.filter(q => prev.has(key(q))).length; same += n; most = Math.max(most, n); } prev = now;
  }
  if (JSON.stringify(E.paper(5)) !== JSON.stringify(E.paper(5))) say('the same seed gave two different papers');
  if (topics.some(t => Object.values(t).some(n => !n))) say('a topic never came up');
  console.log(id, { papers: TIMES, problems: bad - before, differentQuestions: all.size, sharedWithLastPaper: +(same / (TIMES - 1)).toFixed(1), mostShared: most, mathsOneStep: +(easy / TIMES).toFixed(1), mathsHard: +(hard / TIMES).toFixed(1), topicsUsed: topics.map(t => Object.values(t).filter(Boolean).length + '/' + Object.keys(t).length).join(' '), facts: Object.fromEntries(Object.entries(kinds).map(([k, v]) => [k, +(v / TIMES).toFixed(1)])) });
}
/* who sees which exam */
const sees = (dob, edu) => Who.LIST.filter(x => Who.fits(x, { dob, edu })).map(x => x.id).join();
for (const [d, e, want] of [['2015-04-01', 5, 'sainik-6'], ['2017-03-31', 4, 'sainik-6'], ['2017-04-01', 4, ''], ['2015-03-31', 5, ''], ['2012-04-01', 8, 'sainik-9'], ['2014-03-31', 7, 'sainik-9'], ['2013-06-01', 6, ''], ['2014-04-01', 7, ''], ['1995-01-01', 15, ''], [null, 7, ''], ['2013-06-01', null, '']]) if (sees(d, e) !== want) { bad++; console.log('PROBLEM who', d, e, sees(d, e), 'should be', want); }
process.exit(bad ? 1 : 0);
