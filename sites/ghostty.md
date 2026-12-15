---
title: Ghostty
description: "Terminal emulator homepage that puts one large ASCII ghost inside a minimal window frame on a near-black canvas."
url: https://ghostty.org
type: website
formats: product site · terminal emulator · downloads and docs
topics: [landing-pages, documentation, typography-and-styles]
verdict: useful
agent: []
pricing: free
licence: "Free and open source under MIT; the app repository is github.com/ghostty-org/ghostty and the website has a separate repository at review. No paid tier; brand and site content are look-only."
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [warp, zed, visual-studio-code]
---
[← Atlas](../site/home.md) · Topics: [landing-pages](../topics/landing-pages.md), [documentation](../topics/documentation.md), [typography-and-styles](../topics/typography-and-styles.md)

# Ghostty

## What it is

Ghostty is a fast, feature-rich, cross-platform terminal emulator that uses platform-native UI and GPU acceleration. Its homepage is a near-black canvas with one centered macOS-style window frame containing a large ASCII-art ghost made of blue and grayscale characters. A single gray sentence below states what the product is, followed by two outlined buttons, Download and Documentation. The repository had about 65,000 GitHub stars at review and is MIT-licensed. At review the download and docs pages covered macOS binaries and Linux packages or source builds; the site describes the product as cross-platform.

## When to open it

- When you need a zero-clutter product homepage where one idea owns the first screen.
- When a terminal or developer tool should use its native medium, text characters, for branding.
- When you want a single visual that carries logo, product metaphor and tone without an illustration system.
- When documenting install, configuration, keybindings, themes and terminal behaviour.

## Most useful

- The hero is one artwork: a ghost built from ASCII characters inside a terminal-like window. Blue outline characters and gray fill characters make the figure read clearly on a dark background.
- The hierarchy is ruthless. The first screen has a window frame, the art, one sentence and two buttons. Nothing competes with the artwork.
- Docs are split into install, configuration, keybindings, themes, configuration reference and a Terminal API (VT) reference. The app repository and website repository are separate, which lets docs and marketing ship on their own schedules.
- Monospaced type, near-black surfaces and thin outline buttons keep the site native to a terminal audience rather than borrowing SaaS visual language.
- The text-based hero is lightweight and easy to theme, with no photography or complex illustrations to load.

## Using it with agents

No `llms.txt`, MCP server, API or agent skill was declared on the site at review. Agents can read the normal HTML documentation or fetch the docs source from the website repository on GitHub. The docs are reference-like, so an agent can be pointed at the install, configuration or keybinding page directly. There is no hosted agent surface to connect to.

## Watch out for

- There is no agent channel at review, so plan on reading HTML or the docs source in the website repository.
- The site calls Ghostty cross-platform, but the documented ready downloads at review were macOS and Linux, with Linux packages or source builds. Confirm Windows or other platform support before promising it.
- The homepage is a single scene with very little navigation above the fold. It works as a statement but is weak for discovering features, pricing or enterprise details.
- ASCII art depends on monospaced font rendering. If you reuse the idea, provide meaningful alt text or a screen-reader label and test font fallback.
- MIT covers the code. The Ghostty name and logo are not granted by the licence.

## Reusable ideas

- Make one artwork built from text characters the entire hero; it shows what a terminal product does in its own medium.
- Present the art inside a calm OS window frame on a dark background to suggest a native app.
- Limit the first screen to art, one sentence and two outline buttons; move everything else to docs.
- Use a single blue accent inside monochrome ASCII art the way syntax highlighting would.
- Keep docs and marketing in separate repositories so documentation can ship independently.

## Related

[Warp](warp.md), [Zed](zed.md), [Visual Studio Code](visual-studio-code.md)
