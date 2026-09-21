import * as React from 'react';
import { Hero, COPY } from 'croptiptap';

// As shipped: English copy with the aurora backdrop.
export const Default = () => <Hero t={COPY.en} tweaks={{ aurora: true }} />;

// Aurora off - mountains and grain only.
export const NoAurora = () => <Hero t={COPY.en} tweaks={{}} />;

// French copy.
export const French = () => <Hero t={COPY.fr} tweaks={{ aurora: true }} />;
