import plans from '../data/plans.json';

export function Pricing() {
  return <section id="pricing">{plans.length} plans</section>;
}
