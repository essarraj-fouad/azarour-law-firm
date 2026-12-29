# Jalon 4 — Plan d'Améliorations UI/UX & Résolution des Critiques

| Métadonnée | Détail |
| --- | --- |
| **Projet** | Refonte UI/UX du site web **Azarour Law Firm** |
| **Jalon** | Jalon 4 / 5 — Propositions UI/UX & Résolution 100 % des critiques |
| **Bases de référence** | [01-besoin.md](01-besoin.md), [02-analyse.md](02-analyse.md), [03-critique.md](03-critique.md) (validés) |
| **Contrainte design** | **Respect strict de la charte graphique officielle** (`#071324`, `#0B1D35`, `#C5A86E`, `#D8BE8A`, `#F4F6F9`, `Cormorant Garamond`, `Plus Jakarta Sans`, monogramme `AA`) |
| **Statut** | En attente de validation du concepteur avant implémentation (Jalon 5) |

---

## 1. Architecture UI/UX cible

```mermaid
flowchart TD
    SKIP["Skip-Link Clavier + Barre de progression dorée (2px)"]
    HDR["Header dynamique (ScrollSpy + État compact au scroll + Switch EN|FR + CTA)"]
    S1["1. Hero Architectural<br/>Scène 3D apaisée + Titre & CTAs + Trust Bar (4 KPIs animés)"]
    S2["2. About Our Firm (Fond clair #F4F6F9)<br/>3 Piliers enrichis + Bandeau 5 Secteurs Clés (Tanger Med)"]
    S3["3. Practice Areas (Fond sombre #071324)<br/>Filtres thématiques + Icônes dédiées + 7 Cartes équilibrées (07 en bannière 2 cols)"]
    S4["4. Turnaround Trajectory (Fond #0B1D35)<br/>3 Étapes interactives (Tablist) + Panneau de détail dynamique (Actions, Livrables, CTA)"]
    S5["5. How We Work (Fond clair #F4F6F9)<br/>Méthodologie cabinet en 3 étapes (Confidential Intake → Strategy → Protection)"]
    S6["6. Representative Clients (Fond clair #F4F6F9)<br/>Vue Dual-Mode : Marquee fluide OU Explorateur filtrable par secteur (28 clients)"]
    S7["7. Contact & Consultation (Fond sombre #071324)<br/>Copie 1-clic + Lien Google Maps + Badge Confidentialité + Formulaire Urgenze + Récap/Mailto"]
    FTR["8. Footer Institutionnel 4 colonnes (#040C17) + Back-to-Top + Toast"]
    MOD["Modale Practice Areas enrichie (Précédent/Suivant + Compteur x/7 + Focus Trap)"]

    SKIP --> HDR --> S1 --> S2 --> S3 --> S4 --> S5 --> S6 --> S7 --> FTR
    S3 -. "Clic / Clavier" .-> MOD
    MOD -. "Discuss This Area (pré-sélection)" .-> S7
    S4 -. "Urgent Assessment (pré-sélection)" .-> S7
```

---

## 2. Matrice complète de résolution des critiques (`CRIT-01` → `CRIT-15`)

Chaque critique identifiée au **Jalon 3** est résolue par une solution UI/UX dédiée (`SOL-01` à `SOL-15`) :

| Critique | Sévérité | Solution | Résumé de l'amélioration UI/UX retenue |
| --- | :---: | :---: | --- |
| `CRIT-01` | Haute | `SOL-01` | Barre de progression dorée `2px`, *ScrollSpy* actif sur la nav, et bouton flottant *Back to Top*. |
| `CRIT-02` | Moyenne | `SOL-02` | Sélecteur bilingue `EN \| FR` intégré au header avec traduction instantanée et mémorisation `localStorage`. |
| `CRIT-03` | Haute | `SOL-03` | Footer institutionnel structuré en 4 colonnes (Marque, Navigation, Domaines clés, Coordonnées & Confidentialité). |
| `CRIT-04` | Haute | `SOL-04` | *Trust Bar* glassmorphique intégrée en bas du Hero avec 4 KPIs animés (`15+`, `7`, `28+`, `Tanger Med`). |
| `CRIT-05` | Moyenne | `SOL-05` | Raffinement de la scène Three.js (opacité filaire adoucie, rotation apaisée, vignette centrale renforcée). |
| `CRIT-06` | Moyenne | `SOL-06` | Enrichissement visuel des 3 piliers *About*, bandeau 5 secteurs clés + nouvelle section sobre *How We Work*. |
| `CRIT-07` | **Critique** | `SOL-07` | Refonte de la 7e carte (*Litigation*) en **carte bannière horizontale 2 colonnes** parfaitement équilibrée. |
| `CRIT-08` | Haute | `SOL-08` | Barre de filtres thématiques (`All`, `Corporate & Deals`, `Commercial & Tech`, `Risk, Labor & Disputes`) + icône SVG propre à chaque pratique. |
| `CRIT-09` | Haute | `SOL-09` | Modale enrichie : boutons `← Previous / Next →` + flèches clavier + compteur `X / 7` + *focus trap* et restauration du focus. |
| `CRIT-10` | **Critique** | `SOL-10` | Panneau de détail dynamique (`tabpanel`) sous les 3 étapes *Turnaround* (objectif, 3 actions clés, CTA pré-rempli). |
| `CRIT-11` | Haute | `SOL-11` | Dual-mode Clients : Marquee fluide + Explorateur filtrable par secteur (`Maritime & Port`, `Automotive & Industry`, `Energy, Agro & Services`). |
| `CRIT-12` | Haute | `SOL-12` | Sélecteur d'urgence 3 niveaux dans le formulaire + écran de confirmation avec récapitulatif, bouton `mailto:` pré-rempli et « Nouvelle demande ». |
| `CRIT-13` | Moyenne | `SOL-13` | Boutons « Copier » 1-clic (email/téléphone) avec Toast, lien direct Google Maps Tanger et badge *Legal Professional Privilege*. |
| `CRIT-14` | Haute | `SOL-14` | Correctifs contraste WCAG 2.1 AA dans la même teinte or (`--gold-text-light: #856B38`, `4.68:1+`), placeholders `0.56` et textes secondaires `0.72+`. |
| `CRIT-15` | Moyenne | `SOL-15` | Lien *Skip to content* clavier, état compact `.is-scrolled` sur le header, et système de notification `#toast`. |

---

## 3. Spécification détaillée des solutions UI/UX

### 3.1 Navigation, Bilinguisme & Finitions globales (`SOL-01`, `SOL-02`, `SOL-15`)

- **Barre de progression (`#scroll-progress`)** : barre fine `2px` en dégradé `--gold → --gold-light` fixée au sommet (`z-index: 60`), progressant de `0%` à `100%` selon le scroll.
- **Header adaptatif (`.site-header.is-scrolled`)** : au-delà de `40px` de défilement, la hauteur passe de `5rem` à `4.25rem` avec un fond glassmorphique plus dense (`rgba(7, 19, 36, 0.90)`) et une ombre portée discrète.
- **ScrollSpy** : détection de la section active via `IntersectionObserver` ; le lien correspondant reçoit la classe `.is-active` (texte `--gold` + filet doré animé sous le lien).
- **Sélecteur `EN | FR`** : composant pilule compact (`border: 1px solid rgba(197, 168, 110, 0.35)`) dans le header desktop et le menu mobile. Un clic bascule toute la page (textes HTML via `data-i18n`, modale, panneau Turnaround, options du formulaire, toasts et attribut `<html lang>`). Langue par défaut : **Anglais (`EN`)** (fidèle au site d'origine), bascule immédiate en **Français (`FR`)**.
- **Skip-link & Back-to-Top** : lien d'évitement visible uniquement au focus clavier (`#main-content`), et bouton rond `#back-to-top` en bas à droite après `500px` de scroll.

### 3.2 Hero Architectural & Trust Bar (`SOL-04`, `SOL-05`)

- **Scène 3D Three.js apaisée (`SOL-05`)** :
  - Opacité du maillage doré ramenée de `0.28` à `0.17`, rotation ralentie de `35%`, halo radial sombre central renforcé (`rgba(7, 19, 36, 0.45) → rgba(7, 19, 36, 0.92)`) pour que le titre `<h1>` ressorte avec une netteté éditoriale.
- **Trust Bar (`SOL-04`)** :
  - Barre architecturale à 4 cellules en pied de Hero (`border-top: 1px solid rgba(197, 168, 110, 0.22)`, fond `rgba(7, 19, 36, 0.55)` avec `backdrop-filter: blur(12px)`):
    1. **`15+`** — *Years of Excellence* (`Est. 2010`)
    2. **`7`** — *Core Practice Areas*
    3. **`28+`** — *Corporate & Global Clients*
    4. **`Tanger Med`** — *Strategic Business Hub*
  - Animation douce des compteurs numériques à l'apparition (désactivée si `prefers-reduced-motion`).

### 3.3 Section « About Our Firm », Secteurs Clés & « How We Work » (`SOL-06`)

- **3 Piliers enrichis (`#about`)** :
  - Conservation exacte des 3 textes du client (*The Mission*, *Our Team Structure*, *Our Heritage*) complétés en pied de chaque carte par une ligne de synthèse factuelle discrète (ex. *Strategic Advisory & Representation* / *Senior & Junior Attorneys + Legal Counsel* / *15+ Years in Business Law*).
- **Bandeau « Key Industries Served »** :
  - Intégré en bas de `#about` (5 badges élégants fond blanc + icône dorée marine) :
    1. *Maritime & Port Logistics*
    2. *Automotive & Manufacturing*
    3. *Renewable Energy*
    4. *Agro-Industry*
    5. *Real Estate, Retail & Services*
- **Nouvelle section « How We Work » (`#process`)** :
  - Transition claire et rassurante en 3 colonnes sur fond `#F4F6F9` (ou surface claire dédiée) :
    - **`01`** — *Confidential Intake* : analyse rapide de votre contexte sous secret professionnel.
    - **`02`** — *Tailored Legal Roadmap* : stratégie juridique pragmatique alignée sur vos enjeux business.
    - **`03`** — *Execution & Protection* : déploiement rigoureux, négociation et sécurisation durable.

### 3.4 Section « Practice Areas » & Modale Augmentée (`SOL-07`, `SOL-08`, `SOL-09`)

- **Filtres thématiques (`SOL-08`)** :
  - 4 boutons pilules accessibles (`role="tablist"`) au-dessus de la grille :
    - `All (7)` — affiche les 7 domaines
    - `Corporate & Deals (2)` — `01` Corporate/M&A, `02` Governance
    - `Commercial & Tech (2)` — `03` Contracts, `04` Tech & Data
    - `Risk, Labor & Disputes (3)` — `05` Restructuring, `06` Employment, `07` Litigation
- **Iconographie & Grille équilibrée (`SOL-07`, `SOL-08`)** :
  - Chaque carte dispose d'un médaillon d'icône SVG spécifique au domaine (ex. fusion/croissance, gouvernance/pilier, contrat/document, données/puce, restructuration/boussole, capital humain/équipe, contentieux/balance).
  - En vue `All (7)`, la 7e carte (*Litigation & Dispute Resolution*) adopte un **layout bannière horizontale 2 colonnes** (`Titre + objectif` à gauche, `3 sous-services + CTA « View Practice Details → »` à droite) avec filet vertical doré subtil entre les deux colonnes. Lorsqu'un filtre est actif (ex. `Risk, Labor & Disputes`), les 3 cartes s'affichent à largeur égale sur 3 colonnes !
- **Modale avec navigation inter-domaines & Focus Trap (`SOL-09`)** :
  - En-tête : numéro `0X / 07`, icône du domaine, titre, objectif.
  - Corps : 3 cartes de sous-services.
  - Pied de modale :
    - Gauche : boutons `← Previous` et `Next →` (aussi pilotables par flèches clavier `←` / `→`).
    - Droite : CTA doré `Discuss This Area` (ferme la modale, scrolle vers `#contact` et pré-sélectionne le domaine).
  - Accessibilité : piège de focus clavier complet dans la modale et retour du focus sur la carte déclencheuse à la fermeture.

### 3.5 Section « Turnaround Trajectory » Interactive (`SOL-10`)

- Les 3 cartes numérotées (`1`, `2`, `3`) deviennent de véritables onglets (`role="tablist"`).
- Juste en dessous, un **panneau architectural (`#trajectory-detail`, `role="tabpanel"`)** bordé d'un filet doré affiche dynamiquement pour l'étape active :
  - **Étape 1 — Insolvency Proceedings** : *Protective Legal Framework* — Actions clés : Audit d'exposition juridique et sauvegarde ; Représentation devant les juridictions commerciales ; Préservation de la continuité d'exploitation et des actifs.
  - **Étape 2 — Restructuring Strategies** : *Liability & Operational Reorganization* — Actions clés : Structuration du plan de redressement et gestion du passif ; Réaménagement contractuel et social ; Gouvernance de transition et sécurisation des dirigeants.
  - **Étape 3 — Creditor Negotiations** : *High-Stakes Debt Resolution* — Actions clés : Négociation structurée avec banques et créanciers clés ; Accords de moratoire, rééchelonnement et protocoles transactionnels ; Consolidation d'une trajectoire financière durable.
- Un bouton CTA dédié **« Discuss a Restructuring Situation → »** renvoie directement vers le formulaire en pré-sélectionnant **Restructuring & Special Situations** et le niveau d'urgence **Urgent**.

### 3.6 Section « Representative Clients » Dual-Mode (`SOL-11`)

- **Contrôles de vue en haut de section** :
  - Onglets pilules : `Continuous Showcase (28)` (marquee infini) | `All Clients (28)` | `Ports & Maritime (5)` | `Automotive & Industry (14)` | `Energy, Agro & Services (9)`.
- **Mode Marquee** (par défaut) : bandeau infini fluide avec bouton discret *Pause / Play* (accessibilité) et pause au survol.
- **Mode Annuaire / Filtre sectoriel** : grille responsive élégante (2 à 4 colonnes) affichant les cartes clients avec leur étiquette sectorielle dorée discrète, permettant à un prospect de repérer en 2 secondes les références de son industrie.
- **Répartition exacte des 28 clients** :
  - *Ports & Maritime (5)* : TMSA, Tanger Med Zones, Tanger Med Port Authority, APM Terminals, Svitzer.
  - *Automotive & Industry (14)* : Tanger Automotive City, TI Automotive, Takata, Varroc, SFC Solutions, Feinmetall, Continental, Nissan, JTEKT Corporation, Standard Profil, Delphi Technologies, Aptiv, Marelli, GVD Plastic Systems.
  - *Energy, Agro & Services (9)* : Siemens Gamesa Renewable Energy, Driscoll's, Hortifrut, Ibercacao, Tanger City Mall, Landor, Euro Assurance, Noreba, Grupo Acasa.

### 3.7 Contact Haute Conversion & Réassurance (`SOL-12`, `SOL-13`)

- **Colonne Coordonnées** :
  - Bouton **Copier** 1-clic sur l'email (`info@azarourlawfirm.com`) et le téléphone (`+212 539 942 702`) → copie dans le presse-papiers + notification Toast dorée.
  - Lien direct **« Open in Google Maps ↗ »** sous l'adresse *18 Résidence Bouchra — Place des Nations, Tanger*.
  - Encart de réassurance : icône cadenas doré + *« Strict Confidentiality — Protected under Legal Professional Privilege »*.
- **Formulaire enrichi** :
  - Champs : Nom complet, Société/Organisation, Email, Domaine d'expertise (7 options), **Niveau d'urgence** (3 boutons radio pilules : *Standard Inquiry* / *Time-Sensitive Transaction* / *Urgent Dispute or Restructuring*), Détails de la demande.
  - **Confirmation exploitable** après validation :
    - Masquage propre du formulaire au profit du panneau de confirmation présentant un **récapitulatif lisible** de la demande ;
    - Bouton principal doré **« Send via Email Client »** (`mailto:info@azarourlawfirm.com` pré-rempli avec sujet et corps structurés) ;
    - Bouton secondaire **« Submit Another Inquiry »** pour rouvrir un formulaire vierge.

### 3.8 Correctifs Contraste WCAG 2.1 AA (`SOL-14`) & Footer Institutionnel (`SOL-03`)

- **Nouveau token contraste conforme sur fond clair** :
  - `--gold-text-light: #856B38` (même teinte or `39°`, contraste **`5.05:1`** sur `#FFFFFF` et **`4.68:1`** sur `#F4F6F9` — conforme **WCAG AA**) pour les petits kickers `11–12px` sur sections claires.
- **Placeholders & textes secondaires** :
  - Placeholders : `rgba(255, 255, 255, 0.56)` (contraste `> 5.5:1`).
  - Textes secondaires & footer : `rgba(255, 255, 255, 0.72)` minimum.
- **Footer 4 colonnes (`#040C17`)** :
  1. Marque (Monogramme `AA` + `AZAROUR LAW FIRM` + phrase de positionnement + *Est. 2010, Tanger*)
  2. Navigation rapide (ancres vers toutes les sections)
  3. Domaines clés (liens ouvrant directement la modale sur les pratiques phares)
  4. Coordonnées directes (adresse, email, téléphone, site)
  - Barre inférieure : copyright `© 2026 Azarour Law Firm` + mention de confidentialité.

---

## 4. Fichiers qui seront mis à jour au Jalon 5

- [index.html](file:///c:/Users/essarraj/Desktop/site-web/index.html) — Refonte HTML5 complète avec les nouveaux composants accessibles et attributs `data-i18n`.
- [css/style.css](file:///c:/Users/essarraj/Desktop/site-web/css/style.css) — Refonte CSS3 pur autonome respectant 100 % la charte officielle + tokens WCAG AA.
- [js/script.js](file:///c:/Users/essarraj/Desktop/site-web/js/script.js) — Script modulaire intégrant toutes les interactions (`SOL-01` à `SOL-15`) et le dictionnaire bilingue `EN / FR`.

---

## 5. Checklist de validation du concepteur — Jalon 4

Avant de lancer le **Jalon 5 (Implémentation complète de la refonte du site web)**, merci de valider :
- [ ] Les **15 résolutions UI/UX (`SOL-01` à `SOL-15`)** couvrent de manière satisfaisante toutes les critiques du Jalon 3.
- [ ] Le **respect de la charte graphique** (incluant `--gold-text-light: #856B38` pour les petits textes sur fond clair) est validé.
- [ ] Les ajouts structurels (**Trust Bar**, **Secteurs clés**, **How We Work**, **Panneau Turnaround**, **Explorateur Clients**, **Switch `EN | FR`**, **Formulaire enrichi avec `mailto:`**, **Footer 4 colonnes**) sont tous approuvés pour l'implémentation.
