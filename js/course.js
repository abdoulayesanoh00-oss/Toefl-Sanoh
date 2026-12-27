/* Course: turns the files in course/ into lessons and links them to the bank. Format in README.md. */
(function (root, make) {
  const m = make(root.Bank);
  if (typeof module === 'object' && module.exports) module.exports = m;
  root.Course = m;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Bank) {
  'use strict';
  const PARTS = { T: 'Know the test', R: 'Reading', L: 'Listening', W: 'Writing', S: 'Speaking', G: 'Grammar', V: 'Vocabulary' };
  const lessons = [];
  const byId = new Map();
  const plain = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

  function add(text) {
    let c = null;
    for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
      const sign = /^[@&=>~?] /.test(line) ? line[0] : '';
      const rest = sign ? line.slice(2).trim() : line;
      if (sign === '@') {
        const [part, title] = rest.split('|').map((x) => x.trim());
        c = { id: `${part}-${plain(title).replace(/[^a-z0-9]+/g, '-').slice(0, 40)}`, part, title, tags: [], blocks: [], recall: [], words: [], pool: { questions: [], sets: [], tasks: [] } };
        if (byId.has(c.id)) throw new Error(`Duplicate lesson: ${title}`);
        lessons.push(c);
        byId.set(c.id, c);
      } else if (sign === '&') c.tags.push(rest);
      else if (sign === '?') {
        const [question, points] = rest.split(/ \| /);
        c.recall.push({ question, points: points.split(' ; ').map((x) => x.trim()) });
      } else c.blocks.push({ type: { '=': 'title', '>': 'example', '~': 'trap' }[sign] || 'text', text: rest });
    }
  }

  /** Links lessons to questions by tag. Call once, after every file is loaded. */
  function link() {
    const owner = new Map();
    for (const c of lessons) for (const t of c.tags) {
      if (owner.has(t)) throw new Error(`Tag used twice: ${t}`);
      owner.set(t, c);
    }
    for (const q of Bank.questions) {
      q.lesson = owner.get(q.tags[0])?.id;
      for (const t of q.tags) owner.get(t)?.pool.questions.push(q);
    }
    for (const c of lessons) {
      if (c.tags.includes('reading:ctw')) c.pool.sets = Bank.sets.filter((s) => s.type === 'ctw');
      if (c.tags.includes('writing:build')) c.pool.tasks = Bank.tasks.filter((t) => t.type === 'build');
      c.words = Bank.words.filter((w) => c.tags.includes(`vocab:${w.unit}`));
      const all = [...c.blocks.map((b) => b.text), ...c.words.map((w) => `${w.word} ${w.definition} ${w.example}`)].join(' ');
      c.length = all.split(/\s+/).length;
      c.minutes = Math.max(1, Math.round(c.length / 170));
    }
    lessons.owner = owner;
  }
  const lessonOf = (tag) => lessons.owner.get(tag) || lessons.owner.get({ 'writing:email': 'facts:writing an email', 'writing:discussion': 'facts:the academic discussion', 'speaking:interview': 'facts:the interview' }[tag]);

  const roots = (s) => plain(s).match(/[a-z0-9]{2,}/g)?.filter((w) => !/^(the|an|of|to|in|on|and|or|for|is|are|be|with|by|at|as|it|that|this|from|not|no|you|your|must|than)$/.test(w)).map((w) => w.slice(0, 5)) || [];
  /** True when at least half of the key words of a point appear in the learner's answer. */
  function covered(point, text) {
    const said = new Set(roots(text));
    const need = [...new Set(roots(point.split(': ')[0]))];
    return need.length > 0 && need.filter((w) => said.has(w)).length / need.length >= 0.5;
  }
  return { PARTS, lessons, byId, add, link, lessonOf, covered, plain };
});
