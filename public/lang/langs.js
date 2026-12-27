/* The languages a paper can be taken in.
   A paper is always built in English first and then translated, so the numbers, the right answers and the marking are the same in every language, and a
   student can see the English text of a question. Only the Language section is different: its questions are written for that language.
   open: false  only admin accounts can use the language, so that a teacher can check it. Change it to true to open it to all students.
   To add a language: 1) write a file like hi.js with its patterns and one like hi-language.js with its Language section, 2) add an entry here and the two files to index.html,
   3) run "npm test", which lists every sentence that has no translation. A right-to-left language such as Urdu also needs dir: 'rtl'.
   Adding, removing or moving rows in a Language file changes that section of papers taken earlier. Correcting the words of a row does not. */
(function (root, f) { if (typeof module === 'object' && module.exports) module.exports = f(require('./translate.js'), { hi: [require('./hi.js'), require('./hi-language.js')] }); else root.Langs = f(root.Translator, { hi: [root.LangHi, root.HiLanguage] }); })(typeof self !== 'undefined' ? self : this, (Translator, packs) => {
const LIST = [{ id: 'hi', name: 'Hindi', own: 'हिन्दी', dir: 'ltr', exams: ['sainik-6'], open: false }];
const SECTION = { 'sainik-6': 0 };   // the section that is written separately in each language
const get = id => LIST.find(l => l.id === id), made = {}, tr = id => made[id] ||= Translator(packs[id][0]);
/* languages a person can choose for an exam, besides English */
const choices = (exam, p) => LIST.filter(l => l.exams.includes(exam) && (l.open || (p && p.admin)));
const source = a => { a = (a ^ 0x5bd1e995) >>> 0; const rnd = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = l => l[Math.floor(rnd() * l.length)], shuf = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }; return { pick, shuf, some: (l, n) => shuf(l).slice(0, n) }; };
const paper = (E, seed, v, lang) => {
  const p = E.paper(seed, v); if (!lang || !get(lang)) return p;
  const t = tr(lang), own = SECTION[E.id], ours = packs[lang][1].build(source(Number(seed))); let k = 0;
  return p.map(q => { if (q.s === own) return { ...ours[k++], s: own };
    const fig = q.fig && t.html(q.fig); return { ...q, tt: t.text(q.topic), q: t.text(q.q), o: q.o.map(t.option), steps: q.steps.map(t.text), ...(fig && { fig }), en: { q: q.q, o: q.o, steps: q.steps, ...(fig && fig !== q.fig && { fig: q.fig }) } }; });
};
/* the paper without answers and solutions */
const closed = p => p.map(({ a, steps, en, ...x }) => en ? { ...x, en: { q: en.q, o: en.o, ...(en.fig && { fig: en.fig }) } } : x);
return { LIST, get, tr, choices, paper, closed };
});
