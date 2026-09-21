import * as React from 'react';
import { ScrambleNum } from 'croptiptap';

// The site's use: a 2x2 stat grid, each value cipher-revealing on scroll-in.
export const StatGrid = () => (
  <div className="stat-grid">
    {[
      ['20+', 'Years engineering'],
      ['6', 'Years in blockchain'],
      ['2', 'Mainnets launched'],
      ['1', 'Security audit passed'],
    ].map(([n, l]) => (
      <div className="stat" key={l}>
        <div className="num"><ScrambleNum value={n} /></div>
        <div className="lbl">{l}</div>
      </div>
    ))}
  </div>
);

// A single value in display type, outside the stat tile.
export const Display = () => (
  <div className="display" style={{ fontSize: 64, color: 'var(--ice)' }}>
    <ScrambleNum value={2026} />
  </div>
);
