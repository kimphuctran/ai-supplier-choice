# Gedistribueerde HCLM en de waarde van informatie

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Wanneer loont het om twee databronnen te bekostigen die elk apart zouden afvallen?

Een planningsteam kan ordergegevens en verkeersinformatie kopen. De meeste vertraging komt door vraagpieken of files. Kies een prijs en een inzetbudget om te zien wat het team in het minst gunstige scenario verdient.

[Open het lab](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/ai-supplier-choice/raw/refs/heads/master/experiments/distributed-hclm/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Information-source complementarity and costly verification under model ambiguity*  
Kim Phuc Tran · **In beoordeling**

[![Beste gegarandeerde netto-opbrengst per prijs](preview.webp)](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/?lang=nl)

### Achtergrond van het onderzoek

Dit werk bouwt voort op het onderzoek naar procesbewaking en meetfouten uit **2014**. Wat is de waarde van twee bronnen samen als de oorzaak van vertraging onzeker is?

Het experiment bouwt voort op het eerdere manuscript *Distributed Human-Centered Learning Mechanics identifies when information sources are jointly valuable*. Het onderzoekt welke bronnen het team kiest voordat het voor aanvullende verificatie betaalt.

## Een eerste experiment

Begin met ‘Alleen samen’ en verhoog de prijs tot het team niets meer koopt. Zet de verkeersopbrengst op 3. Bestaat er nog een prijs waarbij alleen de combinatie winstgevend is?

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Ordergegevens | Verkeersinformatie | Netto-opbrengst | Interpretatie |
|---|---:|---:|---:|---|
| Alleen samen | 2.65 | 1.69 | 4.94 | Alleen de combinatie garandeert winst. |
| Lage prijs | 4.00 | 2.00 | 18.00 | Elke bron loont apart en samen leveren ze meer op. |
| Te duur | 0.00 | 0.00 | 0.00 | Het team kan beter geen van beide kopen. |

De beste losse bron levert netto 0.00 credits op. Bij een prijs van 3 verdwijnt alle winst per losse bron. De combinatie verhoogt de kostendekkende prijs tot circa 7.28 credits per eenheid.

## Onderzoeksvraag en aannames

Gedistribueerde mensgerichte leermechanica (HCLM) onderzoekt hoe onzekerheid over de waarde van informatie een combinatie van bronnen rendabel kan maken als geen enkele bron op zich de kosten dekt.

```text
V = min(ax + 3y, 3x + by) − p(x + y) − (x² + y²)/2    ·    x, y ≥ 0 and x + y ≤ B
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Orderdata bij een vraagpiek | 3–15 credits | 10 credits |
| Verkeersdata bij files | 3–15 credits | 14 credits |
| Prijs per eenheid inzet | 0–15 credits | 5 credits |
| Gedeeld inzetbudget | 0–18 units | 8 units |

De inzet voor orders en verkeer is x en y. De opbrengsten per eenheid zijn (a, 3) bij een vraagpiek en (3, b) bij files. Elke bron kost p per eenheid plus de helft van de gekwadrateerde inzet voor verwerking. Het team mag een deel van budget B ongebruikt laten.

Bij elke prijs maximaliseert het team de laagste van de twee netto-opbrengsten. Elke bron apart garandeert vóór kosten 3 credits per eenheid. Combineren kan die ondergrens verhogen. De inzet is deelbaar, de opbrengsten zijn fictief en er zijn maar twee mogelijke oorzaken van vertraging.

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

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
