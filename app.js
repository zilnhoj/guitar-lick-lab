// ================= Lick Lab: CAGED shapes and metal / blues / rock licks =================
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const OPEN_STRINGS = [64, 59, 55, 50, 45, 40]; // string 1 (high E) ... string 6 (low E), as MIDI numbers
const STRING_LABELS = ['e', 'B', 'G', 'D', 'A', 'E'];

// CAGED: the five open major-chord shapes, written low E string -> high E string.
// null = string not played. `base` is the key the open shape is in (0 = C).
const CAGED_ORDER = ['C', 'A', 'G', 'E', 'D'];
const CAGED_SHAPES = {
  C: { base: 0, frets: [null, 3, 2, 0, 1, 0] },
  A: { base: 9, frets: [null, 0, 2, 2, 2, 0] },
  G: { base: 7, frets: [3, 2, 0, 0, 0, 3] },
  E: { base: 4, frets: [0, 2, 2, 1, 0, 0] },
  D: { base: 2, frets: [null, null, 0, 2, 3, 2] }
};
const CAGED_FRETS = 15;

// Licks: each note is [string, fret, beats, technique?]
// String 1 = high E, string 6 = low E.
// Techniques: 'h' hammer-on, 'p' pull-off, 's' slide from the previous note,
// 'b' full bend (+2 frets), 'hb' half bend (+1), 'v' vibrato, 'pm' palm mute.
const LICKS = {
  metal: [
    { name: 'Phrygian gallop (E)', bpm: 140, notes: [
      [6, 0, 0.5, 'pm'], [6, 0, 0.25, 'pm'], [6, 0, 0.25, 'pm'], [6, 0, 0.5, 'pm'], [6, 0, 0.25, 'pm'], [6, 0, 0.25, 'pm'],
      [6, 1, 0.5], [6, 0, 0.5, 'pm'], [6, 3, 0.5], [6, 1, 1] ] },
    { name: 'Pedal-tone lick (E minor)', bpm: 110, notes: [
      [6, 0, 0.25, 'pm'], [6, 7, 0.25], [6, 0, 0.25, 'pm'], [6, 8, 0.25], [6, 0, 0.25, 'pm'], [6, 10, 0.25],
      [6, 0, 0.25, 'pm'], [6, 8, 0.25], [6, 0, 0.25, 'pm'], [6, 7, 0.25], [6, 0, 0.25, 'pm'], [6, 5, 0.25],
      [6, 0, 0.25, 'pm'], [6, 3, 0.25], [6, 2, 1, 'v'] ] },
    { name: 'Harmonic minor run (E)', bpm: 100, notes: [
      [5, 7, 0.25], [5, 9, 0.25], [5, 10, 0.25], [4, 7, 0.25], [4, 9, 0.25], [4, 10, 0.25], [3, 8, 0.25], [3, 9, 1, 'v'] ] },
    { name: 'Tremolo-picked line (E minor)', bpm: 120, notes: [
      [2, 8, 0.25], [2, 8, 0.25], [2, 8, 0.25], [2, 8, 0.25], [2, 7, 0.25], [2, 7, 0.25], [2, 7, 0.25], [2, 7, 0.25],
      [2, 5, 0.25], [2, 5, 0.25], [2, 5, 0.25], [2, 5, 0.25], [2, 3, 1, 'v'] ] },
    { name: 'Chromatic chug', bpm: 120, notes: [
      [6, 0, 0.25, 'pm'], [6, 0, 0.25, 'pm'], [6, 1, 0.5], [6, 0, 0.25, 'pm'], [6, 0, 0.25, 'pm'], [6, 2, 0.5],
      [6, 0, 0.25, 'pm'], [6, 0, 0.25, 'pm'], [6, 3, 0.5], [6, 0, 0.25, 'pm'], [6, 0, 0.25, 'pm'], [5, 7, 1, 'v'] ] }
  ],
  blues: [
    { name: 'Bend and resolve (A)', bpm: 90, notes: [
      [2, 8, 1, 'b'], [1, 5, 0.5], [2, 8, 0.5], [2, 5, 0.5], [3, 7, 0.5], [3, 5, 0.5], [4, 7, 1, 'v'] ] },
    { name: 'Pentatonic walk-down (A)', bpm: 95, notes: [
      [3, 5, 0.5], [3, 7, 0.5, 'h'], [4, 7, 0.5], [4, 5, 0.5], [5, 7, 0.5], [5, 5, 0.5], [6, 8, 0.5], [6, 5, 1, 'v'] ] },
    { name: 'Blue-note hammer and slide (A)', bpm: 90, notes: [
      [5, 5, 0.5], [5, 6, 0.25, 'h'], [5, 7, 0.25, 'h'], [4, 5, 0.5], [4, 7, 0.5, 's'], [4, 5, 0.5], [5, 7, 0.5], [5, 5, 0.5], [6, 5, 1, 'v'] ] },
    { name: 'Half-step bend cry (A)', bpm: 80, notes: [
      [2, 8, 0.75, 'hb'], [2, 8, 0.25], [1, 5, 0.5], [2, 5, 0.5], [2, 8, 0.5, 'b'], [1, 5, 1.5, 'v'] ] },
    { name: 'Call and response (A)', bpm: 85, notes: [
      [1, 8, 1, 'b'], [1, 5, 0.5], [2, 8, 0.25], [2, 5, 0.25, 'p'], [3, 7, 0.5], [3, 5, 0.5], [3, 7, 1, 'v'] ] }
  ],
  rock: [
    { name: 'Repeating bend triplets (A)', bpm: 110, notes: [
      [2, 8, 1/3, 'b'], [1, 5, 1/3], [2, 5, 1/3], [2, 8, 1/3, 'b'], [1, 5, 1/3], [2, 5, 1/3],
      [2, 8, 1/3, 'b'], [1, 5, 1/3], [2, 5, 1/3], [3, 7, 1, 'v'] ] },
    { name: 'Pentatonic run down (A)', bpm: 120, notes: [
      [1, 8, 0.25], [1, 5, 0.25], [2, 8, 0.25], [2, 5, 0.25], [3, 7, 0.25], [3, 5, 0.25],
      [4, 7, 0.25], [4, 5, 0.25], [5, 7, 0.25], [5, 5, 0.25], [6, 8, 0.25], [6, 5, 1, 'v'] ] },
    { name: 'Slide up to the 12th (E)', bpm: 100, notes: [
      [3, 9, 0.5], [3, 12, 0.5, 's'], [2, 12, 0.5], [1, 12, 0.5], [2, 15, 1, 'b'], [1, 12, 1, 'v'] ] },
    { name: 'Hammer-pull trill (A)', bpm: 110, notes: [
      [3, 5, 0.25], [3, 7, 0.25, 'h'], [3, 5, 0.25, 'p'], [3, 7, 0.25, 'h'], [3, 5, 0.25, 'p'], [3, 7, 0.25, 'h'],
      [3, 5, 0.25, 'p'], [4, 7, 1, 'v'] ] },
    { name: 'Low-string rock riff (E)', bpm: 120, notes: [
      [6, 0, 0.5, 'pm'], [6, 0, 0.5, 'pm'], [6, 3, 0.5], [6, 0, 0.5, 'pm'], [6, 5, 0.5], [6, 3, 0.5, 'p'], [6, 0, 0.5, 'p'], [5, 2, 1, 'v'] ] }
  ]
};
const LICK_MODES = Object.keys(LICKS);

// ================= State and helpers =================
const $ = (id) => document.getElementById(id);
const rand = (n) => Math.floor(Math.random() * n);
const pick = (arr) => arr[rand(arr.length)];
const noteName = (midi) => NOTE_NAMES[((midi % 12) + 12) % 12];
const say = (text) => { $('feedback').textContent = text; };

// Everything this app saves starts with "licklab-", so it never clashes with the Ear Trainer
// (both apps live on zilnhoj.github.io, so they share the same browser storage)
const STORE = 'licklab-';
const state = { mode: 'caged', q: null, answered: false, lastLick: {}, caged: null };
const settings = Object.assign(
  { slow: false, cagedView: 'explore', cagedKey: '0', cagedShape: 'C' },
  JSON.parse(localStorage.getItem(STORE + 'settings') || '{}')
);
function saveSettings() { localStorage.setItem(STORE + 'settings', JSON.stringify(settings)); }

// ================= Audio =================
let ctx = null;
const bufferCache = new Map(); // one plucked-string sound per note, reused
let active = [];               // currently playing sounds, so Play can stop the last one

// iOS only allows audio to start after a tap, so the context is created lazily
function audio() {
  if (!ctx) {
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Karplus-Strong: a burst of noise fed round a short delay loop sounds like a plucked string
function stringBuffer(midi) {
  if (bufferCache.has(midi)) return bufferCache.get(midi);
  const c = audio();
  const sr = c.sampleRate;
  const length = Math.floor(sr * 2.5);
  const buffer = c.createBuffer(1, length, sr);
  const out = buffer.getChannelData(0);
  const period = Math.max(2, Math.round(sr / midiToFreq(midi)));
  const ring = new Float32Array(period);
  for (let i = 0; i < period; i++) ring[i] = Math.random() * 2 - 1;
  let idx = 0;
  for (let i = 0; i < length; i++) {
    const next = (idx + 1) % period;
    const v = ring[idx];
    out[i] = v;
    ring[idx] = 0.498 * (v + ring[next]);
    idx = next;
  }
  bufferCache.set(midi, buffer);
  return buffer;
}

// Play one note at time `when` for `dur` seconds.
// opts: bend (semitones), vibrato (true), mute (palm mute), soft (hammer/pull), slideFrom (MIDI of previous note)
function pluck(midi, when, dur = 2.4, opts = {}) {
  const c = audio();
  dur = Math.min(dur, 2.4);
  if (opts.mute) dur = Math.min(dur, 0.18);
  const level = opts.mute ? 0.3 : (opts.soft || opts.slideFrom != null) ? 0.22 : 0.35;

  const src = c.createBufferSource();
  src.buffer = stringBuffer(midi);
  const rate = src.playbackRate;   // changing the playback rate changes the pitch

  if (opts.bend) {                 // bend: glide up after the pick
    rate.setValueAtTime(1, when);
    rate.linearRampToValueAtTime(Math.pow(2, opts.bend / 12), when + Math.min(0.15, dur * 0.4));
  }
  if (opts.slideFrom != null) {    // slide: start at the previous pitch and glide to this one
    rate.setValueAtTime(Math.pow(2, (opts.slideFrom - midi) / 12), when);
    rate.linearRampToValueAtTime(1, when + Math.min(0.08, dur * 0.4));
  }
  if (opts.vibrato && dur > 0.25) { // vibrato: wobble the pitch slightly
    const lfo = c.createOscillator();
    const depth = c.createGain();
    lfo.frequency.value = 6;
    depth.gain.value = 0.012;
    lfo.connect(depth);
    depth.connect(rate);
    lfo.start(when + 0.15);
    lfo.stop(when + dur + 0.1);
    active.push(lfo);
  }

  const gain = c.createGain();
  gain.gain.setValueAtTime(level, when);
  gain.gain.setValueAtTime(level, when + dur);
  gain.gain.linearRampToValueAtTime(0.0001, when + dur + 0.08); // quick fade = stop the string

  if (opts.mute) {                 // palm mute: dull the tone
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 900;
    src.connect(lp);
    lp.connect(gain);
  } else {
    src.connect(gain);
  }
  gain.connect(c.destination);
  src.start(when);
  src.stop(when + dur + 0.1);
  active.push(src);
  src.onended = () => { active = active.filter(s => s !== src); };
}

function stopAll() {
  active.forEach(s => { try { s.stop(); } catch (e) {} });
  active = [];
}

// ================= Fretboard =================
// Builds a tappable fretboard. Returns cells[string][fret] so other code can label them.
function buildFretboard(containerId, frets, onTap) {
  const fb = $(containerId);
  fb.innerHTML = '';
  fb.style.gridTemplateColumns = `22px repeat(${frets + 1}, minmax(32px, 1fr))`;
  fb.style.minWidth = `${22 + (frets + 1) * 35}px`;
  const addLabel = (text, extra = '') => {
    const d = document.createElement('div');
    d.className = 'fb-label ' + extra;
    d.textContent = text;
    fb.appendChild(d);
  };
  addLabel('');
  for (let f = 0; f <= frets; f++) addLabel(String(f), [3, 5, 7, 9, 12, 15].includes(f) ? 'marker' : '');

  const cells = [];
  OPEN_STRINGS.forEach((open, s) => {
    addLabel(STRING_LABELS[s]);
    cells.push([]);
    for (let f = 0; f <= frets; f++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'fret' + (f === 0 ? ' open' : '');
      b.setAttribute('aria-label', `String ${s + 1}, fret ${f}, ${noteName(open + f)}`);
      b.addEventListener('click', () => onTap(open + f, b));
      fb.appendChild(b);
      cells[s].push(b);
    }
  });
  return cells;
}

function flash(button) {
  button.classList.add('hit');
  setTimeout(() => button.classList.remove('hit'), 200);
}

// ================= Questions =================
function newQuestion() {
  state.answered = false;
  const m = state.mode;
  if (m === 'caged') {
    if (settings.cagedView === 'quiz') {
      state.q = { key: rand(12), shape: pick(CAGED_ORDER) };
      showCaged(state.q.key, state.q.shape, false);
      say('Which CAGED shape is this?');
      clearAnswerColours();
    } else {
      // Explore: Next moves to the next shape up the neck (C → A → G → E → D → C)
      const i = CAGED_ORDER.indexOf(settings.cagedShape);
      settings.cagedShape = CAGED_ORDER[(i + 1) % CAGED_ORDER.length];
      $('caged-shape').value = settings.cagedShape;
      saveSettings();
      renderCagedExplore();
    }
  } else { // metal, blues, rock
    const list = LICKS[m];
    let i;
    do { i = rand(list.length); } while (list.length > 1 && i === state.lastLick[m]);
    state.lastLick[m] = i;
    state.q = { riff: list[i] };
    $('riff-name').textContent = `${list[i].name} (${list[i].bpm} bpm)`;
    $('riff-tab').hidden = true;
    say('Listen, work it out on your guitar, then tap Show tab.');
  }
}

function playQuestion() {
  stopAll();
  if (state.mode === 'caged') {
    if (settings.cagedView === 'quiz' && !state.q) newQuestion();
    playCaged();
    return;
  }
  if (!state.q) newQuestion();
  playLick(state.q.riff, audio().currentTime + 0.05);
}

function playLick(riff, t) {
  const secPerBeat = (60 / riff.bpm) * (settings.slow ? 2 : 1);
  let prev = null;
  riff.notes.forEach(([string, fret, beats, tech]) => {
    const midi = OPEN_STRINGS[string - 1] + fret;
    const len = beats * secPerBeat;
    pluck(midi, t, len * 0.95, {
      bend: tech === 'b' ? 2 : tech === 'hb' ? 1 : 0,
      vibrato: tech === 'v',
      mute: tech === 'pm',
      soft: tech === 'h' || tech === 'p',
      slideFrom: tech === 's' && prev != null ? prev : null
    });
    prev = midi;
    t += len;
  });
}

// ================= Scores =================
function loadScore() { return JSON.parse(localStorage.getItem(STORE + 'score-' + state.mode) || '{"correct":0,"total":0}'); }
function saveScore(s) { localStorage.setItem(STORE + 'score-' + state.mode, JSON.stringify(s)); }
function showScore() {
  const show = state.mode !== 'caged' || settings.cagedView === 'quiz';
  const s = loadScore();
  const pct = s.total ? Math.round(100 * s.correct / s.total) : 0;
  $('score').textContent = show ? `Score: ${s.correct}/${s.total} (${pct}%)` : '';
}
function record(ok) {
  const s = loadScore();
  s.total++;
  if (ok) s.correct++;
  saveScore(s);
  showScore();
}

// ================= CAGED quiz buttons =================
function renderAnswers() {
  const box = $('answers');
  box.innerHTML = '';
  CAGED_ORDER.forEach(shape => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'answer';
    b.textContent = shape + ' shape';
    b.addEventListener('click', () => checkChoice(shape, b));
    box.appendChild(b);
  });
}

function clearAnswerColours() {
  document.querySelectorAll('.answer').forEach(b => { b.className = 'answer'; });
}

function checkChoice(shape, button) {
  if (!state.q) { say('Tap Next first'); return; }
  if (state.answered) return;
  state.answered = true;
  const ok = shape === state.q.shape;
  const rightName = state.q.shape + ' shape';
  showCaged(state.q.key, state.q.shape, true);
  button.classList.add(ok ? 'correct' : 'wrong');
  if (ok) {
    say('✅ Correct! Tap Next.');
  } else {
    say(`❌ It was the ${rightName}.`);
    [...document.querySelectorAll('.answer')].find(b => b.textContent === rightName).classList.add('correct');
  }
  record(ok);
}

// ================= CAGED =================
let cagedCells = [];

// Works out where a shape sits for a given key. Returns frets for strings 1-6 (high E first).
function cagedPosition(key, shapeName) {
  const shape = CAGED_SHAPES[shapeName];
  const shift = ((key - shape.base) % 12 + 12) % 12;
  return shape.frets.map(f => (f == null ? null : f + shift)).reverse();
}

function intervalLabel(midi, key) {
  return { 0: 'R', 4: '3', 7: '5' }[((midi - key) % 12 + 12) % 12] || '';
}

function clearCaged() {
  cagedCells.forEach(row => row.forEach(b => { b.textContent = ''; b.classList.remove('dot', 'root', 'muted'); }));
}

function markCell(s, f, label) {
  const b = cagedCells[s][f];
  b.textContent = label;
  b.classList.add('dot');
  if (label === 'R') b.classList.add('root');
}

// Draw one shape (or all chord tones when shapeName is 'All')
function showCaged(key, shapeName, describe) {
  clearCaged();
  if (shapeName === 'All') {
    OPEN_STRINGS.forEach((open, s) => {
      for (let f = 0; f <= CAGED_FRETS; f++) {
        const label = intervalLabel(open + f, key);
        if (label) markCell(s, f, label);
      }
    });
    $('caged-info').textContent = `All the ${NOTE_NAMES[key]} major chord tones. Pick a shape to see one at a time.`;
    state.caged = null;
    return;
  }
  const frets = cagedPosition(key, shapeName);
  frets.forEach((f, s) => {
    if (f == null) { cagedCells[s][0].classList.add('muted'); cagedCells[s][0].textContent = 'x'; }
    else markCell(s, f, intervalLabel(OPEN_STRINGS[s] + f, key));
  });
  state.caged = { key, frets };

  const played = frets.filter(f => f != null);
  const lowest = Math.min(...played), highest = Math.max(...played);
  // the root on the lowest string that has one
  let rootString = 0, rootFret = 0;
  frets.forEach((f, s) => { if (f != null && intervalLabel(OPEN_STRINGS[s] + f, key) === 'R') { rootString = s + 1; rootFret = f; } });
  $('caged-info').textContent = describe
    ? `${shapeName} shape of ${NOTE_NAMES[key]} major: frets ${lowest}–${highest}, root on string ${rootString} fret ${rootFret}.`
    : '';
}

function renderCagedExplore() {
  showCaged(Number(settings.cagedKey), settings.cagedShape, true);
  say(settings.cagedShape === 'All'
    ? 'Tap any dot to hear it.'
    : 'Tap Play to hear the shape, or Next for the next shape up the neck.');
}

function playCaged() {
  const c = audio();
  const t = c.currentTime + 0.05;
  if (!state.caged) {           // 'All' view: play the root, 3rd and 5th
    const key = Number(settings.cagedKey);
    [0, 4, 7, 12].forEach((n, i) => pluck(48 + key + n, t + i * 0.3, 1));
    return;
  }
  // strum from low E to high E
  let i = 0;
  for (let s = 5; s >= 0; s--) {
    const f = state.caged.frets[s];
    if (f != null) pluck(OPEN_STRINGS[s] + f, t + (i++) * 0.04);
  }
}

function tapCaged(midi, button) {
  pluck(midi, audio().currentTime + 0.01, 1.2);
  flash(button);
}

function updateCagedUI() {
  const quiz = settings.cagedView === 'quiz';
  $('caged-explore-settings').hidden = quiz;
  $('answers-box').hidden = !quiz;
  $('caged-info').textContent = '';
  state.q = null;
  state.answered = false;
  if (quiz) {
    clearAnswerColours();
    clearCaged();
    say('Tap Next for a shape to name.');
  } else {
    renderCagedExplore();
  }
  showScore();
}

// ================= Licks =================
// Turns a note list into text tab, with technique symbols
function renderTab(notes) {
  const lines = STRING_LABELS.map(l => l + '|-');
  let pm = '   ';
  let prevFret = null;
  notes.forEach(([string, fret, , tech]) => {
    let token = String(fret);
    if (tech === 'h') token = 'h' + fret;
    else if (tech === 'p') token = 'p' + fret;
    else if (tech === 's') token = (prevFret != null && fret < prevFret ? '\\' : '/') + fret;
    else if (tech === 'b') token = fret + 'b' + (fret + 2);
    else if (tech === 'hb') token = fret + 'b' + (fret + 1);
    else if (tech === 'v') token = fret + '~';
    const w = token.length;
    lines.forEach((_, i) => {
      lines[i] += (i === string - 1 ? token : '-'.repeat(w)) + '--';
    });
    pm += (tech === 'pm' ? 'PM'.padEnd(w + 2, ' ') : ' '.repeat(w + 2));
    prevFret = fret;
  });
  const out = lines.map(l => l + '|');
  if (pm.trim()) out.unshift(pm.trimEnd());
  return out.join('\n');
}

function revealTab() {
  if (!state.q) { say('Tap Play first'); return; }
  $('riff-tab').textContent = renderTab(state.q.riff.notes);
  $('riff-tab').hidden = false;
}

function markRiff(ok) {
  if (!state.q) { say('Tap Play first'); return; }
  if (state.answered) return;
  state.answered = true;
  say(ok ? '✅ Nice. Tap Next for another one.' : 'Keep at it. Try Half speed, then tap Next when ready.');
  record(ok);
}

// ================= Modes and settings =================
function setMode(mode) {
  state.mode = mode;
  state.q = null;
  state.answered = false;
  stopAll();
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.mode === mode));
  document.querySelectorAll('[data-for]').forEach(el => {
    el.hidden = !el.dataset.for.split(' ').includes(mode);
  });
  say('Tap Play to hear a lick');
  if (LICK_MODES.includes(mode)) { $('riff-name').textContent = ''; $('riff-tab').hidden = true; }
  if (mode === 'caged') updateCagedUI();
  showScore();
}

function bindSetting(id, key, prop, onChange) {
  const el = $(id);
  el[prop] = settings[key];
  el.addEventListener('change', () => {
    settings[key] = el[prop];
    saveSettings();
    if (onChange) onChange();
  });
}

// ================= Start up =================
cagedCells = buildFretboard('caged-board', CAGED_FRETS, tapCaged);
renderAnswers();

bindSetting('slow', 'slow', 'checked');
bindSetting('caged-view', 'cagedView', 'value', updateCagedUI);
bindSetting('caged-key', 'cagedKey', 'value', renderCagedExplore);
bindSetting('caged-shape', 'cagedShape', 'value', renderCagedExplore);

document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
$('play').addEventListener('click', playQuestion);
$('next').addEventListener('click', () => { newQuestion(); playQuestion(); });
$('reveal').addEventListener('click', revealTab);
$('got-it').addEventListener('click', () => markRiff(true));
$('not-yet').addEventListener('click', () => markRiff(false));

setMode('caged');

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
