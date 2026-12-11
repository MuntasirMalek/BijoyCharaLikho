<br />

<p align="center">
  <a href="https://bijoycharalikho.app/">
    <img src="./readme-cta.svg" height="82" alt="Launch BijoyCharaLikho.app" />
  </a>
</p>

<h2 align="center">
  Use it live: <a href="https://bijoycharalikho.app/">🔗 BijoyCharaLikho.app</a>
</h2>

<p align="center">
  <b>✨ Zero Software Install • Avro Phonetic &amp; Bijoy Bayanno • 30 WPM Govt Exam Simulator • 2D Typing Game ✨</b>
</p>

<p align="center">
  <a href="https://bijoycharalikho.app/">
    <img src="https://img.shields.io/badge/Open_Live_App-15803D?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Open Live App" />
  </a>
  <img src="https://img.shields.io/badge/OS-macOS_%7C_Windows_%7C_Linux-0F172A?style=for-the-badge" alt="OS Support" />
  <img src="https://img.shields.io/badge/Edge_API-Cloudflare_Pages_%2B_D1-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare Edge API" />
</p>

---

# BijoyCharaLikho.app — বিজয় অ্যাপ ছাড়াই বাংলায় লিখুন!

### Browser-Native Bangla (Avro Phonetic &amp; Bijoy Bayanno/Ekushe) and English Typing Tutor, Government Exam Simulator &amp; 2D Survival Game

## 📸 Live Preview &amp; Screenshots

> **Auto-Synced Live Captures:** Screenshots in [`assets/screenshots/`](./assets/screenshots) are captured directly from **[bijoycharalikho.app](https://bijoycharalikho.app/)** and refreshed automatically via [GitHub Actions](./.github/workflows/update-screenshots.yml).

[![BijoyCharaLikho.app Live Homepage](./assets/screenshots/01-home.png)](https://bijoycharalikho.app/)

| Typing Practice (`/practice`) | Govt Exam Hall (`/exam`) |
| :---: | :---: |
| [![Typing Practice](./assets/screenshots/02-practice.png)](https://bijoycharalikho.app/practice) | [![Govt Exam Hall](./assets/screenshots/04-exam.png)](https://bijoycharalikho.app/exam) |

| Bijoy Tutor &amp; Cheatsheet (`/tutor`) | Crocodile Swarm 2D Game (`/game`) |
| :---: | :---: |
| [![Bijoy Tutor](./assets/screenshots/03-tutor.png)](https://bijoycharalikho.app/tutor) | [![Crocodile Swarm Game](./assets/screenshots/05-game.png)](https://bijoycharalikho.app/game) |

---

## 💡 The Problem & Motivation

Every year in Bangladesh, hundreds of thousands of candidates sit for government recruitment practical typing exams (*Computer Operator, Office Assistant cum Computer Typist / অফিস সহকারী কাম-কম্পিউটার মুদ্রাক্ষরিক, Data Entry Operator, Stenotypist, BCC, Ministry & Court exams*).

1. **Mandatory Bijoy Layout:** Exam centers strictly require the **Bijoy (বিজয় বায়ান্ন / একুশে)** keyboard layout for Bangla (phonetic keyboards like Avro are prohibited) and a minimum net speed of **25–30 WPM in Bangla** and **30 WPM in English**.
2. **OS Barrier for Students:** Candidates using **macOS, Linux, or Chromebooks** (or PCs without paid desktop software) cannot easily install or practice the native Windows Bijoy application.
3. **Lack of Authentic Scoring & Memorization Tools:** Standard international typing websites use 5-character stroke rules and do not handle Bijoy's pre-base vowel reordering (`ি`, `ে`, `ৈ` typed *before* the consonant) or Bangladesh government word-deduction scoring.

**BijoyCharaLikho.app** solves all three problems directly in the browser with **zero software installation**.

---

## ✨ Key Features

### 1. Zero-Install In-Browser Avro Phonetic & Bijoy Engine (`js/bijoy.js`)
- **Unified 3-Track Order Everywhere (`/practice`, `/exam`, and `/game`):**
  1. **বাংলা (অভ্র / Avro Phonetic):** Type Bangla phonetically with English letters (`ami banglay likhi` $\rightarrow$ `আমি বাংলায় লিখি`) with real-time word-aware phonetic conversion, per-keystroke Backspace undo, and live Roman key hints (`toAvroKeys` & `remainingAvroKeys`).
  2. **বাংলা (বিজয় / Bijoy Bayanno & Ekushe):** Intercepts physical key positions via `KeyboardEvent.code`, allowing users to keep their OS keyboard set to **English (US / ABC)** on Mac, Windows, or Linux while typing authentic **Bijoy Bayanno / Ekushe** keystrokes in real time.
  3. **English (QWERTY):** Full English touch-typing track with live key and Shift guidance.
- **Full Bijoy Pre-Kar Reordering State Machine:** Typing `d` (`ি`), `c` (`ে`), or `Shift+C` (`ৈ`) *before* a consonant or multi-consonant conjunct automatically floats the vowel sign across the entire cluster (`d + j + g + k` $\rightarrow$ `ক্তি`, `c + j + f` $\rightarrow$ `কো`, `c + j + Shift+X` $\rightarrow$ `কৌ`).
- **Complete Conjunct & Modifier Support:** Handles Hasanta link (`g` $\rightarrow$ `্`, `g + g` $\rightarrow$ visible `্‌`), post-cluster Reph (`Shift+A` $\rightarrow$ `র্`, e.g., `j + m + Shift+A` $\rightarrow$ `কর্ম`), Ra-phala (`z` $\rightarrow$ `্র`), Ya-phala (`Shift+Z` $\rightarrow$ `্য`), and independent vowel composition (`g + d` $\rightarrow$ `ই`, `g + f` $\rightarrow$ `আ`).
- **Inverse Keystroke Solvers (`toAvroKeys` / `remainingAvroKeys` & `toBijoyKeys` / `remainingBijoyKeys`):** Deconstructs any Unicode Bangla word into its exact Avro phonetic or Bijoy key sequence and tracks partial key progress in real time.

### 2. Interactive "Learn & Memorize Bijoy" Tutor (`js/tutor.js`)
- Modeled after the classic **Bijoy Ekushe** step-by-step typing curriculum (`bijoyekushe.net.bd`), upgraded for modern browsers:
  - **14 Progressive Lessons (220+ items):**
    1. স্বরবর্ণ (Vowels `অ` – `ঔ`)
    2. কার-চিহ্ন (Kar Signs `া` – `ৌ`)
    3. হোম রো মুখস্থ কৌশল (Home Row Memory Drill)
    4. ব্যঞ্জনবর্ণ ১ম ও ২য় অংশ (All 39 Consonants & Modifiers)
    5. যুক্তাক্ষর ধাপ ১–৮ (150 Essential Conjuncts / Juktobarnas from `ক্ক, ক্ত, ক্ষ, জ্ঞ` to `হ্ম, হ্ন`)
    6. পূর্ণাঙ্গ বাক্য অনুশীলন (Sentence Drill)
  - **Hand, Finger & Shift Guide:** Tells the student exactly which hand, which finger (*Pinky, Ring, Middle, Index*), and which `Shift` key (*Left Shift vs. Right Shift*) to press for every character.
  - **Instant Mistake Feedback:** Alerts the student immediately if the wrong key or wrong Shift state is pressed and highlights the target key on the virtual keyboard.

### 3. Authentic Government Exam Mock Simulator (`js/stats.js` & `js/app.js`)
- **Dual Scoring Engine:**
  - **Bangladesh Gov Exam Word-Count Method:**
    $$\text{Net WPM} = \frac{\text{Total Words Typed} - (\text{Wrong} + \text{Skipped} + \text{Extra Words})}{\text{Minutes}}$$
  - **International 5-Stroke Method:**
    $$\text{Gross WPM} = \frac{\text{Total Keystrokes}}{5 \times \text{Minutes}}$$
- **Dynamic Programming Word Alignment:** Uses Wagner–Fischer edit-distance alignment over normalized Unicode tokens so that skipping or inserting a single word never desynchronizes the rest of the exam passage.
- **Exam Hall Mode & Multi-Track Evaluation:** Supports distraction-free Exam Hall mode (no hints, optional **Strict No-Backspace** lock) across **Bangla (Avro)**, **Bangla (Bijoy)**, and **English (QWERTY)** tracks, printable evaluation sheets, and a one-click **"Practice Missed Words"** drill generator.

### 4. Dynamic Cloudflare Edge API & Real-Time Presence (`functions/api/stats.js` & `functions/_lib/attempts.js`)
- Powered by **Cloudflare Pages Functions** (serverless edge workers) backed by **Cloudflare D1**.
- Tracks real-time active users practicing on the site (`"{count} জন আজ অনুশীলন করছেন"`), daily examinee counts, global test totals, national top-speed leaderboards, and calculates each candidate's empirical percentile rank upon test completion.

### 5. Non-Intrusive Conditional Post-Test Ad Engine (`js/ads.js`)
- Strictly zero ads on page load, hero, tutor, or during typing tests.
- Triggers a sponsored popup modal **only after** a visitor completes a typing test, prioritizing a **Video Ad** first and automatically falling back to an **Image Banner Ad** if no video stream is available.

### 6. "Crocodile Swarm" (কুমির তাড়াও) — 2D Bangla & English Survival Typing Game (`js/croc-core.js` & `js/croc-game.js`)
- **Sundarbans River Survival Arena (`/game`):** Defend a stranded survivor on a wooden bamboo raft at the center of a Sundarbans mangrove river while hungry crocodiles swim in from 360°.
- **Three Enemy Tiers & Progressive Waves:**
  1. **Small Crocodiles (Fast):** 2–3 letter simple Bangla words (`জল`, `বন`, `মন`, `কলম`) or short English words (`sun`, `map`, `river`).
  2. **Medium Crocodiles (Normal):** Words with vowel signs / Kar modifiers (`নদী`, `মাছ`, `পাখি`, `কুমির`) or medium English words (`forest`, `bamboo`, `island`).
  3. **Giant Boss Crocodiles (High Threat):** Longer words & conjunct consonants / Juktobornos (`বিজ্ঞান`, `স্বপ্ন`, `পরীক্ষা`, `সুন্দরবন`) or complex English words (`mangrove`, `crocodile`, `adventure`).
- **Triple Input Mode Support:** Play seamlessly in the unified track order using **1. ফোনেটিক (Avro)** (`jol` $\rightarrow$ `জল`), **2. বিজয় (Bijoy)** (`js/bijoy.js`), or **3. English** (`a-z` English crocodile waves).
- **Target Locking, Projectiles & High-Stakes Mistake Penalty:** Correct keystrokes lock onto the matching crocodile and hurl silver Hilsa fish, green coconuts, or hydro oar waves along parabolic arcs. Pressing a wrong key triggers a red danger flash and causes the crocodile to lunge forward!

---

## 🗂️ Project Architecture

```text
bijoycharalikho.app/
├── index.html               # SEO-optimized main application shell + JSON-LD schema
├── css/
│   └── style.css            # Responsive UI, Hero layout, Virtual Keyboard, Arcade Game & Dark themes
├── js/
│   ├── bijoy.js             # In-browser Bijoy Bayanno FST engine & inverse keystroke solver
│   ├── tutor.js             # 14-stage Bijoy Ekushe interactive memorization tutor & finger map
│   ├── stats.js             # Word-level DP alignment & dual WPM/Accuracy scoring engine
│   ├── passages.js          # Built-in Bangla & English exam passages, official letters & drills
│   ├── croc-core.js         # Crocodile Swarm word banks, phonetic transliterator & targeting logic
│   ├── croc-game.js         # 60fps HTML5 Canvas 2D Sundarbans river survival game engine & audio FX
│   ├── ads.js               # Post-test conditional popup ad controller (Video -> Banner fallback)
│   └── app.js               # Main UI state controller, audio synthesizer & Edge API client
├── functions/
│   └── api/
│       └── stats.js         # Cloudflare Pages Serverless Function for live stats & leaderboard
├── assets/                  # Hero illustration, Doyel flight sprites & live auto-synced screenshots
├── tests/
│   ├── engine.test.js       # Automated Node.js test suite (FST, round-trip & WPM scoring)
│   └── croc-game.test.js    # Automated Node.js test suite for Crocodile Swarm game mechanics
├── sitemap.xml              # Search engine sitemap for bijoycharalikho.app
├── robots.txt               # Crawler directives
└── _headers                 # Cloudflare Pages security & caching headers
```

---

## 🧪 Running Locally & Testing

Requires **Node.js 18+** (zero external npm dependencies):

```bash
# Run automated unit tests + automatically regenerate all 5 route HTML files
npm test

# Start local dev server at http://localhost:8080
npm start
```

---

## 🛠️ Developer & Maintenance Guide

Keep this guide handy whenever you return to the codebase for updates, adding passages, or expanding features.

### 1. The Multi-Route Architecture & Generation
- **Source of Truth:** `index.html` is the master application template.
- **Standalone Route Files:** To ensure direct URL visits (e.g. `/practice`, `/exam`, `/tutor`, `/cheatsheet`, `/leaderboard`, `/game`) return HTTP 200 with unique SEO titles and OpenGraph tags on Cloudflare Pages, route files are generated automatically.
- **Workflow:** Whenever you modify navigation, header, footer, or core layout in `index.html`, simply run:
  ```bash
  npm test
  ```
  This runs `scripts/generate-routes.js` first, regenerating:
  - `practice.html` $\rightarrow$ `/practice`
  - `exam.html` $\rightarrow$ `/exam`
  - `tutor.html` $\rightarrow$ `/tutor`
  - `cheatsheet.html` $\rightarrow$ `/cheatsheet`
  - `leaderboard.html` $\rightarrow$ `/leaderboard`
  - `game.html` $\rightarrow$ `/game`
  ...and then runs all 129 automated tests in `tests/*.test.js`.

### 2. Adding or Editing Typing Passages (`js/passages.js`)
Passages for practice and government mock tests live in `js/passages.js`. To add a new passage, append to `MudraPassages`:

```javascript
{
  id: 'gov-exam-custom-01',
  title: 'বিভাগীয় কম্পিউটার অপারেটর পরীক্ষা অনুচ্ছেদ',
  lang: 'bn',                // 'bn' or 'en'
  level: 'official',         // 'beginner' | 'intermediate' | 'advanced' | 'official'
  durationMinutes: 5,        // 5 or 10 minutes
  text: 'আপনার অনুচ্ছেদ এখানে লিখুন...',
  source: 'সরকারি নিয়োগ পরীক্ষা'
}
```
> [!TIP]
> After adding any Bangla passage, run `npm test`. The test suite automatically runs every single word in every passage through the Bijoy FST engine to guarantee 100% typing validity!

### 3. Updating the Bijoy Memorization Tutor (`js/tutor.js`)
The 14-stage interactive tutor lives in `js/tutor.js`. Each stage defines:
- `char`: The target character, vowel sign, or conjunct.
- `keys`: The exact Bijoy key sequence (e.g. `g + d` for `ই`, `d + j + g + k` for `ক্তি`).
- `hand`: `'left'` or `'right'`
- `finger`: `'pinky'`, `'ring'`, `'middle'`, `'index'`, `'thumb'`
- `shift`: `false`, `'left'`, `'right'`, or `'any'`
- `label`: Friendly Bangla guidance instruction.

### 4. Bilingual UI Localization (`js/app.js`)
The site supports instant switching between Bengali and English:
- **Dictionary:** All translations are defined in `UI_I18N` inside `js/app.js` (`UI_I18N.bn` and `UI_I18N.en`).
- **DOM Binding:** Add `data-i18n="key_name"` to any HTML element. Toggling the `বাংলা | EN` pill automatically translates all bound elements.
- **Persistence:** Saved in `localStorage` under key `mudrakkhor_ui_lang_v1`.
- **Query Parameter:** Force language via URL: `https://bijoycharalikho.app/?ui=en` or `?ui=bn`.

### 5. Theme (Light & Dark Mode)
- **Toggle Button:** `#btnTheme` in the sticky topbar toggles `data-theme="dark"` on `document.documentElement`.
- **Persistence:** Saved in `localStorage` under `mudrakkhor_theme_v1`.
- **Hero Artwork Canvas:** `.hero-section` maintains its daylight atmospheric styling across both modes so the detailed Bangladeshi cultural illustration artwork stays natural and vibrant.

### 6. Cloudflare Pages & Cache-Busting Deployment
- **Git Push Deployment:** Pushing any commit to branch `main` on GitHub (`https://github.com/MuntasirMalek/bijoycharalikho.app.git`) automatically triggers a Cloudflare Pages production deployment.
- **Edge Functions:** Serverless API worker lives in `functions/api/stats.js` and serves live examinee stats without a Node backend server.
- **Cache-Busting:** When publishing updates to `css/style.css` or `js/*.js`, increment the version query string (e.g., `?v=27`) in `index.html` and run `npm test`. The `_headers` file enforces `Cache-Control: public, max-age=0, must-revalidate` so visitors always receive the latest version immediately.

---

## 📄 Copyright & Portfolio Notice

**Copyright © 2026 [Utsho](https://bijoycharalikho.app). All Rights Reserved.**

This repository is published as a **software engineering portfolio showcase** for **[bijoycharalikho.app](https://bijoycharalikho.app)**. The source code is proprietary and may not be redistributed, cloned for commercial deployment, or relicensed without explicit written permission from the author.

*Disclaimer: "Bijoy" and "Bijoy Ekushe" are registered trademarks of Ananda Computers. BijoyCharaLikho.app is an independent browser-based educational tool and is not affiliated with or endorsed by Ananda Computers.*
