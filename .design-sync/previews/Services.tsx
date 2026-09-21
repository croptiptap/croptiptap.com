import * as React from 'react';
import { Services, COPY } from 'croptiptap';
import { Static } from '../preview-helpers';

// As shipped, English copy.
export const Default = () => (
  <Static><Services t={COPY.en} /></Static>
);

// The same section with French copy.
export const French = () => (
  <Static><Services t={COPY.fr} /></Static>
);

// Your own offering: spread the site copy and replace `services`.
export const CustomItems = () => (
  <Static>
    <Services
      t={{
        ...COPY.en,
        services: {
          idx: '01 / What we do',
          title: 'Three things, done well.',
          lede: 'A short menu on purpose. Each engagement is senior and hands-on.',
          items: [
            { num: '01', title: 'Protocol design', body: 'Consensus, upgrade paths and tokenomics for Cosmos SDK chains — from whitepaper to genesis.', tags: ['Cosmos SDK', 'Governance', 'Upgrades'] },
            { num: '02', title: 'Security review', body: 'Threat modelling and code review before mainnet, with an audit partner when the scope calls for it.', tags: ['Audits', 'Threat model'] },
            { num: '03', title: 'Mainnet operations', body: 'Validator coordination, monitoring and the long tail of keeping a network running.', tags: ['Ops', 'Monitoring'] },
          ],
        },
      }}
    />
  </Static>
);
