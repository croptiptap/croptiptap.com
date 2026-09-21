import * as React from 'react';
import { Work, COPY } from 'croptiptap';
import { Static } from '../preview-helpers';

// As shipped: the Manifest / MANY timeline.
export const Default = () => (
  <Static><Work t={COPY.en} /></Static>
);

// French copy.
export const French = () => (
  <Static><Work t={COPY.fr} /></Static>
);

// Your own milestones - newest year first; a year with several entries gets the continuous rail.
export const CustomTimeline = () => (
  <Static>
    <Work
      t={{
        ...COPY.en,
        work: {
          idx: '02 / Milestones',
          title: 'Two launches, one audit.',
          lede: 'What shipped, in order.',
          items: [
            { year: '2026', entries: [
              { tag: 'Acme Chain', title: 'Mainnet launch', desc: 'Genesis file, validator coordination, first production block.' },
            ]},
            { year: '2025', entries: [
              { tag: 'Acme Chain', title: 'Security audit', desc: 'Full protocol audit covering consensus integrity and upgrade safety.' },
              { tag: 'Acme Chain', title: 'Public testnet', desc: 'Proof-of-Authority testnet with a curated validator set.' },
            ]},
          ],
        },
      }}
    />
  </Static>
);
