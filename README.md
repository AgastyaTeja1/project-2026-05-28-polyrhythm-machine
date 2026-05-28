# 🎵 Polyrhythm Machine

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-pink?logo=framer)](https://www.framer.com/motion)
[![Web Audio API](https://img.shields.io/badge/Web_Audio_API-built--in-orange)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
[![Tests](https://img.shields.io/badge/Tests-69_passing-brightgreen)](/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Watch circular orbits with different beat counts create mesmerizing polyrhythmic patterns and music in real-time.**

---

## 🎯 Problem Statement

Polyrhythms — multiple simultaneous rhythms with different beat counts — are one of music's most fascinating phenomena. Found in West African drumming, jazz, classical Indian music, and experimental electronic music, polyrhythms create complex, interlocking patterns that feel both mathematical and hypnotic.

Yet understanding *why* they work the way they do is hard. Most music theory explanations use static notation or simple audio clips. The spatial and mathematical relationships between rhythms are rarely visualized.

Polyrhythm Machine solves this by turning abstract rhythm mathematics into a living, breathing animation. Each track orbits as a glowing ball around a circular path with evenly-spaced beat markers. Since all tracks share the same one-measure duration, a 3-beat track triggers 3 times while a 2-beat track triggers twice — creating a perfect 3:2 polyrhythm, visible and audible simultaneously.

The result is a tool that's equally useful for music students learning about meter, producers exploring rhythmic complexity, and anyone who just wants to experience beautiful mathematical patterns set to sound.

---

## ✨ Features

- **6 built-in presets** — Classic 3:2, African 4:3, Complex 5:4:3, Primes 2:3:5, Jazz 7:4, Cosmic 2:3:4:6
- **Up to 8 simultaneous tracks**, each with its own beat count (2–16), color, waveform, and volume
- **4 waveform types** — sine, triangle, square, sawtooth with dual-oscillator synthesis and natural decay
- **8 musical scales** — pentatonic, major, minor, blues, chromatic, dorian, phrygian, lydian
- **12 root notes** with real-time scale transposition
- **Real-time LCM calculation** — shows when all tracks will realign and the cycle duration
- **Canvas-rendered orbital animation** — glowing trails, beat-triggered ripples, floating note names
- **Interactive piano keyboard** — highlights active notes in their track colors
- **Dynamics compression** — master DynamicsCompressorNode prevents clipping at high track counts
- **Glassmorphism UI** — frosted glass panels, ambient gradients, dark background
- **Framer Motion animations** — staggered track add/remove, animated tab switching, preset hover
- **Fully responsive** — 320px mobile to 4K desktop
- **Keyboard-accessible** — all controls have ARIA labels and work without a mouse

---

## 🛠 Tech Stack

| Technology | Purpose | Why Chosen |
|---|---|---|
| **Next.js 14** | React framework + static export | App Router, excellent TS support, zero-config |
| **TypeScript 5 (strict)** | Type safety | Prevents runtime errors in complex audio/animation state |
| **Web Audio API** | Sound synthesis | Zero dependencies, native browser support, sample-accurate timing |
| **Canvas 2D API** | Orbital animation | 60fps rendering of trails, ripples, and glows without a library |
| **Framer Motion 11** | UI animations | Declarative, smooth layout transitions and page animations |
| **Tailwind CSS 3** | Styling | Rapid utility-first design with custom design tokens |
| **Jest + ts-jest** | Testing | 69 unit + integration tests for pure math logic |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Browser                                │
│                                                             │
│  ┌─────────────────────┐   ┌─────────────────────────────┐  │
│  │    React UI Layer   │   │     Canvas Animation Loop   │  │
│  │                     │   │                             │  │
│  │  Controls.tsx       │◄──┤  useAnimation hook          │  │
│  │  TrackList.tsx      │   │  requestAnimationFrame      │  │
│  │  Presets.tsx        │   │  Trail/ripple rendering     │  │
│  │  PianoKeyboard.tsx  │   │  Beat detection             │  │
│  │  RatioDisplay.tsx   │   └──────────────┬──────────────┘  │
│  └─────────┬───────────┘                  │                 │
│            │                              ▼                 │
│  ┌─────────▼───────────┐   ┌─────────────────────────────┐  │
│  │  usePolyrhythm      │   │     Web Audio API           │  │
│  │  (useReducer state) │   │                             │  │
│  │                     │   │  AudioContext               │  │
│  │  tracks[]           │   │  OscillatorNode (×2)        │  │
│  │  bpm                │   │  GainNode (ADSR)            │  │
│  │  scale              │   │  DynamicsCompressorNode     │  │
│  │  rootNote           │   └─────────────────────────────┘  │
│  └─────────────────────┘                                    │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐│
│  │             Pure Logic Libraries                        ││
│  │  lib/scales.ts   — MIDI ↔ frequency, scale intervals   ││
│  │  lib/presets.ts  — 6 built-in rhythm presets           ││
│  │  lib/audio.ts    — AudioContext singleton, playNote()  ││
│  │  lib/utils.ts    — gcd/lcm, color, lerp utilities      ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
polyrhythm-machine/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, metadata, ambient background
│   │   ├── page.tsx            # Main page — wires all components together
│   │   └── globals.css         # Tailwind base, slider styles, glassmorphism
│   ├── components/
│   │   ├── PolyrhythmCanvas.tsx # Canvas element wrapper, delegates to useAnimation
│   │   ├── Controls.tsx         # BPM, play/pause, scale, root note, volume
│   │   ├── TrackList.tsx        # Add/edit/remove tracks with animated list
│   │   ├── PianoKeyboard.tsx    # Visual piano showing active notes
│   │   ├── Presets.tsx          # Preset selector with animated buttons
│   │   └── RatioDisplay.tsx     # Live LCM, ratio, and cycle duration display
│   ├── hooks/
│   │   ├── usePolyrhythm.ts    # useReducer state management for all app state
│   │   └── useAnimation.ts     # requestAnimationFrame loop, beat detection, ripples
│   ├── lib/
│   │   ├── audio.ts            # AudioContext singleton, playNote, setMasterVolume
│   │   ├── scales.ts           # 8 musical scales, MIDI utilities
│   │   ├── presets.ts          # 6 polyrhythm presets with colors and track configs
│   │   └── utils.ts            # gcd, lcm, clamp, lerp, hex color helpers
│   └── types/
│       └── index.ts            # All TypeScript interfaces and types
├── tests/
│   ├── scales.test.ts          # MIDI frequency, scale note generation (18 tests)
│   ├── utils.test.ts           # Math utilities, color helpers (27 tests)
│   ├── presets.test.ts         # Preset data validation (12 tests)
│   ├── polyrhythm-reducer.test.ts # Reducer logic (12 tests)
│   └── integration.test.ts     # End-to-end math integration (≥10 tests)
├── Dockerfile                  # Multi-stage production build
├── Dockerfile.dev              # Development with hot reload
├── docker-compose.yml          # Production one-command deploy
├── docker-compose.dev.yml      # Development with volume mounts
├── next.config.js              # Standalone output, security headers
├── tailwind.config.ts          # Custom colors, animations
├── tsconfig.json               # Strict TypeScript
├── jest.config.js              # Jest + ts-jest, path aliases
└── .env.example                # Environment variable documentation
```

---

## 🚀 Quick Start (Docker)

```bash
git clone https://github.com/AgastyaTeja1/project-2026-05-28-polyrhythm-machine.git
cd project-2026-05-28-polyrhythm-machine
cp .env.example .env
docker-compose up -d
```

Open **http://localhost:3000** → Press **Play** → Enjoy!

---

## 💻 Local Dev Setup

### Prerequisites
- Node.js 20+ (`node --version`)
- npm 9+

### Install

```bash
git clone https://github.com/AgastyaTeja1/project-2026-05-28-polyrhythm-machine.git
cd project-2026-05-28-polyrhythm-machine
npm install
```

### Configure

```bash
cp .env.example .env
# No API keys needed — all computation is client-side
```

### Run

```bash
npm run dev
# Open http://localhost:3000
```

### Test

```bash
npm test                    # Run all 69 tests
npm test -- --watch         # Watch mode
npm run type-check          # TypeScript type checking
npm run lint                # ESLint check
```

### Build

```bash
npm run build               # Production build
npm start                   # Start production server
```

---

## 🌍 Environment Variables

| Variable | Required | Default | Description | Example |
|---|---|---|---|---|
| `NEXT_PUBLIC_APP_NAME` | No | `Polyrhythm Machine` | App display name | `My Rhythm App` |
| `NEXT_PUBLIC_APP_URL` | No | `http://localhost:3000` | Public URL (for OG tags) | `https://polyrhythm.example.com` |

No database, no external APIs, no secrets required. All audio synthesis happens in-browser via the Web Audio API.

---

## 🎵 How Polyrhythms Work

### The Core Concept

All tracks share the same **one-measure cycle duration**. If the BPM is 80, one measure lasts `60 / 80 = 0.75 seconds`.

- A **3-beat track** triggers at positions `0/3`, `1/3`, `2/3` of the cycle
- A **2-beat track** triggers at positions `0/2`, `1/2` of the cycle

The ball for the 3-beat track travels 3× around its orbit per cycle; the 2-beat ball travels 2×. They start together, diverge, and meet again at the cycle end — creating the 3:2 polyrhythm.

### LCM — When Do They Align?

The **Least Common Multiple** of all beat counts tells you when every ball will simultaneously be at the start position. For 3:2, LCM = 6: they align every 6 beats, or every 2 full measures.

For 2:3:5, LCM = 30: it takes 30 beats before all three align — making the pattern feel nearly endless.

### Musical Scales

Track pitches are assigned from the selected scale starting at the root note. A 3-track setup in C pentatonic would assign C4, D4, E4 (the 1st, 2nd, 3rd scale degrees).

---

## 🔌 API Endpoints

This is a purely client-side application with no backend API. All state lives in the browser.

### Web Audio Graph

```
OscillatorNode (freq = MIDI note)  ─┐
                                    ├─ GainNode (ADSR) ─┐
OscillatorNode (freq × 1.002)      ─┘                   ├─ MasterGain ─ DynamicsCompressor ─ Destination
                                                         │
OscillatorNode (other tracks) ──────────────────────────┘
```

### playNote() Parameters

| Parameter | Type | Range | Description |
|---|---|---|---|
| `midiNote` | number | 0–127 | MIDI note number |
| `waveform` | OscillatorType | sine/triangle/square/sawtooth | Oscillator waveform |
| `volume` | number | 0–1 | Track volume |
| `duration` | number | seconds | Note duration (default 0.15s) |

---

## 🎨 Design System

### Color Palette

| Name | Hex | Usage |
|---|---|---|
| Background Primary | `#0a0a0f` | Page background |
| Background Secondary | `#12121a` | Card backgrounds |
| Purple | `#8b5cf6` | Primary accent, play button, active states |
| Cyan | `#06b6d4` | Secondary accent, root note selection |
| Pink | `#ec4899` | Track 3 color |
| Emerald | `#10b981` | Track 4, active indicator |
| Amber | `#f59e0b` | Track 5 color |
| Red | `#ef4444` | Track 6, mute indicator |

### Design Trends Implemented

1. **Glassmorphism** — `glass-panel` class uses `backdrop-blur-md bg-white/5 border border-white/10`. Canvas frame has frosted glass overlay.

2. **Motion UI (Framer Motion)** — Page header fades in, canvas scales in, controls slide in from right. `AnimatePresence` handles track add/remove with layout animation and `popLayout` mode.

3. **Micro-interactions** — All buttons have `whileHover={{ scale: 1.05 }}` and `whileTap={{ scale: 0.95 }}`. Slider thumb glows purple. Mute/unmute button transitions between states.

4. **Gradient accents** — App title uses `gradient-text` with purple → cyan → pink. Ratio display uses `bg-gradient-to-r`. Shimmer button animation available via `.shimmer-btn`.

5. **Canvas glow effects** — Each orbital ball has a multi-stop radial gradient (white core → track color → transparent). Trail dots fade to alpha 0. Beat ripples expand with exponential opacity decay.

6. **Dark mode** — Full dark-only design with ambient purple/cyan/pink radial blurs as background atmosphere.

7. **Skeleton loaders** — Canvas shows "Press play to start" placeholder text when stopped.

### Typography

- **Display font**: Inter (headings, labels, UI)
- **Monospace font**: JetBrains Mono (BPM counter, note names, ratios, beat counts)

---

## ⚡ Performance

- **Canvas 2D** with `devicePixelRatio` scaling for sharp rendering on HiDPI screens
- Trail effect uses `fillRect` with alpha 0.25 instead of clearing — avoids expensive full canvas wipe
- `requestAnimationFrame` with stable draw function reference via `useCallback` — no unnecessary re-renders
- Ripple array capped at 1-second age, filtered each frame
- React state updates for `activeNotes` use `Set` identity comparison to minimize re-renders
- Web Audio `exponentialRampToValueAtTime` for natural ADSR — no manual scheduling loops
- All pure math functions (`gcd`, `lcm`, `getScaleNotes`) are stateless and memoized at call sites with `useMemo`

---

## 🔒 Security

- **No external data** — zero API calls, no user data collected or stored
- **Security headers** via `next.config.js`: `X-Content-Type-Options`, `X-Frame-Options: DENY`, `X-XSS-Protection`, `Referrer-Policy`
- **No `eval()`** or dynamic code execution
- **No localStorage** persistence — session resets on reload (no stored secrets possible)
- **CSP-compatible** — no inline scripts or unsafe-eval required
- `poweredByHeader: false` hides Next.js version from attackers

---

## 📊 Database Schema

This application uses no database. All state is ephemeral, in-memory React state. Track configurations are defined in `src/lib/presets.ts` as static TypeScript objects.

---

## 🚢 Deployment

### Railway

```bash
# Install Railway CLI
npm install -g @railway/cli
railway login
railway new
railway up
```

### Fly.io

```bash
fly launch
fly deploy
```

### DigitalOcean App Platform

1. Fork this repo
2. Create new App from GitHub
3. Choose Node.js 20, set build command: `npm run build`
4. Start command: `npm start`
5. Deploy

### VPS (Docker)

```bash
git clone https://github.com/AgastyaTeja1/project-2026-05-28-polyrhythm-machine.git
cd project-2026-05-28-polyrhythm-machine
docker-compose up -d
# App runs on port 3000
# Add Nginx reverse proxy for port 80/443
```

### Vercel (Simplest)

```bash
npx vercel
# Follow prompts — zero config needed
```

---

## 🧩 Known Limitations

- **AudioContext requires user interaction** — the Web Audio API will not start until the user clicks Play (browser security requirement). The first click resumes the context.
- **High track counts (8 tracks, fast BPM)** — many simultaneous oscillators at ≥ 180 BPM may cause audio glitches on low-end devices. DynamicsCompressor mitigates this.
- **No MIDI export** — note sequences are not exportable. Future work.
- **No record/export** — audio cannot be exported as WAV/MP3 in the current version.
- **No tempo tap** — BPM must be set with the slider, no tap-tempo feature yet.
- **Desktop-optimized** — the canvas is best experienced on screens ≥ 768px; mobile layout is functional but the orbital display is smaller.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Write tests for new pure functions in `tests/`
4. Run `npm test && npm run build` — both must pass
5. Submit a pull request with a clear description

### Coding Standards

- TypeScript strict mode — no `any` without justification
- All new `lib/` functions must have unit tests
- Components use `"use client"` only when necessary
- No comments explaining *what* code does — only *why* for non-obvious decisions
- Prefer `const` assertions and union types over enums

---

## 📜 License

MIT License — see [LICENSE](LICENSE) for details.

---

*Built with mathematics, music theory, and browser APIs. No AI APIs, no backend, no database — just pure browser-native computation.*
