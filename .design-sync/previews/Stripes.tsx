import * as React from 'react';
import { Stripes } from 'croptiptap';

// Inherits the surrounding text color (currentColor).
export const Default = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <Stripes />
    <span className="mono">currentColor</span>
  </div>
);

// Explicit accent fill.
export const Accent = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <Stripes color="var(--ice)" />
    <span className="mono">color="var(--ice)"</span>
  </div>
);

// How the site places it: the `.service-glyph` box in a service card's top-right corner.
export const InServiceCard = () => (
  <div className="service-grid" style={{ gridTemplateColumns: '1fr', maxWidth: 420 }}>
    <div className="service">
      <div className="service-glyph"><Stripes /></div>
      <div className="service-num">— 01</div>
      <h3>Cryptography &amp; AI</h3>
      <p>New cryptographic primitives for trustless computation.</p>
      <div className="service-tags"><span className="tag">Cryptography</span><span className="tag">Trustless</span></div>
    </div>
  </div>
);
