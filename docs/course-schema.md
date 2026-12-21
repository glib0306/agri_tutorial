# Course content schema (AgroRobot Academy · Learn section)

Courses are plain JavaScript files in `js/courses/`, loaded with `<script>` tags so the site works from `file://`.
Each file registers one or more courses:

```js
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.courses = AR.courses || [];
  AR.courses.push({ /* course object */ });
})();
```

## Course

| Field | Type | Notes |
|---|---|---|
| `id` | string | Stable, never reused, e.g. `"crs-electricity"` |
| `slug` | string | URL-safe, unique across all courses |
| `title` | string | |
| `subject` | string | One of: `electrical`, `programming`, `embedded`, `communication`, `web`, `bioenergy`, `agriculture`, `mechanical`, `mathematics` |
| `level` | string | `beginner` / `intermediate` / `advanced` |
| `hours` | number | Estimated study time |
| `summary` | string | One or two sentences |
| `prerequisites` | string[] | Course slugs. Must not form a cycle |
| `revision` | string | Semantic version, e.g. `"1.0.0"` |
| `updated` | string | `YYYY-MM-DD` |
| `license` | string | `"CC BY 4.0 (original content)"` unless otherwise stated |
| `review` | object | `{ status: 'draft' \| 'in-review' \| 'approved' \| 'published', reviewer: null \| string, date: null \| string }`. Use `draft` with `reviewer: null`; content is not human-reviewed yet |
| `safetyCritical` | boolean | `true` if lessons give procedures where mistakes can hurt people (mains, batteries, gas) |
| `modules` | Module[] | |

## Module

`{ title: string, lessons: Lesson[] }`

## Lesson

| Field | Type | Notes |
|---|---|---|
| `id` | string | Stable, unique across all courses, e.g. `"ls-ohms-law"` |
| `slug` | string | Unique within the course |
| `title` | string | |
| `minutes` | number | |
| `objectives` | string[] | "After this lesson you can …" |
| `prerequisites` | string[] | Lesson ids (optional) |
| `body` | string | HTML. Allowed: `p h3 h4 ul ol li table tr th td strong em code sub sup a br div.note div.warning div.danger div.info div.table-wrap div.diagram`. No `<script>`, no inline event handlers, no external images, no `style` attributes |
| `formulas` | Formula[] | Optional |
| `examples` | Example[] | At least one per lesson where it makes sense |
| `mistakes` | string[] | Common mistakes |
| `summary` | string | |
| `references` | `{ title, url }[]` | Real, stable sources such as datasheets, standards bodies or official documentation. Never invent URLs |
| `exercises` | Exercise[] | At least two per lesson |
| `glossary` | string[] | Glossary term ids used in this lesson (optional) |

## Formula (equation record)

`{ id, name, expression, variables: [{ symbol, meaning, unit }], assumptions: string[], validity: string, example: string }`.
`expression` is plain text with Unicode (e.g. `"V = I · R"`). `example` is a worked calculation with numbers and units.

## Example

`{ title, lang, code, runnable }`

- `lang`: `html`, `css`, `js`, `cpp` (Arduino), `python`, `text`, `ini`.
- `runnable`: `"web"` for a self-contained HTML document that runs in the sandboxed playground (no network, no external files, no `fetch`, no `localStorage`); otherwise `false`.
- Arduino examples (`cpp`) **must compile**. Board, libraries and versions go in `board` and `libs`, e.g. `board: 'uno'`, `libs: ['adafruit/DHT sensor library@1.4.6']`. The maintainer compiles them with PlatformIO and records the result.

## Exercise

| `type` | Fields |
|---|---|
| `mc` | `prompt, options: string[], answer: number (index), explanation` |
| `multi` | `prompt, options: string[], answer: number[] (indices), explanation` |
| `numeric` | `prompt, answer: number, tolerance: number (absolute), unit: string, explanation` |
| `short` | `prompt, accept: string[] (lower-case accepted answers, compared after trim + lower-case), explanation` |
| `fill` | `prompt` containing `___` once, `accept: string[]`, `explanation` |

Every exercise has a stable `id` (unique across all courses) and an `explanation` shown after submission. Numeric answers must be worked out exactly and stated with units in the explanation.

## Glossary

`AR.glossary = AR.glossary || {}; AR.glossary['term-id'] = { term, definition, related: ['term-id', …] }`

## Projects

`AR.projects = AR.projects || []; AR.projects.push({ id, slug, title, subject, level, hours, objective, requirements: string[], architecture: string (HTML), bom: [{ part, qty, note }], milestones: [{ title, tasks: string[] }], rubric: [{ criterion, points, levels: string }], starter: [{ name, lang, code }], solution: [{ name, lang, code }], risks: string[], tests: string[], revision, updated, license })`.

`solution` is hidden until the learner clicks "Reveal". Starter and solution Arduino code must compile.

## Content rules

- Original wording only. Do not copy W3Schools or any other site's text, examples or branding.
- Facts must be correct. If a number depends on a specific part, name the part and its datasheet.
- Safety: mains voltage, lithium batteries, flammable gas and similar topics get a `danger` box with the limits stated.
- Educational examples are not validated engineering designs, and the text must say so where it matters.
