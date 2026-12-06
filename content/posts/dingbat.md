+++
title = "Building Dingbat"
date = 2026-12-06
description = "A Muse-like assistant for two people, on a local model, with only the integrations we use."
[taxonomies]
tags = ["dingbat", "agents", "local-models"]
+++

{{ <note say="Work in progress — this is a first draft and the details will change." /> }}

**Dingbat is a private assistant for my wife and me.** It's my own take on Meta's Muse, built to run on hardware I own, with only the integrations we actually use. It is not a chatbot, and it is not a general-purpose agent: it's an assistant for two people, with a memory, a to-do list, a grocery list and a morning brief. 
{{ <todo say="What the morning brief actually says today — it's a feature on the list, but the details are still to come." /> }}

## The model

It runs on **inkling-2-mini**: 26B parameters with about 5B active per token, served through Ollama on my Mac. Nothing goes to a cloud model. I plan to move it to a Ryzen AI Max+ 395 box with 128 GB of memory later, so bigger models fit, but today it's the Mac.

## How it's built

Dingbat is in Go, with SQLite for everything: tickets, messages, memories, to-dos and jobs. Discord is the main way in — DMs, threads and voice notes, with voice notes transcribed locally with Whisper. On top of that there's a web UI in React with Affect UI components: an inbox of tickets, approvals, memory, scheduled jobs, to-dos and ideas, and a trace view of each run, step by step.

Every request becomes a **ticket** with its full history, so I can see what it did and why. {{ <note say="The trace view is the part I like most: a run is a thing you can open and read, not a black box." /> }}

## Only the integrations I need

- **Web search and page fetching**, through DuckDuckGo.
- **GitHub**, through its own GitHub App. It clones repos into a Docker sandbox with no network access and no credentials, works there, and opens pull requests. It never merges: I do. This post is the first real test of that. {{ <note say="The sandbox is the whole point. A coding agent with network and credentials is a loaded gun." /> }}
- **Google Calendar, Gmail and Drive**: next on the list.
- **Raspberry Pis around the house**, over Tailscale, for host checks. {{ <todo say="Which Pis, and what checks run on them — not written down yet." /> }}

## Guardrails

- Only two Discord accounts can use it.
- Anything that changes the outside world — sending email, opening a PR — waits for an Approve button.
- Email and web pages are treated as untrusted input.
- Each person's data is private by default, and **secrets never reach the model**.

## Household features

- A shared grocery list. Ask "what's on the grocery list?" in Discord and it posts a checklist you tick off at the store.
- To-dos and an idea log I fill by just talking: "remind me Friday to…", "as an idea, we should…".
- Memories it keeps across conversations, sorted by category.
- A morning brief.

## How it was made

I built it over a couple of days with Claude Code as my pair. Then I had Dingbat write this post about itself, in a sandbox, as a PR for me to review. {{ <note say="If you're reading this, the review is yours." /> }}
