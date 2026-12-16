# Styles corpus

Exported DESIGN.md files from real brands, kept so an agent can read how a look is actually built: colour roles, type scale, spacing, radius, components and do's and don'ts. This is raw material for inspiration.

## What is in git, and what is not

- `styles/<slug>.md`: a **curated set** of 96 styles, chosen for completeness of the format (components, surfaces, elevation, type substitutes) and range: software, editorial, retail, hardware and consumer apps. About 2.3 MB.
- `styles/index.json`: one record per committed file, for lookups by name, path and source.
- A wider index of brands and source URLs ships with the skill as `skills/design-atlas/references/styles-index.json`, so an agent can name a brand that has no file here and study its live site instead.

## How to use it

```sh
jq -r '.[] | select(.name | test("linear|vercel|stripe"; "i")) | "\(.name)\t\(.path)"' styles/index.json
grep -n '^## ' styles/linear.md
```

Read the whole file for a shortlist of two or three. Take the structure and the role naming, then build with your own values.

## What these files are not

- **Not the brand's own document.** Every export states that measurements are normalised, roles are interpreted and the HTML is rebuilt rather than taken from the source site.
- **Not licensed.** The exports carry no licence of their own, only a link to the style page they came from. Treat them as inspiration: adapt the idea, never republish the file as someone's design system, and never take a brand's marks or assets.
- **Not complete.** There are no motion tokens and no accessibility data. Motion timing and contrast come from the live site.
- **One per brand.** No duplicates and no generic "Home" pages.

## Adding to it

A new file goes in as `styles/<slug>.md` with the same front matter and a matching record in `styles/index.json`. Curate: add a brand whose format is complete and whose look teaches something the subset does not already cover, not every export you have.
