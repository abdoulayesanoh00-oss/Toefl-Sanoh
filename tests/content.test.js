const test = require('node:test');
const assert = require('node:assert/strict');
const B = require('../js/bank.js');
for (const f of ['vocabulary', 'grammar', 'reading', 'listening', 'production']) require(`../bank/${f}.js`);
const C = require('../js/course.js');
for (const n of [1, 2]) require(`../course/part${n}.js`);
C.link();
const count = (list, k) => list.reduce((o, x) => { o[x[k]] = (o[x[k]] || 0) + 1; return o; }, {});

test('every question has four different options and an explanation', () => {
  for (const q of B.questions) {
    assert.equal(new Set(q.options.map((o) => o.toLowerCase())).size, 4, q.stem);
    assert.ok(q.why && q.stem, q.stem);
    assert.ok(q.options.every(Boolean), q.stem);
  }
});
test('the right answer is not given away by its length', () => {
  const qs = B.questions.filter((q) => q.set);
  const longest = qs.filter((q) => q.options.slice(1).every((o) => o.length < q.options[0].length)).length;
  assert.ok(longest / qs.length < 0.45, `right answer is the longest in ${Math.round((longest / qs.length) * 100)}%`);
});
test('every question leads to a lesson, and every tag of a lesson to content', () => {
  for (const q of B.questions) assert.ok(q.lesson, q.tags[0]);
  for (const c of C.lessons) {
    for (const t of c.tags) assert.ok(B.questions.some((q) => q.tags.includes(t)) || ['reading:ctw', 'writing:build', 'speaking:repeat'].includes(t), t);
    const n = c.pool.questions.length + c.pool.sets.length * 10 + c.pool.tasks.length;
    assert.ok(n >= 10, `${c.title}: ${n}`);
    assert.ok(c.recall.length >= 2 && c.recall.every((r) => r.points.length), c.title);
    assert.ok(c.length >= 380, `${c.title}: ${c.length} words`);
    assert.ok(c.blocks.every((b) => (b.text.match(/\*\*/g) || []).length % 2 === 0), c.title);
  }
});
test('each Complete the Words paragraph has ten gaps and an intact first sentence', () => {
  for (const s of B.sets.filter((x) => x.type === 'ctw')) {
    assert.equal(s.answers.length, 10, s.title);
    assert.ok(s.answers.every((a) => /^[a-z]+$/.test(a)), s.title);
    const text = s.parts.map((p) => (p.gap === undefined ? p.text : p.text + s.answers[p.gap] + p.after)).join('');
    assert.equal(text, s.text.join(' '));
  }
});
test('inserted sentences have four marked places in the text', () => {
  for (const q of B.questions.filter((x) => x.kind === 'insert')) {
    const text = B.setById.get(q.set).text.join(' ');
    for (const l of 'ABCD') assert.equal(text.split(`[${l}]`).length, 2, q.stem);
    assert.deepEqual(B.mc(q.id).order.map((i) => q.options[i]), ['A', 'B', 'C', 'D']);
  }
});
test('mock modules have the official shape', () => {
  for (const upper of [true, false]) for (let i = 0; i < 20; i++) {
    const size = (c) => B.total(B.phase(c, {}, upper).steps).of;
    assert.deepEqual(['R1', 'R2', 'L1', 'L2'].map(size), [20, 20, 18, 16]);
    assert.deepEqual(['W1', 'W2', 'W3', 'S1', 'S2'].map((c) => B.phase(c, {}).steps.length), [10, 1, 1, 7, 4]);
  }
  assert.deepEqual(['R1', 'R2', 'L2', 'W2', 'S2'].map((c) => B.phase(c, {}, true).upper), [undefined, true, true, undefined, undefined]);
  assert.ok(B.phase('R2', {}, true).items.every((id) => B.setById.get(id).level === 2));
  assert.ok(B.phase('L2', {}, false).items.every((id) => B.setById.get(id).level === 1));
});
test('four mocks in a row never repeat a text or a recording', () => {
  const seen = {};
  for (let m = 0; m < 4; m++) for (const c of ['R1', 'R2', 'L1', 'L2', 'W1', 'W2', 'W3', 'S1', 'S2']) {
    for (const id of B.phase(c, seen, true).items) { assert.ok(!seen[id], `${c} mock ${m + 1}`); seen[id] = 1; }
  }
});
test('marking', () => {
  const s = B.sets.find((x) => x.type === 'ctw');
  assert.equal(B.points({ k: 'ctw', id: s.id, a: s.answers.map((a, i) => (i < 7 ? a.toUpperCase() : 'zz')) }), 7);
  assert.equal(B.points({ k: 'build', mix: [1, 0, 2], a: [0, 1, 2] }), 1);
  assert.equal(B.points({ k: 'build', mix: [1, 0, 2], a: [1, 0, 2] }), 0);
  assert.equal(B.band('Reading', 0.8, true), 5);
  assert.equal(B.band('Reading', 1, false), 4);
  assert.equal(B.overall([6, 5.5, 4.5, 4]), 5);
});
test('comments on a text find typical slips and stay quiet on the model answers', () => {
  assert.equal(B.review('I am agree. He gave me informations despite of the rain, and he have time.').slips.length, 4);
  for (const t of B.tasks.filter((x) => x.model?.length)) {
    const r = B.review(t.model.join('\n'));
    assert.deepEqual(r.slips, [], t.title);
    assert.ok(r.words >= 95, `${t.title}: ${r.words}`);
  }
});
test('recall check', () => {
  assert.ok(C.covered('average of the four sections', 'It is the average of four sections'));
  assert.ok(!C.covered('average of the four sections', 'nothing'));
});
if (process.env.SHOW) {
  console.log(B.questions.length, 'questions', count(B.sets, 'type'), count(B.tasks, 'type'), B.words.length, 'words', C.lessons.length, 'lessons', C.lessons.reduce((t, c) => t + c.length, 0), 'words of course');
  console.log(C.lessons.map((c) => `${c.id}:${c.length}/${c.pool.questions.length}`).join('  '));
  for (const s of B.sets.filter((x) => x.type === 'ctw').slice(9, 12)) console.log(s.parts.map((p) => (p.gap === undefined ? p.text : p.text + '_'.repeat(s.answers[p.gap].length) + p.after)).join(''));
}
