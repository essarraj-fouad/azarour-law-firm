/* ==========================================================================
   Azarour Law Firm — Refonte UI/UX Application Script
   Resolves CRIT-01 to CRIT-15 (SOL-01 to SOL-15)
   ========================================================================== */

(function () {
    'use strict';

    /* ======================================================================
       STATE & TRANSLATION DICTIONARY (SOL-02: EN / FR)
    ====================================================================== */
    let currentLang = 'en';
    let currentPracticeIdx = 0;
    let currentTrajStep = '1';
    let currentClientView = 'marquee';
    let lastFocusedEl = null;

    const i18n = {
        en: {
            pageTitle: 'Azarour Law Firm | Corporate & Business Law Excellence',
            skipLink: 'Skip to main content',
            navAbout: 'About',
            navPractice: 'Practice Areas',
            navTurnaround: 'Turnaround',
            navProcess: 'How We Work',
            navClients: 'Clients',
            navConsult: 'Consultation',
            navRequestConsult: 'Request Consultation',
            heroEyebrow: 'EST. 2010 • TANGER, MOROCCO',
            heroTitleHtml: 'Corporate &amp; Business<br><span class="hero-title-accent">Law Excellence</span>',
            heroSubtitle: 'Recognized expertise in business law since 2010. Providing tailor-made strategic advice and robust legal representation to global and Moroccan enterprises.',
            heroCtaPrimary: 'Explore Practice Areas',
            heroCtaSecondary: 'Request Consultation',
            trustYears: 'Years of Excellence (Est. 2010)',
            trustAreas: 'Core Corporate Practice Areas',
            trustClients: 'Moroccan & Global Clients',
            trustHub: 'Strategic Business & Port Hub',
            aboutKicker: 'About Our Firm',
            aboutTitle: 'Foundations of Legal Excellence',
            aboutIntro: 'Anchored in Tanger since 2010, our firm delivers business-oriented legal engineering for corporate groups, industrial leaders, and international investors.',
            pillar1Label: 'Pillar 01',
            pillar1Title: 'The Mission',
            pillar1Desc: 'Azarour Law Firm is a highly specialized legal practice providing tailor-made strategic advice and robust legal representation to businesses.',
            pillar1Meta: 'Strategic Advisory & Representation',
            pillar2Label: 'Pillar 02',
            pillar2Title: 'Our Team Structure',
            pillar2Desc: 'The team counts on senior and junior attorneys as well as a junior legal counsel.',
            pillar2Meta: 'Senior & Junior Counsel Synergy',
            pillar3Label: 'Pillar 03',
            pillar3Title: 'Our Heritage',
            pillar3Desc: 'Since 2010, we have successfully delivered corporate legal solutions, establishing secure and compliant business environments for our clients.',
            pillar3Meta: 'Established Track Record Since 2010',
            industriesTitle: 'Key Industries Served',
            industriesNote: 'Supporting high-growth industrial and international operations around Tanger Med and across Morocco.',
            indMaritime: 'Maritime & Port Logistics',
            indAuto: 'Automotive & Manufacturing',
            indEnergy: 'Renewable Energy',
            indAgro: 'Agro-Industry',
            indRetail: 'Real Estate, Retail & Services',
            practiceKicker: 'Areas of Expertise',
            practiceTitle: 'Seven Core Practice Areas',
            practiceLead: 'Filter by legal discipline or select any practice area below to explore our strategic goal and specialized sub-services.',
            filterAll: 'All Practices (7)',
            filterCorporate: 'Corporate & Deals (2)',
            filterCommercial: 'Commercial & Tech (2)',
            filterRisk: 'Risk, Labor & Disputes (3)',
            bannerCta: 'View Practice Details →',
            trajKicker: 'Restructuring & Special Situations',
            trajTitle: 'The Turnaround Trajectory',
            trajSubtitle: 'Anticipating challenges and executing turnarounds. Select each phase below to inspect our structured legal intervention and deliverables.',
            trajStep1Title: 'Insolvency Proceedings',
            trajStep1Desc: 'Expert navigation of formal legal insolvency frameworks to protect continuity and corporate value.',
            trajStep2Title: 'Restructuring Strategies',
            trajStep2Desc: 'Architecting complex liability management and operational reorganization blueprints.',
            trajStep3Title: 'Creditor Negotiations',
            trajStep3Desc: 'High-stakes resolution and debt management to secure sustainable long-term agreements.',
            trajActionsHeading: 'Key Legal Interventions & Deliverables',
            trajCta: 'Request Restructuring Assessment →',
            processKicker: 'Our Methodology',
            processTitle: 'How We Partner With You',
            process1Title: 'Confidential Intake',
            process1Desc: 'Rapid assessment of your legal, operational, and commercial context under strict attorney-client privilege.',
            process2Title: 'Tailored Legal Roadmap',
            process2Desc: 'Design of a pragmatic, risk-calibrated legal strategy aligned with your governance, deadlines, and business objectives.',
            process3Title: 'Execution & Protection',
            process3Desc: 'Rigorous drafting, negotiation, and courtroom or transactional representation to secure durable outcomes.',
            clientsKicker: 'Trusted Partnerships',
            clientsTitle: 'Representative Clients',
            clientsSubtitle: 'Leading industrial, maritime, automotive, energy, and commercial organizations across Morocco and internationally.',
            clientsViewMarquee: 'Showcase (28)',
            clientsViewAll: 'All Directory (28)',
            clientsViewMaritime: 'Ports & Maritime (5)',
            clientsViewAuto: 'Automotive & Industry (14)',
            clientsViewServices: 'Energy, Agro & Services (9)',
            marqueePause: 'Pause Scrolling',
            marqueePlay: 'Resume Scrolling',
            contactKicker: 'Get in Touch',
            contactTitle: 'Partnering for Your Success',
            contactLead: 'Azarour Law Firm — Your strategic partner for secure and prosperous business operations.',
            contactAddrLabel: 'Office Address',
            contactMapsLink: 'Open in Google Maps ↗',
            contactEmailLabel: 'Email',
            contactPhoneLabel: 'Phone',
            contactWebLabel: 'Website',
            copyBtn: 'Copy',
            privilegeTitle: 'Strict Confidentiality',
            privilegeText: 'All inquiries and shared documents are handled with full discretion under Legal Professional Privilege.',
            formTitle: 'Request a Consultation',
            formSubtitle: 'Qualify your request below and our legal team will respond promptly and confidentially.',
            labelName: 'Full Name',
            phName: 'John Doe',
            labelCompany: 'Company / Organization',
            phCompany: 'Enterprise Name',
            labelEmail: 'Email Address',
            phEmail: 'name@company.com',
            labelArea: 'Practice Area',
            labelUrgency: 'Matter Priority / Timeline',
            urgStandard: 'Standard Inquiry',
            urgSensitive: 'Time-Sensitive Deal',
            urgUrgent: 'Urgent Dispute / Restructuring',
            labelMessage: 'Inquiry Details',
            phMessage: 'Briefly describe your legal requirements...',
            submitBtn: 'Submit Consultation Request',
            successTitle: 'Consultation Request Prepared',
            successText: 'Review your inquiry summary below. You can dispatch it directly via your email client or submit another request.',
            sumName: 'Full Name',
            sumCompany: 'Organization',
            sumEmail: 'Email',
            sumArea: 'Practice Area',
            sumUrgency: 'Priority',
            btnMailto: 'Send via Email Client →',
            btnAnother: 'Submit Another Inquiry',
            footerNavTitle: 'Navigation',
            footerPracticesTitle: 'Core Practices',
            footerOfficeTitle: 'Tanger Office',
            footerDesc: 'Specialized corporate & business law practice delivering tailor-made strategic advice and representation since 2010.',
            footerCopy: '© 2026 Azarour Law Firm. All rights reserved.',
            footerLegal: 'Tanger, Morocco • Strict Confidentiality & Legal Privilege',
            modalPrev: '← Previous',
            modalNext: 'Next →',
            modalCta: 'Discuss This Area',
            modalGoalPrefix: 'Goal:',
            modalAreaPrefix: 'Practice Area',
            toastCopied: 'Copied to clipboard:',
            toastRestructuringPreselected: 'Form pre-filled for Restructuring & Special Situations.',
            toastAreaPreselected: 'Practice area pre-selected in the consultation form.',
            sectorMaritime: 'Ports & Maritime',
            sectorAuto: 'Automotive & Industry',
            sectorServices: 'Energy, Agro & Services'
        },
        fr: {
            pageTitle: 'Azarour Law Firm | Excellence en Droit des Sociétés et des Affaires',
            skipLink: 'Aller au contenu principal',
            navAbout: 'Le Cabinet',
            navPractice: 'Expertises',
            navTurnaround: 'Restructuration',
            navProcess: 'Méthodologie',
            navClients: 'Clients',
            navConsult: 'Consultation',
            navRequestConsult: 'Demander une Consultation',
            heroEyebrow: 'FONDÉ EN 2010 • TANGER, MAROC',
            heroTitleHtml: 'Droit des Sociétés &amp;<br><span class="hero-title-accent">Excellence en Affaires</span>',
            heroSubtitle: 'Une expertise reconnue en droit des affaires depuis 2010. Conseil stratégique sur mesure et représentation juridique solide auprès des entreprises marocaines et internationales.',
            heroCtaPrimary: 'Explorer nos Expertises',
            heroCtaSecondary: 'Demander une Consultation',
            trustYears: 'Années d’Excellence (Depuis 2010)',
            trustAreas: 'Domaines d’Expertise Clés',
            trustClients: 'Clients Marocains & Internationaux',
            trustHub: 'Hub Industriel & Portuaire Stratégique',
            aboutKicker: 'À Propos du Cabinet',
            aboutTitle: 'Les Fondations de l’Excellence Juridique',
            aboutIntro: 'Implanté à Tanger depuis 2010, notre cabinet conçoit des solutions juridiques orientées business pour les groupes industriels, entreprises et investisseurs internationaux.',
            pillar1Label: 'Pilier 01',
            pillar1Title: 'La Mission',
            pillar1Desc: 'Azarour Law Firm est un cabinet juridique hautement spécialisé offrant un conseil stratégique sur mesure et une représentation juridique robuste aux entreprises.',
            pillar1Meta: 'Conseil Stratégique & Représentation',
            pillar2Label: 'Pilier 02',
            pillar2Title: 'Structure de l’Équipe',
            pillar2Desc: 'L’équipe s’appuie sur des avocats seniors et juniors ainsi que sur un juriste d’entreprise junior.',
            pillar2Meta: 'Synergie Avocats Seniors & Juniors',
            pillar3Label: 'Pilier 03',
            pillar3Title: 'Notre Héritage',
            pillar3Desc: 'Depuis 2010, nous délivrons avec succès des solutions juridiques corporate pour bâtir des environnements d’affaires sûrs et conformes.',
            pillar3Meta: 'Expérience Éprouvée Depuis 2010',
            industriesTitle: 'Secteurs Clés Accompagnés',
            industriesNote: 'Accompagnement des opérations industrielles et internationales autour de Tanger Med et au Maroc.',
            indMaritime: 'Maritime & Logistique Portuaire',
            indAuto: 'Automobile & Industrie',
            indEnergy: 'Énergies Renouvelables',
            indAgro: 'Agro-Industrie',
            indRetail: 'Immobilier, Retail & Services',
            practiceKicker: 'Domaines d’Intervention',
            practiceTitle: 'Sept Domaines d’Expertise Clés',
            practiceLead: 'Filtrez par famille juridique ou sélectionnez un domaine ci-dessous pour explorer notre objectif stratégique et nos sous-services.',
            filterAll: 'Toutes les Pratiques (7)',
            filterCorporate: 'Corporate & Opérations (2)',
            filterCommercial: 'Commercial & Tech (2)',
            filterRisk: 'Risques, Social & Litiges (3)',
            bannerCta: 'Voir le Détail du Domaine →',
            trajKicker: 'Restructuration & Situations Spéciales',
            trajTitle: 'La Trajectoire de Retournement',
            trajSubtitle: 'Anticiper les difficultés et piloter les retournements. Sélectionnez chaque étape pour consulter nos interventions juridiques et livrables.',
            trajStep1Title: 'Procédures d’Insolvabilité',
            trajStep1Desc: 'Maîtrise des cadres légaux formels d’insolvabilité pour préserver la continuité et la valeur de l’entreprise.',
            trajStep2Title: 'Stratégies de Restructuration',
            trajStep2Desc: 'Architecture de plans complexes de gestion du passif et de réorganisation opérationnelle.',
            trajStep3Title: 'Négociations Créanciers',
            trajStep3Desc: 'Résolution à forts enjeux et gestion de la dette afin de conclure des accords durables.',
            trajActionsHeading: 'Interventions Juridiques & Livrables Clés',
            trajCta: 'Évaluer une Situation de Restructuration →',
            processKicker: 'Notre Méthodologie',
            processTitle: 'Comment Nous Collaborons',
            process1Title: 'Cadrage Confidentiel',
            process1Desc: 'Analyse rapide de votre contexte juridique, opérationnel et commercial sous strict secret professionnel.',
            process2Title: 'Feuille de Route Sur Mesure',
            process2Desc: 'Élaboration d’une stratégie pragmatique et maîtrisée, alignée sur votre gouvernance, vos délais et vos objectifs.',
            process3Title: 'Exécution & Protection',
            process3Desc: 'Rédaction rigoureuse, négociation et représentation judiciaire ou transactionnelle pour sécuriser vos résultats.',
            clientsKicker: 'Partenariats de Confiance',
            clientsTitle: 'Clients Représentatifs',
            clientsSubtitle: 'Des acteurs majeurs de l’industrie, du maritime, de l’automobile, de l’énergie et du commerce au Maroc et à l’international.',
            clientsViewMarquee: 'Vitrine Continue (28)',
            clientsViewAll: 'Annuaire Complet (28)',
            clientsViewMaritime: 'Ports & Maritime (5)',
            clientsViewAuto: 'Automobile & Industrie (14)',
            clientsViewServices: 'Énergie, Agro & Services (9)',
            marqueePause: 'Mettre en pause',
            marqueePlay: 'Reprendre le défilement',
            contactKicker: 'Prendre Contact',
            contactTitle: 'Partenaire de Votre Réussite',
            contactLead: 'Azarour Law Firm — Votre partenaire stratégique pour des opérations sécurisées et prospères.',
            contactAddrLabel: 'Adresse du Cabinet',
            contactMapsLink: 'Ouvrir dans Google Maps ↗',
            contactEmailLabel: 'Email',
            contactPhoneLabel: 'Téléphone',
            contactWebLabel: 'Site Web',
            copyBtn: 'Copier',
            privilegeTitle: 'Confidentialité Stricte',
            privilegeText: 'Chaque demande et document transmis est traité avec une discrétion absolue sous couvert du secret professionnel.',
            formTitle: 'Demander une Consultation',
            formSubtitle: 'Qualifiez votre demande ci-dessous : notre équipe juridique vous répondra rapidement et confidentiellement.',
            labelName: 'Nom Complet',
            phName: 'Votre nom complet',
            labelCompany: 'Société / Organisation',
            phCompany: 'Nom de l’entreprise',
            labelEmail: 'Adresse Email',
            phEmail: 'nom@entreprise.com',
            labelArea: 'Domaine d’Expertise',
            labelUrgency: 'Priorité / Horizon',
            urgStandard: 'Demande Standard',
            urgSensitive: 'Opération Sensible au Délai',
            urgUrgent: 'Urgence Litige / Restructuration',
            labelMessage: 'Détails de la Demande',
            phMessage: 'Décrivez brièvement vos besoins juridiques...',
            submitBtn: 'Préparer la Demande de Consultation',
            successTitle: 'Demande de Consultation Prête',
            successText: 'Vérifiez le récapitulatif ci-dessous. Vous pouvez l’envoyer directement via votre messagerie ou initier une nouvelle demande.',
            sumName: 'Nom complet',
            sumCompany: 'Organisation',
            sumEmail: 'Email',
            sumArea: 'Domaine',
            sumUrgency: 'Priorité',
            btnMailto: 'Envoyer via ma Messagerie →',
            btnAnother: 'Nouvelle Demande',
            footerNavTitle: 'Navigation',
            footerPracticesTitle: 'Expertises Clés',
            footerOfficeTitle: 'Bureau de Tanger',
            footerDesc: 'Cabinet spécialisé en droit des sociétés et des affaires offrant conseil stratégique et représentation depuis 2010.',
            footerCopy: '© 2026 Azarour Law Firm. Tous droits réservés.',
            footerLegal: 'Tanger, Maroc • Secret Professionnel & Confidentialité',
            modalPrev: '← Précédent',
            modalNext: 'Suivant →',
            modalCta: 'Discuter de ce Domaine',
            modalGoalPrefix: 'Objectif :',
            modalAreaPrefix: 'Domaine d’Expertise',
            toastCopied: 'Copié dans le presse-papiers :',
            toastRestructuringPreselected: 'Formulaire pré-rempli pour Restructuration & Situations Spéciales.',
            toastAreaPreselected: 'Domaine pré-sélectionné dans le formulaire de consultation.',
            sectorMaritime: 'Ports & Maritime',
            sectorAuto: 'Automobile & Industrie',
            sectorServices: 'Énergie, Agro & Services'
        }
    };

    /* ======================================================================
       DATA: 7 Practice Areas (EN / FR)
    ====================================================================== */
    const practiceAreas = [
        {
            id: '01',
            selectValue: 'Corporate, M&A & Private Equity',
            en: {
                title: 'Corporate, M&A & Private Equity',
                goal: 'Structuring, investing, and transferring assets. Our practice supports the full lifecycle of corporate transactions.',
                items: [
                    { name: 'Due Diligence', desc: 'Comprehensive legal audits to identify and mitigate transactional risks.' },
                    { name: 'Acquisitions & Equity Investments', desc: 'Full strategic oversight.' },
                    { name: 'Divestitures & Business Transfers', desc: 'Professional management of corporate exit strategies.' }
                ]
            },
            fr: {
                title: 'Corporate, M&A & Private Equity',
                goal: 'Structurer, investir et transférer des actifs. Notre pratique couvre l’ensemble du cycle de vie des opérations corporate.',
                items: [
                    { name: 'Due Diligence', desc: 'Audits juridiques complets pour identifier et maîtriser les risques transactionnels.' },
                    { name: 'Acquisitions & Prises de Participation', desc: 'Pilotage stratégique complet des opérations.' },
                    { name: 'Cessions & Transferts d’Entreprises', desc: 'Gestion professionnelle des stratégies de sortie.' }
                ]
            }
        },
        {
            id: '02',
            selectValue: 'Governance & Corporate Law',
            en: {
                title: 'Governance & Corporate Law',
                goal: 'Organizing, securing, and steering corporate entities. We ensure internal corporate health.',
                items: [
                    { name: 'Corporate Secretarial Services', desc: 'Maintaining legal compliance and documentation.' },
                    { name: 'Governance Frameworks', desc: 'Advising on optimal corporate structure and regulatory adherence.' },
                    { name: "Shareholders' Agreements", desc: 'Expert drafting and negotiation.' }
                ]
            },
            fr: {
                title: 'Gouvernance & Droit des Sociétés',
                goal: 'Organiser, sécuriser et piloter les entités sociales. Nous veillons à la solidité juridique interne.',
                items: [
                    { name: 'Secrétariat Juridique', desc: 'Suivi de la conformité légale et tenue de la documentation sociale.' },
                    { name: 'Cadres de Gouvernance', desc: 'Conseil sur l’architecture sociale optimale et la conformité réglementaire.' },
                    { name: 'Pactes d’Actionnaires', desc: 'Rédaction experte et négociation sur mesure.' }
                ]
            }
        },
        {
            id: '03',
            selectValue: 'Contracts & Commercial Operations',
            en: {
                title: 'Contracts & Commercial Operations',
                goal: 'Framing, negotiating, and optimizing business relationships. We handle the full spectrum of commercial needs.',
                items: [
                    { name: 'Commercial Tools', desc: 'General Terms & Conditions (GTC) and Terms of Use (TOU) tailored to your business model.' },
                    { name: 'Commercial Contracts', desc: 'Franchising, transport, leasing, and pledging.' },
                    { name: 'Supply & Partnership', desc: 'Expert support for LPG supply agreements and joint ventures.' }
                ]
            },
            fr: {
                title: 'Contrats & Opérations Commerciales',
                goal: 'Encadrer, négocier et optimiser vos relations d’affaires sur l’ensemble de vos besoins commerciaux.',
                items: [
                    { name: 'Outils Commerciaux', desc: 'Conditions Générales de Vente (CGV) et d’Utilisation (CGU) adaptées à votre modèle.' },
                    { name: 'Contrats Commerciaux', desc: 'Franchise, transport, location et nantissement.' },
                    { name: 'Approvisionnement & Partenariats', desc: 'Accompagnement expert pour contrats GPL et joint-ventures.' }
                ]
            }
        },
        {
            id: '04',
            selectValue: 'Technologies, Data & Innovation',
            en: {
                title: 'Technologies, Data & Innovation',
                goal: 'Protecting assets and leveraging innovation. We guide companies through the digital landscape.',
                items: [
                    { name: 'Data Privacy', desc: 'Compliance advisory for personal data protection.' },
                    { name: 'IT/Software Agreements', desc: 'Secure development and licensing contracts.' },
                    { name: 'Intellectual Property', desc: 'Strategic protection and management of intangible assets.' }
                ]
            },
            fr: {
                title: 'Technologies, Données & Innovation',
                goal: 'Protéger vos actifs immatériels et accompagner la transformation numérique de votre entreprise.',
                items: [
                    { name: 'Protection des Données', desc: 'Conseil en conformité pour la protection des données personnelles.' },
                    { name: 'Contrats IT & Logiciels', desc: 'Sécurisation des contrats de développement et licences logicielles.' },
                    { name: 'Propriété Intellectuelle', desc: 'Protection stratégique et gestion des actifs immatériels.' }
                ]
            }
        },
        {
            id: '05',
            selectValue: 'Restructuring & Special Situations',
            en: {
                title: 'Restructuring & Special Situations',
                goal: 'Anticipating challenges and executing turnarounds. We assist distressed companies.',
                items: [
                    { name: '1. Insolvency Proceedings', desc: 'Expert navigation of formal legal insolvency frameworks.' },
                    { name: '2. Restructuring Strategies', desc: 'Architecting complex liability management.' },
                    { name: '3. Creditor Negotiations', desc: 'High-stakes resolution and debt management.' }
                ]
            },
            fr: {
                title: 'Restructuration & Situations Spéciales',
                goal: 'Anticiper les difficultés et piloter les retournements auprès des entreprises en transition critique.',
                items: [
                    { name: '1. Procédures d’Insolvabilité', desc: 'Maîtrise des cadres légaux formels de prévention et d’insolvabilité.' },
                    { name: '2. Stratégies de Restructuration', desc: 'Architecture complexe de gestion du passif.' },
                    { name: '3. Négociations Créanciers', desc: 'Résolution à forts enjeux et réaménagement de la dette.' }
                ]
            }
        },
        {
            id: '06',
            selectValue: 'Employment & Labor Law',
            en: {
                title: 'Employment & Labor Law',
                goal: 'Anticipating and managing human capital risks. We protect your business.',
                items: [
                    { name: 'Contractual Frameworks', desc: 'Drafting compliant, high-security employment contracts.' },
                    { name: 'Dispute Resolution', desc: 'Managing disciplinary procedures and resolving individual/collective labor conflicts.' },
                    { name: 'Policy & Compliance', desc: 'Developing robust internal labor policies.' }
                ]
            },
            fr: {
                title: 'Droit Social & Droit du Travail',
                goal: 'Anticiper et maîtriser les risques liés au capital humain pour protéger votre entreprise.',
                items: [
                    { name: 'Cadres Contractuels', desc: 'Rédaction de contrats de travail conformes et sécurisés.' },
                    { name: 'Résolution de Conflits', desc: 'Gestion des procédures disciplinaires et litiges individuels ou collectifs.' },
                    { name: 'Politiques & Conformité', desc: 'Élaboration de politiques sociales internes solides.' }
                ]
            }
        },
        {
            id: '07',
            selectValue: 'Litigation & Dispute Resolution',
            en: {
                title: 'Litigation & Dispute Resolution',
                goal: 'Defending interests and securing outcomes.',
                items: [
                    { name: 'Commercial Litigation', desc: "Defense of company's rights." },
                    { name: 'Mediation', desc: 'Alternative dispute resolution to save time and corporate reputation.' },
                    { name: 'Crisis Management', desc: "Strategic legal intervention to protect your firm's assets." }
                ]
            },
            fr: {
                title: 'Contentieux & Résolution des Litiges',
                goal: 'Défendre vos intérêts et sécuriser l’issue de vos différends.',
                items: [
                    { name: 'Contentieux Commercial', desc: 'Défense rigoureuse des droits de l’entreprise.' },
                    { name: 'Médiation', desc: 'Modes alternatifs de règlement préservant temps et réputation.' },
                    { name: 'Gestion de Crise', desc: 'Intervention juridique stratégique pour protéger les actifs du cabinet ou du groupe.' }
                ]
            }
        }
    ];

    /* ======================================================================
       DATA: Turnaround Dynamic Details (SOL-10)
    ====================================================================== */
    const trajectoryDetails = {
        '1': {
            en: {
                kicker: 'Phase 01 • Protective Legal Shield',
                title: 'Insolvency Proceedings',
                summary: 'We guide executives and boards through formal safeguard and insolvency frameworks to protect operational continuity, shield critical assets, and preserve enterprise value.',
                actions: [
                    'Rapid legal exposure audit and preventive safeguard filing assessment.',
                    'Formal representation before commercial courts and court-appointed trustees.',
                    'Protection of ongoing commercial operations, key contracts, and executive liability.'
                ]
            },
            fr: {
                kicker: 'Phase 01 • Bouclier Juridique Protecteur',
                title: 'Procédures d’Insolvabilité',
                summary: 'Nous accompagnons les dirigeants et conseils dans les procédures formelles de sauvegarde et d’insolvabilité afin de préserver la continuité d’activité et la valeur de l’entreprise.',
                actions: [
                    'Audit rapide d’exposition juridique et évaluation des mesures de sauvegarde.',
                    'Représentation devant les juridictions commerciales et syndics désignés.',
                    'Protection de l’exploitation, des contrats vitaux et de la responsabilité des dirigeants.'
                ]
            }
        },
        '2': {
            en: {
                kicker: 'Phase 02 • Structural Turnaround',
                title: 'Restructuring Strategies',
                summary: 'We architect comprehensive liability-management and corporate reorganization blueprints aligned with operational recovery targets and statutory compliance.',
                actions: [
                    'Design of legally resilient balance-sheet and liability restructuring plans.',
                    'Realignment of commercial supply contracts, leases, and employment frameworks.',
                    'Transitional governance structuring and shareholder alignment.'
                ]
            },
            fr: {
                kicker: 'Phase 02 • Retournement Structurel',
                title: 'Stratégies de Restructuration',
                summary: 'Nous concevons des plans globaux de gestion du passif et de réorganisation sociale alignés sur vos objectifs de redressement opérationnel et réglementaire.',
                actions: [
                    'Élaboration de plans juridiquement sécurisés de restructuration du passif.',
                    'Réaménagement des contrats commerciaux, baux et cadres sociaux.',
                    'Structuration de la gouvernance de transition et alignement des actionnaires.'
                ]
            }
        },
        '3': {
            en: {
                kicker: 'Phase 03 • Sustainable Agreements',
                title: 'Creditor Negotiations',
                summary: 'We lead high-stakes discussions with financial institutions, suppliers, and institutional creditors to achieve consensual, enforceable debt resolutions.',
                actions: [
                    'Structured negotiations with banking pools and strategic trade creditors.',
                    'Drafting of standstill agreements, debt rescheduling, and settlement protocols.',
                    'Securing long-term financial headroom to restore business growth.'
                ]
            },
            fr: {
                kicker: 'Phase 03 • Accords Durables',
                title: 'Négociations Créanciers',
                summary: 'Nous pilotons les discussions à forts enjeux avec les établissements bancaires et créanciers clés pour aboutir à des accords consensuels et exécutoires.',
                actions: [
                    'Négociation structurée avec les pools bancaires et fournisseurs stratégiques.',
                    'Rédaction de moratoires, accords de rééchelonnement et protocoles transactionnels.',
                    'Sécurisation d’une trajectoire financière pérenne pour relancer la croissance.'
                ]
            }
        }
    };

    /* ======================================================================
       DATA: 28 Representative Clients Classified by Sector (SOL-11)
    ====================================================================== */
    const clientsDirectory = [
        // Ports & Maritime (5)
        { name: 'TMSA', sector: 'maritime' },
        { name: 'Tanger Med Zones', sector: 'maritime' },
        { name: 'Tanger Med Port Authority', sector: 'maritime' },
        { name: 'APM Terminals', sector: 'maritime' },
        { name: 'Svitzer', sector: 'maritime' },
        // Automotive & Industry (14)
        { name: 'Tanger Automotive City', sector: 'automotive' },
        { name: 'TI Automotive', sector: 'automotive' },
        { name: 'GVD Plastic Systems', sector: 'automotive' },
        { name: 'Takata', sector: 'automotive' },
        { name: 'Varroc', sector: 'automotive' },
        { name: 'SFC Solutions', sector: 'automotive' },
        { name: 'Feinmetall', sector: 'automotive' },
        { name: 'Continental', sector: 'automotive' },
        { name: 'Nissan', sector: 'automotive' },
        { name: 'JTEKT Corporation', sector: 'automotive' },
        { name: 'Standard Profil', sector: 'automotive' },
        { name: 'Delphi Technologies', sector: 'automotive' },
        { name: 'Aptiv', sector: 'automotive' },
        { name: 'Marelli', sector: 'automotive' },
        // Energy, Agro & Services (9)
        { name: 'Siemens Gamesa Renewable Energy', sector: 'services' },
        { name: "Driscoll's", sector: 'services' },
        { name: 'Hortifrut', sector: 'services' },
        { name: 'Ibercacao', sector: 'services' },
        { name: 'Tanger City Mall', sector: 'services' },
        { name: 'Landor', sector: 'services' },
        { name: 'Euro Assurance', sector: 'services' },
        { name: 'Noreba', sector: 'services' },
        { name: 'Grupo Acasa', sector: 'services' }
    ];

    /* ======================================================================
       UTILITY: Toast Notification (SOL-13, SOL-15)
    ====================================================================== */
    let toastTimer = null;

    function showToast(message) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('is-visible');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 3200);
    }

    function t(key) {
        return (i18n[currentLang] && i18n[currentLang][key]) || i18n.en[key] || '';
    }

    /* ======================================================================
       BILINGUAL ENGINE (SOL-02)
    ====================================================================== */
    function applyLanguage(lang) {
        currentLang = lang === 'fr' ? 'fr' : 'en';
        document.documentElement.lang = currentLang;
        document.title = t('pageTitle');

        try {
            localStorage.setItem('azarour_lang', currentLang);
        } catch (err) {
            // Ignore storage restrictions
        }

        document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
            const active = btn.getAttribute('data-lang') === currentLang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (i18n[currentLang][key] !== undefined) {
                el.textContent = i18n[currentLang][key];
            }
        });

        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (i18n[currentLang][key] !== undefined) {
                el.innerHTML = i18n[currentLang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (i18n[currentLang][key] !== undefined) {
                el.setAttribute('placeholder', i18n[currentLang][key]);
            }
        });

        // Update practice cards text
        document.querySelectorAll('.practice-card[data-area-id]').forEach((card) => {
            const id = card.getAttribute('data-area-id');
            const area = practiceAreas.find((p) => p.id === id);
            if (!area) return;
            const localized = area[currentLang];
            const titleEl = card.querySelector('.practice-card-title');
            const goalEl = card.querySelector('.practice-card-goal');
            const tags = card.querySelectorAll('.practice-tag');
            if (titleEl) titleEl.textContent = localized.title;
            if (goalEl) goalEl.textContent = localized.goal;
            tags.forEach((tag, idx) => {
                if (localized.items[idx]) {
                    tag.textContent = localized.items[idx].name.replace(/^\d+\.\s*/, '');
                }
            });
        });

        // Update practice area dropdown options
        const areaSelect = document.getElementById('area');
        if (areaSelect) {
            Array.from(areaSelect.options).forEach((opt, idx) => {
                if (practiceAreas[idx]) {
                    opt.textContent = practiceAreas[idx][currentLang].title;
                }
            });
        }

        // Update footer practice buttons
        document.querySelectorAll('[data-open-area]').forEach((btn) => {
            const id = btn.getAttribute('data-open-area');
            const area = practiceAreas.find((p) => p.id === id);
            if (area) btn.textContent = area[currentLang].title;
        });

        // Re-render dynamic Turnaround detail panel, Clients directory, Marquee toggle, & open modal
        renderTrajectoryDetail(currentTrajStep);
        if (currentClientView !== 'marquee') {
            renderClientDirectory(currentClientView);
        }
        updateMarqueeToggleLabel();

        const modal = document.getElementById('practice-modal');
        if (modal && modal.classList.contains('open')) {
            renderModalContent(currentPracticeIdx);
        }
    }

    function initLanguageSwitch() {
        let saved = 'en';
        try {
            saved = localStorage.getItem('azarour_lang') || 'en';
        } catch (err) {
            saved = 'en';
        }

        document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
            btn.addEventListener('click', () => {
                applyLanguage(btn.getAttribute('data-lang'));
            });
        });

        applyLanguage(saved);
    }

    /* ======================================================================
       SCROLL PROGRESS, COMPACT HEADER, SCROLLSPY & BACK-TO-TOP (SOL-01, SOL-15)
    ====================================================================== */
    function initScrollEnhancements() {
        const progressBar = document.getElementById('scroll-progress');
        const header = document.getElementById('navbar');
        const backToTop = document.getElementById('back-to-top');

        function handleScroll() {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

            if (progressBar) {
                progressBar.style.width = `${pct}%`;
            }
            if (header) {
                header.classList.toggle('is-scrolled', scrollTop > 40);
            }
            if (backToTop) {
                backToTop.classList.toggle('is-visible', scrollTop > 500);
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // ScrollSpy
        const sections = document.querySelectorAll('main section[id]');
        const navLinks = document.querySelectorAll('.nav-link[href^="#"], .mobile-nav-link[href^="#"]');

        if ('IntersectionObserver' in window && sections.length) {
            const spyObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const id = entry.target.getAttribute('id');
                            navLinks.forEach((link) => {
                                const isMatch = link.getAttribute('href') === `#${id}`;
                                link.classList.toggle('is-active', isMatch);
                            });
                        }
                    });
                },
                { rootMargin: '-35% 0px -55% 0px' }
            );
            sections.forEach((sec) => spyObserver.observe(sec));
        }
    }

    /* ======================================================================
       TRUST BAR ANIMATED COUNTERS (SOL-04)
    ====================================================================== */
    function initTrustCounters() {
        const counters = document.querySelectorAll('.trust-value[data-count]');
        if (!counters.length) return;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        counters.forEach((el) => {
            const target = parseInt(el.getAttribute('data-count'), 10);
            const suffix = el.getAttribute('data-suffix') || '';
            if (isNaN(target)) return;

            const duration = 900;
            const start = performance.now();

            function step(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = `${Math.max(1, Math.round(eased * target))}${suffix}`;
                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    el.textContent = `${target}${suffix}`;
                }
            }

            requestAnimationFrame(step);
        });
    }

    /* ======================================================================
       PRACTICE AREAS FILTER & ENRICHED MODAL (SOL-07, SOL-08, SOL-09)
    ====================================================================== */
    function initPracticeFilters() {
        const filterBtns = document.querySelectorAll('#practice-filters .filter-btn');
        const grid = document.getElementById('practice-grid');
        const cards = document.querySelectorAll('.practice-card[data-category]');

        if (!filterBtns.length || !grid) return;

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');

                filterBtns.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('is-active', active);
                    b.setAttribute('aria-selected', active ? 'true' : 'false');
                });

                grid.classList.toggle('is-filtered', filter !== 'all');

                cards.forEach((card) => {
                    const match = filter === 'all' || card.getAttribute('data-category') === filter;
                    card.classList.toggle('hidden', !match);
                    if (match) {
                        card.classList.add('active');
                    }
                });
            });
        });
    }

    function renderModalContent(index) {
        const area = practiceAreas[index];
        if (!area) return;

        const localized = area[currentLang];
        const modalNum = document.getElementById('modal-num');
        const modalCounter = document.getElementById('modal-counter');
        const modalTitle = document.getElementById('modal-title');
        const modalGoal = document.getElementById('modal-goal');
        const modalItems = document.getElementById('modal-items');

        if (modalNum) modalNum.textContent = `${t('modalAreaPrefix')} ${area.id}`;
        if (modalCounter) modalCounter.textContent = `${index + 1} / ${practiceAreas.length}`;
        if (modalTitle) modalTitle.textContent = localized.title;
        if (modalGoal) modalGoal.textContent = `${t('modalGoalPrefix')} ${localized.goal}`;

        if (modalItems) {
            modalItems.innerHTML = '';
            localized.items.forEach((item) => {
                const box = document.createElement('div');
                box.className = 'modal-item';

                const h4 = document.createElement('h4');
                h4.className = 'modal-item-title';
                h4.textContent = item.name;

                const p = document.createElement('p');
                p.className = 'modal-item-desc';
                p.textContent = item.desc;

                box.appendChild(h4);
                box.appendChild(p);
                modalItems.appendChild(box);
            });
        }
    }

    function initPracticeModal() {
        const modal = document.getElementById('practice-modal');
        const closeModalBtn = document.getElementById('close-modal');
        const prevBtn = document.getElementById('modal-prev');
        const nextBtn = document.getElementById('modal-next');
        const modalCta = document.getElementById('modal-cta');
        const areaSelect = document.getElementById('area');

        if (!modal) return;

        function openPracticeById(areaId, triggerEl) {
            const idx = practiceAreas.findIndex((p) => p.id === areaId);
            if (idx === -1) return;

            lastFocusedEl = triggerEl || document.activeElement;
            currentPracticeIdx = idx;
            renderModalContent(currentPracticeIdx);

            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('modal-open');

            if (closeModalBtn) {
                setTimeout(() => closeModalBtn.focus(), 40);
            }
        }

        function closePracticeModal() {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');

            if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
                lastFocusedEl.focus();
            }
        }

        function stepModal(delta) {
            currentPracticeIdx = (currentPracticeIdx + delta + practiceAreas.length) % practiceAreas.length;
            renderModalContent(currentPracticeIdx);
        }

        document.querySelectorAll('.practice-card[data-area-id]').forEach((card) => {
            const areaId = card.getAttribute('data-area-id');
            card.addEventListener('click', () => openPracticeById(areaId, card));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openPracticeById(areaId, card);
                }
            });
        });

        // Footer quick links to open specific practice area modal directly
        document.querySelectorAll('[data-open-area]').forEach((btn) => {
            btn.addEventListener('click', () => {
                openPracticeById(btn.getAttribute('data-open-area'), btn);
            });
        });

        if (closeModalBtn) closeModalBtn.addEventListener('click', closePracticeModal);
        if (prevBtn) prevBtn.addEventListener('click', () => stepModal(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => stepModal(1));

        if (modalCta) {
            modalCta.addEventListener('click', () => {
                const area = practiceAreas[currentPracticeIdx];
                if (areaSelect && area) {
                    areaSelect.value = area.selectValue;
                }
                closePracticeModal();
                showToast(t('toastAreaPreselected'));
            });
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closePracticeModal();
        });

        // Keyboard navigation & Focus Trap inside Modal (SOL-09)
        document.addEventListener('keydown', (e) => {
            if (!modal.classList.contains('open')) return;

            if (e.key === 'Escape') {
                closePracticeModal();
            } else if (e.key === 'ArrowLeft') {
                stepModal(-1);
            } else if (e.key === 'ArrowRight') {
                stepModal(1);
            } else if (e.key === 'Tab') {
                const focusables = modal.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }

    /* ======================================================================
       TURNAROUND TRAJECTORY — DYNAMIC DETAIL PANEL (SOL-10)
    ====================================================================== */
    function renderTrajectoryDetail(stepKey) {
        const data = trajectoryDetails[stepKey] && trajectoryDetails[stepKey][currentLang];
        if (!data) return;

        const kickerEl = document.getElementById('traj-detail-kicker');
        const titleEl = document.getElementById('traj-detail-title');
        const summaryEl = document.getElementById('traj-detail-summary');
        const listEl = document.getElementById('traj-detail-list');

        if (kickerEl) kickerEl.textContent = data.kicker;
        if (titleEl) titleEl.textContent = data.title;
        if (summaryEl) summaryEl.textContent = data.summary;

        if (listEl) {
            listEl.innerHTML = '';
            data.actions.forEach((actionText) => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <span class="traj-detail-check" aria-hidden="true">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" d="M5 13l4 4L19 7"/>
                        </svg>
                    </span>
                `;
                const span = document.createElement('span');
                span.textContent = actionText;
                li.appendChild(span);
                listEl.appendChild(li);
            });
        }
    }

    function initTrajectorySteps() {
        const steps = document.querySelectorAll('.traj-step[data-step]');
        const trajCta = document.getElementById('traj-cta');

        if (!steps.length) return;

        function selectStep(stepKey) {
            currentTrajStep = String(stepKey);
            steps.forEach((btn) => {
                const active = btn.getAttribute('data-step') === currentTrajStep;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-selected', active ? 'true' : 'false');
            });
            renderTrajectoryDetail(currentTrajStep);
        }

        steps.forEach((btn) => {
            btn.addEventListener('click', () => selectStep(btn.getAttribute('data-step')));
        });

        if (trajCta) {
            trajCta.addEventListener('click', () => {
                const areaSelect = document.getElementById('area');
                const urgentRadio = document.getElementById('urg-urgent');
                if (areaSelect) areaSelect.value = 'Restructuring & Special Situations';
                if (urgentRadio) urgentRadio.checked = true;
                showToast(t('toastRestructuringPreselected'));
            });
        }

        renderTrajectoryDetail(currentTrajStep);
    }

    /* ======================================================================
       REPRESENTATIVE CLIENTS — MARQUEE + SECTOR DIRECTORY (SOL-11)
    ====================================================================== */
    function getSectorLabel(sector) {
        if (sector === 'maritime') return t('sectorMaritime');
        if (sector === 'automotive') return t('sectorAuto');
        return t('sectorServices');
    }

    function renderClientDirectory(filter) {
        const dirEl = document.getElementById('clients-directory-view');
        if (!dirEl) return;

        const filtered = filter === 'all'
            ? clientsDirectory
            : clientsDirectory.filter((c) => c.sector === filter);

        dirEl.innerHTML = '';
        filtered.forEach((client) => {
            const card = document.createElement('div');
            card.className = 'client-dir-card';

            const name = document.createElement('span');
            name.className = 'client-dir-name';
            name.textContent = client.name;

            const tag = document.createElement('span');
            tag.className = 'client-sector-tag';
            tag.textContent = getSectorLabel(client.sector);

            card.appendChild(name);
            card.appendChild(tag);
            dirEl.appendChild(card);
        });
    }

    function updateMarqueeToggleLabel() {
        const toggleBtn = document.getElementById('marquee-toggle');
        const track = document.getElementById('marquee-track');
        if (!toggleBtn || !track) return;
        const paused = track.classList.contains('is-paused');
        toggleBtn.textContent = paused ? t('marqueePlay') : t('marqueePause');
        toggleBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    }

    function initClientsShowcase() {
        const track = document.getElementById('marquee-track');
        const marqueeView = document.getElementById('clients-marquee-view');
        const dirView = document.getElementById('clients-directory-view');
        const toggleBtn = document.getElementById('marquee-toggle');
        const viewBtns = document.querySelectorAll('#clients-toolbar .filter-btn');

        // Clone badges for seamless loop
        if (track) {
            const originalBadges = Array.from(track.children);
            originalBadges.forEach((badge) => {
                const clone = badge.cloneNode(true);
                clone.setAttribute('aria-hidden', 'true');
                track.appendChild(clone);
            });
        }

        if (toggleBtn && track) {
            toggleBtn.addEventListener('click', () => {
                track.classList.toggle('is-paused');
                updateMarqueeToggleLabel();
            });
        }

        viewBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const mode = btn.getAttribute('data-client-view');
                currentClientView = mode;

                viewBtns.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('is-active', active);
                    b.setAttribute('aria-selected', active ? 'true' : 'false');
                });

                if (mode === 'marquee') {
                    if (marqueeView) marqueeView.classList.remove('hidden');
                    if (dirView) dirView.classList.add('hidden');
                } else {
                    renderClientDirectory(mode);
                    if (marqueeView) marqueeView.classList.add('hidden');
                    if (dirView) dirView.classList.remove('hidden');
                }
            });
        });
    }

    /* ======================================================================
       MOBILE MENU, 1-CLICK COPY & ENRICHED CONSULTATION FORM (SOL-12, SOL-13)
    ====================================================================== */
    function initNavigationAndContact() {
        const mobileBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        if (mobileBtn && mobileMenu) {
            mobileBtn.addEventListener('click', () => {
                const isOpen = mobileMenu.classList.toggle('is-open');
                mobileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            });

            mobileMenu.querySelectorAll('a').forEach((link) => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.remove('is-open');
                    mobileBtn.setAttribute('aria-expanded', 'false');
                });
            });
        }

        // 1-Click Copy buttons (SOL-13)
        document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const value = btn.getAttribute('data-copy');
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(value).then(() => {
                        showToast(`${t('toastCopied')} ${value}`);
                    }).catch(() => {
                        showToast(`${t('toastCopied')} ${value}`);
                    });
                } else {
                    const tmp = document.createElement('input');
                    tmp.value = value;
                    document.body.appendChild(tmp);
                    tmp.select();
                    document.execCommand('copy');
                    document.body.removeChild(tmp);
                    showToast(`${t('toastCopied')} ${value}`);
                }
            });
        });

        // Enriched Consultation Form (SOL-12)
        const form = document.getElementById('consultation-form');
        const formSuccess = document.getElementById('form-success');
        const formSummary = document.getElementById('form-summary');
        const mailtoLaunch = document.getElementById('mailto-launch');
        const resetBtn = document.getElementById('form-reset-btn');

        function getUrgencyLabel(val) {
            if (val === 'sensitive') return t('urgSensitive');
            if (val === 'urgent') return t('urgUrgent');
            return t('urgStandard');
        }

        if (form && formSuccess) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                const name = document.getElementById('name').value.trim();
                const company = document.getElementById('company').value.trim();
                const email = document.getElementById('email').value.trim();
                const areaSelect = document.getElementById('area');
                const areaText = areaSelect.options[areaSelect.selectedIndex].text;
                const urgencyEl = form.querySelector('input[name="urgency"]:checked');
                const urgencyVal = urgencyEl ? urgencyEl.value : 'standard';
                const urgencyLabel = getUrgencyLabel(urgencyVal);
                const message = document.getElementById('message').value.trim();

                if (formSummary) {
                    const rows = [
                        { k: t('sumName'), v: name },
                        ...(company ? [{ k: t('sumCompany'), v: company }] : []),
                        { k: t('sumEmail'), v: email },
                        { k: t('sumArea'), v: areaText },
                        { k: t('sumUrgency'), v: urgencyLabel }
                    ];
                    formSummary.innerHTML = '';
                    rows.forEach((row) => {
                        const div = document.createElement('div');
                        div.className = 'form-summary-row';
                        const kSpan = document.createElement('span');
                        kSpan.className = 'form-summary-key';
                        kSpan.textContent = row.k;
                        const vSpan = document.createElement('span');
                        vSpan.className = 'form-summary-val';
                        vSpan.textContent = row.v;
                        div.appendChild(kSpan);
                        div.appendChild(vSpan);
                        formSummary.appendChild(div);
                    });
                }

                if (mailtoLaunch) {
                    const subject = `[Azarour Law Firm] Consultation — ${areaText} (${urgencyLabel})`;
                    const bodyLines = [
                        `Name: ${name}`,
                        company ? `Organization: ${company}` : null,
                        `Email: ${email}`,
                        `Practice Area: ${areaText}`,
                        `Priority: ${urgencyLabel}`,
                        '',
                        'Inquiry Details:',
                        message
                    ].filter((l) => l !== null).join('\n');

                    mailtoLaunch.href = `mailto:info@azarourlawfirm.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
                }

                form.classList.add('hidden');
                formSuccess.classList.remove('hidden');
                formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });
        }

        if (resetBtn && form && formSuccess) {
            resetBtn.addEventListener('click', () => {
                form.reset();
                formSuccess.classList.add('hidden');
                form.classList.remove('hidden');
                const nameInput = document.getElementById('name');
                if (nameInput) nameInput.focus();
            });
        }
    }

    /* ======================================================================
       3D PERSPECTIVE TILT & SCROLL REVEAL
    ====================================================================== */
    function initTiltCards() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const isTouchDevice = window.matchMedia('(hover: none)').matches;
        if (prefersReducedMotion || isTouchDevice) return;

        document.querySelectorAll('.tilt-card').forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -5;
                const rotateY = ((x - centerX) / centerX) * 5;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.012, 1.012, 1.012)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            });
        });
    }

    function initScrollReveal() {
        const elements = document.querySelectorAll('.reveal');
        if (!elements.length) return;

        if (!('IntersectionObserver' in window)) {
            elements.forEach((el) => el.classList.add('active'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            },
            { threshold: 0.1 }
        );

        elements.forEach((el) => observer.observe(el));
    }

    /* ======================================================================
       THREE.JS: Refined Architectural 3D Hero Scene (SOL-05)
    ====================================================================== */
    function initThreeHero() {
        if (typeof window.THREE === 'undefined') return;

        const canvas = document.getElementById('hero-canvas');
        if (!canvas) return;

        const THREE = window.THREE;
        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            48,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.z = 13;

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        } catch (err) {
            return;
        }

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
        scene.add(ambientLight);

        const goldLight = new THREE.PointLight(0xc5a86e, 2.0, 50);
        goldLight.position.set(6, 5, 8);
        scene.add(goldLight);

        const mainGroup = new THREE.Group();
        mainGroup.position.y = 0.4;
        scene.add(mainGroup);

        // Subtler architectural wireframe opacity (SOL-05)
        const wireMat = new THREE.MeshBasicMaterial({
            color: 0xc5a86e,
            wireframe: true,
            transparent: true,
            opacity: 0.17
        });

        const glassMat = new THREE.MeshPhysicalMaterial({
            color: 0x0b1d35,
            metalness: 0.25,
            roughness: 0.2,
            transparent: true,
            opacity: 0.42
        });

        const centerWire = new THREE.Mesh(new THREE.OctahedronGeometry(3.4, 0), wireMat);
        const centerSolid = new THREE.Mesh(new THREE.OctahedronGeometry(2.5, 0), glassMat);
        mainGroup.add(centerWire, centerSolid);

        const pillars = [];
        for (let i = 0; i < 6; i++) {
            const geo = new THREE.BoxGeometry(0.85, 3.0 + (i % 3) * 0.75, 0.85);
            const mesh = new THREE.Mesh(geo, wireMat);
            const angle = (i / 6) * Math.PI * 2;
            const radius = 6.2 + (i % 2) * 1.4;
            mesh.position.set(
                Math.cos(angle) * radius,
                ((i % 2) - 0.5) * 2.4,
                Math.sin(angle) * radius - 2.5
            );
            mesh.rotation.set(0.15, angle, 0.12);
            mainGroup.add(mesh);
            pillars.push({ mesh, speed: 0.0012 + (i % 3) * 0.0005 });
        }

        const particleCount = 140;
        const particleGeo = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 28;
            positions[i + 1] = (Math.random() - 0.5) * 18;
            positions[i + 2] = (Math.random() - 0.5) * 16;
        }
        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const particleMat = new THREE.PointsMaterial({
            color: 0xd8be8a,
            size: 0.055,
            transparent: true,
            opacity: 0.5
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        let mouseX = 0;
        let mouseY = 0;
        window.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function animate() {
            if (!prefersReducedMotion) {
                requestAnimationFrame(animate);
            }

            centerWire.rotation.y += 0.0018;
            centerWire.rotation.x += 0.0008;
            centerSolid.rotation.y -= 0.0011;

            pillars.forEach((p) => {
                p.mesh.rotation.y += p.speed;
                p.mesh.rotation.x += p.speed * 0.4;
            });

            particles.rotation.y += 0.00035;

            mainGroup.rotation.y += (mouseX * 0.2 - mainGroup.rotation.y) * 0.035;
            mainGroup.rotation.x += (mouseY * 0.12 - mainGroup.rotation.x) * 0.035;

            renderer.render(scene, camera);
        }

        animate();
    }

    /* ======================================================================
       INITIALIZE ON DOM READY
    ====================================================================== */
    document.addEventListener('DOMContentLoaded', () => {
        initClientsShowcase();
        initPracticeFilters();
        initPracticeModal();
        initTrajectorySteps();
        initNavigationAndContact();
        initScrollEnhancements();
        initTrustCounters();
        initTiltCards();
        initScrollReveal();
        initLanguageSwitch();
        initThreeHero();
    });
})();
