#!/usr/bin/env node
const AXES = {
  ground: [
    'white or a near-neutral, with colour only inside the content',
    'dark, in a hue taken from the subject instead of black',
    'one saturated colour across the first screen',
    'an image or a material fills the first screen and sets the palette',
    'two or more fields of different colour that divide the page',
    'white or plain grey with black text; one ink appears only where something can be chosen or changes',
  ],
  type: [
    'a serif does the headlines and the reading',
    'a light or regular weight at a large size; no bold headline',
    'one family at two sizes only; position and space carry the hierarchy',
    'a wide or very condensed display face against a plain text face',
    'a slab, typewriter or monospaced voice where the content is records or instructions',
    'a drawn, lettered or eccentric display face used for a few words',
    'a humanist or rounded sans in medium weights, with small calm headings',
  ],
  opening: [
    'words only: the sentence is the design',
    'the place, person or product shown large, with little text',
    'a dense, useful list or table of what is on offer',
    'the first step of the task itself, ready to fill in',
    'a sequence the reader moves through',
    'one figure, date or fact and what it means',
    'an object or diagram that explains the offer',
  ],
  composition: [
    'a centred axis',
    'a narrow text column with wide, active margins',
    'an uneven split where the smaller side leads',
    'edge-to-edge horizontal bands of unequal height',
    'a tight grid of many small parts',
    'the headline low or at the end of the first screen, after the evidence',
    'layers that overlap across the fold',
  ],
  treatment: [
    'photographic: crops, scale and light do the work',
    'typographic: no pictures, only letters, numerals and rules',
    'drawn by hand or with a visible tool mark',
    'textured or printed: grain, paper, cloth, halftone',
    'dimensional: light, shadow and material',
    'technical line work: plans, sections, annotations',
    'flat shapes in few colours',
  ],
  shape: [
    'square corners, with colour or depth doing the grouping',
    'one generous radius on everything people press or open',
    'fully round controls beside straight-edged content',
    'one small radius everywhere; shape stays unnoticed',
    'large soft panels, with tighter corners inside them',
    'an outline taken from an object in the subject, used once or twice',
    'no boxes: space and alignment do the grouping',
  ],
};

const WORK_AXES = ['ground', 'type', 'treatment', 'shape'];

const HELP = `Usage: node scripts/deal.mjs --seed "<project> <date>" [options]

Deals one starting point per axis for an open visual direction, so two briefs
don't begin from the same habits. The same seed always deals the same hand. It
names decisions, never values: colours, fonts and sizes still come from the
subject and the references. The no-pictures treatment is replaced when another
axis needs pictures. Works offline and writes nothing.

Options:
  --seed TEXT        project name and date; with no name, the sector and place
  --redeal A,B       draw these axes again (at most two), when the brief, the
                     brand or the content rules the first draw out
  --screen KIND      page (default) deals every axis; work leaves out opening
                     and composition, which the task decides on a table, a
                     queue, a form, settings or any app screen
  --list             print every option of every axis
  --help             show this text

Axes: ${Object.keys(AXES).join(', ')}.
Output JSON: seed, screen, hand {axis: option}, redealt [axis].
Exit codes: 0 done, 2 bad arguments.`;

function die(message) {
  process.stderr.write(`deal: ${message}\n`);
  process.exit(2);
}

function hash(text) {
  let h = 0x811c9dc5;
  for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0), 0x01000193) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

const argv = process.argv.slice(2);
let seed = null;
let redeal = [];
let screen = 'page';
for (let i = 0; i < argv.length; i += 1) {
  const arg = argv[i];
  if (arg === '--help') {
    process.stdout.write(`${HELP}\n`);
    process.exit(0);
  } else if (arg === '--list') {
    process.stdout.write(`${JSON.stringify(AXES, null, 2)}\n`);
    process.exit(0);
  } else if (['--seed', '--redeal', '--screen'].includes(arg)) {
    const value = argv[i + 1];
    if (!value || value.startsWith('--')) die(`${arg} needs a value.`);
    if (arg === '--seed') seed = value.trim();
    else if (arg === '--screen') screen = value.trim();
    else redeal = [...new Set(value.split(',').map((v) => v.trim()))];
    i += 1;
  } else die(`unknown argument ${arg}. Run --help.`);
}
if (!seed) die('--seed is required. Run --help.');
if (!['page', 'work'].includes(screen)) die(`--screen is page or work, not ${screen}.`);
const dealt = Object.keys(AXES).filter((axis) => screen === 'page' || WORK_AXES.includes(axis));
const unknown = redeal.filter((a) => !dealt.includes(a));
if (unknown.length) die(`unknown axis ${unknown.join(', ')}; use ${dealt.join(', ')}.`);
if (redeal.length > 2) die('redeal at most two axes; with more, the hand is just your own habits again.');

const PICTURES = [AXES.ground[3], AXES.opening[1], AXES.opening[6]];
const NO_PICTURES = AXES.treatment[1];
const hand = {};
for (const axis of dealt) {
  const options = AXES[axis];
  const first = hash(`${seed}\u0000${axis}`) % options.length;
  const step = 1 + (hash(`${seed}\u0000${axis}\u0000again`) % (options.length - 1));
  const needsPictures = Object.values(hand).some((option) => PICTURES.includes(option));
  const settle = (i) => (needsPictures && options[i] === NO_PICTURES ? (i + 1) % options.length : i);
  let drawn = settle(first);
  if (redeal.includes(axis)) {
    const again = settle((first + step) % options.length);
    drawn = again === drawn ? settle((again + 1) % options.length) : again;
  }
  hand[axis] = options[drawn];
}
process.stdout.write(`${JSON.stringify({ seed, screen, hand, redealt: redeal }, null, 2)}\n`);
