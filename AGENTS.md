# Agents

The available agents and commands. Contracts live in [.claude/agents/](.claude/agents/) and
[.claude/commands/](.claude/commands/).

## Agents

| Agent | Work |
| --- | --- |
| `flow-router` | Flow state and the next implementation step. |
| `infra-dev` | Terraform, AWS/MiniStack, Docker Compose, CI, Makefile. |
| `backend-dev` | Python backend, contracts, workers, evaluation, tests. |
| `frontend-dev` | React + TypeScript UI. |
| `docs-writer` | Scope docs, runbooks, README, requirement evidence. |
| `reviewer` | Implementation review and gates. |
| `adr-reviewer` | Read-only ADR and architecture-document review. |
| `c4-reviewer` | Read-only C4 drawing review. |
| `architect-aws` | AWS advice and C4 Level 3 drawings. |
| `architect-azure` | Azure advice and C4 Level 3 drawings. |
| `architect-k8s` | Kubernetes advice and C4 Level 3 drawings. |

## Commands

| Command | Work |
| --- | --- |
| `/implement` | One chunk, routed step by step, ending with a conversation wrap-up. |
| `/create-adr` | Create an ADR with the `adr-reviewer` loop. |
| `/create-c4` | Create a C4 drawing with the `c4-reviewer` loop. |
| `/update-docs` | Reconcile committed Markdown to one latest decision per topic. |
| `/documentation` | Mechanical ADR/C4 index and consistency checks. |

## Conversations

Every `/implement` run ends by wrapping the conversation up into
[conversations/](conversations/), one file per run.
