// Note-name <-> frequency helpers. Equal temperament, A4 = 440 Hz.

const PITCH_CLASSES = {
  C: 0, "C#": 1, DB: 1, D: 2, "D#": 3, EB: 3, E: 4, F: 5,
  "F#": 6, GB: 6, G: 7, "G#": 8, AB: 8, A: 9, "A#": 10, BB: 10, B: 11,
};

export function parseNote(note) {
  const m = /^([A-Ga-g])([#b]?)(-?\d+)$/.exec(note.trim());
  if (!m) throw new Error(`Bad note: ${note}`);
  const letter = m[1].toUpperCase();
  const accidental = m[2] === "b" ? "B" : m[2];
  const octave = parseInt(m[3], 10);
  const key = (letter + accidental).toUpperCase();
  const pc = PITCH_CLASSES[key];
  if (pc === undefined) throw new Error(`Bad note: ${note}`);
  return (octave + 1) * 12 + pc;
}

export function noteToFreq(note) {
  const midi = typeof note === "number" ? note : parseNote(note);
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// VexFlow uses lowercase letters with "/" octave: "f/4", "c#/5", "eb/4".
export function noteToVexKey(note) {
  const m = /^([A-Ga-g])([#b]?)(-?\d+)$/.exec(note.trim());
  if (!m) throw new Error(`Bad note: ${note}`);
  const letter = m[1].toLowerCase();
  const accidental = m[2];
  const octave = m[3];
  return `${letter}${accidental}/${octave}`;
}
