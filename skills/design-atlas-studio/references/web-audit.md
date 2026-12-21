# Web audits

Use this for a performance question, a contrast check, a release audit or a suspected regression. Pick the smallest check that can answer the question. Reuse installed tools. If an audit cannot run, mark the missing evidence `Not verified` and continue with the checks you can perform. A review leaves application files untouched.

## Choose the evidence

Start with a task that can fail. Save the route, viewport, theme, test data and starting state. Complete it once, interrupt it once and try again. Check what survives a reload or Back. On a repeat audit keep those conditions fixed and record new regressions separately from existing issues.

For example, edit the promised date on a repair ticket. Simulate a rejected save with a local fixture. Verify that focus reaches the error, the typed date is retained and retry produces a single update. Record the rendered outcome and any relevant DOM or network evidence. Never change live customer data to reproduce a problem.

## Contrast and interaction

1. Open the **state that exposes the problem**. For example, submit an incomplete form and inspect the error text, invalid field border and next focused control in each theme. Test hover, focus and selected states independently.
2. Use the browser colour picker or a contrast calculator with the actual foreground and background after opacity and overlays. For imagery or gradients, check the weakest area behind the glyphs at each crop. A token pair alone cannot verify an image overlay.
3. For [WCAG AA text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), require 4.5:1 for normal text and 3:1 for large text (18 pt regular or 14 pt bold and up). For [essential non-text cues](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), check 3:1 against adjacent colours. Apply the criterion’s exceptions. Compare before rounding. A 4.49:1 normal label fails.
4. When available, run [axe with Playwright](https://playwright.dev/docs/accessibility-testing) after the relevant state is visible. Inspect inconclusive results manually. Repeat after opening menus and dialogs. Walk the path with Tab, Shift+Tab, Enter, Space and Escape where applicable. Check names, order, visible focus, return focus and recovery. A clean scan cannot establish conformance.

## Local performance with Lighthouse

Use [Lighthouse in Chrome DevTools](https://developer.chrome.com/docs/lighthouse/overview/) or the project's pinned [CLI](https://github.com/GoogleChrome/lighthouse). Use a test profile and representative data. Keep reports local because they can contain URLs and screenshots. For a public route on a local production preview, adapt the example address.

```sh
reports="$(mktemp -d)"
url="http://127.0.0.1:4173/"
for run in 1 2 3; do
  ./node_modules/.bin/lighthouse "$url" --output=json --output-path="$reports/mobile-$run.json" || break
  ./node_modules/.bin/lighthouse "$url" --preset=desktop --output=json --output-path="$reports/desktop-$run.json" || break
done
printf '%s\n' "$reports"
```

Check that the final URL and rendered content match the requested page. Discard failed runs and redirects to login. Compare medians per metric and profile under matching browser, throttling and cache settings. Keep the range if results vary. Use existing project budgets. Investigate the largest content element for slow LCP, the shifting element for CLS and long tasks during the actual interaction for sluggish input. Total Blocking Time is a lab clue, never a measured [INP](https://web.dev/articles/inp).

## Field evidence with PageSpeed Insights

Use [PageSpeed Insights](https://pagespeed.web.dev/) only for a public URL suitable for submission to Google. Keep private previews, authenticated pages and signed links local. Separate [CrUX field data and the Lighthouse simulation](https://developers.google.com/speed/docs/insights/v5/about). Record whether the field sample covers the URL or the whole origin, its dates and the device class. Missing field data means insufficient evidence. A new deployment cannot immediately replace a rolling 28-day history.

[Good field thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds) at the 75th percentile are LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. Report each available metric separately. Avoid inferring a page result from an origin aggregate.

## Close the loop

Add a row to the [review report](review.md) for each material finding. Include the route and state, device and theme, tool version, observation, user impact, proposed fix and remaining uncertainty. After an authorised fix, repeat the same check and compare like with like. Keep lab improvements separate from field outcomes.
