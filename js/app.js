import { OCCASIONS, THEMES, STAMPS } from './themes.js';
import { encodeCard, encodeCardSync, decodeHash, buildShareUrl, hasCardHash } from './codec.js';
import { createBackdrop } from './backdrop.js';
import { playChime, isSoundEnabled, setSoundEnabled, setTrack } from './audio.js';
import { exportPostcard } from './export.js';

const defaultOcc = OCCASIONS[0];

const state = {
  occasion: defaultOcc.id,
  theme: defaultOcc.theme,
  stamp: defaultOcc.stamp,
  ambient: defaultOcc.ambient,
  headline: defaultOcc.headline,
  subtitle: defaultOcc.subtitle,
  postmark: defaultOcc.postmark,
  to: 'Maya',
  from: 'Aria',
  message: defaultOcc.message,
  mode: 'compose',       // 'compose' | 'reveal'
  isSharedLink: false,   // true when opened from #card=...
  flipped: false,
  revealFlipped: false,
  envelopeOpen: false
};

const el = (id) => document.getElementById(id);
const backdrop = createBackdrop(el('ambientCanvas'));

let shareTokenVersion = 0;

function esc(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[ch]);
}

function showToast(msg) {
  const toast = el('toast');
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('is-visible'), 2100);
}

function buildFrontHTML(card) {
  const t = THEMES[card.theme] || THEMES.ivory;
  return `
    <div class="pc-front" style="background: linear-gradient(145deg, ${t.frontGrad[0]}, ${t.frontGrad[1]}); color: ${t.ink};">
      <div class="pc-art">${t.artSvg}</div>
      <div class="pc-front-copy">
        <div class="pc-headline">${esc(card.headline || 'Warm Wishes')}</div>
        ${card.subtitle ? `<div class="pc-subtitle">${esc(card.subtitle)}</div>` : ''}
        ${card.postmark ? `<div class="pc-postmark-label" style="color:${t.accent};">${esc(card.postmark)}</div>` : ''}
      </div>
    </div>
  `;
}

function buildBackHTML(card) {
  const t = THEMES[card.theme] || THEMES.ivory;
  const st = STAMPS[card.stamp] || STAMPS.starburst;
  const ink = t.backInk || t.ink;
  const muted = t.backMuted || t.muted;

  return `
    <div class="pc-back" style="background: linear-gradient(145deg, ${t.backGrad[0]}, ${t.backGrad[1]}); color: ${ink}; --pc-divider: ${t.border}77; --pc-line: ${ink}33;">
      <div class="pc-back-left">
        <div class="pc-note-eyebrow" style="color:${muted};">Postcard Note</div>
        <p class="pc-message">${esc(card.message || '')}</p>
        <div class="pc-signoff" style="color:${muted};">— ${esc(card.from || 'A friend')}</div>
      </div>

      <div class="pc-back-right">
        <div class="pc-postal-row">
          <div class="pc-cancel-stamp" aria-hidden="true">${esc((card.postmark || '2026').slice(0, 9))}</div>
          <div class="pc-stamp-frame" title="${esc(st.label)} stamp">${st.svg}</div>
        </div>

        <div class="pc-address-lines">
          <div class="pc-addr-line">
            <div class="pc-addr-label">To</div>
            <div class="pc-addr-value">${esc(card.to || 'Friend')}</div>
          </div>
          <div class="pc-addr-line">
            <div class="pc-addr-label">From</div>
            <div class="pc-addr-value">${esc(card.from || 'Someone')}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderOccasions() {
  const strip = el('occasionStrip');
  strip.innerHTML = '';
  OCCASIONS.forEach((occ) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = occ.label;
    btn.className = `chip-btn${state.occasion === occ.id ? ' is-active' : ''}`;
    btn.addEventListener('click', () => {
      state.occasion = occ.id;
      state.theme = occ.theme;
      state.stamp = occ.stamp;
      state.ambient = occ.ambient;
      state.headline = occ.headline;
      state.subtitle = occ.subtitle;
      state.postmark = occ.postmark;
      state.message = occ.message;
      syncInputs();
      renderAll();
      setTrack(state.occasion);
      playChime('soft');
    });
    strip.appendChild(btn);
  });
}

function renderThemes() {
  const grid = el('themeGrid');
  grid.innerHTML = '';
  Object.entries(THEMES).forEach(([id, t]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.title = t.name;
    btn.setAttribute('aria-label', `Theme: ${t.name}`);
    btn.className = `theme-swatch${state.theme === id ? ' is-active' : ''}`;
    btn.style.background = t.swatch;
    if (state.theme === id) {
      btn.innerHTML = `<span style="color:${t.ink}; font-size:0.85rem; font-weight:700; text-shadow:0 1px 2px rgba(0,0,0,0.35);">✓</span>`;
    }
    btn.addEventListener('click', () => {
      state.theme = id;
      renderAll();
    });
    grid.appendChild(btn);
  });
  el('activeThemeName').textContent = (THEMES[state.theme] || THEMES.ivory).name;
}

function renderStamps() {
  const wrap = el('stampPicker');
  wrap.innerHTML = '';
  Object.entries(STAMPS).forEach(([id, st]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.title = `${st.label} stamp`;
    btn.setAttribute('aria-label', `Stamp: ${st.label}`);
    btn.className = `stamp-btn${state.stamp === id ? ' is-active' : ''}`;
    btn.innerHTML = st.svg;
    btn.addEventListener('click', () => {
      state.stamp = id;
      renderAll();
    });
    wrap.appendChild(btn);
  });
}

function syncInputs() {
  el('headlineInput').value = state.headline;
  el('subtitleInput').value = state.subtitle;
  el('postmarkInput').value = state.postmark;
  el('toInput').value = state.to;
  el('fromInput').value = state.from;
  el('messageInput').value = state.message;
  el('ambientSelect').value = state.ambient;
}

function updateSharePreview() {
  const currentVersion = ++shareTokenVersion;
  const quickToken = encodeCardSync(state);
  el('shareUrlInput').value = buildShareUrl(quickToken);
  el('hashSizeBadge').textContent = `${quickToken.length} chars`;

  encodeCard(state).then((token) => {
    if (currentVersion !== shareTokenVersion) return;
    el('shareUrlInput').value = buildShareUrl(token);
    el('hashSizeBadge').textContent = `${token.length} chars`;
  });
}

function renderCards() {
  const front = buildFrontHTML(state);
  const back = buildBackHTML(state);

  el('cardFront').innerHTML = front;
  el('cardBack').innerHTML = back;
  el('revealCardFront').innerHTML = front;
  el('revealCardBack').innerHTML = back;
  el('printFront').innerHTML = front;
  el('printBack').innerHTML = back;

  el('postcard3D').classList.toggle('is-flipped', state.flipped);
  el('sideIndicator').textContent = state.flipped ? 'Back of postcard (note & stamp)' : 'Front of postcard';

  el('revealPostcard3D').classList.toggle('is-flipped', state.revealFlipped);
  el('revealFlipBtn').textContent = state.revealFlipped ? 'Flip to artwork ↻' : 'Flip to read note ↻';

  const t = THEMES[state.theme] || THEMES.ivory;
  el('envBack').style.background = t.envBody;
  el('envPocket').style.background = t.envBody;
  el('envFlap').style.background = t.envFlap;
  el('waxSealBtn').style.background = `radial-gradient(circle at 35% 32%, ${t.seal}ee, ${t.seal})`;
  el('waxInitial').textContent = (state.from || 'P').trim().charAt(0).toUpperCase() || 'P';
  el('envCardPeek').style.background = `linear-gradient(145deg, ${t.frontGrad[0]}, ${t.frontGrad[1]})`;
  el('envCardPeek').style.color = t.ink;
  el('envPeekHeadline').textContent = state.headline || 'Warm Wishes';
  el('envPeekCaption').textContent = state.postmark || 'POSTMARK';

  el('revealRecipient').textContent = state.to ? `For ${state.to}` : 'For You';
  el('revealEyebrow').textContent = state.from ? `A postcard from ${state.from}` : 'A postcard arrived for you';
  el('charCount').textContent = `${state.message.length} / 280`;

  backdrop.setEffect(state.ambient);
  updateSharePreview();
}

function resetEnvelope() {
  state.envelopeOpen = false;
  state.revealFlipped = false;
  el('envelopeShell').classList.remove('is-open');
  el('envelopeContainer').classList.remove('hidden');
  el('openedCardContainer').classList.add('hidden');
  el('sealHint').textContent = 'Tap the wax seal to open';
}

function renderMode() {
  const isCompose = state.mode === 'compose';
  el('composeView').classList.toggle('hidden', !isCompose);
  el('revealView').classList.toggle('hidden', isCompose);
  // Recipients opening a shared link only see the envelope experience, not the editor tabs
  el('modeTabs').classList.toggle('hidden', state.isSharedLink);

  const cBtn = el('modeComposeBtn');
  const rBtn = el('modeRevealBtn');
  cBtn.classList.toggle('is-active', isCompose);
  rBtn.classList.toggle('is-active', !isCompose);
  cBtn.setAttribute('aria-selected', String(isCompose));
  rBtn.setAttribute('aria-selected', String(!isCompose));

  if (!isCompose) {
    resetEnvelope();
    renderCards();
  }
}

function renderAll() {
  renderOccasions();
  renderThemes();
  renderStamps();
  renderCards();
}

function closeAllDropdowns() {
  document.querySelectorAll('.dropdown-menu.is-open').forEach((menu) => menu.classList.remove('is-open'));
  document.querySelectorAll('.dropdown-trigger[aria-expanded="true"]').forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
}

// Surface (light / dark) persistence
function applySurfaceMode(mode) {
  const next = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-mode', next);
  el('surfaceIcon').textContent = next === 'dark' ? '☀' : '☾';
  backdrop.redraw();
  try {
    localStorage.setItem('postmark-surface', next);
  } catch {
    // Ignore storage errors
  }
}

function initSurfaceMode() {
  let saved = null;
  try {
    saved = localStorage.getItem('postmark-surface');
  } catch {
    saved = null;
  }
  if (saved) {
    applySurfaceMode(saved);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applySurfaceMode(prefersDark ? 'dark' : 'light');
  }
}

// Event Listeners
el('modeComposeBtn').addEventListener('click', () => {
  state.mode = 'compose';
  renderMode();
});
el('modeRevealBtn').addEventListener('click', () => {
  state.mode = 'reveal';
  renderMode();
});
el('previewSealBtn').addEventListener('click', () => {
  state.mode = 'reveal';
  renderMode();
});
el('openRevealShortcut').addEventListener('click', () => {
  state.mode = 'reveal';
  renderMode();
});

el('sendOneBackBtn').addEventListener('click', () => {
  if (state.isSharedLink) {
    // Remove #card=... cleanly so user lands in fresh Compose mode
    history.pushState(null, '', window.location.pathname + window.location.search);
    state.isSharedLink = false;
  }
  state.mode = 'compose';
  renderMode();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

el('brandLink').addEventListener('click', (e) => {
  e.preventDefault();
  if (state.isSharedLink) {
    history.pushState(null, '', window.location.pathname + window.location.search);
    state.isSharedLink = false;
  }
  state.mode = 'compose';
  renderMode();
});

function toggleComposeFlip() {
  state.flipped = !state.flipped;
  renderCards();
}
function toggleRevealFlip() {
  state.revealFlipped = !state.revealFlipped;
  renderCards();
}

el('flipBtn').addEventListener('click', toggleComposeFlip);
el('postcard3D').addEventListener('click', toggleComposeFlip);
el('postcard3D').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleComposeFlip();
  }
});

el('revealFlipBtn').addEventListener('click', toggleRevealFlip);
el('revealPostcard3D').addEventListener('click', toggleRevealFlip);
el('revealPostcard3D').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleRevealFlip();
  }
});

el('waxSealBtn').addEventListener('click', () => {
  if (state.envelopeOpen) return;
  state.envelopeOpen = true;
  playChime('open');
  el('envelopeShell').classList.add('is-open');
  el('sealHint').textContent = 'Opening postcard…';
  setTimeout(() => {
    if (!state.envelopeOpen || state.mode !== 'reveal') return;
    el('envelopeContainer').classList.add('hidden');
    el('openedCardContainer').classList.remove('hidden');
  }, 1150);
});

el('replayEnvelopeBtn').addEventListener('click', () => {
  resetEnvelope();
  renderCards();
});

el('soundToggleBtn').addEventListener('click', () => {
  setTrack(state.occasion);
  const next = setSoundEnabled(!isSoundEnabled());
  el('soundToggleBtn').setAttribute('aria-pressed', String(next));
  el('soundLabel').textContent = next ? 'Music On' : 'Music Off';
});

el('surfaceToggleBtn').addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-mode');
  applySurfaceMode(current === 'dark' ? 'light' : 'dark');
});

el('copyLinkBtn').addEventListener('click', async () => {
  const token = await encodeCard(state);
  const url = buildShareUrl(token);
  el('shareUrlInput').value = url;
  el('hashSizeBadge').textContent = `${token.length} chars`;
  try {
    await navigator.clipboard.writeText(url);
    showToast('Share link copied! Send it anywhere.');
  } catch {
    el('shareUrlInput').focus();
    el('shareUrlInput').select();
    showToast('Link selected — press Copy.');
  }
});

el('resetBtn').addEventListener('click', () => {
  Object.assign(state, {
    occasion: defaultOcc.id,
    theme: defaultOcc.theme,
    stamp: defaultOcc.stamp,
    ambient: defaultOcc.ambient,
    headline: defaultOcc.headline,
    subtitle: defaultOcc.subtitle,
    postmark: defaultOcc.postmark,
    to: 'Maya',
    from: 'Aria',
    message: defaultOcc.message,
    flipped: false
  });
  syncInputs();
  renderAll();
  setTrack(state.occasion);
  showToast('Reset to default card');
});

el('dismissErrorBtn').addEventListener('click', () => {
  el('hashErrorBanner').classList.add('hidden');
});

// Live form bindings
[
  ['headlineInput', 'headline'],
  ['subtitleInput', 'subtitle'],
  ['postmarkInput', 'postmark'],
  ['toInput', 'to'],
  ['fromInput', 'from'],
  ['messageInput', 'message'],
  ['ambientSelect', 'ambient']
].forEach(([id, key]) => {
  el(id).addEventListener('input', () => {
    state[key] = el(id).value;
    renderCards();
  });
});

// Dropdowns & Export actions
document.querySelectorAll('.dropdown-trigger').forEach((trigger) => {
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const targetId = trigger.getAttribute('data-dropdown-toggle');
    const menu = el(targetId);
    const wasOpen = menu.classList.contains('is-open');
    closeAllDropdowns();
    if (!wasOpen) {
      menu.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});

document.querySelectorAll('[data-export]').forEach((item) => {
  item.addEventListener('click', async () => {
    const variant = item.getAttribute('data-export');
    closeAllDropdowns();
    if (variant !== 'print') showToast('Preparing PNG keepsake…');
    try {
      await exportPostcard(state, variant);
      if (variant !== 'print') showToast('Saved to your downloads!');
    } catch {
      showToast('Could not export image in this browser.');
    }
  });
});

document.addEventListener('click', closeAllDropdowns);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllDropdowns();
});

async function loadFromHash() {
  if (!hasCardHash()) {
    state.isSharedLink = false;
    state.mode = 'compose';
    renderMode();
    return;
  }

  try {
    const decoded = await decodeHash();
    if (!decoded) return;
    Object.assign(state, decoded, {
      isSharedLink: true,
      mode: 'reveal',
      flipped: false,
      revealFlipped: false
    });
    el('hashErrorBanner').classList.add('hidden');
    syncInputs();
    renderAll();
    setTrack(state.occasion);
    renderMode();
  } catch {
    state.isSharedLink = false;
    state.mode = 'compose';
    el('hashErrorBanner').classList.remove('hidden');
    renderMode();
  }
}

window.addEventListener('hashchange', loadFromHash);

// Boot
initSurfaceMode();
syncInputs();
setTrack(state.occasion);
renderAll();
loadFromHash();
