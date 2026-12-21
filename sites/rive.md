---
title: Rive
description: Agent-native 2D and 3D engine with an RML-based CLI, MIT runtimes and a paid editor; free exports play a splash screen.
url: https://rive.app
type: tool
formats: tool · animation editor · runtimes · CLI
topics: [motion, assets, agents-and-prompts]
verdict: very-useful
agent: [llms-txt, cli]
pricing: freemium
licence: "Free plan ($0; unlimited local builds, 50 publishes or pushes per month, free exports play a splash screen); Cadet $9/seat/month (up to 3 seats), Voyager $32/seat/month (up to 25 seats, 5,000 CLI publishes/month per seat), Enterprise $120/seat/month; closed commercial editor and CLI; official runtimes MIT; Marketplace files CC BY"
licence_class: mixed
reviewed: 2026-12-21
status: active
related: [lottiefiles, theatrejs, animated-icons, useanimations]
---
[← Atlas](../site/home.md) · Topics: [motion](../topics/motion.md), [assets](../topics/assets.md), [agents-and-prompts](../topics/agents-and-prompts.md)

# Rive

## What it is

Rive is an agent-native 2D and 3D engine for games, apps and interactive UI. Art, motion and logic live in compact `.riv` files, built either with the Rive CLI from Rive Markup Language (RML) text or in the Rive Editor (browser or desktop), where you design, rig and animate, then wire behaviour with state machines, data binding to view models, Luau scripts and WGSL shaders. The open-source runtimes play `.riv` files natively on the web, iOS, Android, Flutter, React Native, C++, Unity, Unreal, Defold and inside Framer, Webflow and Wix Studio, all drawing through the Rive Renderer, a GPU vector engine. The site names Spotify Wrapped and Duolingo among its users. The web runtimes are busy packages: `@rive-app/canvas` and `@rive-app/react-canvas` each had around a million weekly npm downloads at review.

## When to open it

- For animated UI that has to respond to input or data: toggles, onboarding characters, game HUDs, and dashboards whose numbers are bound to the animation.
- When one asset has to play in several native apps and on the web from a single source.
- When Lottie's non-interactive, After Effects-first workflow is holding a team back.

## Most useful

- **State machines**: states, transitions and conditions built in the editor, so developers set inputs instead of scripting timelines.
- **Data binding**: view models connect editor properties to app data, and lists can be generated at runtime.
- **Scripting**: Luau node, layout, converter, path-effect and transition scripts, with a debug panel and unit tests.
- **Rive CLI**: build `.riv` files from Rive Markup Language (RML) text, preview locally, render frames headlessly and push or pull files from your account. No account is needed to build and preview.
- **Marketplace**: community files you can remix, all shared under CC BY.

## Using it with agents

The CLI is the main agent route. `rive create` scaffolds a project with `rive.yaml`, `scene.rml`, `AGENTS.md` and `CLAUDE.md`, and agents write RML, Luau and shaders, check the work with `rive <dir> --verify`, `rive inspect --summary` and screenshots, and read the built-in docs with `rive docs`. It installs with `curl | sh`, a PowerShell script or a Homebrew cask, and works on macOS (Apple Silicon), Windows and Linux. The desktop editor's built-in AI Agent writes scripts, builds layouts and animates, billed in credits: Free and Cadet have limits, while Voyager adds monthly Agent credits, top-up credits and your own Agent API key. Docs have `/llms.txt` and `llms-full.txt`.

## Watch out for

- Free exports play a Rive splash screen. Removing it needs Cadet or higher (up to 3 seats); Voyager raises the cap to 25 seats.
- The pricing page at review listed Cadet $9, Voyager $32 and Enterprise $120 per seat per month. Enterprise is required above $10M annual revenue. Free includes 50 publishes or pushes per month, and Voyager includes 5,000 CLI publishes per month per seat.
- The site's docs and llms.txt no longer describe an editor MCP server; agent work goes through the CLI.
- The editor and file format are proprietary, and the CLI is a vendor binary with no stated licence. Your work lives in Rive's cloud unless you export it.
- Marketplace files need attribution under CC BY.

## Reusable ideas

- Treat animation as a state machine with named inputs, not a sequence of timelines.
- Bind animation properties to a view model so the app changes data rather than frames.
- Give agents a text scene format plus verify, inspect and screenshot commands so they can check their own output.
- Scaffold `AGENTS.md` into every new project.

## Related

[Lottie](lottiefiles.md), [Theatre.js](theatrejs.md), [Animated Icons](animated-icons.md), [useAnimations](useanimations.md)
