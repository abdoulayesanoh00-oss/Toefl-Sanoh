# TOEFL Sanoh

A complete web app to prepare for the **2026 TOEFL iBT**, from B2 to C1. Everything is in English. It installs on a phone and works offline.

## The path

1. **Read**: 45 lessons on the test, the four skills, C1 grammar and vocabulary
2. **Recall**: write what you remember, then compare it with the key points
3. **Quiz**: immediate correction
4. **Flashcards**: 361 words that return after 1, 3, 7, 16 and 35 days
5. **Mock tests**: full test or single section, timed, with adaptive Reading and Listening modules and estimated bands from 1 to 6

All twelve task types of the 2026 format can also be practiced one by one. Listening texts are read by the voices of the device. Spoken answers are recorded for self-evaluation and never leave the device.

## Put it online with GitHub Pages

**Settings**, **Pages**, **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.

## Limits

- The content is original. It was written with AI from the public description of the test, and has not been reviewed by an examiner.
- Bands are rough estimates: ETS does not publish a conversion table.
- Writing and Speaking are scored by the learner with a simplified rubric. The app only detects frequent mistakes.

## Development

No dependencies.

```sh
python3 -m http.server 8000   # then open http://localhost:8000
node --test                   # checks the content, the composition of tests and the marking
```

| File | Role |
| --- | --- |
| `course/` | Lessons: `@ part, title`, `& tag`, `= subtitle`, `> example`, `~ trap`, `? question` with its key points |
| `bank/` | Vocabulary, grammar, reading, listening, writing and speaking tasks. The format is described at the top of each file |
| `js/bank.js` | Questions, test composition, marking, automatic comments |
| `js/course.js` | Lessons and recall check |
| `js/audio.js` | Speech and recording |
| `js/app.js` | Interface |

Rewording a question resets its saved statistics, because its identifier depends on its text.

Independent app, not affiliated with or endorsed by ETS. TOEFL and TOEFL iBT are registered trademarks of ETS.
