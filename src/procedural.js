// Deterministic chord generation for words not in the dictionary.
//
// In-universe rules we honour:
//   - Simpler concepts get fewer notes; more complex ones get more.
//     We map word length -> chord size (2..5 notes).
//   - Eridian uses fifths, octaves, minor sevenths, sus chords, triads.
//     We pick chord shapes from a small canonical set.
//   - Short words use eighth-note duration; longer words use quarter notes.

// FNV-1a 32-bit hash. Pure & deterministic.
function hash32(str) {
  let h = 0x811c9dc5 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

// Roots within a comfortable register; mostly diatonic with a few chromatic
// neighbours so unusual words sound a bit alien.
const ROOTS = ["C", "D", "Eb", "E", "F", "F#", "G", "A", "Bb", "B"];
const OCTAVES = [3, 4, 4, 4, 5];

// Each shape is a list of intervals (semitones above the root).
// Listed in roughly ascending complexity. The hash picks one.
const SHAPES = [
  // 2-note "phonemes"
  [0, 7],          // perfect fifth
  [0, 12],         // octave
  [0, 5],          // perfect fourth
  // 3-note triads
  [0, 4, 7],       // major triad
  [0, 3, 7],       // minor triad
  [0, 5, 7],       // sus4
  [0, 2, 7],       // sus2
  [0, 4, 8],       // augmented
  [0, 3, 6],       // diminished
  // 4-note 7th chords
  [0, 4, 7, 10],   // dominant 7
  [0, 4, 7, 11],   // major 7
  [0, 3, 7, 10],   // minor 7
  [0, 3, 6, 9],    // dim 7
  [0, 5, 7, 10],   // 7sus4
  // 5-note voicings (Eridian's max simultaneous notes)
  [0, 4, 7, 11, 14],   // maj9
  [0, 3, 7, 10, 14],   // m9
  [0, 4, 7, 10, 14],   // 9
  [0, 5, 7, 10, 14],   // 9sus4
];

const NOTE_NAMES = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "G#", "A", "Bb", "B"];

function midiToName(midi) {
  const pc = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  return `${NOTE_NAMES[pc]}${octave}`;
}

function rootMidi(rootName, octave) {
  const pcMap = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11 };
  const pc = pcMap[rootName];
  return (octave + 1) * 12 + pc;
}

// Generate a single chord deterministically from `word`.
// The same word will always produce the same chord.
export function generateChord(word) {
  const key = word.toLowerCase();
  const h = hash32(key);

  // Word length picks the rough chord-size band; hash picks the exact shape.
  // length 1-3  -> 2-note shapes (indices 0..2)
  // length 4-5  -> 3-note shapes (indices 3..8)
  // length 6-8  -> 4-note shapes (indices 9..13)
  // length 9+   -> 5-note shapes (indices 14..)
  const len = key.length;
  let lo, hi;
  if (len <= 3)      { lo = 0;  hi = 3; }
  else if (len <= 5) { lo = 3;  hi = 9; }
  else if (len <= 8) { lo = 9;  hi = 14; }
  else               { lo = 14; hi = SHAPES.length; }

  const shape = SHAPES[lo + (h % (hi - lo))];
  const root = ROOTS[(h >>> 8) % ROOTS.length];
  const octave = OCTAVES[(h >>> 16) % OCTAVES.length];

  const baseMidi = rootMidi(root, octave);
  const notes = shape.map((interval) => midiToName(baseMidi + interval));

  // Short words ride higher and shorter; long words sit lower and held.
  const duration = len <= 3 ? "eighth" : len <= 8 ? "quarter" : "half";

  return { chords: [notes], duration };
}
