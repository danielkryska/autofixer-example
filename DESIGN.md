# Design — Klucz MVP

| | |
| --- | --- |
| Status | Approved for MVP build |
| Version | 1.0 |
| Date | 2026-12-12 |
| Owner | Daniel Kryska |
| Related | [REQUIREMENTS.md](REQUIREMENTS.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [spec/000-mvp-user-stories.spec.md](spec/000-mvp-user-stories.spec.md) |

---

## 1. Idea

**A quiet instrument for the car you own.** The home screen is the place you check before you get
in: one verdict, one nearest deadline, one short list. The insight sheet is the moment the app
surprises you with something useful. The visual language borrows from a car's instrument cluster —
dark, precise numerals, colour used the way a warning light is used — and removes everything that
does not answer *is my car ready?*

The feeling to hit: **calm, machined, personal.** Not a dashboard. Not a chatbot.

---

## 2. Principles

| # | Principle | What it means in practice |
| --- | --- | --- |
| P-1 | **Kolor to informacja** | Colour means status, never decoration. One bone accent for action, three status hues, no gradients, no tinted cards. |
| P-2 | **Liczby jak w zegarze** | Every figure uses tabular mono numerals and a fixed decimal/space convention. Numbers deserve their own type. |
| P-3 | **Ruch potwierdza, nie dekoruje** | Every animation explains a change of state; nothing loops, nothing bounces for attention. |
| P-4 | **Jedna rzecz naraz** | One primary action per surface. The home screen has exactly one verdict and one button. |
| P-5 | **Cisza jest wynikiem** | A calm week looks calm, not empty. The all-clear state is a designed reward, not a fallback. |
| P-6 | **Detal w zasięgu kciuka** | The primary action sits at the bottom, one-handed; the sheet is draggable and dismissible without a stretch. |

---

## 3. Visual language

### 3.1 Colour

Dark-first. Every colour is a token in `src/ui/tokens.ts`; components never use hex literals.

| Token | Hex | Usage | Contrast note |
| --- | --- | --- | --- |
| `bg` | `#0B0D0F` | App background | — |
| `surface` | `#141719` | Status card, care cards | — |
| `raised` | `#1B1F23` | Sheet, chips, expanded card | — |
| `line` | `#262B30` | Hairlines, card borders, chart baseline | — |
| `chartBar` | `#2E343A` | Unselected chart bars | — |
| `scrim` | `rgba(0,0,0,0.5)` | Sheet backdrop | — |
| `text` | `#F2F3F1` | Titles, values | 17.9:1 on `bg` |
| `textMuted` | `#A7ADB2` | Body, secondary lines | 8.6:1 on `bg` |
| `textFaint` | `#7A828A` | Meta, axis labels | 5.0:1 on `bg` |
| `bone` | `#EDEEE9` | Primary button, selected bar, focus ring | — |
| `onBone` | `#101214` | Text on the primary button | 16.4:1 on `bone` |
| `calm` | `#7FD1A2` | Calm ring arc, calm dot | 10.7:1 on `bg` |
| `soon` | `#F2B65A` | Soon ring arc, soon dot | 10.8:1 on `bg` |
| `late` | `#F06A5A` | Overdue ring arc, overdue dot | 6.4:1 on `bg` |

Rules:

- Status colour appears **only** on the ring arc, the 6 pt status dot, and the overdue due‑label
  text. Card backgrounds never change colour.
- The chart is monochrome: selected bar `bone`, the rest `chartBar`, average line `textFaint`.
- No shadows. Depth comes from surface steps (`bg` → `surface` → `raised`) and 1 pt `line` borders.
- A thin `line` hairline separates sections; never a full-width coloured divider.

### 3.2 Typography

Two families, both loaded with `expo-font` and held behind the splash screen:

- **Inter** — UI and copy. Weights 400, 500, 600.
- **IBM Plex Mono** — every numeral: score, odometer, due labels, chart axis, money. Weight 500.

| Role | Font | Size / line | Weight | Tracking | Usage |
| --- | --- | --- | --- | --- | --- |
| Score | IBM Plex Mono | 38 / 40 | 500 | −0.02 em | Number inside the ring |
| H2 / sheet title | Inter | 20 / 26 | 600 | −0.01 em | *Cześć, Marta.*, insight title |
| H3 / card title | Inter | 16 / 21 | 600 | 0 | Care card, section titles |
| Body | Inter | 15 / 22 | 400 | 0 | Sheet body, expanded note |
| Meta | Inter | 13 / 18 | 500 | 0 | Card detail, captions |
| Figure | IBM Plex Mono | 13 / 18 | 500 | 0 | Due labels, odometer, chart readout |
| Eyebrow | Inter | 11 / 14 | 600 | 0.08 em, uppercase | Date, section labels, sheet label |
| Button | Inter | 17 / 22 | 600 | 0 | Primary and quiet buttons |

Conventions: Polish decimal comma (`6,29 zł`), thousands with a space (`118 400 km`), amounts
`412 zł` with a non‑breaking space, months in genitive (`12 grudnia`, `grudzień · 412 zł`). Numerals
use `fontVariant: ['tabular-nums']` where the font supports it; otherwise mono does the job.

### 3.3 Spacing, radii, lines

| Token | Value | Usage |
| --- | --- | --- |
| `space.1` … `space.10` | 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 | All layout |
| `gutter` | 20 | Screen and sheet horizontal padding |
| `sectionGap` | 28 | Between home sections |
| `cardGap` | 12 | Between care cards |
| `radius.card` | 20 | Status card, care cards |
| `radius.sheet` | 28 | Sheet top corners |
| `radius.image` | 16 | Insight photo |
| `radius.chip` | 999 | Car chip, tag, buttons |
| `hairline` | 1 | Borders, dividers, chart baseline |

Touch targets: 44 × 44 pt minimum; the primary button is 56 pt tall, the stepper buttons 44 pt.

### 3.4 Iconography

`lucide-react-native`, 20 pt, 1.75 stroke, `textMuted`. One icon per care kind: `wrench` (service),
`shield-check` (inspection), `file-text` (insurance), `circle-dot` (tyres), `wind` (wipers), `droplet`
(fluids). Icons are labels' companions, never the only label. The car chip uses `car`; the CTA uses
`chevron-up` to promise a drawer, not a new screen.

---

## 4. Home screen

### 4.1 Anatomy

```
┌──────────────────────────────────────────┐  bg
│  WTOREK, 12 GRUDNIA      🚗 Corolla · KR │  eyebrow + chip, 20 gutter
│                                          │
│  Cześć, Marta.                           │  H2
│                                          │
│  ┌────────────────────────────────────┐  │  surface, r20, p20
│  │  ╭───────╮    Jedna rzecz do       │  │
│  │  │  58   │    ogarnięcia           │  │  H3 (soon amber dot above)
│  │  │  ▁▁▁  │    Przegląd okresowy    │  │  meta 13 textMuted
│  │  ╰───────╯    za 12 dni · 500 km   │  │  mono 13
│  │                                    │  │  ring 104 / stroke 8
│  │  PRZEBIEG   −   118 400 km   +     │  │  hairline above, 44 pt targets
│  └────────────────────────────────────┘  │
│                                          │
│  NA CO ZWRÓCIĆ UWAGĘ                     │  eyebrow, 28 above
│  ┌────────────────────────────────────┐  │
│  │ ⚙  Przegląd okresowy     za 12 dni │  │  title 16 + mono meta
│  │    Olej i filtr · interwał 15 000  │  │  detail 13, one line, ellipsis
│  └────────────────────────────────────┘  │
│  ┌────────────────────────────────────┐  │
│  │ 🛡  Ubezpieczenie OC     za 41 dni │  │
│  │    Odnowienie polisy               │  │
│  └────────────────────────────────────┘  │
│            … scroll                      │
├──────────────────────────────────────────┤
│       [   Zajrzyj do auta   ⌃   ]        │  pinned, 56 pt, bone pill
└──────────────────────────────────────────┘
```

Numbers: screen gutter 20, card radius 20, ring 104 with 8 pt stroke, status card padding 20,
vertical rhythm 8 / 12 / 20 / 28, sticky CTA area 16 padding + bottom safe inset, CTA height 56.

### 4.2 States

The status card is identical in structure across states; only the label, the nearest event title and
its due label, the ring arc and the dot change. The dot sits above the label, 6 pt, with the
matching status colour.

| State | Hero label | Nearest event · due | Ring / dot | Example |
| --- | --- | --- | --- | --- |
| Calm | *Wszystko pod kontrolą* | *Ubezpieczenie OC · za 41 dni* | `calm` | Snoozed sample: 88 |
| Soon | *Jedna rzecz do ogarnięcia* / *N rzeczy do ogarnięcia* | *Przegląd okresowy · za 12 dni · 500 km* | `soon` | Sample: 58 |
| Overdue | *Czas działać* | *Przegląd okresowy · 3 dni po terminie* | `late` | Odometer pushed past 118 900 km |

The feed uses the same ordering as the hero. An expanded card shows the `note` (body 15/22,
`textMuted`) and a quiet action row *Odłóż na 7 dni* (text button, `text` with `clock` icon),
separated by a hairline. Collapsed cards never show more than two lines.

All-clear: the section under *NA CO ZWRÓCIĆ UWAGĘ* becomes one row — *Nic pilnego.* — at meta size
with `textMuted`, no card, no icon. The hero stays calm and drops the nearest-event line.

### 4.3 Components

| Component | Anatomy | States | Notes |
| --- | --- | --- | --- |
| Header | eyebrow date; car chip (`car` icon + *Corolla · KR 12345*) | default; pressed chip | Chip is a quiet surface, 32 pt tall; switcher is `US-14` |
| StatusCard | surface, r20, p20: ring left; label + due line right; hairline; stepper row | calm / soon / overdue | Ring animates only on mount and data change |
| ReadinessRing | 104 pt SVG, track `line`, arc status colour, round cap, starts at 12 o'clock | animating / resting | Centre: score mono 38 |
| OdometerStepper | label eyebrow, `−` and `+` 44 pt icon buttons, value mono 13 | default; pressed | Selection haptic per press; value crossfades |
| FeedSection | eyebrow + card list | populated / all-clear | Cards 12 apart |
| CareCard | surface, r20, p16: icon, title, mono due label, detail; expanded adds note + quiet action | collapsed / expanded / removing | Tap target is the whole card; `accessibilityState={{expanded}}` |
| BottomCTA | full-width bone pill, 56 pt, `chevron-up` | default; pressed (scale .97) | Pinned above safe inset |

---

## 5. Insight sheet

### 5.1 Anatomy

`BottomSheetModal`, detents **56 % / 92 %**, top radius 28, surface `raised`, backdrop `scrim`.

```
┌──────────────────────────────────────────┐
│                  ▁▁▁                     │  grabber, 36 × 4, line
│  WGLĄD                              ✕    │  eyebrow + 44 pt close
│                                          │
│  ┌ scroll ─────────────────────────────┐ │
│  │  ZIMA                               │ │  tag chip, raised, 11 caps
│  │  Ciśnienie spada z temperaturą      │ │  H2
│  │  Każde 10°C mniej to około 0,1 bara │ │  body 15/22, textMuted
│  │  mniej w oponie. Sprawdź je, zanim  │ │
│  │  przyjdzie mróz.                    │ │
│  │                                     │ │
│  │  ┌───────────────────────────────┐  │ │
│  │  │          [ photo ]            │  │ │  16:9, r16
│  │  └───────────────────────────────┘  │ │
│  │                                     │ │
│  │  KOSZT UTRZYMANIA   grudzień · 412  │ │  eyebrow + mono readout
│  │    ▁                                 │ │
│  │    ▄  ▁        ▁   ▄                │ │  bars 148, r3
│  │  ▄ ▄  ▄  ▄  ▄  ▄  ▄  ▄             │ │
│  │  lip sie wrz paź lis gru            │ │  mono 11, textFaint
│  │  Średnia 490 zł                     │ │  mono 12, textFaint
│  └─────────────────────────────────────┘ │
│                                          │
│  [             Zamknij             ]     │  pinned footer, 56 pt
└──────────────────────────────────────────┘
```

Sheet padding 20; the scroll area is a `BottomSheetScrollView`; header and footer are fixed so
*Zamknij* is always reachable. At the opening detent the user sees the insight and photo; the chart
header peeks above the footer and invites the drag to 92 %.

The insight is the sheet's subject: tag, one-line title, at most three lines of body, then the
photo. Never a chat bubble, never a typing indicator, never a fake assistant avatar.

### 5.2 Chart

| Property | Value |
| --- | --- |
| Type | Vertical bars, six months, zero baseline |
| Plot height | 148 pt |
| Bar width | `(plotWidth − 5 × 10) / 6`, radius 3, gap 10 |
| Colours | Selected `bone`; others `chartBar`; average `textFaint` dashed 1.5 pt, dash 4 4 |
| Labels | Three-letter Polish months, mono 11, `textFaint`; no y-axis numbers |
| Readout | Section header right: `grudzień · 412 zł` in mono 13, `text` |
| Footer | `Średnia 490 zł` mono 12, `textFaint` |
| Default | Last month selected; reset on every sheet open |
| Scrub | Pan across the plot; nearest bar selects; haptic only on index change |
| Accessibility | One label summarising range, average and selected month |

No grid lines beyond the average, no legend, no tooltip, no animation of bar heights on entry — the
chart is a reading surface, not a show.

---

## 6. Motion

All values live in `src/motion/springs.ts`. Motion is on the UI thread (Reanimated). The rule:
enter once, confirm instantly, never loop.

| Where | Trigger | Property | Config | Feel |
| --- | --- | --- | --- | --- |
| Sheet | CTA tap | translateY | spring `damping 22, stiffness 220, mass 1` | ~380 ms, arrives with weight, no visible overshoot |
| Backdrop | open / close | opacity | timing 240 ms out-cubic / 200 ms in | 0 → 0.5, never black |
| Sheet content | each open (keyed remount) | opacity + translateY 12 → 0 | 320 ms out-cubic, delays 0 / 60 / 120 / 180 | Assembled, not dumped |
| Readiness ring | mount | dashoffset | spring `damping 18, stiffness 90, mass 1` | Round-trip from 0 |
| Readiness ring | data / odometer change | dashoffset | same spring | Follows the score |
| Care card expand | tap | height + opacity (layout) | layout spring 220 ms | Opens like a drawer |
| Care card removal | snooze | opacity + scale 0.98 | timing 180 ms, then layout 220 ms | Leaves quietly |
| Odometer value | step | opacity + translateY 4 | timing 120 ms | Reads like a counter |
| Chart selection | bar index change | fill + readout | timing 90 ms | Crisp, no bounce |
| Press | pressIn / pressOut | scale 0.97 | 120 ms | No haptic on press |

Reduced motion (`useReducedMotion`): no transforms, no stagger, opacity-only transitions ≤ 120 ms;
the sheet still opens with the library's spring but content appears at once.

---

## 7. Haptics

`expo-haptics` behind `platform/haptics.ts`. Haptics confirm a state change; they never accompany
scrolling, pressing, or simply reading.

| Moment | API | Intensity | Why |
| --- | --- | --- | --- |
| Sheet opens | `impactAsync` | `Medium` | The drawer has weight; the hand should feel it arrive |
| Sheet closes | `impactAsync` | `Light` | A door closing, not a slam — exactly once per close |
| Odometer ± | `selectionAsync` | — | Each step is a discrete choice |
| Chart bar changes | `selectionAsync` | — | Scrubbing feels like a detent |
| Snooze confirmed | `notificationAsync` | `Success` | The only "you did it" moment on the screen |

Not used: card expand (visual only), button press-in, scroll, sheet detent change, insight draw.
Missing hardware or web degrades silently. The README notes that an emulator may not reproduce
haptics.

---

## 8. Copy and voice

**Voice:** calm, direct, second person, no exclamation marks, no cute metaphors, no promises the
data cannot keep. Numbers are specific. A sentence that could be a push notification should not be.

### Copy table

| Moment | Copy |
| --- | --- |
| Greeting | *Cześć, Marta.* |
| Calm | *Wszystko pod kontrolą* / *Najbliższe: ubezpieczenie 22 stycznia* |
| Soon, one | *Jedna rzecz do ogarnięcia* |
| Soon, N | *N rzeczy do ogarnięcia* |
| Overdue | *Czas działać* |
| Due label | *za 12 dni · 500 km*, *za 41 dni*, *3 dni po terminie* |
| CTA | *Zajrzyj do auta* |
| Expanded action | *Odłóż na 7 dni* |
| All clear | *Nic pilnego.* |
| Sheet label | *WGLĄD* |
| Sheet footer | *Zamknij* |
| Chart header | *KOSZT UTRZYMANIA* · *grudzień · 412 zł* |
| Chart footer | *Średnia 490 zł* |

### Insight examples (tone calibration)

| Tag | Title | Body |
| --- | --- | --- |
| ZIMA | Ciśnienie spada z temperaturą | Każde 10°C mniej to około 0,1 bara mniej w oponie. Sprawdź je, zanim przyjdzie mróz. |
| TWOJE DANE | Listopad był droższy o 21% | Twój listopad kosztował 610 zł — o 105 zł więcej niż październik. Największa pozycja to serwis. |
| OSZCZĘDZANIE | Zimny silnik pali więcej | Pierwsze pięć minut jazdy zużywa nawet o 30% więcej paliwa. Delikatny start wystarczy, żeby różnica zniknęła. |

### Do / Don't

| Do | Don't |
| --- | --- |
| *Przegląd za 12 dni · 500 km* | *Twój przegląd już tuż tuż!* |
| *Odłóż na 7 dni* | *Może później* |
| *Nic pilnego.* | *Wszystko gotowe! 🎉* |
| *Twoje koszty w listopadzie były o 21% wyższe* | *AI analizuje Twoje wydatki…* |
| *Zajrzyj do auta* | *Zapytaj asystenta* |

---

## 9. Accessibility

- **Labels:** the ring reads *Gotowość auta: 58 na 100. Jedna rzecz do ogarnięcia.*; the stepper
  buttons read *Zmniejsz / Zwiększ przebieg o 500 kilometrów*; the chart has one summary label;
  the CTA reads *Zajrzyj do auta, otwiera panel*.
- **Status is never colour-only:** label + dot + ring, all three carry the state.
- **Sheet behaviour:** `accessibilityViewIsModal`, focus moves to the title on open, returns to the
  CTA on close; the close button is the first reachable control after the title.
- **Targets:** 44 × 44 pt minimum; card tap area is the full card; footer button 56 pt.
- **Dynamic type:** text scales to 130 % without clipping; numerals capped at 1.2× so the ring and
  stepper keep their geometry; hero label wraps to two lines, never truncates.
- **Contrast:** text tokens meet 4.5:1 (see §3.1); the selected chart bar is non-text UI at 3:1+.
- **Reduced motion:** see §6; the screen remains fully understandable with motion off.
- **Haptics are never the only feedback** for a state change (visual change always accompanies).

---

## 10. Assets

| Asset | Source | Rule |
| --- | --- | --- |
| `engine.jpg` | Unsplash, free licence | 1600 × 900 crop, ≤ 200 KB, alt *Silnik samochodu* |
| `winter-road.jpg` | Unsplash | 16:9, alt *Zimowa droga* |
| `garage.jpg` | Unsplash | 16:9, alt *Auto w garażu* |
| Fonts | Google Fonts via `@expo-google-fonts` | Inter 400/500/600, IBM Plex Mono 500 |
| Icons | Lucide (ISC) | 20 pt, stroke 1.75 |

Attribution lives in the README. Photos are content, not decoration: each supports its insight and
gets a meaningful alt text. No stock photo of a smiling driver, no car-showroom hero shot.

---

## 11. Design QA checklist

- [ ] Spacing follows the 4 pt scale; every screen edge sits on the 20 gutter.
- [ ] Only status colour appears; no tinted cards, no gradients, no shadows.
- [ ] Every number is mono and uses the space/comma conventions.
- [ ] One primary action per surface; the CTA is thumb-reachable.
- [ ] All three states (calm / soon / overdue) and all-clear look intentional.
- [ ] Sheet opens ~380 ms with no visible bounce; content assembles in one pass.
- [ ] Haptics fire exactly at the five mapped moments — no more.
- [ ] Chart reads at a glance: selected bar, readout, average, month labels.
- [ ] Reduce motion and VoiceOver passes are clean.
- [ ] Copy has no exclamation marks and no promises the data cannot keep.

---

## 12. Open questions

| # | Question | Default |
| --- | --- | --- |
| Q-1 | Working name *Klucz* — final? | Placeholder only; no brand claim. |
| Q-2 | Photo vs. illustration in the sheet? | Photos; they contradict the instrument UI in a warm way. |
| Q-3 | Is 58 too low for a car that only needs a service? | Keep; the score is a sum, not a grade. Revisit only if the demo feels alarming. |
| Q-4 | Should the status dot pulse when overdue? | No — motion means change, not alarm. |
