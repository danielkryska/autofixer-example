# Requirements — Klucz MVP

| | |
| --- | --- |
| Status | Approved for MVP build |
| Version | 1.0 |
| Date | 2026-12-12 |
| Owner | Daniel Kryska |
| Brief deadline | 2026-12-15 |
| Sources | Autofixer recruitment brief; company answers of 2026-12-12 |
| Related | [ARCHITECTURE.md](ARCHITECTURE.md) · [DESIGN.md](DESIGN.md) · [spec/000-mvp-user-stories.spec.md](spec/000-mvp-user-stories.spec.md) |

---

## 1. Product

**Klucz** (working name) is the home screen of an Autofixer product for the **private car owner** —
not a professional driver. It answers one question on open: *is my car ready, and what needs me
next?* The screen gives a derived readiness score, the nearest deadline and a short, data-driven
list of things to handle, each with a factual reason. One button opens a bottom sheet with a
rotating insight, a photo and a six-month cost chart. All data is local; there is no backend, no
login and no runtime permission.

Scope is deliberately one screen and one sheet. The full product story is in
[the spec](spec/000-mvp-user-stories.spec.md); this document turns it into checkable requirements.

---

## 2. Personas

| Persona | Context | Job to be done |
| --- | --- | --- |
| **Marta, 36, Warszawa** (primary) | Toyota Corolla 2019, ~1 200 km/month, one-handed use, fears surprise costs | "Tell me what's coming before it surprises me." |
| **Tomek, 29, Kraków** (secondary) | Weekend BMW E90, does small jobs himself, likes numbers | "Show me the cost and where it goes." |

Design and copy target Marta. The sheet's data serves Tomek without changing the home hierarchy.

---

## 3. Constraints from the brief

These are fixed by the task, not by us. Each one is a testable boundary.

| ID | Constraint | Source |
| --- | --- | --- |
| C-01 | React Native with Expo and TypeScript; runs in an iOS or Android emulator via `npx expo start`. | Brief |
| C-02 | No backend and no login; sample data stored locally (JSON is explicitly allowed). | Brief |
| C-03 | The home screen must be a vision, not a static image: state depends on data, lists are generated from data, at least one interaction changes the screen. | Brief |
| C-04 | A button opens a drawer (bottom or side) containing random text that differs on each open, an image and a chart element. | Brief |
| C-05 | Animation is smooth and deliberate — spring opening, gesture close, animated entrance; haptics on open, close and wherever they add feel. | Brief |
| C-06 | Any library from the suggested list may be used; no design system is required. | Brief, answers |
| C-07 | The product is for the private car owner, is Autofixer's own product (not white label), and has a free visual style. | Answers |
| C-08 | The effort limit is 2 hours; unfinished work is documented in the README. | Brief, answers |
| C-09 | Delivery deadline is 2026-12-15; the repo is public or private with access for `maciekgastol-autofixer`. | Answers |
| C-10 | User stories are not supplied; we write them and explain them (README). | Answers |

### Deliverables

| ID | Deliverable | Evidence |
| --- | --- | --- |
| DL-01 | Repository link | GitHub URL in the application |
| DL-02 | README with emulator run steps | `README.md` |
| DL-03 | 3–5 sentence decision summary: what the home screen shows and why | README section, drafted in the spec §1 |
| DL-04 | 30–60 s emulator recording: home screen and drawer opening | File linked from README |
| DL-05 | **Mandatory:** AI session export with prompts and responses | `/export` from Claude Code, stored in `conversations/` |
| DL-06 | AI workflow in a few sentences: tools used, what was checked and fixed by hand | README section |
| DL-07 | What would be done next | README section |

---

## 4. Functional requirements

Priority: `Must` = demo cut, `Should` = if the budget allows, `Could` = post-MVP.

| ID | Requirement | Priority | Stories |
| --- | --- | --- | --- |
| FR-01 | On launch the home screen shows the owner's name, today's date in Polish and the car (make, model, plate). | Must | US-01 |
| FR-02 | The status card shows a readiness score 0–100 in a ring, a state label and the nearest open event's due label with days and, when defined, kilometres left. | Must | US-01 |
| FR-03 | Readiness, urgency, labels and feed order are derived at render time from events, odometer and the current date; they are never stored. | Must | US-01, US-03 |
| FR-04 | The care feed renders every non-snoozed event from the local JSON, sorted overdue → soon → upcoming → later. | Must | US-02 |
| FR-05 | Each care card shows a title, a due label and one factual reason line; cards are data, not hardcoded. | Must | US-02 |
| FR-06 | Hero label, ring colour and tone follow the three states (calm, soon, overdue) per the DESIGN copy table; overdue always outranks soon. | Must | US-03 |
| FR-07 | The odometer can be changed by ±500 km on the home screen; all derived values update in the same interaction. | Must | US-04 |
| FR-08 | Tapping a care card expands it in place with the full reason and the *Odłóż na 7 dni* action; one card is expanded at a time. | Must | US-05 |
| FR-09 | Snoozing removes the event from feed, score and state for the session (return after 7 days or restart), animating the list and firing one success haptic. | Must | US-05 |
| FR-10 | The *Zajrzyj do auta* button opens a bottom sheet with a spring to a 56 % detent, expandable to 92 %; the backdrop fades and a medium haptic fires. | Must | US-06 |
| FR-11 | Each opening of the sheet shows one insight drawn from the local pool; consecutive openings never repeat an insight, and the pool is exhausted before it repeats. | Must | US-07 |
| FR-12 | The sheet shows a photo tied to the insight and a six-month cost bar chart with a scrub interaction that reads out the selected month. | Must | US-06, US-08 |
| FR-13 | The sheet closes by drag, backdrop tap, *Zamknij* or Android back, with exactly one light haptic; the screen behind is inert while open. | Must | US-09 |
| FR-14 | Sheet content enters with a staggered opacity + rise on each open, and only on open. | Should | US-10 |
| FR-15 | With no open events the feed is replaced by an all-clear row and the hero stays calm; the CTA still works. | Must | US-11 |
| FR-16 | Home and sheet honour reduced motion and expose Polish accessibility labels; interactive targets are at least 44 × 44 pt. | Should | US-12 |

---

## 5. Non-functional requirements

| ID | Requirement | Verification |
| --- | --- | --- |
| NFR-01 | Animations run on the UI thread (Reanimated worklets or library-driven) with no visible frame drops while the sheet opens, drags and closes. | Manual on emulator; code review |
| NFR-02 | Haptics occur only at the moments in the DESIGN haptics map; a device without a haptic engine degrades silently. | Code review; device check where possible |
| NFR-03 | Accessibility: 4.5:1 text contrast, one accessible label per control, status never colour-only, reduce motion, dynamic type to 130 %. | Manual VoiceOver pass |
| NFR-04 | TypeScript strict, no `any`; data, domain and view are separate; domain functions are pure, clock-injected and unit-tested. | `tsc --noEmit`, tests |
| NFR-05 | Spacing, type, colour and radii come from tokens; no scattered magic values in components. | Code review |
| NFR-06 | No network calls, backend, login or runtime permission prompts at any point. | Airplane-mode run |
| NFR-07 | One codebase runs on iOS and Android, safe-area aware; at least one platform is recorded. | Emulator run |
| NFR-08 | The app reaches its first meaningful screen in under 2 seconds on the emulator after bundling. | Stopwatch |
| NFR-09 | The `Must` set fits within the 2 h budget; `Should` items may be cut, never silently. | Time log |
| NFR-10 | Source stays reviewable: small modules, named components, no dead code, no speculative abstraction. | Review |

---

## 6. States and copy (normative)

| State | Condition | Hero label | Ring | Dot |
| --- | --- | --- | --- | --- |
| Calm | No event overdue or soon (≤ 14 days / ≤ 1 000 km); upcoming events may exist | *Wszystko pod kontrolą* | calm green | green |
| Soon | At least one event ≤ 14 days or ≤ 1 000 km, none overdue | *Jedna rzecz do ogarnięcia* / *N rzeczy do ogarnięcia* | amber | amber |
| Overdue | At least one event past its date or mileage | *Czas działać* | red | red |

Copy rules: no exclamation marks, second person singular, concrete numbers, Polish dates in genitive
(*12 grudnia*), amounts as *412 zł* with a non-breaking space, three-letter month labels
(*lip sie wrz paź lis gru*). Full voice guidance: DESIGN §8.

---

## 7. Out of scope (v1)

Backend, LLM service, real AI insight generation, login, persistence across restarts, notifications,
maps or navigation, workshop booking, parts checkout, multiple cars, light theme, localisation
framework, analytics, accounts, unit or integration tests beyond the domain layer, app-store build.

Anything listed here may appear in the README as *what I would do next*, but must not appear in the
app as a stub.

---

## 8. Traceability

| Story | Requirements |
| --- | --- |
| US-01 | FR-01, FR-02, FR-03, NFR-01, NFR-03 |
| US-02 | FR-04, FR-05, NFR-04, NFR-10 |
| US-03 | FR-03, FR-06, NFR-01 |
| US-04 | FR-07, FR-03, NFR-05 |
| US-05 | FR-08, FR-09, NFR-01, NFR-02 |
| US-06 | FR-10, FR-12, FR-13, C-04, NFR-01, NFR-03 |
| US-07 | FR-11, C-02, C-04 |
| US-08 | FR-12, NFR-01, NFR-03 |
| US-09 | FR-13, NFR-02 |
| US-10 | FR-14, NFR-01, NFR-03 |
| US-11 | FR-15 |
| US-12 | FR-16, NFR-03 |

---

## 9. Evidence plan

| Requirement group | Evidence |
| --- | --- |
| FR-02–FR-09 (derivation, feed, snooze, odometer) | Unit tests with fixed clock and fixtures; states visible in the recording |
| FR-10–FR-14 (sheet, insight, chart, motion) | Recording 20–55 s; manual checklist |
| FR-16, NFR-03 (accessibility) | Manual VoiceOver pass; reduced-motion run |
| NFR-04, NFR-05, NFR-10 (code quality) | `tsc`, lint, review; layer boundaries in ARCHITECTURE §2 |
| C-08, DL-07 (budget, next steps) | README *what I would do next* |

---

## 10. Open questions

| # | Question | Default |
| --- | --- | --- |
| Q-1 | Working name *Klucz* — keep or replace? | Keep as placeholder only. |
| Q-2 | Recording on iOS or Android emulator? | Whichever records the haptics-adjacent motion best; state it in the README. |
| Q-3 | Should the home screen show a cost figure? | No — the sheet owns costs (one verdict on home). |
| Q-4 | Is a photo better than a drawing in the sheet? | Photo; it warms the instrument-like UI. |
