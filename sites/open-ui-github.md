---
title: Open UI (github.com)
description: Open library of 500+ apps' interface recordings, DESIGN.md guides, tags and storyboards, built for designers and agents.
url: https://github.com/21ar/open-ui
type: gallery
formats: app and web recordings · storyboards · Swift snippets · DESIGN.md guides · CSV and JSON indexes
topics: [galleries, ux-patterns, motion, design-md]
verdict: useful
agent: [llms-txt]
pricing: free
licence: No licence file or reuse terms were stated in the repository at review. The recordings and guides show third-party app interfaces, which stay their owners' property, so treat the library as look-only.
licence_class: not-stated
reviewed: 2026-12-22
status: active
related: [60fps, mobbin, screensdesign, refero-styles]
---
[← Atlas](../site/home.md) · Topics: [galleries](../topics/galleries.md), [ux-patterns](../topics/ux-patterns.md), [motion](../topics/motion.md), [design-md](../topics/design-md.md)

# Open UI (github.com)

## What it is

Open UI is a public GitHub repository published on 21 December 2026 that collects recordings of real app interfaces, with a written guide for each one. At review the README described 2,500+ interactions from 500+ apps, and the guide index counted 2,711 entries: 2,177 shots, 199 motion clips, 169 snippets, 99 app sites and 67 storyboards, plus 753 app guides and 4,307 image guides. The inventory lists 503 app records in 24 App Store categories. Clips are mostly square, 2160 × 2160 at 60 fps, each with a poster frame, a behaviour note and interaction tags.

## When to open it

Open it before coding a mobile interaction you want to feel right: a drag with a spring settle, a bottom sheet, a picker that morphs between options, a success tick, a paywall or onboarding entrance. It is also a place to find recorded motion from marketing sites (the App Sites section) and a per-app DESIGN.md that sums up an app's colours and interaction habits.

## Most useful

- **Shots**: each entry pairs a video and poster with a Behaviour paragraph and a Video observations table (time, mean brightness, change from the previous sample and sampled colours), so a transition can be read before the clip is watched.
- **App guides**: one per app, with a palette line, dark pixel share, median clip length and a counted interaction vocabulary. The Bevel guide, for example, lists 13 recordings with a median of 6.55 s and counts for Fade (11), Button (9), Tap (9), Card (7), Slide (7) and Spring Physics (6), then links entries and patterns worth studying.
- **Snippets and storyboards**: 169 snippets add a SwiftUI source file and name the animation, transforms and blur in use; 67 storyboards break one interaction into numbered frames.
- **Concrete examples**: the Bevel personality picker fades in an orb and staggers its quote, badges and copy, then pages between four personas with spring resistance while each avatar morphs and the trait tags crossfade. A ChatGPT new-chat gesture draws a progress arc during the drag and snaps to a solid blue circle with a pencil icon through a spring scale. The Bevel plus-button snippet swells the round button, fills it lavender, turns the plus into a cross and grows a nine-action panel out of a blur.
- **Filters**: 24 App Store categories (Health & Fitness has 351 shots, Finance 234, Education 230) and 124 interaction tags such as 3D, AI, Assistant, Avatar and Blur. The companion gallery at openui.ar9999.chatgpt.site has search across apps, tags and titles, dropdowns for category, interaction and sort, a favourites list and a dark mode toggle.

## Using it with agents

The repository is written for agent lookup. `AI.md` explains the workflow: check `APPS.md` or `browse/tags.md`, then read `guides/index.json`, which maps app names, entry IDs and image paths to Markdown files in the repository (753 apps, 2,711 entries and 4,307 images at review). Each app guide points to its recordings, and each entry guide points back to the app, the poster and the file path. There is no MCP server, CLI, API or llms.txt; the Markdown files, the CSV inventory and the JSON indexes in `library/index` are the agent channel. The README and the agent guide both suggest a sparse checkout or fetching single files, since the repository reported about 5 GB at review.

## Watch out for

- The repository states no licence and no reuse terms. The interfaces, names and recordings belong to the apps shown, so use them as references and do not republish them.
- The build notes say a corner mark was replaced with nearby background pixels in each decoded frame, and that the original inventory lacked some IDs compared with its source counters, so the provenance of the archive is not documented.
- It is very new, with a single owner account, and the counts disagree slightly: the README says 500+ apps, the guide index lists 753 app guides and the inventory has 503 app rows. Check before quoting a figure.
- The full clone is heavy. Download single files or use a sparse checkout instead of pulling the media tree.
- Code snippets target SwiftUI, so web teams still have to translate springs, masks and timing to CSS or a JS library.
- The companion gallery is a client-rendered page on a chatgpt.site subdomain, separate from the repository; the Markdown files stay the stable place to look.

## Reusable ideas

- Pair every clip with a written behaviour note and a brightness and colour timeline, so teams and agents can compare transitions without scrubbing video.
- Count the interaction vocabulary per app, so a pattern can be found by gesture, effect or element.
- Split shots, storyboards, snippets and marketing sites into their own sections, all linked from the same app guide.
- Summarise an app's look in one header line: palette, darkness and median clip length.
- Publish one index that maps readable names and IDs to file paths, for cheap lookup in a large repository.

## Related

[60fps](60fps.md), [Mobbin](mobbin.md), [ScreensDesign](screensdesign.md), [Refero Styles](refero-styles.md)
