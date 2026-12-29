# Azarour Law Firm — Corporate & Business Law Excellence

Site web institutionnel d'**Azarour Law Firm** (Tanger, Maroc — fondé en 2010), conçu et refondu en **HTML5 sémantique**, **CSS3 pur autonome** (sans dépendance framework) et **JavaScript vanilla modulaire** avec une scène architecturale **Three.js**.

- **Démo en ligne (GitHub Pages)** : https://essarraj-fouad.github.io/azarour-law-firm/
- **Dépôt GitHub** : https://github.com/essarraj-fouad/azarour-law-firm

---

## Points clés UI / UX

- **Charte graphique officielle** : Bleu Marine (`#071324`, `#0B1D35`, `#112948`, `#040C17`), Or architectural (`#C5A86E`, `#D8BE8A`, `#856B38` WCAG AA sur fond clair), Ardoise claire (`#F4F6F9`), typographie `Cormorant Garamond` & `Plus Jakarta Sans`, monogramme géométrique `AA`.
- **Hero plein écran sans scroll** (`100svh` fluide) : scène 3D Three.js apaisée + *Trust Bar* à 4 indicateurs animés (`15+`, `7`, `28+`, `Tanger Med`).
- **Navigation intelligente & Bilingue `EN | FR`** : barre de progression dorée, *ScrollSpy*, en-tête compact au scroll, bouton *Back-to-Top* et traduction complète `EN / FR` mémorisée.
- **7 Domaines d'expertise filtrables** : filtres thématiques, icônes vectorielles dédiées, 7e carte en bannière horizontale équilibrée et modale avec navigation **`← Previous / Next →`** + *focus trap* clavier.
- **Trajectoire de retournement interactive** : panneau de détail dynamique synchronisé aux 3 étapes (*Insolvency Proceedings*, *Restructuring Strategies*, *Creditor Negotiations*).
- **28 Clients représentatifs en mode double** : bandeau défilant continu (*marquee* avec Pause/Play) et annuaire filtrable par secteur d'activité (*Ports & Maritime*, *Automotive & Industry*, *Energy, Agro & Services*).
- **Contact haute conversion** : copie 1-clic (email/téléphone) avec Toast, lien Google Maps, mention secret professionnel, niveau d'urgence et récapitulatif avec lien `mailto:` pré-rempli.

---

## Structure du projet

```text
.
├── index.html                    # Document HTML5 sémantique bilingue (EN/FR)
├── css/
│   └── style.css                 # Feuille de style CSS3 pur autonome (WCAG 2.1 AA)
├── js/
│   └── script.js                 # Interactions modulaires, i18n EN/FR & Three.js
└── docs/                         # Démarche de conception par jalons
    ├── 01-besoin.md              # Jalon 1 : Expression du besoin client
    ├── 02-analyse.md             # Jalon 2 : Analyse, spécifications & charte graphique
    ├── 03-critique.md            # Jalon 3 : Audit critique détaillé UI/UX (15 points)
    └── 04-ameliorations-ui-ux.md # Jalon 4 : Plan d'améliorations & matrice de résolution
```

---

## Aperçu local

Ouvrez directement `index.html` dans votre navigateur ou utilisez une extension serveur local (ex. *Live Server* dans VS Code).
