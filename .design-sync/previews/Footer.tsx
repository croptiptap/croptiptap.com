import * as React from 'react';
import { Footer, COPY } from 'croptiptap';

// As shipped.
export const Default = () => <Footer t={COPY.en} />;

// French copy.
export const French = () => <Footer t={COPY.fr} />;

// Your own rights line.
export const CustomRights = () => (
  <Footer t={{ ...COPY.en, footer: { rights: '© 2026 Acme Labs — Built in Montréal' } }} />
);
