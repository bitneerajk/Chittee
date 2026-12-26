/* PracticeExams server: accounts, tests, marking and leaderboard.
   DATABASE_URL set  -> PostgreSQL (Neon, Render, any)
   DATABASE_URL empty -> a local database in ./data, for trying it on your own computer */
const express = require('express'), crypto = require('crypto'), path = require('path'), { promisify } = require('util');
const Engine = require('./public/engine.js');
const scrypt = promisify(crypto.scrypt), PROD = process.env.NODE_ENV === 'production', DAY = 864e5;
const late = t => t.mode === 'exam' && Date.now() - new Date(t.started) > (Engine.exam(t.exam).time(t.level) + 5) * 60000;   // an exam closes 5 minutes after its full time

const SCHEMA = `
create table if not exists users(id uuid primary key, name text not null, email text not null unique, pw text not null, parent_ok timestamptz not null, created timestamptz not null default now());
alter table users add column if not exists admin boolean not null default false;
create table if not exists sessions(token text primary key, user_id uuid not null references users(id) on delete cascade, expires timestamptz not null);
create table if not exists enrolments(user_id uuid not null references users(id) on delete cascade, exam text not null, at timestamptz not null default now(), primary key(user_id, exam));
create table if not exists tests(id uuid primary key, user_id uuid not null references users(id) on delete cascade, exam text not null default 'sainik-9', mode text not null, seed bigint not null, v int not null, started timestamptz not null default now(), state jsonb, finished timestamptz, cw jsonb, score int, secs int, ans jsonb);
alter table tests add column if not exists exam text not null default 'sainik-9';
alter table tests add column if not exists total int;
alter table tests add column if not exists topics jsonb;
alter table tests add column if not exists level text;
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
const whole = (E, t, used, off) => { const gone = (Date.now() - new Date(t.started)) / 1000; return t.mode === 'exam' ? Math.round(Math.min(E.time(t.level) * 60, Math.max(used, gone))) : Math.round(Math.max(used, gone - Math.max(0, Number(off) || 0) / 1000)); };
const att = t => ({ id: t.id, exam: t.exam, mode: t.mode, level: t.level, d: +new Date(t.finished), cw: t.cw, s: t.score, t: t.total ?? Math.max(t.secs, Math.round((new Date(t.finished) - new Date(t.started)) / 1000)) });
const open1 = t => ({ ...(t.state || {}), id: t.id, exam: t.exam, mode: t.mode, level: t.level, t0: +new Date(t.started) });
const regs = async u => Object.fromEntries((await q('select exam, at from enrolments where user_id=$1', [u.id])).map(r => [r.exam, +new Date(r.at)]));
const examOf = id => { const E = Engine.exam(String(id || '')); if (!E) throw new Oops(404, 'That exam was not found.'); return E; };
const profile = async u => { const l = await q('select * from tests where user_id=$1 order by coalesce(finished, now()), started', [u.id]), o = l.find(t => !t.finished); return { name: u.name, admin: u.admin || undefined, reg: await regs(u), att: l.filter(t => t.finished).map(att), run: o && o.state ? open1(o) : null }; };
/* in Exam mode the answers and solutions stay on the server until the test is finished */
const sheet = t => { if (t.v !== Engine.VERSION) return null; const p = Engine.exam(t.exam).paper(Number(t.seed)); return t.mode === 'exam' && !t.finished ? p.map(({ a, steps, ...x }) => x) : p; };
const answers = (E, a) => { if (!Array.isArray(a) || a.length !== E.count || a.some(x => x !== null && ![0, 1, 2, 3].includes(x))) throw new Oops(400, 'The answers could not be read.'); return a; };
const secs = (E, u, l) => Math.round(Math.min(E.time(l) * 60, (Array.isArray(u) ? u.slice(0, E.count) : []).reduce((a, x) => a + Math.max(0, Number(x) || 0), 0)));   // saved time moves between questions, so only the whole test has a limit
const mine = async req => { if (!/^[0-9a-f-]{36}$/.test(req.params.id)) throw new Oops(404, 'That test was not found.'); const t = (await q('select * from tests where id=$1 and user_id=$2', [req.params.id, req.user.id]))[0]; if (!t) throw new Oops(404, 'That test was not found.'); return t; };

api.get('/me', h(async req => ({ me: req.user ? await profile(req.user) : null }), 1));
api.post('/signup', h(async (req, res) => { const b = req.body || {}, name = String(b.name || '').trim().slice(0, 40), email = String(b.email || '').trim().toLowerCase(), pw = String(b.password || ''); limit('new' + req.ip, 20);
  if (!name) throw new Oops(400, "Enter the student's name."); if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 120) throw new Oops(400, 'Enter a valid email address.'); if (pw.length < 8 || pw.length > 100) throw new Oops(400, 'Use a password of 8 to 100 characters.'); if (b.parent !== true) throw new Oops(400, 'A parent or guardian must agree before you create an account.');
  const id = crypto.randomUUID(), r = await q('insert into users(id,name,email,pw,parent_ok) values($1,$2,$3,$4,now()) on conflict(email) do nothing returning *', [id, name, email, await hash(pw)]); if (!r.length) throw new Oops(409, 'An account with this email already exists. Sign in instead.');
  await newSession(res, id); return { me: await profile(r[0]) }; }, 1));
api.post('/signin', h(async (req, res) => { const email = String(req.body?.email || '').trim().toLowerCase(), pw = String(req.body?.password || '').slice(0, 100); limit('in' + req.ip, 40); limit('in' + req.ip + email, 10);
  const u = (await q('select * from users where email=$1', [email]))[0]; if (!(await same(pw, u ? u.pw : await DUMMY)) || !u) throw new Oops(401, 'The email or password is not correct.'); await newSession(res, u.id); return { me: await profile(u) }; }, 1));
api.post('/signout', h(async (req, res) => { const t = cookie(req); if (t) await q('delete from sessions where token=$1', [sha(t)]); setCookie(res, '', 0); return { ok: 1 }; }, 1));
api.post('/remove', h(async (req, res) => { limit('rm' + req.user.id, 10); if (!(await same(String(req.body?.password || '').slice(0, 100), req.user.pw))) throw new Oops(403, 'The password is not correct.'); await q('delete from users where id=$1', [req.user.id]); setCookie(res, '', 0); return { ok: 1 }; }));
api.post('/enrol', h(async req => { const E = examOf(req.body?.exam); await q('insert into enrolments(user_id,exam) values($1,$2) on conflict do nothing', [req.user.id, E.id]); return { reg: await regs(req.user) }; }));   // a payment check would go here
api.post('/tests', h(async req => { const E = examOf(req.body?.exam); if (!(await regs(req.user))[E.id]) throw new Oops(403, 'Register for the exam first.'); const mode = req.body?.mode === 'exam' ? 'exam' : 'learn', level = mode === 'exam' ? (E.levels.find(l => l.id === req.body?.level) || E.levels[0]).id : null;
  await q('delete from tests where user_id=$1 and finished is null and state is null', [req.user.id]);
  if ((await q('select 1 from tests where user_id=$1 and finished is null', [req.user.id])).length) throw new Oops(409, 'You already have a test in progress. Reload the page to resume it.');
  const t = (await q('insert into tests(id,user_id,exam,mode,seed,v,level) values($1,$2,$3,$4,$5,$6,$7) returning *', [crypto.randomUUID(), req.user.id, E.id, mode, crypto.randomBytes(4).readUInt32BE(), Engine.VERSION, level]))[0]; return { run: open1(t), paper: sheet(t) }; }));
api.get('/tests/:id', h(async req => { const t = await mine(req); return { paper: sheet(t), ans: t.ans }; }));
api.put('/tests/:id', h(async req => { const t = await mine(req), s = req.body?.state || {}, E = Engine.exam(t.exam); if (t.finished || late(t)) return { ok: 0 };
  const n = x => Number.isFinite(x) ? x : 0; await q('update tests set state=$2 where id=$1 and finished is null', [t.id, JSON.stringify({ q: Math.min(E.count - 1, Math.max(0, Math.floor(n(s.q)))), ans: answers(E, s.ans), used: Array.isArray(s.used) ? s.used.slice(0, E.count).map(x => x == null ? null : n(x)) : [], end: n(s.end), rev: s.rev ? 1 : 0, sol: s.sol ? 1 : 0, late: s.late ? 1 : 0, off: n(s.off), away: n(s.away), at: n(s.at) })]); return { ok: 1 }; }));
api.post('/tests/:id/finish', h(async req => { const t = await mine(req); if (t.finished) return { attempt: att(t) }; if (t.v !== Engine.VERSION) throw new Oops(410, 'The question engine has changed since you started. Please start a new test.');
  const E = Engine.exam(t.exam), over = late(t);                      // too late: mark what was saved in time
  const a = over ? (t.state?.ans || Array(E.count).fill(null)) : answers(E, req.body?.ans), p = E.paper(Number(t.seed)), cw = E.mark(p, a);
  const each = over ? t.state?.used : req.body?.used, used = secs(E, each, t.level);
  const r = await q('update tests set finished=now(), cw=$2, score=$3, secs=$4, ans=$5, total=$6, topics=$7, state=null where id=$1 and finished is null returning *', [t.id, JSON.stringify(cw), E.score(cw), used, JSON.stringify(a), whole(E, t, used, req.body?.off), JSON.stringify(E.topics(p, a, Array.isArray(each) ? each : null))]); return { attempt: att(r[0] || await mine(req)) }; }));
api.delete('/tests/:id', h(async req => { const t = await mine(req); await q('delete from tests where id=$1 and finished is null and v<>$2', [t.id, Engine.VERSION]); return { ok: 1 }; }));
api.get('/analysis/:exam', h(async req => { const E = examOf(req.params.exam); return { tests: (await q('select * from tests where user_id=$1 and exam=$2 and finished is not null order by finished', [req.user.id, E.id])).map(t => ({ ...att(t), topics: t.topics })) }; }));
/* each student's best finished test in any mode; students who have only started a test come last, without a score */
const ranks = E => q(`select b.*, u.name from (select distinct on (user_id) user_id, mode, level, score, ${TOTAL} secs from tests where exam=$1 and (finished is not null or state is not null) order by user_id, score desc nulls last, ${TOTAL}) b join users u on u.id=b.user_id order by score desc nulls last, secs limit 1000`, [E.id]);
api.get('/board/:exam', h(async req => ({ board: (await ranks(examOf(req.params.exam))).map(x => ({ name: shortName(x.name), s: x.score, t: x.secs, m: x.mode, l: x.level, me: x.user_id === req.user?.id })) }), 1));

/* admin: read only. An account becomes an admin only in the database: update users set admin=true where email='...' */
const adm = fn => h(async (req, res) => { if (!req.user.admin) throw new Oops(404, 'Not found.'); return fn(req, res); });
const uuid = s => { if (!/^[0-9a-f-]{36}$/.test(s)) throw new Oops(404, 'That record was not found.'); return s; };
const given = t => t && t.state ? { mode: t.mode, level: t.level, started: +new Date(t.started), n: (t.state.ans || []).filter(x => x != null).length } : null;
api.get('/admin/students', adm(async req => { const E = examOf(req.query.exam), l = await q('select u.id, u.name, u.email, u.created, e.at reg from users u left join enrolments e on e.user_id=u.id and e.exam=$1 order by lower(u.name), u.created', [E.id]), by = {}, open = {};
  for (const t of await q('select user_id, score, finished from tests where exam=$1 and finished is not null order by finished', [E.id])) (by[t.user_id] ||= []).push(t);
  for (const t of await q('select user_id, mode, level, started, state from tests where exam=$1 and finished is null', [E.id])) open[t.user_id] = given(t);
  return { students: l.map(u => { const a = by[u.id] || [], z = a.at(-1); return { id: u.id, name: u.name, email: u.email, joined: +new Date(u.created), reg: !!u.reg, tests: a.length, best: a.length ? Math.max(...a.map(t => t.score)) : null, last: z ? z.score : null, at: z ? +new Date(z.finished) : null, run: open[u.id] || null }; }) }; }));
api.get('/admin/students/:id', adm(async req => { const E = examOf(req.query.exam), u = (await q('select * from users where id=$1', [uuid(req.params.id)]))[0]; if (!u) throw new Oops(404, 'That student was not found.');
  const l = await q('select * from tests where user_id=$1 and exam=$2 order by finished', [u.id, E.id]), b = (await ranks(E)).filter(x => x.score != null), i = b.findIndex(x => x.user_id === u.id);
  return { student: { id: u.id, name: u.name, email: u.email, joined: +new Date(u.created), reg: await regs(u) }, tests: l.filter(t => t.finished).map(t => ({ ...att(t), topics: t.topics })), run: given(l.find(t => !t.finished)), rank: i < 0 ? null : { i: i + 1, n: b.length } }; }));
api.get('/admin/tests/:id', adm(async req => { const t = (await q('select * from tests where id=$1 and finished is not null', [uuid(req.params.id)]))[0]; if (!t) throw new Oops(404, 'That test was not found.'); return { paper: sheet(t), ans: t.ans }; }));
api.use((_, res) => res.status(404).json({ error: 'Not found.' }));
const port = process.env.PORT || 3000;
/* tests finished before topics were recorded: worked out from their papers while this engine can still rebuild them */
const fillTopics = async () => { for (const t of await q('select * from tests where finished is not null and topics is null and v=$1', [Engine.VERSION])) { const E = Engine.exam(t.exam); if (E) await q('update tests set topics=$2 where id=$1', [t.id, JSON.stringify(E.topics(E.paper(Number(t.seed)), t.ans))]); } };
connect().then(fillTopics).then(() => app.listen(port, () => console.log('PracticeExams is running on http://localhost:' + port))).catch(e => { console.error(e); process.exit(1); });
