---
title: WebAIM
description: "WebAIM accessibility resources: WCAG checklist, WAVE, contrast checker, the WebAIM Million report, screen reader survey and training."
url: https://webaim.org
type: guidelines
formats: WCAG checklist · WAVE evaluator · contrast checker · research reports · survey · articles · training
topics: [accessibility, ux-patterns]
verdict: very-useful
agent: []
pricing: freemium
licence: "Web resources are free at review. WebAIM offers paid training, consulting and evaluation; it keeps copyright in its content and no open reuse licence is stated."
licence_class: proprietary-paid
reviewed: 2026-12-15
status: active
related: [wave, webaim-contrast-checker, a11y-project, pa11y]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [ux-patterns](../topics/ux-patterns.md)

# WebAIM

## What it is

Web Accessibility In Mind, an accessibility group based at Utah State University. It combines practical tools with research and training: a plain-language WCAG 2 checklist, the WAVE web accessibility evaluator, a colour contrast checker, the "Web Accessibility for Designers" guide, a blog, a newsletter, the WebAIM Million report (an automated WAVE analysis of the home pages of the top one million websites, 2026 update at review) and the Screen Reader User Survey (survey #11 at review). An accessibility-focused chatbot called AIMee answers questions on the site. Paid training and consulting sit alongside the free resources.

## When to open it

- When you need a practical accessibility reference, such as the WCAG 2 checklist or the guide written for designers.
- When you want data on real-world accessibility, from the WebAIM Million annual report or the screen reader user survey.
- When you want to test a page with WAVE or check a colour pair with the contrast checker.

## Most useful

- **WCAG 2 Checklist**: plain-language success criteria by version and level, a popular reference at review.
- **WAVE**: automated evaluation of a page's accessibility, with visual feedback on errors and alerts.
- **Color Contrast Checker**: hex pair check with WCAG AA and AAA results; its own page in the atlas covers the JSON endpoint.
- **WebAIM Million 2026**: automated findings across one million home pages.
- **Screen Reader User Survey #11**: how screen reader users browse the web and which tools they use.
- **Articles and blog**: short posts on real accessibility practice, plus the Web Accessibility for Designers guide.

## Using it with agents

No `llms.txt`, MCP server or API was found for the site as a whole. The contrast checker has a JSON endpoint and WAVE runs as a web tool; both are described on their own atlas pages. An agent can fetch WebAIM articles and reports as HTML for citation.

## Watch out for

- WebAIM also sells training, consulting and evaluation, so service pages appear beside the free resources.
- WAVE and automated checks catch common issues only; they do not replace manual testing with assistive technology.
- No open reuse licence is stated; the site keeps copyright in its content.
- Some research pages, such as the Million report and survey, are tied to an annual edition, so check the year before citing numbers.

## Reusable ideas

- An annual million-page report gives an advocacy project hard evidence and a yearly press moment.
- Combining a plain-language checklist with tools and a designer-focused guide covers learning, checking and fixing in one site.
- Answering accessibility questions with a site chatbot gives quick help without leaving the resource.

## Related

[WAVE](wave.md), [WebAIM Contrast Checker](webaim-contrast-checker.md), [The A11Y Project](a11y-project.md), [Pa11y](pa11y.md)
