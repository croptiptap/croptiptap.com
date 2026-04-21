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
      eyebrow: 'Engineering studio · Est. 2025',
      h1a: 'We build',
      h1b: 'resilient',
      h1c: ' systems for a',
      h1d: 'decentralized',
      h1e: ' world.',
      sub: 'Croptiptap is an AI and blockchain engineering studio. We are the primary engineering partner of the Manifest Network — a decentralized physical infrastructure network (DePIN) for compute.',
      ctaPrimary: 'Say hello',
      ctaSecondary: 'See our work'
    },
    services: {
      idx: '01 / Core focus',
      title: 'Where we focus.',
      lede: 'We work across the stack, from applied cryptography to running mainnet infrastructure. Most of our clients care more about correctness than velocity.',
      items: [
        {
          num: '01',
          title: 'Cryptography & AI',
          body: 'New cryptographic primitives for trustless computation, and decentralized AI models that don\'t require trusting a single vendor.',
          tags: ['Cryptography', 'Trustless', 'Ethical AI', 'Decentralized']
        },
        {
          num: '02',
          title: 'Distributed Compute & Hardware',
          body: 'Protocols and hardware for verifiable, geographically distributed compute. Secure data hosting on the same stack.',
          tags: ['Protocols', 'Hardware', 'Verifiable', 'Data hosting']
        },
        {
          num: '03',
          title: 'Transparent Governance',
          body: 'On-chain governance, verifiable upgrades, auditable decisions. The mechanisms that let a network change without breaking trust.',
          tags: ['On-chain gov', 'Verifiable', 'Auditability']
        },
        {
          num: '04',
          title: 'From Research to Deployment',
          body: 'Whitepaper to mainnet. Architecture, prototyping, engineering, security review, and the long tail of keeping things running in production.',
          tags: ['R&D', 'Prototyping', 'Audits', 'Ops']
        },
      ]
    },
    work: {
      idx: '02 / Selected work',
      title: 'Six years in blockchain, two decades in engineering.',
      lede: 'Milestones on the Manifest Network (a DePIN for verifiable compute), plus earlier work on MANY Protocol.',
      items: [
        { year: '2026', entries: [
          { title: 'Leasing module', desc: 'Shipped a credit-based billing system for SKU resource leasing. Tenants fund credit accounts and create leases; the module handles settlement and provider withdrawals.', tag: 'Manifest Network' },
        ]},
        { year: '2025', entries: [
          { title: 'First cross-chain transfer', desc: 'First live token transfer between Manifest and Ethereum Mainnet. End-to-end interop, in production.', tag: 'Manifest Network' },
          { title: 'Security audit', desc: 'Manifest Network passed a full Hashlock security audit covering protocol correctness and consensus integrity.', tag: 'Manifest Network' },
          { title: 'Mainnet genesis', desc: 'Led the Manifest Network mainnet launch: validator coordination, genesis file, first production block.', tag: 'Manifest Network' },
        ]},
        { year: '2024', entries: [
          { title: 'Testnet genesis', desc: 'Bootstrapped the public testnet on a Proof-of-Authority consensus. First running instance of the protocol, with a curated validator set.', tag: 'Manifest Network' },
          { title: 'Manifest Wallet', desc: 'Shipped a web wallet for the Manifest Network: accounts, signing, and transfers from the browser.', tag: 'Manifest Network' },
        ]},
        { year: '2019', entries: [
          { title: 'MANY Protocol — mainnet genesis', desc: 'Launched the MANY Protocol mainnet, a Tendermint-based network. Still running, in maintenance mode.', tag: 'MANY Protocol' },
        ]},
      ]
    },
    studio: {
      idx: '03 / Studio',
      title: 'An independent practice, ',
      titleEm: 'twenty years in.',
      body: 'Croptiptap is an independent engineering practice, established in 2025 in Sherbrooke, Québec. Two decades in computer science and imaging came first — twelve of them as co-founder and CTO of an R&D medical-imaging company — before a move into blockchain infrastructure and applied cryptography. Six years later: two mainnet launches and one Hashlock audit. Engagements are senior and hands-on. We pick them for the work, not the volume.',
      stats: [
        { n: '20+', l: 'Years engineering' },
        { n: '6', l: 'Years in blockchain' },
        { n: '2', l: 'Mainnets launched' },
        { n: '1', l: 'Security audit passed' },
      ]
    },
    partners: {
      idx: '04 / Partners',
      title: 'Who we work with.',
      lede: 'Long-term engagements with teams building decentralized infrastructure.',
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
      sub: 'Tell us what you\'re shipping. We usually reply within two business days, often sooner.',
      fields: {
        name: 'Name',
        email: 'Email',
        company: 'Company',
        budget: 'Budget',
        scope: 'Project scope',
        send: 'Send message',
        sending: 'Sending…',
        sent: '✓ Sent. We\'ll reply shortly.',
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
      eyebrow: 'Studio d\'ingénierie · Est. 2025',
      h1a: 'Des systèmes',
      h1b: 'résilients',
      h1c: ' pour un monde',
      h1d: 'décentralisé',
      h1e: '.',
      sub: 'Croptiptap est un studio d\'ingénierie en IA et en chaîne de blocs. Nous sommes le partenaire principal du Manifest Network — un réseau d\'infrastructure physique décentralisée (DePIN) pour le calcul.',
      ctaPrimary: 'Dire bonjour',
      ctaSecondary: 'Voir nos projets'
    },
    services: {
      idx: '01 / Domaines clés',
      title: 'Nos domaines.',
      lede: 'Nous travaillons sur toute la pile, de la cryptographie appliquée à l\'opération de mainnets. La plupart de nos clients tiennent plus à la justesse qu\'à la vitesse de livraison.',
      items: [
        {
          num: '01',
          title: 'Cryptographie et IA',
          body: 'De nouvelles primitives cryptographiques pour le calcul sans confiance, et des modèles d\'IA décentralisés qui n\'exigent pas de faire confiance à un seul fournisseur.',
          tags: ['Cryptographie', 'Sans confiance', 'IA éthique', 'Décentralisé']
        },
        {
          num: '02',
          title: 'Calcul distribué et matériel',
          body: 'Des protocoles et du matériel pour du calcul vérifiable, géographiquement distribué. De l\'hébergement sécurisé sur la même pile.',
          tags: ['Protocoles', 'Matériel', 'Vérifiable', 'Hébergement']
        },
        {
          num: '03',
          title: 'Gouvernance transparente',
          body: 'Gouvernance sur la chaîne, mises à niveau vérifiables, décisions auditables. Les mécanismes qui permettent à un réseau d\'évoluer sans rompre la confiance.',
          tags: ['Gouv. sur chaîne', 'Mises à niveau', 'Audit']
        },
        {
          num: '04',
          title: 'De la recherche au déploiement',
          body: 'Du livre blanc au mainnet. Architecture, prototypage, ingénierie, revue de sécurité, et l\'opération en production sur le long terme.',
          tags: ['R&D', 'Prototypage', 'Audits', 'Opérations']
        },
      ]
    },
    work: {
      idx: '02 / Projets choisis',
      title: 'Six ans en blockchain, deux décennies en ingénierie.',
      lede: 'Jalons sur le Manifest Network (un DePIN pour du calcul vérifiable), ainsi que nos travaux précédents sur MANY Protocol.',
      items: [
        { year: '2026', entries: [
          { title: 'Module de location', desc: 'Livraison d\'un système de facturation par crédits pour la location de ressources SKU. Les locataires financent des comptes de crédit et créent des baux ; le module gère le règlement et les retraits fournisseurs.', tag: 'Manifest Network' },
        ]},
        { year: '2025', entries: [
          { title: 'Premier transfert inter-chaînes', desc: 'Premier transfert de jetons en direct entre Manifest et Ethereum Mainnet. Interopérabilité de bout en bout, en production.', tag: 'Manifest Network' },
          { title: 'Audit de sécurité', desc: 'Manifest Network a réussi un audit de sécurité Hashlock complet, couvrant la justesse du protocole et l\'intégrité du consensus.', tag: 'Manifest Network' },
          { title: 'Genèse du mainnet', desc: 'Direction du lancement du mainnet : coordination des validateurs, fichier de genèse, premier bloc en production.', tag: 'Manifest Network' },
        ]},
        { year: '2024', entries: [
          { title: 'Genèse du testnet', desc: 'Amorçage du réseau de test public sur un consensus de preuve d\'autorité. Première instance opérationnelle du protocole, avec un ensemble de validateurs sélectionnés.', tag: 'Manifest Network' },
          { title: 'Manifest Wallet', desc: 'Livraison d\'un portefeuille web pour le Manifest Network : comptes, signature et transferts dans le navigateur.', tag: 'Manifest Network' },
        ]},
        { year: '2019', entries: [
          { title: 'MANY Protocol — genèse du mainnet', desc: 'Lancement du réseau principal MANY Protocol, basé sur Tendermint. Toujours en service, en mode maintenance.', tag: 'MANY Protocol' },
        ]},
      ]
    },
    studio: {
      idx: '03 / Studio',
      title: 'Une pratique indépendante, ',
      titleEm: 'vingt ans au compteur.',
      body: 'Croptiptap est une pratique d\'ingénierie indépendante, établie en 2025 à Sherbrooke, au Québec. D\'abord deux décennies en informatique et en imagerie — dont douze ans comme cofondateur et CTO d\'une entreprise de R-D en imagerie médicale — avant un virage vers l\'infrastructure blockchain et la cryptographie appliquée. Six ans plus tard : deux lancements de mainnet et un audit Hashlock. Les mandats sont seniors et concrets. Nous les choisissons pour le travail, pas pour le volume.',
      stats: [
        { n: '20+', l: 'Années en ingénierie' },
        { n: '6', l: 'Années en blockchain' },
        { n: '2', l: 'Mainnets lancés' },
        { n: '1', l: 'Audit de sécurité réussi' },
      ]
    },
    partners: {
      idx: '04 / Partenaires',
      title: 'Avec qui nous travaillons.',
      lede: 'Des engagements de longue durée avec des équipes qui bâtissent de l\'infrastructure décentralisée.',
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
      sub: 'Parlez-nous de votre projet. Nous répondons habituellement en deux jours ouvrables, souvent plus rapidement.',
      fields: {
        name: 'Nom',
        email: 'Courriel',
        company: 'Entreprise',
        budget: 'Budget',
        scope: 'Portée du projet',
        send: 'Envoyer',
        sending: 'Envoi en cours…',
        sent: '✓ Envoyé. Nous répondrons bientôt.',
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
