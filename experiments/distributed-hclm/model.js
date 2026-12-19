// Two data streams, two possible drivers of delays and one acquisition budget.
const model = {
  title: 'Distributed HCLM and information value',
  area: 'Information economics',
  question: 'When should a team fund two data sources it would reject separately?',
  description: 'A dispatch team can buy order data and traffic reports. Either demand surges or congestion drives most delays. Choose a price and an effort budget to see what the team can earn under the less favourable explanation.',
  reference: 'Distributed Human-Centered Learning Mechanics (HCLM) examines how uncertainty about the value of information can make a group of sources worth acquiring even when each one alone fails to cover its cost.',
  controls: [
    ['Order data in a surge', 'credits', 3, 15, 1, 10],
    ['Traffic in congestion', 'credits', 3, 15, 1, 14],
    ['Price per effort unit', 'credits', 0, 15, 0.5, 5],
    ['Shared effort budget', 'units', 0, 18, 0.5, 8]
  ],
  presets: [
    ['Only together', [10, 14, 5, 8]],
    ['Low price', [7, 11, 1, 6]],
    ['Too expensive', [8, 10, 7, 8]]
  ],
  chart: 'Best guaranteed net return by price',
  x: 'Price per effort unit',
  y: 'Net credits',
  formula: 'V = min(ax + 3y, 3x + by) − p(x + y) − (x² + y²)/2    ·    x, y ≥ 0 and x + y ≤ B',
  notes: [
    'Order and traffic effort are x and y. The returns per unit for these sources are (a, 3) in a demand surge and (3, b) in congestion. Each source costs p per unit plus half its squared effort for processing. The team may leave some of its budget B unused.',
    'At each price the team maximises the smaller net return across the two scenarios. Each source alone guarantees 3 credits per unit before costs. Mixing them can raise that floor. The exercise assumes divisible effort, invented returns and only two possible explanations for delays.'
  ],
  exercise: 'Start with Only together and raise the price until the team stops buying. Set the traffic return to 3 and check whether any price still makes the pair profitable when neither source pays alone.',
  run([a, b, price, budget]) {
    const floor = 3;
    const spread = a + b - 2 * floor;
    const share = spread ? (b - floor) / spread : 0.5;
    const threshold = floor + (a - floor) * share;
    const clip = (u, cap) => Math.min(cap, Math.max(0, u));
    function optimise(p) {
      const single = clip(floor - p, budget);
      const solo = (floor - p) * single - single ** 2 / 2;
      let best = { x: 0, y: 0, value: 0, solo };
      function consider(x, y) {
        const gross = Math.min(a * x + floor * y, floor * x + b * y);
        const value = gross - p * (x + y) - (x * x + y * y) / 2;
        if (value > best.value) best = { x, y, value, solo };
      }
      // At a tie, the two gross returns agree along a ray. Optimise effort there.
      const curvature = share ** 2 + (1 - share) ** 2;
      const t = clip((threshold - p) / curvature, budget);
      consider(t * share, t * (1 - share));
      // Else one scenario binds. Project its unconstrained maximum onto the
      // feasible triangle, then evaluate the smaller of the two returns.
      for (const [u, v] of [[a, floor], [floor, b]]) {
        let x = Math.max(0, u - p);
        let y = Math.max(0, v - p);
        if (x + y > budget) {
          x = clip((budget + u - v) / 2, budget);
          y = budget - x;
        }
        consider(x, y);
      }
      return best;
    }
    const result = optimise(price);
    const labels = Array.from({length: 31}, (_, i) => i / 2);
    const outcomes = labels.map(optimise);
    const fmt = n => n.toFixed(n > 0 && n < 0.01 ? 4 : 2);
    const verdict = budget === 0 ? 'There is no effort available.'
      : !result.value ? 'The team should skip both purchases.'
      : !result.solo ? 'Only the pair earns a positive guaranteed return.'
      : 'Either source pays alone and the pair earns more.';
    const detail = budget === 0
      ? 'A zero budget rules out any purchase. Increase it to compare the sources across prices.'
      : 'The best single source nets ' + fmt(result.solo) + ' credits. ' +
        (threshold > floor
          ? 'A price of 3 wipes out all profit from either source alone. Combining them raises the break-even price to about ' + fmt(threshold) + ' credits per unit.'
          : 'At least one source has no special advantage. Both options need a price below 3 to earn a positive return.');
    return {
      metrics: [
        ['Order data', fmt(result.x), 'Effort units allocated'],
        ['Traffic reports', fmt(result.y), 'Effort units allocated'],
        ['Net return', fmt(result.value), 'Credits in the weaker scenario']
      ],
      verdict, detail, labels,
      lines: [
        ['Both available', outcomes.map(r => r.value)],
        ['One source only', outcomes.map(r => r.solo)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
