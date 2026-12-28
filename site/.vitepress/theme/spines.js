// The hero painting, cut into book spines that open a review. The same seed gives the same shelf on
// the server and in the browser. style.css places the picture behind each spine from --x, its left edge.
export function spinesHtml(books) {
  let state = 4;
  const next = () => ((state = (state * 16807) % 2147483647) / 2147483647);
  const widths = books.map(() => 0.8 + next() * 0.45);
  const total = widths.reduce((sum, width) => sum + width);
  let x = 0;
  return widths.map((width, i) => {
    const share = (width / total) * 100;
    // The link stays still and the spine inside it rises, so the pointer never loses it.
    const spine = `<a href="/sites/${books[i][0]}" tabindex="-1" style="--x:${x.toFixed(2)};--w:${share.toFixed(2)};--i:${i};height:${(82 + next() * 18).toFixed(1)}%"><i></i></a>`;
    x += share;
    return spine;
  }).join('');
}
