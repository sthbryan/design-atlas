---
title: Remotion Agent Skills
description: Official agent skills for Remotion video projects, covering creation, markup, maps, captions, rendering and upgrades.
url: https://github.com/remotion-dev/skills
type: agent-skill-collection
formats: Agent skill collection · 14 skills · installable with skills CLI, Remotion CLI or GitHub CLI
topics: [agent-skills, motion]
verdict: useful
agent: [skill]
pricing: free
licence: Free to install. The repository had no licence file at review and GitHub reports none. The Remotion framework itself uses the source-available Remotion License, free for individuals and teams up to three people.
licence_class: not-stated
reviewed: 2026-12-15
status: active
related: [remotion, emil-kowalski-skills, ui-skills]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [motion](../topics/motion.md)

# Remotion Agent Skills

## What it is

The official set of agent skills maintained by Remotion, the React framework for making videos. The repository held 14 skills at review, versioned 4.0.550 to match the current Remotion release, with about 9.4k GitHub stars and a last push on 14 December 2026. A sync script generates the README from the skills themselves.

The set includes an umbrella `remotion-best-practices` skill plus focused ones: `remotion-create` for a project or composition, `remotion-markup` for React video code, `remotion-studio`, `remotion-render`, `remotion-maps`, `remotion-elements`, `remotion-captions`, `remotion-saas`, `remotion-interactivity`, `remotion-docs`, `remotion-license`, `remotion-upgrade` and `remotion-multimedia`.

## When to open it

- When an agent builds or edits a Remotion project and needs current API rules instead of old training memory.
- When you make map animations, captioned videos, Studio-editable components or Mediabunny media code.
- When you need an agent to look up Remotion documentation or licence facts before answering.
- When you upgrade Remotion and want the agent to update the framework and the skills together.

## Most useful

- **`remotion-best-practices`** collects the others for people who do not know which skill to pick.
- **`remotion-markup`** covers compositions, animation, layout, typography, media elements, effects, audio, fonts and timing.
- **`remotion-docs`** searches the Remotion documentation and fetches pages as Markdown for API lookups.
- **`remotion-render`** renders a video or still, or exports an editable OpenTimelineIO timeline.
- **`remotion-elements`** finds and installs reusable video components from Element libraries.
- **`remotion-upgrade`** handles Remotion packages, compatible Mediabunny packages and installed Remotion skills in one pass.

## Using it with agents

Inside a Remotion project, run `npx remotion skills add`. Without Remotion installed, use `npx skills add remotion-dev/skills`, or `gh skill install remotion-dev/skills`. New projects from `create-video` offer the skills and accept `--skills` to add all of them without a prompt. Supported agents listed by the README include Claude Code, Codex, Grok Build, Kimi Code and OpenCode, through the skills CLI. The Remotion docs have a dedicated page at remotion.dev/docs/agents/skills.

## Watch out for

- The repository has no licence file at review. The skills are free to install, but Remotion's own licence still governs the framework, including its company headcount rules for commercial use.
- The skills track Remotion 4.x and are versioned with it. Re-run the upgrade skill after a framework update so code examples stay valid.
- There are 14 skills and some overlap. Start with the umbrella skill and add a focused one when the task calls for it.
- The package is private and not published to npm. Install it through one of the CLIs.
- The `remotion-license` skill points to Remotion's licence MCP server for purchases and project management. That server is not part of this repository.

## Reusable ideas

- Publish an umbrella skill that routes to narrow skills, so an agent has one default entry point.
- Give the agent a docs-lookup skill instead of trusting model memory for API details.
- Version skills with the framework and ship an upgrade skill for both.
- Put a short example prompt under each skill in the README so people can try it in one line.

## Related

[Remotion](remotion.md), [Emil Kowalski's skills](emil-kowalski-skills.md), [UI Skills](ui-skills.md)
