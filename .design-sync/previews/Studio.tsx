import * as React from 'react';
import { Studio, COPY } from 'croptiptap';
import { Static } from '../preview-helpers';

// As shipped: about text beside the 2x2 stat grid.
export const Default = () => (
  <Static><Studio t={COPY.en} /></Static>
);

// French copy.
export const French = () => (
  <Static><Studio t={COPY.fr} /></Static>
);

// Different stats and heading.
export const CustomStats = () => (
  <Static>
    <Studio
      t={{
        ...COPY.en,
        studio: {
          idx: '03 / Team',
          title: 'A small team, ',
          titleEm: 'senior by default.',
          body: 'Every engagement is staffed by people who have shipped a mainnet. No hand-offs to juniors, no account managers - the engineers you meet are the engineers who build.',
          stats: [
            { n: '4', l: 'Engineers' },
            { n: '12', l: 'Chains launched' },
            { n: '40+', l: 'Audits reviewed' },
            { n: '3', l: 'Time zones' },
          ],
        },
      }}
    />
  </Static>
);
