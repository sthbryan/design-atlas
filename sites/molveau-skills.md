---
title: Molveau Skills
description: Review a generic interface with a source scanner, a direction exercise and separate checks for contrast, motion and copy.
url: https://www.molveau.ca/skills
type: agent-skill-collection
formats: agent skills · Node scripts · MCP server
topics: [agent-skills, ux-patterns, motion]
verdict: useful
agent: [skill, cli, mcp, llms-txt]
pricing: free
licence: Free at review. Molveau's original code is MIT. The anti-slop playbook includes material adapted from unslop under CC BY 4.0. Keep upstream notices and credits.
licence_class: mixed
reviewed: 2026-12-15
status: active
related: [antislop-ui, impeccable, taste-skill]
---
[← Atlas](../site/home.md) · Topics: [agent-skills](../topics/agent-skills.md), [ux-patterns](../topics/ux-patterns.md), [motion](../topics/motion.md)

# Molveau Skills

## What it is

A Montréal studio's toolkit for diagnosing generated-looking UI. The [anti-slop skill](https://github.com/molveau/skills/tree/HEAD/skills/anti-slop) combines design direction with a local detector. Other skills cover interaction, writing and typography.

## When to open it

Use it when several sections repeat the same visual device despite serving different jobs. A status badge on a record might carry urgent information while the same badge above every heading tells a reader very little.

## Most useful

Compare a screen before and after one change. Use the detector to locate repeated patterns, then inspect whether the real content becomes easier to distinguish when you remove one.

## Using it with agents

The standalone skill includes `scripts/detect-tells.mjs`. Its JSON output can narrow a review to a few files. The optional MCP server exposes `detect_tells` and `check_contrast`. The studio's [agent index](https://www.molveau.ca/llms.txt) links to the source.

## Watch out for

A scanner cannot see why the designer used a particular font. Review each match in context. Check the [terms](https://github.com/molveau/skills/blob/HEAD/TERMS.md) and [upstream credits](https://github.com/molveau/skills/blob/HEAD/skills/anti-slop/references/vendor/README.md) before adapting the playbook.

## Reusable ideas

Keep a small record of which patterns were intentional and why. On the next pass, focus on newly introduced matches and any prior exception whose context changed.

## Related

[antislop-ui](antislop-ui.md), [Impeccable](impeccable.md), [Taste Skill](taste-skill.md)
