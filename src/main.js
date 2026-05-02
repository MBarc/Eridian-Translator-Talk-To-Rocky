import { translate, wordChordsText } from "./translator.js";
import { renderWord } from "./notation.js";
import { playWords, stopAll, unlock } from "./audio.js";

const $input = document.getElementById("english-input");
const $translateBtn = document.getElementById("translate-btn");
const $playAllBtn = document.getElementById("play-all-btn");
const $stopBtn = document.getElementById("stop-btn");
const $output = document.getElementById("output");

let currentWords = [];
let cards = [];
let isPlaying = false;

function clearOutput() {
  $output.innerHTML = "";
  cards = [];
}

function setPlaying(playing) {
  isPlaying = playing;
  $playAllBtn.disabled = playing || currentWords.length === 0;
  $stopBtn.disabled = !playing;
  $translateBtn.disabled = playing;
}

function makeCard(word, index) {
  const card = document.createElement("div");
  card.className = `word-card ${word.source}`;
  card.dataset.index = String(index);

  const header = document.createElement("div");
  const en = document.createElement("div");
  en.className = "word-english";
  en.textContent = word.english;
  const src = document.createElement("div");
  src.className = `word-source ${word.source}`;
  src.textContent = word.source;
  header.appendChild(en);
  header.appendChild(src);
  card.appendChild(header);

  const chordText = document.createElement("div");
  chordText.className = "chord-text";
  chordText.textContent = wordChordsText(word);
  card.appendChild(chordText);

  const staff = document.createElement("div");
  staff.className = "staff-container";
  card.appendChild(staff);

  const playBtn = document.createElement("button");
  playBtn.className = "play-btn";
  playBtn.type = "button";
  playBtn.textContent = "▶ Play";
  playBtn.addEventListener("click", () => playSingleWord(index));
  card.appendChild(playBtn);

  // Render the staff after the card is in the DOM so VexFlow has a real
  // container to size against.
  requestAnimationFrame(() => {
    try {
      renderWord(staff, word);
    } catch (err) {
      staff.textContent = "(staff render failed)";
      console.error(err);
    }
  });

  return card;
}

function render(words) {
  clearOutput();
  currentWords = words;
  if (!words.length) {
    $playAllBtn.disabled = true;
    return;
  }
  for (let i = 0; i < words.length; i++) {
    const card = makeCard(words[i], i);
    $output.appendChild(card);
    cards.push(card);
  }
  $playAllBtn.disabled = false;
}

function highlight(index, on) {
  const card = cards[index];
  if (!card) return;
  card.classList.toggle("playing", on);
  if (on) card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
}

async function playAll() {
  if (!currentWords.length) return;
  unlock();
  setPlaying(true);
  try {
    await playWords(currentWords, {
      onWordStart: (i) => highlight(i, true),
      onWordEnd:   (i) => highlight(i, false),
    });
  } finally {
    cards.forEach((c) => c.classList.remove("playing"));
    setPlaying(false);
  }
}

async function playSingleWord(index) {
  const word = currentWords[index];
  if (!word) return;
  unlock();
  setPlaying(true);
  try {
    await playWords([word], {
      onWordStart: () => highlight(index, true),
      onWordEnd:   () => highlight(index, false),
    });
  } finally {
    highlight(index, false);
    setPlaying(false);
  }
}

$translateBtn.addEventListener("click", () => {
  const words = translate($input.value);
  render(words);
});

$playAllBtn.addEventListener("click", playAll);
$stopBtn.addEventListener("click", () => {
  stopAll();
  cards.forEach((c) => c.classList.remove("playing"));
  setPlaying(false);
});

$input.addEventListener("keydown", (e) => {
  // Cmd/Ctrl+Enter -> translate + play
  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
    e.preventDefault();
    const words = translate($input.value);
    render(words);
    if (words.length) playAll();
  }
});

// Seed with the canonical example so the first paint isn't empty.
$input.value = "I love you";
render(translate($input.value));
