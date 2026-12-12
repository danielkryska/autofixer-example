# 2026-12-12 20:00 — Klucz MVP implementation and first release

| | |
| --- | --- |
| Run | 2026-12-12 08:45–21:10 |
| Branch | `master` (rebuilt from the initial commit, then force-pushed) |
| Release | [v0.1.1](https://github.com/danielkryska/autofixer-example/releases/tag/v0.1.1) |
| Scope | Build the Klucz MVP, tool the repository, publish the first release |
| Evidence | `tsc --noEmit`, `eslint .`, 50 Jest tests, Expo Doctor 20/20, Android bundle export |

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
Added a release workflow, moved `master` to the rebuilt history, and force-pushed with
`--force-with-lease`. The first run published v1.0.0.

user: Chores do not matter; docs and fixes are a 0.0.1 bump each, each feat is a 0.1.0 bump, and
there is no 1.0.0 yet because no breaking change has happened.

ai: Removed the v1.0.0 release and tag, reset the package to 0.0.0, and tagged the license commit
`v0.0.0` as the version baseline. Reworked the release rules around the commit types and re-ran
the pipeline.

user: One feat and one fix should be 0.1.1; the changelog is generated from commits, not forced
with a commit, and lives only in the release notes — like in the rag repo.

ai: Replaced semantic-release with the pattern used by the
[rag repository](https://github.com/danielkryska/fintech-rag-for-financial-regulations-and-contracts):
the release workflow counts `feat` and `fix` commits, adds one minor per feat and one patch per
fix, resets the patch on a feat, skips docs/chore/test/ci releases, generates notes with
git-cliff, and publishes a tag and GitHub Release with `softprops/action-gh-release`. Nothing is
written back to the repository. Split the verification into a separate `ci` workflow. With one
feat and one fix since `v0.0.0`, the next release is v0.1.1.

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
| `c6847cc` | `fix(release): keep releases below 1.0.0 until a breaking change` |
| `28b6dd2` | `docs(process): correct the release record to 0.1.0` |
| `cfe1b96` | `chore(release): 0.1.0 [skip ci]` (superseded; release and tag removed) |
| this commit | `ci(release): generate releases like the rag pipeline` |
| this commit | `docs(process): record the 0.1.1 release rule` |

## Release

- Version baseline: lightweight tag `v0.0.0` on the license commit, with no GitHub release.
- Current release: `v0.1.1` — one feat (minor) and one fix (patch) since the baseline.
- Version rule, copied from the rag repository:
  - each `feat` adds one minor
  - each `fix` adds one patch
  - a feat resets the patch count
  - `docs`, `test`, `chore`, `ci`, and other types do not cut a release
- Notes: generated by git-cliff from `.github/cliff.toml`, grouped by scope and category.
- Publishing: `softprops/action-gh-release` creates the tag and GitHub Release.
- The repository is not modified: no `CHANGELOG.md`, no version bump, no release commit.
- Verification runs in the separate `ci` workflow on pull requests and `master`.

## Decisions

- The history is rebuilt from an orphan root so every commit, including the first, follows
  Conventional Commits; the license is preserved as `chore(license)`.
- Releases follow the rag repository's counting model, not semantic-release's highest-bump model.
- A release with one feat and one fix advances the minor and the patch: `0.1.1`.
- Docs and chores do not trigger releases; docs still appear in notes when another type cuts one.
- The repo keeps a static `0.0.0` package version; release identity lives in the tag.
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
