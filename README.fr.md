# Le coût d’un second fournisseur d’IA

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Qui paie quand un second fournisseur améliore les conditions de renouvellement ?

Six laboratoires ont le même fournisseur d’IA. Un programme public finance le maintien d’un concurrent et aide les laboratoires à préparer la transition. Une offre crédible peut faire baisser le prix du renouvellement même si personne ne change de fournisseur.

[Ouvrir le laboratoire](https://kimphuctran.github.io/ai-supplier-choice/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/ai-supplier-choice/raw/refs/heads/master/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Economic agency after automation: Public ownership and the cost of keeping an alternative AI supplier*  
Kim Phuc Tran · **En cours d’évaluation**

[![Coût du maintien d’un concurrent](preview.webp)](https://kimphuctran.github.io/ai-supplier-choice/?lang=fr)

### Origine de la recherche

Un projet sur les achats responsables dans l’habillement a débuté en **2020**. Sur le marché de l’IA, que vaut une solution de rechange crédible pour un client qui conserve son fournisseur ?

## Première expérience

Comparez les deux premiers scénarios. Pourquoi les mêmes remises respectent-elles le budget dans un seul cas ? Trouvez ensuite la couverture maximale finançable pour chacun.

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Dépenses directes | Manque à gagner | Coût budgétaire | Interprétation |
|---|---:|---:|---:|---|
| État actionnaire | 120.00 k€ | 33.60 k€ | 153.60 k€ | Les pertes de recettes font dépasser le budget |
| Recettes fiscales seules | 120.00 k€ | 8.40 k€ | 128.40 k€ | Le budget couvre les deux coûts |
| Transition coûteuse | 228.00 k€ | 27.36 k€ | 255.36 k€ | Les seules dépenses directes dépassent le budget |

Sans aucun départ, le prix total des renouvellements baisse de 42.00 k€. Il manque 8.60 k€. La couverture maximale finançable avec le curseur est de 55 %.

## Question de recherche et hypothèses

Capacité d’action économique après l’automatisation. L’exercice étudie l’effet des coûts de transition sur la négociation et le lien, via l’actionnariat public, entre les remises du fournisseur et le budget nécessaire au maintien d’une autre offre.

```text
uᵢ(g) = max(20, vᵢ − c(1 − g))   •   Cost = 12 + 6cg + (0.2 + 0.8s) × ½ Σᵢ [uᵢ(g) − uᵢ(0)]
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Coût de transition par labo | 5–50 €k | 30 €k |
| Part prise en charge | 0–100 % | 60 % |
| Part du capital public | 0–100 % | 75 % |
| Budget public | 0–400 €k | 145 €k |

Les montants sont en milliers d’euros pour un renouvellement. Chaque labo peut obtenir 20 par ses propres moyens. Les offres concurrentes v valent 32, 44, 55, 68, 76 et 88 avant le coût de transition c. Chaque contrat en cours crée 100. Le labo et son fournisseur se partagent à parts égales le surplus par rapport à la meilleure alternative. Tous les labos restent.

Le concurrent est déjà disponible au renouvellement. Son maintien coûte 12, plus des aides couvrant une fraction g de c pour les six labos. Les pertes de recettes se mesurent par rapport à l’absence d’aides. L’État prélève 20 % des bénéfices puis perçoit sa part s du solde. Ce calcul illustratif fixe les offres et mesure le coût budgétaire. Évaluer le bien-être collectif exigerait d’autres données.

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

## Expériences associées dans ce dépôt

- [HCLM distribué et valeur de l’information](https://kimphuctran.github.io/ai-supplier-choice/experiments/distributed-hclm/?lang=fr) · Quand financer ensemble deux sources de données que l’on écarterait séparément ? [Code et hypothèses](https://github.com/kimphuctran/ai-supplier-choice/tree/master/experiments/distributed-hclm)  
  Manuscrit associé · [*Information-source complementarity and costly verification under model ambiguity*](https://github.com/kimphuctran/ai-supplier-choice/tree/master/experiments/distributed-hclm#related-manuscript)

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
