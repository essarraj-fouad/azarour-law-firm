# Jalon 3 — Critique & Audit UI/UX Détaillé

| Métadonnée | Détail |
| --- | --- |
| **Projet** | Site web institutionnel **Azarour Law Firm** |
| **Jalon** | Jalon 3 / 5 — Critique & Audit UI/UX de l'existant |
| **Bases de référence** | [01-besoin.md](01-besoin.md) & [02-analyse.md](02-analyse.md) (validés) |
| **Statut** | En attente de validation du concepteur |

---

## 1. Synthèse de l'audit

La version actuelle du site **Azarour Law Firm** repose sur une **charte graphique solide et crédible** (Marine `#071324`, Or `#C5A86E`, Ardoise `#F4F6F9`, `Cormorant Garamond` / `Plus Jakarta Sans`) et une base technique propre (HTML/CSS/JS séparés). En revanche, l'audit révèle **15 points de faiblesse UI, UX, conversion et accessibilité** qui maintiennent le site au niveau d'un prototype vitrine plutôt que d'une plateforme digitale de cabinet d'affaires de premier plan.

### Tableau de bord des scores actuels (État initial)

| Dimension évaluée | Note / 10 | Diagnostic synthétique |
| --- | :---: | --- |
| **Identité & Charte Graphique** | **8,5 / 10** | Direction artistique premium et cohérente (à conserver intégralement). |
| **UI & Équilibre de mise en page** | **6,0 / 10** | Grille des 7 cartes déséquilibrée, footer trop pauvre, scène 3D un peu envahissante. |
| **UX & Interactivité utile** | **5,0 / 10** | Fausse interactivité sur *Turnaround*, pas de filtres pratiques/clients, modale sans navigation. |
| **Contenu & Crédibilité corporate** | **5,5 / 10** | Absence de chiffres clés (KPIs), section *About* très succincte, aucun ancrage sectoriel visible. |
| **Conversion & Contact** | **5,5 / 10** | Formulaire basique sans urgence ni suite exploitable ; pas de copie rapide ni réassurance confidentialité. |
| **Accessibilité (WCAG 2.1 AA)** | **6,0 / 10** | 3 défauts de contraste mesurés (`--gold-dark`, placeholders, textes secondaires) et focus modale incomplet. |

### Répartition des 15 critiques identifiées

- **2 Critiques bloquantes / majeures (`Critique`)** : `CRIT-07`, `CRIT-10`
- **8 Critiques prioritaires (`Haute`)** : `CRIT-01`, `CRIT-03`, `CRIT-04`, `CRIT-08`, `CRIT-09`, `CRIT-11`, `CRIT-12`, `CRIT-14`
- **5 Critiques d'optimisation (`Moyenne`)** : `CRIT-02`, `CRIT-05`, `CRIT-06`, `CRIT-13`, `CRIT-15`

---

## 2. Inventaire détaillé des critiques (`CRIT-01` à `CRIT-15`)

### A. Navigation, Repères & Architecture globale

#### `CRIT-01` — Absence de repères d'orientation sur une page longue
- **Sévérité** : Haute | **Domaine** : UX / Navigation
- **Constat** : La barre `#navbar` n'indique jamais quelle section est actuellement consultée (*ScrollSpy* absent), aucune barre de progression de lecture n'est présente, et aucun bouton de retour en haut (*Back to Top*) n'accompagne la fin de page.
- **Impact** : Sur une one-page de 6 sections riches, l'utilisateur perd ses repères de profondeur et doit scroller manuellement pour remonter.

#### `CRIT-02` — Absence de bascule linguistique (`EN / FR`)
- **Sévérité** : Moyenne | **Domaine** : UX / Adéquation marché
- **Constat** : L'interface est exclusivement en anglais (`lang="en"`), bien que le cabinet soit basé à Tanger (Maroc) et accompagne à la fois des filiales internationales anglophones et des dirigeants/acteurs marocains francophones (ex. TMSA, Tanger Med Zones, Euro Assurance).
- **Impact** : Frein de confort et de proximité pour une part importante des prospects francophones.

#### `CRIT-03` — Pied de page institutionnel trop pauvre
- **Sévérité** : Haute | **Domaine** : UI / Crédibilité institutionnelle
- **Constat** : `<footer class="site-footer">` ne contient que le monogramme, le nom du cabinet et une ligne de copyright (`© 2026`). Il manque les liens de navigation rapide, le rappel des coordonnées de Tanger, les accès rapides aux domaines clés et les mentions de confidentialité / cadre réglementaire.
- **Impact** : Rupture de stature en bas de page — sur un site de cabinet d'avocats d'affaires, le footer est un marqueur fort de sérieux et de conformité.

---

### B. Hero Section & Crédibilité immédiate

#### `CRIT-04` — Absence de preuves sociales chiffrées (*Trust Bar*) dès l'arrivée
- **Sévérité** : Haute | **Domaine** : UX / Crédibilité & Conversion
- **Constat** : Au-dessus de la ligne de flottaison, seul un petit badge `EST. 2010 • TANGER, MOROCCO` évoque l'ancienneté. Aucun bloc synthétique ne met en valeur les chiffres forts du cabinet (`15+ ans`, `7 domaines`, `28+ grands comptes`, `Tanger Med Hub`).
- **Impact** : Un décideur pressé doit parcourir presque toute la page pour prendre la mesure de l'envergure réelle du cabinet.

#### `CRIT-05` — Scène 3D Three.js visuellement concurrente du message
- **Sévérité** : Moyenne | **Domaine** : UI / Lisibilité
- **Constat** : L'octaèdre central et les 6 parallélépipèdes en rotation situés exactement derrière le titre `<h1>` et le sous-titre créent un bruit visuel géométrique qui évoque davantage une démo technologique générique qu'un cabinet d'affaires haut de gamme.
- **Impact** : Réduction du confort de lecture sur certains écrans et dilution du positionnement *luxury legal*.

---

### C. Présentation du Cabinet (« About Our Firm »)

#### `CRIT-06` — Contenu de présentation trop succinct et absence d'ancrage sectoriel
- **Sévérité** : Moyenne | **Domaine** : UX / Contenu & Hiérarchie
- **Constat** : Les 3 cartes de `#about` se limitent à 1 ou 2 phrases très brèves (ex. *Our Team Structure* : « *The team counts on senior and junior attorneys as well as a junior legal counsel.* »). Le site n'explique ni les **secteurs industriels couverts** (Automobile, Maritime/Portuaire, Énergie, Agro-industrie, Retail), ni la **méthode d'accompagnement** du cabinet.
- **Impact** : Effet « maquette peu remplie » et occasion manquée de relier le cabinet à l'écosystème industriel de Tanger Med.

---

### D. Domaines d'Expertise (« Practice Areas ») & Modale

#### `CRIT-07` — Déséquilibre géométrique majeur sur la 7e carte (`Litigation`)
- **Sévérité** : **Critique** | **Domaine** : UI / Grille & Harmonie visuelle
- **Constat** : Dans `.practice-grid` (grille 3 colonnes sur desktop), les 6 premières cartes forment 2 rangées équilibrées de 3 cartes carrées, tandis que la 7e carte (`.practice-card--wide`) s'étire sur **3 colonnes entières (`grid-column: span 3`)** avec seulement 2 lignes de texte.
- **Impact** : Déséquilibre visuel flagrant en bas de section, donnant l'impression d'un élément isolé mal intégré à la grille.

#### `CRIT-08` — Absence de filtrage métier et d'iconographie par domaine
- **Sévérité** : Haute | **Domaine** : UX / Scannabilité & Découverte
- **Constat** : Les 7 domaines s'affichent sous forme de bloc uniforme sans icône propre à chaque discipline ni filtres par grande famille de besoin (*Corporate & Deals*, *Commercial & Tech*, *Risk, Labor & Disputes*).
- **Impact** : Effort cognitif plus élevé pour identifier le bon domaine d'expertise.

#### `CRIT-09` — Modale isolée sans navigation inter-domaines et focus clavier incomplet
- **Sévérité** : Haute | **Domaine** : UX / Accessibilité
- **Constat** :
  1. Dans `#practice-modal`, l'utilisateur ne peut pas passer directement au domaine suivant ou précédent : il doit fermer la modale, scroller et cliquer sur une autre carte.
  2. À l'ouverture de la modale, le focus clavier n'est pas déplacé ni piégé (*focus trap*) dans la boîte de dialogue, et n'est pas restauré sur la carte déclencheuse à la fermeture.
- **Impact** : Friction lors de la comparaison de plusieurs expertises et non-conformité aux bonnes pratiques d'accessibilité ARIA Dialog.

---

### E. Trajectoire de Retournement (« Turnaround Trajectory »)

#### `CRIT-10` — Fausse interactivité (*Dead Click Illusion*) sur les 3 étapes
- **Sévérité** : **Critique** | **Domaine** : UX / Interactivité
- **Constat** : Les 3 cartes de `#trajectory` sont des `<button>` cliquables avec `aria-pressed` et un style actif doré (`.is-active`), mais **cliquer dessus ne change aucun contenu** : aucune explication approfondie, aucun livrable, aucune action juridique ni CTA spécifique n'apparaît.
- **Impact** : L'utilisateur perçoit un bug ou une interface inachevée au moment exact où il s'intéresse à un sujet critique (restructuration d'entreprise).

---

### F. Références Clients (« Representative Clients »)

#### `CRIT-11` — Défilement unique lent (48 s) sans vue consultable ni filtre sectoriel
- **Sévérité** : Haute | **Domaine** : UX / Preuve sociale
- **Constat** : Les **28 clients prestigieux** défilent uniquement dans un bandeau horizontal unique de 48 secondes (`#marquee-track`). Il est impossible de consulter rapidement la liste complète ou de filtrer par secteur (Portuaire & Logistique, Automobile & Industrie, Énergie & Agro, Services & Retail).
- **Impact** : Sous-exploitation d'un des actifs de crédibilité les plus puissants du cabinet.

---

### G. Contact, Conversion & Confiance

#### `CRIT-12` — Formulaire peu qualifiant et écran de confirmation sans suite exploitable
- **Sévérité** : Haute | **Domaine** : UX / Conversion
- **Constat** :
  1. Le formulaire `#consultation-form` ne permet pas de préciser le **niveau d'urgence / horizon** (demande standard, opération sensible au calendrier, urgence contentieuse ou restructuration).
  2. À la soumission (site statique sans backend), `form.reset()` efface immédiatement ce que l'utilisateur vient de rédiger et affiche un bloc statique `#form-success` sans récapitulatif, sans possibilité d'envoyer une nouvelle demande proprement et sans passerelle directe vers un email pré-rempli (`mailto:`).
- **Impact** : Risque de perte de leads qualifiés et sentiment de soumission « dans le vide ».

#### `CRIT-13` — Frictions sur les coordonnées et manque de réassurance confidentialité
- **Sévérité** : Moyenne | **Domaine** : UX / Confiance
- **Constat** :
  1. Aucun bouton de **copie en 1 clic** (email / téléphone) avec retour visuel.
  2. Aucun lien direct vers **Google Maps** pour situer *18 Résidence Bouchra — Place des Nations, Tanger*.
  3. Aucune mention explicite de **secret professionnel / confidentialité** (*Attorney-Client Privilege*) à proximité du bouton d'envoi du formulaire.
- **Impact** : Légère friction pratique et manque de réassurance psychologique sur des sujets juridiques sensibles.

---

### H. Accessibilité (WCAG 2.1 AA) & Finitions UI

#### `CRIT-14` — Non-conformités de contraste WCAG 2.1 AA mesurées
- **Sévérité** : Haute | **Domaine** : Accessibilité / UI
- **Constat** (mesures issues du Jalon 2) :
  1. `--gold-dark` (`#A3864E`) sur `#F4F6F9` (`3.15:1`) et sur `#FFFFFF` (`3.40:1`) est inférieur au seuil WCAG AA (`4.5:1`) pour les petits textes `11–12px` (`.section-kicker--dark`, `.pillar-label`).
  2. Les placeholders des champs de saisie (`rgba(255, 255, 255, 0.3)` sur `#071324`) n'atteignent que `2.66:1`.
  3. Les textes secondaires à `rgba(255, 255, 255, 0.5)` (`.footer-copy`, `.scroll-cue`) manquent de confort de lecture sur écrans peu lumineux.
- **Impact** : Défaut d'accessibilité visuelle pouvant être corrigé tout en restant 100 % dans la charte chromatique Marine/Or.

#### `CRIT-15` — Finitions micro-interactives et navigation clavier perfectibles
- **Sévérité** : Moyenne | **Domaine** : UI / Accessibilité
- **Constat** :
  1. Absence de lien d'évitement clavier (*Skip to main content*) pour les utilisateurs clavier / lecteurs d'écran.
  2. Header statique au scroll (pas d'état compact/élevé après défilement).
  3. Absence de système de notification discrète (*toast*) pour confirmer les micro-actions utilisateur.
- **Impact** : Sensation d'interface moins aboutie que les standards premium actuels.

---

## 3. Matrice récapitulative des critiques à résoudre au Jalon 4

| ID | Zone | Sévérité | Problème clé |
| --- | --- | :---: | --- |
| `CRIT-01` | Navigation | Haute | Pas de ScrollSpy, barre de progression ni Back-to-Top |
| `CRIT-02` | International | Moyenne | Pas de sélecteur de langue `EN / FR` |
| `CRIT-03` | Footer | Haute | Footer minimaliste sans liens, coordonnées ni mentions |
| `CRIT-04` | Hero | Haute | Pas de barre de chiffres clés (*Trust Bar*) |
| `CRIT-05` | Hero 3D | Moyenne | Scène 3D centrale en concurrence visuelle avec le texte |
| `CRIT-06` | About | Moyenne | Contenu trop bref, pas de secteurs clés ni méthodologie |
| `CRIT-07` | Practice Areas | **Critique** | 7e carte étirée sur 3 colonnes (déséquilibre visuel) |
| `CRIT-08` | Practice Areas | Haute | Absence de filtres métier et d'icônes par domaine |
| `CRIT-09` | Modale | Haute | Pas de navigation Précédent/Suivant ni focus trap complet |
| `CRIT-10` | Turnaround | **Critique** | Fausse interactivité (clic sans contenu détaillé) |
| `CRIT-11` | Clients | Haute | Marquee unique sans vue consultable ni filtre sectoriel |
| `CRIT-12` | Formulaire | Haute | Pas de qualification d'urgence ni récapitulatif / `mailto:` |
| `CRIT-13` | Contact | Moyenne | Pas de copie 1-clic, lien Maps ni badge confidentialité |
| `CRIT-14` | Accessibilité | Haute | 3 défauts de contraste WCAG AA mesurés |
| `CRIT-15` | Finitions UI | Moyenne | Pas de Skip-link, header statique au scroll, pas de toast |

---

## 4. Checklist de validation du concepteur — Jalon 3

Avant de passer au **Jalon 4 (`docs/04-ameliorations-ui-ux.md` — Plan d'Améliorations UI/UX & Résolution complète des 15 critiques)**, merci de valider :
- [ ] L'audit critique et les **15 points identifiés (`CRIT-01` à `CRIT-15`)** correspondent bien à votre diagnostic.
- [ ] Y a-t-il des **critiques supplémentaires** à ajouter ou certaines critiques que vous souhaitez **déprioriser / exclure** avant que je conçoive les solutions UI/UX du Jalon 4 ?
