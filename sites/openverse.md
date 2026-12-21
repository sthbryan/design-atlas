---
title: Openverse
description: Search engine for more than 800 million openly licensed images, photos and audio from Creative Commons sources.
url: https://openverse.org/
type: directory
formats: search across open media sources · licence and source filters · API · WordPress project
topics: [assets]
verdict: useful
agent: [api]
pricing: free
licence: All Openverse content is under a Creative Commons licence or in the public domain at review; each result has its own licence and attribution requirements. Openverse is a WordPress project.
licence_class: mixed
reviewed: 2026-12-21
status: active
related: [pexels, unsplash, kaboompics, imageory]
---
[← Atlas](../site/home.md) · Topics: [assets](../topics/assets.md)

# Openverse

## What it is

Openverse is an open search engine for openly licensed images and audio, run as a WordPress project. At review the home page described more than 800 million creative works, including photos, images and audio, all under a Creative Commons licence or in the public domain. Results come from many sources and carry their source, creator and licence, so you can filter for the kind of reuse you need. The interface is available in many languages and has light, dark and system themes.

## When to open it

When you need media with clear open licensing, such as CC BY, CC BY-SA or public domain, or when you want historical, institutional or audio material that ordinary stock sites do not carry. It is also the better first step when a commercial project cannot accept the custom licence of a stock library.

## Most useful

- **Licence filters**: narrow to commercial use, modification, or specific licences.
- **Source attribution**: every result points back to its source and creator.
- **Mixed media**: images, photos and audio in one search at review.
- **API**: a public API for search and metadata.
- **Licence clarity**: all content is Creative Commons or public domain at review.
- **Open source**: part of the WordPress project, which makes the stack inspectable.

## Using it with agents

An API is available at `api.openverse.org`, so an agent can search and read licence metadata for each result. Require the agent to record the creator, source URL and licence with every asset, and to check that the licence covers the intended use. The front end also exposes filters that map well to agent queries.

## Watch out for

- Each result has its own licence; CC BY-SA and other share-alike terms can affect how you publish.
- Some licences forbid commercial use, so check the filter before picking.
- Licence labels come from the source and can be wrong; verify with the original page when it matters.
- Audio and image results may need different attribution formats.

## Reusable ideas

- Search many open sources through one index and keep the source visible.
- Filter by licence permissions rather than by licence name alone.
- Show creator, source and licence on every result card.
- Build on an open stack and expose the data through an API.

## Related

[Pexels](pexels.md), [Unsplash](unsplash.md), [Kaboompics](kaboompics.md), [Imageory](imageory.md)
