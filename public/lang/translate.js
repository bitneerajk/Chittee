/* Turns the English text of a paper into another language, line by line. The paper itself (numbers, options, right answers) stays the same.
   A language file gives: words   { English: translation }
                          rows    [[English pattern, translation], ...]   {} is any part and is translated too; {1}, {2} give the parts in another order; ~ after {} is st, nd, rd or th
                                                 {:n} passes the part through forms.n first (for example 15 to 15th). after and oblique change a part's ending before some words
                          units   { cm: ... }, end (the full stop), time(h, m, am), last(text) for small corrections
   tr(text) returns the translation. Whatever could not be translated is added to tr.missing, which test-lang.js checks. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.Translator = make(); })(typeof self !== 'undefined' ? self : this, () => (L => {
'use strict';
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), words = new Map(Object.entries(L.words)), byStart = new Map(), other = [], memo = new Map(), missing = new Set();
for (const [en, to] of L.rows) {
  if (!en.includes('{}')) { words.set(en, to); continue; }
  const r = { re: new RegExp('^' + en.split('{}').map(esc).join('(.+?)').replace(/~/g, '(?:st|nd|rd|th)') + '$'), to, long: en.length, k: en.match(/^[^{ ]+ /)?.[0] };
  if (r.k) byStart.set(r.k, [...(byStart.get(r.k) || []), r]); else other.push(r);
}
const sort = l => l.sort((a, b) => b.long - a.long); byStart.forEach(sort); sort(other);
const unitRe = new RegExp('([\\d½¼¾]) (' + Object.keys(L.units).sort((a, b) => b.length - a.length).map(esc).join('|') + ')(?![A-Za-z²³/])', 'g'), units = s => s.replace(unitRe, (_, n, u) => n + ' ' + L.units[u]);
const clocks = s => s.replace(/(\d+):(\d\d) (am|pm)/g, (_, h, m, a) => L.time(h, m, a === 'am'));
/* no English words left: numbers, signs, letters used as names or codes */
const plain = s => !/[a-z]{2}|\b[a-z] [a-z]\b/.test(s.replace(/<[^>]+>/g, ''));
const stop = s => s.replace(/\.$/, L.end);
const line = (s, deep = 0) => {
  if (!s || words.has(s)) return s ? words.get(s) : s;
  const k = s.match(/^[^ ]+ /)?.[0];
  for (const r of [...(byStart.get(k) || []), ...other]) { const m = s.match(r.re); if (m) { let i = 0; const part = m.slice(1).map(x => tr(x, deep + 1)); if (part.includes(null)) continue; return r.to.replace(/\{(\d?)(?::(\w))?\}/g, (all, n, f, at, to) => { const next = to.slice(at + all.length).match(/^ (\S+)/)?.[1] || '', x = part[n ? n - 1 : i++]; return f ? L.forms[f](x) : L.after && L.after.test(next) ? L.oblique(x) : x; }); } }
  const u = clocks(units(s)); if (plain(u)) return stop(u);
  let m = s.split(' : '); if (m.length > 1) { const p = m.map(x => tr(x, deep + 1)); if (!p.includes(null)) return p.join(' : '); }
  m = s.match(/^(.+?)(: )(.+)$/); if (m) { const a = tr(m[1], deep + 1), b = tr(m[3], deep + 1); if (a != null && b != null) return a + ': ' + b; }
  if (/\.$/.test(s)) { const t = tr(s.slice(0, -1), deep + 1); if (t != null) return t + L.end; }
  m = s.split(/(?<=[.?!]) (?=[A-Z0-9"△◯])/); if (m.length > 1) { const p = m.map(x => tr(x, deep + 1)); if (!p.includes(null)) return p.join(' '); }
  for (const [sep, to] of [['; ', '; '], [', ', ', '], [' and ', L.and], [' > ', ' > '], [' = ', ' = ']]) { m = s.split(sep); if (m.length > 1) { const p = m.map(x => tr(x, deep + 1)); if (!p.includes(null)) return p.join(to); } }
  return null;
};
/* deep calls return null when they fail, so that another pattern can be tried */
function tr(s, deep = 0) {
  const key = (deep ? 1 : 0) + s; if (memo.has(key)) return memo.get(key);
  const lead = s.match(/^\s*/)[0], v = line(s.trim(), deep), out = v == null ? null : L.last(clocks(units(lead + v))); if (memo.size > 40000) memo.clear(); const end = out == null && !deep ? s : out; if (end !== out) missing.add(s);
  memo.set(key, end); return end;
}
const text = s => s.split('\n').map(x => tr(x)).join('\n');
/* figures and tables: only the words inside them */
const html = s => s.replace(/(<(?:text|td|th)\b[^>]*>)([^<]+)(?=<)/g, (_, t, x) => t + tr(x));
return { text, html, missing, tr, option: o => o.startsWith('<svg') ? html(o) : text(o) };
}));
