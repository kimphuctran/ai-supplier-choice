const model = {
  title: 'The cost of a second AI supplier',
  area: 'Public ownership',
  question: 'Who pays when a second supplier improves the terms of renewal?',
  description: 'Six labs use one AI provider. A public programme pays to keep a rival available and helps the labs prepare to switch. A credible offer can lower the renewal price even if nobody moves.',
  reference: 'Economic agency after automation. This example examines how switching costs affect bargaining and how public ownership links a supplier’s price concessions to the budget for maintaining an alternative.',
  controls: [
    ['Switching cost per lab', '€k', 5, 50, 5, 30],
    ['Cost covered', '%', 0, 100, 5, 60],
    ['Public equity share', '%', 0, 100, 5, 75],
    ['Public budget', '€k', 0, 400, 5, 145]
  ],
  presets: [
    ['Public shareholder', [30, 60, 75, 145]],
    ['Tax receipts only', [30, 60, 0, 145]],
    ['High moving costs', [45, 80, 20, 160]]
  ],
  chart: 'Cost of keeping the rival available',
  x: 'Switching cost covered (%)',
  y: '€k',
  formula: 'uᵢ(g) = max(20, vᵢ − c(1 − g))   •   Cost = 12 + 6cg + (0.2 + 0.8s) × ½ Σᵢ [uᵢ(g) − uᵢ(0)]',
  notes: [
    'All values are in thousands of euros for one renewal. Each lab can secure 20 independently. Rival offers v are 32, 44, 55, 68, 76 and 88 before switching cost c. Each incumbent contract creates 100. The lab and incumbent split the surplus above the best alternative equally, so every lab stays.',
    'The rival is already available at renewal. Keeping it available costs 12 plus preparation grants covering fraction g of c for all six labs. Lost public receipts compare the new terms with zero grants. The treasury taxes profits at 20% and receives equity share s of the remainder. This illustrative calculation holds offers fixed and measures the fiscal bill. A welfare assessment would need additional evidence.'
  ],
  exercise: 'Compare the first two presets. Why do the labs get identical price cuts while the programme fits only one budget? Then find the highest affordable coverage in each case.',
  run([cost, coverage, equity, budget]) {
    const offers = [32, 44, 55, 68, 76, 88];
    const publicShare = 0.2 + 0.8 * equity / 100;
    const at = pct => {
      const grant = cost * pct / 100;
      const direct = 12 + offers.length * grant;
      const cuts = offers.reduce((total, v) =>
        total + (Math.max(20, v - cost + grant) - Math.max(20, v - cost)) / 2, 0);
      const lost = publicShare * cuts;
      return { direct, cuts, lost, total: direct + lost };
    };
    const labels = Array.from({ length: 21 }, (_, i) => 5 * i);
    const path = labels.map(at);
    const bill = at(coverage);
    const gap = budget - bill.total;
    const affordable = gap >= -1e-9;
    const verdict = affordable ? 'The budget covers both costs'
      : bill.direct <= budget ? 'Lost receipts put the programme over budget'
      : 'Direct spending alone exceeds the budget';
    const cash = n => '€' + n.toFixed(2) + 'k';
    const target = labels.filter((_, i) => path[i].total <= budget + 1e-9).pop();
    const limit = target === undefined ? 'Even the reservation fee exceeds the budget.'
      : 'Highest affordable slider setting is ' + target + '%.';
    return {
      metrics: [
        ['Direct spending', cash(bill.direct), 'Reservation and preparation grants'],
        ['Lost receipts', cash(bill.lost), 'Tax and dividend reduction'],
        ['Fiscal cost', cash(bill.total), 'Combined cost at ' + coverage + '% coverage']
      ],
      verdict,
      detail: 'Renewal prices fall by ' + cash(bill.cuts) + ' in total with no departures. The budget has ' +
        (affordable ? cash(Math.abs(gap)) + ' left.' : 'a ' + cash(-gap) + ' shortfall.') + ' ' + limit,
      labels,
      lines: [
        ['Fiscal cost', path.map(p => p.total)],
        ['Direct spending', path.map(p => p.direct)],
        ['Budget', labels.map(() => budget)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
