# Voiceva (Voicevaaa)

An interactive Active & Passive Voice learning application available as a responsive web app and an Android APK.

## Problem Description & Solution

Limited opportunities to explore active and passive voice can slow learning and communication. The app makes the topic easier to study with organized content, examples, and interactive practice.

---

## Android APK Download

- **Direct APK Download:** [`voicevaaa.apk`](https://github.com/valliyammal25bscit-sketch/voicevaaa/releases/download/v1.0.0-apk/voicevaaa.apk)
- **GitHub Release:** [Voicevaaa Android APK (`v1.0.0-apk`)](https://github.com/valliyammal25bscit-sketch/voicevaaa/releases/tag/v1.0.0-apk)
- **Package ID:** `com.voicevaaa.app`

### Installing the APK on Android
1. Download `voicevaaa.apk` from the direct link above.
2. Open the downloaded file on your Android device.
3. If prompted, allow **Install from unknown sources** for your browser or file manager, then tap **Install**.

---

## Technical Stack

| Layer | Technology |
| --- | --- |
| **Frontend UI** | HTML5, CSS3 (Responsive Dark & Light Themes), Vanilla JavaScript (ES Modules) |
| **Branding & Icons** | Custom Gradient SVG Logo (`public/assets/voicevaaa-logo.svg`) |
| **Application Logic** | Modular Node.js / ES Module Services, Pages, Components, & Router (`src/`) |
| **Local Web Server** | Node.js built-in `node:http` static server (`src/server.js`) |
| **Local Persistence** | Browser `localStorage` & `PersistentStorage` JSON adapter (`src/services/storageService.js`) |
| **Mobile Packaging** | Capacitor Android (`capacitor.config.json`, `@capacitor/android`) |
| **CI/CD & APK Build** | GitHub Actions (`ubuntu-latest`), Java 21 (Temurin), Gradle (`./gradlew assembleDebug`) |
| **Testing** | Node.js built-in test runner (`node --test tests/*.test.js`, 37 tests) |

---

## Features

- **Branded Splash Screen & Onboarding:** Animated gradient logo, tagline, and 3-step onboarding walkthrough explaining the learning modules.
- **Flexible Authentication:** Sign up with username, password, and confirm password, or log in directly with **any email** to jump straight to the Home Dashboard.
- **Home Dashboard:** Welcome banner, learning progress tracker, and quick-access cards for all modules.
- **Active & Passive Voice Lessons:** Clear definitions, easy explanations, sentence structures, grammar rules, and annotated examples.
- **Tense-Wise Learning:** Present, Past, and Future active-to-passive transformations with formulas.
- **Interactive Sentence Transformation:** Enter a Subject, Verb, Object, and Tense to see live step-by-step passive conversion.
- **Examples Library:** Filterable examples organized by tense (`present`, `past`, `future`) and sentence type (`declarative`, `negative`, `interrogative`, `imperative`).
- **Interactive Practice & Fill in the Blanks:** Multiple-choice selection, sentence transformation drills, and instant feedback with hints.
- **Multiple Choice Quiz & Results Summary:** 4-option MCQs with score, correct/incorrect counts, explanations, and performance ratings.
- **Difficulty Levels:** Structured **Beginner**, **Intermediate**, and **Advanced** learning tiers.
- **Bookmarks & Personal Notes:** Save favorite lessons and personal grammar notes persistently.
- **Unified Search:** Instant search across lessons, grammar rules, examples, and practice exercises.
- **Profile & Settings:** Learner statistics, Dark/Light theme switcher, and app info.

---

## Workflow

### 1. Learner App Workflow
```text
Splash Screen ─▶ Onboarding (first visit) ─▶ Login / Email Sign-In ─▶ Home Dashboard
                                                                          │
   ┌──────────────────────────────────────────────────────────────────────┘
   ▼
Explore Lessons (Active / Passive / Tenses / Levels)
   │
   ├─▶ Interactive Sentence Transformer & Examples Library
   ├─▶ Practice Exercises & Fill in the Blanks
   ├─▶ 4-Option MCQ Quiz ─▶ Score & Performance Summary
   └─▶ Bookmarks, Personal Notes, Search & Profile Settings (persisted locally)
```

### 2. Android APK Build & Release Workflow (`.github/workflows/build-apk.yml`)
1. Code is pushed to `main` on GitHub.
2. GitHub Actions spins up `ubuntu-latest` with **Node.js 20** and **Java 21**.
3. Installs dependencies and `@capacitor/core`, `@capacitor/cli`, `@capacitor/android`.
4. Runs `npx cap add android` and `npx cap sync android` to bundle `public/` into the Android project.
5. Runs `./gradlew assembleDebug` inside `android/` to compile `app-debug.apk`.
6. Uploads `voicevaaa-debug-apk` as a workflow artifact and publishes `voicevaaa.apk` to the `v1.0.0-apk` GitHub Release.

---

## Project Structure

```text
voicevaaa/
├── .github/workflows/
│   └── build-apk.yml    # Automated Android APK build & release pipeline
├── config/              # Environment and application configuration
├── docs/                # Architecture and usage documentation
├── public/              # Web & Capacitor Android frontend assets
│   ├── assets/          # Colourful SVG logo & app icon
│   ├── index.html       # Responsive multi-view UI
│   ├── styles.css       # Educational UI styles & Dark/Light themes
│   └── app.js           # Client-side state, navigation & interactivity
├── src/
│   ├── audio/           # Audio capture, playback, and VAD modules
│   ├── commands/        # Voice command handlers and registry
│   ├── components/      # Reusable UI components (Navbar, SplashScreen, VoiceCard)
│   ├── core/            # AuthService and AppRouter
│   ├── data/            # Lesson, quiz, practice, and example datasets
│   ├── pages/           # Modular page views
│   ├── services/        # Search, Quiz, Practice, Progress, Notes, Storage services
│   ├── utils/           # Shared logging and validation utilities
│   ├── index.js         # Application entry point
│   └── server.js        # Local HTTP server (http://localhost:3000)
├── tests/               # 37 unit & integration tests
├── capacitor.config.json # Capacitor Android configuration
├── .env.example         # Environment variable template
├── .gitignore           # Git ignore rules
└── package.json         # Package configuration and scripts
```

## Getting Started

```bash
# Run unit & integration tests
node --test tests/*.test.js

# Start the local web app on http://localhost:3000
node src/server.js
```

## Prompts Log

1. **Prompt 1 - Project Initialization:** Create the voiceva project with the required folder structure, package configuration, dependencies, and development environment.
2. **Prompt 2 - Login and Registration:** Create a modern and responsive Voicevaaa login and signup system with username, password, confirm password, logout, and automatic navigation to the home dashboard after successful login.
3. **Prompt 3 - Application Architecture:** Create a modular architecture with separate components, pages, utilities, services, and data files, then commit and push to GitHub.
4. **Prompt 4 - UI/UX Design:** Create a modern educational interface with attractive typography, clean layouts, smooth navigation, and a professional color palette, then commit and push to GitHub.
5. **Prompt 5 - Splash Screen:** Create a branded Voicevaaa splash screen with application logo, tagline, and smooth loading transition, then commit and push to GitHub.
6. **Prompt 6 - Onboarding:** Create onboarding screens explaining the application learning features, then commit and push to GitHub.
7. **Prompt 7 - Home Dashboard:** Create a dashboard containing welcome message, active voice learning, passive voice learning, grammar lessons, practice exercises, quiz section, and learning progress, then commit and push to GitHub.
8. **Prompt 8 - Active Voice Learning:** Explain active voice with definition, sentences, structure, rules, examples, and easy explanation, then commit and push to GitHub.
9. **Prompt 9 - Passive Voice Learning:** Explain passive voice with definition, sentences, structure, rules, examples, and easy explanation, then commit and push to GitHub.
10. **Prompt 10 - Tense-Wise Learning:** Include present, past, and future tense transformations with appropriate examples, then commit and push to GitHub.
11. **Prompt 11 - Sentence Transformation:** Create an interactive section where users can explore how active voice sentences change into passive voice, then commit and push to GitHub.
12. **Prompt 12 - Examples Library:** Provide organized examples for different tenses and sentence types, then commit and push to GitHub.
13. **Prompt 13 - Interactive Practice:** Create exercises where users can select answers, transform sentences, and check their answers, then commit and push to GitHub.
14. **Prompt 14 - Multiple Choice Quiz:** Create MCQ quizzes with four answer options, correct-answer validation, and explanations, then commit and push to GitHub.
15. **Prompt 15 - Fill in the Blanks:** Create grammar exercises with instant feedback and correct answers, then commit and push to GitHub.
16. **Prompt 16 - Difficulty Levels:** Provide beginner, intermediate, and advanced learning lessons, then commit and push to GitHub.
17. **Prompt 17 - Quiz Results:** Display scores, correct answers, incorrect answers, and performance summaries, then commit and push to GitHub.
18. **Prompt 18 - Progress Tracking:** Track completed lessons, quiz scores, and learning progress locally, then commit and push to GitHub.
19. **Prompt 19 - Bookmark and Notes:** Allow users to bookmark useful lessons and save personal grammar notes, then commit and push to GitHub.
20. **Prompt 20 - Search Functionality:** Add search functionality to find lessons, examples, grammar rules, and practice exercises, then commit and push to GitHub.
21. **Prompt 21 - Profile and Settings:** Create user profile, learning statistics, theme settings, and app information, then commit and push to GitHub.
22. **Prompt 22 - Navigation and Integration:** Connect all screens using a proper navigation system ensuring every button, card, and menu works correctly, then commit and push to GitHub.
23. **Prompt 23 - Data Storage:** Implement reliable local storage so bookmarks, notes, and progress remain available after restarting the app, then commit and push to GitHub.
24. **Prompt 24 - Testing and Error Fixing:** Test all screens, navigation, quiz logic, data storage, responsiveness, and functionality, fix all major errors, then commit and push to GitHub.
25. **Prompt 25 - Colourful Logo Design:** Create a unique, attractive, colourful, and professional Voicevaaa application logo using vibrant gradient colours, creative typography, and a modern education-themed voice icon for splash screen, login page, app icon, and home dashboard, then commit and push to GitHub.
