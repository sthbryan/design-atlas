// The engravings behind topics and skills: one public-domain (CC0) print each, on its own paper.
// Images live in public/plates, already printed in the two inks of their paper, so the browser
// only has to show them: <name>.webp and <name>-wide.webp, each with a smaller -s copy.
// `focus` and `wide` say which part of the print to keep when its box crops it.
export const PAPERS = {
  blue: { paper: '#B7C9D6', ink: '#17283A' },
  green: { paper: '#1D3B30', ink: '#DBE8D6' },
  ochre: { paper: '#DBA63D', ink: '#2A1A06' },
  ox: { paper: '#74261F', ink: '#F8D9C9' },
  black: { paper: '#171614', ink: '#E9E6E0' },
  pink: { paper: '#EAB9AD', ink: '#3D130F' },
  grey: { paper: '#D9DAD6', ink: '#1B1C1B' },
  navy: { paper: '#1C2B52', ink: '#D5DEF5' },
};

export const PLATES = {
  'inspiration': { paper: 'black', why: 'Everything on the table, waiting for an idea', title: 'Melencolia I', artist: 'Albrecht Dürer', date: '1514', href: 'https://clevelandart.org/art/1926.211', focus: '75% 40%', wide: '80% 40%' },
  'galleries': { paper: 'pink', why: 'A crowd at the print shop window', title: 'Delpech Lithographic Print Shop', artist: 'Carle Vernet', date: 'c. 1818', href: 'https://clevelandart.org/art/1941.251' },
  'landing-pages': { paper: 'ochre', why: 'A title page on a curtain', title: 'Frontispiece', artist: 'Jacques Callot', date: '1621', href: 'https://clevelandart.org/art/1991.97', focus: '50% 0%', wide: '50% 0%' },
  'navigation': { paper: 'blue', why: 'Rome, every street of it', title: 'Nuova pianta di Roma', artist: 'Giovanni Battista Nolli', date: '1748', href: 'https://clevelandart.org/art/2020.276.11' },
  'page-sections': { paper: 'grey', why: 'The lower edge of a map, designed too', title: 'Nuova pianta di Roma', artist: 'Giovanni Battista Nolli', date: '1748', href: 'https://clevelandart.org/art/2020.276.2', focus: '35% 30%', wide: '40% 30%' },
  'ux-patterns': { paper: 'green', why: 'One very consequential choice', title: 'Adam and Eve', artist: 'Albrecht Dürer', date: '1504', href: 'https://clevelandart.org/art/1958.111', focus: '50% 30%', wide: '50% 40%' },
  'components': { paper: 'ox', why: 'Ornament sold as reusable parts', title: 'Ornament Panel: Mars, God of Battles', artist: 'Nicoletto da Modena', date: 'c. 1507', href: 'https://clevelandart.org/art/1963.461' },
  'ai-interfaces': { paper: 'navy', why: 'You ask, the sibyl answers', title: 'A Sibyl', artist: 'Bartolommeo Coriolano', date: '1640', href: 'https://clevelandart.org/art/1923.110', focus: '45% 0%', wide: '50% 0%' },
  'documentation': { paper: 'grey', why: 'A good room to read in', title: 'St. Jerome in his Study', artist: 'Albrecht Dürer', date: '1514', href: 'https://clevelandart.org/art/1972.29', focus: '50% 40%', wide: '50% 40%' },
  'motion': { paper: 'ochre', why: 'A gallop, stopped', title: 'The Jockey', artist: 'Henri de Toulouse-Lautrec', date: '1899', href: 'https://clevelandart.org/art/1967.234', focus: '50% 30%', wide: '50% 14%' },
  '3d-and-shaders': { paper: 'blue', why: 'A solid that still puzzles geometers', title: 'Melencolia I (detail)', artist: 'Albrecht Dürer', date: '1514', href: 'https://clevelandart.org/art/1926.211' },
  'typography-and-styles': { paper: 'ox', why: 'D is for Dandy', title: 'An Alphabet: D is for Dandy', artist: 'William Nicholson', date: '1897', href: 'https://clevelandart.org/art/2010.629', focus: '40% 0%', wide: '50% 0%' },
  'color': { paper: 'pink', why: 'A peacock, in black and white', title: 'Arabesque with Peacock, Parakeet, Dogs and Insects', artist: 'Valentin Sezenius', date: '1626', href: 'https://clevelandart.org/art/1955.163' },
  'design-md': { paper: 'grey', why: 'Drawn from a written description', title: 'The Rhinoceros', artist: 'Albrecht Dürer', date: '1515', href: 'https://clevelandart.org/art/1993.9', focus: '95% 50%', wide: '100% 0%' },
  'assets': { paper: 'green', why: 'One elephant, ready to use', title: 'An Elephant with Howdah', artist: 'Martin Schongauer', date: 'c. 1485', href: 'https://clevelandart.org/art/1927.199', focus: '10% 40%', wide: '50% 30%' },
  'icons': { paper: 'blue', why: 'Who you are, in one mark', title: 'Coat of Arms of Johann Stabius', artist: 'Wolf Traut', date: 'after 1500 (printed later)', href: 'https://clevelandart.org/art/1925.147', focus: '50% 0%', wide: '50% 20%' },
  'sound': { paper: 'ochre', why: 'Two trumpets at once', title: 'Man with Two Trumpets', artist: 'Hieronymus Hopfer', date: 'c. 1515–63', href: 'https://clevelandart.org/art/1925.623', focus: '75% 40%', wide: '40% 30%' },
  'agents-and-prompts': { paper: 'black', why: 'The magician gives instructions', title: 'Scherzi di Fantasia: Seated Magician, boy and four figures', artist: 'Giovanni Battista Tiepolo', date: '1750–60', href: 'https://clevelandart.org/art/1924.528' },
  'agent-skills': { paper: 'navy', why: 'A puppet made from a bucket', title: 'A Puppet Made from a Bucket', artist: 'Mizuno Toshikata', date: '1894', href: 'https://clevelandart.org/art/2017.75', focus: '45% 20%', wide: '50% 40%' },
  'data-viz': { paper: 'pink', why: 'Reading the sky for patterns', title: 'Astrology', artist: 'Master of the E-Series Tarocchi', date: 'before 1467', href: 'https://clevelandart.org/art/1924.432.29', focus: '60% 0%', wide: '60% 10%' },
  'design-tokens': { paper: 'green', why: 'One pattern, used everywhere', title: 'Panel of Ornament', artist: 'Lucas van Leyden', date: '1528', href: 'https://clevelandart.org/art/1922.499' },
  'email': { paper: 'ox', why: 'Mercury, the messenger', title: 'Mercury', artist: 'Master of the E-Series Tarocchi', date: 'before 1467', href: 'https://clevelandart.org/art/1924.432.42', focus: '35% 0%', wide: '40% 0%' },
  'accessibility': { paper: 'blue', why: 'Start with the hands', title: 'Study of Hands', artist: 'Alphonse Legros', date: 'c. 1857–1911', href: 'https://clevelandart.org/art/1947.466' },
  'studio': { paper: 'black', why: 'A print workshop, everyone busy', title: 'Sculptura in Aes, The Workshop of an Engraver', artist: 'Johannes Stradanus', date: 'c. 1591', href: 'https://clevelandart.org/art/2019.33', focus: '30% 40%', wide: '50% 40%' },
  'research': { paper: 'blue', why: 'Everyone brought a book', title: 'An Assembly of Scholars', artist: 'Marco Dente', date: 'c. 1515/1527', href: 'https://clevelandart.org/art/1926.441' },
  'ui': { paper: 'ox', why: 'Everything fits the frame', title: 'No. 1: Title Page', artist: 'Gabriel Huquier', date: 'c. 1736', href: 'https://clevelandart.org/art/1953.671' },
  'slop': { paper: 'ochre', why: 'The ox-elephant, a very promising breed', title: 'The ox-elephant, a new and very promising breed', artist: 'Honoré Daumier', date: '1856', href: 'https://clevelandart.org/art/2009.505', focus: '55.00000000000001% 20%', wide: '90% 20%' },
  'voice': { paper: 'green', why: 'Rhetoric herself', title: 'Rhetoric', artist: 'Master of the E-Series Tarocchi', date: 'before 1467', href: 'https://clevelandart.org/art/1924.432.23', focus: '50% 0%', wide: '50% 0%' },
};

export const printHtml = (name, { wide = false, eager = false, sizes } = {}) => {
  const { focus = '50% 50%', wide: wideFocus = '50% 50%' } = PLATES[name];
  const file = `/plates/${name}${wide ? '-wide' : ''}`;
  const [small, large] = wide ? [760, 1360] : [440, 820];
  return `<div class="print"><img src="${file}-s.webp" srcset="${file}-s.webp ${small}w, ${file}.webp ${large}w" sizes="${sizes ?? (wide ? '(max-width: 760px) 100vw, 50vw' : '320px')}" alt="" decoding="async" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} style="object-position:${wide ? wideFocus : focus}"></div>`;
};

export const plateCredit = (name) => {
  const { title, artist, date } = PLATES[name];
  return `${title}, ${artist}, ${date}. Cleveland Museum of Art, CC0`;
};

export const creditHtml = (name) => `<p class="cr">${PLATES[name].why}.<br><a href="${PLATES[name].href}">${plateCredit(name)}</a></p>`;
