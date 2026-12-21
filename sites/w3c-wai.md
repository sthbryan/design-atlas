---
title: "W3C WAI: Evaluating Web Accessibility"
description: W3C WAI guide to evaluating web accessibility, with WCAG-EM methodology, report tools, ACT rules and a list of 100+ evaluation tools.
url: https://www.w3.org/WAI/test-evaluate/
type: documentation
formats: guidance · evaluation methodology (WCAG-EM) · report tools · tool directory
topics: [accessibility, documentation]
verdict: useful
agent: []
pricing: free
licence: Free to read on the W3C site. The page does not state a reuse licence for the documents or tools at review.
licence_class: not-stated
reviewed: 2026-12-21
status: active
related: [webaim, apca-contrast-calculator, accessibility-insights, 18f-ux-guide]
---
[← Atlas](../site/home.md) · Topics: [accessibility](../topics/accessibility.md), [documentation](../topics/documentation.md)

# W3C WAI: Evaluating Web Accessibility

## What it is

This section of the Web Accessibility Initiative (WAI) site collects W3C's guidance for evaluating web accessibility. It links a filterable list of more than 100 evaluation tools, guidance on selecting tools, the WCAG-EM methodology for conformance evaluation, a report tool and template, ACT rules, and resources for involving users with disabilities in evaluation.

## When to open it

When you need to plan an accessibility audit rather than run a single check. It helps a team choose tools, follow a recognised conformance method, structure an evaluation report, and include people with disabilities in testing. It is a reference for process, not a design gallery.

## Most useful

- **WCAG-EM**: the W3C methodology for deciding how well a site or app conforms to WCAG, plus a report tool and report template.
- **Evaluation tools list**: more than 100 tools at review, filterable by type and purpose.
- **Selecting tools**: what different evaluation tools can and cannot check, and what to consider for your situation.
- **ACT rules**: Accessibility Conformance Testing rules for consistent testing, mostly for tool and methodology developers.
- **Involving users**: guidance on testing with disabled and older users, which automated tools cannot replace.
- **ATAG report tool**: for evaluating authoring tools such as CMS and editors.

## Using it with agents

There is no MCP server or `llms.txt` at review. Give an agent the WCAG-EM steps and report template as process instructions, and ask it to list manual checks alongside automated ones. An agent can run tools from the list, but it cannot replace keyboard testing, screen reader testing or testing with disabled users.

## Watch out for

- Automated evaluation tools catch only part of WCAG; the page itself stresses that tools do not do the checking for you.
- The page does not state a reuse licence for the documents or tools.
- WCAG-EM is a methodology, not a pass/fail certificate; a report describes scope, sampling and findings.
- Tool lists and ACT rules change; check versions and coverage for WCAG 2.2.

## Reusable ideas

- Evaluate against a named methodology with a defined scope and sample of pages.
- Keep automated checks and manual checks in separate sections of the report.
- Include disabled users in testing, especially for complex interactions.
- Use a report template so findings are comparable across audits and teams.

## Related

[WebAIM](webaim.md), [APCA Contrast Calculator](apca-contrast-calculator.md), [Accessibility Insights](accessibility-insights.md), [18F UX Guide](18f-ux-guide.md)
