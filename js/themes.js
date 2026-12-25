// Occasion presets, illustrated card themes, and vintage postage stamps.
// Adding a new celebration later (e.g. Diwali, Lunar New Year, Birthdays)
// is as simple as adding an entry to OCCASIONS (and optionally THEMES / STAMPS).

export const OCCASIONS = [
  {
    id: 'seasons',
    label: "Season's Greetings",
    headline: 'Warm Wishes',
    subtitle: 'Wishing you peace & bright days ahead',
    postmark: 'DEC 2026',
    theme: 'ivory',
    stamp: 'starburst',
    ambient: 'motes',
    message:
      'Thinking of you as the year winds down. Wishing you calm mornings, good company, and gentle moments all season long.'
  },
  {
    id: 'newyear',
    label: 'New Year',
    headline: 'Happy New Year',
    subtitle: 'To fresh beginnings & bright horizons',
    postmark: 'JAN 2027',
    theme: 'spark',
    stamp: 'sparkle',
    ambient: 'sparkles',
    message:
      'Cheers to a brand-new chapter! Hope 2027 brings you steady joy, curious adventures, and everything you have been hoping for.'
  },
  {
    id: 'christmas',
    label: 'Christmas',
    headline: 'Merry Christmas',
    subtitle: 'Warmth, light & quiet joy',
    postmark: '25 DEC',
    theme: 'evergreen',
    stamp: 'pine',
    ambient: 'snow',
    message:
      'Sending you warm holiday cheer from afar. May your home feel cozy, your heart feel light, and the days ahead be kind.'
  },
  {
    id: 'eid',
    label: 'Eid',
    headline: 'Eid Mubarak',
    subtitle: 'Peace, gratitude & shared joy',
    postmark: 'EID 2027',
    theme: 'lantern',
    stamp: 'crescent',
    ambient: 'sparkles',
    message:
      'Wishing you and your loved ones a blessed, joyful Eid filled with laughter, gratitude, and delicious meals together.'
  },
  {
    id: 'everyday',
    label: 'Everyday Note',
    headline: 'Thank You',
    subtitle: 'Just a small note to brighten your day',
    postmark: 'POSTMARK',
    theme: 'terracotta',
    stamp: 'olive',
    ambient: 'none',
    message:
      'I just wanted to pause and say how much I appreciate you. Thank you for always bringing kindness and calm into the room.'
  }
];

export const THEMES = {
  ivory: {
    name: 'Ivory Letterpress',
    swatch: '#f6efe0',
    frontGrad: ['#fbf7ee', '#efe4cc'],
    backGrad: ['#fcf9f2', '#f3ebda'],
    ink: '#2d261e',
    backInk: '#2d261e',
    accent: '#a9813a',
    muted: '#6c5f4c',
    backMuted: '#6c5f4c',
    border: '#c7aa70',
    envBody: '#e8dcc3',
    envFlap: '#efe5cf',
    seal: '#9c3d32',
    artSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
      <rect x="20" y="20" width="560" height="360" rx="8" fill="none" stroke="#c7aa70" stroke-width="1.8"/>
      <rect x="30" y="30" width="540" height="340" rx="5" fill="none" stroke="#c7aa70" stroke-width="0.9" stroke-opacity="0.65"/>
      <circle cx="300" cy="148" r="56" fill="#a9813a" fill-opacity="0.1"/>
      <circle cx="300" cy="148" r="44" fill="none" stroke="#a9813a" stroke-width="1.2" stroke-opacity="0.6"/>
      <path d="M300 94 L309 139 L354 148 L309 157 L300 202 L291 157 L246 148 L291 139 Z" fill="#a9813a"/>
      <path d="M210 148 Q232 132 252 148 Q232 164 210 148 Z" fill="#7c8a65" fill-opacity="0.72"/>
      <path d="M390 148 Q368 132 348 148 Q368 164 390 148 Z" fill="#7c8a65" fill-opacity="0.72"/>
      <circle cx="195" cy="148" r="4" fill="#a9813a" fill-opacity="0.6"/>
      <circle cx="405" cy="148" r="4" fill="#a9813a" fill-opacity="0.6"/>
      <line x1="210" y1="312" x2="390" y2="312" stroke="#c7aa70" stroke-width="1"/>
    </svg>`
  },
  lantern: {
    name: 'Starlit Lantern',
    swatch: '#16293d',
    frontGrad: ['#102033', '#1c354f'],
    backGrad: ['#f9f5eb', '#ece4d1'],
    ink: '#f7ecd4',
    backInk: '#1f2b38',
    accent: '#e6b865',
    muted: '#c5b89a',
    backMuted: '#58626e',
    border: '#d6a856',
    envBody: '#1e354d',
    envFlap: '#25415e',
    seal: '#c58f38',
    artSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
      <rect x="20" y="20" width="560" height="360" rx="8" fill="none" stroke="#e6b865" stroke-width="1.5" stroke-opacity="0.55"/>
      <circle cx="105" cy="88" r="2.2" fill="#f7e3b3"/>
      <circle cx="152" cy="138" r="1.6" fill="#f7e3b3" fill-opacity="0.7"/>
      <circle cx="490" cy="96" r="2.4" fill="#f7e3b3"/>
      <circle cx="445" cy="150" r="1.8" fill="#f7e3b3" fill-opacity="0.75"/>
      <circle cx="518" cy="212" r="1.6" fill="#f7e3b3" fill-opacity="0.6"/>
      <circle cx="80" cy="210" r="1.8" fill="#f7e3b3" fill-opacity="0.65"/>
      <path d="M312 88 A44 44 0 1 0 342 162 A34 34 0 1 1 312 88 Z" fill="#e6b865"/>
      <line x1="185" y1="20" x2="185" y2="112" stroke="#e6b865" stroke-width="1.2" stroke-opacity="0.7"/>
      <path d="M167 132 L185 112 L203 132 L197 166 L173 166 Z" fill="#e6b865" fill-opacity="0.22" stroke="#e6b865" stroke-width="1.5"/>
      <circle cx="185" cy="144" r="9" fill="#ffd98a" fill-opacity="0.75"/>
      <line x1="415" y1="20" x2="415" y2="94" stroke="#e6b865" stroke-width="1.2" stroke-opacity="0.7"/>
      <path d="M401 110 L415 94 L429 110 L424 136 L406 136 Z" fill="#e6b865" fill-opacity="0.22" stroke="#e6b865" stroke-width="1.5"/>
      <circle cx="415" cy="120" r="7" fill="#ffd98a" fill-opacity="0.75"/>
      <line x1="220" y1="316" x2="380" y2="316" stroke="#e6b865" stroke-width="1" stroke-opacity="0.65"/>
    </svg>`
  },
  evergreen: {
    name: 'Evergreen Hearth',
    swatch: '#1f3e32',
    frontGrad: ['#163026', '#244a3b'],
    backGrad: ['#fbf7ef', '#efe7d8'],
    ink: '#f6efe1',
    backInk: '#20332a',
    accent: '#d8b46c',
    muted: '#c5d0c4',
    backMuted: '#58695e',
    border: '#c7a45e',
    envBody: '#204033',
    envFlap: '#284f3f',
    seal: '#8c2f2d',
    artSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
      <rect x="20" y="20" width="560" height="360" rx="8" fill="none" stroke="#d8b46c" stroke-width="1.5" stroke-opacity="0.6"/>
      <rect x="30" y="30" width="540" height="340" rx="5" fill="none" stroke="#d8b46c" stroke-width="0.8" stroke-opacity="0.35"/>
      <polygon points="300,72 305,84 318,84 308,92 312,104 300,97 288,104 292,92 282,84 295,84" fill="#e8c77b"/>
      <polygon points="300,110 264,162 336,162" fill="#356651"/>
      <polygon points="300,138 248,200 352,200" fill="#2d5a47"/>
      <rect x="291" y="200" width="18" height="16" rx="2" fill="#8b6b43"/>
      <circle cx="288" cy="148" r="3" fill="#e8c77b"/>
      <circle cx="315" cy="176" r="3.2" fill="#f0d99f"/>
      <circle cx="276" cy="184" r="2.8" fill="#c75246"/>
      <circle cx="328" cy="154" r="2.2" fill="#f6efe1" fill-opacity="0.7"/>
      <circle cx="150" cy="120" r="2.4" fill="#f6efe1" fill-opacity="0.5"/>
      <circle cx="452" cy="136" r="2.4" fill="#f6efe1" fill-opacity="0.5"/>
      <circle cx="122" cy="218" r="2" fill="#e8c77b" fill-opacity="0.5"/>
      <circle cx="478" cy="222" r="2" fill="#e8c77b" fill-opacity="0.5"/>
    </svg>`
  },
  spark: {
    name: 'Midnight Spark',
    swatch: '#1b1d2e',
    frontGrad: ['#131523', '#23263d'],
    backGrad: ['#f9f7f2', '#ece8de'],
    ink: '#f9f1dc',
    backInk: '#202233',
    accent: '#e8c474',
    muted: '#b8b9cc',
    backMuted: '#5b5e73',
    border: '#dfc07a',
    envBody: '#202338',
    envFlap: '#2a2e47',
    seal: '#b89444',
    artSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
      <rect x="20" y="20" width="560" height="360" rx="8" fill="none" stroke="#e8c474" stroke-width="1.4" stroke-opacity="0.55"/>
      <g stroke="#e8c474" stroke-linecap="round">
        <line x1="300" y1="88" x2="300" y2="122" stroke-width="2"/>
        <line x1="300" y1="176" x2="300" y2="210" stroke-width="2"/>
        <line x1="239" y1="149" x2="273" y2="149" stroke-width="2"/>
        <line x1="327" y1="149" x2="361" y2="149" stroke-width="2"/>
        <line x1="257" y1="106" x2="279" y2="128" stroke-width="1.6"/>
        <line x1="321" y1="170" x2="343" y2="192" stroke-width="1.6"/>
        <line x1="343" y1="106" x2="321" y2="128" stroke-width="1.6"/>
        <line x1="279" y1="170" x2="257" y2="192" stroke-width="1.6"/>
      </g>
      <circle cx="300" cy="149" r="14" fill="#e8c474"/>
      <g stroke="#f6e0a6" stroke-opacity="0.55" stroke-width="1.4" stroke-linecap="round">
        <line x1="150" y1="112" x2="150" y2="148"/>
        <line x1="132" y1="130" x2="168" y2="130"/>
        <line x1="452" y1="118" x2="452" y2="146"/>
        <line x1="438" y1="132" x2="466" y2="132"/>
      </g>
      <circle cx="110" cy="210" r="3" fill="#e8c474" fill-opacity="0.55"/>
      <circle cx="490" cy="216" r="3" fill="#e8c474" fill-opacity="0.55"/>
      <line x1="210" y1="316" x2="390" y2="316" stroke="#e8c474" stroke-width="1" stroke-opacity="0.5"/>
    </svg>`
  },
  terracotta: {
    name: 'Sunlit Clay',
    swatch: '#c97b59',
    frontGrad: ['#f8ece1', '#f1d9c6'],
    backGrad: ['#fdf8f2', '#f3e6d8'],
    ink: '#4d2b1c',
    backInk: '#4d2b1c',
    accent: '#b85c38',
    muted: '#7a523e',
    backMuted: '#7a523e',
    border: '#c97b59',
    envBody: '#c97b59',
    envFlap: '#d58967',
    seal: '#4d6b53',
    artSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
      <rect x="20" y="20" width="560" height="360" rx="8" fill="none" stroke="#c97b59" stroke-width="1.6" stroke-opacity="0.7"/>
      <path d="M225 208 A75 75 0 0 1 375 208 Z" fill="#c97b59" fill-opacity="0.88"/>
      <path d="M180 208 L420 208" stroke="#7a523e" stroke-width="1.2" stroke-opacity="0.5"/>
      <circle cx="300" cy="148" r="24" fill="#f8ece1" fill-opacity="0.88"/>
      <path d="M148 208 Q166 176 196 186 Q178 210 148 208 Z" fill="#6b8260" fill-opacity="0.8"/>
      <path d="M452 208 Q434 176 404 186 Q422 210 452 208 Z" fill="#6b8260" fill-opacity="0.8"/>
      <line x1="215" y1="316" x2="385" y2="316" stroke="#c97b59" stroke-width="1" stroke-opacity="0.6"/>
    </svg>`
  }
};

export const STAMPS = {
  starburst: {
    label: 'Star',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="2" fill="#f0e6cf"/><path d="M18 6l2.6 9.4L30 18l-9.4 2.6L18 30l-2.6-9.4L6 18l9.4-2.6z" fill="#a9813a"/></svg>`
  },
  crescent: {
    label: 'Moon',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="2" fill="#1d3650"/><path d="M21 9a9 9 0 1 0 6 15.5A7.2 7.2 0 1 1 21 9z" fill="#e6b865"/></svg>`
  },
  pine: {
    label: 'Pine',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="2" fill="#244a3b"/><polygon points="18,7 11,17 25,17" fill="#d8e3d5"/><polygon points="18,13 9,25 27,25" fill="#bdd0b8"/><rect x="16" y="25" width="4" height="4" fill="#c7a45e"/></svg>`
  },
  sparkle: {
    label: 'Spark',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="2" fill="#23263d"/><circle cx="18" cy="18" r="4.5" fill="#e8c474"/><g stroke="#e8c474" stroke-width="1.6" stroke-linecap="round"><line x1="18" y1="6" x2="18" y2="10"/><line x1="18" y1="26" x2="18" y2="30"/><line x1="6" y1="18" x2="10" y2="18"/><line x1="26" y1="18" x2="30" y2="18"/></g></svg>`
  },
  olive: {
    label: 'Leaf',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="2" fill="#f3e6d8"/><path d="M10 27C10 15 18 9 27 9c0 9-6 18-17 18z" fill="#5a7352"/><path d="M10 27L24 12" stroke="#f3e6d8" stroke-width="1.5" stroke-linecap="round"/></svg>`
  }
};
