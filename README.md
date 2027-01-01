# The cost of a second AI supplier

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Who pays when a second supplier improves the terms of renewal?

Six labs use one AI provider. A public programme pays to keep a rival available and helps the labs prepare to switch. A credible offer can lower the renewal price even if nobody moves.

[Run this lab](https://kimphuctran.github.io/ai-supplier-choice/) · [Download the standalone lab](https://github.com/kimphuctran/ai-supplier-choice/raw/refs/heads/master/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Economic agency after automation: Public ownership and the cost of keeping an alternative AI supplier*  
Kim Phuc Tran · **Under review**

[![Cost of keeping the rival available in the interactive lab](preview.webp)](https://kimphuctran.github.io/ai-supplier-choice/)

### Research origins

A project on responsible purchasing in the clothing industry began in **2020**. This study takes a procurement question into the market for AI services. What is a credible alternative worth when the buyer stays with the same supplier?

My work on purchasing decisions during 2016–2023 led me to ask how much it costs to keep a second option open. In 2026–2027, I completed and shared this lab so readers can compare what the public programme pays with what the labs save at renewal. — Kim Phuc Tran

## A first experiment

Compare the first two presets. Why do the labs get identical price cuts while the programme fits only one budget? Then find the highest affordable coverage in each case.

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Direct spending | Lost receipts | Fiscal cost | Interpretation |
|---|---:|---:|---:|---|
| Public shareholder | €120.00k | €33.60k | €153.60k | Lost receipts put the programme over budget |
| Tax receipts only | €120.00k | €8.40k | €128.40k | The budget covers both costs |
| High moving costs | €228.00k | €27.36k | €255.36k | Direct spending alone exceeds the budget |

Renewal prices fall by €42.00k in total with no departures. The budget has a €8.60k shortfall. Highest affordable slider setting is 55%.

## Research question and assumptions

Economic agency after automation. This example examines how switching costs affect bargaining and how public ownership links a supplier’s price concessions to the budget for maintaining an alternative.

```text
uᵢ(g) = max(20, vᵢ − c(1 − g))   •   Cost = 12 + 6cg + (0.2 + 0.8s) × ½ Σᵢ [uᵢ(g) − uᵢ(0)]
```

| Input | Range | Initial value |
|---|---:|---:|
| Switching cost per lab | 5–50 €k | 30 €k |
| Cost covered | 0–100 % | 60 % |
| Public equity share | 0–100 % | 75 % |
| Public budget | 0–400 €k | 145 €k |

All values are in thousands of euros for one renewal. Each lab can secure 20 independently. Rival offers v are 32, 44, 55, 68, 76 and 88 before switching cost c. Each incumbent contract creates 100. The lab and incumbent split the surplus above the best alternative equally, so every lab stays.

The rival is already available at renewal. Keeping it available costs 12 plus preparation grants covering fraction g of c for all six labs. Lost public receipts compare the new terms with zero grants. The treasury taxes profits at 20% and receives equity share s of the remainder. This illustrative calculation holds offers fixed and measures the fiscal bill. A welfare assessment would need additional evidence.

The numbers describe synthetic scenarios. This interactive example illustrates a research question. It provides no empirical estimates or evidence of real-world effectiveness.

## Run and verify

Save `index.html` and open it in a browser. All computations and exports run locally. No installation, account, internet connection or data upload is required after download.

With Node.js 18 or later, run the model checks and a sweep over the three presets and 81 combinations of control settings.

```bash
node model.test.js
node scenarios.test.js
```

The standalone page embeds the same calculation as `model.js`. After editing the model, use `node sync.js` to refresh the embedded copy. The README table and screenshot reflect the original settings.

[Explore the research software collection](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Related experiments in this repository

- [Distributed HCLM and information value](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/) · When should a team fund two data sources it would reject separately? [Source and assumptions](https://github.com/kimphuctran/ai-supplier-choice/tree/master/experiments/distributed-hclm)  
  Related manuscript · [*Information-source complementarity and costly verification under model ambiguity*](https://github.com/kimphuctran/ai-supplier-choice/tree/master/experiments/distributed-hclm#related-manuscript)

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
