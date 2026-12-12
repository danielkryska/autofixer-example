# Klucz

A quiet instrument for the car you own. Klucz is a one-screen Expo app for the private car
owner: it answers one question on open — *is my car ready, and what needs me next?* — with a
derived readiness score, the nearest deadline and a short, data-driven list of things to handle.
One button opens a bottom sheet with a rotating insight, a photo and a six-month cost chart.
Everything is local: no backend, no login, no network call at runtime.

The full product thinking is in [REQUIREMENTS.md](REQUIREMENTS.md),
[ARCHITECTURE.md](ARCHITECTURE.md), [DESIGN.md](DESIGN.md) and the
[user stories](spec/000-mvp-user-stories.spec.md).

---

## Run

Requires Node 20+ and the Expo toolchain.

```sh
npm install
npx expo start
```

Press `i` or `a` to open the iOS Simulator or Android emulator (or scan the QR code with Expo Go).
`i` needs macOS; the Android emulator works on Windows. The app opens on a dark home screen with
the sample data loaded.

Useful scripts:

```sh
npm test           # domain unit tests (Jest, jest-expo)
npm run test:unit  # the same suite, serial and silent (used by the Stop hook)
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run format     # Prettier write
npm run format:check
npm run verify     # lint + typecheck + unit tests
```

### Claude Code hooks

[.claude/settings.json](.claude/settings.json) wires the project tooling into Claude Code:

- **PostToolUse** on `Write|Edit|MultiEdit|NotebookEdit` runs
  [the post-edit hook](.claude/hooks/post-edit.mjs): Prettier formats the changed file, then
  ESLint checks it. A lint failure is fed back to the agent as blocking feedback.
- **Stop** runs [the unit suite](.claude/hooks/stop-tests.mjs) when source or test files changed
  since the last green run, and then runs `test:e2e` or `e2e` if `package.json` defines one. This
  project has no e2e suite, so that step is skipped.
- The signature cache `.claude/hooks/.tests-signature` is gitignored.

### Releases

Commits follow [Conventional Commits](https://www.conventionalcommits.org/). On every push to
`master`, [.github/workflows/release.yml](.github/workflows/release.yml) computes the next tag
from the commit subjects:

- each `feat:` adds one minor version
- each `fix:` adds one patch version
- a feat resets the patch count
- `docs:`, `test:`, `chore:` and `ci:` do not cut a release on their own

[.github/cliff.toml](.github/cliff.toml) generates the release notes with git-cliff, and the tag
and GitHub Release are published from the workflow. Nothing is written back to the repository:
there is no `CHANGELOG.md` and no release commit. A separate
[ci workflow](.github/workflows/ci.yml) runs lint, typecheck and tests on pull requests and
`master`.

Haptics are wired to Expo's haptic engine. An emulator may not reproduce them; a physical device
does.

---

## Decision summary

A private driver does not need a map at home; they need certainty about their car. Klucz turns
service dates, mileage and insurance deadlines into one calm verdict — *wszystko pod kontrolą* or
*jedna rzecz do ogarnięcia* — so the driver knows what deserves attention without reading a
manual. The list is ordered by real urgency and every card says why it is there, which builds
trust in the data rather than in the app's tone. The drawer is the reward layer: a different
insight on every open and a readable picture of what the car actually costs, with motion and
haptics that make the app feel like a well-machined object. The design keeps colour for status
only, so a calm screen genuinely reads as calm.

---

## What is on screen

- **Header** — today in Polish, the car and its plate; a greeting.
- **Status card** — a readiness ring (score 0–100), the state label (*Wszystko pod kontrolą*,
  *Jedna rzecz do ogarnięcia*, *Czas działać*), the nearest open event and its due label, and a
  ±500 km odometer stepper. Changing the odometer recomputes urgency live.
- **Care feed** — every non-snoozed event, ordered overdue → soon → upcoming → later. Tap a card
  to expand its reason and the *Odłóż na 7 dni* action; snoozing removes it and recomputes the
  score. When nothing is open the feed becomes *Nic pilnego.* and the hero stays calm.
- **Insight sheet** — *Zajrzyj do auta* opens a spring-driven bottom sheet at 56 % (92 % on drag)
  with a new insight on every open, a related photo, and a six-month cost chart. Drag the chart to
  read each month; close by drag, backdrop, *Zamknij* or Android back.

Implemented stories: US-01–US-09, US-11 (`Must`) and US-10, US-12 (`Should`). The full acceptance
criteria are in the [spec](spec/000-mvp-user-stories.spec.md).

---

## Code map

The app follows the layer boundaries in [ARCHITECTURE.md](ARCHITECTURE.md) §2:

```
src/
  data/       sample JSON, typed repository, image map
  domain/     pure date, urgency, readiness, feed and insight rules
  state/      one session reducer + view hook
  platform/   haptics adapter
  ui/         tokens, text, ring, button, pressable
  features/   home screen and insight sheet
  motion/     spring and duration tokens
__tests__/    date, urgency, readiness, feed and insight tests
```

Nothing derived is stored: urgency, score, labels and order are recomputed from the session state
and the injected date.

---

## AI workflow

This build was produced with Claude Code from the local implementation plan, using the domain tests
as the contract for the rules. The agent scaffolded Expo SDK 58 by hand-off from the plan, wrote
the app, and validated it with `tsc --noEmit`, `eslint .`, Jest (50 tests) and an Android production
bundle (`npx expo export --platform android`). The manual emulator checklist in DESIGN.md §11
(haptics, gesture close, VoiceOver, reduced motion, dynamic type) is still to be run on a device.

Deliberate deviations from the written plan: the date formatter reports the real weekday
(2026-12-12 is a Saturday, not the Tuesday written in the design example), and the month-over-month
insight compares the last two *completed* months so the sample produces *Listopad był droższy o
21%* rather than treating the partial December as complete.

---

## Assets

Photos are bundled locally and used as content for the insights, not decoration.

| File | Source | Alt |
| --- | --- | --- |
| `assets/insights/engine.jpg` | [Unsplash](https://images.unsplash.com/photo-1486262715619-67b85e0b08d3) | Silnik samochodu |
| `assets/insights/winter-road.jpg` | [Unsplash](https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98) | Zimowa droga |
| `assets/insights/garage.jpg` | [Unsplash](https://images.unsplash.com/photo-1625047509168-a7026f36de04) | Auto w garażu |

[Unsplash License](https://unsplash.com/license). Fonts: Inter and IBM Plex Mono via
`@expo-google-fonts`. Icons: Lucide (ISC).

The sample data is fictional and authored for the 2026-12-12 demo window; after that the date-driven
states drift.

---

## What was cut, and what comes next

Inside the two-hour build budget, the app was verified with the domain tests and a production
bundle rather than on a device. Still to do for delivery:

- Record the 30–60 s emulator walkthrough (home → odometer to overdue → snooze → sheet → chart
  scrub → gesture close).
- Run the manual checklist: cold open, five odometer presses, expand + snooze, sheet open and
  reopen, chart scrub, close by gesture/backdrop/back, reduced motion, VoiceOver.
- Export the AI session transcript (`/export`) into `conversations/`.

Post-MVP, in the order the architecture anticipates: persist snoozes and the odometer (`US-13`),
the car switcher (`US-14`), a light theme (`US-15`), and an asynchronous insight source behind the
same contract if a backend ever arrives.
