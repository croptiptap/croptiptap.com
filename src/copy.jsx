// Bilingual copy
const COPY = {
  en: {
    nav: {
      services: 'Focus',
      work: 'Work',
      studio: 'Studio',
      partners: 'Partners',
      contact: 'Contact',
      cta: 'Start a project'
    },
    hero: {
      eyebrow: 'Engineering studio · Sherbrooke, Québec',
      h1a: 'We build',
      h1b: 'resilient',
      h1c: ' systems for a',
      h1d: 'decentralized',
      h1e: ' world.',
      sub: 'Croptiptap is an AI and blockchain engineering studio. We are the primary engineering partner of the Manifest Network — a decentralized physical infrastructure network (DePIN) for compute.',
      ctaPrimary: 'Say hello',
      ctaSecondary: 'See our work',
      weatherLabel: 'Sherbrooke',
      timeLabel: 'Local time'
    },
    services: {
      idx: '01 / Core focus',
      title: 'Four areas where we do our best work.',
      lede: 'We build across the stack — from applied cryptography to deployed systems — for teams that need correctness, resilience, and transparency.',
      items: [
        {
          num: '01',
          title: 'Cryptography & AI',
          body: 'Pioneering novel cryptographic primitives to enable trustless computation and integrate ethical, decentralized AI models.',
          tags: ['Cryptography', 'Trustless', 'Ethical AI', 'Decentralized']
        },
        {
          num: '02',
          title: 'Distributed Compute & Hardware',
          body: 'Developing protocols and real-world hardware solutions that unlock verifiable, geographically distributed compute power and secure data hosting.',
          tags: ['Protocols', 'Hardware', 'Verifiable', 'Data hosting']
        },
        {
          num: '03',
          title: 'Transparent Governance',
          body: 'On-chain governance, verifiable upgrades, and auditable decision systems. We build the mechanisms that let networks change without breaking trust.',
          tags: ['On-chain gov', 'Verifiable', 'Auditability']
        },
        {
          num: '04',
          title: 'From Research to Deployment',
          body: 'We take ideas from whitepaper to mainnet — architecture, prototyping, engineering, security review, and the long tail of running things in production.',
          tags: ['R&D', 'Prototyping', 'Audits', 'Ops']
        },
      ]
    },
    work: {
      idx: '02 / Selected work',
      title: 'Six years in blockchain, two decades in engineering.',
      lede: 'Milestones across the Manifest Network — a decentralized physical infrastructure network (DePIN) for verifiable compute — and our earlier work on MANY Protocol.',
      items: [
        { year: '2026', entries: [
          { title: 'Leasing module', desc: 'Shipped a credit-based billing system for leasing SKU resources — tenants fund credit accounts, create leases against SKU items, and the module handles automatic settlement and provider withdrawals.', tag: 'Manifest Network' },
        ]},
        { year: '2025', entries: [
          { title: 'First cross-chain transfer', desc: 'Executed the first live token transfer between Manifest and Ethereum Mainnet — validating end-to-end interoperability for the network.', tag: 'Manifest Network' },
          { title: 'Security audit', desc: 'Manifest Network completed a full security audit by Hashlock — validating protocol correctness, consensus integrity, and the production-readiness of the chain.', tag: 'Manifest Network' },
          { title: 'Mainnet genesis', desc: 'Led the mainnet launch of the Manifest Network — validator coordination, genesis file, and the first production block.', tag: 'Manifest Network' },
        ]},
        { year: '2024', entries: [
          { title: 'Testnet genesis', desc: 'Bootstrapped the public testnet on a Proof-of-Authority consensus — the first running instance of the protocol, operated by a curated validator set.', tag: 'Manifest Network' },
          { title: 'Manifest Wallet', desc: 'Shipped a web wallet for the Manifest Network — account management, transaction signing, and asset transfers through the browser.', tag: 'Manifest Network' },
        ]},
        { year: '2019', entries: [
          { title: 'MANY Protocol — mainnet genesis', desc: 'Launched the MANY Protocol mainnet, a Tendermint-based network. Now in maintenance mode as a legacy chain.', tag: 'MANY Protocol' },
        ]},
      ]
    },
    studio: {
      idx: '03 / Studio',
      title: 'An independent practice rooted in ',
      titleEm: 'Québec.',
      body: 'Croptiptap is an independent engineering practice, established in 2025 in Sherbrooke, Québec. The work draws on two decades in computer science and imaging — including twelve years as co-founder and CTO of an R&D medical-imaging company — before moving into blockchain infrastructure and applied cryptography. Six years in, that path includes two mainnet launches and a Hashlock security audit. Engagements are senior, hands-on, and chosen for their rigor.',
      stats: [
        { n: '20+', l: 'Years engineering' },
        { n: '6', l: 'Years in blockchain' },
        { n: '2', l: 'Mainnets launched' },
        { n: '1', l: 'Security audit passed' },
      ]
    },
    partners: {
      idx: '04 / Partners',
      title: 'Trusted by protocols, labs, and institutions.',
      lede: 'Long-term engagements with teams building the decentralized stack.',
      items: [
        { name: 'Manifest Network', kind: 'Core engineering' },
        { name: 'The Lifted Initiative', kind: 'Foundation' },
        { name: 'Chandra Station', kind: 'Engineering' },
        { name: 'Cosmos', kind: 'Ecosystem' },
        { name: 'Hashlock', kind: 'Audits' },
      ]
    },
    contact: {
      idx: '05 / Contact',
      title: 'Engineered',
      titleEm: 'north of the 45th.',
      sub: 'Tell us what you\'re shipping. We reply within two business days — usually sooner.',
      fields: {
        name: 'Name',
        email: 'Email',
        company: 'Company',
        budget: 'Budget',
        scope: 'Project scope',
        send: 'Send message',
        sending: 'Sending…',
        sent: '✓ Sent — we\'ll reply shortly',
        error: 'Something went wrong. Try again or email hello@croptiptap.com'
      },
      budgets: ['Exploratory (< $25k)', '$25k — $100k', '$100k — $250k', '$250k +', 'Retainer'],
      side: [
        { k: 'Direct', h: 'hello@croptiptap.com', href: 'mailto:hello@croptiptap.com' },
        { k: 'Studio', h: 'Sherbrooke, Québec · Canada', sub: '45.4° N · 71.9° W' },
      ]
    },
    footer: {
      rights: '© 2026 Croptiptap inc. — Engineered in Québec'
    }
  },
  fr: {
    nav: {
      services: 'Domaines',
      work: 'Projets',
      studio: 'Studio',
      partners: 'Partenaires',
      contact: 'Contact',
      cta: 'Démarrer un projet'
    },
    hero: {
      eyebrow: 'Studio d\'ingénierie · Sherbrooke, Québec',
      h1a: 'Des systèmes',
      h1b: 'résilients',
      h1c: ' pour un monde',
      h1d: 'décentralisé',
      h1e: '.',
      sub: 'Croptiptap est un studio d\'ingénierie en IA et en chaîne de blocs. Nous sommes le partenaire principal du Manifest Network — un réseau d\'infrastructure physique décentralisée (DePIN) pour le calcul.',
      ctaPrimary: 'Dire bonjour',
      ctaSecondary: 'Voir nos projets',
      weatherLabel: 'Sherbrooke',
      timeLabel: 'Heure locale'
    },
    services: {
      idx: '01 / Domaines clés',
      title: 'Quatre domaines où nous excellons.',
      lede: 'Nous bâtissons sur toute la pile — de la cryptographie appliquée aux systèmes déployés — pour des équipes qui exigent rigueur, résilience et transparence.',
      items: [
        {
          num: '01',
          title: 'Cryptographie et IA',
          body: 'Création de nouvelles primitives cryptographiques pour permettre un calcul sans confiance et intégrer des modèles d\'IA éthiques et décentralisés.',
          tags: ['Cryptographie', 'Sans confiance', 'IA éthique', 'Décentralisé']
        },
        {
          num: '02',
          title: 'Calcul distribué et matériel',
          body: 'Développement de protocoles et de solutions matérielles concrètes pour déverrouiller une puissance de calcul vérifiable, géographiquement distribuée, et un hébergement de données sécurisé.',
          tags: ['Protocoles', 'Matériel', 'Vérifiable', 'Hébergement']
        },
        {
          num: '03',
          title: 'Gouvernance transparente',
          body: 'Gouvernance sur la chaîne, mises à niveau vérifiables et systèmes de décision auditables. Nous construisons les mécanismes qui permettent aux réseaux d\'évoluer sans rompre la confiance.',
          tags: ['Gouv. sur chaîne', 'Mises à niveau', 'Audit']
        },
        {
          num: '04',
          title: 'De la recherche au déploiement',
          body: 'Du livre blanc au mainnet — architecture, prototypage, ingénierie, revue de sécurité et exploitation en production sur le long terme.',
          tags: ['R&D', 'Prototypage', 'Audits', 'Opérations']
        },
      ]
    },
    work: {
      idx: '02 / Projets choisis',
      title: 'Six ans en blockchain, deux décennies en ingénierie.',
      lede: 'Jalons à travers le Manifest Network — un réseau d\'infrastructure physique décentralisé (DePIN) pour du calcul vérifiable — et nos travaux précédents sur MANY Protocol.',
      items: [
        { year: '2026', entries: [
          { title: 'Module de location', desc: 'Livraison d\'un système de facturation par crédits pour la location de ressources SKU — les locataires financent des comptes de crédit, créent des baux sur des SKU, et le module gère le règlement automatique et les retraits fournisseurs.', tag: 'Manifest Network' },
        ]},
        { year: '2025', entries: [
          { title: 'Premier transfert inter-chaînes', desc: 'Réalisation du premier transfert de jetons en direct entre Manifest et Ethereum Mainnet — validation de l\'interopérabilité de bout en bout.', tag: 'Manifest Network' },
          { title: 'Audit de sécurité', desc: 'Manifest Network a réussi un audit de sécurité complet par Hashlock — validant la justesse du protocole, l\'intégrité du consensus et la maturité de la chaîne pour la production.', tag: 'Manifest Network' },
          { title: 'Genèse du mainnet', desc: 'Lancement du réseau principal — coordination des validateurs, fichier de genèse et premier bloc en production.', tag: 'Manifest Network' },
        ]},
        { year: '2024', entries: [
          { title: 'Genèse du testnet', desc: 'Amorçage du réseau de test public sur un consensus de preuve d\'autorité — la première instance opérationnelle du protocole, opérée par un ensemble de validateurs sélectionnés.', tag: 'Manifest Network' },
          { title: 'Manifest Wallet', desc: 'Livraison d\'un portefeuille web pour le Manifest Network — gestion de comptes, signature de transactions et transferts d\'actifs dans le navigateur.', tag: 'Manifest Network' },
        ]},
        { year: '2019', entries: [
          { title: 'MANY Protocol — genèse du mainnet', desc: 'Lancement du réseau principal MANY Protocol, basé sur Tendermint. Désormais en mode maintenance — chaîne héritée.', tag: 'MANY Protocol' },
        ]},
      ]
    },
    studio: {
      idx: '03 / Studio',
      title: 'Une pratique indépendante, enracinée au ',
      titleEm: 'Québec.',
      body: 'Croptiptap est une pratique d\'ingénierie indépendante, établie en 2025 à Sherbrooke, au Québec. Le travail s\'appuie sur deux décennies en informatique et en imagerie — dont douze ans comme cofondateur et CTO d\'une entreprise de R-D en imagerie médicale — avant un virage vers l\'infrastructure blockchain et la cryptographie appliquée. Six ans plus tard, ce parcours inclut deux lancements de mainnet et un audit de sécurité Hashlock. Les mandats sont seniors, directs, et choisis pour leur rigueur.',
      stats: [
        { n: '20+', l: 'Années en ingénierie' },
        { n: '6', l: 'Années en blockchain' },
        { n: '2', l: 'Mainnets lancés' },
        { n: '1', l: 'Audit de sécurité réussi' },
      ]
    },
    partners: {
      idx: '04 / Partenaires',
      title: 'Protocoles, laboratoires et institutions.',
      lede: 'Des engagements de longue durée avec des équipes qui bâtissent la pile décentralisée.',
      items: [
        { name: 'Manifest Network', kind: 'Ingénierie principale' },
        { name: 'The Lifted Initiative', kind: 'Fondation' },
        { name: 'Chandra Station', kind: 'Ingénierie' },
        { name: 'Cosmos', kind: 'Écosystème' },
        { name: 'Hashlock', kind: 'Audits' },
      ]
    },
    contact: {
      idx: '05 / Contact',
      title: 'Ingénierie au nord',
      titleEm: 'du 45ᵉ parallèle.',
      sub: 'Parlez-nous de votre projet. Nous répondons en deux jours ouvrables — souvent plus rapidement.',
      fields: {
        name: 'Nom',
        email: 'Courriel',
        company: 'Entreprise',
        budget: 'Budget',
        scope: 'Portée du projet',
        send: 'Envoyer',
        sending: 'Envoi en cours…',
        sent: '✓ Envoyé — nous répondrons bientôt',
        error: 'Une erreur est survenue. Réessayez ou écrivez à hello@croptiptap.com'
      },
      budgets: ['Exploratoire (< 25 k$)', '25 k$ — 100 k$', '100 k$ — 250 k$', '250 k$ +', 'Forfait'],
      side: [
        { k: 'Direct', h: 'hello@croptiptap.com', href: 'mailto:hello@croptiptap.com' },
        { k: 'Studio', h: 'Sherbrooke, Québec · Canada', sub: '45,4° N · 71,9° O' },
      ]
    },
    footer: {
      rights: '© 2026 Croptiptap inc. — Conçu au Québec'
    }
  }
};

window.COPY = COPY;
