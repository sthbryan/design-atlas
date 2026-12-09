---
title: designpull
description: Chrome extension that combines page screenshots with CSS extraction to write a DESIGN.md, using Gemini, OpenAI, Claude or local Ollama.
url: https://github.com/hasi98/designpull
type: browser-extension
formats: screenshot capture · CSS token extraction · DESIGN.md output · choice of vision provider
topics: [design-md, design-tokens]
verdict: useful
agent: []
pricing: free
licence: MIT, stated in the repository. Running it costs nothing beyond the model provider you choose, and local Ollama is free.
licence_class: open-source-permissive
reviewed: 2026-12-07
status: active
related: [brandmd, dembrandt, google-design-md]
---
[← Atlas](../site/home.md) · Topics: [design-md](../topics/design-md.md), [design-tokens](../topics/design-tokens.md)

# designpull

## What it is

designpull is an open-source Chrome extension that turns the page you are looking at into a DESIGN.md. It captures a screenshot and the CSS values, then asks a vision model to describe layout, brand voice and the visual intent that CSS alone misses. Keys stay in the browser, with Gemini, OpenAI, Claude or a local Ollama model as options.

## When to open it

- When you want a design file for the page in front of you, without leaving the browser.
- When CSS extraction alone is not enough and you want the visual intent described too.
- When a local model is required and no data may leave the machine.

## Most useful

- The combination of screenshot and CSS, which catches both values and intent.
- Provider choice, including a local option for sensitive work.
- No backend: the extension talks to the provider from the browser.

## Using it with agents

No agent channel was documented at review; the output is a Markdown file meant to be handed to an agent that reads DESIGN.md. Treat the generated file as a draft.

## Watch out for

- Model output can describe what it thinks it sees, including things the page does not do.
- A single page is not a system: states, error screens and dark mode are missing.
- Keys stored in a browser extension are a risk on a shared machine.

## Reusable ideas

- Pair measurement with description, because numbers alone do not explain intent.
- Offer a local model when the source cannot be sent to a provider.

## Related

[brandmd](brandmd.md), [Dembrandt](dembrandt.md), [Google DESIGN.md](google-design-md.md)
