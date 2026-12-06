+++
title = "Building Dingbat"
date = 2026-12-06
description = "A Muse-like assistant for two people, on a local model, with only the integrations we use."
[taxonomies]
tags = ["dingbat", "agents", "local-models"]
+++

{{ <note say="This is a first draft, so the details will change." /> }}

**Dingbat is a private assistant for my wife and me.** It's my own take on Meta's Muse, except it runs on hardware I own and only has the integrations we actually use. It isn't meant to be a chatbot or some general-purpose agent, just an assistant for the two of us that remembers things and keeps our to-dos, our grocery list and a morning brief.
{{ <todo say="What the morning brief actually says today. It's a feature on the list, but the details are still to come." /> }}

## The model

It runs on **inkling-2-mini**, which is 26B parameters with about 5B active per token, served through Ollama on my Mac, so nothing goes to a cloud model. Later on I plan to move it to a Ryzen AI Max+ 395 box with 128 GB of memory so bigger models fit, but for now it's the Mac.

## How it's built

Dingbat is written in Go, and SQLite holds everything: tickets, messages, memories, to-dos and jobs. Discord is the main way in, through DMs, threads and voice notes, and the voice notes get transcribed locally with Whisper.

There's also a web UI in React with Affect UI components. It has an inbox of tickets, approvals, memory, scheduled jobs, to-dos and ideas, plus a trace view that walks through each run step by step.

Every request becomes a **ticket** with its full history, so I can always go back and see what it did and why. {{ <note say="The trace view is my favorite part. I can open a run and read it instead of guessing." /> }}

## Only the integrations I need

- **Web search and page fetching**, through DuckDuckGo.
- **GitHub**, through its own GitHub App. It clones repos into a Docker sandbox with no network access and no credentials, works there, and opens pull requests. It never merges, I do, and this post is the first real test of that.
- **Google Calendar, Gmail and Drive**, which are next on the list.
- **Raspberry Pis around the house**, over Tailscale, for host checks. {{ <todo say="Which Pis, and what checks run on them, not written down yet." /> }}

## Guardrails

Only two Discord accounts can use it, ours. Anything that changes the outside world, like sending an email or opening a PR, waits behind an Approve button. Email and web pages are treated as untrusted input, each person's data is private by default, and **secrets never reach the model**.

## Household features

There's a shared grocery list, so you can ask "what's on the grocery list?" in Discord and it posts a checklist you tick off at the store. I fill the to-dos and an idea log just by talking to it, with things like "remind me Friday to…" or "as an idea, we should…". It also keeps memories across conversations, sorted by category, and then there's the morning brief.

## How it was made

I built it over a couple of days with Claude Code as my pair, and then had Dingbat write this post about itself, in its sandbox, as a PR for me to review.
