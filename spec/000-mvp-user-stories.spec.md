# 000 — MVP user stories: Klucz home screen

| | |
| --- | --- |
| Spec | `000-mvp-user-stories` |
| Status | Ready for implementation |
| Version | 1.0 |
| Date | 2026-12-12 |
| Owner | Daniel Kryska |
| Brief deadline | 2026-12-15 |
| Sources | Autofixer recruitment brief; company answers of 2026-12-12 (private car owner, own product, free visual style, user stories are part of the evaluation) |
| Related | [REQUIREMENTS.md](../REQUIREMENTS.md) · [ARCHITECTURE.md](../ARCHITECTURE.md) · [DESIGN.md](../DESIGN.md) |

Naming convention: `spec/NNN-<topic>.spec.md`. This is `000`; the next spec takes `001`.

---

## 1. What we are building and why

**Klucz** (working name, not a brand decision) is the home screen of an Autofixer product for the
private car owner — the person who drives their own car to work, to the shop and on weekends, and
who does not want to think about maintenance until something goes wrong.

The screen answers one question on open: **is my car ready, and what needs me next?** It gives a
readiness score, the nearest deadline and a short, data-driven list of things to handle — each with
a factual reason. One button, *Zajrzyj do auta*, opens a bottom sheet with a rotating insight, a
photo and a six-month cost chart.

### Why this screen (README draft, 3–5 sentences)

A private driver does not need a map at home; they need certainty about their car. Klucz turns
service dates, mileage and insurance deadlines into one calm verdict — *wszystko pod kontrolą* or
*jedna rzecz do ogarnięcia* — so the driver knows what deserves attention without reading a manual.
The list is ordered by real urgency and every card says why it is there, which builds trust in the
data rather than in the app's tone. The drawer is the reward layer: a different insight on every
open and a readable picture of what the car actually costs, with motion and haptics that make the
app feel like a well-machined object. The design keeps colour for status only, so a calm screen
genuinely reads as calm.

### The bet

| Decision | Why |
| --- | --- |
| Home = car readiness, not navigation | The phone is not the driving surface; uncertainty about the car is the daily pain. |
| One verdict, not a dashboard | A private owner wants an answer, not seven widgets. |
| Every card carries its reason | Trust in generated content comes from traceable data. |
| The sheet is an insight, not a chat | No backend and no fake AI claims; a curated, data-aware insight is honest and still feels alive. |
| Colour means status only | Calm must look calm; red is reserved for a real problem. |

---

## 2. Personas

| Persona | Context | Job to be done | What would make her/him trust it |
| --- | --- | --- | --- |
| **Marta, 36, Warszawa** (primary) | Toyota Corolla 2019, ~25 km commute, ~1 200 km/month, services when the car complains, fears surprise bills, one-handed phone use | "Tell me what's coming before it surprises me." | Concrete numbers, no nagging, a reason under every item, no dead ends |
| **Tomek, 29, Kraków** (secondary) | BMW E90 weekend car, does small jobs himself, likes data | "Show me the cost and where it's going." | Monthly cost chart, mileage-based deadlines, snooze for things he already handled |

Design and copy target Marta: plain Polish, short sentences, one decision at a time. The data view in
the sheet serves Tomek without changing the home hierarchy.

---

## 3. Story map

Priority uses MoSCoW. `Must` is the demo cut; `Should` ships if it fits under the 2 h budget;
`Could` is explicitly out of the MVP.

| ID | Story | Priority | Size | Requirements |
| --- | --- | --- | --- | --- |
| US-01 | Status at a glance | Must | M | FR-01, FR-02, FR-03 |
| US-02 | Care feed generated from data | Must | M | FR-04, FR-05 |
| US-03 | Screen state reflects the data | Must | S | FR-03, FR-06 |
| US-04 | Odometer update recomputes urgency | Must | S | FR-07 |
| US-05 | Expand and snooze a care item | Must | M | FR-08, FR-09 |
| US-06 | Open the insight sheet | Must | M | FR-10, FR-12, FR-13 |
| US-07 | A different insight on every open | Must | S | FR-11 |
| US-08 | Scrub the cost chart | Must | M | FR-12 |
| US-09 | Close the sheet | Must | S | FR-13 |
| US-10 | Staggered sheet entrance | Should | S | FR-14 |
| US-11 | All-clear state | Must | S | FR-15 |
| US-12 | Accessibility and reduced motion | Should | M | NFR-03, FR-16 |
| US-13 | Persist session state | Could | S | — |
| US-14 | More than one car | Could | L | — |
| US-15 | Light theme | Could | M | — |
| US-16 | Manual insight shuffle | Could | S | — |

Story count is small on purpose: each `Must` is sized so the whole cut fits the 2 h limit with an
AI agent. Sizes: S ≤ 20 min, M ≤ 40 min, L > 60 min.

---

## 4. Must stories

### US-01 — Status at a glance

**As** Marta, a private car owner, **I want** one glance to tell me whether my car needs anything,
**so that** I don't have to remember dates or inspect the car.

**Why it matters:** replaces daily uncertainty with one calm verdict; this is the screen's reason
to exist.

**Acceptance criteria**

1. Given the bundled sample data, when the app opens, then the header shows *Cześć, Marta*, today
   in Polish (*wtorek, 12 grudnia*) and the car as *Toyota Corolla · KR 12345*.
2. Then the status card shows the readiness score (`58` in the sample), the state label
   (*Jedna rzecz do ogarnięcia*), and the nearest open event with its due label
   (*Przegląd okresowy*, *za 12 dni · 500 km*).
3. Given the same data and clock, when the screen re-renders, then the score and state are
   identical — both are derived at render time and never stored.
4. Only the ring arc and the 6 pt status dot carry status colour; the card surface stays neutral
   (DESIGN §4.3).

**Data:** `car`, `profile`, `events` from `sample-data.json`.
**Refs:** FR-01–03, REQUIREMENTS §6.

### US-02 — Care feed generated from data

**As** a driver, **I want** a short list of what needs attention, ordered by urgency with a reason,
**so that** I can decide what to do first.

**Acceptance criteria**

1. Every non-snoozed event in the JSON appears exactly once, ordered overdue → soon → upcoming →
   later; ties break by smaller `daysLeft`, then smaller `kmLeft`.
2. Each card shows a title, a due label (*za 12 dni · 500 km*) and one factual reason line
   (*Olej i filtr · interwał 15 000 km*), both from data.
3. Adding or removing an event in the JSON changes the feed on reload with no code change.
4. The feed scrolls; the *Zajrzyj do auta* CTA stays reachable in a sticky bottom bar.
5. No card is hardcoded in a component.

**Data:** `events`.
**Refs:** FR-04, FR-05.

### US-03 — Screen state reflects the data

**As** a driver, **I want** the screen to feel calm when nothing is due and serious when something
is, **so that** red still means something.

**Acceptance criteria**

1. With the three fixtures — calm, soon, overdue — the state label, ring colour and nearest-event
   line follow the DESIGN copy table exactly.
2. Calm → *Wszystko pod kontrolą*; soon → *Jedna rzecz do ogarnięcia* (or *N rzeczy do
   ogarnięcia* for N ≥ 2); overdue → *Czas działać*, and an overdue event always wins over a soon
   one.
3. No exclamation marks anywhere in the copy.
4. The ring fills from 0 with a spring on first mount; afterwards it springs to the new value when
   data or the odometer changes; plain re-renders do not re-animate.

**Refs:** FR-03, FR-06, DESIGN §4.2, REQUIREMENTS §6.

### US-04 — Odometer update recomputes urgency

**As** a driver, **I want** to update my mileage from the home screen, **so that** a mileage-based
deadline stays accurate without visiting a workshop.

**Acceptance criteria**

1. A stepper row changes the odometer by 500 km per press and formats it as *118 400 km*.
2. Every press fires a selection haptic and crossfades the number.
3. Given the sample event due at 118 900 km, when the odometer reaches 118 900 km, then the event's
   due label becomes *dziś*; one more press makes it overdue and the screen switches to
   *Czas działać* in the same update.
4. Score, card labels and feed order recompute with no reload; events without a `dueKm` are
   unaffected.
5. The value floors at 0 and is capped at 1 000 000.

**Refs:** FR-07.

### US-05 — Expand and snooze a care item

**As** a driver, **I want** to mark something as handled, **so that** my screen stays honest and I
stop being reminded of it.

**Acceptance criteria**

1. Tapping a card expands it in place with a layout animation (~220 ms), showing the explanation
   (`note`) and the action *Odłóż na 7 dni*; only one card is expanded at a time. Tapping it again
   (or another card) collapses it.
2. Pressing *Odłóż na 7 dni* removes the card, plays exactly one success notification haptic,
   reorders the feed and recomputes the score and state.
3. With the sample data, snoozing the service event moves the score from 58 to 88, the label to
   *Wszystko pod kontrolą*, and the ring springs to the new value.
4. A snoozed event is absent from the feed and the score for the rest of the session; it returns
   after 7 days or an app restart (v1 stores it in memory only).
5. Snoozing the last open event shows the all-clear state (US-11).

**Refs:** FR-08, FR-09, DESIGN §6, §7.

### US-06 — Open the insight sheet

**As** a driver, **I want** a drawer with something I didn't ask for but am glad to know,
**so that** the app feels like it is on my side, not just a task list.

**Acceptance criteria**

1. The *Zajrzyj do auta* button opens the sheet to the 56 % detent with a spring, while the
   backdrop fades to 50 % black; a medium impact haptic fires at the start of the opening.
2. The sheet can be dragged to the 92 % detent and back.
3. Content is, in order: insight (tag, title, body), 16:9 photo, six-month cost chart; the *Zamknij*
   button is pinned to the bottom of the sheet and is always visible. At the opening detent the
   insight and photo are visible and the chart header peeks above the pinned footer; dragging to
   92 % or scrolling within the sheet reveals the full chart. Nothing is clipped without a scroll
   affordance.
4. While open, the screen behind does not scroll and is excluded from accessibility focus; VoiceOver
   focus moves to the sheet heading; Android back closes the sheet.
5. Reopening after a close returns to 56 % and re-runs the insight draw.

**Refs:** FR-10, FR-12, FR-13, DESIGN §5.

### US-07 — A different insight on every open

**As** a driver, **I want** the drawer to say something new each time, **so that** it is worth
opening twice.

**Acceptance criteria**

1. Each opening shows exactly one insight from the local pool — eyebrow, title, body and image.
2. Two consecutive openings never show the same insight; after all pool items have been seen, the
   bag reshuffles. Over a full cycle every insight appears once.
3. No network call; the copy comes from `sample-data.json`, at most with numbers computed from local
   data (e.g. the month-over-month cost delta).
4. If the pool is empty or malformed, a fallback insight renders — the sheet never shows an empty
   block.

**Refs:** FR-11, C-02.

### US-08 — Scrub the cost chart

**As** Tomek, **I want** to read monthly costs by touching the chart, **so that** I understand what
the car really costs me.

**Acceptance criteria**

1. The chart shows the six months from JSON as bars from a zero baseline, with Polish three-letter
   month labels and the last month selected by default; the section header reads
   *grudzień · 412 zł*.
2. A horizontal drag selects the nearest bar and updates the header value; a selection haptic fires
   only when the selected index changes.
3. The selected bar is bone white, the others muted; a dashed hairline marks the six-month average;
   there is no y-axis label clutter and no legend.
4. The chart exposes one accessible label that summarises the range, the average and the selected
   month.
5. Dragging stays responsive and updates the readout only when the selected bar changes — no
   per-pixel work on the React tree.

**Refs:** FR-12, DESIGN §5.2.

### US-09 — Close the sheet

**As** a driver, **I want** to dismiss the drawer the way my hand expects, **so that** the
interaction feels physical rather than modal.

**Acceptance criteria**

1. Dragging down past the threshold, tapping the backdrop, pressing *Zamknij* or Android back closes
   the sheet, with exactly one light impact haptic per close.
2. On close, the chart selection resets to the last month; the next open starts at 56 %.
3. Focus returns to the *Zajrzyj do auta* button for assistive technology.

**Refs:** FR-13, DESIGN §7.

### US-11 — All-clear state

**As** a driver, **I want** the screen to say clearly that nothing needs me, **so that** a quiet
week feels like a result, not an empty screen.

**Acceptance criteria**

1. Given no open events (empty data or everything snoozed), the hero shows the calm label
   *Wszystko pod kontrolą* and the derived score, with no nearest-event line.
2. The feed section is replaced by one calm row — *Nic pilnego.* — with no fake cards and no empty
   list chrome.
3. The CTA still opens the sheet.

**Refs:** FR-15, DESIGN §4.2.

---

## 5. Should stories

### US-10 — Staggered sheet entrance

**As** a driver, **I want** the sheet to assemble itself as it opens, **so that** the content feels
placed rather than dumped.

**Acceptance criteria**

1. On open only, insight text, photo, chart and footer enter with opacity + 12 pt rise, 320 ms, in
   60 ms steps (0 / 60 / 120 / 180 ms).
2. Changing detent or scrolling does not replay the stagger.
3. With reduce motion on, elements fade in ≤ 120 ms with no transform.

**Refs:** FR-14, DESIGN §6.

### US-12 — Accessibility and reduced motion

**As** a driver who uses VoiceOver or reduced motion, **I want** the app to respect my settings,
**so that** the polish does not exclude me.

**Acceptance criteria**

1. Every interactive element is at least 44 × 44 pt and has a Polish accessible label; the stepper
   reads *Zwiększ przebieg o 500 km*, the chart summarises its data.
2. Text contrast is at least 4.5:1; status is never conveyed by colour alone (label + dot).
3. Reduce motion removes transforms and long springs, keeps opacity transitions ≤ 120 ms, and the
   sheet opens without overshoot.
4. Dynamic type up to 130 % does not clip the header, hero or feed card titles.
5. A VoiceOver pass over home and sheet finds no unlabelled control and no focus trap.

**Refs:** FR-16, NFR-03, DESIGN §9.

---

## 6. Could stories (not in v1)

| ID | Story | Note |
| --- | --- | --- |
| US-13 | Persist snoozes and the odometer across restarts | AsyncStorage; the one place I would add storage. |
| US-14 | Support a second car | Car chip becomes a switcher; data model already keys per car. |
| US-15 | Light theme | Token swap only; the palette is designed for it. |
| US-16 | *Losuj inną* control in the sheet | Would need its own haptic and a bag redraw; the drawer already changes per open. |

---

## 7. Cut line and effort budget

`Must` = US-01–US-09 + US-11. If the clock runs out, cut a `Should` (US-10, then US-12 partial),
never a `Must` acceptance criterion silently — record the cut in `README.md`.

| Window | Work |
| --- | --- |
| 0:00–0:10 | Expo scaffold, dependencies, fonts, tokens |
| 0:10–0:30 | Sample data, domain functions, unit tests |
| 0:30–0:55 | Home screen static composition |
| 0:55–1:15 | Odometer, snooze, state switching |
| 1:15–1:40 | Sheet: spring, insight draw, photo, chart, haptics |
| 1:40–1:50 | Stagger, reduce motion, accessibility labels |
| 1:50–2:00 | README, decision summary, AI workflow notes |

Recording (30–60 s) and repo hygiene are outside the 2 h build budget but inside the delivery.

---

## 8. Definition of Done

- [ ] `npx expo start` runs the app in an iOS or Android emulator with no red screen.
- [ ] `npx tsc --noEmit`, lint and `npm test` are green.
- [ ] Every `Must` acceptance criterion is demonstrated by a test or visible in the recording.
- [ ] No backend, login, network call or runtime permission.
- [ ] README: run steps, 3–5 sentence product rationale, AI workflow, what comes next.
- [ ] 30–60 s emulator recording: home → odometer/snooze → sheet open → chart scrub → close.
- [ ] The AI session export is stored and linked from the README.
- [ ] Anything not done is listed in the README with the next step.

---

## 9. Test plan

### Unit (Jest, pure domain, injected clock)

| Case | Expected |
| --- | --- |
| `daysLeft` at 0 / −1 / 14 / 15 / 45 / 46 days | Boundaries land in the right urgency band |
| `kmLeft` at 0, 500, 1 000, 1 001, 5 000, 5 001 | Tighter signal wins when both date and km exist |
| Readiness with soon + upcoming | `100 − 30 − 12 = 58` |
| Readiness after snoozing the soon event | `88` and calm label |
| Overdue beats soon in the label | *Czas działać* |
| Feed comparator | overdue → soon → upcoming → later, stable ties |
| Insight bag over 16 draws | No immediate repeat; every insight appears in each cycle |
| Empty insight pool | Fallback insight returned |
| Odometer cap/floor | 0 … 1 000 000 |

### Manual (emulator)

1. Open app cold: header, score, nearest deadline correct.
2. Odometer `+` five times: service turns overdue, screen state changes, haptics tick.
3. Expand and snooze two cards: list reorders, score rises, no flicker.
4. Open sheet: spring, backdrop, stagger, insight present; reopen: different insight.
5. Scrub chart: value follows finger, haptic clicks once per bar.
6. Close by gesture and by backdrop: light haptic once, no bounce-through.
7. Enable reduce motion: no transforms, content readable.

### Recording beats (30–60 s)

`0–8 s` home + one line of voice-over for the concept · `8–20 s` odometer to overdue and one snooze
· `20–30 s` sheet opens, insight visible · `30–45 s` chart scrub with haptics · `45–55 s` gesture
close. Haptics may not register in an emulator — say it in the README.

---

## 10. Open questions

| # | Question | Default if unanswered |
| --- | --- | --- |
| Q-1 | Is *Klucz* acceptable as a working name? | Keep it as a placeholder, never as a brand claim. |
| Q-2 | Photo assets: Unsplash vs. generated illustration? | Three Unsplash photos, licence noted in README. |
| Q-3 | Should the home screen also show a cost figure? | No — costs live in the sheet, keeping the home verdict single. |
| Q-4 | Does the CTA wording *Zajrzyj do auta* promise too little? | Keep; it describes a look, not a chat, which is honest. |
