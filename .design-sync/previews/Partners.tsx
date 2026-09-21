import * as React from 'react';
import { Partners, COPY } from 'croptiptap';
import { Static } from '../preview-helpers';

// As shipped: five partner tiles.
export const Default = () => (
  <Static><Partners t={COPY.en} /></Static>
);

// French copy.
export const French = () => (
  <Static><Partners t={COPY.fr} /></Static>
);

// Fewer tiles: the strip keeps its 5-column grid and leaves the tail open.
export const ThreePartners = () => (
  <Static>
    <Partners
      t={{
        ...COPY.en,
        partners: {
          ...COPY.en.partners,
          items: [
            { name: 'Manifest Network', kind: 'Core engineering' },
            { name: 'Hashlock', kind: 'Audits' },
            { name: 'Cosmos', kind: 'Ecosystem' },
          ],
        },
      }}
    />
  </Static>
);
