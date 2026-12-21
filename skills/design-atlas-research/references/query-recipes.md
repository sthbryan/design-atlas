# Query recipes

Commands for filtering the atlas without `scripts/query.mjs`, and for reading pages cheaply. Run them from the atlas root, or swap `sites.json` for this skill's `references/catalog.json`, which has the same shape.

## Contents

- [Field values](#field-values)
- [jq over sites.json or the catalog](#jq-over-sitesjson-or-the-catalog)
- [grep over llms-full.txt](#grep-over-llms-fulltxt)
- [grep over the catalog](#grep-over-the-catalog)
- [Reading a page](#reading-a-page)
- [Reading a hub without its All sources](#reading-a-hub-without-its-all-sources)
- [Script flags](#script-flags)
- [Ranked search](#ranked-search)

## Field values

| Field | Values |
|---|---|
| `type` | `gallery`, `component-library`, `component-registry`, `design-system`, `js-library`, `icon-library`, `font-library`, `asset-library`, `sound-library`, `style-library`, `prompt-library`, `template-library`, `pattern-library`, `documentation`, `guidelines`, `directory`, `tool`, `design-workspace`, `browser-extension`, `ai-builder`, `agent-skill`, `agent-skill-collection` |
| `verdict` | `very-useful`, `useful`, `niche` |
| `agent` | a list from `mcp`, `llms-txt`, `cli`, `registry`, `api`, `prompts`, `skill`; empty (`none` in `llms.txt`) when an agent has nothing to call |
| `pricing` | `free`, `freemium`, `paid`, `not-stated` |
| `licence_class` | see `licence-guide.md` |
| `status` | `active`, `stale`, `broken`; removed sites are left out of every index |
| `licences` | per-asset classes for `code`, `assets` and `fonts`, when they differ from `licence_class` |
| `verdict_after_use` | `verdict` (`held-up`, `mixed`, `let-down`), `date` and `note`, recorded after real use |
| `freshness` | computed by `query.mjs`: `fresh`, or `due` past `stale_after` or 180 days after `reviewed` |
| `topics` | one to four hub slugs, the first being the primary one |

The vocabularies live in the atlas's `scripts/build.mjs` and `CONTRIBUTING.md`. When a value here is missing from the data, or the data has one not listed, trust the data.

`licence` is free text with the details behind `licence_class`. `reviewed` is the date every fact on the page was checked, and `stale_after` moves the due date earlier or later than 180 days after it.

## jq over sites.json or the catalog

Shippable icon sets, with channels and dates:

```sh
jq -r '.sites[] | select(.topics|index("icons"))
  | select(.licence_class|IN("public-domain","open-source-permissive","cc-attribution"))
  | [.path,.verdict,(.agent|join(",")),.licence_class,.reviewed] | @tsv' sites.json
```

Swap in these selectors as needed:

| Need | Selector |
|---|---|
| Any agent channel | `select(.agent|length>0)` |
| An MCP server | `select(.agent|index("mcp"))` |
| Free to start | `select(.pricing|IN("free","freemium"))` |
| Useful or better | `select(.verdict!="niche")` |
| Look-only | `select(.licence_class=="not-stated")` |
| Keyword in the description | `select(.description|test("oklch";"i"))` |

Site counts per hub, to spot thin hubs:

```sh
jq -r '[.sites[].topics[]] | group_by(.) | map("\(.[0]) \(length)")[]' sites.json
```

Licence text for a few picks:

```sh
jq -r '.sites[] | select(.slug|IN("iconoir","icons0")) | "\(.slug): \(.licence)"' sites.json
```

## grep over llms-full.txt

Each site line ends with `type: …; topics: …; verdict: …; agent: …; licence: …; reviewed: …`. Anchor on the field name, because a bare word also matches descriptions.

```sh
grep 'topics: [^;]*icons' llms-full.txt | grep -E 'licence: (public-domain|open-source-permissive|cc-attribution);'
grep 'topics: [^;]*components' llms-full.txt | grep 'agent: [^;]*mcp'
grep 'topics: [^;]*motion' llms-full.txt | grep -v 'agent: none;' | grep -v 'verdict: niche'
```

## grep over the catalog

The catalog holds one site per line, so grep works on it too:

```sh
grep '"topics":\[[^]]*"icons"' references/catalog.json \
  | grep -E '"licence_class":"(public-domain|open-source-permissive|cc-attribution)"' \
  | grep -o '"path":"[^"]*"'
```

## Reading a page

List the sections, then print only the four that feed a brief:

```sh
grep -n '^## ' sites/iconoir.md
awk '/^## (When to open it|Using it with agents|Watch out for|Reusable ideas)$/{f=1;print;next} /^## /{f=0} f' sites/iconoir.md
```

Print the frontmatter alone:

```sh
sed -n '2,/^---$/p' sites/iconoir.md
```

Check for limits on automated access before an agent touches the live site:

```sh
grep -n -i -E 'scrap|crawl|bulk|automated|redistribut|mirror' sites/animated-icons.md
```

## Reading a hub without its All sources

Hub files grow with every reviewed site. `All sources` is the long generated list and repeats the index, so leave it out of context. Print only the curated sections:

```sh
awk '/^## (Start here|Patterns worth reusing|Pitfalls)$/{f=1;print;next} /^## /{f=0} f' topics/inspiration.md
```

Use the same command with `references/hub-map.md` swapped for a hub path, or list hubs and counts with `node scripts/query.mjs --topics`.

## Script flags

`node scripts/query.mjs --help` prints the full list. Values inside one flag are ORed and separate flags are ANDed. `--licence` also accepts the groups `ship`, `conditional` and `look-only`. Output is capped at 12 rows by default and 50 at most.

`--freshness`, `--after-use` and `--asset` read the fields above. `--link live,moved,blocked,dead` reads `url-health.json`, which `scripts/check-urls.mjs` writes in a local clone, so it does not work from the bundled snapshot.

`--not-topic` leaves out sites tagged with a hub. `--seed TEXT` replaces the ranking with a repeatable pseudo-random draw from the matches, and `--sample N` sets how many to draw (default 1). The wildcard slot of a visual brief uses it:

```sh
node scripts/query.mjs --topic galleries,inspiration --not-topic landing-pages --min-verdict useful --seed "acme-cars 2026-12-21"
```

The same seed returns the same site, so the brief can be reproduced. `--seed` cannot be combined with `--search`.

| Exit code | Meaning |
|---|---|
| 0 | At least one match |
| 1 | No match; widen one filter |
| 2 | Bad argument; the message names the fix |
| 3 | No index reachable (clone the atlas, pass `--atlas DIR`), or a filter needs data the location does not hold; the error is JSON on stdout |

## Ranked search

`--search "words"` ranks the filtered sites by relevance and needs no network. Use it first when the need is free text; use `--text` when you know an exact word or name.

```sh
node scripts/query.mjs --search "pricing page inspiration"
node scripts/query.mjs --search "animated icons for react" --licence ship --agent any
node scripts/query.mjs --search "shdcn charts" --limit 5
node scripts/query.mjs --search "free icons" --explain --limit 3
```

How it ranks:

- `references/search-index.json` holds each site's terms from its title, description, type and formats, topics, licence text, and the "What it is", "Most useful", "Using it with agents" and "Reusable ideas" sections. `bun run build` writes it. A local clone's own index wins over the bundled one; sites missing from the index are ranked on their metadata only, and stderr says how many.
- Scoring is BM25F: the title weighs most, then the description, type and topics, then the body and licence text. Stopwords drop, and plurals and endings fold (`libraries` and `library`, `animated` and `animation`).
- `references/synonyms.json` expands terms at a lower weight, such as `spinner` to `loader` and `pricing page` to `landing-pages`, `page-sections`, `tiers` and `plans`. Spanish words and phrases expand too (`fuentes` to font terms, `iconos` to icon terms, `modo oscuro` to `dark` and `theme`, `colores de marca` to `brand` and `palette`), and common Spanish words such as `de`, `para` and `con` are dropped as stopwords. Expansions that occur in more than a quarter of the sites are skipped. Each query term counts once, through its best-matching synonym. Its `filters` list maps words such as `ship`, `commercial`, `open source` and `free` to a filter instead of ranking them. The licence or pricing filter implied by the query is applied automatically, so `free icons` returns only `free` and `freemium` sites; `search.auto_filters` names what was applied. It is skipped when that filter is already set, when `--no-auto-filter` is given, or when it leaves no sites; then the header's `search.suggest` names the filter to add.
- A word missing from the index is matched to the closest indexed term within one edit (two for words of six letters or more) at a penalty, and reported in `search.corrected` and on stderr, such as `shdcn→shadcn`. Real words listed under `real_words` in `references/synonyms.json` are never corrected into a different word, so `overprint` stays `overprint` and lands in `search.unmatched` when nothing matches it. The one exception is the word they are formed from, such as `moody→mood`.
- Stale sites score 15% lower and broken ones 30% lower, but still appear. Rows scoring under a quarter of the best row are dropped.
- A named visual style with fewer than two reviewed sites that mention that style in their page text is limited coverage. The script warns on stderr, lists the style sources to check in `search.style_sources` (the slugs in `style_sources` in `references/synonyms.json`, such as Aesthetics Wiki, Internet Aesthetics and Design -isms), and records `search.coverage` (`level: limited`, `styles`, `exact`). Synonyms can still return related sites, so read the warning before you trust the matches.
- A query that names icons or fonts boosts the matching library type (`icon-library`, `font-library`) by 60%, so a style word such as `clay icons` or `free fonts` lands on its libraries first. A query that mentions MCP boosts sites with an `mcp` agent channel by 60% and adds `--agent mcp` to `search.suggest` when no agent filter is set.

Each row adds `score` and `match`, a map from each matched term to the fields it hit. The header's `search` object lists `terms`, `expanded`, `corrected`, `unmatched` and, when present, `filter_words`, `auto_filters` and `suggest`. Terms appear stemmed, so `pricing` shows as `pric`. Scores compare rows within one query, not across queries.

With `--explain`, each row also gets an `explain` object that shows how its score was built: `base` is the score before boosts; `boosts` holds only the factors that apply (`status` below 1 for stale or broken sites, `style_gallery` and `style_topic` for a named visual style, `type` for icon or font queries, `mcp` for MCP queries); `terms` lists each matched term with `via` (`query`, `synonym` or `typo`), `weight`, `fields`, its own `score` and `counted` (only the best term in each group adds to the score); and `auto_filters` repeats the filters the search applied. `score` equals `base` times the boosts.
