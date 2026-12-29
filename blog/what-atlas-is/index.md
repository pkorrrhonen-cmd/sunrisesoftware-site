---
title: "What Atlas is, and why I had to build it"
description: "Atlas is the control plane of my software projects. I built it after I learned what AI coding agents do when they do not know how the product was meant to be built."
author: "Petri Korhonen"
published: 2026-12-29
canonical: https://sunrisesoftware.app/blog/what-atlas-is/
---

# What Atlas is, and why I had to build it

Atlas is the control plane of my software projects. I built it after I learned what AI coding agents do when they do not know how the product was meant to be built.

**In short.** Atlas is a control plane and knowledge graph for my software projects: one place that holds every system, its architecture decisions, its plan and its status. AI agents from different model families read it and write to it. I built it because agents forget between sessions and I did not find a ready tool for this.

## It started with agents that forget

Back in the day, when I first started to learn agentic coding, I soon realized that the agents lack memory between sessions. A session is one working run of a coding agent, and every new one started from zero.

Then I built a way to keep all things together between sessions. I called it a SEED: a project brief that travelled with the project, with a changelog and the data packages the agent needed. With it things were going fine.

## Then I lost an app

Then we decided to fix the backend of HomeTeam, one of my own apps. It was running on Cloudflare, and it had an architecture mistake from the very beginning. The agent did not know what we were supposed to do, or how. It did not tell me that. It suggested fixes, and they sounded believable. We made them, the whole backend broke, and in the end I lost everything the app could do. The second version was made to work without a real login system, because the app was only for my own family. It went wrong in every possible way.

Another product of mine had a different problem. The code was one big block and the architecture was missing, so every session added its own ideas and shortcuts. The result was OK, but the structure did not hold together.

After some time I did notice what was behind both. If we do not keep track of how the product is designed and how the architecture was decided, the coding agent does not really know what we should be doing. This leads to errors and to drift from the original plan.

## Where can I see my own decisions?

In spring 2026 I had more projects and they were bigger, and I had to look for better structures all the time. Claude Code itself was an improvement for these structural challenges, and GitHub takes care of version handling and code storage.

But I had no solution for the things I had in mind. Where can I see my designs, architecture, decisions and the full plan, and how do I connect different LLM families into the same project? I did not find a ready-made tool for this kind of use, so I had to build my own platform.

I named it Atlas, after the book of maps. It is the base of my work, and all knowledge and information goes through it. It is a library, but also a platform to design and decide, share and cooperate.

## What Atlas is today

In the field's words Atlas is a control plane. The code is written elsewhere, by coding agents, and it lives in GitHub. Atlas holds what the work is steered by. Every project has its design, its architecture decisions, its plan and its status there. An agent reads them when a session starts and leaves a handoff report when the session ends.

**Good to know.** What Atlas holds on 29 Dec 2026:

- a model of every system, with its modules, connections and architecture decision records (ADRs)
- a decision log: every decision with its options, the choice and the reason, and later its outcome
- decision rooms, explained below
- an artifact store: versioned documents that sessions and partners hand to each other
- a task register, where an independent checker from another model family closes a task or sends it back
- a tamper-evident log of the decisions, with receipts and external timestamps
- team workspaces for partners, and Atlas Connect, the phone app

It has been growing month by month, and the current state is already impressive, if you ask me. The decision log and the new features have made my work more structural and controlled.

I like it when everything is in my own hands. When you work with LLMs, you need tools to guide, handle and limit them. Then the production quality can be taken to another level, and I do feel that my agents are smarter than they could be otherwise. It comes from the knowledge they can gather, share and fetch. This way they do not have to fill the gaps as often, and that reduces the most dangerous phenomenon, which is hallucination.

## One model is too sure of itself

The models are often too sure of themselves. The best cure I have found is another model that is just as sure and just as capable. So the work of one model family is checked by another.

For decisions I built decision rooms. A decision room is a structured debate between AI models from different model families. They get the facts and the options, but not the choice I have already made. Each one gives a sealed first vote before it sees the other's, they argue in rounds, and judge models score the arguments. Later the result is checked against what actually happened.

A decision room does not decide for me. When it disagrees, the decision comes back to me with the reasons, and I decide again.

## Working with other people

Atlas has been tested in hackathons and in teamwork. My decisions went through decision rooms on the first evening of Since AI 2026 in Turku, where I built alone. The work, Silent context, was third of fifteen in Elisa's challenge.

At the CASSINI Hackathon in Espoo we were a team of four, and two of us wrote the code. We both had our own coding agent on our own machine, and the sessions told each other where they were through Atlas. GridGuard took second place in Finland, and of the teams on Fingrid's challenge ours was placed first.

## The things you do not see

Modern agents already hallucinate less than a few years back, and they can tell you when they do not know something. But the things which are dangerous are the ones you don't see at all. The reasoning and the decisions which are not visible in the work.

When a session ends and an independent checker or an orchestrator checks that everything has been done as the spec says, those drifting parts should become visible. The whole system is built to keep this behaviour in control. In December I learned that it does not do that well enough yet.

I had a bad day. The work did not move, and in several sessions I had to correct wrong facts in the end reports, one session at a time. I read sentences like "I decided to do it this way" and "I did this without asking you". I cannot read hundreds of thousands of lines. The work has to be reliable without me reading every word.

One part of the reports was already good: the list of what was not measured. The next session can start from exactly that list.

So at the moment I am building a verification layer into Atlas. The evidence will come from the machine and not from the agent that did the work: a commit, a CI result, a test result, written down by a local runner, a program on my own machine. The agent can only point to it. Next comes a nightly audit, where a model from another model family goes through the day's sessions from the evidence and the diff, not from the reports. Its morning report will be the first thing I read when I start to work.

## What this does not show

This is one person's system. I have not compared it with the same work done without it.

That my agents are smarter with Atlas is what I feel. I do not have a number for it yet.

The way a question is written for a decision room pushes the result.

The verification layer is not finished while I am writing this.

## Where this is going

This last year, since I founded my own company, has been so full of new experiments and experiences that it feels like five years. It has been a search for this structure, so that the work can be done at this level. HomeTeam has been built again from zero. The other product is in its third update round, and its structure is in a different class.

This takes understanding, and the stamina to go deep into the core problems of the work and into the science around them. Every two or three weeks I go through the new research on language models, and I keep developing new things. I run experiments on Somnus, my local AI server, and I train language models. What I have told here about Atlas is only a small part of my work. I will open the other subjects in later texts.

I think Atlas is growing into a platform, and that this is the future way to work: a place that does not depend on time or location, where partners can join and where systems and structures are kept up.

The era of agentic coding is at its beginning. These logs, multi-model decisions, judge models and hybrid LLM pipelines will be the base that future coding stands on. If we do not build these foundations first, it might get wild. The structures give agents a possibility to show what they are capable of. Without them the agents drift into the zone of imagination. With code, that is not the way we like to build things.

**In numbers**

- More than 2,300: Documents in Atlas's artifact store on 29 Dec 2026.
- 442 and 236: Decisions that a decision room confirmed, and decisions where it disagreed, by 29 Dec 2026.

Source: Atlas's own records, read on 29 Dec 2026.

## The deep version

- [Why I Built Atlas](https://sf3d.fi/blog/why-i-built-atlas): Atlas in one minute, as a video with its evidence.
- [Decision Rooms in a Minute](https://sf3d.fi/blog/decision-rooms-in-a-minute): One decision room in one minute, with its evidence.
- [The Room That Disagreed With Me](https://sf3d.fi/blog/the-room-that-disagreed): One decision room in full, with its arithmetic and its record.

## Sources

- Nygard, Documenting Architecture Decisions, 2011.
- Du, Li, Torralba, Tenenbaum and Mordatch, Improving Factuality and Reasoning in Language Models through Multiagent Debate, 2023. arXiv:2305.14325.
- Verga and others, Replacing Judges with Juries: Evaluating LLM Generations with a Panel of Diverse Models, 2024. arXiv:2404.18796.
- Arike, Donoway, Bartsch and Hobbhahn, Evaluating Goal Drift in Language Model Agents, 2025. arXiv:2505.02709.

## Written by

[Petri Korhonen](https://sunrisesoftware.app/), Full-stack AI Developer. I build AI systems end to end and lead the work around them: people, agents and decisions in one place.
