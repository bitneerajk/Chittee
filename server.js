/* PracticeExams server: accounts, tests, marking and leaderboard.
   DATABASE_URL set  -> PostgreSQL (Neon, Render, any)
   DATABASE_URL empty -> a local database in ./data, for trying it on your own computer */
const express = require('express'), crypto = require('crypto'), path = require('path'), { promisify } = require('util');
const Engine = require('./public/engine.js'), Analysis = require('./public/analysis.js'), Who = require('./public/exams.js'), Langs = require('./public/lang/langs.js');
const scrypt = promisify(crypto.scrypt), PROD = process.env.NODE_ENV === 'production', DAY = 864e5;
const late = t => t.mode === 'exam' && Date.now() - new Date(t.started) > (Engine.exam(t.exam).time(t.level) + 5) * 60000;   // an exam closes 5 minutes after its full time

const SCHEMA = `
create table if not exists users(id uuid primary key, name text not null, email text not null unique, pw text not null, parent_ok timestamptz not null, created timestamptz not null default now());
alter table users add column if not exists admin boolean not null default false;
alter table users add column if not exists dob text;
alter table users add column if not exists edu int;
create table if not exists sessions(token text primary key, user_id uuid not null references users(id) on delete cascade, expires timestamptz not null);
create table if not exists enrolments(user_id uuid not null references users(id) on delete cascade, exam text not null, at timestamptz not null default now(), primary key(user_id, exam));
create table if not exists tests(id uuid primary key, user_id uuid not null references users(id) on delete cascade, exam text not null default 'sainik-9', mode text not null, seed bigint not null, v int not null, started timestamptz not null default now(), state jsonb, finished timestamptz, cw jsonb, score int, secs int, ans jsonb);
alter table tests add column if not exists exam text not null default 'sainik-9';
alter table tests add column if not exists total int;
alter table tests add column if not exists topics jsonb;
alter table tests add column if not exists level text;
alter table tests add column if not exists lang text;
alter table tests add column if not exists seen timestamptz;
alter table tests add column if not exists auto boolean not null default false;
update tests set seen=greatest(started, to_timestamp(coalesce((state->>'at')::float8,0)/1000)) where seen is null and finished is null;
create index if not exists tests_user on tests(user_id);
create index if not exists tests_exam on tests(exam, user_id);
drop index if exists tests_rank_exam;
create unique index if not exists tests_one_open on tests(user_id) where finished is null;`;
let q;
async function connect() {
  if (process.env.DATABASE_URL) { const { Pool } = require('pg'); const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 }); pool.on('error', e => console.error('database', e.message)); q = async (s, p = []) => (await pool.query(s, p)).rows; await pool.query(SCHEMA); }
  else { if (PROD) throw Error('Set DATABASE_URL.'); const { PGlite } = await import('@electric-sql/pglite'); const db = new PGlite(process.env.DATA_DIR || './data'); q = async (s, p = []) => (await db.query(s, p)).rows; await db.exec(SCHEMA); }
}
class Oops extends Error { constructor(code, msg) { super(msg); this.code = code; } }
const sha = t => crypto.createHash('sha256').update(t).digest('hex');
const hash = async pw => { const s = crypto.randomBytes(16); return s.toString('hex') + ':' + (await scrypt(pw, s, 64)).toString('hex'); };
const same = async (pw, h) => { const [s, k] = h.split(':'); return crypto.timingSafeEqual(await scrypt(pw, Buffer.from(s, 'hex'), 64), Buffer.from(k, 'hex')); };
const DUMMY = hash('no such user');
const shortName = n => { const p = n.trim().split(/\s+/), i = p.length > 1 && p.at(-1).match(/\p{L}/u); return p[0] + (i ? ' ' + i[0].toUpperCase() + '.' : ''); };
/* sign-in attempts: 10 per address and account in 15 minutes */
const tries = new Map(); setInterval(() => { const t = Date.now(); for (const [k, v] of tries) if (v.t < t) tries.delete(k); }, 6e4).unref();
const limit = (k, n) => { const t = Date.now(), v = tries.get(k); if (!v || v.t < t) tries.set(k, { n: 1, t: t + 9e5 }); else if (++v.n > n) throw new Oops(429, 'Too many attempts. Wait 15 minutes and try again.'); };

const app = express(); app.set('trust proxy', 1); app.disable('x-powered-by');
app.use((req, res, next) => { res.set({ 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'same-origin', 'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; frame-ancestors 'none'" }); if (PROD) res.set('Strict-Transport-Security', 'max-age=31536000'); next(); });
app.get('/healthz', (_, res) => res.send('ok'));
app.use(express.static(path.join(__dirname, 'public')));
const api = express.Router(); app.use('/api', api);
api.use((req, res, next) => { res.set('Cache-Control', 'no-store'); if (req.method !== 'GET' && !req.is('application/json')) return res.status(415).json({ error: 'Send JSON.' }); next(); }, express.json({ limit: '40kb' }));
const cookie = req => /(?:^|; )px=([a-f0-9]{64})/.exec(req.headers.cookie || '')?.[1];
const setCookie = (res, v, ms) => res.cookie('px', v, { httpOnly: true, sameSite: 'lax', secure: PROD, maxAge: ms, path: '/' });
const h = (fn, open) => async (req, res) => { try { const t = cookie(req); req.user = t && (await q('select u.* from sessions s join users u on u.id=s.user_id where s.token=$1 and s.expires>now()', [sha(t)]))[0]; if (!open && !req.user) throw new Oops(401, 'Please sign in again.'); res.json(await fn(req, res)); } catch (e) { if (!(e instanceof Oops)) console.error(e); if (!res.headersSent) res.status(e instanceof Oops ? e.code : 500).json({ error: e instanceof Oops ? e.message : 'Something went wrong on our side. Try again.' }); } };
const newSession = async (res, id) => { const t = crypto.randomBytes(32).toString('hex'); await q('insert into sessions values($1,$2,$3)', [sha(t), id, new Date(Date.now() + 30 * DAY)]); setCookie(res, t, 30 * DAY); await q('delete from sessions where expires<now()'); };
/* total: seconds from start to finish without breaks. Tests finished before it was recorded use their start and finish times */
const TOTAL = "coalesce(total, greatest(secs, round(extract(epoch from finished - started))::int))";
const whole = (E, t, used, off, end = Date.now()) => { const gone = Math.max(0, end - new Date(t.started)) / 1000; return t.mode === 'exam' ? Math.round(Math.min(E.time(t.level) * 60, Math.max(used, gone))) : Math.round(Math.max(used, gone - Math.max(0, Number(off) || 0) / 1000)); };
const paperOf = t => Langs.paper(Engine.exam(t.exam), Number(t.seed), t.v, t.lang);
const att = t => ({ auto: t.auto || undefined, lang: t.lang || undefined, id: t.id, exam: t.exam, mode: t.mode, level: t.level, d: +new Date(t.finished), cw: t.cw, s: t.score, t: t.total ?? Math.max(t.secs, Math.round((new Date(t.finished) - new Date(t.started)) / 1000)) });
const open1 = t => ({ ...(t.state || {}), lang: t.lang || undefined, id: t.id, exam: t.exam, mode: t.mode, level: t.level, t0: +new Date(t.started) });
const regs = async u => Object.fromEntries((await q('select exam, at from enrolments where user_id=$1', [u.id])).map(r => [r.exam, +new Date(r.at)]));
const examOf = id => { const E = Engine.exam(String(id || '')); if (!E) throw new Oops(404, 'That exam was not found.'); return E; };
/* A test left for 10 minutes is marked as completed with the answers saved so far. This runs when somebody asks for data, so an idle site does not keep the database awake */
const LEAVE = 6e5, count = a => (a || []).filter(x => x != null).length;
const complete = async (t, a, each, off, end, auto) => { const E = Engine.exam(t.exam), p = paperOf(t), cw = E.mark(p, a), used = secs(E, each, t.level);
  return (await q('update tests set finished=$8, cw=$2, score=$3, secs=$4, ans=$5, total=$6, topics=$7, auto=$9, state=null where id=$1 and (finished is null or auto) returning *', [t.id, JSON.stringify(cw), E.score(cw), used, JSON.stringify(a), whole(E, t, used, off, +end), JSON.stringify(E.topics(p, a, Array.isArray(each) ? each : null)), end, auto]))[0]; };
let swept = 0;
const closeLeft = async uid => { if (!uid) { if (Date.now() - swept < 3e4) return; swept = Date.now(); }
  for (const t of await q(`select * from tests where finished is null and state is not null and v>=$1 and seen < $2${uid ? ' and user_id=$3' : ''}`, [Engine.OLDEST, new Date(Date.now() - LEAVE), ...(uid ? [uid] : [])])) if (Engine.exam(t.exam)) await complete(t, t.state.ans, t.state.used, t.state.off, new Date(t.seen), true); };
const profile = async u => { await closeLeft(u.id); const l = await q('select * from tests where user_id=$1 order by coalesce(finished, now()), started', [u.id]), o = l.find(t => !t.finished); return { name: u.name, dob: u.dob, edu: u.edu, admin: u.admin || undefined, reg: await regs(u), att: l.filter(t => t.finished).map(att), run: o && o.state ? open1(o) : null }; };
/* in Exam mode the answers and solutions stay on the server until the test is finished */
const known = t => t.v >= Engine.OLDEST && t.v <= Engine.VERSION;   // the engine can still build this paper
const sheet = t => { if (!known(t)) return null; const p = paperOf(t); return t.mode === 'exam' && !t.finished ? Langs.closed(p) : p; };
const answers = (E, a) => { if (!Array.isArray(a) || a.length !== E.count || a.some(x => x !== null && ![0, 1, 2, 3].includes(x))) throw new Oops(400, 'The answers could not be read.'); return a; };
const secs = (E, u, l) => Math.round(Math.min(E.time(l) * 60, (Array.isArray(u) ? u.slice(0, E.count) : []).reduce((a, x) => a + Math.max(0, Number(x) || 0), 0)));   // saved time moves between questions, so only the whole test has a limit
const list = (l, E) => Array.isArray(l) ? [...new Set(l)].filter(i => Number.isInteger(i) && i >= 0 && i < E.count) : [];   // question numbers
const mine = async req => { if (!/^[0-9a-f-]{36}$/.test(req.params.id)) throw new Oops(404, 'That test was not found.'); const t = (await q('select * from tests where id=$1 and user_id=$2', [req.params.id, req.user.id]))[0]; if (!t) throw new Oops(404, 'That test was not found.'); return t; };

/* date of birth and highest class passed: they decide which exams a student can register for */
const details = b => { const e = Who.check(b); if (e) throw new Oops(400, e); return [b.dob, b.edu]; };
api.get('/me', h(async req => ({ me: req.user ? await profile(req.user) : null }), 1));
api.post('/signup', h(async (req, res) => { const b = req.body || {}, name = String(b.name || '').trim().slice(0, 40), email = String(b.email || '').trim().toLowerCase(), pw = String(b.password || ''); limit('new' + req.ip, 20);
  if (!name) throw new Oops(400, "Enter the student's name."); if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 120) throw new Oops(400, 'Enter a valid email address.'); if (pw.length < 8 || pw.length > 100) throw new Oops(400, 'Use a password of 8 to 100 characters.'); if (b.parent !== true) throw new Oops(400, 'A parent or guardian must agree before you create an account.');
  const who = details(b), id = crypto.randomUUID(), r = await q('insert into users(id,name,email,pw,dob,edu,parent_ok) values($1,$2,$3,$4,$5,$6,now()) on conflict(email) do nothing returning *', [id, name, email, await hash(pw), ...who]); if (!r.length) throw new Oops(409, 'An account with this email already exists. Sign in instead.');
  await newSession(res, id); return { me: await profile(r[0]) }; }, 1));
api.post('/signin', h(async (req, res) => { const email = String(req.body?.email || '').trim().toLowerCase(), pw = String(req.body?.password || '').slice(0, 100); limit('in' + req.ip, 40); limit('in' + req.ip + email, 10);
  const u = (await q('select * from users where email=$1', [email]))[0]; if (!(await same(pw, u ? u.pw : await DUMMY)) || !u) throw new Oops(401, 'The email or password is not correct.'); await newSession(res, u.id); return { me: await profile(u) }; }, 1));
api.post('/signout', h(async (req, res) => { const t = cookie(req); if (t) await q('delete from sessions where token=$1', [sha(t)]); setCookie(res, '', 0); return { ok: 1 }; }, 1));
api.post('/details', h(async req => { const [dob, edu] = details(req.body || {}); return { me: await profile((await q('update users set dob=$2, edu=$3 where id=$1 returning *', [req.user.id, dob, edu]))[0]) }; }));
api.post('/remove', h(async (req, res) => { limit('rm' + req.user.id, 10); if (!(await same(String(req.body?.password || '').slice(0, 100), req.user.pw))) throw new Oops(403, 'The password is not correct.'); await q('delete from users where id=$1', [req.user.id]); setCookie(res, '', 0); return { ok: 1 }; }));
api.post('/enrol', h(async req => { const E = examOf(req.body?.exam), u = req.user; if (!u.admin && !Who.done(u)) throw new Oops(403, 'Enter your date of birth and highest class passed first.'); if (!u.admin && !Who.fits(Who.LIST.find(x => x.id === E.id), u) && !(await regs(u))[E.id]) throw new Oops(403, 'This exam does not match your date of birth and class.'); await q('insert into enrolments(user_id,exam) values($1,$2) on conflict do nothing', [req.user.id, E.id]); return { reg: await regs(req.user) }; }));   // a payment check would go here
api.post('/tests', h(async req => { const E = examOf(req.body?.exam); if (!(await regs(req.user))[E.id]) throw new Oops(403, 'Register for the exam first.'); await closeLeft(req.user.id); const mode = req.body?.mode === 'exam' ? 'exam' : 'learn', level = mode === 'exam' ? (E.levels.find(l => l.id === req.body?.level) || E.levels[0]).id : null;
  if (level && !Analysis.levels(E, (await q('select * from tests where user_id=$1 and exam=$2 and finished is not null order by finished', [req.user.id, E.id])).map(att)).find(l => l.id === level).open) throw new Oops(403, 'This level is not open for you yet. Reload the page to see what it needs.');
  const lang = req.body?.lang && req.body.lang !== 'en' ? String(req.body.lang) : null; if (lang && !Langs.choices(E.id, req.user).some(l => l.id === lang)) throw new Oops(403, 'This language is not open yet. Choose another one.');
  await q('delete from tests where user_id=$1 and finished is null and state is null', [req.user.id]);
  if ((await q('select 1 from tests where user_id=$1 and finished is null', [req.user.id])).length) throw new Oops(409, 'You already have a test in progress. Reload the page to resume it.');
  const t = (await q('insert into tests(id,user_id,exam,mode,seed,v,level,lang,seen) values($1,$2,$3,$4,$5,$6,$7,$8,now()) returning *', [crypto.randomUUID(), req.user.id, E.id, mode, crypto.randomBytes(4).readUInt32BE(), Engine.VERSION, level, lang]))[0]; return { run: open1(t), paper: sheet(t) }; }));
api.get('/tests/:id', h(async req => { const t = await mine(req); return { paper: sheet(t), ans: t.ans, lang: t.lang }; }));
api.put('/tests/:id', h(async req => { const t = await mine(req), s = req.body?.state || {}, E = Engine.exam(t.exam); if (t.finished || late(t)) return { ok: 0 }; if (Date.now() - new Date(t.seen) > LEAVE && count(s.ans) <= count(t.state?.ans)) { await closeLeft(req.user.id); return { ok: 0 }; }
  const n = x => Number.isFinite(x) ? x : 0; await q('update tests set state=$2, seen=now() where id=$1 and finished is null', [t.id, JSON.stringify({ q: Math.min(E.count - 1, Math.max(0, Math.floor(n(s.q)))), ans: answers(E, s.ans), used: Array.isArray(s.used) ? s.used.slice(0, E.count).map(x => x == null ? null : n(x)) : [], end: n(s.end), rev: s.rev ? 1 : 0, sol: s.sol ? 1 : 0, late: s.late ? 1 : 0, off: n(s.off), part: Array.isArray(s.part) ? s.part.slice(0, E.count).map(x => x == null ? null : n(x)) : [], away: n(s.away), at: n(s.at), rnd: s.rnd ? 1 : 0, left: n(s.left), tot: n(s.tot), t1: n(s.t1), skip: list(s.skip, E), list: list(s.list, E) })]); return { ok: 1 }; }));
api.post('/tests/:id/finish', h(async req => { let t = await mine(req); if (!known(t) && !t.finished) throw new Oops(410, 'The question engine has changed since you started. Please start a new test.');
  const E = Engine.exam(t.exam), sent = t.finished && !t.auto ? null : answers(E, req.body?.ans);
  if (!t.finished && Date.now() - new Date(t.seen) > LEAVE && count(sent) <= count(t.state?.ans)) { await closeLeft(req.user.id); t = await mine(req); }
  /* closed as left, but the student was only offline and answered more: those answers count */
  if (t.finished && !(t.auto && known(t) && !late(t) && count(sent) > count(t.ans))) return { attempt: att(t) };
  const over = late(t);                                                // too late: mark what was saved in time
  const r = over ? await complete(t, t.state?.ans || Array(E.count).fill(null), t.state?.used, 0, new Date(), false) : await complete(t, sent, req.body?.used, req.body?.off, new Date(), false); return { attempt: att(r || await mine(req)) }; }));
api.delete('/tests/:id', h(async req => { const t = await mine(req); await q('delete from tests where id=$1 and finished is null and v<$2', [t.id, Engine.OLDEST]); return { ok: 1 }; }));
api.get('/analysis/:exam', h(async req => { const E = examOf(req.params.exam); return { tests: (await q('select * from tests where user_id=$1 and exam=$2 and finished is not null order by finished', [req.user.id, E.id])).map(t => ({ ...att(t), topics: t.topics })) }; }));
/* one row for each student, in leaderboard order. Students who have only started a test come last */
const ranks = async E => { await closeLeft(); const by = new Map(); for (const t of await q('select t.*, u.name from tests t join users u on u.id=t.user_id where t.exam=$1 and (t.finished is not null or t.state is not null) order by t.finished', [E.id])) { const v = by.get(t.user_id) || { user_id: t.user_id, name: t.name, l: [] }; if (t.finished) v.l.push(att(t)); by.set(t.user_id, v); }
  return [...by.values()].map(v => ({ user_id: v.user_id, name: v.name, ...Analysis.stats(E, v.l) })).sort(Analysis.order); };
/* other students see only the order and the last score */
api.get('/board/:exam', h(async req => ({ board: (await ranks(examOf(req.params.exam))).slice(0, 1000).map(x => ({ name: shortName(x.name), z: x.n ? x.z : null, me: x.user_id === req.user?.id })) }), 1));

/* admin: read only. An account becomes an admin only in the database: update users set admin=true where email='...' */
const adm = fn => h(async (req, res) => { if (!req.user.admin) throw new Oops(404, 'Not found.'); return fn(req, res); });
const uuid = s => { if (!/^[0-9a-f-]{36}$/.test(s)) throw new Oops(404, 'That record was not found.'); return s; };
const given = t => t && t.state ? { mode: t.mode, level: t.level, started: +new Date(t.started), n: (t.state.ans || []).filter(x => x != null).length } : null;
api.get('/admin/students', adm(async req => { await closeLeft(); const E = examOf(req.query.exam), l = await q('select u.id, u.name, u.email, u.dob, u.edu, u.created, e.at reg from users u left join enrolments e on e.user_id=u.id and e.exam=$1 order by lower(u.name), u.created', [E.id]), by = {}, open = {};
  for (const t of await q('select * from tests where exam=$1 and finished is not null order by finished', [E.id])) (by[t.user_id] ||= []).push(t);
  for (const t of await q('select user_id, mode, level, started, state from tests where exam=$1 and finished is null', [E.id])) open[t.user_id] = given(t);
  return { students: l.map(u => { const a = by[u.id] || [], z = a.at(-1); return { id: u.id, name: u.name, email: u.email, dob: u.dob, edu: u.edu, joined: +new Date(u.created), reg: !!u.reg, tests: a.length, all: Analysis.stats(E, a.map(att)), best: a.length ? Math.max(...a.map(t => t.score)) : null, last: z ? z.score : null, at: z ? +new Date(z.finished) : null, run: open[u.id] || null }; }) }; }));
api.get('/admin/students/:id', adm(async req => { const E = examOf(req.query.exam), u = (await q('select * from users where id=$1', [uuid(req.params.id)]))[0]; if (!u) throw new Oops(404, 'That student was not found.');
  const b = (await ranks(E)).filter(x => x.n), l = await q('select * from tests where user_id=$1 and exam=$2 order by finished', [u.id, E.id]), i = b.findIndex(x => x.user_id === u.id);
  return { student: { id: u.id, name: u.name, email: u.email, dob: u.dob, edu: u.edu, joined: +new Date(u.created), reg: await regs(u) }, tests: l.filter(t => t.finished).map(t => ({ ...att(t), topics: t.topics })), run: given(l.find(t => !t.finished)), rank: i < 0 ? null : { i: i + 1, n: b.length } }; }));
api.get('/admin/tests/:id', adm(async req => { const t = (await q('select * from tests where id=$1 and finished is not null', [uuid(req.params.id)]))[0]; if (!t) throw new Oops(404, 'That test was not found.'); return { paper: sheet(t), ans: t.ans, lang: t.lang }; }));
api.use((_, res) => res.status(404).json({ error: 'Not found.' }));
const port = process.env.PORT || 3000;
/* tests finished before topics were recorded: worked out from their papers while this engine can still rebuild them */
const fillTopics = async () => { for (const t of await q('select * from tests where finished is not null and topics is null and v>=$1', [Engine.OLDEST])) { const E = Engine.exam(t.exam); if (E) await q('update tests set topics=$2 where id=$1', [t.id, JSON.stringify(E.topics(paperOf(t), t.ans))]); } };
connect().then(fillTopics).then(() => app.listen(port, () => console.log('PracticeExams is running on http://localhost:' + port))).catch(e => { console.error(e); process.exit(1); });
