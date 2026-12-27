/*
 * Question bank: turns the files in bank/ into questions, and composes quizzes and mock tests.
 * No access to the page. Formats are described in README.md.
 */
(function (root, make) {
  const m = make();
  if (typeof module === 'object' && module.exports) module.exports = m;
  root.Bank = m;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const questions = [];
  const byId = new Map();
  const sets = [];
  const setById = new Map();
  const tasks = [];
  const taskById = new Map();
  const words = [];

  /** Stable id: it depends on the text only, so saved progress survives new content. */
  function hash(text) {
    let a = 0x811c9dc5;
    let b = 0x1b873593;
    for (let i = 0; i < text.length; i++) {
      a = Math.imul(a ^ text.charCodeAt(i), 0x01000193);
      b = Math.imul(b ^ text.charCodeAt(i), 0x85ebca6b);
      b ^= b >>> 13;
    }
    return (a >>> 0).toString(36) + (b >>> 0).toString(36);
  }
  const add = (map, list, x, seed) => {
    x.id = hash(seed);
    if (map.has(x.id)) throw new Error(`Duplicate: ${seed}`);
    map.set(x.id, x);
    list.push(x);
    return x;
  };
  const question = (q) => add(byId, questions, q, `${q.tags[0]}|${q.set || ''}|${q.stem}|${q.options[0]}`);
  const lines = (text) => text.split('\n').map((l) => l.trim()).filter(Boolean);
  const cut = (s) => s.split('|').map((x) => x.trim());
  function three(list, seed) {
    if (list.length < 3) throw new Error(`Not enough options: ${seed}`);
    return [...list].sort((x, y) => (hash(seed + x.word) < hash(seed + y.word) ? -1 : 1)).slice(0, 3);
  }

  function vocabulary(text) {
    let unit = '';
    const fresh = [];
    for (const l of lines(text)) {
      if (l.startsWith('## ')) { unit = l.slice(3); continue; }
      const [word, pos, definition, example, close = ''] = cut(l);
      if (!/\{.+\}/.test(example || '')) throw new Error(`Example without {word}: ${l}`);
      fresh.push({ unit, word, pos, definition, example, close: close.split(',').map((x) => x.trim()).filter(Boolean) });
    }
    words.push(...fresh);
    for (const w of fresh) {
      const free = (x) => x !== w && x.pos === w.pos && !w.close.includes(x.word) && !x.close.includes(w.word);
      let pool = fresh.filter((x) => x.unit === w.unit && free(x));
      if (pool.length < 5) pool = fresh.filter(free);
      const base = { tags: [`vocab:${w.unit}`], key: `word:${w.word}`, why: `${w.word} (${w.pos}): ${w.definition}.` };
      const note = (x) => `${x.word}: ${x.definition}.`;
      const a = three(pool, w.word);
      question({ ...base, stem: `Which word means "${w.definition}"?`, options: [w.word, ...a.map((x) => x.word)], notes: ['', ...a.map(note)] });
      const b = three(pool, `${w.word}#`);
      question({ ...base, stem: `What does "${w.word}" mean?`, options: [w.definition, ...b.map((x) => x.definition)], notes: ['', ...b.map((x) => `That is the meaning of "${x.word}".`)] });
      const c = three(pool, `${w.word}##`);
      question({ ...base, stem: `Complete the sentence.\n${w.example.replace(/\b(an?) \{.+?\}/i, '$1(n) {}').replace(/\ban\(n\)/i, 'a(n)').replace(/\{.*?\}/, '______')}`, options: [w.word, ...c.map((x) => x.word)], notes: ['', ...c.map(note)] });
    }
  }

  function grammar(text) {
    let topic = '';
    let facts = null;
    const close = () => {
      if (!facts) return;
      const { subject, right, wrong } = facts;
      const pick = (list, seed) => three(list.map((x) => ({ word: Array.isArray(x) ? x[0] : x, x })), seed).map((y) => y.x);
      for (const r of right) {
        const w = pick(wrong, r);
        question({ tags: [`facts:${subject}`], key: r, stem: `About ${subject}: which statement is correct?`, options: [r, ...w.map((x) => x[0])], notes: ['', ...w.map((x) => x[1])], why: r });
      }
      for (const [f, why] of wrong) question({ tags: [`facts:${subject}`], key: f, stem: `About ${subject}: which statement is NOT correct?`, options: [f, ...pick(right, f)], notes: ['', 'This statement is correct.', 'This statement is correct.', 'This statement is correct.'], why });
      facts = null;
    };
    for (const l of lines(text)) {
      if (l.startsWith('## ')) { close(); topic = ''; facts = { subject: l.slice(3), right: [], wrong: [] }; } else if (l.startsWith('# ')) { close(); topic = l.slice(2); } else if (facts) {
        if (l.startsWith('+ ')) facts.right.push(l.slice(2));
        else facts.wrong.push(cut(l.slice(2)));
      } else {
        const c = cut(l);
        if (c.length !== 6) throw new Error(`Bad grammar item: ${l}`);
        question({ tags: [`grammar:${topic}`], key: l, stem: `Complete the sentence.\n${c[0].replace('___', '______')}`, options: c.slice(1, 5), notes: [], why: c[5] });
      }
    }
    close();
  }

  /** Complete the Words: from the second sentence, every second word loses its second half. */
  function gaps(text) {
    const first = text.search(/[.!?] /) + 2;
    const parts = text.split(/(\s+)/);
    let pos = 0;
    let turn = false;
    const found = [];
    const out = parts.map((p) => {
      const start = pos;
      pos += p.length;
      const m = /^([A-Za-z]+)([.,;:]?)$/.exec(p);
      const opening = /[.!?] $/.test(text.slice(0, start));
      if (start < first || !m || m[1].length < 2 || (/^[A-Z]/.test(m[1]) && !opening) || found.length === 10) return { text: p };
      turn = !turn;
      if (turn) return { text: p };
      const keep = Math.floor(m[1].length / 2);
      found.push(m[1].slice(keep));
      return { gap: found.length - 1, text: m[1].slice(0, keep), after: m[2] };
    });
    return { parts: out, answers: found };
  }

  const SECTION = { ctw: 'reading', daily: 'reading', passage: 'reading', cr: 'listening', conv: 'listening', ann: 'listening', talk: 'listening' };
  function addSets(text) {
    let s = null;
    const close = () => {
      if (!s || s.type === 'cr') return;
      if (s.type === 'ctw') Object.assign(s, gaps(s.text.join(' ')));
      add(setById, sets, s, `${s.type}|${s.title}`);
      for (const c of s.raw) {
        const [kind, stem, ...o] = c;
        if (o.length !== 5) throw new Error(`Bad question: ${stem}`);
        const own = SECTION[s.type] === 'listening' || s.type === 'daily' ? `${SECTION[s.type]}:${s.type}` : `reading:${kind}`;
        const q = question({ tags: [own, ...(own.endsWith(kind) ? [] : [`${SECTION[s.type]}:${kind}`])], key: s.title + stem, set: s.id, kind, stem, options: o.slice(0, 4), notes: [], why: o[4] });
        s.qs.push(q.id);
      }
      delete s.raw;
    };
    for (const l of lines(text)) {
      const h = /^@(\w+) (\d)(?: \| (.+))?$/.exec(l);
      if (h) {
        close();
        s = { type: h[1], level: Number(h[2]), title: h[3] || '', text: [], qs: [], raw: [] };
      } else if (s.type === 'cr') {
        const c = cut(l);
        if (c.length !== 6) throw new Error(`Bad response item: ${l}`);
        const x = add(setById, sets, { type: 'cr', level: s.level, title: c[0], text: [`${sets.length % 2 ? 'M' : 'W'}: ${c[0]}`], qs: [] }, `cr|${c[0]}`);
        x.qs.push(question({ tags: ['listening:cr'], key: c[0], set: x.id, kind: 'cr', stem: 'Choose the best response.', options: c.slice(1, 5), notes: [], why: c[5] }).id);
      } else if (l.startsWith('? ')) s.raw.push(cut(l.slice(2)));
      else s.text.push(l);
    }
    close();
  }

  function addTasks(text) {
    let t = null;
    const close = () => t && t.type !== 'build' && add(taskById, tasks, t, `${t.type}|${t.title}`);
    for (const l of lines(text)) {
      const h = /^@(\w+)(?: \| (.+))?$/.exec(l);
      if (h) {
        close();
        t = { type: h[1], title: h[2] || '', text: [], points: [], model: [], items: [] };
      } else if (t.type === 'build') {
        const [prompt, tiles, end] = cut(l);
        add(taskById, tasks, { type: 'build', title: prompt, prompt, tiles: tiles.split(' / '), end }, `build|${l}`);
      } else if (t.type === 'repeat') t.items.push({ say: l });
      else if (t.type === 'interview') { const [say, model] = cut(l); t.items.push({ say, model }); } else if (l.startsWith('= ')) t.model.push(l.slice(2));
      else if (t.model.length) t.model.push(l);
      else if (l.startsWith('- ')) t.points.push(l.slice(2));
      else t.text.push(l);
    }
    close();
  }

  /* ---------- Composition ---------- */
  function shuffle(list, rnd = Math.random) {
    const t = [...list];
    for (let i = t.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [t[i], t[j]] = [t[j], t[i]];
    }
    return t;
  }
  const mc = (id) => ({ k: 'mc', id, order: byId.get(id).kind === 'insert' ? [0, 1, 2, 3].sort((a, b) => (byId.get(id).options[a] < byId.get(id).options[b] ? -1 : 1)) : shuffle([0, 1, 2, 3]), a: null, t: 0 });
  const setSteps = (s) => (s.type === 'ctw' ? [{ k: 'ctw', id: s.id, a: s.answers.map(() => ''), t: 0 }] : s.qs.map(mc));
  function mixed(tiles) {
    let m;
    do m = shuffle(tiles.map((_, i) => i)); while (m.every((x, i) => x === i));
    return m;
  }
  function taskSteps(t) {
    if (t.type === 'build') return [{ k: 'build', id: t.id, mix: mixed(t.tiles), a: [], t: 0 }];
    if (t.type === 'email' || t.type === 'discussion') return [{ k: 'write', id: t.id, a: '', self: null, t: 0 }];
    return t.items.map((_, i) => ({ k: 'speak', id: t.id, i, a: false, self: null, t: 0 }));
  }
  /** Least seen first; the requested level is preferred among equals. */
  function pick(type, n, seen = {}, level = 0) {
    const from = SECTION[type] ? sets : tasks;
    return shuffle(from.filter((x) => x.type === type))
      .sort((a, b) => (seen[a.id] || 0) * 2 + (level && a.level !== level ? 1 : 0) - (seen[b.id] || 0) * 2 - (level && b.level !== level ? 1 : 0)).slice(0, n);
  }
  const stepsFor = (list) => list.flatMap((x) => (SECTION[x.type] ? setSteps(x) : taskSteps(x)));

  // Same shape as the official full-length practice test: two modules per adaptive section.
  const PLAN = {
    R1: { section: 'Reading', name: 'Module 1', minutes: 12 }, R2: { section: 'Reading', name: 'Module 2', minutes: 12 },
    L1: { section: 'Listening', name: 'Module 1' }, L2: { section: 'Listening', name: 'Module 2' },
    W1: { section: 'Writing', name: 'Build a Sentence', minutes: 6 }, W2: { section: 'Writing', name: 'Write an Email', minutes: 7 }, W3: { section: 'Writing', name: 'Academic Discussion', minutes: 10 },
    S1: { section: 'Speaking', name: 'Listen and Repeat' }, S2: { section: 'Speaking', name: 'Take an Interview' },
  };
  const MOCKS = { full: Object.keys(PLAN), Reading: ['R1', 'R2'], Listening: ['L1', 'L2'], Writing: ['W1', 'W2', 'W3'], Speaking: ['S1', 'S2'] };

  function phase(code, seen, upper) {
    const adaptive = code === 'R2' || code === 'L2';
    const level = adaptive && upper ? 2 : 1;
    const three = (s) => s.qs.length === 3;
    const daily = () => {
      const all = pick('daily', 99, seen, level);
      return [all.find((s) => !three(s)), all.find(three)];
    };
    const list = {
      R1: () => [...pick('ctw', 1, seen, 1), ...daily(), ...pick('passage', 1, seen, 1)],
      R2: () => [...pick('ctw', 1, seen, level), ...daily(), ...pick('passage', 1, seen, level)],
      L1: () => [...pick('cr', 8, seen, 1), ...pick('conv', 2, seen, 1), ...pick('ann', 1, seen, 1), ...pick('talk', 1, seen, 1)],
      L2: () => [...pick('cr', 8, seen, level), ...pick('conv', 1, seen, level), ...pick('ann', 1, seen, level), ...pick('talk', 1, seen, level)],
      W1: () => pick('build', 10, seen), W2: () => pick('email', 1, seen), W3: () => pick('discussion', 1, seen),
      S1: () => pick('repeat', 1, seen), S2: () => pick('interview', 1, seen),
    }[code]();
    return { ...PLAN[code], code, limit: PLAN[code].minutes ? PLAN[code].minutes * 60000 : null, upper: adaptive ? Boolean(upper) : undefined, items: list.map((x) => x.id), steps: stepsFor(list) };
  }

  /** Quiz of a lesson: questions already seen come last, and a text keeps its questions together. */
  function quiz(pool, n, seen = {}) {
    if (pool.sets.length) return stepsFor(shuffle(pool.sets).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0)).slice(0, 2));
    if (pool.tasks.length) return stepsFor(shuffle(pool.tasks).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0)).slice(0, 10));
    const sorted = shuffle(pool.questions).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0));
    const taken = [];
    const keys = new Set();
    for (const q of [...sorted, ...sorted]) {
      if (taken.length >= n) break;
      if (taken.includes(q) || (keys.has(q.key) && sorted.some((x) => !taken.includes(x) && !keys.has(x.key)))) continue;
      taken.push(q);
      keys.add(q.key);
    }
    const groups = new Map();
    taken.forEach((q) => groups.set(q.set || q.id, [...(groups.get(q.set || q.id) || []), q.id]));
    return [...groups.values()].flat().map(mc);
  }

  /* ---------- Marking ---------- */
  const max = (s) => ({ mc: 1, ctw: 10, build: 1, write: 5, speak: 5 })[s.k];
  function points(s) {
    if (s.k === 'mc') return s.a === 0 ? 1 : 0;
    if (s.k === 'ctw') return setById.get(s.id).answers.filter((x, i) => x === String(s.a[i] || '').trim().toLowerCase()).length;
    if (s.k === 'build') return s.a.length === s.mix.length && s.a.every((x, i) => x === i) ? 1 : 0;
    return s.self || 0;
  }
  const answered = (s) => (s.k === 'mc' ? s.a !== null : s.k === 'ctw' ? s.a.some(Boolean) : s.k === 'speak' ? s.a : s.a.length > 0);
  const total = (steps) => steps.reduce((t, s) => ({ right: t.right + points(s), of: t.of + max(s) }), { right: 0, of: 0 });
  const tagOf = (s) => (s.k === 'mc' ? byId.get(s.id).tags[0] : s.k === 'ctw' ? 'reading:ctw' : { build: 'writing:build', email: 'writing:email', discussion: 'writing:discussion', repeat: 'speaking:repeat', interview: 'speaking:interview' }[taskById.get(s.id).type]);

  const HIGH = [[0.93, 6], [0.86, 5.5], [0.76, 5], [0.66, 4.5], [0.55, 4], [0.45, 3.5], [0, 3]];
  const LOW = [[0.9, 4], [0.75, 3.5], [0.6, 3], [0.45, 2.5], [0, 2]];
  const OPEN = [[0.95, 6], [0.87, 5.5], [0.78, 5], [0.68, 4.5], [0.58, 4], [0.48, 3.5], [0.38, 3], [0.25, 2.5], [0, 2]];
  /** Rough estimate only: ETS weights each question statistically and does not publish a table. */
  function band(section, ratio, upper) {
    const table = section === 'Writing' || section === 'Speaking' ? OPEN : upper ? HIGH : LOW;
    return table.find(([min]) => ratio >= min)[1];
  }
  const overall = (bands) => Math.round((bands.reduce((a, b) => a + b, 0) / bands.length) * 2) / 2;

  /* ---------- Automatic comments on a text ---------- */
  const LINKS = ['although', 'even though', 'however', 'whereas', 'while', 'therefore', 'consequently', 'as a result', 'moreover', 'in addition', 'nevertheless', 'despite', 'in spite of', 'for instance', 'for example', 'such as', 'because', 'since', 'unless', 'provided that', 'that said', 'admittedly', 'by contrast', 'on the other hand', 'instead', 'otherwise', 'yet'];
  const SLIPS = [
    [/\b(informations|advices|researches|equipments|homeworks|furnitures|knowledges|evidences|progresses)\b/i, 'This noun is uncountable: no plural.'],
    [/\bdespite of\b/i, 'Use "despite" or "in spite of".'], [/\baccording to me\b/i, 'Use "in my view".'],
    [/\b(I am|I'm) (dis)?agree\b/i, 'Use "I agree" or "I disagree".'], [/\bpeople (is|has|was|thinks|says|needs)\b/i, '"People" is plural.'],
    [/\blook(ing)? forward to (hear|see|meet|receive|read)\b/i, 'Use -ing: "look forward to hearing".'], [/\bmore (easier|better|cheaper|faster|bigger|harder|worse)\b/i, 'Do not use "more" with -er.'],
    [/\bthe most of\b/i, 'Use "most of the".'], [/\bdiscuss(ed|ing)? about\b/i, '"Discuss" takes no preposition.'], [/\bexplain(ed)? (me|us|him|them)\b/i, 'Say "explain it to me".'],
    [/\bsuggest(ed)? (me|him|them|us|you) to\b/i, 'Say "suggest that he do" or "suggest doing".'], [/(?<!\b(?:does|did|do|can|could|will|would|should|may|might|must|let|make|makes|made|help|helps|that) )\b(he|she|it) (don't|have|do|go|need|want|think|make|work|seem|depend)\b/i, 'Check the third person -s.'],
    [/(^|[\s"(])i([\s',]|$)/, 'Write "I" with a capital letter.'], [/\bdepend(s)? of\b/i, 'Say "depend on".'], [/\bin the other hand\b/i, 'Say "on the other hand".'],
    [/\b(a|an) (advice|information|research|equipment|homework|furniture|progress|news)\b/i, 'No "a" before an uncountable noun.'], [/\bif I would (have|be|had)\b/i, 'No "would" after "if".'],
    [/\b(gonna|wanna|u|pls|thx)\b/i, 'Too informal for writing.'], [/\bsince (two|three|four|five|six|ten|\d+) (years|months|weeks|days)\b/i, 'Use "for" with a duration.'],
  ];
  function review(text) {
    const tokens = text.toLowerCase().match(/[a-z']+/g) || [];
    const count = {};
    tokens.filter((w) => w.length > 4 && !/^(about|there|their|would|could|which|these|those|because|after|other|where|being|should)$/.test(w)).forEach((w) => { count[w] = (count[w] || 0) + 1; });
    const low = ` ${text.toLowerCase().replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ')} `;
    return {
      words: (text.trim().match(/\S+/g) || []).length,
      sentences: (text.match(/[^.!?]+[.!?]+/g) || []).length,
      links: LINKS.filter((l) => low.includes(` ${l} `)),
      repeated: Object.entries(count).filter(([, n]) => n >= 4).map(([w]) => w),
      precise: words.filter((w) => !w.word.includes(' ') && low.includes(` ${w.word} `)).map((w) => w.word),
      slips: SLIPS.flatMap(([r, why]) => { const m = r.exec(text); return m ? [{ found: m[0].trim(), why }] : []; }),
    };
  }

  return { questions, byId, sets, setById, tasks, taskById, words, vocabulary, grammar, addSets, addTasks, shuffle, mc, stepsFor, pick, phase, quiz, points, max, answered, total, tagOf, band, overall, review, gaps, SECTION, PLAN, MOCKS };
});
