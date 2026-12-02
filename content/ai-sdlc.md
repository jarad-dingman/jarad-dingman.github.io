+++
title = "A starting point for an AI SDLC"
description = "Stages, rules, measurements and open decisions for teams working out how AI agents fit into building software."
+++

This is the practical half of [Nobody asked me to build a software factory](@/posts/kaizel.md). It's for anyone who has to decide how AI agents fit into the way their organization builds software.

It comes from one person, three weeks and a small number of tasks, so treat it as a first draft to argue with. Copy whatever is useful.

## The stages

What matters most here is the last column. If a person is going to sign something off, they need more to go on than an agent saying it's done.

<div class="wide-table">

| Stage | What comes out | Who signs off | What they should see |
| --- | --- | --- | --- |
| Ask | A request, in chat or as a ticket | A person writes it | |
| Right-size | A guess at how much process the job needs | An agent guesses, a person can overrule it | The guess, and the reason for it |
| Research and design | A spec | **A person, before anything is built** | The spec, including what is out of scope |
| Plan | The steps to build it | Automatic | |
| Build and verify | Code that has been checked against the spec | Agents, for three rounds at most, then a person | Results from checks that really ran |
| Ship | A draft pull request | Automatic | |
| Merge | A change on the main branch | **A person, every time** | The diff, the check results and the cost |

</div>

## The rules, and what enforces them

A rule enforced by access holds even when the agent is wrong. A rule enforced by a prompt is a request. Both are useful, but they're very different promises, so write down which one you're making.

<div class="wide-table">

| Rule | Enforce it with | How far to trust it |
| --- | --- | --- |
| Only a person can merge | Access: the agent's account isn't allowed to | High |
| Agents never hold credentials | A proxy that holds them and makes the call | High |
| Agents work somewhere disposable | Containers | High |
| Review loops stop after three rounds | The workflow, which then asks for a person | High |
| "The checks passed" means they ran | Running them again, outside the agent | High |
| Any agent can stop its stage and call a person | The workflow stops the stage, but the agent has to notice the problem | Medium |
| Agents stay inside the request | Prompts and hooks | Low, so review the size of the change |

</div>

## How much process a job needs

One heavy process for everything will get ignored. Small jobs should be able to skip research and design, and a person should always be able to overrule that in either direction.

These are the questions I'd use to decide what counts as small:

- Does it touch personal or sensitive data?
- Does it change who can access something?
- Does it affect more than one team or service?
- Would it be hard to undo?

If every answer is no, let it go straight to planning.

## What to measure

- **Cost per finished task**, and which model did each stage. Using the biggest model for everything is the easiest way to overspend.
- **How often a person sends work back**, and at which stage.
- **How often the review loop hits its limit.** If that's often, the specs are probably too vague.
- **How often work gets stopped**, and how many of those stops were worth it. Some silly ones are fine.
- **Erosion**, which is how the code holds up as agents keep building on their own work. [SlopCodeBench](https://www.scbench.ai/) is one way of measuring it.

## Decisions somebody has to make

A tool can't answer these, and neither can one engineer.

- **Data:** what may agents read, and what must never reach a model?
- **Accountability:** who owns a change that an agent wrote and a person approved?
- **Models:** which are approved, for what, and who reviews the list?
- **Access:** who decides which tools an agent gets?
- **Money:** who pays, and what happens when a team reaches its cap?
- **Exceptions:** who can skip a step, and where does that get written down?

## What I don't know yet

- **Evals are still hard.** My own test cases had bugs in them, and the models found them before I did.
- **Where the boundary is.** Sometimes a factory is the right tool, and sometimes it's quicker to open a coding agent on your own laptop. I'm still working out which is which.
- **How this holds up.** Three weeks isn't long enough to see what the code looks like after a year.
