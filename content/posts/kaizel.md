+++
title = "Nobody asked me to build a software factory"
date = 2026-12-02
description = "Why I started Kaizel anyway, how it works, and what broke along the way."

[taxonomies]
tags = ["kaizel", "agents"]

# ---- Diagram: the factory map ----
# Change any wording here. The arrows belong to the positions, so keep these eleven
# in this order. To move or add a stage, edit factory_map in templates/diagrams.html.
#   who   "Agent" or "Person". Person stages are outlined in the accent color.

[[extra.line]]
name = "Ask"
who = "Person"
note = "In chat, or as a Jira ticket"

[[extra.line]]
name = "Triage"
who = "Agent"
note = "Picks up the request"

[[extra.line]]
name = "Right-size"
who = "Agent"
note = "Guesses if it needs research and design"

[[extra.line]]
name = "Research"
who = "Agent"
note = "Reads up before touching anything"

[[extra.line]]
name = "Design"
who = "Agent"
note = "Decides how it should work"

[[extra.line]]
name = "Design check"
who = "Person"
note = "No building until someone approves"

[[extra.line]]
name = "Plan"
who = "Agent"
note = "Breaks it into steps"

[[extra.line]]
name = "Build"
who = "Agent"
note = "Writes the code"

[[extra.line]]
name = "Verify"
who = "Agent"
note = "Can send it back, three rounds at most"

[[extra.line]]
name = "Ship"
who = "Agent"
note = "Opens a draft pull request"

[[extra.line]]
name = "Merge"
who = "Person"
note = "Someone checks the result, then clicks"

# ---- Diagram: the timeline ----
# One block per event, oldest first.
#   lane   "org" goes on the left, "me" on the right

[[extra.timeline]]
when = "February 2026"
lane = "me"
what = "My team starts on MCP"

[[extra.timeline]]
when = "May 2026"
lane = "me"
what = "I start asking for remote agents"

[[extra.timeline]]
when = "Ever since"
lane = "org"
what = "The voices get louder"

[[extra.timeline]]
when = "November 2026"
lane = "me"
what = "I start building, unasked"

# ---- Diagram: the agents beside the line ----
#   urgent   true outlines it in the accent color

[[extra.crew]]
name = "Optimizer"
when = "After a few runs"
what = "Looks back over them for things to improve"

[[extra.crew]]
name = "Medic"
when = "When something is off"
what = "Detects the issue and offers remediations"

[[extra.crew]]
name = "Andon cord"
when = "Any agent, any time"
what = "Stops the stage and calls a person over"
urgent = true

# ---- Incident cards: What broke ----
# One block per card. **bold**, `code` and links work in here.

[[extra.incidents]]
title = "My answer key"
happened = '''I wanted to know if a cheaper model could do the code reviewer's job, so I built a set of small test repos. Some had a planted bug, and others were clean but full of code that looks wrong and isn't. The models flagged problems in two of the clean ones, and I marked them wrong.'''
cause = '''I read the code again. One had a cache handing out shared mutable objects and the other would crash on fractional amounts, so **the models were right and my answer key had bugs in it.**'''
changed = '''I fixed the test cases and left the grader alone. A model that disagrees with your answer key deserves a second look.'''

[[extra.incidents]]
title = "A runner"
happened = '''The workflow showed that a runner had exploded dramatically.'''
cause = '''One agent ran a badly formatted `rm` command to clean up a worktree.'''
changed = '''Nothing, really. Everything is containerized, so it did no damage beyond the runner.'''

[[extra.incidents]]
title = "A find and replace"
happened = '''Nothing failed, until a real call to the model did.'''
cause = '''A rename pass had swapped a word across the whole codebase and quietly turned the API path, `/v1/messages`, into nonsense.'''
changed = '''The fix was one line, and it came with a test that walks the source and fails if any API address loses its version. Every bug gets a guard test like that now.'''

[[extra.incidents]]
title = "A blank page"
happened = '''One page went completely blank.'''
cause = '''The installed UI was older than the server, and had never heard of a new kind of data.'''
changed = '''Both now report their build, and the app shows a banner when they disagree. One crashing page also no longer takes the others down with it.'''

[[extra.incidents]]
title = "My disk"
happened = '''By the time I checked, I had 110 Docker images, taking up about 94 GB.'''
cause = '''Each task builds an image, and the image changes whenever Kaizel does.'''
changed = '''Kaizel now cleans up after itself after each build and once a day, and it never touches anything a container is still using.'''
+++

**Nobody asked me to build a software factory.** I just could see my org moving that way, and so I started to create my own.

A software factory, if you've been spared the pitch, is an assembly line for code. You put a vague sentence in one end, a row of AI agents pass it along and congratulate each other, and software falls out of the other.

The _factory pro max++_ is the "dark factory", so called because nobody needs to "turn the lights on." Nobody writes the code, nobody reads the code, and someone with a podcast, and some sort of financial incentive, explains why this is good news. Essentially <u>cyberpsychosis</u>. {{ <note say="**“Everyone will be able to write code”**... just really poorly." /> }}

In case my tone hasn't made it obvious, I was skeptical from the beginning. Then the tech and AI bros went ahead with their dark factories, which failed about as quickly as they'd been announced, and that's what warmed me up to the idea, or at least the original idea.

> The assembly line was never the idiotic part. **The idiotic part was pretending the factory could replicate care and skill.**

So I built one with the lights on. It's called **Kaizel**. You give it a piece of work, people approve it at the points that matter, and a draft pull request comes out the other end. I wanted a version I could trust at work: every step visible, every cost counted, and no way for an agent to act for me. Most of the interesting work turned out to be in the guardrails. 

{{ <two_factories /> }}

## Why I started anyway

My team started the org's work with [MCP](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro), the protocol that lets AI models use other tools, because we were the ones who saw its potential first. That was ten months ago.

Since then I've presented on it twice at the university's tech summit, once at an engineering all-hands, and in more small groups than I can count. In December I'm running an AI literacy training on it for all of engineering. <u>Suffice to say, I'm the go-to person for it.</u>

That has kept us heavily involved in the org's AI maturity, which is still a work in progress, and it gave me a good view of what people wanted next: remote agents, the kind that keep working when your laptop is closed. {{ <note say="I have a coworker who 3D-printed little Claude clips that keep your laptop open just enough that it won't go to sleep." /> }}

I started asking for remote agents seven months ago. The voices have only gotten louder since, which is what people tend to say right before they build a software factory.

Three weeks ago I started building mine. It was late nights until 3 am and zombified the next day, but I was learning so much and so rapidly that I couldn't stop.

I wasn't trying to be first to market, and I had no plans to force Kaizel on anyone. Whatever the university ends up needing, I wanted to be **a voice of reason** in the room, with some experience to back it up. Building one seemed like the surest way to find out where it breaks.

{{ <timeline events={page.extra.timeline} left="The org" right="Me" caption="Who moved first" /> }}

## The name

Kaizen is the Japanese word for improvement, and factories use it to mean getting a little better all the time. Kaisel is the wyvern from *Solo Leveling*. Put them together and you get a factory with what I think is a clever name.

{{ <kaizel_name /> }}

## How it works

The lights are on in three places. The first is the front door: a person asks for something, either in chat or through Jira, where a triage agent picks it up. Then comes right-sizing, where triage takes its best guess at whether the job needs research and design at all. A person can always overrule it. {{ <note say="Fixing a typo does not call for a design phase, however much an agent would enjoy one." /> }}

{{ <factory_map steps={page.extra.line} skip="Small jobs go straight through" again="Three rounds at most" caption="From ask to merge" /> }}

If a job does need a design, **a person has to approve it before anything gets built**. After that, the builder and the verifier go back and forth, for three rounds at most. Then a person checks the result before it gets merged.

Each stage is set to either "You approve" or "Automatic", and a few are locked to "Always you", which no setting can change.

## Beside the line

This is where the kaizen part comes in. Two more agents work beside the line, an optimizer and a medic, and both of them only make suggestions, so deciding what to do about those is still up to a person.

{{ <crew members={page.extra.crew} caption="Not on the line, but watching it" /> }}

The andon cord is borrowed from real car factories, where anyone on the line can pull it when they spot a problem. In Kaizel, any agent can pull it, and **all work at that stage stops**. {{ <note say="The dark factory crowd seems to have skipped that part of the tour." /> }}

One agent noticed that a repo had sensitive data in it and pulled the cord to make sure I was aware. Luckily it was on my local while I was testing, so it wasn't an issue, but it showed that the feature worked.

The rules for when to pull it are pretty liberal, and some of the pulls might have been silly, but I would rather that than have it skip something important. It's a balancing game for sure.

## Agents propose, I click

The first rule I wrote down was that **an agent never acts for me**. It can't approve its own commands, pass its own gates or merge its own pull request. It opens a draft, and I decide what happens next.

The first thing enforcing that is credentials and access. The second is the prompt and hook guards, which are rudimentary now but constantly improving.

This is also where the MCP work paid off. I took what I had learned and built a robust MCP proxy, so credentials can be set without ever being shared with the individual agents, and I couldn't have done that without all the MCP work that came before it.

All of this makes it slower, which is the point, because when an agent gets something wrong I've wasted a run and not broken main. It's also why I could put Kaizel in front of people who care about governance.

## Rules of engagement

Early on, I asked Kaizel to build an endpoint in a sample repo and it went off the rails, building WAY more than was defined in the spec. The endpoint was only like 15 lines, but it set off to "fix" other things and ended with a PR that was about 1,180 lines total.

That made me realize how much the instructions in an agent's system prompt really matter, and that setting **limits on the engagement** (verbiage I borrowed from pen testing) is important.

Then there were the bugs I had purposefully introduced, which it did find. Watching an agent try to reason about why I wouldn't want it to immediately fix one, and instead just "raise" the issue, was fun. It also meant I needed to improve the setup even further, or else it would cycle seemingly forever.

### Three rounds, then a person

The verifier works from the spec that the designer created, and it and the builder are only allowed to go back and forth 3 times before it stops and asks for a human. I saw one set of agents get into a disagreement and they looped 18 times before I caught it. They got really petty with one another, which was a hoot, but also a huge waste.

{{ <versus before="18" before_note="Rounds before I caught them" after="3" after_note="Rounds they get now" /> }}

## What it costs

Every model call goes into a ledger with its tokens and its price, so I don't have to guess. So far, taking a real task from ask to draft pull request has cost **between $0.15 and $0.58**. {{ <note say="That's less than a coffee, and coffee has never opened a pull request for me." /> }}

Here's the average cost of one agent session:

| Model  | Average per session |
| ------ | ------------------- |
| Opus   | $0.10               |
| Sonnet | $0.026              |
| Haiku  | $0.003              |

People are MASSIVELY overspending by having Opus do everything. You can prefix every ask with "use a swarm of Sonnet subagents to do X", but that's cumbersome. What isn't cumbersome is when that happens naturally because the factory flow enforces it. Haiku can handle the routine stages, so the expensive models only go where judgement matters, like design and review.

With spending caps on top, I expect personal use to land somewhere between $5 and $20 a month, but that's an estimate from a small number of tasks and not a measured month.

## Managing the builders

I built much of Kaizel the way Kaizel works, with several AI builders that each got their own git worktree, their own branch and a narrow brief, and I merged the results myself. A few rules came out of that.

### Trust the gate, not the builder

Nothing gets committed unless `just verify` passes, which runs the formatting, the frontend build, the tests and a set of UI rules. Builders sometimes told me it had passed when it hadn't, so I rerun it myself before every merge.

It feels a lot like being told "you are absolutely right, I didn't verify the gates passed", which is a lot like a two-year-old lying about eating cake with the evidence all over their face, hands and several nearby walls.

### Make the rules testable

"Keep the UI consistent" is just a wish, but "screens import only from one component library of at most 30 parts" is something a test can actually check, so that's how the UI rules are written.

### Write the decisions down

Every judgement call gets a short record with the context, the decision, the consequences and any links, and there are close to 60 of them now. Agents write them as Proposed, and only I can move one to Accepted.

It felt like overhead at first, but it turned out to be the most useful part of working with agents. When a builder makes a choice I'd have made differently, I find it in one place with its reasoning, and not in a diff three weeks later.

## What broke

{{ <incidents items={page.extra.incidents} /> }}

## What I changed my mind about

Three weeks ago I believed that Opus and Sonnet were the only models really worth using, and that it takes a lot to "massage" Haiku into being usable. I'm more aware of what it can do now, and I'm okay with it handling certain scales of tasks.

I also believed it would take exorbitant effort to keep software quality high. It turns out tons of work is going into things like evals and measuring "erosion", which is what happens to code as agents keep building on top of their own work, and that has dramatically improved things. [SlopCodeBench](https://www.scbench.ai/) is a good one to look at.

That said, evals are still hard and erosion is real. I think the industry is starting to self-correct, honestly.

## What's next

- **An assistant for small errands.** "Check this dashboard", or "use this new tool for one job". It would remember my session and nothing else.
- **Harder tests for the reviewer**, so I can rank models instead of just passing them.
- **A cheap personal version**, so I can run it on my own projects without an enterprise budget.

## If nobody has asked you either

If you can see the same thing coming where you work, this is what I'd pass on:

- **Dark factories are foolish.** Keep people in the building.
- **Not every step needs a human review, though.** Save people for the steps that matter.
- **Adversarial reviews from agents are good,** and reviews from multiple model families are even better.

If you're helping write the rules, I put together [a starting point for an AI SDLC](@/ai-sdlc.md) with the stages, what enforces each rule, and the decisions somebody has to make.

And whatever you do, cap the number of rounds.
