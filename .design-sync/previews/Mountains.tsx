import * as React from 'react';
import { Mountains } from 'croptiptap';

// Standalone banner: the layer anchors to the bottom of a relative, fixed-height parent.
export const Standalone = () => (
  <div style={{ position: 'relative', height: 420, overflow: 'hidden' }}>
    <Mountains />
  </div>
);

// The full hero backdrop composition: aurora blobs + mountains + grain overlay.
export const HeroBackdrop = () => (
  <div style={{ position: 'relative', height: 420, overflow: 'hidden' }}>
    <div className="aurora-layer" aria-hidden>
      <span className="blob a" />
      <span className="blob b" />
      <span className="blob c" />
    </div>
    <Mountains />
    <div className="grain" />
  </div>
);
