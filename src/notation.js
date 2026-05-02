// VexFlow staff rendering. VexFlow is loaded globally from a <script> tag
// in index.html (no npm install, no bundler).

import { noteToVexKey } from "./music.js";

function getVF() {
  const VF = window.Vex && window.Vex.Flow;
  if (!VF) throw new Error("VexFlow not loaded");
  return VF;
}

// Map our duration tokens to VexFlow duration codes.
function durationCode(d) {
  switch (d) {
    case "eighth": return "8";
    case "quarter": return "q";
    case "half": return "h";
    case "whole": return "w";
    default: return "q";
  }
}

// Render a single word's chord sequence onto a staff inside `container`.
// Multiple chords in the sequence become consecutive notes on the same staff.
export function renderWord(container, word) {
  container.innerHTML = "";
  const VF = getVF();

  const chordCount = word.chords.length;
  const width = Math.max(120, 60 + chordCount * 55);
  const height = 110;

  const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
  renderer.resize(width, height);
  const ctx = renderer.getContext();
  ctx.setFont("Arial", 10);

  const stave = new VF.Stave(0, 6, width);
  stave.addClef("treble");
  stave.setContext(ctx).draw();

  const dur = durationCode(word.duration);
  const notes = word.chords.map((chord) => {
    // Sort low -> high for VexFlow's ordering; collect any accidentals.
    const keys = chord.map(noteToVexKey).sort((a, b) => compareKeys(a, b));
    const note = new VF.StaveNote({ clef: "treble", keys, duration: dur });
    keys.forEach((k, idx) => {
      const acc = accidentalFor(k);
      if (acc) note.addModifier(new VF.Accidental(acc), idx);
    });
    return note;
  });

  const voice = new VF.Voice({ num_beats: notes.length, beat_value: 4 });
  voice.setStrict(false);
  voice.addTickables(notes);
  new VF.Formatter().joinVoices([voice]).format([voice], width - 50);
  voice.draw(ctx, stave);
}

// Compare two VexFlow keys like "f#/4" by absolute pitch.
const STEP_TO_INDEX = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
function keyToMidi(key) {
  const m = /^([a-g])([#b]?)\/(-?\d+)$/.exec(key);
  if (!m) return 0;
  const letter = m[1];
  const acc = m[2];
  const octave = parseInt(m[3], 10);
  let pc = STEP_TO_INDEX[letter];
  if (acc === "#") pc += 1;
  if (acc === "b") pc -= 1;
  return (octave + 1) * 12 + pc;
}
function compareKeys(a, b) { return keyToMidi(a) - keyToMidi(b); }
function accidentalFor(key) {
  const m = /^[a-g]([#b]?)\//.exec(key);
  if (!m) return null;
  return m[1] || null;
}
