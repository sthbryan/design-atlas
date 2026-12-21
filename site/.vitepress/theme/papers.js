import { PAPERS, PLATES } from './plates.js';

// Every topic and skill prints on its own paper; these classes set --paper and --ink.
export const paperClass = (name) => `paper-${PLATES[name].paper}`;

export const papersCss = Object.entries(PAPERS)
  .map(([name, { paper, ink }]) => `.paper-${name}{--paper:${paper};--ink:${ink}}`)
  .join('');
