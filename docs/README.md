# Documentation du Projet — Azarour Law Firm

Cet index rassemble l'ensemble des documents de conception et de refonte UI/UX du site web **Azarour Law Firm**, produits selon une démarche structurée **par jalon** avec validation du concepteur à chaque étape.

---

## Index des pages

| Jalon | Document | Objet & Contenu clé | Statut |
| :---: | --- | --- | :---: |
| **1** | [01-besoin.md](01-besoin.md) | **Expression du Besoin Client** — Présentation d'Azarour Law Firm (Tanger, Est. 2010), objectifs métier, cibles, contenus (3 piliers, 7 domaines / 21 sous-services, trajectoire de retournement, 28 clients, formulaire) et attentes d'image. | Validé |
| **2** | [02-analyse.md](02-analyse.md) | **Analyse, Spécifications & Charte Graphique** — État des lieux technique et fonctionnel, architecture de l'information, charte graphique officielle (palette + ratios WCAG 2.1, typographie, monogramme `AA`, grilles, motion) et spécifications (`RF-01` à `RF-07`, `RNF-01` à `RNF-04`). | Validé |
| **3** | [03-critique.md](03-critique.md) | **Critique & Audit UI/UX Détaillé** — Diagnostic structuré et inventaire de **15 critiques numérotées (`CRIT-01` à `CRIT-15`)** classées par sévérité (UI, UX, contenu, conversion et accessibilité WCAG AA). | Validé |
| **4** | [04-ameliorations-ui-ux.md](04-ameliorations-ui-ux.md) | **Plan d'Améliorations UI/UX & Résolution des Critiques** — Architecture cible et matrice 1-à-1 de résolution (`SOL-01` à `SOL-15`) respectant strictement la charte graphique officielle. | Validé |

---

## Parcours de conception

```mermaid
flowchart LR
    J1["Jalon 1<br/>01-besoin.md"] --> J2["Jalon 2<br/>02-analyse.md"]
    J2 --> J3["Jalon 3<br/>03-critique.md"]
    J3 --> J4["Jalon 4<br/>04-ameliorations-ui-ux.md"]
    J4 --> J5["Jalon 5<br/>Site Web Refondu<br/>(HTML / CSS / JS)"]
```

---

## Liens associés

- **Présentation du dépôt** : [README.md](../README.md)
- **Code source du site (Jalon 5)** : [index.html](../index.html) · [css/style.css](../css/style.css) · [js/script.js](../js/script.js)
- **Site en ligne (GitHub Pages)** : http://essarrajfouad.com/azarour-law-firm/
