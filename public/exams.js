/* The list of exams students choose from.
   To add an exam: 1) add its sections and paper builder to PAPERS in engine.js, 2) add an entry here with the same id.
   who: which students see the exam. born: [earliest, latest] date of birth, edu: [lowest, highest] class or degree passed (a number from EDU).
   null means no limit on that side. An exam without "who" is shown to everyone. Update the dates every year. */
(function (root) {
const LIST = [
  { id: 'sainik-6', name: 'Sainik School Class 6', full: 'All India Sainik Schools Entrance Examination (AISSEE), Class VI', group: 'School entrance', by: 'National Testing Agency, for the Sainik Schools Society', fee: 0,
    who: { born: ['2015-04-01', '2017-03-31'], edu: [4, null] },
    date: [2027, 1, 31], when: 'Sunday 31 January 2027, 2 pm to 4:30 pm',
    about: [['How it is held', 'Pen and paper, on an OMR sheet, in English, Hindi or one of 11 other Indian languages. The tests here are in English.'], ['Wrong answer', 'No marks lost'], ['Real qualifying marks', '25% in every section and 40% overall. SC and ST candidates have no minimum in the 33 existing Sainik Schools, but it applies to everyone in approved New Sainik Schools.'], ['Who takes it', 'Boys and girls aged 10 to 12 on 31 March 2027 (born 1 April 2015 to 31 March 2017)'], ['What follows', 'Merit list, e-counselling and a medical examination'], ['Clock', 'The real exam has one clock of 2 hours 30 minutes. Here each question has its own timer, to train you to keep pace.']],
    checked: 'Checked in December 2026 against the', site: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/202611031403322790.pdf', siteName: 'NTA information bulletin, AISSEE-2027' },
  { id: 'sainik-9', name: 'Sainik School Class 9', full: 'All India Sainik Schools Entrance Examination (AISSEE), Class IX', group: 'School entrance', by: 'National Testing Agency, for the Sainik Schools Society', fee: 0,
    who: { born: ['2012-04-01', '2014-03-31'], edu: [7, null] },
    date: [2027, 1, 31], when: 'Sunday 31 January 2027, 2 pm to 5 pm',
    about: [['How it is held', 'Pen and paper, on an OMR sheet, in English'], ['Wrong answer', 'No marks lost'], ['Real qualifying marks', '25% in every section and 40% overall. SC and ST candidates have no minimum in the 33 existing Sainik Schools, but it applies to everyone in approved New Sainik Schools.'], ['Who takes it', 'Boys and girls aged 13 to 15 on 31 March 2027 (born 1 April 2012 to 31 March 2014) who pass Class 8. Seats for girls depend on vacancies.'], ['What follows', 'Merit list, e-counselling and a medical examination'], ['Clock', 'The real exam has one 3-hour clock. Here each question has its own timer, to train you to keep pace.']],
    checked: 'Checked in December 2026 against the', site: 'https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/202611031403322790.pdf', siteName: 'NTA information bulletin, AISSEE-2027' }
];
/* the highest class or degree a student has passed */
const EDU = [[0, 'Not yet passed Class 1'], ...Array.from({ length: 12 }, (_, i) => [i + 1, `Class ${i + 1}`]), [15, 'Graduate'], [17, 'Postgraduate or higher']];
const eduName = n => (EDU.find(e => e[0] === n) || [])[1] || '';
const done = p => !!p.dob && p.edu != null;
const within = (v, r) => !r || ((r[0] == null || v >= r[0]) && (r[1] == null || v <= r[1]));
const fits = (x, p) => !x.who || (done(p) && within(p.dob, x.who.born) && within(p.edu, x.who.edu));
/* what is wrong with the two details, or null */
const check = p => { const d = String(p.dob || ''), t = new Date(d + 'T00:00:00Z'), y = new Date().getUTCFullYear(); if (!/^\d{4}-\d\d-\d\d$/.test(d) || isNaN(t) || t.toISOString().slice(0, 10) !== d) return "Enter the student's date of birth."; if (+d.slice(0, 4) < y - 90 || +d.slice(0, 4) > y - 3) return 'Check the year in the date of birth.'; return EDU.some(e => e[0] === p.edu) ? null : 'Choose the highest class passed.'; };
const api = { LIST, EDU, eduName, done, fits, check };
if (typeof module === 'object' && module.exports) module.exports = api; else { root.Exams = LIST; root.Who = api; }
})(this);
