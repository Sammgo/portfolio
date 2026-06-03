import { useState, useEffect, useRef, useCallback } from 'react';
import './TerminalMode.css';

// ── THEMES ───────────────────────────────────────────────────────────────────

const THEMES = {
  gruvbox: {
    name: 'Gruvbox Dark',
    bg: '#282828', bgHard: '#1d2021', surface: '#3c3836', border: '#504945',
    fg: '#ebdbb2', fgDim: '#928374',
    red: '#fb4934', green: '#b8bb26', yellow: '#fabd2f',
    blue: '#83a598', purple: '#d3869b', orange: '#fe8019',
  },
  monokai: {
    name: 'Monokai',
    bg: '#272822', bgHard: '#1e1f1c', surface: '#3e3d32', border: '#75715e',
    fg: '#f8f8f2', fgDim: '#75715e',
    red: '#f92672', green: '#a6e22e', yellow: '#e6db74',
    blue: '#66d9e8', purple: '#ae81ff', orange: '#fd971f',
  },
  xcode: {
    name: 'Xcode Dark',
    bg: '#1c1c1e', bgHard: '#000000', surface: '#2c2c2e', border: '#3a3a3c',
    fg: '#ffffff', fgDim: '#7f8c98',
    red: '#ff6961', green: '#65d98b', yellow: '#ffd426',
    blue: '#4eb0cc', purple: '#bf83d4', orange: '#f0a44c',
  },
};

// ── CONTENT HELPERS ──────────────────────────────────────────────────────────

const L = (...spans) => spans;
const S = (text, color = 'fg', bold = false) => ({ text, color, bold });
const BLANK = [];

// ── SECTION CONTENT ──────────────────────────────────────────────────────────

const HOME_OUTPUT = [
  L(S('╔══════════════════════════════════════════╗', 'blue')),
  L(S('║', 'blue'), S('            Sam Mathews                   ', 'yellow'), S('║', 'blue')),
  L(S('╚══════════════════════════════════════════╝', 'blue')),
  BLANK,
  L(S('Name    ', 'green', true), S('Sam Mathews', 'fg')),
  L(S('Role    ', 'green', true), S('Cybersecurity Specialist & InfoSec Student', 'fg')),
  L(S('Uni     ', 'green', true), S('Royal Holloway, University of London', 'fg')),
  BLANK,
  L(S('About Me', 'yellow', true)),
  L(S('  Computer Science student specialising in Information Security.', 'fg')),
  L(S('  Interest in Cryptographic implementations and secure system architecture.', 'fg')),
  BLANK,
  L(S('  Final year project: Lattice-based cryptography in Go (ML-KEM/Kyber).', 'fg')),
  L(S('  LWE-based encryption + Fujisaki-Okamoto transform + full KEM via Lattigo v5.', 'fg')),
  BLANK,
  L(S('Contact ', 'yellow', true)),
  L(S('  Email    ', 'blue'), S('samuelmathews2187@gmail.com', 'fg')),
  L(S('  LinkedIn ', 'blue'), S('linkedin.com/in/samuel-mathews-411483279', 'fg')),
  BLANK,
  L(S('Type ', 'fgDim'), S('skills', 'green'), S(' | ', 'fgDim'), S('projects', 'green'), S(' | ', 'fgDim'), S('timeline', 'green'), S(' | ', 'fgDim'), S('trivia', 'green'), S(' to continue.', 'fgDim')),
];

const SKILLS_OUTPUT = [
  L(S('Cryptography & PQC', 'yellow', true)),
  L(S('  Lattice-Based Cryptography  •  ML-KEM / Kyber  •  LWE & Module-LWE', 'fg')),
  L(S('  Fujisaki-Okamoto Transform  •  Zero-Knowledge Proofs  •  Post-Quantum Protocols', 'fg')),
  BLANK,
  L(S('Programming', 'yellow', true)),
  L(S('  Python  •  Java  •  C/C++  •  Golang  •  JavaScript  •  TypeScript  •  Assembly', 'fg')),
  BLANK,
  L(S('Web / Infra', 'yellow', true)),
  L(S('  React  •  Flask  •  Django  •  FastAPI  •  SpringBoot  •  Echo  •  Gin  •  Docker  •  CI/CD', 'fg')),
  BLANK,
  L(S('Systems / OS', 'yellow', true)),
  L(S('  Linux Kernels  •  Windows Servers  •  Shell Scripting  •  Cloud Infrastructure  •  Git', 'fg')),
  BLANK,
  L(S('Data Systems', 'yellow', true)),
  L(S('  PostgreSQL  •  SQLite  •  MySQL  •  BadgerDB', 'fg')),
  BLANK,
  L(S('Security', 'yellow', true)),
  L(S('  Pen Testing  •  Firmware/Embedded Systems Security  •  Vulnerability Research', 'fg')),
  L(S('  Cryptographic Implementations  •  Ciphering', 'fg')),
  BLANK,
  L(S('Theoretical CS', 'yellow', true)),
  L(S('  Discrete Maths  •  Algorithm Analysis  •  Automata  •  Cryptography Theory  •  Number Theory', 'fg')),
];

const PROJECTS_OUTPUT = [
  L(S('total 8 projects', 'fgDim')),
  BLANK,
  L(S('[01] ', 'purple'), S('pqseal               ', 'green', true), S('Go • ML-KEM • Post-Quantum Cryptography', 'fgDim')),
  L(S('     Post-quantum file encryption tool built on ML-KEM/Kyber', 'fg')),
  BLANK,
  L(S('[02] ', 'purple'), S('huawei-audio-manager  ', 'green', true), S('C • Linux Daemon', 'fgDim')),
  L(S('     Daemon to fix soundcard issue on Linux laptop', 'fg')),
  BLANK,
  L(S('[03] ', 'purple'), S('dashdocs             ', 'green', true), S('TypeScript • CSS • Web', 'fgDim')),
  L(S('     Developer cheatsheet — dashdocs.co.uk', 'fg')),
  BLANK,
  L(S('[04] ', 'purple'), S('portfolio            ', 'green', true), S('React • Echo • SQLite', 'fgDim')),
  L(S('     Full-stack portfolio with Linux-inspired UI', 'fg')),
  BLANK,
  L(S('[05] ', 'purple'), S('phone-charger        ', 'green', true), S('Python • Circuit Design', 'fgDim')),
  L(S('     Universal charging solution with power management', 'fg')),
  BLANK,
  L(S('[06] ', 'purple'), S('restaurant-system    ', 'green', true), S('Flask • Python • SQL', 'fgDim')),
  L(S('     Year 2 team project backend', 'fg')),
  BLANK,
  L(S('[07] ', 'purple'), S('keylogger            ', 'green', true), S('Python • Windows', 'fgDim')),
  L(S('     Pen-testing interview tool', 'fg')),
  BLANK,
  L(S('[08] ', 'purple'), S('rising-pixel         ', 'green', true), S('Python • SimpleGUI', 'fgDim')),
  L(S('     Doodle Jump-style game with Eastern aesthetic', 'fg')),
  BLANK,
  L(S('Type ', 'fgDim'), S('project <name>', 'green'), S(' for details. e.g. ', 'fgDim'), S('project pqseal', 'yellow')),
];

const TIMELINE_OUTPUT = [
  L(S('─── 2022-2023 ──────────────────────────────────', 'fgDim')),
  L(S(' ▶  CNC Machine Operator', 'yellow', true)),
  L(S('    Precision machining  •  Heidenhain programming  •  Engineering projects  •  QC', 'fg')),
  BLANK,
  L(S('─── 2023-2024 ──────────────────────────────────', 'fgDim')),
  L(S(' ▶  CS Year 1 @ Royal Holloway', 'yellow', true)),
  L(S('    Python development  •  Object Oriented Programming  •  Automata theory', 'fg')),
  BLANK,
  L(S('─── 2024-2025 ──────────────────────────────────', 'fgDim')),
  L(S(' ▶  CS Year 2 @ Royal Holloway', 'yellow', true)),
  L(S('    Network security  •  Advanced maths & algorithms  •  System architecture', 'fg')),
  L(S('    Database design  •  Basic cryptography', 'fg')),
  BLANK,
  L(S('─── 2025-2026 ──────────────────────────────────', 'fgDim')),
  L(S(' ▶  CS Year 3 @ Royal Holloway', 'yellow', true)),
  L(S('    Advanced Cryptography  •  Infrastructure Security  •  Embedded Systems Security', 'fg')),
  L(S('    Full project in Lattice-based Cryptography', 'green')),
];

const TRIVIA_OUTPUT = [
  L(S('01 ── Music & Bass', 'yellow', true)),
  L(S("  I'm an avid bass player and music listener", 'fg')),
  BLANK,
  L(S('  Favourite Bands   ', 'green'), S('The Beatles • Blur • Led Zeppelin • Dire Straits • The Strokes', 'fg')),
  L(S('  Favourite Styles  ', 'green'), S('Britpop • Classic Rock • Jazz • Psychedelic Rock • Indie Rock', 'fg')),
  BLANK,
  L(S('02 ── Ex Semi-Pro Gamer', 'yellow', true)),
  L(S('  Overwatch Support Player', 'fg')),
  BLANK,
  L(S('  Captain   ', 'green'), S('Dortmund ESports', 'fg')),
  L(S('  Career    ', 'green'), S('2020-2022', 'fg')),
  L(S('  Peak Rank ', 'green'), S('#34 Europe Server', 'fg')),
  BLANK,
  L(S('03 ── Travel Experience', 'yellow', true)),
  L(S('  East Asia + Europe', 'fg')),
  BLANK,
  L(S('  Asia    ', 'green'), S("Seoul • Naksansa • Xi'an • Nanjing • Shanghai", 'fg')),
  L(S('  Europe  ', 'green'), S('Tallinn • Stockholm • Berlin • Amsterdam • Rome • Copenhagen • Nuremberg', 'fg')),
];

const ALBUMS_LOADING = [
  L(S('Fetching album data from API...', 'fgDim')),
  L(S('Try again in a moment or type ', 'fgDim'), S('classic', 'green'), S(' for the full view.', 'fgDim')),
];

const ALBUMS_ERROR = [
  L(S('Failed to load albums from API.', 'red')),
  L(S('Type ', 'fgDim'), S('classic', 'green'), S(' to browse the ranked list visually.', 'fgDim')),
];

const ratingBar = (rating) => {
  const n = Math.max(0, Math.min(10, Math.round(rating)));
  return '█'.repeat(n) + '░'.repeat(10 - n);
};

const ratingColor = (r) => r >= 9 ? 'green' : r >= 7 ? 'yellow' : r >= 5 ? 'orange' : 'red';

const truncate = (str, len) => {
  if (!str) return '';
  return str.length > len ? str.slice(0, len - 1) + '…' : str;
};

const buildAlbumsOutput = (albums, filter = '') => {
  const needle = filter.toLowerCase().trim();
  const filtered = needle
    ? albums.filter(a =>
        (a.artist || '').toLowerCase().includes(needle) ||
        (a.album || '').toLowerCase().includes(needle))
    : albums;

  const sorted = [...filtered].sort((a, b) => {
    const diff = (b.ranking || 0) - (a.ranking || 0);
    if (diff !== 0) return diff;
    return (a.artist || '').localeCompare(b.artist || '');
  });

  const header = needle
    ? `${sorted.length} result${sorted.length !== 1 ? 's' : ''} for "${filter}"`
    : `${sorted.length} albums ranked`;

  const lines = [
    L(S('╔═══════════════════════════════════════════════════════════╗', 'blue')),
    L(S('║', 'blue'), S('  ♪  ALBUM RANKINGS                                      ', 'yellow', true), S('║', 'blue')),
    L(S('╚═══════════════════════════════════════════════════════════╝', 'blue')),
    BLANK,
    L(S(`  ${header}`, 'fgDim')),
    BLANK,
  ];

  if (sorted.length === 0) {
    lines.push(L(S('  No albums match that query.', 'red')));
    lines.push(BLANK);
    lines.push(L(S('  albums <query>', 'yellow'), S(' to search   ', 'fgDim'), S('albums', 'yellow'), S(' to list all', 'fgDim')));
    return lines;
  }

  sorted.forEach((album, idx) => {
    const rank = String(idx + 1).padStart(2, '0');
    const rating = album.ranking || 0;
    const bar = ratingBar(rating);
    const col = ratingColor(rating);
    const rStr = `${rating}/10`;
    const artist = truncate(album.artist, 22);
    const title = truncate(album.album, 28);
    const best = truncate(album.best_song, 26);
    const worst = truncate(album.worst_song, 26);

    lines.push(L(
      S(`  #${rank}  `, 'fgDim'),
      S(bar, col),
      S(`  ${rStr.padEnd(6)}`, 'fg', true),
      S(artist, 'fgDim'),
      S(' — ', 'fgDim'),
      S(title, 'fg', true),
    ));

    if (best || worst) {
      lines.push(L(
        S('         ', 'fg'),
        best  ? S(`★ ${best}`, 'green') : S('', 'fg'),
        worst ? S(`   ✗ ${worst}`, 'fgDim') : S('', 'fg'),
      ));
    }
    lines.push(BLANK);
  });

  lines.push(L(S('  albums <query>', 'yellow'), S(' to filter  ·  ', 'fgDim'), S('classic', 'green'), S(' for the full interactive view', 'fgDim')));
  return lines;
};

const CONTACT_OUTPUT = [
  L(S('Contact Information', 'yellow', true)),
  BLANK,
  L(S('Email    ', 'green'), S('samuelmathews2187@gmail.com', 'fg')),
  L(S('LinkedIn ', 'green'), S('linkedin.com/in/samuel-mathews-411483279/', 'fg')),
  L(S('CV       ', 'green'), S('Available for download in classic mode', 'fgDim')),
];

const WHOAMI_OUTPUT = [
  L(S('sam', 'green')),
  BLANK,
  L(S('uid=1000(sam) gid=1000(sam) groups=1000(sam),27(sudo),1001(security)', 'fgDim')),
  BLANK,
  L(S('Sam Mathews — CS Student @ Royal Holloway', 'fg')),
  L(S('Specialisation: Information Security', 'fg')),
  L(S('Focus: Post-Quantum Cryptography, Secure Systems', 'fg')),
];

const LS_OUTPUT = [
  L(S('drwxr-xr-x  ', 'fgDim'), S('home      ', 'blue'), S('About me & contact info', 'fgDim')),
  L(S('drwxr-xr-x  ', 'fgDim'), S('skills    ', 'blue'), S('Technical skills & tools', 'fgDim')),
  L(S('drwxr-xr-x  ', 'fgDim'), S('projects  ', 'blue'), S('Project showcase', 'fgDim')),
  L(S('drwxr-xr-x  ', 'fgDim'), S('timeline  ', 'blue'), S('Career & education history', 'fgDim')),
  L(S('drwxr-xr-x  ', 'fgDim'), S('trivia    ', 'blue'), S('Fun facts & hobbies', 'fgDim')),
  L(S('drwxr-xr-x  ', 'fgDim'), S('albums    ', 'blue'), S('Album rankings', 'fgDim')),
];

const HELP_OUTPUT = [
  L(S('Available Commands', 'yellow', true)),
  BLANK,
  L(S('Navigation  (cd or sidebar only)', 'green', true)),
  L(S('  cd home      ', 'yellow'), S('About me & contact', 'fg')),
  L(S('  cd skills    ', 'yellow'), S('Technical skills', 'fg')),
  L(S('  cd projects  ', 'yellow'), S('Project list', 'fg')),
  L(S('  cd timeline  ', 'yellow'), S('Career & education', 'fg')),
  L(S('  cd trivia    ', 'yellow'), S('Fun facts & hobbies', 'fg')),
  L(S('  cd albums    ', 'yellow'), S('Go to album rankings', 'fg')),
  L(S('  cd ..        ', 'yellow'), S('Go up a directory', 'fg')),
  BLANK,
  L(S('Albums', 'green', true)),
  L(S('  albums              ', 'yellow'), S('Show all ranked albums', 'fg')),
  L(S('  albums <query>      ', 'yellow'), S('Filter by artist or album name', 'fg')),
  L(S('  albums beatles      ', 'yellow'), S('e.g. filter for The Beatles', 'fgDim')),
  L(S('  albums blur         ', 'yellow'), S('e.g. filter for Blur', 'fgDim')),
  BLANK,
  L(S('Commands', 'green', true)),
  L(S('  help           ', 'yellow'), S('Show this menu', 'fg')),
  L(S('  ls             ', 'yellow'), S('List all sections', 'fg')),
  L(S('  clear          ', 'yellow'), S('Clear terminal', 'fg')),
  L(S('  whoami         ', 'yellow'), S('System info', 'fg')),
  L(S('  neofetch       ', 'yellow'), S('ASCII art + system info', 'fg')),
  L(S('  contact        ', 'yellow'), S('Contact details', 'fg')),
  L(S('  project <name> ', 'yellow'), S('Project details', 'fg')),
  L(S('  classic        ', 'yellow'), S('Switch to classic view', 'fg')),
  BLANK,
  L(S('Shortcuts', 'green', true)),
  L(S('  ↑ / ↓     ', 'blue'), S('Command history', 'fg')),
  L(S('  Tab        ', 'blue'), S('Auto-complete', 'fg')),
  L(S('  Ctrl+L     ', 'blue'), S('Clear screen', 'fg')),
];

// ── PROJECT DETAILS ──────────────────────────────────────────────────────────

const PROJECT_DETAILS = {
  pqseal: [
    L(S('PQSeal', 'green', true), S(' — Post-Quantum File Encryption Tool', 'fg')),
    BLANK,
    L(S('Tech     ', 'yellow'), S('Go, Kyber, ML-KEM, Lattigo v5, Post-Quantum Cryptography', 'fg')),
    BLANK,
    L(S('Details', 'yellow')),
    L(S('  A post-quantum secure file encryption CLI tool. Built from knowledge', 'fg')),
    L(S('  extended from my Final Year Project. Built on ML-KEM (Kyber) using', 'fg')),
    L(S('  Lattigo v5, implementing a full KEM-based encryption pipeline with', 'fg')),
    L(S('  a Fujisaki-Okamoto transformation layer. Designed as a replacement', 'fg')),
    L(S('  for classical asymmetric encryption tools.', 'fg')),
  ],
  'huawei-audio-manager': [
    L(S('Huawei Audio Manager', 'green', true), S(' — Linux Audio Daemon', 'fg')),
    BLANK,
    L(S('Tech     ', 'yellow'), S('C, Linux Daemon', 'fg')),
    BLANK,
    L(S('Details', 'yellow')),
    L(S('  A daemon programmed in C to find, register and connect to my', 'fg')),
    L(S("  laptop's soundcard on Ubuntu which wasn't automatically found", 'fg')),
    L(S('  or supported on Linux systems.', 'fg')),
  ],
  dashdocs: [
    L(S('DashDocs', 'green', true), S(' — Developer Cheatsheet', 'fg')),
    BLANK,
    L(S('Tech     ', 'yellow'), S('TypeScript, CSS, Web', 'fg')),
    L(S('URL      ', 'yellow'), S('dashdocs.co.uk', 'blue')),
    BLANK,
    L(S('Details', 'yellow')),
    L(S('  A TypeScript project so developers can quickly look up any', 'fg')),
    L(S('  syntax, command, language, library, git, data structures and more.', 'fg')),
  ],
  portfolio: [
    L(S('Portfolio Website', 'green', true), S(' — This Site', 'fg')),
    BLANK,
    L(S('Tech     ', 'yellow'), S('React JSX, Echo Framework, SQLite, CSS', 'fg')),
    BLANK,
    L(S('Details', 'yellow')),
    L(S('  Personal portfolio with a Linux-inspired terminal UI. Features a', 'fg')),
    L(S('  Go/Echo backend with SQLite database, and a React JSX frontend.', 'fg')),
  ],
  'phone-charger': [
    L(S('Phone Charger', 'green', true), S(' — Hardware Project', 'fg')),
    BLANK,
    L(S('Tech     ', 'yellow'), S('Python, Circuit Design, Arduino', 'fg')),
    BLANK,
    L(S('Details', 'yellow')),
    L(S('  Multi-standard charging solution with dynamic power adjustment', 'fg')),
    L(S('  and custom Python firmware. Hand-soldered PCB with Arduino control.', 'fg')),
  ],
  'restaurant-system': [
    L(S('Restaurant Management System', 'green', true), S(' — Team Project', 'fg')),
    BLANK,
    L(S('Tech     ', 'yellow'), S('Flask, Python, SQL', 'fg')),
    BLANK,
    L(S('Details', 'yellow')),
    L(S('  Year 2 team project. Responsible for the backend — API endpoints,', 'fg')),
    L(S('  database interactions, order handling, and authentication.', 'fg')),
  ],
  keylogger: [
    L(S('Keylogger', 'green', true), S(' — Security Tool', 'fg')),
    BLANK,
    L(S('Tech     ', 'yellow'), S('Python, Windows', 'fg')),
    BLANK,
    L(S('Details', 'yellow')),
    L(S('  A keylogger created for a penetration testing interview.', 'fg')),
    L(S('  Captures keystrokes across the entire system and saves to file.', 'fg')),
  ],
  'rising-pixel': [
    L(S('The Rising Pixel', 'green', true), S(' — Python Game', 'fg')),
    BLANK,
    L(S('Tech     ', 'yellow'), S('Python, SimpleGUI', 'fg')),
    BLANK,
    L(S('Details', 'yellow')),
    L(S('  A Doodle Jump-style game with an Eastern aesthetic, created in Year 1.', 'fg')),
    L(S('  Built using SimpleGUI despite minimal documentation.', 'fg')),
  ],
};

// ── NEOFETCH ─────────────────────────────────────────────────────────────────

const buildNeofetchOutput = (themeName) => {
  const t = THEMES[themeName];
  const ascii = [
    '  /$$$$$$   /$$$$$$  /$$      /$$   ',
    ' /$$__  $$ /$$__  $$| $$$    /$$$   ',
    '| $$  \\__/| $$  \\ $$| $$$$  /$$$$   ',
    '|  $$$$$$ | $$$$$$$$| $$ $$/$$ $$   ',
    ' \\____  $$| $$__  $$| $$  $$$| $$   ',
    ' /$$  \\ $$| $$  | $$| $$\\  $ | $$   ',
    '|  $$$$$$/| $$  | $$| $$ \\/  | $$   ',
    ' \\______/ |__/  |__/|__/     |__/   ',
  ];
  const info = [
    [S('sam', 'green', true), S('@', 'fgDim'), S('portfolio', 'blue', true)],
    [S('─────────────────────', 'fgDim')],
    [S('OS:       ', 'green'), S('Portfolio Linux x86_64', 'fg')],
    [S('Host:     ', 'green'), S('Developer Machine', 'fg')],
    [S('Kernel:   ', 'green'), S('5.9-pqc-dev', 'fg')],
    [S('Shell:    ', 'green'), S('zsh 5.9', 'fg')],
    [S('Terminal: ', 'green'), S('sam-term v1.0', 'fg')],
    [S('Lang:     ', 'green'), S('Go, Python, JavaScript, C', 'fg')],
    [S('Theme:    ', 'green'), S(t.name, 'yellow')],
  ];
  const maxLen = Math.max(ascii.length, info.length);
  const result = [];
  for (let i = 0; i < maxLen; i++) {
    const asciiText = (ascii[i] || '').padEnd(37, ' ');
    const infoLine = info[i] || [];
    result.push([S(asciiText, 'yellow'), ...infoLine]);
  }
  result.push(BLANK);
  return result;
};

// ── WELCOME ──────────────────────────────────────────────────────────────────

const buildWelcome = (themeName) => [
  ...buildNeofetchOutput(themeName),
  L(S('Welcome to ', 'fgDim'), S('sam-term v1.0', 'green', true)),
  L(S('Type ', 'fgDim'), S('help', 'yellow'), S(' for available commands or click any command in the sidebar.', 'fgDim')),
  BLANK,
];

// ── COMPLETIONS ───────────────────────────────────────────────────────────────

const COMPLETIONS = [
  'cd', 'albums', 'project', 'help', 'ls', 'clear',
  'whoami', 'neofetch', 'contact', 'classic',
];

// ── COMPONENT ────────────────────────────────────────────────────────────────

export default function TerminalMode({ onSwitchToClassic }) {
  const [currentTheme, setCurrentTheme] = useState('gruvbox');
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [cwd, setCwd] = useState('~');
  const [albumsCache, setAlbumsCache] = useState({ status: 'idle', data: [] });

  const outputRef = useRef(null);
  const inputRef = useRef(null);
  const theme = THEMES[currentTheme];

  // Pre-fetch albums on mount so they're ready when the user asks
  useEffect(() => {
    setAlbumsCache(c => ({ ...c, status: 'loading' }));
    fetch('https://sammathews.co.uk/api/albums')
      .then(r => r.json())
      .then(data => setAlbumsCache({ status: 'loaded', data: Array.isArray(data) ? data : [] }))
      .catch(() => setAlbumsCache({ status: 'error', data: [] }));
  }, []);

  useEffect(() => {
    setHistory([{ type: 'output', lines: buildWelcome(currentTheme) }]);
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const renderLine = useCallback((line, lineIdx) => {
    if (!line || line.length === 0) {
      return <div key={lineIdx} className="tm-line tm-blank"> </div>;
    }
    return (
      <div key={lineIdx} className="tm-line">
        {line.map((span, spanIdx) => (
          <span
            key={spanIdx}
            style={{
              color: theme[span.color] || span.color || theme.fg,
              fontWeight: span.bold ? '700' : '400',
            }}
          >
            {span.text}
          </span>
        ))}
      </div>
    );
  }, [theme]);

  const getCommandOutput = useCallback((cmd) => {
    const parts = cmd.trim().split(/\s+/);
    const command = parts[0].toLowerCase();
    const arg = parts.slice(1).join('-').toLowerCase();
    const argRaw = parts.slice(1).join(' ');

    const albumsOutput = () => {
      setCwd('~/albums');
      if (albumsCache.status === 'loaded') return buildAlbumsOutput(albumsCache.data, argRaw);
      if (albumsCache.status === 'error') return ALBUMS_ERROR;
      return ALBUMS_LOADING;
    };

    // Navigation only via cd — direct section names are not commands
    const navMap = {
      home:     () => { setCwd('~');           return HOME_OUTPUT;     },
      skills:   () => { setCwd('~/skills');    return SKILLS_OUTPUT;   },
      projects: () => { setCwd('~/projects');  return PROJECTS_OUTPUT; },
      timeline: () => { setCwd('~/timeline');  return TIMELINE_OUTPUT; },
      trivia:   () => { setCwd('~/trivia');    return TRIVIA_OUTPUT;   },
      albums:   albumsOutput,
    };

    const NAV_SECTIONS = Object.keys(navMap);

    switch (command) {
      case 'help':    return HELP_OUTPUT;
      case 'ls':      return LS_OUTPUT;
      case 'whoami':  return WHOAMI_OUTPUT;
      case 'contact': return CONTACT_OUTPUT;
      case 'neofetch': return buildNeofetchOutput(currentTheme);

      case 'albums': return albumsOutput();

      case 'cd': {
        const target = parts.slice(1).join(' ').replace(/^~\//, '').toLowerCase().trim();
        if (!target || target === '~') { setCwd('~'); return []; }
        if (target === '..') { setCwd('~'); return []; }
        if (navMap[target]) return navMap[target]();
        return [L(S(`cd: ${target}: No such directory`, 'red'))];
      }

      case 'project': {
        if (!arg) return [
          L(S('Usage: ', 'fgDim'), S('project <name>', 'yellow')),
          L(S('e.g.   ', 'fgDim'), S('project pqseal', 'yellow')),
        ];
        const key = parts.slice(1).join('-').toLowerCase();
        return PROJECT_DETAILS[key] || [
          L(S(`project '${parts.slice(1).join(' ')}' not found`, 'red')),
          BLANK,
          ...PROJECTS_OUTPUT,
        ];
      }

      case 'classic': {
        onSwitchToClassic();
        return [L(S('Switching to classic mode...', 'green'))];
      }

      case '': return null;

      default: {
        if (NAV_SECTIONS.includes(command)) {
          return [
            L(S(`bash: ${command}: command not found`, 'red')),
            L(S('Navigate with: ', 'fgDim'), S(`cd ${command}`, 'yellow'), S(' — or click a section in the sidebar.', 'fgDim')),
          ];
        }
        return [
          L(S(`bash: ${command}: command not found`, 'red')),
          L(S('Type ', 'fgDim'), S('help', 'yellow'), S(' for available commands.', 'fgDim')),
        ];
      }
    }
  }, [currentTheme, onSwitchToClassic, albumsCache]);

  const processCommand = useCallback((cmd) => {
    const trimmed = cmd.trim();

    if (trimmed.toLowerCase() === 'clear') {
      setHistory([]);
      return;
    }

    if (trimmed) {
      setCmdHistory(prev => [trimmed, ...prev.slice(0, 49)]);
    }
    setHistIdx(-1);

    const output = getCommandOutput(trimmed);
    setHistory(prev => [
      ...prev,
      { type: 'command', text: trimmed, cwd },
      ...(output && output.length > 0 ? [{ type: 'output', lines: output }] : []),
    ]);
  }, [cwd, getCommandOutput]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      processCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHistIdx(prev => {
        const next = Math.min(prev + 1, cmdHistory.length - 1);
        setInput(cmdHistory[next] || '');
        return next;
      });
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHistIdx(prev => {
        const next = Math.max(prev - 1, -1);
        setInput(next === -1 ? '' : cmdHistory[next] || '');
        return next;
      });
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const partial = input.toLowerCase().split(/\s/)[0];
      if (!partial) return;
      const matches = COMPLETIONS.filter(c => c.startsWith(partial));
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        setHistory(prev => [...prev, {
          type: 'output',
          lines: [L(S(matches.join('  '), 'fgDim'))],
        }]);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    }
  }, [input, cmdHistory, processCommand]);

  const handleTerminalClick = () => inputRef.current?.focus();

  const sidebarNavCmds = [
    ['home',     'About me'],
    ['skills',   'Technical skills'],
    ['projects', 'Projects list'],
    ['timeline', 'Career history'],
    ['trivia',   'Fun facts'],
    ['albums',   'Album rankings'],
  ];

  const sidebarAlbumCmds = [
    ['albums',           'All ranked albums'],
    ['albums <query>',   'Filter albums'],
    ['albums beatles',   '↳ e.g. The Beatles'],
    ['albums blur',      '↳ e.g. Blur'],
    ['albums led zep',   '↳ e.g. Led Zeppelin'],
  ];

  const sidebarUtilCmds = [
    ['cd <section>',   'Navigate to section'],
    ['cd ..',          'Go up a directory'],
    ['ls',             'List sections'],
    ['help',           'Show all commands'],
    ['clear',          'Clear terminal'],
    ['classic',        'Switch to classic view'],
  ];

  const sidebarContentCmds = [
    ['project <name>', 'Project details'],
    ['whoami',         'System info'],
    ['neofetch',       'ASCII sysinfo'],
    ['contact',        'Contact details'],
  ];

  const sidebarShortcuts = [
    ['↑ / ↓', 'Command history'],
    ['Tab',   'Auto-complete'],
    ['Ctrl+L','Clear screen'],
  ];

  return (
    <div
      className="terminal-mode"
      style={{
        '--tm-bg': theme.bg,
        '--tm-bg-hard': theme.bgHard,
        '--tm-surface': theme.surface,
        '--tm-border': theme.border,
        '--tm-fg': theme.fg,
        '--tm-fg-dim': theme.fgDim,
        '--tm-green': theme.green,
        '--tm-yellow': theme.yellow,
        '--tm-blue': theme.blue,
        '--tm-red': theme.red,
        '--tm-purple': theme.purple,
        '--tm-orange': theme.orange,
      }}
      onClick={handleTerminalClick}
    >
      {/* ── Terminal window ── */}
      <div className="tm-window">
        <div className="tm-chrome">
          <div className="tm-wm-btns">
            <span className="tm-wm-btn">×</span>
            <span className="tm-wm-btn">−</span>
            <span className="tm-wm-btn">□</span>
          </div>
          <div className="tm-title">
            <span style={{ color: theme.green }}>sam</span>
            <span style={{ color: theme.fgDim }}>@</span>
            <span style={{ color: theme.blue }}>portfolio</span>
            <span style={{ color: theme.fgDim }}>:</span>
            <span style={{ color: theme.yellow }}>{cwd}</span>
          </div>
          <div className="tm-chrome-spacer"></div>
        </div>

        <div className="tm-output" ref={outputRef}>
          {history.map((entry, idx) => (
            <div key={idx} className="tm-entry">
              {entry.type === 'command' && (
                <div className="tm-prompt-line">
                  <span style={{ color: theme.green }}>sam</span>
                  <span style={{ color: theme.fgDim }}>@</span>
                  <span style={{ color: theme.blue }}>portfolio</span>
                  <span style={{ color: theme.fgDim }}>:</span>
                  <span style={{ color: theme.yellow }}>{entry.cwd}</span>
                  <span style={{ color: theme.fg }}>$ </span>
                  <span style={{ color: theme.fg }}>{entry.text}</span>
                </div>
              )}
              {entry.type === 'output' && (
                <div className="tm-output-block">
                  {entry.lines.map((line, lineIdx) => renderLine(line, lineIdx))}
                </div>
              )}
            </div>
          ))}

          <div className="tm-prompt-line tm-active">
            <span style={{ color: theme.green }}>sam</span>
            <span style={{ color: theme.fgDim }}>@</span>
            <span style={{ color: theme.blue }}>portfolio</span>
            <span style={{ color: theme.fgDim }}>:</span>
            <span style={{ color: theme.yellow }}>{cwd}</span>
            <span style={{ color: theme.fg }}>$ </span>
            <span className="tm-input-text" style={{ color: theme.fg }}>{input}</span>
            <span className="tm-cursor" style={{ color: theme.green }}>▋</span>
          </div>
        </div>

        <input
          ref={inputRef}
          className="tm-hidden-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </div>

      {/* ── Sidebar ── */}
      <div className="tm-sidebar" onClick={e => e.stopPropagation()}>

        {/* Theme section */}
        <div className="tm-sidebar-section">
          <div className="tm-sidebar-header">THEME</div>
          <div className="tm-theme-buttons">
            {Object.entries(THEMES).map(([key, t]) => (
              <button
                key={key}
                className={`tm-theme-btn ${currentTheme === key ? 'active' : ''}`}
                onClick={() => setCurrentTheme(key)}
                style={{
                  background: currentTheme === key ? theme.surface : 'transparent',
                  color: currentTheme === key ? theme.yellow : theme.fgDim,
                  borderColor: currentTheme === key ? theme.yellow : theme.border,
                }}
              >
                <span className="tm-theme-swatch" style={{ background: t.green }}></span>
                <span className="tm-theme-swatch" style={{ background: t.yellow }}></span>
                <span className="tm-theme-swatch" style={{ background: t.blue }}></span>
                <span className="tm-theme-swatch" style={{ background: t.purple }}></span>
                {t.name}
              </button>
            ))}
          </div>
        </div>

        {/* Navigate — cd <section> or click */}
        <div className="tm-sidebar-section">
          <div className="tm-sidebar-header">NAVIGATE  <span style={{opacity:.45,fontWeight:400}}>cd or click</span></div>
          {sidebarNavCmds.map(([cmd, desc]) => (
            <div
              key={cmd}
              className="tm-cmd-row tm-cmd-clickable"
              onClick={() => { processCommand('cd ' + cmd); inputRef.current?.focus(); }}
            >
              <span className="tm-cmd-name" style={{ color: theme.green }}>cd {cmd}</span>
              <span className="tm-cmd-desc" style={{ color: theme.fgDim }}>— {desc}</span>
            </div>
          ))}
        </div>

        {/* Albums */}
        <div className="tm-sidebar-section">
          <div className="tm-sidebar-header">ALBUMS</div>
          {sidebarAlbumCmds.map(([cmd, desc]) => (
            <div
              key={cmd}
              className={`tm-cmd-row${!cmd.startsWith('albums ↳') && !cmd.startsWith('albums ←') ? ' tm-cmd-clickable' : ''}`}
              style={{ opacity: cmd.startsWith('↳') || desc.startsWith('↳') ? 0.65 : 1 }}
              onClick={() => {
                if (!cmd.startsWith('albums ↳') && !cmd.startsWith('albums ←')) {
                  processCommand(cmd.replace('<query>', ''));
                  inputRef.current?.focus();
                }
              }}
            >
              <span className="tm-cmd-name" style={{ color: theme.yellow }}>{cmd}</span>
              <span className="tm-cmd-desc" style={{ color: theme.fgDim }}>— {desc}</span>
            </div>
          ))}
        </div>

        {/* Commands */}
        <div className="tm-sidebar-section">
          <div className="tm-sidebar-header">COMMANDS</div>
          {sidebarUtilCmds.map(([cmd, desc]) => (
            <div key={cmd} className="tm-cmd-row">
              <span className="tm-cmd-name" style={{ color: theme.yellow }}>{cmd}</span>
              <span className="tm-cmd-desc" style={{ color: theme.fgDim }}>— {desc}</span>
            </div>
          ))}
        </div>

        {/* Content commands */}
        <div className="tm-sidebar-section">
          <div className="tm-sidebar-header">CONTENT</div>
          {sidebarContentCmds.map(([cmd, desc]) => (
            <div key={cmd} className="tm-cmd-row">
              <span className="tm-cmd-name" style={{ color: theme.purple }}>{cmd}</span>
              <span className="tm-cmd-desc" style={{ color: theme.fgDim }}>— {desc}</span>
            </div>
          ))}
        </div>

        {/* Shortcuts */}
        <div className="tm-sidebar-section">
          <div className="tm-sidebar-header">SHORTCUTS</div>
          {sidebarShortcuts.map(([key, desc]) => (
            <div key={key} className="tm-cmd-row">
              <span className="tm-cmd-name" style={{ color: theme.blue }}>{key}</span>
              <span className="tm-cmd-desc" style={{ color: theme.fgDim }}>— {desc}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
