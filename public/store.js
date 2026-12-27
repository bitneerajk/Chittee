/* Where accounts and results are kept. The page asks Store and does not care which one is in use:
   server  the PracticeExams server (email and password, PostgreSQL)
   claude  the page hosted on claude.ai (signed-in viewer, shared database)
   local   this browser only (no shared leaderboard) */
const Store = (() => {
  const G = window.Engine, Langs = window.Langs, paperOf = t => Langs.paper(G.exam(t.exam), t.seed, t.v, t.lang), uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];
  const wait = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms, null))]);
  const shortName = n => { const p = n.trim().split(/\s+/), i = p.length > 1 && p[p.length - 1].match(/\p{L}/u); return p[0] + (i ? ' ' + i[0].toUpperCase() + '.' : ''); };
  const stat = (l, exam) => window.Analysis.stats(G.exam(exam), l.filter(a => a.exam === exam));
  const known = t => t.v >= G.OLDEST && t.v <= G.VERSION;   // the engine can still build this paper
  const LEAVE = 6e5;
  /* papers made in the browser: marked here from the seed */
  const result = (run, ans, used, end = Date.now(), auto) => { const E = G.exam(run.exam), p = paperOf(run), cw = E.mark(p, ans), sum = used.reduce((a, b) => a + (b || 0), 0), gone = (end - run.t0 - (run.off || 0)) / 1000; return { auto, id: run.id, exam: run.exam, seed: run.seed, v: run.v, lang: run.lang || null, mode: run.mode, level: run.level || null, d: end, cw, topics: E.topics(p, ans, used), s: E.score(cw), t: Math.round(run.mode === 'exam' ? Math.min(E.time(run.level) * 60, Math.max(sum, gone)) : Math.max(sum, gone)), ans: ans.map(x => x == null ? '-' : x).join('') }; };
  const browser = io => ({
    me: null,
    async signup({ name, dob, edu }) { this.me = { name, dob, edu, reg: {}, att: [], run: null }; await io.put('profile', { name, dob, edu, reg: {} }); },
    async details({ dob, edu }) { await io.put('profile', { name: this.me.name, dob, edu, reg: this.me.reg }); Object.assign(this.me, { dob, edu }); },
    async enrol(exam) { const reg = { ...this.me.reg, [exam]: Date.now() }; await io.put('profile', { name: this.me.name, dob: this.me.dob, edu: this.me.edu, reg }); this.me.reg = reg; },
    async start(exam, mode, level, lang) { const E = G.exam(exam); if (mode === 'exam' && !window.Analysis.levels(E, this.me.att.filter(a => a.exam === exam)).find(l => l.id === (level || E.levels[0].id))?.open) throw Error('This level is not open for you yet.'); const run = { id: uid(), exam, seed: newSeed(), v: G.VERSION, mode, level, lang: Langs.choices(exam, this.me).some(l => l.id === lang) ? lang : null, t0: Date.now() }; this.me.run = run; return { run, paper: paperOf(run) }; },
    async resume() { const r = this.me.run; return known(r) ? paperOf(r) : null; },
    save(run) { return io.put('run', { run }); },
    async finish(run, ans, used, end) { const a = result(run, ans, used, end, end ? true : null); await io.put('a-' + a.id, a); this.me.att.push(a); this.me.run = null; await io.put('run', { run: null }); await io.score(this.me); return a.id; },
    /* a test left for 10 minutes is marked as completed */
    async closeLeft() { const r = this.me && this.me.run; if (r && known(r) && r.ans && r.at && Date.now() - r.at > LEAVE) await this.finish(r, r.ans, r.used || [], r.at); },
    async drop() { this.me.run = null; await io.put('run', { run: null }); },
    async review(id) { const a = this.me.att.find(x => x.id === id); return a && known(a) ? { paper: paperOf(a), lang: a.lang, ans: [...a.ans].map(c => c === '-' ? null : +c) } : null; },
    async analysis(exam) { return this.me.att.filter(a => a.exam === exam).map(a => ({ ...a, topics: a.topics || (known(a) ? G.exam(exam).topics(paperOf(a), [...a.ans].map(c => c === '-' ? null : +c)) : null) })); },
    board: exam => io.board(exam), async remove() { await io.clear(this.me); this.me = null; }
  });
  /* records saved before there was a list of exams belong to the first one */
  const FIRST = 'sainik-9', tag = r => r && { exam: FIRST, ...r };
  const unpack = docs => { const p = docs.profile; return p ? { name: p.name, dob: p.dob, edu: p.edu, reg: typeof p.reg === 'object' && p.reg ? p.reg : p.reg ? { [FIRST]: p.reg } : {}, run: tag(docs.run?.run) || null, att: Object.keys(docs).filter(k => k.startsWith('a-')).map(k => tag(docs[k])).sort((a, b) => a.d - b.d) } : null; };

  async function claude() {
    const db = await wait(window.claude.use('db'), 12000), user = db && await wait(window.claude.use('user'), 12000);
    if (!db || !user) return null;
    const id = await wait(user.id(), 8000); if (!id) return null;
    const mine = 'data/users/' + id, clean = o => JSON.parse(JSON.stringify(o));
    const snap = await wait(db.collection(mine).get(), 10000); if (!snap) return null;
    const docs = {}; snap.docs.forEach(d => docs[d.id] = clean(d.data()));
    let chain = Promise.resolve();
    const s = browser({
      put(k, v) { const w = chain.then(() => db.doc(mine + '/' + k).set(clean(v))); chain = w.catch(() => {}); return w; },
      async score(m) { const all = {}; for (const a of m.att) { all[a.exam] = stat(m.att, a.exam); } if (Object.keys(all).length) try { await db.doc('scores/' + id).set({ name: shortName(m.name), best: all }); s.shared = true; } catch { s.shared = false; } },
      async board(exam) { const r = await db.collection('scores').get(); return r.docs.map(d => { const v = d.data(), b = v.best ? v.best[exam] : exam === FIRST ? v : null; return b && { p: 0, a: 0, zt: b.t, ...b, n: 1, z: b.z ?? b.s, name: v.name, me: d.id === id }; }).filter(x => x && typeof x.z === 'number').sort(window.Analysis.order); },
      async clear(m) { await db.doc('scores/' + id).delete().catch(() => {}); for (const a of m.att) await db.doc(mine + '/a-' + a.id).delete(); await db.doc(mine + '/run').delete(); await db.doc(mine + '/profile').delete(); }
    });
    s.mode = 'claude'; s.me = unpack(docs); await s.closeLeft().catch(() => {}); return s;
  }
  function local() {
    const K = 'practiceexams-v1'; let d = {}; try { d = JSON.parse(localStorage.getItem(K)) || {}; } catch {}
    const w = () => { try { localStorage.setItem(K, JSON.stringify(d)); } catch {} };
    const s = browser({ async put(k, v) { d[k] = JSON.parse(JSON.stringify(v)); w(); }, async score() {}, async board(exam) { const b = s.me && stat(s.me.att, exam); return b && b.n ? [{ ...b, name: shortName(s.me.name), me: true }] : []; }, async clear() { d = {}; w(); } });
    s.mode = 'local'; s.me = unpack(d); s.closeLeft(); return s;
  }
  async function server() {
    const call = async (m, u, b) => { const r = await fetch('api/' + u, { method: m, headers: { 'content-type': 'application/json' }, body: b && JSON.stringify(b) }); const j = await r.json().catch(() => null); if (!r.ok || !j) throw Error(j?.error || 'The server could not be reached. Try again.'); return j; };
    let first; try { first = await call('GET', 'me'); } catch { return null; } if (!('me' in first)) return null;
    let paper = null;
    return { mode: 'server', me: first.me,
      async signup(f) { this.me = (await call('POST', 'signup', f)).me; }, async signin(f) { this.me = (await call('POST', 'signin', f)).me; }, async signout() { await call('POST', 'signout', {}); this.me = null; },
      async details(f) { this.me = (await call('POST', 'details', f)).me; },
      async enrol(exam) { this.me.reg = (await call('POST', 'enrol', { exam })).reg; },
      async start(exam, mode, level, lang) { const r = await call('POST', 'tests', { exam, mode, level, lang }); this.me.run = r.run; paper = r.paper; return r; },
      async resume() { return (await call('GET', 'tests/' + this.me.run.id)).paper; },
      save(run) { return call('PUT', 'tests/' + run.id, { state: run }); },
      async finish(run, ans, used) { const a = (await call('POST', 'tests/' + run.id + '/finish', { ans, used, off: run.off })).attempt; this.me.att.push(a); this.me.run = null; return a.id; },
      async drop() { await call('DELETE', 'tests/' + this.me.run.id); this.me.run = null; },
      review: id => call('GET', 'tests/' + id), students: async exam => (await call('GET', 'admin/students?exam=' + exam)).students, student: (id, exam) => call('GET', `admin/students/${id}?exam=${exam}`), studentTest: id => call('GET', 'admin/tests/' + id), analysis: async exam => (await call('GET', 'analysis/' + exam)).tests, board: async exam => (await call('GET', 'board/' + exam)).board,
      async remove(f) { await call('POST', 'remove', f); this.me = null; } };
  }
  return { async open() { return (window.claude?.use ? await claude().catch(() => null) : await server()) || local(); } };
})();
