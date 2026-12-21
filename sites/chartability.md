---
title: Chartability
description: Heuristics and workbook for accessible data visualizations and data experiences, under CC BY-SA 3.0.
url: https://chartability.fizz.studio/
type: documentation
formats: heuristics · audit workbook · Word worksheet · Observable notebooks · GitHub repository
topics: [data-viz, accessibility, ux-patterns]
verdict: useful
agent: []
pricing: free
licence: Free. Chartability is under CC BY-SA 3.0 at review. The workbook is online and also offered as a downloadable Word file.
licence_class: cc-attribution
reviewed: 2026-12-21
status: active
related: [from-data-to-viz, dataviz-inspiration, a11y-project, webaim]
---
[← Atlas](../site/home.md) · Topics: [data-viz](../topics/data-viz.md), [accessibility](../topics/accessibility.md), [ux-patterns](../topics/ux-patterns.md)

# Chartability

## What it is

Chartability is a set of heuristics, written as testable questions, for checking that data visualizations, systems and interfaces are accessible. It was created by Frank Elavsky. The tests are organized into seven principles: Perceivable, Operable, Understandable and Robust (POUR), plus Compromising, Assistive and Flexible (CAF). At review the full suite had 50 heuristics, with a shortlist of 14 critical tests that can be run in roughly 20 to 40 minutes. The workbook lives online, as a Word download, and in a GitHub repository, and there is a series of Observable notebooks with live examples.

## When to open it

When you are designing or auditing a chart, dashboard or data-driven interface and need concrete accessibility questions instead of general WCAG advice. It is also useful as a checklist inside a data viz workflow or a design review.

## Most useful

- **Workbook**: the full set of tests with failure conditions and techniques.
- **Critical shortlist**: 14 tests for a quick audit at review.
- **Seven principles**: POUR plus the three data-specific extensions, CAF.
- **Word worksheet**: an editable file for recording an audit.
- **Example audits**: a full beta audit and other linked examples.
- **Observable series**: coding notebooks with live, editable examples.

## Using it with agents

No MCP server, `llms.txt` or API was verified at review. The workbook is public HTML and a Word file, and the source is on GitHub, so an agent can fetch the tests and use them as a checklist when reviewing chart code or specs. Visual results still need a person or a browser to confirm.

## Watch out for

- It complements WCAG rather than replacing it; both can matter for one chart.
- The quick audit is a starting point, not a full accessibility sign-off.
- Chartability is under CC BY-SA 3.0, so adapted material must keep the same licence and credit.
- Linked examples and notebooks may carry their own terms.

## Reusable ideas

- Write accessibility guidance as testable questions with clear failure conditions.
- Offer a short critical list next to the full suite.
- Provide an editable worksheet so teams keep a record of the audit.
- Extend a known framework (POUR) with principles specific to your medium.

## Related

[From Data to Viz](from-data-to-viz.md), [DataViz Inspiration](dataviz-inspiration.md), [The A11Y Project](a11y-project.md), [WebAIM](webaim.md)
