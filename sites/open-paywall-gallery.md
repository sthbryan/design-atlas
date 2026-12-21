---
title: Open Paywall Gallery
description: Open GitHub dataset of 1,796 iOS subscription app paywalls and onboarding flows, in machine-readable Markdown with pattern and pricing tags.
url: https://github.com/paywallpro/paywall-gallery
type: gallery
formats: open dataset · Markdown files with structured front matter · paywall pattern indexes
topics: [ux-patterns, inspiration]
verdict: niche
agent: []
pricing: free
licence: Free with attribution for learning, research, commentary and internal product reference. Bulk copying, repackaging, resale or building a competing commercial paywall intelligence product is not allowed. Screenshots remain copyrighted by the app developers.
licence_class: source-available
reviewed: 2026-12-21
status: active
related: [mobileappdesign, bolderr, saasframe, before-click]
---
[← Atlas](../site/home.md) · Topics: [ux-patterns](../topics/ux-patterns.md), [inspiration](../topics/inspiration.md)

# Open Paywall Gallery

## What it is

Open Paywall Gallery is a public dataset of iOS subscription app paywalls and onboarding flows published by PaywallPro. At review it held 1,796 apps as Markdown files with structured front matter: app name, developer, category, paywall type, pricing model, estimated MRR, rating, offer periods and prices, onboarding count, walkthrough count and a link to the full app page. The repository says it plans to add 50 new apps each week.

## When to open it

When you are researching how subscription apps price and present paywalls, or need a structured list of apps by paywall type, category or trial model. It fits product designers, growth teams and researchers who want to compare free trials, hard and soft paywalls, monthly versus annual pricing, or onboarding counts without a signup.

## Most useful

- **App files**: `apps/{app-name}-{app_id}.md` with YAML front matter and a summary, easy to parse with a script or agent.
- **Index**: `apps/index.md` lists all 1,796 apps at review, with top featured apps by estimated MRR.
- **Pattern pages**: docs for free-trial paywalls, monthly versus annual pricing and a paywall pattern taxonomy.
- **Pricing and offer data**: offer periods and prices recorded per app, with trial and paywall type labels.
- **Feature apps**: YouTube, Telegram, NFL, NYTimes, Quizlet, TIDAL, Lightroom, Tinder and others in the top list.

## Using it with agents

The repository is machine-readable Markdown with a predictable path, so an agent can clone or fetch files and build a comparison table by paywall type, category or price. There is no MCP server or `llms.txt` at review. Always check the licence before using the data in a product; attribution is required and competing datasets are not allowed.

## Watch out for

- Estimated MRR and pricing figures are PaywallPro estimates, not official numbers.
- The dataset is a curated subset; full screenshot sets, historical versions, A/B comparisons and filters live in the paid PaywallPro product.
- Screenshots belong to the app developers, and the metadata licence restricts bulk copying or resale.
- Patterns and prices change over time; verify against the live App Store listing before relying on a price.

## Reusable ideas

- Publish open research data as Markdown files with front matter so both people and scripts can read it.
- Tag each example with a small taxonomy (paywall type, pricing model, trial) to make filtering easy.
- Keep a short free subset next to a paid full database, with a clear note on what stays paid.
- Include a pattern taxonomy and pricing comparison docs instead of raw files alone.

## Related

[MobileAppDesign](mobileappdesign.md), [Bolderr](bolderr.md), [SaaSFrame](saasframe.md), [before.click](before-click.md)
