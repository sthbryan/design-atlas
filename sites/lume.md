---
title: Lume
description: HTML custom elements for 3D scenes, rendered with CSS3D, WebGL or both, from a small web graphics toolkit.
url: https://lume.io
type: js-library
formats: JavaScript library · HTML custom elements · CSS3D and WebGL renderers · TypeScript
topics: [3d-and-shaders, components]
verdict: useful
agent: []
pricing: free
licence: MIT, per the repository licence at review.
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [threejs, react-three-fiber, spline]
---
[← Atlas](../site/home.md) · Topics: [3d-and-shaders](../topics/3d-and-shaders.md), [components](../topics/components.md)

# Lume

## What it is

Lume is a toolkit for 3D and interactive graphics on the web that you write as HTML elements, for example `<lume-box size="1 2 3">`. It renders with CSS3D, WebGL or a mix of both, and the site says the elements work with React, Vue, Svelte, Solid.js, Angular and plain HTML. The project is split into packages: `lume` for the elements, `@lume/element` for defining custom elements, `element-behaviors` for adding features to elements, and `glas`, a WebGL engine written in AssemblyScript that the README marks as work in progress. The repository had about 1.7k stars and a last push on 12 December 2026 at review, while npm `lume` was 0.3.0-alpha.46 from June 2025.

## When to open it

- When a 3D scene should be declared in markup, close to the HTML you already write.
- When CSS3D is enough for a UI-like 3D effect and WebGL is overkill.
- When a team wants web components that carry 3D behaviour between frameworks.
- When you want to study a declarative scene graph with a behaviour system.

## Most useful

- **HTML elements**: elements such as `<lume-box>` describe the scene, and CSS-like attributes set size, position and appearance.
- **Renderer choice**: CSS3D, WebGL or both, with one API across them.
- **Behaviour composition**: `element-behaviors` lets one element carry several behaviours, avoiding a custom element subclass for every feature combination.
- **Element system**: `@lume/element` provides the base for the library's custom elements.
- **Examples**: the docs include a hello-world example and the LUMECraft collection shows fuller apps, such as a first-person shooter built with Solid.js and Meteor.

## Using it with agents

No llms.txt, MCP server, agent skill or CLI was found at review. The `llms.txt` paths on lume.io and docs.lume.io return the site HTML rather than an index. The documentation at docs.lume.io is the reference, but the home page returned very little readable text to a simple fetch at review, so an agent may need a browser to read it. An agent can still install `lume` from npm and follow the example markup, provided you give it current docs or snippets.

## Watch out for

- The npm release was an alpha, 0.3.0-alpha.46, from June 2025 at review, while the repository was still receiving pushes in December 2026. Expect breaking changes, and check whether you need a build from git for newer fixes.
- The `glas` WebGL engine is explicitly marked work in progress.
- The docs are JavaScript-rendered or pre-rendered in a way that hid content from a plain fetch at review. Do not assume an agent can read them without a browser.
- The ecosystem is small. Support runs through a forum and Discord, not a large third-party body of tutorials.
- Lume is not a three.js wrapper for general 3D apps; its strength is HTML elements and a behaviour system. Check that it covers your rendering needs before committing.

## Reusable ideas

- Declare 3D objects as HTML custom elements so templates and component frameworks can own them.
- Let one scene choose CSS3D or WebGL per use case while keeping the same element names.
- Attach behaviours to elements at runtime instead of creating a subclass for each combination.
- Ship a small example app beside the library so people can fork a working starter.

## Related

[Three.js](threejs.md), [React Three Fiber](react-three-fiber.md), [Spline](spline.md)
