---
title: Accessibility
description: contrast tools, ARIA patterns, accessible components and automated checking.
order: 24
---
[← Atlas](../README.md)

# Accessibility

Accessibility work splits into three jobs: get the semantics right, keep the contrast and focus states honest, and check what automated rules can see. This hub collects the references and tools for each.

## Start here

- [ARIA Authoring Practices Guide](../sites/aria-authoring-practices.md): the pattern reference: roles, states and the keyboard table for every common widget.
- [React Aria](../sites/react-aria.md): the build pick: unstyled components and hooks that already implement the patterns, with MCP, llms.txt and a skill.
- [axe-core](../sites/axe-core.md): the check: the open rule engine that runs in tests and CI.
- [Accessibility Insights](../sites/accessibility-insights.md): the manual pass for what automated rules miss: guided checks for keyboard order, labels and contrast.
- [WebAIM](../sites/webaim.md): when you need plain-language criteria or evidence from real sites, not another scanner.

## All sources

<!-- atlas:sources:start -->
- [Accessibility Insights](../sites/accessibility-insights.md): Microsoft's free accessibility testing tools: browser extension for web and desktop app for Windows, with FastPass, Live Inspect and contrast checks.
- [Adobe Leonardo](../sites/leonardo.md): Adobe open source colour tool for contrast-based themes and scales, with WCAG and APCA checks, MCP, llms.txt and an agent skill.
- [APCA Contrast Calculator](../sites/apca-contrast-calculator.md): APCA contrast calculator for light-on-dark and dark-on-light text, with Lc values, font weight and size tables and WCAG 2 bridge levels.
- [ARIA Authoring Practices Guide](../sites/aria-authoring-practices.md): W3C reference for accessible widgets: the roles, states and keyboard behaviour each pattern needs, with a working example to compare against.
- [Ark UI](../sites/ark-ui.md): Headless library of 45+ accessible components for React, Solid, Vue and Svelte, built on state machines; MIT, with MCP and llms.txt.
- [axe-core](../sites/axe-core.md): Open-source accessibility rule engine from Deque that runs in tests, CI or a CLI and names the element and rule behind each violation.
- [Bits UI](../sites/bits-ui.md): Headless, unstyled, accessible components for Svelte 5, with per-component llms.txt docs and complete Markdown documentation.
- [Chartability](../sites/chartability.md): Heuristics and workbook for accessible data visualizations and data experiences, under CC BY-SA 3.0.
- [Chrome DevTools for agents](../sites/chrome-devtools-mcp.md): Inspect a running page, capture a Lighthouse snapshot of an open dialog and trace slow Largest Contentful Paint in Chrome.
- [Edge DevTools Color Blindness Test](../sites/edge-color-blindness.md): Microsoft Edge guide to simulating colour vision deficiencies in DevTools Rendering to check pages that rely on colour alone.
- [Equinor Palette Generator](../sites/equinor-palette.md): OKLCH theme builder from Equinor's design system with editable palettes, a semantic token matrix and APCA and WCAG contrast tables.
- [Fragiola](../sites/fragiola.md): Headless components and libraries for React, Vue, Angular and Svelte: primitives, dockable, data grid, dnd, calendar, gantt, charts, MCP and skills.
- [Good Email Code](../sites/good-email-code.md): Library of email code patterns and accessibility notes by Mark Robbins, with copyable HTML and CSS.
- [GOV.UK Design System](../sites/gov-uk-design-system.md): GOV.UK styles, components and patterns for government services, with accessibility guidance and research notes; free under OGL v3.0.
- [Inclusive Design Principles](../sites/inclusive-design-principles.md): Seven plainly written inclusive design principles with expandable examples, seven languages and free illustrated posters.
- [Interfaces Institute](../sites/interfaces-institute.md): Cross-referenced dictionary of 787 UI, interaction and accessibility terms tied to pattern pages, an RSS feed and CC BY 4.0 text.
- [MDN Accessibility](../sites/mdn-accessibility.md): MDN's accessibility hub: beginner tutorials, guides on WCAG, keyboard and mobile access, references and a remote MCP server.
- [NHS Design System](../sites/nhs-design-system.md): NHS styles, components and patterns for accessible health services, with code and research guidance under OGL v3.0.
- [Nuxt UI](../sites/nuxt-ui.md): Free Vue UI library of 125+ accessible components on Reka UI and Tailwind CSS, with MCP, agent skill and an llms.txt family.
- [Open UX Lab](../sites/open-ux-lab.md): Free interactive UX lessons where you pick the better interface and read why, with nine learning paths and open lesson sources.
- [Pa11y](../sites/pa11y.md): Open-source CLI and Node library for accessibility scans, with a CI runner and a choice of rule engines.
- [Playwright CLI](../sites/playwright-cli.md): Reproduce UI problems with keyboard input, page snapshots, screenshots and browser traces across screen sizes.
- [React Aria](../sites/react-aria.md): Adobe's unstyled React components and hooks with ARIA semantics, focus management, keyboard behaviour and i18n built in.
- [Reka UI](../sites/reka-ui.md): Unstyled, accessible Vue primitives: 40+ components, WAI-ARIA behaviour, keyboard and RTL support; free, open source, MIT.
- [The A11Y Project](../sites/a11y-project.md): Community accessibility reference with a WCAG-mapped checklist, posts on accessibility practice, and a resource list; free.
- [UX Patterns for Developers](../sites/ux-patterns-for-developers.md): 92+ UI patterns, 10 decision guides and a glossary for front-end devs, with an MCP server, WCAG checks and a free MIT licence.
- [VA Design System](../sites/va-design-system.md): VA.gov design system with a content style guide, accessible components, patterns, templates and a Figma library for government services.
- [Vercel Agent Skills](../sites/vercel-agent-skills.md): Vercel Labs skill collection, including a web design review that checks implemented UI against a broad interface guideline set.
- [W3C WAI: Evaluating Web Accessibility](../sites/w3c-wai.md): W3C WAI guide to evaluating web accessibility, with WCAG-EM methodology, report tools, ACT rules and a list of 100+ evaluation tools.
- [WAVE](../sites/wave.md): Page accessibility evaluator that overlays errors and alerts on the page, with contrast and structure panels.
- [WebAIM](../sites/webaim.md): WebAIM accessibility resources: WCAG checklist, WAVE, contrast checker, the WebAIM Million report, screen reader survey and training.
- [WebAIM Contrast Checker](../sites/webaim-contrast-checker.md): Free contrast calculator for a foreground and background pair, with WCAG AA and AAA results and a JSON endpoint.
- [WhoCanUse](../sites/whocan-use.md): Contrast checker showing how a colour pair reads to people with different visual conditions, with WCAG grades and per-condition previews.
<!-- atlas:sources:end -->

## Patterns worth reusing

- Take a pattern's keyboard table as the acceptance criteria for a component.
- Check token pairs rather than screenshots, so every theme is covered.
- Run automated rules in CI and fail on new issues, not on the total count.
- Test the states behind interaction: focus, error, disabled and loading.
- Keep one accessibility checklist that names who tests what, because tools catch only part of it.

## Pitfalls

- ARIA attributes do not make a broken widget work; behaviour and focus management come first.
- Automated scans find a minority of real problems and disagree with each other.
- Contrast ratios are a floor, not a design target.
- A passing audit on a static page says little about modals, menus and client-rendered content.

## Related topics

- [Components](components.md)
- [Color](color.md)
- [Documentation](documentation.md)
