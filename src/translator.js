// English -> Eridian translator pipeline.
//
//   1. Normalise punctuation, detect sentence-ending '?' for question contour.
//   2. Try to match canonical multi-word phrases first ("i love you").
//   3. Otherwise look up each token (canon -> curated).
//   4. Fall back to deterministic procedural chord generation.

import { lookup, lookupPhrase, CANONICAL_PHRASES, SOURCE } from "./dictionary.js";
import { generateChord } from "./procedural.js";

const QUESTION_CHORD = {
  chords: [["G4", "B4"], ["D5", "F#5"]],
  duration: "eighth",
  source: SOURCE.CURATED,
  english: "?",
  isQuestionMark: true,
};

// Tokenise on whitespace; preserve trailing ? as a separate token.
function tokenise(text) {
  const trimmed = text.trim();
  if (!trimmed) return { tokens: [], hasQuestion: false };
  const hasQuestion = /\?\s*$/.test(trimmed);
  const cleaned = trimmed
    .replace(/[.,;:!"'`()[\]{}]/g, " ")
    .replace(/\?/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const tokens = cleaned ? cleaned.toLowerCase().split(" ") : [];
  return { tokens, hasQuestion };
}

// Greedy multi-word phrase matcher. Walks left-to-right, taking the longest
// canonical phrase available at each position before falling through to
// single-token lookup.
function matchPhrases(tokens) {
  // Pre-index phrases by length descending so we try longest first.
  const phraseLengths = [
    ...new Set(CANONICAL_PHRASES.map((p) => p.split(" ").length)),
  ].sort((a, b) => b - a);

  const result = [];
  let i = 0;
  while (i < tokens.length) {
    let matched = false;
    for (const len of phraseLengths) {
      if (i + len > tokens.length) continue;
      const candidate = tokens.slice(i, i + len).join(" ");
      const hit = lookupPhrase(candidate);
      if (hit) {
        result.push({
          english: candidate,
          chords: hit.chords,
          duration: hit.duration,
          source: hit.source,
        });
        i += len;
        matched = true;
        break;
      }
    }
    if (!matched) {
      const tok = tokens[i];
      const hit = lookup(tok);
      if (hit) {
        result.push({
          english: tok,
          chords: hit.chords,
          duration: hit.duration,
          source: hit.source,
        });
      } else {
        const gen = generateChord(tok);
        result.push({
          english: tok,
          chords: gen.chords,
          duration: gen.duration,
          source: SOURCE.PROCEDURAL,
        });
      }
      i += 1;
    }
  }
  return result;
}

export function translate(text) {
  const { tokens, hasQuestion } = tokenise(text);
  const words = matchPhrases(tokens);
  if (hasQuestion) words.push(QUESTION_CHORD);
  return words;
}

// Helper to render a chord array as readable text, e.g. "F-A-C".
export function chordText(chord) {
  // strip octave numbers for compact display
  return chord.map((n) => n.replace(/-?\d+$/, "")).join("–");
}

export function wordChordsText(word) {
  return word.chords.map(chordText).join("  →  ");
}
