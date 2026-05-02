# Test Phrases for the Eridian Translator

A reference list to exercise every translation path. Type these into the app
to verify behaviour. Three layers, in priority order:

- **CANON** &mdash; chord assignments taken directly from *Project Hail Mary*.
- **CURATED** &mdash; hand-authored chord assignments for Rocky-vocabulary
  English words.
- **PROCEDURAL** &mdash; deterministic hash-based fallback for any other word.

The card colour-coded left border in the UI tells you which layer fired
(orange = canon, green = curated, purple = procedural).

---

## 1. Canonical (4 entries)

These are the **only** chord assignments Andy Weir explicitly wrote into the
novel. They should always render with an orange left border.

| Type this | Expected chords |
| --- | --- |
| `love` | F&ndash;A&ndash;C |
| `I love you` | C&ndash;F&ndash;G &rarr; F&ndash;A&ndash;C &rarr; C&ndash;E&ndash;G |
| `I miss you` | C&ndash;F&ndash;G &rarr; F&ndash;Ab&ndash;C &rarr; C&ndash;E&ndash;G |
| `Rocky` | A&ndash;E &rarr; Eb&ndash;Eb &rarr; G&ndash;Bb&ndash;D&ndash;F |

---

## 2. Curated (127 entries)

Grouped by theme. Each should render green.

### Affirmation, negation, judgement
`yes` &nbsp; `no` &nbsp; `good` &nbsp; `bad` &nbsp; `ok` &nbsp; `okay`

### Emphasis / Rocky-isms
`amaze` &nbsp; `amazing` &nbsp; `wow` &nbsp; `cool` &nbsp; `fun` &nbsp; `great`

### Question words (rising contour, eighth notes)
`question` &nbsp; `what` &nbsp; `why` &nbsp; `how` &nbsp; `when` &nbsp; `where` &nbsp; `who`

### Pronouns
`I` &nbsp; `you` &nbsp; `me` &nbsp; `we` &nbsp; `he` &nbsp; `she` &nbsp; `it` &nbsp; `they`

### Articles, copulas, conjunctions, prepositions
`the` &nbsp; `a` &nbsp; `an` &nbsp; `is` &nbsp; `are` &nbsp; `am` &nbsp; `not` &nbsp; `and` &nbsp; `or` &nbsp; `to` &nbsp; `of` &nbsp; `in` &nbsp; `on`

### Greetings & social
`hello` &nbsp; `hi` &nbsp; `bye` &nbsp; `goodbye` &nbsp; `thanks` &nbsp; `please` &nbsp; `sorry` &nbsp; `friend` &nbsp; `human` &nbsp; `eridian`

### Emotions
`happy` &nbsp; `sad` &nbsp; `angry` &nbsp; `scared` &nbsp; `afraid` &nbsp; `hungry` &nbsp; `tired` &nbsp; `surprised`

### Verbs
`miss` &nbsp; `like` &nbsp; `love` &nbsp; `want` &nbsp; `need` &nbsp; `have` &nbsp; `see` &nbsp; `hear` &nbsp; `speak` &nbsp; `talk` &nbsp; `go` &nbsp; `come` &nbsp; `stay` &nbsp; `stop` &nbsp; `start` &nbsp; `help` &nbsp; `fix` &nbsp; `break` &nbsp; `make` &nbsp; `do` &nbsp; `think` &nbsp; `know` &nbsp; `eat` &nbsp; `sleep`

### Concrete nouns / setting
`ship` &nbsp; `sun` &nbsp; `star` &nbsp; `planet` &nbsp; `earth` &nbsp; `erid` &nbsp; `space` &nbsp; `fire` &nbsp; `hot` &nbsp; `cold` &nbsp; `light` &nbsp; `dark` &nbsp; `water` &nbsp; `air` &nbsp; `food` &nbsp; `rock` &nbsp; `metal` &nbsp; `engine` &nbsp; `fuel` &nbsp; `oxygen` &nbsp; `hydrogen`

### Project Hail Mary specifics
`taumoeba` &nbsp; `astrophage` &nbsp; `science` &nbsp; `math` &nbsp; `number` &nbsp; `time` &nbsp; `day` &nbsp; `night`

### Numbers (decimal, single-note)
`zero` &nbsp; `one` &nbsp; `two` &nbsp; `three` &nbsp; `four` &nbsp; `five` &nbsp; `six` &nbsp; `seven` &nbsp; `eight` &nbsp; `nine`

### Misc descriptors
`big` &nbsp; `small` &nbsp; `fast` &nbsp; `slow` &nbsp; `more` &nbsp; `less`

---

## 3. Procedural (anything else)

These should render with a **purple** left border. The same word always
produces the same chord (deterministic hash).

`refrigerator` &nbsp; `quantum` &nbsp; `breakfast` &nbsp; `mountain` &nbsp;
`elephant` &nbsp; `xyzzy` &nbsp; `kerfuffle` &nbsp; `serendipity` &nbsp;
`octopus` &nbsp; `pneumonia` &nbsp; `archipelago` &nbsp; `whisper`

**Determinism check:** type `refrigerator refrigerator refrigerator` &mdash;
all three cards must show identical chords.

**Length scaling check:** type `at cat catch catcher`. Chord size should grow
with word length:
- `at` (2 letters) &rarr; 2-note chord (eighth)
- `cat` (3 letters) &rarr; 2-note chord (eighth)
- `catch` (5 letters) &rarr; 3-note triad (quarter)
- `catcher` (7 letters) &rarr; 4-note 7th chord (quarter)

---

## 4. Composite sentences (mix all three layers)

| Input | What you should see |
| --- | --- |
| `I love you` | One **canon** card spanning the whole phrase (3 chords). |
| `I love you Rocky` | One **canon** "i love you" card + one **canon** "rocky" card. |
| `I love you, friend` | Canon "i love you" + curated "friend". |
| `I miss the engine fuel` | Canon "i miss" partial fail &mdash; should fall through to per-word: curated `i`, `miss`, `the`, `engine`, `fuel`. |
| `hello friend, I love you` | Curated `hello`, `friend`, then canonical `i love you`. |
| `taumoeba is bad` | Three curated cards. |
| `astrophage make engine fail` | Curated `astrophage`, `make`, `engine`, then **procedural** `fail`. |
| `the refrigerator is cold` | Curated `the` + procedural `refrigerator` + curated `is` + curated `cold`. |
| `amaze amaze amaze` | Three identical curated cards (Rocky's emphasis-by-tripling). |
| `bad bad bad` | Three identical curated cards. |

---

## 5. Edge cases

| Input | Expected behaviour |
| --- | --- |
| `Hello, friend.` (with comma + period) | Punctuation stripped &mdash; same as `hello friend`. |
| `HELLO FRIEND` (uppercase) | Lookup is case-insensitive &mdash; identical to lowercase. |
| `why are you sad?` | 4 word cards + a final eighth-note rising "?" card. |
| `?` alone | One bare question-contour card (no preceding words). |
| `   ` (whitespace only) | Empty output, Play All disabled. |
| `I LOVE YOU rocky` (mixed case + canon phrase + canon word) | Canon "i love you" + canon "rocky". |
| `i  love   you` (extra spaces) | Still matches canonical phrase. |
| `loveyou` (no space) | Procedural &mdash; not the canonical phrase. |
| `I love you?` | Canon phrase + question-contour card. |

---

## 6. Audio sanity checks

For each of these, listen rather than read:

- **`good`** &mdash; bright C major triad, three notes ringing simultaneously.
- **`bad`** &mdash; same root, minor third instead &mdash; should sound darker.
- **`question`** &mdash; two short eighth-note chords, second is higher than first.
- **`engine`** &mdash; five notes at once (densest chord in the curated set).
- **`I love you`** &mdash; three distinct chord events in sequence, each
  polyphonic. The middle one (F major) is the same chord as `love` alone.
- **`I miss you`** vs **`I love you`** &mdash; only the middle chord differs
  (F minor vs F major). The minor third is the only audible change.
