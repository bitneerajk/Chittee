/* The list of exams students choose from.
   To add an exam: 1) add its sections and paper builder to PAPERS in engine.js, 2) add an entry here with the same id. */
window.Exams = [
  { id: 'sainik-9', name: 'Sainik School Class 9', full: 'All India Sainik Schools Entrance Examination (AISSEE), Class IX', group: 'School entrance', by: 'National Testing Agency, for the Sainik Schools Society', fee: 0,
    date: [2027, 1, 31], when: 'Sunday 31 January 2027, 2 pm to 5 pm', pass: { section: .25, total: .4, note: 'For General and OBC candidates. Admission also depends on merit rank and seats.' },
    about: [['How it is held', 'Pen and paper, on an OMR sheet, in English'], ['Wrong answer', 'No marks lost'], ['Qualifying marks', 'General and OBC candidates: 25% in every section and 40% overall. SC and ST candidates have no minimum.'], ['Who takes it', 'Class 8 students aged 13 to 15'], ['What follows', 'Merit list, e-counselling and a medical examination'], ['Clock', 'The real exam has one 3-hour clock. Here each question has its own timer, to train you to keep pace.']],
    checked: 'Pattern checked December 2026. Confirm it in the current information bulletin at', site: 'https://exams.nta.nic.in/sainik-school-society', siteName: 'exams.nta.nic.in' }
];
