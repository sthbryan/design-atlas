---
title: StyleX
description: "Meta's open-source styling compiler for JavaScript apps: typed styles in code, compiled to small atomic CSS files."
url: https://stylexjs.com
type: js-library
formats: JavaScript styling library · build-time compiler (Babel, PostCSS, bundler plugins) · CLI · playground · LLM Markdown guides
topics: [components, typography-and-styles, documentation]
verdict: useful
agent: [llms-txt]
pricing: free
licence: "MIT for the StyleX code: the LICENSE in Meta's repository (github.com/facebook/stylex, which now points to meta/stylex) is MIT, and the npm packages @stylexjs/stylex (0.19.2 at review) and @stylexjs/babel-plugin are MIT. The docs are free to read. Meta brand marks stay with Meta."
licence_class: open-source-permissive
reviewed: 2026-12-15
status: active
related: [astryx, shadcn-cssinjs, shadcn-skills]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [typography-and-styles](../topics/typography-and-styles.md), [documentation](../topics/documentation.md)

# StyleX

## What it is

StyleX is Meta's open-source styling system for JavaScript apps. Styles are written in JavaScript with `stylex.create()` and applied with `stylex.props()`. A compiler runs at build time and turns each declaration into an atomic CSS class, so the generated stylesheet is a single static CSS file with no runtime style injection. The home page says the system powers facebook.com, instagram.com, whatsapp.com and threads.net. At review the GitHub repository had about 10,555 stars and the documentation site describes it as framework agnostic, though it fits JSX frameworks best.

## When to open it

- When you choose a styling approach for a large React app and want typed styles that stay predictable as the codebase grows.
- When you build reusable components or a design system to publish on npm, and consumers must override styles without specificity fights.
- When you want to study the documentation structure: principles, recipes, API reference and Markdown guides for agents sit in one place.

## Most useful

- **Core API**: `stylex.create` for style objects, `stylex.props` to merge and apply them (last applied style wins), `stylex.attrs` for non-JSX frameworks, `stylex.defineVars` and `stylex.defineConsts` for design tokens and constants, and `stylex.createTheme` for theme overrides on a subtree.
- **Modern CSS features**: `stylex.when.*` for ancestor, descendant and sibling selectors, `stylex.keyframes`, `stylex.viewTransitionClass`, `stylex.positionTry`, `stylex.firstThatWorks` and dynamic styles through functions.
- **Static types**: `StyleXStyles<>`, `StyleXStylesWithout<>`, `StaticStyles<>`, `Theme<>` and `VarGroup<>` constrain which properties a component accepts, in TypeScript and Flow.
- **Install guides** for Next.js, Bun, Vite (React, React Server Components, React Router, SvelteKit, RedwoodSDK, Waku), Webpack, Rspack, Esbuild, PostCSS, the CLI and Create StyleX App.
- **Playground** to compile styles and inspect output in the browser.
- **Recipes**: variants, context-driven styles, descendant variables, reset and merge themes, light and dark themes, shareable tokens and static types.
- **Thinking in StyleX** explains the design rules: co-location, deterministic resolution, a small API, encapsulation and one small CSS file over many files.

## Using it with agents

The docs have an LLM Resources page with two Markdown guides, `stylex-installation.md` and `stylex-authoring.md`, also stored in the repository under `packages/docs/static/llm`. The site serves `/llms-full.txt` at review (about 165 KB, 6,178 lines) with the API reference and guides, but `/llms.txt` returned 404, there is no MCP server and no site skill was found at the well-known path. An agent can read the guides or `llms-full.txt` as context and run the packages and CLI directly.

## Watch out for

- StyleX is a compiler, not just an import: the app needs the Babel, PostCSS or bundler plugin and a global CSS file with `@stylex`. Adding it to an existing project changes the build.
- Styles are static by design. Dynamic values go through function styles or CSS variables, and `defineVars` and `defineConsts` must live in `.stylex.ts` or `.stylex.js` files with named exports only.
- The ESLint plugin matters: the compiler is forgiving and will compile invalid styles without complaint.
- Version 0.19.2 at review. Releases have included breaking changes, and the blog's latest post was 0.16.0 from September 2025, so read the changelog before upgrading.
- TypeScript may not catch extra style properties in some edge cases, as the static types page notes.
- This is a styling library, not a component set. Pair it with a system such as Astryx or a StyleX port of shadcn/ui.
- The docs site shows API and principles, not visual design examples.

## Reusable ideas

- Type a component's `style` prop to accept only certain properties or values, so design rules are enforced by the compiler.
- Compile to atomic classes so the CSS size levels off as the app grows, and load one stylesheet up front.
- Use marker classes with `when.*` selectors instead of descendant selectors that reach into other components.
- Separate values that can be themed (`defineVars`) from constants that are inlined at build time (`defineConsts`).
- Publish agent context as two focused Markdown guides beside the full docs dump.

## Related

[Astryx](astryx.md), [shadcn-cssinjs](shadcn-cssinjs.md), [Shadcn Labs Skills](shadcn-skills.md)
