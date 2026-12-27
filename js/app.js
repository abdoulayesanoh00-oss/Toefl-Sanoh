/* Interface. Questions and marking are in bank.js, lessons in course.js, sound in audio.js. */
{
  const B = Bank;
  const C = Course;
  C.link();
  const KEY = 'toefl-sanoh.v1';
  const GOAL = 80;
  const TARGET = 5;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const embedded = window.self !== window.top;
  const n0 = (x) => x.toLocaleString('en-US');
  const plural = (n, w) => `${n0(n)} ${w}${n === 1 ? '' : 's'}`;
  const ITEMS = B.questions.length + B.sets.filter((s) => s.type === 'ctw').length * 10 + B.tasks.reduce((n, t) => n + (t.items?.length || 1), 0);

  /* ---------- Data ---------- */
  // stats[id] = [times seen, 1 if the last answer was wrong]; seen[id] = times a text or task was used
  const empty = () => ({ version: 1, stats: {}, seen: {}, history: [], run: null, lessons: {}, cards: {}, exam: '' });
  let d = empty();
  const usable = (x) => x && x.version === 1 && x.stats && Array.isArray(x.history);
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (usable(saved)) d = { ...empty(), ...saved };
  } catch { /* nothing saved, or storage unavailable */ }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { toast('Your progress cannot be saved on this device.'); }
  }
  const recordings = new Map(); // audio stays in memory only

  /* ---------- Small tools ---------- */
  const two = (n) => String(n).padStart(2, '0');
  function time(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(s / 3600);
    return `${h ? `${h}:` : ''}${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
  }
  const day = (t) => new Date(t).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  const bold = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(?=\S)(.+?)\*/g, '<i>$1</i>');
  const bar = (pc, plain) => `<div class="bar ${plain ? 'plain' : ''}"><i style="width:${pc}%"></i></div>`;
  let toastTimer;
  function toast(text) {
    $('toast').textContent = text;
    $('toast').hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, 4000);
  }
  const dialog = $('dialog');
  function ask(title, body, buttons) {
    dialog.innerHTML = `<h2 id="dialog-title">${esc(title)}</h2>${body}<div class="row">${buttons.map(([t, , c], i) => `<button class="btn ${c || ''}" data-i="${i}">${esc(t)}</button>`).join('')}</div>`;
    dialog.querySelectorAll('[data-i]').forEach((b) => { b.onclick = () => { dialog.close(); buttons[b.dataset.i][1]?.(); }; });
    dialog.showModal();
  }
  const head = (html) => { $('head').innerHTML = `<div>${html}</div>`; };
  const localDate = (s) => { const [y, m, j] = s.split('-').map(Number); return new Date(y, m - 1, j).getTime(); };
  const seenMap = () => ({ ...d.seen, ...Object.fromEntries(Object.entries(d.stats).map(([id, x]) => [id, x[0]])) });

  /* ---------- Level ---------- */
  const AREAS = { reading: 'Reading', listening: 'Listening', writing: 'Writing', speaking: 'Speaking', grammar: 'Grammar', vocab: 'Vocabulary' };
  function level(area) {
    let right = 0;
    let of = 0;
    for (const h of d.history) {
      for (const [tag, [r, o]] of Object.entries(h.tags)) if (tag.startsWith(`${area}:`)) { right += r; of += o; }
      if (of >= 60) break;
    }
    return of ? { of, pc: Math.round((right / of) * 100) } : null;
  }
  const mistakes = () => Object.keys(d.stats).filter((id) => d.stats[id][1] && B.byId.has(id));
  const track = (id) => (d.lessons[id] ??= {});
  function state(c) {
    const x = d.lessons[c.id] || {};
    return { ...x, mastered: Boolean(x.read) && x.recall >= GOAL && x.quiz >= GOAL };
  }
  const nextLesson = () => C.lessons.find((c) => !state(c).mastered);

  /* ---------- Screens ---------- */
  let screen = 'home';
  let part = 'T';
  let search = '';
  const TASKS = [['ctw', 'Complete the Words', 'Reading'], ['daily', 'Read in Daily Life', 'Reading'], ['passage', 'Academic Passage', 'Reading'], ['cr', 'Choose a Response', 'Listening'], ['conv', 'Conversations', 'Listening'], ['ann', 'Announcements', 'Listening'], ['talk', 'Academic Talks', 'Listening'], ['build', 'Build a Sentence', 'Writing'], ['email', 'Write an Email', 'Writing'], ['discussion', 'Academic Discussion', 'Writing'], ['repeat', 'Listen and Repeat', 'Speaking'], ['interview', 'Take an Interview', 'Speaking']];
  const screens = {
    home() {
      const done = C.lessons.filter((c) => state(c).mastered).length;
      const left = C.lessons.length - done;
      const c = nextLesson();
      const due = dueCards().length;
      const days = d.exam ? Math.ceil((localDate(d.exam) - Date.now()) / 864e5) : null;
      head(`<h1>TOEFL Sanoh</h1><p class="soft" style="margin-top:8px">${done} of ${C.lessons.length} lessons mastered. Target: C1, band ${TARGET} or higher in every section.</p><div class="progress"><i style="width:${(done / C.lessons.length) * 100}%"></i></div>`);
      const pace = () => {
        const w = Math.ceil(left / Math.max(1, (days * 0.75) / 7));
        return w > 14 ? `${Math.ceil(left / Math.max(1, days * 0.75))} lessons a day` : plural(w, 'lesson') + ' a week';
      };
      return `${resumeBox()}
        ${c ? `<section><p class="soft">${state(c).read ? 'Continue' : 'Next lesson'}: ${C.PARTS[c.part]}</p><h2>${esc(c.title)}</h2><p>${c.minutes} min to read, then recall and quiz.</p><div class="row" style="margin-top:14px"><button class="btn" data-lesson="${c.id}">${state(c).read ? 'Continue' : 'Read the lesson'}</button>${due ? `<button class="btn light" data-go="cards">Review ${plural(due, 'card')}</button>` : ''}</div></section>` : '<section class="box"><h3>Every lesson is mastered</h3><p>Keep your level with mock tests and flashcards.</p></section>'}
        <section><h2>Progress</h2>${Object.entries(C.PARTS).map(([k, name]) => {
          const l = C.lessons.filter((x) => x.part === k);
          const m = l.filter((x) => state(x).mastered).length;
          return `<button class="item open" data-part="${k}"><span><span>${name}</span><b>${m} of ${l.length}</b></span><span class="bar plain"><i style="width:${(m / l.length) * 100}%"></i></span></button>`;
        }).join('')}</section>
        <section class="form"><h2 style="margin:0">My calendar</h2><label>Date of my test<input id="c-date" type="date" value="${esc(d.exam)}"></label>
          <p>${days === null ? 'Enter a date to see the pace you need.' : days <= 0 ? 'This date has passed. Enter your next test date.' : left ? `${plural(days, 'day')} left. To finish ${plural(left, 'lesson')} and keep a quarter of the time for mock tests, aim for ${pace()}.` : `${plural(days, 'day')} left for mock tests and review.`}</p></section>
        <section class="prose"><h2 style="margin:0">The method</h2><p><b>Read</b> the lesson, <b>recall</b> it from memory, then take the <b>quiz</b>. A lesson is mastered at ${GOAL}% in both. Cards keep the words alive, and mock tests measure your level.</p><div class="row"><button class="btn light" data-go="about">About and backup</button></div></section>`;
    },
    lessons() {
      head(`<h1>Lessons</h1><p class="soft" style="margin-top:8px">${C.lessons.length} lessons, from the test format to C1 grammar and vocabulary</p>`);
      return `<section class="form"><label>Section<select id="k-part">${Object.entries(C.PARTS).map(([k, v]) => `<option value="${k}"${k === part ? ' selected' : ''}>${v}</option>`).join('')}</select></label>
        <label>Search all lessons<input id="k-search" type="search" placeholder="Example: conditionals" value="${esc(search)}"></label></section><section id="k-list">${lessonList()}</section>`;
    },
    lesson: lessonScreen,
    cards: cardScreen,
    tests() {
      head(`<h1>Tests</h1><p class="soft" style="margin-top:8px">${n0(ITEMS)} items in the 2026 format</p>`);
      const m = mistakes().length;
      return `${resumeBox()}<section><h2>Mock tests</h2><div class="tiles">
          <article class="tile"><div><h3>Full mock test</h3><p class="soft">Reading, Listening, Writing, Speaking. About 1 hour 15 minutes. Reading and Listening adapt to your level.</p></div><div class="row"><button class="btn" data-mock="full">Start the full test</button></div></article>
          <article class="tile"><div><h3>One section</h3><p class="soft">Reading 24 min, Listening up to 20 min, Writing 23 min, Speaking about 8 min.</p></div><div class="row">${['Reading', 'Listening', 'Writing', 'Speaking'].map((s) => `<button class="btn light" data-mock="${s}">${s}</button>`).join('')}</div></article></div></section>
        <section><h2>Practice by task</h2><p class="soft" style="margin-bottom:12px">With immediate correction. Recordings can be replayed.</p><div class="tasks">${TASKS.map(([k, t, s]) => `<button data-task="${k}">${t}<small>${s}</small></button>`).join('')}</div></section>
        <section class="box"><h3>Review my mistakes</h3><p>${m ? `${plural(m, 'question')} to work on. A right answer removes it from the list.` : 'No mistakes to review yet.'}</p><div class="row"><button class="btn" data-do="mistakes"${m ? '' : ' disabled'}>Review ${Math.min(m, 20) || ''}</button></div></section>`;
    },
    results() {
      head('<h1>Results</h1>');
      if (!d.history.length) return '<section class="box"><p>Your scores will appear here after your first quiz or test.</p><div class="row"><button class="btn" data-go="tests">Choose a test</button></div></section>';
      const mocks = d.history.filter((h) => h.bands);
      return `${mocks.length ? `<section><h2>Latest estimated bands</h2>${['Reading', 'Listening', 'Writing', 'Speaking'].map((s) => { const h = mocks.find((x) => x.bands[s]); return h ? `<div class="item"><div><span>${s} <span class="soft">${day(h.end)}</span></span><b>${h.bands[s].toFixed(1)}</b></div>${bar((h.bands[s] / 6) * 100, true)}</div>` : ''; }).join('')}<p class="soft">C1 starts at band 5. These are estimates, not official scores.</p></section>` : ''}
        <section><h2>Accuracy by skill</h2><p class="soft">Your recent answers. The line marks ${GOAL}%.</p>${Object.entries(AREAS).map(([k, v]) => { const l = level(k); return l ? `<div class="item"><div><span>${v}</span><b>${l.pc}%</b></div>${bar(l.pc)}</div>` : ''; }).join('')}</section>
        <section><h2>Sessions</h2><ul class="list">${d.history.map((h, i) => `<li><button class="entry" data-result="${i}"><span>${esc(h.title)}<small>${day(h.end)}, ${time(h.time)}</small></span><b>${h.overall ? h.overall.toFixed(1) : `${h.pc}%`}</b></button></li>`).join('')}</ul></section>`;
    },
    about() {
      head('<h1>About</h1>');
      const c = (t) => B.sets.filter((s) => s.type === t).length;
      return `<section class="prose"><h2>What is inside</h2>
          <p>${C.lessons.length} lessons, ${n0(B.words.length)} words with examples, and ${n0(B.questions.length)} questions, plus ${c('ctw')} Complete the Words paragraphs, ${c('daily')} daily life texts, ${c('passage')} academic passages, ${c('cr') + c('conv') + c('ann') + c('talk')} recordings and ${B.tasks.length} Writing and Speaking tasks.</p>
          <p>All texts are original. They were written with AI, following the public description of the 2026 test, and have not been reviewed by an examiner. Before your test, also take the free official practice tests on the ETS website.</p></section>
        <section class="prose"><h2>Mock tests and estimated bands</h2><p>Mock tests follow the shape of the official full-length practice test: 40 Reading and 34 Listening items. The real test can have up to 50 and 47, because it includes items that do not count. The time per Reading item is the same.</p><p>The official test weights each question statistically, and ETS does not publish a conversion table. The bands shown here are rough estimates. In Writing and Speaking, they depend on the score that you give yourself, so be strict.</p></section>
        <section class="prose"><h2>Recordings</h2><p>Your phone reads the listening texts with its own voices. For better quality on iPhone, open Settings, Accessibility, Read &amp; Speak (or Spoken Content), Voices, English, and download an enhanced voice. Your spoken answers stay on this device, and disappear when you close the app.</p></section>
        <section class="prose"><h2>My data</h2><p>Your progress stays on this device. Deleting the icon from the home screen may erase it, so export a backup from time to time.</p>
          <div class="row">${embedded ? '' : '<button class="btn light" data-do="export">Export</button>'}<button class="btn light" data-do="import">Restore</button><button class="btn danger" data-do="erase">Erase everything</button></div><input id="file" type="file" accept=".json,application/json" hidden></section>
        <p class="soft">Independent app, not affiliated with or endorsed by ETS. TOEFL and TOEFL iBT are registered trademarks of ETS.</p>`;
    },
    run: runScreen,
    grade: gradeScreen,
  };
  const resumeBox = () => (d.run ? `<section class="box"><h3>In progress: ${esc(d.run.title)}</h3><p>${d.run.grading ? 'Only your own evaluation is missing.' : phaseNow().limit && phaseNow().start ? 'The clock is still running.' : 'You can continue where you stopped.'}</p><div class="row"><button class="btn" data-do="resume">Resume</button><button class="btn light" data-do="abandon">Abandon</button></div></section>` : '');

  function go(s) {
    if (screen === 'run' && s !== 'run') { Sound.stop(); clearInterval(speakTimer); Sound.close(); stage = ''; save(); }
    screen = s;
    const full = s === 'run' || s === 'grade';
    document.body.classList.toggle('run', full);
    $('tabs').hidden = full;
    $('view').innerHTML = screens[s]();
    const tab = { lesson: 'lessons', about: 'home' }[s] || s;
    document.querySelectorAll('#tabs [data-go]').forEach((b) => (b.dataset.go === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
    if (s === 'run') afterRender();
    window.scrollTo(0, 0);
  }

  /* ---------- Lessons ---------- */
  let lesson = null;
  let step = 'read';
  function lessonList() {
    const q = C.plain(search.trim());
    const text = (c) => C.plain([c.title, ...c.blocks.map((b) => b.text), ...c.words.map((w) => `${w.word} ${w.definition}`)].join(' ').replace(/\*/g, ''));
    const list = C.lessons.filter((c) => (q ? text(c).includes(q) : c.part === part));
    if (!list.length) return '<p class="soft">No lesson contains these words.</p>';
    return `<ul class="list">${list.map((c) => {
      const s = state(c);
      const detail = s.mastered ? 'Mastered' : [s.read ? 'Read' : `${c.minutes} min to read`, s.recall !== undefined ? `recall ${s.recall}%` : '', s.quiz !== undefined ? `quiz ${s.quiz}%` : ''].filter(Boolean).join(', ');
      return `<li><button class="entry" data-lesson="${c.id}"><span>${C.lessons.indexOf(c) + 1}. ${esc(c.title)}<small>${q ? `${C.PARTS[c.part]}. ` : ''}${detail}</small></span>${s.mastered ? '<svg class="green" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11"/></svg>' : ''}</button></li>`;
    }).join('')}</ul>`;
  }
  function openLesson(c, s) {
    lesson = c;
    const x = state(c);
    step = s || (!x.read ? 'read' : !(x.recall >= GOAL) ? 'recall' : 'quiz');
    go('lesson');
  }
  function lessonScreen() {
    const c = lesson;
    const s = state(c);
    head(`<p class="soft">${C.PARTS[c.part]}</p><h1 class="moyen">${esc(c.title)}</h1>`);
    const tab = (k, t, info) => `<button data-step="${k}" aria-pressed="${step === k}">${t}<small>${info}</small></button>`;
    return `<div class="steps">${tab('read', 'Read', s.read ? 'Done' : `${c.minutes} min`)}${tab('recall', 'Recall', s.recall !== undefined ? `${s.recall}%` : 'From memory')}${tab('quiz', 'Quiz', s.quiz !== undefined ? `${s.quiz}%` : 'Not taken')}</div>${{ read: readStep, recall: recallStep, quiz: quizStep }[step](c, s)}`;
  }
  function readStep(c) {
    return `<article class="lesson">${c.blocks.map((b) => (b.type === 'title' ? `<h2>${esc(b.text)}</h2>` : b.type === 'example' ? `<div class="note"><b>Example</b><p>${bold(b.text)}</p></div>` : b.type === 'trap' ? `<div class="note trap"><b>Watch out</b><p>${bold(b.text)}</p></div>` : `<p>${bold(b.text)}</p>`)).join('')}
      ${c.words.length ? `<h2>${c.words.length} words to master</h2><p>Read each example aloud.</p><dl class="notions">${c.words.map((w) => `<div><dt>${esc(w.word)} <span class="soft">${w.pos}</span></dt><dd>${esc(w.definition)}<small>${esc(w.example).replace(/\{(.+?)\}/, '<b>$1</b>')}</small></dd></div>`).join('')}</dl>` : ''}</article>
      <div class="row"><button class="btn" data-do="read">I have read it: recall</button></div>`;
  }
  function recallStep(c, s) {
    const x = s.drafts || {};
    return `<p>Do not look back. Write or dictate what you remember in English, then compare it with the key points.</p>
      ${c.recall.map((r, i) => `<section class="recall" data-recall="${i}"><h3>${esc(r.question)}</h3><label>My answer<textarea id="r-${i}" rows="4">${esc(x[i] || '')}</textarea></label><div class="row"><button class="btn light" data-compare="${i}">Compare</button></div><div class="points" hidden></div></section>`).join('')}
      <div class="row"><button class="btn" data-do="keep">Save my recall</button></div>`;
  }
  function compare(i) {
    const zone = $('view').querySelector(`[data-recall="${i}"] .points`);
    const text = $(`r-${i}`).value;
    zone.innerHTML = `<p class="soft">Points found in your text are ticked. Correct them yourself: tick only what you really said.</p>${lesson.recall[i].points.map((p) => `<label class="check"><input type="checkbox"${C.covered(p, text) ? ' checked' : ''}><span>${esc(p[0].toUpperCase() + p.slice(1))}</span></label>`).join('')}`;
    zone.hidden = false;
  }
  function keepRecall() {
    const zones = [...$('view').querySelectorAll('.points')];
    const missing = zones.findIndex((z) => z.hidden);
    if (missing >= 0) {
      zones[missing].closest('section').scrollIntoView({ block: 'center' });
      return toast(`Compare your answer to question ${missing + 1} first.`);
    }
    const boxes = [...$('view').querySelectorAll('.check input')];
    const pc = Math.round((boxes.filter((x) => x.checked).length / boxes.length) * 100);
    const s = track(lesson.id);
    s.read ??= Date.now();
    s.recall = pc;
    delete s.drafts;
    save();
    ask(`Recall: ${pc}%`, `<p>${pc >= GOAL ? 'You remember the essentials. Take the quiz.' : 'Important points are missing. Read the lesson again, then try once more, tomorrow if possible.'}</p>`, pc >= GOAL
      ? [['Take the quiz', lessonQuiz], ['Later', () => go('lesson'), 'light']] : [['Read again', () => openLesson(lesson, 'read')], ['Take the quiz anyway', lessonQuiz, 'light']]);
  }
  const PRACTICE = { 'S-listen-and-repeat': 'repeat', 'S-take-an-interview': 'interview', 'W-write-an-email-structure-and-register': 'email', 'W-write-for-an-academic-discussion': 'discussion' };
  function quizStep(c, s) {
    const what = c.pool.sets.length ? 'Two paragraphs, twenty words to complete' : c.pool.tasks.length ? 'Ten sentences to build' : `${Math.min(15, c.pool.questions.length)} questions`;
    return `<section class="box"><h3>Lesson quiz</h3><p>${what}, with immediate correction. New questions come first.</p>${s.quiz !== undefined ? `<p>Last result: <b>${s.quiz}%</b>.</p>` : ''}<div class="row"><button class="btn" data-do="quiz">Start</button></div></section>
      ${PRACTICE[c.id] ? `<section class="box"><h3>Now do it</h3><p>Apply the lesson in a real task, with a model answer.</p><div class="row"><button class="btn light" data-task="${PRACTICE[c.id]}">Practice the task</button></div></section>` : ''}`;
  }
  const lessonQuiz = () => begin({ title: `Quiz: ${lesson.title}`, lesson: lesson.id, phases: [{ section: 'Quiz', name: lesson.title, limit: null, steps: B.quiz(lesson.pool, 15, seenMap()) }] });

  /* ---------- Flashcards ---------- */
  const DELAYS = [0, 1, 3, 7, 16, 35];
  const midnight = () => new Date().setHours(0, 0, 0, 0);
  const wordLesson = (w) => C.lessonOf(`vocab:${w.unit}`);
  const dueCards = () => B.words.filter((w) => d.cards[w.word] && d.cards[w.word][1] <= midnight());
  let deck = [];
  let turned = false;
  function newDeck() {
    const fresh = B.words.filter((w) => !d.cards[w.word] && state(wordLesson(w)).read);
    deck = [...B.shuffle(dueCards()).slice(0, 40), ...B.shuffle(fresh).slice(0, 12)];
    turned = false;
  }
  function cardScreen() {
    const known = Object.values(d.cards).filter((x) => x[0] >= 4).length;
    head(`<h1>Flashcards</h1><p class="soft" style="margin-top:8px">${known} of ${B.words.length} words firmly known</p>`);
    if (!deck.length) newDeck();
    const w = deck[0];
    if (!w) return '<section class="box"><h3>Nothing to review today</h3><p>Cards come from the vocabulary units that you have read. They return after 1, 3, 7, 16 and 35 days.</p><div class="row"><button class="btn" data-part="V">Open the vocabulary units</button></div></section>';
    return `<p class="soft">${plural(deck.length, 'card')} to go</p><section class="flash"><p class="soft">${esc(w.unit)}</p><h2>${esc(w.word)}</h2>${turned ? `<p>${esc(w.definition)}</p><p class="soft">${esc(w.example).replace(/\{(.+?)\}/, '<b>$1</b>')}</p>` : '<p>Say the meaning aloud, and use the word in a sentence.</p>'}</section>
      <div class="row">${turned ? '<button class="btn" data-card="1">I knew it</button><button class="btn light" data-card="0">Review again</button>' : '<button class="btn" data-do="turn">Show the answer</button>'}<button class="btn light" data-do="hear">Listen</button></div>`;
  }
  function gradeCard(ok) {
    const w = deck.shift();
    const box = ok ? Math.min(5, (d.cards[w.word]?.[0] || 0) + 1) : 1;
    d.cards[w.word] = [box, new Date(midnight()).setDate(new Date().getDate() + DELAYS[box])];
    if (!ok) deck.push(w);
    turned = false;
    save();
    if (!deck.length) toast('Deck finished.');
    go('cards');
  }

  /* ---------- Running a session ---------- */
  const phaseNow = () => d.run.phases[d.run.p];
  const stepNow = () => phaseNow().steps[phaseNow().i];
  let stage = ''; // listening and speaking: '', 'play', 'answer', 'speak', 'after'
  let stageEnd = 0;
  let speakTimer;
  let transcript = false;

  function begin(run) {
    const launch = () => {
      d.run = { ...run, done: 0, phases: run.phases.map((p) => ({ i: 0, ...p })), p: 0 };
      if (!run.mock) startPhase();
      stage = '';
      lastTick = Date.now();
      save();
      go('run');
    };
    if (d.run) ask('A session is already in progress', `<p>Starting a new one abandons "${esc(d.run.title)}" without a score.</p>`, [['Resume it', resume], ['Start the new one', launch, 'light']]);
    else launch();
  }
  function startPhase() { const p = phaseNow(); p.start = Date.now(); p.spent = 0; }
  function resume() {
    lastTick = Date.now();
    stage = '';
    go(d.run.grading ? 'grade' : 'run');
  }
  function mock(kind) {
    const codes = B.MOCKS[kind];
    const speaking = codes.includes('S1');
    ask(kind === 'full' ? 'Full mock test' : `${kind} mock`, `<p>${kind === 'full' ? 'Allow about 1 hour 15 minutes. You can rest between two parts.' : 'Test conditions: no correction until the end.'} ${codes.includes('L1') ? 'Recordings play once: turn your sound on. ' : ''}${speaking ? 'Your phone will ask to use the microphone. ' : ''}</p>`, [
      ['Start', () => begin({ title: kind === 'full' ? 'Full mock test' : `${kind} mock`, mock: true, plan: codes.slice(1), phases: [B.phase(codes[0], d.seen)] })], ['Cancel', null, 'light']]);
  }
  const AMOUNT = { ctw: 2, daily: 3, passage: 2, cr: 10, conv: 4, ann: 4, talk: 2, build: 10, email: 1, discussion: 1, repeat: 1, interview: 1 };
  function practice(type) {
    const items = B.pick(type, AMOUNT[type], d.seen);
    const [, title, section] = TASKS.find((t) => t[0] === type);
    begin({ title: `Practice: ${title}`, phases: [{ section, name: title, limit: { email: 420000, discussion: 600000 }[type] || null, soft: true, items: items.map((x) => x.id), steps: B.stepsFor(items) }] });
  }

  const spent = (p) => (p.start ? (p.limit && !p.soft ? Math.min(Date.now() - p.start, p.limit) : p.spent || 0) : 0);
  let lastTick = Date.now();
  function tick() {
    const now = Date.now();
    const gap = now - lastTick;
    lastTick = now;
    if (screen !== 'run' || !d.run || document.hidden) return;
    const p = phaseNow();
    if (!p.start) return;
    // A long jump means that the phone was asleep: practice time does not count it.
    if (gap > 0 && gap < 5000) { p.spent += gap; const s = stepNow(); if (s) s.t += gap; }
    clock();
  }
  function clock() {
    const p = phaseNow();
    if (!$('t-all')) return;
    const used = spent(p);
    $('t-all').textContent = time(d.run.done + used);
    let left = null;
    if (stage === 'answer' && stageEnd) left = stageEnd - Date.now();
    else if (p.limit) left = p.limit - used;
    $('t-left').textContent = left === null ? time(stepNow()?.t || 0) : time(Math.max(0, left) + (stage === 'answer' && stageEnd ? 999 : 0));
    $('t-label').textContent = left === null ? 'This item' : 'Time left';
    $('t-left').className = left !== null && left < (stageEnd && stage === 'answer' ? 6000 : 60000) ? 'late' : '';
    if (left !== null && left <= 0) {
      if (stage === 'answer' && stageEnd) { stageEnd = 0; forward(true); } else if (!p.soft) endPhase(true);
    }
  }

  const isAudio = (s) => s.k === 'mc' && B.SECTION[B.setById.get(B.byId.get(s.id).set)?.type] === 'listening';
  const audioSet = (s) => B.setById.get(B.byId.get(s.id).set);
  const checked = (s) => !d.run.mock && s.shown;

  function runScreen() {
    const r = d.run;
    const p = phaseNow();
    if (!p.start) {
      head(`<p class="soft">${esc(r.title)}</p><h1 class="moyen">${p.section}: ${p.name}</h1>`);
      const size = B.total(p.steps).of;
      const text = { Reading: `${size} items in ${p.limit / 60000} minutes. You can move back and forth inside this module, but you cannot return to it later.`, Listening: 'Each recording plays once. After it, you have 20 seconds per question, or 30 seconds for a talk. You cannot go back.', Writing: { W1: 'Ten sentences in 6 minutes. Tap the words in the right order.', W2: 'One email in 7 minutes. Cover the three points.', W3: 'One post of at least 100 words in 10 minutes.' }[p.code], Speaking: { S1: 'You will hear seven sentences. Repeat each one exactly, as soon as it ends.', S2: 'Four questions, 45 seconds for each answer, no preparation time.' }[p.code] }[p.section];
      return `<section class="box"><p>${text}</p>${p.code === 'L1' || p.code === 'S1' ? '<p class="soft">Put your headphones on, and check the volume.</p>' : ''}<div class="row"><button class="btn" data-do="phase">Start</button><button class="btn light" data-do="leave">Take a break</button></div></section>`;
    }
    const s = stepNow();
    const progress = (p.i + 1) / p.steps.length;
    head(`<div class="clock"><div><span class="soft">Elapsed</span><strong id="t-all"></strong></div><div><span class="soft" id="t-label"></span><strong id="t-left"></strong></div></div><div class="progress"><i style="width:${progress * 100}%"></i></div>`);
    const free = !r.mock || p.section === 'Reading' || p.code === 'W1';
    const label = p.steps.length > 1 ? `${p.section === 'Quiz' ? 'Question' : `${p.name}:`} ${p.i + 1} of ${p.steps.length}` : p.name;
    const tools = `<div class="tools"><button class="btn light" data-do="map">${esc(label.length > 34 ? `Question ${p.i + 1} of ${p.steps.length}` : label)}</button>${free && s.k === 'mc' ? `<button class="btn light ${s.flag ? 'flag' : ''}" data-do="flag" aria-pressed="${Boolean(s.flag)}">${s.flag ? 'Marked' : 'Mark'}</button>` : ''}</div>`;
    const body = { mc: mcStep, ctw: ctwStep, build: buildStep, write: writeStep, speak: speakStep }[s.k](s, p);
    const last = p.i === p.steps.length - 1;
    const wait = (s.k === 'speak' && stage !== 'after') || (r.mock && isAudio(s) && stage !== 'answer');
    const needCheck = !r.mock && !s.shown && ['ctw', 'build', 'write'].includes(s.k);
    const forwardLabel = needCheck ? (s.k === 'write' ? 'Finish writing' : 'Check') : last ? (r.mock ? 'Finish this part' : 'Finish') : 'Next';
    return `${tools}${body}<div class="foot"><button class="btn light" data-do="back"${free && p.i && s.k !== 'speak' ? '' : ' disabled'}>Back</button><button class="btn" data-do="${needCheck ? 'check' : 'next'}"${wait ? ' disabled' : ''}>${forwardLabel}</button></div>`;
  }

  /* Multiple choice, with a text or a recording */
  function textOf(set) {
    if (B.SECTION[set.type] === 'listening') return set.text.map((l) => { const m = /^([WMN]): (.*)$/.exec(l); return `<p>${m[1] === 'N' ? '' : `<b>${m[1] === 'W' ? 'Woman' : 'Man'}:</b> `}${bold(m[2])}</p>`; }).join('');
    return `<h3>${esc(set.title)}</h3>${set.text.map((l) => `<p>${bold(l).replace(/\[([A-D])\]/g, '<b>[$1]</b>')}</p>`).join('')}`;
  }
  const player = (label, replay) => `<section class="listen ${stage === 'play' ? 'on' : ''}"><div class="waves" aria-hidden="true">${'<i></i>'.repeat(9)}</div><p id="p-text">${label}</p>${replay ? '<button class="btn light" data-do="replay">Play again</button>' : ''}</section>`;
  function mcStep(s) {
    const q = B.byId.get(s.id);
    const set = q.set && B.setById.get(q.set);
    const audio = isAudio(s);
    const show = checked(s);
    let top = '';
    if (audio) {
      if (d.run.mock && stage !== 'answer') return player(stage === 'play' ? 'Listen. The question comes next.' : 'Preparing the recording…');
      if (!d.run.mock) top = `${player(stage === 'play' ? 'Listen…' : 'Listen as often as you need.', stage !== 'play')}${show || transcript ? `<section class="passage"><h3>Transcript</h3>${textOf(set)}</section>` : '<div class="row"><button class="btn light" data-do="transcript">Show the transcript</button></div>'}`;
    } else if (set) top = `<section class="passage">${textOf(set)}</section>`;
    return `${top}<p class="stem">${esc(q.stem)}</p>${choices(q, s, show)}${show ? `<div class="why" role="status"><b class="${s.a === 0 ? 'green' : 'red'}">${s.a === 0 ? 'Correct' : 'Not quite'}</b><p>${esc(q.why)}</p></div>` : ''}`;
  }
  function choices(q, s, show) {
    return `<div class="options">${s.order.map((o, i) => {
      const cls = show ? (o === 0 ? 'ok' : o === s.a ? 'ko' : '') : '';
      const extra = cls === 'ok' ? '<small>Right answer</small>' : cls === 'ko' ? `<small>Your answer</small>${q.notes?.[o] ? `<small>${esc(q.notes[o])}</small>` : ''}` : '';
      return `<button data-pick="${o}" class="${cls}" aria-pressed="${o === s.a}"${show ? ' disabled' : ''}><span>${'ABCD'[i]}</span><span>${esc(q.kind === 'insert' ? `At [${q.options[o]}]` : q.options[o])}${extra}</span></button>`;
    }).join('')}</div>`;
  }
  /* Complete the Words */
  function ctwBody(s, show) {
    const set = B.setById.get(s.id);
    return `<section class="passage"><h3>${esc(set.title)}</h3><p class="gaps">${set.parts.map((x) => {
      if (x.gap === undefined) return esc(x.text);
      const want = set.answers[x.gap];
      const got = String(s.a[x.gap] || '').trim().toLowerCase();
      return `<span>${esc(x.text)}<input id="g-${x.gap}" data-gap="${x.gap}" style="--n:${want.length}" maxlength="${want.length}" value="${esc(s.a[x.gap] || '')}" placeholder="${'_'.repeat(want.length)}" aria-label="Missing letters after ${esc(x.text)}, ${want.length}" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false"${show ? ` disabled class="${got === want ? 'ok' : 'ko'}"` : ''}>${show && got !== want ? ` <b>${esc(want)}</b>` : ''}${x.after}</span>`;
    }).join('')}</p></section>`;
  }
  const ctwStep = (s) => `<p>Fill in the missing letters.</p>${ctwBody(s, checked(s))}${checked(s) ? `<div class="why"><b>${B.points(s)} out of 10</b><p>Read the whole paragraph again with the right words.</p></div>` : ''}`;
  /* Build a Sentence */
  const tile = (t, i) => (i === 0 && !/^(I\b|I'|Friday)/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
  const sentence = (t) => t.tiles.join(' ') + t.end;
  function buildStep(s) {
    const t = B.taskById.get(s.id);
    const show = checked(s);
    const ok = B.points(s);
    return `<p>Make a natural reply. Tap the words in order, and tap a word again to remove it.</p><p class="stem">${esc(t.prompt)}</p>
      <div class="line" aria-label="Your sentence">${s.a.map((i, k) => `<button class="word" data-out="${k}"${show ? ' disabled style="opacity:1"' : ''}>${esc(tile(t.tiles[i], i))}</button>`).join('')}<b>${t.end}</b></div>
      ${show ? `<div class="why"><b class="${ok ? 'green' : 'red'}">${ok ? 'Correct' : 'Not quite'}</b><p>${esc(sentence(t))}</p></div>` : `<div class="bank">${s.mix.map((i) => `<button class="word" data-in="${i}"${s.a.includes(i) ? ' disabled' : ''}>${esc(tile(t.tiles[i], i))}</button>`).join('')}</div>`}`;
  }
  /* Writing */
  function prompt(t) {
    return `<section class="passage"><h3>${esc(t.title)}</h3>${t.text.map((l) => { const m = /^([A-Z][\w. ]{1,20}): (.*)$/.exec(l); return m ? `<p><b>${esc(m[1])}:</b> ${esc(m[2])}</p>` : `<p>${esc(l)}</p>`; }).join('')}${t.points.length ? `<ul style="margin:0;padding-left:20px">${t.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</section>`;
  }
  function writeStep(s) {
    const t = B.taskById.get(s.id);
    if (checked(s)) return `${prompt(t)}${evaluation(s)}`;
    return `${prompt(t)}<label>${t.type === 'email' ? 'Your email' : 'Your contribution'}<textarea id="w-text" class="long" spellcheck="false" autocorrect="off">${esc(s.a)}</textarea></label><p class="soft"><span id="w-count">${B.review(s.a).words}</span> words. ${t.type === 'email' ? 'Aim for 110 to 150.' : 'At least 100; aim for 120 to 160.'}</p>`;
  }
  const RUBRIC = {
    email: ['No relevant answer', 'Very little content, frequent serious errors', 'Limited: points missing, many errors', 'Task mostly done, noticeable errors, basic vocabulary', 'Clear and polite, all points covered, few errors', 'Effective and detailed, varied language, almost no errors'],
    discussion: ['No relevant answer', 'A few ideas, severe errors', 'Hard to follow, ideas poorly developed', 'Relevant, but some points unclear; noticeable errors', 'Relevant and well explained, few errors', 'Well developed, precise and varied, almost no errors'],
    repeat: ['Nothing understandable', 'A few words', 'A large part missing', 'Main words there, several parts missing or changed', 'Same meaning, one or two small changes', 'Exact and clear'],
    interview: ['No answer', 'Isolated words', 'Barely answers, hard to understand', 'On topic, but short, with many pauses', 'Good answer with some detail, a few pauses or errors', 'Full answer, fluent, varied and accurate'],
  };
  function rating(s, type, i) {
    return `<div class="rate" role="group" aria-label="My score">${RUBRIC[type].map((r, v) => [r, v]).reverse().map(([r, v]) => `<button data-rate="${v}" data-at="${i ?? ''}" aria-pressed="${s.self === v}"><b>${v}</b><span>${r}</span></button>`).join('')}</div>`;
  }
  function comments(text) {
    const r = B.review(text);
    const li = [`${plural(r.words, 'word')} in ${plural(r.sentences, 'sentence')}.`, r.links.length ? `Linking words: ${r.links.join(', ')}.` : 'No linking words found. Try "although", "as a result" or "for instance".', r.precise.length ? `Words from your vocabulary units: ${r.precise.join(', ')}.` : '', r.repeated.length ? `Repeated four times or more: ${r.repeated.join(', ')}.` : ''].filter(Boolean);
    return `<div class="why"><b>Automatic comments</b>${li.map((x) => `<p>${esc(x)}</p>`).join('')}${r.slips.map((x) => `<p><b class="red">${esc(x.found)}</b>: ${esc(x.why)}</p>`).join('')}<p class="soft">Only frequent mistakes are detected. An empty list does not mean a perfect text.</p></div>`;
  }
  function evaluation(s, i) {
    const t = B.taskById.get(s.id);
    return `<section class="passage said"><h3>Your text</h3><p>${esc(s.a || 'No text.')}</p></section>${s.a ? comments(s.a) : ''}<section class="passage"><h3>A model answer</h3><p class="model">${esc(t.model.join('\n'))}</p></section><h3>Score yourself, strictly</h3>${rating(s, t.type, i)}`;
  }
  /* Speaking */
  const recKey = (s) => `${s.id}/${s.i}`;
  const seconds = (s) => { const t = B.taskById.get(s.id); return t.type === 'interview' ? 45 : Math.min(12, 7 + Math.round(t.items[s.i].say.split(' ').length / 3)); };
  function spokenReview(s, i) {
    const t = B.taskById.get(s.id);
    const x = t.items[s.i];
    const url = recordings.get(recKey(s));
    return `<section class="passage"><h3>${t.type === 'repeat' ? 'The sentence' : 'The question'}</h3><p>${esc(x.say)}</p>${url ? `<audio controls src="${url}"></audio>` : '<p class="soft">No recording is available for this answer.</p>'}${x.model ? `<h3>A model answer</h3><p>${esc(x.model)}</p>` : ''}</section>${rating(s, t.type, i)}`;
  }
  function speakStep(s) {
    const t = B.taskById.get(s.id);
    const intro = `<p>${esc(t.title)}</p>`;
    if (stage === 'after') return d.run.mock ? `${intro}<section class="listen"><p>Answer recorded. Press Next when you are ready.</p></section>` : `${intro}${spokenReview(s)}<div class="row"><button class="btn light" data-do="again">Try again</button></div>`;
    if (stage === 'speak') return `${intro}<section class="listen on"><p class="live"><b>${Sound.canRecord() ? 'Recording: speak now' : 'Speak now'}</b></p><p class="count" id="s-count"></p><div class="waves" aria-hidden="true">${'<i></i>'.repeat(9)}</div><button class="btn light" data-do="stop">I have finished</button></section>`;
    return `${intro}${player(stage === 'play' ? 'Listen…' : 'Press the button when you are ready.')}${stage === 'play' ? '' : '<div class="row"><button class="btn" data-do="speak">Listen and answer</button></div>'}`;
  }
  async function speak() {
    const s = stepNow();
    await Sound.open();
    if (screen !== 'run' || stepNow() !== s) return;
    stage = 'play';
    draw();
    Sound.play([`N: ${B.taskById.get(s.id).items[s.i].say}`], { rate: 0.95, done: (ok) => { if (screen === 'run' && stepNow() === s) answerAloud(s, ok); } });
  }
  function answerAloud(s, heard) {
    if (!heard) toast(`Your device could not play the sound. Sentence: ${B.taskById.get(s.id).items[s.i].say}`);
    stage = 'speak';
    draw();
    const result = Sound.record();
    result?.then((url) => { if (url) recordings.set(recKey(s), url); if (screen === 'run' && stage === 'after') draw(); });
    const end = Date.now() + seconds(s) * 1000;
    const show = () => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      if ($('s-count')) $('s-count').textContent = left;
      if (!left) finishAnswer();
    };
    clearInterval(speakTimer);
    show();
    speakTimer = setInterval(show, 200);
  }
  function finishAnswer() {
    clearInterval(speakTimer);
    Sound.end();
    stepNow().a = true;
    stage = 'after';
    save();
    draw();
  }

  /* Moving through a session */
  function draw(keep) {
    const y = window.scrollY;
    $('view').innerHTML = runScreen();
    clock();
    window.scrollTo(0, keep ? y : 0);
  }
  /** Starts the recording of a new listening text, or the timer of its next question. */
  function afterRender() {
    const p = phaseNow();
    const s = stepNow();
    if (!p.start || !isAudio(s) || stage) { if (p.start) clock(); return; }
    const set = audioSet(s);
    const heard = p.heard === set.id;
    if (d.run.mock) {
      if (heard) return startAnswer(set);
      listen(set, () => { p.heard = set.id; save(); startAnswer(set); });
    } else if (!heard) { p.heard = set.id; listen(set, () => { stage = ''; draw(true); }); }
    clock();
  }
  function listen(set, then) {
    const s = stepNow();
    stage = 'play';
    draw(!d.run.mock);
    Sound.play(set.text, { rate: set.level === 2 ? 1 : 0.92, done: (ok) => {
      if (screen !== 'run' || !d.run || stepNow() !== s) return;
      if (!ok) { transcript = true; toast('Your device could not play the sound. The text is shown instead.'); if (d.run.mock) return showText(set, then); }
      then();
    } });
  }
  function showText(set, then) {
    $('view').innerHTML = `<section class="passage"><h3>Text of the recording</h3>${textOf(set)}</section><div class="row"><button class="btn" id="go-on">Answer the question</button></div>`;
    $('go-on').onclick = then;
  }
  function startAnswer(set) {
    stage = 'answer';
    stageEnd = Date.now() + (set.type === 'talk' ? 30 : 20) * 1000;
    draw();
  }
  function move(i) {
    tick();
    Sound.stop();
    clearInterval(speakTimer);
    phaseNow().i = i;
    stage = '';
    stageEnd = 0;
    transcript = false;
    save();
    go('run');
  }
  function forward() {
    const p = phaseNow();
    const s = stepNow();
    if (!d.run.mock && s.self === null && (s.k === 'write' || s.k === 'speak')) return toast('Give yourself a score first.');
    if (p.i < p.steps.length - 1) return move(p.i + 1);
    const blank = p.steps.filter((x) => !B.answered(x)).length;
    if ((p.section === 'Reading' || p.section === 'Quiz' || p.code === 'W1') && blank && stage !== 'answer') {
      return ask('Finish now?', `<p>${plural(blank, 'item')} without an answer${d.run.mock ? ', counted as wrong. You cannot return to this part' : ''}.</p>`, [['Finish', () => endPhase()], ['Go back', null, 'light']]);
    }
    endPhase();
  }
  function endPhase(late) {
    const r = d.run;
    const p = phaseNow();
    if (dialog.open) dialog.close();
    Sound.stop();
    clearInterval(speakTimer);
    r.done += spent(p);
    p.time = spent(p);
    stage = '';
    stageEnd = 0;
    p.items?.forEach((id) => { d.seen[id] = (d.seen[id] || 0) + 1; });
    if (r.plan?.length) {
      const code = r.plan.shift();
      const { right, of } = B.total(p.steps);
      r.phases.push({ i: 0, ...B.phase(code, d.seen, code.endsWith('2') && right / of >= 0.6) });
      r.p++;
      save();
      go('run');
      if (late) toast('Time is up for this part.');
      return;
    }
    if (r.mock && allSteps().some((s) => s.self === null)) { r.grading = true; save(); Sound.close(); go('grade'); return; }
    finish();
  }
  const allSteps = () => d.run.phases.flatMap((p) => p.steps);

  function gradeScreen() {
    const list = allSteps().map((s, i) => [s, i]).filter(([s]) => 'self' in s);
    const left = list.filter(([s]) => s.self === null).length;
    head(`<h1 class="moyen">Evaluate your answers</h1><p class="soft">${left ? `${left} of ${list.length} still to score` : 'All scored'}. Be as strict as an examiner.</p>`);
    let title = '';
    return `${list.map(([s, i]) => {
      const t = B.taskById.get(s.id);
      const h = t.title === title ? '' : `<h2 style="margin:0">${esc(TASKS.find((x) => x[0] === t.type)[1])}</h2>`;
      title = t.title;
      return `<section class="review" id="e-${i}">${h}${s.k === 'write' ? prompt(t) + evaluation(s, i) : spokenReview(s, i)}</section>`;
    }).join('')}<div class="foot"><button class="btn light" data-do="leave">Later</button><button class="btn" data-do="graded"${left ? ' disabled' : ''}>See my results</button></div>`;
  }

  function finish() {
    const r = d.run;
    const steps = (r.mock ? allSteps() : allSteps().filter((s) => B.answered(s)));
    d.run = null;
    Sound.close();
    if (!steps.length) { save(); go('tests'); toast('Session closed without an answer.'); return; }
    const tags = {};
    for (const s of steps) {
      const t = (tags[B.tagOf(s)] ??= [0, 0]);
      t[0] += B.points(s);
      t[1] += B.max(s);
      if (s.k === 'mc') {
        const x = (d.stats[s.id] ??= [0, 0]);
        x[0]++;
        x[1] = s.a === 0 ? 0 : 1;
      }
    }
    const { right, of } = B.total(steps);
    const pc = Math.round((right / of) * 100);
    const h = { title: r.title, end: Date.now(), time: r.done, right, of, pc, tags, steps: steps.map(({ k, id, i, order, a, mix, self, t }) => ({ k, id, i, order, a, mix, self, t: Math.round(t / 1000) })) };
    if (r.mock) {
      h.bands = {};
      for (const sec of ['Reading', 'Listening', 'Writing', 'Speaking']) {
        const ps = r.phases.filter((p) => p.section === sec);
        if (!ps.length) continue;
        const x = B.total(ps.flatMap((p) => p.steps));
        h.bands[sec] = B.band(sec, x.right / x.of, ps.some((p) => p.upper));
        if (ps.some((p) => p.upper !== undefined)) (h.upper ??= {})[sec] = ps.some((p) => p.upper);
      }
      h.overall = B.overall(Object.values(h.bands));
    }
    if (r.lesson) {
      h.lesson = r.lesson;
      if (steps.length >= Math.min(8, allCount(r))) { const x = track(r.lesson); x.read ??= Date.now(); x.quiz = pc; }
    }
    d.history.unshift(h);
    d.history.forEach((x, i) => { if (i >= 15) delete x.steps; });
    save();
    result(0);
  }
  const allCount = (r) => r.phases.reduce((n, p) => n + p.steps.length, 0);

  /* ---------- Result ---------- */
  function result(i, all) {
    const h = d.history[i];
    go('results');
    const c1 = h.bands && Object.entries(h.bands).filter(([, b]) => b < TARGET);
    head(`<p>${esc(h.title)}, ${day(h.end)}</p><p class="score">${h.overall ? h.overall.toFixed(1) : `${h.pc}%`}</p>
      <p>${h.bands ? (c1.length ? `Estimated band. Below C1 for now: ${c1.map(([s]) => s).join(', ')}.` : 'Estimated band: C1 or higher in every section tested.') : h.pc >= GOAL ? `Goal of ${GOAL}% reached.` : `${GOAL - h.pc} points below the goal of ${GOAL}%.`}</p>
      ${h.bands ? `<div class="bands">${Object.entries(h.bands).map(([s, b]) => `<div><b>${b.toFixed(1)}</b>${s}</div>`).join('')}</div>` : ''}
      <dl class="figures"><div><dt>Points</dt><dd>${h.right} of ${h.of}</dd></div><div><dt>Time</dt><dd>${time(h.time)}</dd></div></dl>`);
    const lessons = new Map();
    for (const [tag, [r, o]] of Object.entries(h.tags)) {
      const c = C.lessonOf(tag);
      if (c && r / o < GOAL / 100) lessons.set(c.id, (lessons.get(c.id) || 0) + o - r);
    }
    const weak = [...lessons].sort((a, b) => b[1] - a[1]).slice(0, 5);
    const steps = (h.steps || []).filter((s) => all || B.points(s) < B.max(s));
    const label = (t) => { const x = TASKS.find((y) => y[0] === t.split(':')[1]); return x ? x[1] : C.lessonOf(t)?.title || t; };
    $('view').innerHTML = `${h.upper ? `<p class="soft">${Object.entries(h.upper).map(([s, u]) => `${s}: you were given the ${u ? 'harder' : 'easier'} second module.`).join(' ')}</p>` : ''}
      <section><h2>By skill</h2>${Object.entries(h.tags).map(([t, [r, o]]) => `<div class="item"><div><span>${esc(label(t))} <span class="soft" style="white-space:nowrap">${r} of ${o}</span></span><b>${Math.round((r / o) * 100)}%</b></div>${bar((r / o) * 100)}</div>`).join('')}</section>
      ${h.lesson && C.byId.has(h.lesson) ? `<div class="row"><button class="btn" data-lesson="${h.lesson}">Back to the lesson</button></div>` : weak.length ? `<section><h2>Lessons to read again</h2><ul class="list">${weak.map(([id]) => `<li><button class="entry" data-lesson="${id}" data-at-step="read"><span>${esc(C.byId.get(id).title)}<small>${C.PARTS[C.byId.get(id).part]}</small></span></button></li>`).join('')}</ul></section>` : ''}
      ${h.steps ? `<section style="display:grid;gap:22px"><div class="top"><h2 style="margin:0">Correction</h2><button class="btn light" data-filter="${all ? '' : '1'}" data-of="${i}">${all ? 'Mistakes only' : 'Show all'}</button></div>${corrections(steps) || '<p>No mistakes in this session.</p>'}</section>` : '<p class="soft">The details of this older session are no longer kept.</p>'}`;
  }
  function corrections(steps) {
    let lastSet = '';
    return steps.map((s) => {
      if (s.k === 'mc') {
        const q = B.byId.get(s.id);
        if (!q) return '';
        const set = q.set && q.set !== lastSet ? B.setById.get(q.set) : null;
        lastSet = q.set || '';
        return `<article class="review">${set ? `<section class="passage">${textOf(set)}</section>` : ''}<p class="stem">${esc(q.stem)}</p>${choices(q, s, true)}<div class="why"><p>${esc(q.why)}</p></div></article>`;
      }
      if (s.k === 'ctw') return B.setById.has(s.id) ? `<article class="review">${ctwBody(s, true).replace(/id="g-\d+"/g, '')}</article>` : '';
      const t = B.taskById.get(s.id);
      if (!t) return '';
      if (s.k === 'build') return `<article class="review"><p class="stem">${esc(t.prompt)}</p><p><span class="red">You:</span> ${esc(s.a.map((x) => t.tiles[x]).join(' ') || 'no answer')}</p><p><span class="green">Answer:</span> ${esc(sentence(t))}</p></article>`;
      if (s.k === 'write') return `<article class="review">${prompt(t)}<section class="passage said"><h3>Your text, scored ${s.self}</h3><p>${esc(s.a || 'No text.')}</p></section>${s.a ? comments(s.a) : ''}<section class="passage"><h3>A model answer</h3><p class="model">${esc(t.model.join('\n'))}</p></section></article>`;
      return `<article class="review"><section class="passage"><p><b>${esc(t.items[s.i].say)}</b></p><p class="soft">Your score: ${s.self} of 5</p>${t.items[s.i].model ? `<p>${esc(t.items[s.i].model)}</p>` : ''}</section></article>`;
    }).join('');
  }

  /* ---------- Actions ---------- */
  function check() {
    const s = stepNow();
    if (s.k === 'build' && s.a.length < s.mix.length) return toast('Use every word first.');
    if (s.k === 'write' && B.review(s.a).words < 20) return toast('Write a little more before you finish.');
    s.shown = true;
    save();
    draw(s.k === 'ctw');
  }
  const actions = {
    read() { track(lesson.id).read ??= Date.now(); save(); openLesson(lesson, 'recall'); },
    keep: keepRecall, quiz: lessonQuiz, resume,
    abandon: () => ask('Abandon this session?', '<p>Your answers will not be scored.</p>', [['Abandon', () => { d.run = null; save(); go(screen); }, 'danger'], ['Keep it', null, 'light']]),
    turn() { turned = true; go('cards'); },
    hear() { const w = deck[0]; Sound.play([`N: ${w.word}.`, ...(turned ? [`N: ${w.example.replace(/[{}]/g, '')}`] : [])], { done: (ok) => ok || toast('Your device could not play the sound.') }); },
    mistakes() {
      const ids = B.shuffle(mistakes()).slice(0, 20);
      const groups = new Map();
      ids.forEach((id) => { const k = B.byId.get(id).set || id; groups.set(k, [...(groups.get(k) || []), id]); });
      begin({ title: 'Review of my mistakes', phases: [{ section: 'Quiz', name: 'Mistakes', limit: null, steps: [...groups.values()].flat().map(B.mc) }] });
    },
    async phase() {
      const p = phaseNow();
      if (p.section === 'Speaking') await Sound.open();
      lastTick = Date.now();
      startPhase();
      save();
      stage = '';
      go('run');
    },
    leave: () => go('home'),
    back: () => move(phaseNow().i - 1),
    next: () => forward(),
    check,
    flag() { const s = stepNow(); s.flag = !s.flag; save(); draw(true); },
    replay() { const set = audioSet(stepNow()); listen(set, () => { stage = ''; draw(true); }); },
    transcript() { transcript = true; draw(true); },
    speak, stop: finishAnswer,
    again() { stepNow().self = null; stage = ''; speak(); },
    map() {
      const p = phaseNow();
      const free = !d.run.mock || p.section === 'Reading' || p.code === 'W1';
      ask(p.name, `${free && p.steps.length > 1 ? `<p class="soft">Filled: answered. Yellow: marked.</p><div class="grid">${p.steps.map((x, i) => `<button data-to="${i}" class="${B.answered(x) ? 'done' : ''} ${x.flag ? 'flag' : ''}"${i === p.i ? ' aria-current="true"' : ''}>${i + 1}</button>`).join('')}</div>` : `<p>Item ${p.i + 1} of ${p.steps.length}.</p>`}`, [['Close', null], ...(d.run.mock ? [] : [['Finish the session', () => endPhase(), 'light']]), ['Leave the screen', () => go('home'), 'light']]);
      dialog.querySelectorAll('[data-to]').forEach((b) => { b.onclick = () => { dialog.close(); move(Number(b.dataset.to)); }; });
    },
    graded: finish,
    export() {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: 'application/json' }));
      a.download = 'toefl-sanoh-backup.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    },
    import: () => $('file').click(),
    erase: () => ask('Erase all your progress?', '<p>Lessons, cards, scores and the current session will be removed from this device. This cannot be undone.</p>', [['Erase everything', () => { d = empty(); save(); go('home'); toast('Progress erased.'); }, 'danger'], ['Cancel', null, 'light']]),
  };

  function pickOption(o) {
    tick();
    const s = stepNow();
    if (checked(s)) return;
    s.a = d.run.mock && s.a === o ? null : o;
    if (!d.run.mock) { s.shown = true; if (isAudio(s)) { Sound.stop(); stage = ''; } }
    save();
    draw(true);
    if (d.run.mock) $('view').querySelector(`[data-pick="${o}"]`)?.focus({ preventScroll: true });
    else $('view').querySelector('.why')?.scrollIntoView({ block: 'end' });
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || dialog.contains(b) || b.id === 'go-on') return;
    const x = b.dataset;
    if (x.go) { if (x.go === 'cards') deck = []; go(x.go); } else if (x.do) actions[x.do]();
    else if (x.part) { part = x.part; search = ''; go('lessons'); } else if (x.lesson) openLesson(C.byId.get(x.lesson), x.atStep);
    else if (x.step) openLesson(lesson, x.step);
    else if (x.compare) compare(Number(x.compare));
    else if (x.card) gradeCard(x.card === '1');
    else if (x.mock) mock(x.mock);
    else if (x.task) practice(x.task);
    else if (x.pick) pickOption(Number(x.pick));
    else if (x.in) { stepNow().a.push(Number(x.in)); save(); draw(true); } else if (x.out) { stepNow().a.splice(Number(x.out), 1); save(); draw(true); } else if (x.rate) {
      const s = screen === 'grade' ? allSteps()[Number(x.at)] : stepNow();
      s.self = Number(x.rate);
      save();
      if (screen === 'grade') { const y = window.scrollY; const open = [...document.querySelectorAll('audio')].some((a) => !a.paused); if (open) { b.parentElement.querySelectorAll('button').forEach((k) => k.setAttribute('aria-pressed', k === b)); return; } go('grade'); window.scrollTo(0, y); } else draw(true);
    } else if (x.result) result(Number(x.result));
    else if (x.filter !== undefined) result(Number(x.of), x.filter);
  });
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'k-search') { search = t.value; $('k-list').innerHTML = lessonList(); }
    if (/^r-\d$/.test(t.id)) { (track(lesson.id).drafts ??= {})[t.id.slice(2)] = t.value; save(); }
    if (t.id === 'w-text') { stepNow().a = t.value; $('w-count').textContent = B.review(t.value).words; save(); }
    if (t.dataset.gap && screen === 'run') {
      stepNow().a[t.dataset.gap] = t.value;
      save();
      if (t.value.length >= t.maxLength) $(`g-${Number(t.dataset.gap) + 1}`)?.focus();
    }
  });
  function sane(x) {
    const num = (n) => n === undefined || Number.isFinite(n);
    const pair = (p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite);
    const okStep = (s) => s && ['mc', 'ctw', 'build', 'write', 'speak'].includes(s.k) && typeof s.id === 'string' && (s.self == null || Number.isFinite(s.self)) &&
      (s.k !== 'mc' || (Array.isArray(s.order) && [...s.order].sort().join() === '0,1,2,3')) && (s.k !== 'build' || (Array.isArray(s.a) && s.a.every(Number.isInteger) && Array.isArray(s.mix))) && (s.k !== 'ctw' || Array.isArray(s.a)) && (s.k !== 'write' || typeof s.a === 'string') && (s.k !== 'speak' || Number.isInteger(s.i));
    return usable(x) && Object.values(x.stats).every(pair) && Object.values(x.cards || {}).every(pair) && Object.values(x.seen || {}).every(Number.isFinite) && /^(\d{4}-\d{2}-\d{2})?$/.test(x.exam || '') &&
      Object.values(x.lessons || {}).every((c) => c && [c.read, c.recall, c.quiz].every(num) && Object.values(c.drafts || {}).every((t) => typeof t === 'string')) &&
      x.history.every((h) => h && typeof h.title === 'string' && [h.end, h.time, h.right, h.of, h.pc].every(Number.isFinite) && num(h.overall) && h.tags && Object.entries(h.tags).every(([k, v]) => /^[\w: ,]+$/.test(k) && pair(v)) && Object.entries(h.bands || {}).every(([k, v]) => /^\w+$/.test(k) && Number.isFinite(v)) && Object.keys(h.upper || {}).every((k) => /^\w+$/.test(k)) && (!h.steps || h.steps.every(okStep)));
  }
  document.addEventListener('change', async (e) => {
    if (e.target.id === 'k-part') { part = e.target.value; search = ''; go('lessons'); }
    if (e.target.id === 'c-date') { d.exam = e.target.value; save(); const y = window.scrollY; go('home'); window.scrollTo(0, y); }
    if (e.target.id !== 'file' || !e.target.files[0]) return;
    try {
      const x = JSON.parse(await e.target.files[0].text());
      if (!sane(x)) throw new Error();
      ask('Restore this backup?', '<p>It replaces the progress saved on this device.</p>', [['Restore', () => { d = { ...empty(), ...x, run: null }; save(); go('results'); }], ['Cancel', null, 'light']]);
    } catch { toast('This file is not a backup of this app.'); }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); else { lastTick = Date.now(); if (screen === 'run' && d.run && phaseNow().start) clock(); } });
  window.addEventListener('pagehide', save);
  let ticks = 0;
  setInterval(() => { tick(); if (++ticks % 20 === 0 && screen === 'run') save(); }, 500);

  // An update of the content may have removed something used by the current session.
  if (d.run && !allSteps().every((s) => (s.k === 'mc' ? B.byId : s.k === 'ctw' ? B.setById : B.taskById).has(s.id))) d.run = null;
  go('home');
  if ('serviceWorker' in navigator && !embedded && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
