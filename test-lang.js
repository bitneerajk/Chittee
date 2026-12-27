/* Checks every translated language. It fails if a sentence has no translation, two options read the same, or an answer differs from the English paper. */
const Engine = require('./public/engine.js'), Langs = require('./public/lang/langs.js'), TIMES = +process.argv[2] || 200;
let bad = 0; const say = (...a) => { if (bad++ < 25) console.log('PROBLEM', ...a); };
/* everything the test screen can say, with sample numbers */
const UI = ['Exam mode, Beginner, 3 of 125 questions done, 2 skipped', 'Learn mode, 3 of 125 questions done', 'Exam mode, Pro, review of skipped questions', 'Mathematics, 4 of 50 done', 'Question 3 of 25', '3 marks, 60 seconds', 'Review 1 skipped question', 'Review 4 skipped questions', 'Correct, +3 marks', 'Time is up. The answer is B', 'Saved time 1:20'];
for (const l of Langs.LIST) for (const id of l.exams) {
  const E = Engine.exam(id), tr = Langs.tr(l.id), own = new Set(); tr.missing.clear();
  for (let i = 1; i <= TIMES; i++) {
    const seed = i * 7919, en = E.paper(seed), p = Langs.paper(E, seed, Engine.VERSION, l.id);
    if (JSON.stringify(en) !== JSON.stringify(E.paper(seed))) say('the English paper changed', seed);
    if (p.length !== E.count) say('count', p.length);
    p.forEach((q, k) => { if (q.o.length !== 4 || new Set(q.o).size !== 4 || !(q.a >= 0 && q.a < 4) || !q.steps.length || /undefined|NaN|\{\d?(:\w)?\}/.test(JSON.stringify(q))) say(l.id, JSON.stringify(q).slice(0, 400));
      if (q.en) { if (q.a !== en[k].a || q.en.q !== en[k].q) say('differs from English', seed, k); const n = s => (s.match(/\d+/g) || []).sort().join(); if (!/\d(st|nd|rd|th) /.test(q.en.q) && n(q.q) !== n(q.en.q)) say('numbers differ', q.en.q, '=>', q.q); } else own.add(q.topic + q.q); });
    if (new Set(p.filter(q => !q.en).map(q => q.q + q.o[q.a])).size !== p.filter(q => !q.en).length) say('repeated question', seed);
    if (Langs.closed(p).some(q => 'a' in q || q.steps || q.en?.steps || 'a' in (q.en || {}))) say('answers are not hidden');
  }
  UI.forEach(s => tr.tr(s)); for (const s of tr.missing) say(l.id, 'not translated:', s);
  console.log(l.id, id, { papers: TIMES, ownQuestions: own.size, notTranslated: tr.missing.size });
}
console.log('problems', bad); process.exit(bad ? 1 : 0);
