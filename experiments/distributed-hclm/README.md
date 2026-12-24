# Distributed HCLM and information value

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## When should a team fund two data sources it would reject separately?

A dispatch team can buy order data and traffic reports. Either demand surges or congestion drives most delays. Choose a price and an effort budget to see what the team can earn under the less favourable explanation.

[Run this lab](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/) · [Download the standalone lab](https://github.com/kimphuctran/ai-supplier-choice/raw/refs/heads/master/experiments/distributed-hclm/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Information-source complementarity and costly verification under model ambiguity*  
Kim Phuc Tran · **Under review**

[![Best guaranteed net return by price in the interactive lab](preview.webp)](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/)

### Research origins

The statistical foundations date to work on process monitoring and measurement error that began in **2014**. This study considers the value of acquiring two sources together when the team cannot tell which explanation for a delay is right.

The linked experiment draws on the earlier manuscript *Distributed Human-Centered Learning Mechanics identifies when information sources are jointly valuable*. It isolates the choice of which sources to acquire before a team pays for additional verification.

## A first experiment

Start with Only together and raise the price until the team stops buying. Set the traffic return to 3 and check whether any price still makes the pair profitable when neither source pays alone.

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Order data | Traffic reports | Net return | Interpretation |
|---|---:|---:|---:|---|
| Only together | 2.65 | 1.69 | 4.94 | Only the pair earns a positive guaranteed return. |
| Low price | 4.00 | 2.00 | 18.00 | Either source pays alone and the pair earns more. |
| Too expensive | 0.00 | 0.00 | 0.00 | The team should skip both purchases. |

The best single source nets 0.00 credits. A price of 3 wipes out all profit from either source alone. Combining them raises the break-even price to about 7.28 credits per unit.

## Research question and assumptions

Distributed Human-Centered Learning Mechanics (HCLM) examines how uncertainty about the value of information can make a group of sources worth acquiring even when each one alone fails to cover its cost.

```text
V = min(ax + 3y, 3x + by) − p(x + y) − (x² + y²)/2    ·    x, y ≥ 0 and x + y ≤ B
```

| Input | Range | Initial value |
|---|---:|---:|
| Order data in a surge | 3–15 credits | 10 credits |
| Traffic in congestion | 3–15 credits | 14 credits |
| Price per effort unit | 0–15 credits | 5 credits |
| Shared effort budget | 0–18 units | 8 units |

Order and traffic effort are x and y. The returns per unit for these sources are (a, 3) in a demand surge and (3, b) in congestion. Each source costs p per unit plus half its squared effort for processing. The team may leave some of its budget B unused.

At each price the team maximises the smaller net return across the two scenarios. Each source alone guarantees 3 credits per unit before costs. Mixing them can raise that floor. The exercise assumes divisible effort, invented returns and only two possible explanations for delays.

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

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
