---
title: The A11Y Project
description: Community accessibility reference with a WCAG-mapped checklist, posts on accessibility practice, and a resource list; free.
url: https://www.a11yproject.com
type: guidelines
formats: accessibility checklist · articles · resources · open-source Eleventy site
topics: [accessibility, ux-patterns]
verdict: useful
agent: []
pricing: free
licence: Free to use at review, supported by sponsors and Open Collective. The site says its code is open source on GitHub (a11yproject/a11yproject.com); it does not state a licence for the written content on its About page.
licence_class: not-stated
reviewed: 2026-12-15
status: active
related: [webaim-contrast-checker, aria-authoring-practices, checklist-design, pa11y]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [ux-patterns](../topics/ux-patterns.md)

# The A11Y Project

## What it is

A community project that explains and checks web accessibility, maintained by an open team and built on Eleventy. Its main tool is a checklist that uses the Web Content Accessibility Guidelines (WCAG) as a reference point, targeting level A and AA concerns. At review the checklist has 18 sections in its table of contents: content, global code, keyboard, images, headings, lists, controls, tables, forms, media, video, audio, appearance, animation, color contrast, mobile and touch, next steps and further reading. Each checklist item links to the matching WCAG success criterion and, often, to a post or tool that explains how to test it. The site also publishes posts, collections, resources and an accessibility statement.

## When to open it

- When you are reviewing a page before launch and want a plain-language WCAG checklist with the reasoning attached.
- When you need a specific rule and its source, such as focus visibility, label association, error identification or contrast minimums.
- When you want to share a checklist item with a team, since each item has its own share link and WCAG reference.

## Most useful

- **Checklist**: 18 sections at review, covering content, keyboard, images, headings, controls, tables, forms, media, colour contrast, animation and mobile.
- **WCAG references**: every item ties back to a numbered success criterion, for example 1.4.3 Contrast or 2.4.7 Focus Visible.
- **Explanatory posts**: articles on topics such as skip links, contrast and browser display modes.
- **Resources and collections**: curated tools, services and reading for deeper accessibility work.

## Using it with agents

No `llms.txt`, MCP server or API was found. The site is server-rendered HTML, so an agent can fetch the checklist page and read the items, criteria and explanations, but there is no structured feed or skill. It is best used as a reference an agent cites or a human works through.

## Watch out for

- The project says the checklist covers many but not all level A and AA concerns, and that no site is 100% accessible; use it as a guide, not a certificate.
- It does not state a reuse licence for its written content, so treat it as look-only and check the repo before copying.
- Some external links in items go to older posts and articles; verify the current WCAG wording on the W3C site.
- The checklist is a living document; a section may change between visits.

## Reusable ideas

- Linking each plain-language item to the exact WCAG criterion lets designers and auditors talk about the same rule.
- Native share links per checklist item make it easy to comment on a specific issue in a review.
- Saying plainly that no site is fully accessible sets honest expectations for an audit.

## Related

[WebAIM Contrast Checker](webaim-contrast-checker.md), [ARIA Authoring Practices Guide](aria-authoring-practices.md), [Checklist Design](checklist-design.md), [Pa11y](pa11y.md)
