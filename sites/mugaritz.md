---
title: Mugaritz
description: Fine-dining restaurant near San Sebastián with a split-screen site, a vivid yellow panel to pull aside, and a plain FAQ on deposits and prices.
url: https://www.mugaritz.com/
type: website
formats: restaurant site · reservations · shop · Spanish, Basque, English and French
topics: [inspiration, motion, typography-and-styles, ux-patterns]
verdict: useful
agent: [llms-txt, api]
pricing: free
licence: The site is free to browse; the FAQ gives the 2026 tasting menu as €319 per guest without drinks at review. The legal notice we read covers data protection, and no reuse licence for the design, photos or text was found. Treat them as look-only.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [contramar, experimental-jetset, awwwards]
---
[← Atlas](../site/home.md) · Topics: [inspiration](../topics/inspiration.md), [motion](../topics/motion.md), [typography-and-styles](../topics/typography-and-styles.md), [ux-patterns](../topics/ux-patterns.md)

# Mugaritz

## What it is

Mugaritz is a fine-dining restaurant in a rural setting near San Sebastián, Spain, serving one tasting menu. The site sets its name across the full width in a plain black sans, then covers the left half of the page with a blurred photo that melts into bright yellow. A label invites the visitor to click to unveil what is underneath. The inner page about the experience repeats the device in cyan.

## When to open it

Open it for a restaurant, gallery or cultural project that wants to unsettle people a little before they arrive. It is also worth reading for the contrast between an experimental home page and a very direct questions page.

## Most useful

- **The half-page veil**: the panel cuts through headlines and dish photos, so curiosity about the hidden half becomes the reason to interact.
- **Dishes as specimens**: food appears as isolated cut-outs on white with small captions, closer to a museum catalogue than a menu.
- **A numbered invitation**: five short statements describe the guest who will enjoy the place, which sets expectations without listing awards.
- **A calm FAQ**: ruled rows with the question on the left and the answer on the right cover the deposit (€145 per guest at review), cancellation, menu price, duration, arrival times, allergies, dress code and access.
- **Persistent booking**: a black pill for reservations is the only filled control in the header.

## Using it with agents

`/llms.txt` is a short file that points to the public WooCommerce Store API for browsing the shop and to the privacy policy. It does not describe the restaurant, so read the FAQ page for guest information. Reservations run on a separate subdomain that was not tested.

## Watch out for

- Until the panel is moved, it hides half of several headlines and paragraphs. A visitor who misses the small label sees broken sentences.
- On a phone the header items overlap or run off the edge in our captures, and the panel covers half of an already narrow screen.
- The price and the non-refundable deposit are in the FAQ, not on the home page, so a first-time guest has to look for them.
- The experience page still presented the 2025 season at review while the home page presented 2026.
- We saw the closed state in still captures; the feel of the reveal itself was not measured.

## Reusable ideas

- Let one strange, consistent interaction carry the identity and keep type, buttons and grid plain around it.
- Change only the veil colour from page to page to mark a new section.
- Pair an expressive front page with an unadorned page of answers about money, time and allergies.
- If a cover hides text, keep the essential facts and the booking button outside it.

## Related

[Contramar](contramar.md), [Experimental Jetset](experimental-jetset.md), [Awwwards](awwwards.md)
