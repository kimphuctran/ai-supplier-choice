# De kosten van een tweede AI-leverancier

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Wie betaalt als een tweede leverancier betere verlengingsvoorwaarden oplevert?

Zes labs gebruiken dezelfde AI-leverancier. Een overheidsprogramma houdt een concurrent beschikbaar en helpt de labs een overstap voor te bereiden. Een geloofwaardig aanbod kan de verlengingsprijs verlagen, ook als niemand overstapt.

[Open het lab](https://kimphuctran.github.io/ai-supplier-choice/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/ai-supplier-choice/raw/refs/heads/master/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Economic agency after automation: Public ownership and the cost of keeping an alternative AI supplier*  
Kim Phuc Tran · **In beoordeling**

[![Kosten om de concurrent beschikbaar te houden](preview.webp)](https://kimphuctran.github.io/ai-supplier-choice/?lang=nl)

### Achtergrond van het onderzoek

Het project over verantwoord inkopen in de kledingsector begon in **2020**. Wat is een geloofwaardig alternatief op de markt voor AI-diensten waard wanneer de klant bij dezelfde leverancier blijft?

## Een eerste experiment

Vergelijk de eerste twee scenario’s. Waarom krijgen de labs dezelfde korting terwijl het programma maar in één budget past? Zoek voor beide de hoogste betaalbare vergoeding.

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Directe uitgaven | Gederfde inkomsten | Begrotingskosten | Interpretatie |
|---|---:|---:|---:|---|
| Overheid als aandeelhouder | € 120.00 dzd. | € 33.60 dzd. | € 153.60 dzd. | Door het inkomstenverlies wordt het budget overschreden |
| Alleen belastingen | € 120.00 dzd. | € 8.40 dzd. | € 128.40 dzd. | Het budget dekt beide kosten |
| Hoge overstapkosten | € 228.00 dzd. | € 27.36 dzd. | € 255.36 dzd. | Alleen de directe uitgaven overschrijden al het budget |

Zonder overstappers daalt de totale verlengingsprijs met € 42.00 duizend. Het tekort is € 8.60 duizend. De hoogste betaalbare stand is 55%.

## Onderzoeksvraag en aannames

Economische handelingsruimte na automatisering. Dit voorbeeld laat zien hoe overstapkosten de onderhandelingen beïnvloeden en hoe een overheidsbelang de prijskortingen van de leverancier koppelt aan het budget om een alternatief beschikbaar te houden.

```text
uᵢ(g) = max(20, vᵢ − c(1 − g))   •   Cost = 12 + 6cg + (0.2 + 0.8s) × ½ Σᵢ [uᵢ(g) − uᵢ(0)]
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Overstapkosten per lab | 5–50 €k | 30 €k |
| Vergoed aandeel | 0–100 % | 60 % |
| Aandelenbelang overheid | 0–100 % | 75 % |
| Overheidsbudget | 0–400 €k | 145 €k |

Alle bedragen zijn in duizenden euro’s per verlenging. Elk lab kan zelfstandig 20 behalen. De concurrerende aanbiedingen v bedragen 32, 44, 55, 68, 76 en 88 vóór overstapkosten c. Elk bestaand contract levert 100 op. Het lab en de huidige leverancier delen het surplus boven het beste alternatief gelijk. Alle labs blijven.

De concurrent is bij verlenging al beschikbaar. Dat kost 12 plus subsidies ter voorbereiding die voor alle zes labs een fractie g van c vergoeden. Het inkomstenverlies wordt gemeten ten opzichte van de situatie zonder subsidie. De overheid heft 20% winstbelasting en ontvangt aandeel s van het restant. De berekening houdt de aanbiedingen constant en meet de begrotingskosten. Een welvaartsanalyse vereist meer gegevens.

De cijfers komen uit gesimuleerde scenario’s die een onderzoeksvraag illustreren. Ze zijn geen empirische schattingen en tonen de effectiviteit in de praktijk niet aan.

## Uitvoeren en controleren

Sla `index.html` op en open het bestand in een browser. Alle berekeningen en exports gebeuren lokaal. Na het downloaden zijn geen installatie, account, internetverbinding of gegevensupload nodig.

Gebruik Node.js 18 of hoger om het model, de drie voorbeeldscenario’s en de 81 parametercombinaties te controleren.

```bash
node model.test.js
node scenarios.test.js
```

De zelfstandige pagina bevat dezelfde berekening als `model.js`. Voer na een wijziging in het model `node sync.js` uit om de ingesloten versie bij te werken. De tabel en de schermafbeelding in de README tonen de oorspronkelijke instellingen.

[Bekijk de onderzoekssoftware](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Verwante experimenten in deze repository

- [Gedistribueerde HCLM en de waarde van informatie](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/?lang=nl) · Wanneer loont het om twee databronnen te bekostigen die elk apart zouden afvallen? [Broncode en aannames](https://github.com/kimphuctran/ai-supplier-choice/tree/master/experiments/distributed-hclm)  
  Bijbehorend manuscript · [*Information-source complementarity and costly verification under model ambiguity*](https://github.com/kimphuctran/ai-supplier-choice/tree/master/experiments/distributed-hclm#related-manuscript)

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
