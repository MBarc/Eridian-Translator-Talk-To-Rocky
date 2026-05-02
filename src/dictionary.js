// English -> Eridian chord lookup.
//
// Two layers:
//   1. CANON   - chord assignments explicitly written in the novel.
//   2. CURATED - chosen for Rocky's in-book vocabulary, following the rules
//                Andy Weir laid out (basic concepts get fewer notes,
//                emotional words use major/minor triads, etc.).
//
// Each entry: { chords: [[note, note, ...], ...], duration: "quarter"|"eighth" }
// `chords` is a sequence of polyphonic chords; a single-element sequence is one chord.

export const CANON = {
  // Grace plays an F major triad on the piano. Rocky calls it "love."
  love: {
    chords: [["F4", "A4", "C5"]],
    duration: "quarter",
  },
  // Csus4 -> F major -> C major. The full canonical phrase from the book.
  "i love you": {
    chords: [
      ["C4", "F4", "G4"],
      ["F4", "A4", "C5"],
      ["C4", "E4", "G4"],
    ],
    duration: "quarter",
  },
  // Csus4 -> F minor -> C major.
  "i miss you": {
    chords: [
      ["C4", "F4", "G4"],
      ["F4", "Ab4", "C5"],
      ["C4", "E4", "G4"],
    ],
    duration: "quarter",
  },
  // Sample utterance from the book: A major-fifth (below middle C),
  // then E-flat octave, then G minor 7. Used as a stylistic stand-in
  // for Rocky's name as a greeting.
  rocky: {
    chords: [
      ["A3", "E4"],
      ["Eb4", "Eb5"],
      ["G3", "Bb3", "D4", "F4"],
    ],
    duration: "quarter",
  },
};

// Helper to keep entries terse.
const w = (chords, duration = "quarter") => ({ chords, duration });

// CURATED -- thematically designed chord assignments for Rocky-vocabulary
// English words. Following the in-universe rules:
//   - Affirmation/negation: short, two-note (fifth or octave).
//   - Emotion: major triad (positive) or minor triad (negative).
//   - Question: rising interval, eighth duration (light).
//   - Concrete nouns: triads or sus chords.
//   - Big technical concepts: 4-5 note chords.
export const CURATED = {
  // --- Affirmation & negation (fewest notes for most basic concepts) ---
  yes:   w([["C4", "G4"]], "eighth"),                   // perfect fifth, bright
  no:    w([["B3", "F4"]], "eighth"),                   // tritone, dissonant
  good:  w([["C4", "E4", "G4"]]),                       // C major triad
  bad:   w([["C4", "Eb4", "G4"]]),                      // C minor triad
  ok:    w([["G4", "C5"]], "eighth"),
  okay:  w([["G4", "C5"]], "eighth"),

  // --- Emphasis / Rocky-isms ---
  amaze:  w([["F4", "A4", "C5", "E5"]]),                // F maj7, brilliant
  amazing:w([["F4", "A4", "C5", "E5"]]),
  wow:    w([["G4", "B4", "D5", "F5"]]),                // G7
  cool:   w([["E4", "G4", "B4"]]),                      // E minor triad
  fun:    w([["D4", "F#4", "A4"]]),                     // D major triad
  great:  w([["G4", "B4", "D5"]]),

  // --- Questions / interrogatives (rising contour, short) ---
  question: w([["G4", "B4"], ["D5", "F#5"]], "eighth"), // rising
  what:     w([["E4", "G4"], ["B4", "D5"]], "eighth"),
  why:      w([["D4", "F4"], ["A4", "C5"]], "eighth"),
  how:      w([["F4", "A4"], ["C5", "E5"]], "eighth"),
  when:     w([["C4", "E4"], ["G4", "B4"]], "eighth"),
  where:    w([["A3", "C4"], ["E4", "G4"]], "eighth"),
  who:      w([["G3", "B3"], ["D4", "F#4"]], "eighth"),

  // --- Pronouns / very common short words (small chords, eighth) ---
  i:    w([["C4"]], "eighth"),
  you:  w([["G4"]], "eighth"),
  me:   w([["C4"]], "eighth"),
  we:   w([["C4", "G4"]], "eighth"),
  he:   w([["E4"]], "eighth"),
  she:  w([["A4"]], "eighth"),
  it:   w([["D4"]], "eighth"),
  they: w([["E4", "B4"]], "eighth"),
  the:  w([["F4"]], "eighth"),
  a:    w([["G3"]], "eighth"),
  an:   w([["G3"]], "eighth"),
  is:   w([["E4", "G4"]], "eighth"),
  are:  w([["E4", "G4"]], "eighth"),
  am:   w([["E4", "G4"]], "eighth"),
  not:  w([["B3", "F4"]], "eighth"),
  and:  w([["F4", "A4"]], "eighth"),
  or:   w([["D4", "G4"]], "eighth"),
  to:   w([["G4"]], "eighth"),
  of:   w([["F4"]], "eighth"),
  in:   w([["E4"]], "eighth"),
  on:   w([["D4"]], "eighth"),

  // --- Greetings / social ---
  hello:   w([["C4", "E4", "G4"], ["F4", "A4", "C5"]]),  // C -> F, plagal opening
  hi:      w([["C5", "G5"]], "eighth"),
  bye:     w([["G4", "E4", "C4"]]),                      // descending
  goodbye: w([["G4", "E4", "C4"], ["F4", "D4", "Bb3"]]),
  thanks:  w([["F4", "A4", "C5"]]),                      // F major
  please:  w([["G4", "C5", "E5"]]),
  sorry:   w([["A3", "C4", "E4"]]),                      // A minor
  friend:  w([["F4", "A4", "C5", "E5"]]),                // F maj7, warm
  human:   w([["C4", "E4", "G4", "B4"]]),                // C maj7
  eridian: w([["F#3", "A3", "C#4", "E4"]]),              // F# minor 7

  // --- Emotions ---
  happy:    w([["D4", "F#4", "A4", "C#5"]]),             // D maj7
  sad:      w([["A3", "C4", "E4", "G4"]]),               // A minor 7
  angry:    w([["F#3", "A3", "C4", "Eb4"]]),             // F# diminished
  scared:   w([["B3", "D4", "F4"]]),                     // B diminished
  afraid:   w([["B3", "D4", "F4"]]),
  hungry:   w([["E4", "G4", "Bb4"]]),
  tired:    w([["G3", "Bb3", "D4"]]),
  surprised:w([["C5", "E5", "G5", "B5"]], "eighth"),

  // --- Verbs Rocky uses ---
  miss:   w([["F4", "Ab4", "C5"]]),                       // F minor
  like:   w([["F4", "A4", "C5"]]),                        // F major
  love:   w([["F4", "A4", "C5"]]),                        // also in CANON, kept here for completeness
  want:   w([["G4", "B4", "D5"]]),
  need:   w([["A4", "C5", "E5"]]),
  have:   w([["C4", "E4", "G4"]]),
  see:    w([["E4", "G4", "B4"]]),
  hear:   w([["D4", "F#4", "A4"]]),
  speak:  w([["G4", "B4", "D5", "F5"]]),
  talk:   w([["G4", "B4", "D5"]]),
  go:     w([["C4", "G4"]], "eighth"),
  come:   w([["G4", "C4"]], "eighth"),
  stay:   w([["F4", "A4"]]),
  stop:   w([["E4", "Bb4"]], "eighth"),
  start:  w([["C4", "G4", "C5"]]),
  help:   w([["G4", "C5", "E5"]]),
  fix:    w([["E4", "G4", "C5"]]),
  break:  w([["F#4", "A4", "C5", "Eb5"]]),
  make:   w([["D4", "F#4", "A4"]]),
  do:     w([["C4", "E4"]], "eighth"),
  think:  w([["A3", "C4", "E4", "G4"]]),
  know:   w([["G3", "B3", "D4", "F4"]]),
  eat:    w([["C4", "E4"]], "eighth"),
  sleep:  w([["A3", "C4"]]),

  // --- Concrete nouns Rocky and Grace deal with ---
  ship:     w([["G3", "B3", "D4", "F4"]]),                // G7
  sun:      w([["C5", "E5", "G5"]]),                      // bright C major up high
  star:     w([["E5", "G5", "B5"]]),
  planet:   w([["D4", "F#4", "A4", "C5"]]),               // D7
  earth:    w([["C4", "E4", "G4"]]),
  erid:     w([["F#3", "A3", "C#4"]]),                    // F# minor
  space:    w([["C3", "G3", "C4"]], "whole"),
  fire:     w([["F#4", "A#4", "C#5"]]),
  hot:      w([["G4", "B4", "D5"]], "eighth"),
  cold:     w([["G3", "Bb3", "D4"]], "eighth"),
  light:    w([["C5", "E5", "G5"]], "eighth"),
  dark:     w([["C3", "Eb3", "G3"]]),
  water:    w([["D4", "F4", "A4"]]),
  air:      w([["G4", "B4", "D5"]], "eighth"),
  food:     w([["F4", "A4", "C5"]]),
  rock:     w([["C3", "E3", "G3"]]),                      // low, solid
  metal:    w([["E3", "G3", "B3", "D4"]]),
  engine:   w([["C3", "E3", "G3", "Bb3", "D4"]]),
  fuel:     w([["F3", "A3", "C4", "Eb4"]]),
  oxygen:   w([["G4", "B4", "D5", "F5", "A5"]]),
  hydrogen: w([["F4", "A4", "C5", "E5", "G5"]]),

  // --- Project Hail Mary specifics ---
  taumoeba:  w([["A3", "C#4", "E4", "G4", "B4"]]),
  astrophage:w([["F3", "Ab3", "C4", "Eb4", "G4"]]),
  science:   w([["C4", "E4", "G4", "B4", "D5"]]),
  math:      w([["G3", "B3", "D4", "F#4"]]),
  number:    w([["E4", "G4", "B4"]]),
  time:      w([["A3", "C4", "E4", "G4"]]),
  day:       w([["C5", "E5", "G5"]]),
  night:     w([["A3", "C4", "E4"]]),

  // --- Numbers (Eridians use base 6, but expose decimal too) ---
  zero:  w([["C4"]], "eighth"),
  one:   w([["D4"]], "eighth"),
  two:   w([["E4"]], "eighth"),
  three: w([["F4"]], "eighth"),
  four:  w([["G4"]], "eighth"),
  five:  w([["A4"]], "eighth"),
  six:   w([["B4"]], "eighth"),
  seven: w([["C5"]], "eighth"),
  eight: w([["D5"]], "eighth"),
  nine:  w([["E5"]], "eighth"),

  // --- Misc ---
  big:    w([["C3", "C4", "C5"]]),                        // big = wide span
  small:  w([["C5", "D5"]], "eighth"),                    // small = narrow
  fast:   w([["E5", "G5"]], "eighth"),
  slow:   w([["E3", "G3"]]),
  more:   w([["C4", "E4", "G4", "B4"]]),
  less:   w([["A3", "C4", "E4"]]),
};

// Mark sources so the UI can label each word card.
export const SOURCE = Object.freeze({
  CANON: "canon",
  CURATED: "curated",
  PROCEDURAL: "procedural",
});

// Two-stage lookup. Returns null if neither layer matches; the translator
// then falls back to procedural generation.
export function lookup(token) {
  const key = token.toLowerCase();
  if (CANON[key])   return { ...CANON[key],   source: SOURCE.CANON };
  if (CURATED[key]) return { ...CURATED[key], source: SOURCE.CURATED };
  return null;
}

// Look up a multi-word phrase first (so "i love you" beats word-by-word).
// Returns the matching canonical phrase entry, or null.
export function lookupPhrase(text) {
  const key = text.toLowerCase().trim().replace(/\s+/g, " ");
  if (CANON[key])   return { ...CANON[key],   source: SOURCE.CANON, phrase: key };
  if (CURATED[key]) return { ...CURATED[key], source: SOURCE.CURATED, phrase: key };
  return null;
}

// Convenience: list of all canonical phrases (multi-word) for the matcher.
export const CANONICAL_PHRASES = Object.keys(CANON).filter((k) => k.includes(" "));
