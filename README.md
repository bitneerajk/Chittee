# PracticeExams

Practice tests for entrance and competitive exams. Students log in, choose an exam from the list and take tests. The question engine builds a new paper for every test. The first exam is Sainik School Class 9 (AISSEE).

## Try it on your computer
You need Node.js 20 or later.

    npm install
    npm start

Open http://localhost:3000. Data is kept in the `data` folder until you connect PostgreSQL.

## Put it online (Neon and Render)
1. Neon: create a project and copy its connection string.
2. GitHub: push this folder to a new repository. `.gitignore` already leaves out `node_modules` and `data`.
3. Render: choose New, then Blueprint, and pick the repository. Render reads `render.yaml`.
4. When Render asks for `DATABASE_URL`, paste the Neon connection string.
5. Open the Render address. The tables are created on the first start.

## Files
- `public/exams.js`: the list of exams that students see.
- `public/engine.js`: builds papers. Mathematics and Intelligence are calculated from templates.
- `public/topics.js`: Science and Social Science facts, one block for each syllabus topic. Add lines for more variety.
- `public/class6.js`: the Class 6 exam: Mathematics and Intelligence templates and the syllabus. `public/gk6.js` has its General Knowledge and `public/eng6.js` its English.
- `public/more9.js`: more question styles and facts for Class 9.
- `public/facts.js`: English lists and some reasoning lists.
- `public/app.js`, `public/index.html`: the pages.
- `public/analysis.js`: the advice on the Analytics and result pages. Its rules are plain `if` lines, easy to change.
- `public/store.js`: connects the pages to the server.
- `server.js`: accounts, tests, marking, leaderboard.
- `test-engine.js`: run `npm test` after every change to the engine or the facts.

## Who sees which exam
Students give a date of birth and the highest class passed when they create an account. Older accounts are asked at the next visit. An exam's `who` in `public/exams.js` says which students it is for, for example `who: { born: ['2012-04-01', '2014-03-31'], edu: [7, null] }`. Leave `who` out for an exam that is open to everyone. The dates change every year. The server checks the same rule when a student registers. Exams a student has already registered for stay open, and admins see every exam.

## Engine versions
Each test stores the version of the engine that built it. Version 3 added the question styles and facts in `public/more9.js` to Class 9. Papers of version 2 are still built exactly as before, so old tests can be reviewed.

## Opening the higher levels
Beginner is open to everyone. A higher level opens when each of the student's last 3 Exam mode tests of that exam scored above 95%, in no more than that level's time. The rule is `levels`, `NEED` and `ABOVE` in `public/analysis.js`, and the server checks it when a test starts. It always looks at the latest 3 tests, so a level can close again. Learn mode tests are not counted.

## Moving between sections
The student picks the first section and can change section at any time. Every section continues from its first question that is not done. A question left open keeps the time already used on it (`part` in `app.js`), so leaving and coming back never gives extra time.

## Skipped questions
When every question has been seen and exam time is left, the questions without an answer come back in a review round (`review2` in `app.js`). It has one clock, which is all the time left, and the student can move between the questions. What is still unanswered when time runs out counts as not attempted. In Learn mode only the questions skipped with "Skip for now" come back, because the others have shown their answers.

## Leaving a test
A test left for 10 minutes is marked as completed with the saved answers (`LEAVE` in `server.js`, `app.js` and `store.js`). While the page is open it reports in once a minute.

## Admin
An admin sees every student, their tests, answers and analysis, and can print a report for parents or download the list. It is read only. There is no button that makes an admin. Do it in the database, for an account that already exists: `update users set admin=true where email='...'`. Use `false` to take it away. Give it only to people who may see the children's data.

## Adding an exam
1. In `public/engine.js`, add it to `PAPERS`: an id, the total minutes, the sections (name, questions, marks per question) and a function that returns the questions in section order. Time per question is worked out from the marks. `pass` is the share needed in every section to pass a test. `levels` sets the minutes of each Exam mode level. Unused time is saved and starts when a later question's own time ends, so the whole test keeps its fixed length.
2. In `public/exams.js`, add an entry with the same id: name, dates, qualifying marks and what each section covers.
3. Run `npm test` and check a few papers.

Registration, results, ranks and the list pick it up by themselves. The site has no negative marking yet, so an exam that needs it also needs a change to `score` in `engine.js` and to the texts in `app.js`.

## Languages of the paper
A Class 6 paper can be built in English or Hindi. `public/lang/langs.js` is the list of languages. The paper is made in English and then translated sentence by sentence, so numbers, answers and marks are the same and a student can see the English text of a question. The Language section is not translated: Hindi has its own grammar questions in `public/lang/hi-language.js`. Letter puzzles (codes, dictionary order, letter series) keep English letters.

`open: false` in the list means that only admin accounts can choose the language, so that a teacher can check it first. Change it to `true` to open it to students. To correct a translation, change the text in `public/lang/hi.js`. The top of `langs.js` explains how to add another language. `npm test` fails if a sentence has no translation.

## What a Class 6 paper contains
Sections, topics and marks follow the AISSEE-2027 information bulletin (4.4.3 and Appendix II). A passage and 22 of the other 24 Language topics; two different questions from each of the 25 Mathematics topics, at most 10 one-step and at least 12 level 3; 25 Intelligence questions from all 7 topics; and all 22 General Knowledge topics. The topic on awards in `gk6.js` names recent winners, so check it every year.

## What a Class 9 paper contains
The syllabus tables are near the end of `engine.js`. Each paper has at least one question from all 34 Mathematics topics, 7 Intelligence topics, 25 Science topics and 23 Social Science topics. English has a passage and 22 of the other 31 topics. `npm test` fails if a topic is missed, if more than 7 of the 50 Mathematics questions are one-step questions, if fewer than 16 are level 3, or if fewer than 26 of the 50 Science and Social Science questions go beyond simple recall.

## Changing the engine
A test is stored as a seed, and the engine rebuilds the same paper from it. If a change alters existing papers, raise `VERSION` in `engine.js`. Old scores stay, but the questions of old tests can no longer be shown. This includes adding lines to `facts.js`, `topics.js`, `gk6.js` or `eng6.js`.

## Before you open it to students
- Have a teacher check `topics.js`, `facts.js` and a few generated papers.
- Check the exam pattern and date against the NTA information bulletin.
- Add password reset by email. It needs an email service and is not included.
- Students are under 18. Sign-up only asks for a tick that a parent agrees. Get advice on India's data protection rules (DPDP Act) and publish a privacy policy.
- The price is `fee` in `exams.js`, for display only. Payment needs a gateway, checked in the `/enrol` route of `server.js`.
