# Find and test a palette

Start with the colours the product already owns. Check its theme tokens, packaging, photographs or supplied artwork and ask which values are fixed if it matters. A logo colour may be suitable for large areas yet need a separate ink for small links.

## Explore before committing

1. List the decisions colour should help with. For a transit board, riders must distinguish a chosen line from a delay. Reserve status roles and pair them with words or symbols before picking decorative accents.
2. If the direction is open, compare two candidates on the same small screen with real content. For example, keep the route colour on the line marker in one version and use it for the selected row in the other. Show a primary action, a muted label, keyboard focus and a warning together. Explain what the eye finds first and recommend one option.
3. If Design Atlas is available, search its colour topic for a specific gap. Study `sites/ramps.md` for tonal scales, `sites/radix.md` for assigning steps to roles or `sites/realtime-colors.md` for previewing the balance of colours. Use local material when offline. Keep private brand assets and tokens out of external generators.
4. Ask for the user's choice before implementation unless they have already approved a direction or delegated the decision. Record the chosen roles and their tested backgrounds in the existing system.

## Generate a starting point locally

Run from the Design Atlas Studio folder with Node. Quote hex values to keep the shell from interpreting a hash as a comment.

```sh
node scripts/palette.mjs extract /absolute/path/product-photo.png
node scripts/palette.mjs generate '#2b59c3'
node scripts/palette.mjs generate '#2b59c3' '#e9b44c'
node scripts/palette.mjs check '#2b59c3' '#fff' '#717783' '#fff'
```

**Where the seed comes from.** Not from what is fashionable: cream, near-black with one acid accent and the framework indigo are all defaults. Take it from something the product owns or the brief names: a product photo, the packaging, the shopfront, a material, a place, or one of the brief's references captured with `shot.mjs`. `extract` reads a PNG (8-bit, not interlaced) and returns its dominant colours with their share, OKLCH lightness and chroma, plus `seeds`: the coloured, mid-light areas that work as an accent. A near-neutral image returns no seeds and says so; take the accent from a second source. Run `extract` on two or three sources and compare before choosing. Two seeds give a two-colour palette: `generate` fits the second as a `secondary` role and checks it on both grounds.

`generate` covers one strategy, restrained: a pale or near-black ground with one or two accents. If the [colour strategy](direction.md#before-picking-colours-and-theme) is committed, full or drenched, don't start here: put the strong colour on the ground yourself and run `check` on each pair. With a warm seed, look at the light ground before keeping it, because rust on cream is a stock look.

It returns JSON for light and dark themes. It tints the ground from one seed, then mixes toward black or white in sRGB until the accent works on both backgrounds. It also checks the button label, primary and muted text, and control edge. Each theme lists the exact pairs tested. Preserve a locked brand value separately if the generated accent changes. For a full perceptual scale or additional semantic roles, use [colour](color.md).

`check` accepts one or more pairs of opaque three- or six-digit sRGB hex values. It returns the ratio and separate AA results for normal text, large text and required non-text visuals. Evaluate the relevant boolean in JSON. A successful command only means the inputs were processed. For example, `#717783` against white rounds to 4.50 but fails the unrounded 4.5 threshold.

## Verify in context

Use the W3C definitions of [relative luminance](https://www.w3.org/TR/WCAG22/#dfn-relative-luminance), [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Check normal text at 4.5:1 and large text or essential control boundaries at 3:1. Inspect the rendered result in each supported theme and state. For opacity, shadows, gradients or images, measure the actual composite at the weakest spot. Check that meaning survives without colour. Report untested states explicitly.
