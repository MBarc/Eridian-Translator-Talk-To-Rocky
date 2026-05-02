// Polyphonic chord playback via Web Audio API.
// AudioContext is lazy-initialised on the first user gesture so the browser
// autoplay policy doesn't block us.

import { noteToFreq } from "./music.js";

let ctx = null;
let masterGain = null;
const activeVoices = new Set();
let stopped = false;

function ensureContext() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  ctx = new AC();
  masterGain = ctx.createGain();
  masterGain.gain.value = 0.6;
  masterGain.connect(ctx.destination);
  return ctx;
}

export function unlock() {
  ensureContext();
  if (ctx.state === "suspended") ctx.resume();
}

// Schedule a chord at audio-clock time `when` (seconds).
// Returns the time (seconds) when the chord finishes ringing out.
function scheduleChord(notes, durationSec, when) {
  ensureContext();
  // ADSR-ish envelope shared by all notes in the chord.
  const chordGain = ctx.createGain();
  chordGain.connect(masterGain);
  chordGain.gain.setValueAtTime(0, when);
  chordGain.gain.linearRampToValueAtTime(0.9, when + 0.03);              // attack
  chordGain.gain.linearRampToValueAtTime(0.7, when + Math.min(0.15, durationSec * 0.4)); // decay
  chordGain.gain.setValueAtTime(0.7, when + durationSec);
  chordGain.gain.linearRampToValueAtTime(0.0001, when + durationSec + 0.18); // release

  const stopAt = when + durationSec + 0.2;

  // Per-note voice. Triangle wave gives a soft ocarina/flute-like timbre.
  // We split gain across the chord so denser chords don't clip.
  const perVoiceGain = 1 / Math.max(1, Math.sqrt(notes.length));
  for (const note of notes) {
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = noteToFreq(note);

    const voiceGain = ctx.createGain();
    voiceGain.gain.value = perVoiceGain;

    osc.connect(voiceGain);
    voiceGain.connect(chordGain);
    osc.start(when);
    osc.stop(stopAt);

    activeVoices.add(osc);
    osc.onended = () => activeVoices.delete(osc);
  }
  return stopAt;
}

const DURATION_SEC = {
  quarter: 0.55,
  eighth: 0.28,
  half: 1.05,
  whole: 1.8,
};

function durationToSec(d) {
  return DURATION_SEC[d] || DURATION_SEC.quarter;
}

// Play a list of word entries: [{ chords: [[notes], ...], duration, ... }, ...]
// Calls onWordStart(index, startTime) and onWordEnd(index) so the UI can highlight.
export async function playWords(words, { onWordStart, onWordEnd, gapSec = 0.12 } = {}) {
  ensureContext();
  if (ctx.state === "suspended") await ctx.resume();
  stopped = false;

  let cursor = ctx.currentTime + 0.05;
  const timeouts = [];

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const wordStart = cursor;
    let wordEnd = cursor;
    const dur = durationToSec(word.duration);
    for (const chord of word.chords) {
      wordEnd = scheduleChord(chord, dur, cursor);
      cursor += dur + 0.04; // small inter-chord gap within a word
    }
    cursor += gapSec; // gap between words

    // Schedule UI callbacks against wall-clock.
    const startMs = (wordStart - ctx.currentTime) * 1000;
    const endMs = (wordEnd - ctx.currentTime) * 1000;
    if (onWordStart) timeouts.push(setTimeout(() => !stopped && onWordStart(i), Math.max(0, startMs)));
    if (onWordEnd)   timeouts.push(setTimeout(() => !stopped && onWordEnd(i),   Math.max(0, endMs)));
  }

  // Resolve once the whole sequence has rung out.
  const totalMs = (cursor - ctx.currentTime) * 1000;
  await new Promise((resolve) => timeouts.push(setTimeout(resolve, Math.max(0, totalMs))));
}

export function stopAll() {
  stopped = true;
  if (!ctx) return;
  const now = ctx.currentTime;
  // Quickly fade out everything that is currently audible.
  if (masterGain) {
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.05);
    // Restore gain shortly after so subsequent playback works.
    masterGain.gain.linearRampToValueAtTime(0.6, now + 0.2);
  }
  for (const osc of activeVoices) {
    try { osc.stop(now + 0.05); } catch (_) { /* already stopped */ }
  }
  activeVoices.clear();
}
