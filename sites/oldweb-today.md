---
title: OldWeb.today
description: Tool that opens old websites in emulated browsers from the Internet Archive, built by Webrecorder.
url: https://oldweb.today/
type: tool
formats: browser emulation · live web or archive sources · Internet Archive integration · open-source code
topics: [inspiration]
verdict: useful
agent: []
pricing: free
licence: Free at review, a Webrecorder project with donations. Source code on GitHub is AGPL-3.0; other components may differ.
licence_class: open-source-copyleft
reviewed: 2026-12-21
status: active
related: [version-museum, webdesign-museum, internet-artifacts-neal-fun, gifcities]
---
[← Atlas](../site/home.md) · Topics: [inspiration](../topics/inspiration.md)

# OldWeb.today

## What it is

OldWeb.today is a Webrecorder project that opens web pages in emulated older browsers, inside your current browser. You choose a browser or emulator and a URL, then load the live web or a web archive, with the Internet Archive listed as a source. The site says many supported browsers handle Flash or Java emulation, and a "JS Browser Emulation new" label appeared at review. The source code is on GitHub under AGPL-3.0, a classic version lives at `classic.oldweb.today`, and the site points to Browsertrix for making web archives.

## When to open it

When you want to see how an old website looked and behaved in its own browser, rather than as a static screenshot. It helps for design history research, talks about the evolution of the web, and checking archived pages with old rendering.

## Most useful

- **Browser emulation**: pick an old browser and load a page inside it.
- **Archive sources**: load snapshots from the Internet Archive at review.
- **Live web option**: point an old browser at a current page.
- **Flash and Java support**: emulation for legacy content, per the site.
- **Open source**: code on GitHub under AGPL-3.0.
- **Classic version**: a server-side emulator build still linked at review.

## Using it with agents

No MCP server, `llms.txt` or API was verified at review. The service is an interactive browser emulator, so an agent cannot easily drive it. The source is on GitHub for developers who want to self-host or study the emulation stack. Expect slow loads and occasional failures when checking links.

## Watch out for

- Emulation can be slow or fail, and not every archived site or browser is supported.
- Archive coverage depends on what the Internet Archive has saved.
- Flash and Java content depends on emulation components that may be fragile.
- AGPL-3.0 applies to the source if you modify and run it as a network service; check the NOTICE file for other components.

## Reusable ideas

- Let people pick an old browser and load an archive in one screen.
- Offer both live and archived sources in the same tool.
- Keep a classic server-side version alongside a newer client-side build.
- Open-source the emulation stack for archivists and researchers.

## Related

[Version Museum](version-museum.md), [Web Design Museum](webdesign-museum.md), [Internet Artifacts](internet-artifacts-neal-fun.md), [GifCities](gifcities.md)
