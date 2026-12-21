---
title: PatternFly
description: "Red Hat's open-source enterprise design system with React and HTML/CSS components, patterns and guidelines."
url: https://www.patternfly.org/
type: design-system
formats: design system · React components · HTML and CSS core · patterns and guidelines · tutorials · GitHub repositories
topics: [components, documentation]
verdict: useful
agent: []
pricing: free
licence: Open source at review; the core patternfly repository on GitHub is MIT. PatternFly is sponsored and maintained by Red Hat and open to contributions.
licence_class: open-source-permissive
reviewed: 2026-12-21
status: active
related: [carbon-design-system, design-system-gallery, component-gallery, design-system-checklist]
---
[← Atlas](../site/home.md) · Topics: [components](../topics/components.md), [documentation](../topics/documentation.md)

# PatternFly

## What it is

PatternFly is an open-source design system for enterprise products, sponsored and maintained by Red Hat but open to all. At review the site showed release 6.7.0. It offers a start designing and start developing path, with design guidelines, components, patterns, code examples and tutorials. The code spans an HTML and CSS core and React components in separate GitHub repositories, and the organisation publishes release highlights, an upgrade guide, roadmaps, a blog, community meetings, a mailing list, Slack and GitHub discussions. The core repository is MIT-licensed and runs accessibility checks against its components.

## When to open it

When building dense enterprise UI such as admin consoles, data tables, dashboards, filters and settings pages, and you want an open-source system with a long track record. It is also a useful comparison point against Carbon and other enterprise systems.

## Most useful

- **Components**: a large set of enterprise components with HTML/CSS and React implementations.
- **Patterns and guidelines**: when and how to use components together.
- **Design and development paths**: separate starting points for designers and developers.
- **Release highlights and upgrade guide**: track version 6 changes at review.
- **GitHub repositories**: source, issues, roadmaps and discussions.
- **Accessibility checks**: automated testing configured in the core repository at review.

## Using it with agents

No MCP server, `llms.txt` or API was verified at review. Documentation is public HTML and the repositories are on GitHub, so an agent can read component docs and code examples. Confirm the release version and package names before generating code, and check the licence of each package you install.

## Watch out for

- The visual language is strongly Red Hat enterprise; retheming takes real work.
- The system is large, and older PatternFly 4 or 5 examples still circulate; the current release at review was 6.7.0.
- The licence is MIT for the core repository, but other repositories and assets may have their own terms.
- Keep Red Hat trademarks out of products that merely use the system.

## Reusable ideas

- Separate a design path and a development path on the home page.
- Publish upgrade guides and release highlights for every major version.
- Pair an HTML/CSS core with framework packages so teams can choose.
- Run accessibility checks in the component repository and show the results.

## Related

[Carbon Design System](carbon-design-system.md), [Design System Gallery](design-system-gallery.md), [The Component Gallery](component-gallery.md), [Design System Checklist](design-system-checklist.md)
