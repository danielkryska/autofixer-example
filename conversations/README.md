# Conversations

Each `/implement` run wraps itself up here as `YYYY-MM-DD-HHMM-<chunk>.md`, one file per run.

The file is a turn dump: `user:` lines carry the prompts, `ai:` lines carry the actions taken, and
consecutive actions by the same actor are aggregated into one turn. It also records the chunk and
branch, the pull-request link, each step's commit and handoff, the review verdict, gate results,
decisions and their reasons, open items, and what the next chunk needs — a record to resume from,
never a raw transcript of tool output.
