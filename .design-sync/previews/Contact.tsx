import * as React from 'react';
import { Contact, COPY } from 'croptiptap';
import { Static } from '../preview-helpers';

// As shipped: form beside contact details and the Sherbrooke map.
export const Default = () => (
  <Static><Contact t={COPY.en} /></Static>
);

// French copy.
export const French = () => (
  <Static><Contact t={COPY.fr} /></Static>
);
