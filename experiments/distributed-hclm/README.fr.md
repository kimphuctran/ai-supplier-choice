# HCLM distribué et valeur de l’information

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Quand financer ensemble deux sources de données que l’on écarterait séparément ?

Une équipe de répartition peut acheter des données de commandes et des bulletins de circulation. Les retards viennent surtout des pics de demande ou des embouteillages. Fixez le prix et l’effort disponible pour évaluer le gain dans le scénario le moins favorable.

[Ouvrir le laboratoire](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/ai-supplier-choice/raw/refs/heads/master/experiments/distributed-hclm/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Information-source complementarity and costly verification under model ambiguity*  
Kim Phuc Tran · **En cours d’évaluation**

[![Meilleur gain net garanti selon le prix](preview.webp)](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/?lang=fr)

### Origine de la recherche

Ces travaux prolongent les recherches sur la surveillance des procédés et l’erreur de mesure engagées en **2014**. Quelle valeur l’achat conjoint de deux sources apporte-t-il si la cause d’un retard reste incertaine ?

L’expérience s’appuie sur le manuscrit antérieur *Distributed Human-Centered Learning Mechanics identifies when information sources are jointly valuable*. Elle isole le choix des sources avant que l’équipe finance une vérification complémentaire.

## Première expérience

Partez du scénario « Ensemble seulement » et augmentez le prix jusqu’à l’arrêt des achats. Fixez le gain du trafic à 3. Existe-t-il encore un prix où seule la combinaison est rentable ?

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Données de commandes | Bulletins de circulation | Gain net | Interprétation |
|---|---:|---:|---:|---|
| Ensemble seulement | 2.65 | 1.69 | 4.94 | Seule la combinaison garantit un gain positif. |
| Prix bas | 4.00 | 2.00 | 18.00 | Chaque source est rentable seule et les combiner rapporte davantage. |
| Trop cher | 0.00 | 0.00 | 0.00 | L’équipe devrait renoncer aux deux achats. |

La meilleure source seule rapporte 0.00 crédits nets. Au prix de 3, aucune source seule ne dégage de bénéfice. Les combiner porte le seuil de rentabilité à environ 7.28 crédits par unité.

## Question de recherche et hypothèses

La mécanique distribuée de l’apprentissage centré sur l’humain (HCLM) étudie comment l’incertitude sur la valeur de l’information peut rentabiliser un ensemble de sources dont aucune ne couvre seule ses coûts.

```text
V = min(ax + 3y, 3x + by) − p(x + y) − (x² + y²)/2    ·    x, y ≥ 0 and x + y ≤ B
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Commandes en pic de demande | 3–15 credits | 10 credits |
| Trafic en cas de bouchons | 3–15 credits | 14 credits |
| Prix par unité d’effort | 0–15 credits | 5 credits |
| Budget d’effort commun | 0–18 units | 8 units |

Les efforts x et y portent sur les commandes et le trafic. Les gains unitaires valent (a, 3) en pic de demande et (3, b) en cas de bouchons. Chaque source coûte p par unité, plus la moitié du carré de l’effort pour le traitement. Le budget B peut rester en partie inutilisé.

À chaque prix, l’équipe maximise le plus faible des deux gains nets. Chaque source seule garantit 3 crédits par unité avant frais. Les combiner peut relever ce plancher. L’effort est divisible, les gains fictifs et seules deux causes de retard sont envisagées.

Les chiffres proviennent de scénarios simulés qui illustrent une question de recherche. Ils ne constituent ni des estimations empiriques ni une preuve d’efficacité sur le terrain.

## Exécution et vérification

Enregistrez `index.html` et ouvrez-le dans un navigateur. Les calculs et les exports s’effectuent en local. Après téléchargement, aucune installation, connexion Internet, création de compte ou transmission de données n’est nécessaire.

Avec Node.js 18 ou une version ultérieure, vérifiez le modèle et testez les trois scénarios prédéfinis ainsi que les 81 combinaisons de paramètres.

```bash
node model.test.js
node scenarios.test.js
```

La page autonome reprend le calcul de `model.js`. Après toute modification du modèle, lancez `node sync.js` pour actualiser la copie intégrée. Le tableau et la capture d’écran du README correspondent aux paramètres initiaux.

[Parcourir les logiciels de recherche](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
