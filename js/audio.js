// Gentle looping instrumental music + soft chimes synthesized with Web Audio API.
// Zero external MP3 files, zero copyright risk, instant on GitHub Pages.

const NOTE_FREQ = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, Bb3: 233.08, B3: 246.94,
  C4: 261.63, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Gb4: 369.99, G4: 392.00, A4: 440.00, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, Bb5: 932.33, B5: 987.77,
  C6: 1046.50
};

// Each track is a list of [note(s), durationInBeats]. null = soft rest.
const TRACKS = {
  // Silent Night (Franz Xaver Gruber, 1818 — public domain), gentle music-box arrangement
  christmas: {
    beat: 0.46,
    voice: 'musicbox',
    filterHz: 2100,
    steps: [
      [['G4', 'C3'], 1.5], [['A4'], 0.5], [['G4'], 1], [['E4', 'G3'], 3],
      [['G4', 'C3'], 1.5], [['A4'], 0.5], [['G4'], 1], [['E4', 'G3'], 3],
      [['D5', 'G3'], 2], [['D5'], 1], [['B4', 'D3'], 3],
      [['C5', 'C3'], 2], [['C5'], 1], [['G4', 'E3'], 3],
      [['A4', 'F3'], 2], [['A4'], 1], [['C5'], 1.5], [['B4'], 0.5], [['A4'], 1],
      [['G4', 'C3'], 1.5], [['A4'], 0.5], [['G4'], 1], [['E4', 'G3'], 3],
      [['A4', 'F3'], 2], [['A4'], 1], [['C5'], 1.5], [['B4'], 0.5], [['A4'], 1],
      [['G4', 'C3'], 1.5], [['A4'], 0.5], [['G4'], 1], [['E4', 'G3'], 3],
      [['D5', 'G3'], 2], [['D5'], 1], [['F5'], 1.5], [['D5'], 0.5], [['B4'], 1],
      [['C5', 'C3'], 3], [['E5', 'G3'], 3],
      [['C5', 'C3'], 1.5], [['G4'], 0.5], [['E4'], 1], [['G4', 'G3'], 1.5], [['F4'], 0.5], [['D4'], 1],
      [['C4', 'C3'], 4], [null, 2]
    ]
  },

  // Sparkling celesta arpeggios for New Year
  newyear: {
    beat: 0.36,
    voice: 'celesta',
    filterHz: 2800,
    steps: [
      [['C4', 'C3'], 1], [['E4'], 1], [['G4'], 1], [['B4'], 1], [['D5'], 2], [['C5'], 2],
      [['B3', 'G3'], 1], [['D4'], 1], [['G4'], 1], [['B4'], 1], [['D5'], 2], [['A4'], 2],
      [['A3', 'E3'], 1], [['C4'], 1], [['E4'], 1], [['G4'], 1], [['B4'], 2], [['G4'], 2],
      [['F3', 'C3'], 1], [['A3'], 1], [['C4'], 1], [['E4'], 1], [['G4'], 2], [['E4'], 2],
      [['C4', 'C3'], 1], [['G4'], 1], [['C5'], 1], [['E5'], 1.5], [['D5'], 1.5], [['C5'], 2],
      [['G3', 'D3'], 1], [['D4'], 1], [['A4'], 1], [['B4'], 1.5], [['A4'], 1.5], [['G4'], 2]
    ]
  },

  // Serene warm plucked melody for Eid (peaceful modal phrasing)
  eid: {
    beat: 0.44,
    voice: 'pluck',
    filterHz: 1850,
    steps: [
      [['D4', 'D3'], 1.5], [['F4'], 0.5], [['G4'], 1], [['A4', 'A3'], 2], [['G4'], 1],
      [['F4', 'D3'], 1.5], [['G4'], 0.5], [['F4'], 1], [['E4', 'A3'], 2], [null, 1],
      [['A4', 'D3'], 1.5], [['Bb4'], 0.5], [['A4'], 1], [['G4', 'G3'], 2], [['F4'], 1],
      [['G4', 'A3'], 1.5], [['F4'], 0.5], [['E4'], 1], [['D4', 'D3'], 3],
      [['D5', 'D3'], 1.5], [['C5'], 0.5], [['Bb4'], 1], [['A4', 'A3'], 2], [['G4'], 1],
      [['F4', 'D3'], 1], [['E4'], 1], [['F4'], 1], [['D4', 'D3'], 3]
    ]
  },

  // Neutral cozy winter-evening chimes for Season's Greetings
  seasons: {
    beat: 0.5,
    voice: 'musicbox',
    filterHz: 1950,
    steps: [
      [['F4', 'F3'], 1.5], [['A4'], 0.5], [['C5'], 1.5], [['E5'], 1.5],
      [['E4', 'E3'], 1.5], [['G4'], 0.5], [['B4'], 1.5], [['D5'], 1.5],
      [['D4', 'D3'], 1.5], [['F4'], 0.5], [['A4'], 1.5], [['C5'], 1.5],
      [['C4', 'C3'], 1.5], [['E4'], 0.5], [['G4'], 1.5], [['B4'], 1.5],
      [['A4', 'F3'], 1.5], [['G4'], 0.5], [['F4'], 1.5], [['E4'], 1.5],
      [['D4', 'G3'], 1.5], [['E4'], 0.5], [['C4', 'C3'], 3]
    ]
  },

  // Warm ambient chords for Everyday Notes
  everyday: {
    beat: 0.58,
    voice: 'piano',
    filterHz: 1600,
    steps: [
      [['C4', 'E4', 'G4', 'B4'], 4],
      [['A3', 'C4', 'E4', 'G4'], 4],
      [['F3', 'A3', 'C4', 'E4'], 4],
      [['G3', 'B3', 'D4', 'E4'], 4]
    ]
  }
};

let audioCtx = null;
let masterGain = null;
let filterNode = null;
let delayNode = null;
let feedbackGain = null;

let enabled = false;
let currentTrackId = 'seasons';
let stepIndex = 0;
let loopTimer = null;

function ensureAudioGraph() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;
  if (!audioCtx) {
    audioCtx = new AudioCtx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;

    filterNode = audioCtx.createBiquadFilter();
    filterNode.type = 'lowpass';
    filterNode.frequency.value = 2000;
    filterNode.Q.value = 0.6;

    // Subtle music-box room echo
    delayNode = audioCtx.createDelay(1.0);
    delayNode.delayTime.value = 0.24;
    feedbackGain = audioCtx.createGain();
    feedbackGain.gain.value = 0.22;

    filterNode.connect(masterGain);
    filterNode.connect(delayNode);
    delayNode.connect(feedbackGain);
    feedbackGain.connect(delayNode);
    delayNode.connect(masterGain);

    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return true;
}

function playVoiceNote(freq, start, duration, voice) {
  const osc = audioCtx.createOscillator();
  const overtone = audioCtx.createOscillator();
  const env = audioCtx.createGain();
  const overGain = audioCtx.createGain();

  const isBass = freq < 240;

  if (voice === 'pluck') {
    osc.type = 'triangle';
    overtone.type = 'sine';
    overtone.frequency.value = freq * 2;
    overGain.gain.value = isBass ? 0.1 : 0.16;
  } else if (voice === 'celesta') {
    osc.type = 'sine';
    overtone.type = 'sine';
    overtone.frequency.value = freq * 3;
    overGain.gain.value = isBass ? 0.05 : 0.11;
  } else if (voice === 'piano') {
    osc.type = 'sine';
    overtone.type = 'triangle';
    overtone.frequency.value = freq * 2;
    overGain.gain.value = 0.08;
  } else {
    // musicbox
    osc.type = 'sine';
    overtone.type = 'triangle';
    overtone.frequency.value = freq * 2;
    overGain.gain.value = isBass ? 0.06 : 0.14;
  }

  osc.frequency.value = freq;

  const peak = isBass ? 0.11 : (voice === 'piano' ? 0.075 : 0.12);
  const attack = voice === 'piano' ? 0.045 : 0.015;
  const release = Math.max(0.55, duration * (voice === 'pluck' ? 1.25 : 1.75));

  env.gain.setValueAtTime(0.0001, start);
  env.gain.exponentialRampToValueAtTime(peak, start + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, start + release);

  osc.connect(env);
  overtone.connect(overGain);
  overGain.connect(env);
  env.connect(filterNode);

  osc.start(start);
  overtone.start(start);
  osc.stop(start + release + 0.08);
  overtone.stop(start + release + 0.08);
}

function scheduleNextStep() {
  if (!enabled || !audioCtx) return;
  const track = TRACKS[currentTrackId] || TRACKS.seasons;
  filterNode.frequency.setTargetAtTime(track.filterHz, audioCtx.currentTime, 0.25);

  const [notes, beats] = track.steps[stepIndex];
  const stepDuration = beats * track.beat;

  if (notes && notes.length) {
    const start = audioCtx.currentTime + 0.02;
    notes.forEach((name, idx) => {
      const freq = NOTE_FREQ[name];
      if (!freq) return;
      // Slight gentle roll on multi-note chords so it feels hand-played
      playVoiceNote(freq, start + idx * 0.03, stepDuration, track.voice);
    });
  }

  stepIndex = (stepIndex + 1) % track.steps.length;
  loopTimer = setTimeout(scheduleNextStep, Math.round(stepDuration * 1000));
}

function stopLoop() {
  if (loopTimer) {
    clearTimeout(loopTimer);
    loopTimer = null;
  }
}

export function isSoundEnabled() {
  return enabled;
}

export function setTrack(occasionId) {
  const nextId = TRACKS[occasionId] ? occasionId : 'seasons';
  if (nextId === currentTrackId) return;
  currentTrackId = nextId;
  stepIndex = 0;
  if (enabled) {
    stopLoop();
    scheduleNextStep();
  }
}

export function setSoundEnabled(value) {
  enabled = Boolean(value);
  if (enabled) {
    if (!ensureAudioGraph()) {
      enabled = false;
      return false;
    }
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(0.45, now, 0.12);
    stepIndex = 0;
    stopLoop();
    scheduleNextStep();
  } else {
    stopLoop();
    if (audioCtx && masterGain) {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
    }
  }
  return enabled;
}

export function playChime(kind = 'open') {
  if (!enabled || !ensureAudioGraph()) return;
  try {
    const notes = kind === 'open'
      ? [523.25, 659.25, 783.99, 1046.5]
      : [587.33, 880.0];
    const now = audioCtx.currentTime;
    notes.forEach((freq, i) => {
      playVoiceNote(freq, now + i * 0.09, 0.65, 'celesta');
    });
  } catch {
    // Ignore audio errors on restricted devices
  }
}
