# Architecture — Klucz MVP

| | |
| --- | --- |
| Status | Approved |
| Version | 1.1 |
| Date | 2026-12-12 |
| Owner | Daniel Kryska |
| Related | [REQUIREMENTS.md](REQUIREMENTS.md) · [DESIGN.md](DESIGN.md) · [spec/000-mvp-user-stories.spec.md](spec/000-mvp-user-stories.spec.md) |

This document records the architectural decisions behind the MVP: the style, the stack, the
quality attributes and the trade-offs. Implementation mechanics — module tree, data model, domain
rules, fixtures, tests and build order — live in the local, gitignored working plan, not here.

---

## 1. Purpose and forces

Klucz is a one-screen Expo app that tells a private car owner whether the car is ready and what
needs attention next, plus an insight sheet opened from a single button. Everything is local; there
is no backend, no login and no persistence.

| Force | Consequence for the architecture |
| --- | --- |
| 2-hour effort budget | One screen, no navigation container, no store library, reuse a sheet library and a hand-drawn chart |
| No backend or login (`C-02`) | Read-only data bundled at build time; session state in memory; no network boundary |
| Taste and feel are evaluated | Motion and typography are first-class concerns: animation on the UI thread, a tokenised visual layer |
| Private car owner, not a professional driver | One verdict on the home screen, not a dashboard; the drawer is an insight, not a chat |
| Demo must run in an emulator | No runtime permissions, deterministic sample data, no external assets at runtime |
| Reviewability is part of the score | Small surface, pure domain layer, typed data, no speculative abstraction |

---

## 2. Architectural style

**Local-first, single-container mobile app with derived state.** One Expo application contains
everything; the only data source is a read-only bundled file; the only mutations are ephemeral
session actions. There is no navigation layer, no server, no client store, no cache.

```
      ┌───────────────────┐
      │  private driver   │
      └─────────┬─────────┘
                │ taps, drags, reads
                ▼
   ┌─────────────────────────────┐          bundled at build time
   │  Klucz — one Expo app       │  reads   ┌──────────────────────────┐
   │  home screen + insight sheet│─────────►│  sample JSON             │
   │  (single container)         │          │  profile, car, events,   │
   └─────────────────────────────┘          │  spend, insights         │
                                            └──────────────────────────┘
```

Inside the container, four responsibilities with a strict direction of dependency:

| Layer | Responsibility | Must not |
| --- | --- | --- |
| **Data** | Provide typed read-only sample data; the only module that knows the JSON file | Contain UI or business rules |
| **Domain** | Classify urgency, compute readiness, order the feed, draw insights — pure functions with an injected clock | Import React or touch the platform |
| **Presentation** | Compose the home screen and the sheet, own ephemeral UI state, run motion from tokens | Contain business rules or date maths |
| **Platform adapters** | Guard haptics and font loading; no-ops where unsupported | Encode policy or layout |

Data flows one way: interaction → session action → recomputed derived view → render. Nothing
derived (urgency, score, labels, order) is stored, so a snooze or an odometer step cannot leave a
stale value behind.

---

## 3. Stack

| Concern | Choice | Why |
| --- | --- | --- |
| Platform and language | Expo, React Native, TypeScript strict | Required by the brief; one codebase for iOS and Android |
| Navigation | None — one screen, one sheet | Nothing to navigate to within a 2-hour scope |
| Motion and gestures | Reanimated, gesture-handler | Spring physics and worklets on the UI thread; the feel is part of the evaluation |
| Drawer | `@gorhom/bottom-sheet` | Detents, spring, drag-to-dismiss and accessibility without building a sheet by hand |
| Graphics | `react-native-svg` | The readiness ring and a six-bar chart need no chart engine |
| Haptics | `expo-haptics` behind one adapter | Required by the brief; guarded support and a reviewable haptic map |
| Typography | Inter + IBM Plex Mono via Expo Google Fonts | UI text and instrument-style numerals; both load locally |
| State | Local component state + one session reducer | The state is too small to justify a store |
| Data | Bundled JSON; in-memory session | No backend allowed; deterministic demo; persistence is explicitly post-MVP |
| Tests | `jest-expo` on the domain layer | Rules are pure and clock-injected; UI verification is manual and recorded |

Versions are pinned by `npx expo install` against the Expo SDK at build time — the stack names the
libraries, not version numbers, because compatibility with the sheet library is the one real
integration risk (§8).

---

## 4. Quality attributes

In priority order — the order matters when they conflict.

| Attribute | Target | Architectural response |
| --- | --- | --- |
| **Feel** | 60 fps motion, no jank while the sheet drags | Animate on the UI thread; React state changes only on discrete events (bar change, step, open), never per frame |
| **Simplicity** | A reviewer can read the whole app in one sitting | No router, no store, no backend, no chart library, no abstraction until a second use exists |
| **Testability** | Date and score boundaries are provable | Domain is pure with an injected `today`; fixtures cover calm, soon, overdue and empty |
| **Accessibility** | Usable with VoiceOver and reduced motion | Labels, contrast tokens, 44 pt targets, motion gated centrally |
| **Portability** | Runs on iOS and Android without permissions | Safe-area layout, no native modules beyond the Expo-supported set |
| **Reviewability** | Data, rules and view are visibly separate | Layer boundaries in §2; typed models; tokens instead of literals |

---

## 5. Decisions

| ID | Decision | Alternatives | Why | Consequence |
| --- | --- | --- | --- | --- |
| D-01 | One screen, no router | expo-router, React Navigation | No second destination exists; a router adds state and bundle for no demo value | Adding a real second screen later introduces a routing layer |
| D-02 | Use `@gorhom/bottom-sheet` for the drawer | Hand-rolled Reanimated sheet | Spring, detents, gesture dismissal, backdrop and accessibility for free within the budget | Version coupling with Reanimated/gesture-handler is the main integration risk |
| D-03 | Bundle sample JSON; keep session state in memory | AsyncStorage, SQLite, mocked API | The brief allows local JSON; deterministic demo; persistence is a `Could` | Odometer and snoozes reset on restart |
| D-04 | Derive urgency, score and order at render time | Store derived fields on events | One source of truth; no stale state after snooze or mileage change; trivial date tests | Everything relevant recomputes on each session change (cheap at this size) |
| D-05 | Pure domain layer, no React | Rules inside hooks or components | Rules are the testable core and the reviewers' main code signal | The presentation needs small view-model adapters |
| D-06 | Hand-drawn SVG chart | victory-native, Skia | Six static bars; full control of the look; no extra native dependency | Scrub interaction and its accessibility label are built by hand |
| D-07 | Curated insight pool with one locally computed insight | LLM call, fake chat UI | No backend is allowed; computed copy keeps the insight honest without claiming AI | The pool is finite; a real insight service slots in behind the same contract later |
| D-08 | Dark-first, fully tokenised theme | Light and dark now | The instrument-cluster mood and the photo direction; focus over coverage | A light theme is a token swap postponed to `US-15` |
| D-09 | All haptics behind one adapter | Direct `expo-haptics` calls | One guard for unsupported platforms and one reviewable haptic map | One indirection at each call site |

---

## 6. Deliberately absent

| Absent | Why | Where it would go |
| --- | --- | --- |
| Backend, API client | Not allowed by the brief | Repository becomes a network boundary (§7) |
| Auth, user accounts | Single local profile | Profile source behind the repository |
| Router | One screen, one sheet | Introduced with the first genuinely separate screen |
| Store library | Session state is two fields | Reducer grows or a store arrives with real async state |
| Persistence | Explicitly a `Could` (`US-13`) | Reducer persistence adapter |
| Chart library | Six bars do not justify one | Replaced only if chart types multiply |
| Analytics, notifications | Out of MVP scope | Platform adapters beside haptics |
| Light theme | Focus | Token map swap (`US-15`) |

---

## 7. Evolution

The architecture is expected to change in a known direction; each step is local to one boundary.

| Trigger | Change | Untouched |
| --- | --- | --- |
| Persist session (`US-13`) | Add a storage adapter behind the session reducer | Domain, presentation |
| Real AI insight service | Replace the pool resolver with an async source behind the same `Insight` contract | Sheet layout, insight block |
| Second car (`US-14`) | Repository returns cars keyed by id; the car chip becomes a switcher | Home composition |
| Parts marketplace link | A care card gains an action that opens a product URL | Domain rules |
| Light theme (`US-15`) | Swap the token map | Components |
| Reminders | Notification adapter next to haptics | Domain |

The invariant: **the domain never learns about transport, storage or platform**, so these changes
never touch the rules.

---

## 8. Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-01 | Sheet / Reanimated / gesture-handler versions disagree | Install through the Expo SDK, build the sheet first, do not hand-pick versions |
| R-02 | Emulator haptics are imperceptible or absent | Never depend on haptics for feedback; note the limitation and try a device for the recording |
| R-03 | Two-hour budget overrun | MoSCoW cut line: drop a `Should` (stagger, then parts of accessibility), never a `Must` silently |
| R-04 | Sample dates go stale after the deadline window | Data is authored for the 2026-12-12 demo; the README states the window; tests use relative fixtures |
| R-05 | Photo licensing | Unsplash licence with attribution in the README; assets bundled locally |
| R-06 | Scope drifts into a dashboard or a chat | The design keeps one verdict and one insight surface; anything else goes to the README backlog |

---

## 9. Verification

The domain layer is pure and unit-tested at the date and score boundaries; motion, haptics and
layout are verified manually in the emulator and in a 30–60 s recording. The evidence map per
requirement is in [REQUIREMENTS.md](REQUIREMENTS.md) §9. Exact commands, fixtures, module layout
and build order are implementation-level and live in the local, gitignored working plan.
