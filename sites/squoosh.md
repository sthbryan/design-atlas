---
title: Squoosh
description: "Chrome Labs browser image compressor with a split before-and-after preview; images stay on the device and the code is Apache-2.0."
url: https://squoosh.app
type: tool
formats: browser image compressor · installable web app
topics: [assets]
verdict: useful
agent: []
pricing: free
licence: "Free. The source code on GitHub (GoogleChromeLabs/squoosh, about 26k stars at review) is Apache-2.0. Images are processed locally in the browser and are not uploaded."
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [imageory, fffuel, svgrepo]
---
[← Atlas](../site/home.md) · Topics: [assets](../topics/assets.md)

# Squoosh

## What it is

Squoosh is an image compressor from Google Chrome Labs that runs entirely in the browser. You drop in an image, adjust the compression settings, and compare the result against the original in a split view with the file sizes shown. It ships sample files for a large photo, artwork, a device screen and an SVG icon. Processing happens on the device, and the site says images never leave it. The source is Apache-2.0 and the app can be installed like a local tool.

## When to open it

- When a page ships heavy photos, screenshots or backgrounds and needs smaller files.
- When comparing how much quality a format or setting costs at a given file size.
- When you want a quick image check without uploading a private asset to a server.
- When you need a reference for compression UI that shows the before and after on one image.

## Most useful

- **Split preview** shows the compressed image beside the original while you tune settings.
- **Local processing** keeps images out of uploads, which matters for client work and unreleased screens.
- **Format and quality controls** let you test codecs and settings quickly.
- **Sample images** make the tool self-explanatory on first open.
- **Source available**: the repo carries the codecs and the app if a team needs to self-host.

## Using it with agents

There is no MCP server, API, CLI or llms.txt at review. Squoosh is a manual browser tool, not an automation endpoint. An agent can recognise the workflow and point to it, or use project build tooling for repeatable compression, but it cannot drive the app through a published interface. Its source is Apache-2.0 if a team wants to reuse parts.

## Watch out for

- The workflow is one image at a time in a browser; there is no batch or command-line interface on the site.
- Results depend on the browser's codec support.
- Compare the result visually before exporting, especially on photos with text, gradients or fine detail.
- It compresses images. It does not check page performance, lazy loading or responsive image markup.

## Reusable ideas

- Show the before and after on one image with the file size next to each side.
- Say plainly that processing is local.
- Provide sample files so the tool teaches itself.
- Keep the tool free and open source while offering the hosted version as a convenience.

## Related

[Imageory](imageory.md), [Fffuel](fffuel.md), [SVG Repo](svgrepo.md)
