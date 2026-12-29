# Jalon 2 — Analyse, Spécifications & Charte Graphique

| Métadonnée | Détail |
| --- | --- |
| **Projet** | Site web institutionnel **Azarour Law Firm** |
| **Jalon** | Jalon 2 / 5 — Analyse fonctionnelle, Spécifications & Charte Graphique |
| **Base de référence** | [01-besoin.md](01-besoin.md) (validé) & code actuel (`index.html`, `css/style.css`, `js/script.js`) |
| **Statut** | En attente de validation du concepteur |

---

## 1. Analyse de l'existant (Architecture technique & structurelle)

### 1.1 Inventaire technique actuel

| Fichier / Ressource | Rôle | Détails observés |
| --- | --- | --- |
| `index.html` | Document HTML5 monolithique (one-page) | ~35 Ko ; 6 sections principales dans `<main>`, 1 `<header>`, 1 `<footer>`, 1 modale `#practice-modal`. |
| `css/style.css` | Feuille de style CSS3 pur autonome | ~31 Ko ; variables `:root`, Flexbox & CSS Grid, responsive `640px` / `768px` / `1024px`, support `prefers-reduced-motion`. |
| `js/script.js` | Script applicatif vanilla (IIFE) | ~20 Ko ; modale dynamique, onglets de trajectoire, duplication du marquee, effet 3D tilt, `IntersectionObserver`, menu mobile, formulaire et scène Three.js. |
| **Google Fonts** | Polices externes | `Cormorant Garamond` (400, 400i, 500, 600, 700) & `Plus Jakarta Sans` (300, 400, 500, 600, 700). |
| **Three.js r128** | Moteur WebGL 3D (CDN Cloudflare) | Chargé en `defer` ; rendu de la scène architecturale du Hero avec garde `typeof window.THREE !== 'undefined'`. |

### 1.2 Architecture de l'information actuelle

```mermaid
flowchart TD
    HDR["Header fixe (#navbar)<br/>Monogramme AA + 4 liens + CTA Consultation + Menu mobile"]
    S1["1. Hero (#hero)<br/>Canvas Three.js + Badge Est. 2010 + H1 + 2 CTAs + Scroll cue"]
    S2["2. About Our Firm (#about — Fond clair)<br/>3 cartes piliers : Mission, Team Structure, Heritage"]
    S3["3. Practice Areas (#practice-areas — Fond sombre)<br/>Grille 3 colonnes : 7 cartes (carte 07 en pleine largeur) → Modale"]
    S4["4. Turnaround Trajectory (#trajectory — Fond marine clair)<br/>3 étapes cliquables : Insolvency, Restructuring, Negotiations"]
    S5["5. Representative Clients (#clients — Fond clair)<br/>Marquee horizontal infini (28 clients × 2)"]
    S6["6. Contact & Consultation (#contact — Fond sombre)<br/>Colonne gauche : 4 coordonnées | Colonne droite : Formulaire"]
    FTR["Footer (#040C17)<br/>Monogramme + Nom + Copyright 2026"]
    MOD["Modale (#practice-modal)<br/>Numéro, Titre, Objectif, 3 sous-services, CTA #contact"]

    HDR --> S1 --> S2 --> S3 --> S4 --> S5 --> S6 --> FTR
    S3 -. "Clic / Entrée" .-> MOD
    MOD -. "Discuss This Area" .-> S6
```

### 1.3 Inventaire des comportements interactifs actuels

| Composant | Déclencheur | Comportement actuel |
| --- | --- | --- |
| **Menu mobile** (`#mobile-menu-btn`) | Clic | Ouvre/ferme `#mobile-menu` (`.is-open`), met à jour `aria-expanded`, referme au clic sur un lien. |
| **Scène 3D Hero** (`#hero-canvas`) | Chargement + Mouvement souris + Resize | Octaèdre filaire doré + octaèdre vitré sombre + 6 piliers orbitaux + 160 particules dorées + parallaxe souris. |
| **Effet 3D Tilt** (`.tilt-card`) | Survol souris (desktop) | Rotation perspective (`±6deg`) et zoom `1.015` sur les 3 cartes About et les 7 cartes Practice Areas. |
| **Apparition au scroll** (`.reveal`) | `IntersectionObserver` (`threshold: 0.12`) | Fondu + translation verticale `28px → 0` à l'entrée dans le viewport. |
| **Modale Domaines** (`#practice-modal`) | Clic / clavier sur `.practice-card` | Injecte titre, objectif et 3 sous-services ; fermeture via bouton `×`, backdrop ou `Échap` ; pré-sélectionne `<select id="area">` via CTA. |
| **Étapes Turnaround** (`.traj-step`) | Clic sur étape 1, 2 ou 3 | Bascule uniquement la classe `.is-active` et `aria-pressed` (aucun contenu supplémentaire affiché). |
| **Marquee Clients** (`#marquee-track`) | Animation CSS continue (`48s`) | Clone les 28 badges via JS pour une boucle continue ; mise en pause au survol. |
| **Formulaire** (`#consultation-form`) | Soumission (`submit`) | Validation HTML5 native, réinitialisation du formulaire et affichage du panneau `#form-success`. |

### 1.4 Matrice de couverture du Besoin Client (`01-besoin.md`)

| Exigence du Besoin Client | Couverture actuelle | Constat analytique |
| --- | --- | --- |
| Identité, ancrage Tanger & création 2010 | **Couvert** | Présents dans le Hero, le pilier 03 et les coordonnées. |
| Présentation du cabinet (3 piliers) | **Couvert** | 3 cartes présentes mais textes très synthétiques (1–2 phrases). |
| 7 domaines d'expertise + 21 sous-services | **Couvert** | Tous présents ; détail des sous-services uniquement dans la modale. |
| Mise en avant Restructuration (3 étapes) | **Couvert (forme)** | Section dédiée présente, mais interactivité limitée au style actif. |
| 28 clients représentatifs | **Couvert** | Les 28 noms défilent dans le marquee, sans classement ni accès rapide. |
| Coordonnées & formulaire de consultation | **Couvert (base)** | Coordonnées et 5 champs présents ; pas d'envoi réel ni de qualification d'urgence. |
| Image luxueuse, moderne & multi-écrans | **Couvert** | Charte respectée et responsive fonctionnel, avec marges d'optimisation UI/UX. |

---

## 2. Charte Graphique Officielle (Design System Azarour Law Firm)

La charte graphique ci-dessous constitue le **référentiel strict** à préserver lors de toute évolution ou refonte du site.

### 2.1 Palette chromatique & Contraste WCAG 2.1

| Rôle | Token CSS | Hex | RGB | Contraste mesuré & Règles d'usage |
| --- | --- | --- | --- | --- |
| **Marine Principal** | `--navy` | `#071324` | `7, 19, 36` | Fond sombre principal ; texte sur fond clair (`17.3:1` sur `#F4F6F9` — **AAA**). |
| **Marine Surface** | `--navy-light` | `#0B1D35` | `11, 29, 53` | Cartes sombres, modale, section Trajectory (`16.8:1` avec `#FFFFFF` — **AAA**). |
| **Marine Accent** | `--navy-lighter` | `#112948` | `17, 41, 72` | Badges inactifs, surfaces de séparation subtiles sur fond sombre. |
| **Marine Pied de page** | `--navy-footer` | `#040C17` | `4, 12, 23` | Ancrage institutionnel du footer. |
| **Or Architectural** | `--gold` | `#C5A86E` | `197, 168, 110` | Couleur signature : CTAs principaux, filets, icônes, bordures actives. Sur `--navy` : **`8.4:1` (AAA)**. Texte sur bouton `--gold` impérativement en `--navy`. |
| **Or Clair** | `--gold-light` | `#D8BE8A` | `216, 190, 138` | Survol des boutons dorés, emphase italique Hero, titres secondaires sur fond sombre (`10.5:1` sur `--navy` — **AAA**). |
| **Or Foncé** | `--gold-dark` | `#A3864E` | `163, 134, 78` | Sur-titres (*kickers*) sur fond clair. *Point d'attention analytique : contraste de `3.15:1` sur `#F4F6F9` et `3.40:1` sur `#FFFFFF` (en dessous du seuil `4.5:1` pour petits textes).* |
| **Ardoise Claire** | `--slate-bg` | `#F4F6F9` | `244, 246, 249` | Fond des sections claires (`About`, `Clients`) créant la respiration visuelle. |
| **Blanc Pur** | `--white` | `#FFFFFF` | `255, 255, 255` | Titres sur sombre (`18.6:1` sur `--navy` — **AAA**), cartes sur fond clair. |

**Règle d'équilibre chromatique (60 / 30 / 10)** :
- **~60 %** Bleu Marine (`#071324` / `#0B1D35`) — autorité, stabilité, rigueur juridique.
- **~30 %** Surfaces claires (`#F4F6F9` / `#FFFFFF`) — clarté, lisibilité, transparence.
- **~10 %** Or (`#C5A86E` / `#D8BE8A`) — prestige, hiérarchie, appels à l'action.

### 2.2 Système typographique

- **Police d'affichage & titres (`--font-serif`)** : `'Cormorant Garamond', Georgia, serif`
  - Utilisée pour `h1`, `h2`, `h3`, `h4`, noms de marque (`AZAROUR`), badges numérotés et noms de clients.
  - Caractère : raffiné, éditorial, statutaire. L'italique (`400 italic`) est réservé aux accents d'autorité (ex. *Law Excellence*).
- **Police d'interface & corps (`--font-sans`)** : `'Plus Jakarta Sans', system-ui, sans-serif`
  - Utilisée pour la navigation, les sur-titres (*kickers*), paragraphes, formulaires, tags et boutons.
  - Caractère : géométrique, lisible, contemporain.

| Style | Famille | Taille Desktop | Taille Mobile | Graisse | Interlignage | Interlettrage |
| --- | --- | --- | --- | --- | --- | --- |
| **H1 (Hero)** | Cormorant Garamond | `6rem` (96px) | `3rem` (48px) | `600` | `1.06` | `-0.025em` |
| **H2 (Sections)** | Cormorant Garamond | `3rem` (48px) | `2.25rem` (36px) | `600` | `1.15` | `0` |
| **H3 (Cartes / Modale)** | Cormorant Garamond | `1.875rem` (30px) | `1.5rem` (24px) | `600` | `1.2` | `0` |
| **Kicker / Sur-titre** | Plus Jakarta Sans | `0.75rem` (12px) | `0.75rem` (12px) | `600` | `1.4` | `0.25em` (UPPER) |
| **Sous-titre Hero** | Plus Jakarta Sans | `1.25rem` (20px) | `1rem` (16px) | `300` | `1.625` | `0` |
| **Corps standard** | Plus Jakarta Sans | `0.875rem–1rem` | `0.875rem` | `300` | `1.625` | `0` |
| **Navigation / Boutons** | Plus Jakarta Sans | `0.75rem` (12px) | `0.75rem` | `500–600` | `1` | `0.18em` (UPPER) |

### 2.3 Identité visuelle & Monogramme `AA`

- **Symbole** : deux lettres **A** géométriques entrelacées dans un repère carré `64 × 64` (SVG vectoriel natif) :
  - Premier `A` (gauche) en **Blanc `#FFFFFF`**, trait `3.2px` arrondi (`linecap/linejoin: round`), barre horizontale `2.5px`.
  - Second `A` (droite, décalé de `+12` unités en X) en **Or `#C5A86E`**, mêmes proportions.
- **Bloc marque complet** : Monogramme (`40px` en header, `28px` en footer) + `AZAROUR` (serif `20px`, tracking `0.18em`, blanc) + `LAW FIRM` (sans `9px`, tracking `0.34em`, or).

### 2.4 Motifs, Surfaces, Rayons & Motion System

- **Grilles architecturales** : quadrillage discret `64px × 64px` (`1px`) :
  - Sur sombre (`.arch-grid`) : `rgba(197, 168, 110, 0.06)`
  - Sur clair (`.arch-grid-light`) : `rgba(7, 19, 36, 0.04)`
- **Glassmorphisme** : fond `rgba(7, 19, 36, 0.72)` + `backdrop-filter: blur(14px)` + bordure `1px solid rgba(197, 168, 110, 0.18)`.
- **Rayons de bordure** :
  - Cartes & Modales : `1rem` (`16px`)
  - Champs de formulaire, badges clients & icônes : `0.75rem` (`12px`)
  - Boutons CTA, tags & badges pilules : `9999px` (pill)
- **Élévation dorée au survol (`.gold-glow:hover`)** : `box-shadow: 0 20px 45px -12px rgba(197, 168, 110, 0.25)` + bordure `rgba(197, 168, 110, 0.65)`.
- **Motion System** : courbe de décélération luxueuse `cubic-bezier(0.22, 1, 0.36, 1)` ; durée de révélation `0.8s`, modale `0.35s`, interactions boutons `0.3s`, respect impératif de `prefers-reduced-motion`.

### 2.5 Grille & Points de rupture Responsive

| Breakpoint | Largeur | Comportement de la grille |
| --- | --- | --- |
| **Mobile** | `< 640px` | 1 colonne partout, menu burger mobile, padding horizontal `1.5rem` (24px). |
| **Small (`sm`)** | `>= 640px` | Boutons Hero côte à côte, formulaire 2 colonnes, footer horizontal, espacements verticaux `8rem`. |
| **Tablette (`md`)** | `>= 768px` | Navigation desktop visible, grille About `3` cols, grille Practice `2` cols, Trajectory `3` cols + ligne dorée. |
| **Desktop (`lg`)** | `>= 1024px` | Container max `80rem` (`1280px`), padding `2.5rem` (`40px`), grille Practice `3` cols, Contact `5fr / 7fr`. |

---

## 3. Spécifications Fonctionnelles & Techniques (Spec)

### 3.1 Parcours utilisateurs de référence (*User Journeys*)

1. **Parcours « Découverte & Confiance »** : Arrivée Hero → Lecture immédiate du positionnement et des preuves de stature → Exploration de la section About & Références Clients → Prise de contact.
2. **Parcours « Recherche d'expertise précise »** : Clic sur *Explore Practice Areas* → Identification rapide du domaine juridique concerné → Consultation des 3 sous-services détaillés → Clic sur *Discuss This Area* → Arrivée directe sur le formulaire pré-rempli sur ce domaine.
3. **Parcours « Situation urgente / Restructuration »** : Accès à *Turnaround* → Compréhension des 3 étapes d'intervention → Prise de contact rapide (formulaire ou téléphone/email directs).

### 3.2 Spécifications fonctionnelles par module

| Module | Règles de gestion & Comportements spécifiés |
| --- | --- |
| **RF-01 — Navigation** | En-tête fixe accessible en permanence ; liens d'ancrage fluide vers chaque section ; menu mobile activable au clavier et refermé automatiquement après sélection. |
| **RF-02 — Hero** | Affichage plein écran (`min-height: 100vh`) ; vignette radiale assurant le contraste du texte sur le canvas 3D ; dégradation propre sur dégradé marine si WebGL/Three.js est indisponible. |
| **RF-03 — Présentation** | Affichage des 3 piliers identitaires du cabinet (Mission, Équipe, Héritage 2010) avec hiérarchie visuelle claire. |
| **RF-04 — Domaines d'expertise** | Présentation des 7 domaines numérotés (`01` à `07`) ; chaque carte est activable à la souris et au clavier (`Enter`/`Espace`) et ouvre le détail complet (objectif + 3 sous-services) avec passerelle vers le formulaire pré-sélectionné. |
| **RF-05 — Trajectoire de retournement** | Présentation ordonnée des 3 étapes (*Insolvency Proceedings*, *Restructuring Strategies*, *Creditor Negotiations*) avec sélection interactive et accès direct aux informations clés de chaque étape. |
| **RF-06 — Clients représentatifs** | Affichage exhaustif des 28 clients sans coupure ; défilement fluide pausable au survol et accessible sur tous les écrans. |
| **RF-07 — Contact & Consultation** | Affichage des 4 coordonnées officielles (`mailto:` et `tel:` fonctionnels) ; formulaire validant les champs obligatoires (`name`, `email`, `message`), sélectionnant un domaine parmi les 7, affichant un retour de confirmation accessible (`aria-live="polite"`). |

### 3.3 Exigences techniques & Qualité (Non-fonctionnelles)

- **RNF-01 — Autonomie technique** : 0 dépendance à un framework CSS runtime (CSS3 pur dans `css/style.css`), JS vanilla ES6+ sans bundler obligatoire.
- **RNF-02 — Accessibilité WCAG 2.1 AA** : contraste minimal `4.5:1` (texte normal) et `3:1` (grand texte / composants UI), focus clavier visible, gestion complète des attributs `aria-*` et du focus dans les modales.
- **RNF-03 — Performance & Résilience** : scripts chargés en `defer`, `preconnect` Google Fonts, limitation du `devicePixelRatio` à `2` pour Three.js, désactivation des animations 3D/tilt sur écrans tactiles et lorsque `prefers-reduced-motion: reduce` est actif.
- **RNF-04 — SEO & Sémantique** : hiérarchie stricte des titres (`h1` unique → `h2` → `h3` → `h4`), balises sémantiques (`header`, `nav`, `main`, `section`, `article`, `footer`), `meta description` et attributs `lang` cohérents.

---

## 4. Checklist de validation du concepteur — Jalon 2

Avant de passer au **Jalon 3 (`docs/03-critique.md` — Critique & Audit UI/UX détaillé)**, merci de valider :
- [ ] L'**analyse de l'existant** et l'architecture de l'information sont exactes et complètes.
- [ ] La **Charte Graphique Officielle** (couleurs, contrastes, typographie, monogramme `AA`, motifs et grille) correspond fidèlement à l'identité à conserver.
- [ ] Les **spécifications fonctionnelles et non-fonctionnelles** constituent une base claire pour mener l'audit critique du Jalon 3.
