# 2026-12-12 20:00 — Klucz MVP implementation and first release

| | |
| --- | --- |
| Run | 2026-12-12 08:45–20:40 |
| Branch | `master` (rebuilt from the initial commit, then force-pushed) |
| Release | [v0.1.0](https://github.com/danielkryska/autofixer-example/releases/tag/v0.1.0) |
| Scope | Build the Klucz MVP, tool the repository, publish the first release |
| Evidence | `tsc --noEmit`, `eslint .`, 50 Jest tests, Expo Doctor 20/20, Android bundle export, [Release run 49013274611](https://github.com/danielkryska/autofixer-example/actions/runs/49013274611) |

## Turns

user: Implement the plan in PLAN.md.

ai: Scaffolded the Expo SDK 58 TypeScript app and built the readiness home screen, the
data-driven feed with odometer and snooze actions, the insight sheet with a rotating insight and
a scrubbable cost chart, the sample data, local photos, and the domain tests. Added the README.
Verified with `tsc`, ESLint, 50 Jest tests, an Android production bundle, and Expo Doctor. The
emulator checklist, recording, VoiceOver pass, and `/export` transcript remain open.

user: Set Git Bash as the default VS Code terminal in all places.

ai: Updated the VS Code user settings for Windows, macOS, and Linux, plus the automation and
external-terminal profiles, while keeping PowerShell and Command Prompt available.

user: Add linter, Prettier, unit-test, and e2e-if-any hooks to `.claude`.

ai: Installed Prettier and `eslint-config-prettier`, added the config files and npm scripts, and
wired project hooks: Prettier followed by ESLint on every edited file, and the unit suite when
source changes on stop. The e2e step runs only when `package.json` defines `test:e2e` or `e2e`;
there is no e2e suite yet. Proved both hooks live and kept the signature cache gitignored.

user: How do I run the app?

ai: Documented and diagnosed the run path. The connected Xiaomi device rejected `adb install`
with `INSTALL_FAILED_USER_RESTRICTED`, so the Expo Go APK was pushed to the phone's Downloads
folder for a user-initiated install; the permanent fix is Xiaomi's “Install via USB” developer
switch.

user: Make conventional commits, add GitHub release generation from them, remodel the history,
force-push, update the conversations, and merge everything to master.

ai: Rebuilt the history as seven conventional commits from a new root, keeping the license.
Added `semantic-release` with changelog, version, git, and GitHub plugins and a release workflow
that runs `npm run verify` on every master push. Moved `master` to the rebuilt history and
force-pushed with `--force-with-lease`. The first workflow run published v1.0.0 with generated
notes and a `CHANGELOG.md`. Updated the workflow actions to v7, confirmed a second green run, and
recorded this file.

user: Chores do not matter; docs and fixes are a 0.0.1 bump each, each feat is a 0.1.0 bump, and
there is no 1.0.0 yet because no breaking change has happened.

ai: Deleted the v1.0.0 release and tag, reset the package to 0.0.0, and tagged the license commit
`v0.0.0` as the version baseline. Configured the analyzer so `feat` is minor, `fix` and `docs`
are patch, and `chore` never releases; a breaking change remains the only path to 1.0.0. A
dry-run confirmed the next release is 0.1.0.

## History

| Commit | Message |
| --- | --- |
| `94ab418` | `chore(license): add the MIT license` (tagged `v0.0.0`) |
| `1321f0b` | `docs(product): define the MVP requirements, architecture, and design` |
| `a06b9f3` | `feat(app): build the readiness home screen and insight sheet` |
| `7e09c40` | `test(domain): cover urgency, readiness, feed, and insights` |
| `7af7b88` | `chore(tooling): wire Prettier, ESLint, and Claude Code hooks` |
| `8b717b6` | `docs: document running, verifying, and releasing the app` |
| `817578a` | `ci(release): publish GitHub releases from conventional commits` |
| `888ad0c` | `chore(release): 1.0.0 [skip ci]` (superseded; release and tag removed) |
| `5bf1a76` | `ci(release): run the release workflow on current Actions` |
| `341bc58` | `docs(process): record the implementation and first release` |
| this commit | `fix(release): keep releases below 1.0.0 until a breaking change` |
| this commit | `docs(process): correct the release record to 0.1.0` |

## Release

- Version baseline: lightweight tag `v0.0.0` on the license commit, with no GitHub release.
- First real release: `v0.1.0`, generated from the `feat(app)` commit.
- Version rules: `feat` → minor (`0.1.0`, `0.2.0`, …); `fix` and `docs` → patch (`0.0.1`,
  `0.1.1`, …); `chore` → no release. A breaking change is the only path to `1.0.0`.
- Workflow: `npm ci`, `npm run verify`, then `npx semantic-release`.
- `CHANGELOG.md` and the version bump are committed back by `semantic-release`.
- npm publishing is disabled; releases are GitHub-only.
- `actions/checkout@v7` and `actions/setup-node@v7` avoid the Node 20 deprecation warning.

## Decisions

- The history is rebuilt from an orphan root so every commit, including the first, follows
  Conventional Commits; the license is preserved as `chore(license)`.
- `semantic-release` owns versioning, the changelog, the tag, and the GitHub release.
- The project stays below 1.0.0 until a breaking change; a zero baseline tag is used because
  semantic-release otherwise starts at 1.0.0.
- `docs` releases a patch on purpose; this means a documentation-only push cuts a release.
- Prettier owns formatting and ESLint owns correctness; `eslint-config-prettier` prevents overlap.
- Hooks are project-level in `.claude/settings.json`; the test signature cache is local.
- The date formatter reports the real weekday: 2026-12-12 is a Saturday, not the Tuesday in the
  design example.
- The month-over-month insight compares the last two completed months, so the sample produces
  “Listopad był droższy o 21%” instead of treating partial December as complete.

## Open items

- Run the DESIGN §11 checklist on a device and record the 30–60 s walkthrough.
- Run the VoiceOver and reduced-motion passes.
- Export the AI session transcript to `conversations/`.
- The sample date window is 2026-12-12; data will drift after the demo.
- No e2e suite exists; the Stop hook will run `test:e2e` or `e2e` once one is added.
- Expo Go was installed from a pushed APK because Xiaomi blocked `adb install`; enabling
  “Install via USB” removes that workaround.

## Next

Add an e2e suite behind the existing hook, run the device checklist, and attach the recording.
