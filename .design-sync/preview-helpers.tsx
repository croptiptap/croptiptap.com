// Shared by the authored previews in .design-sync/previews/.
//
// Preview cards are static captures. The site reveals section content on
// scroll (`.reveal` is opacity:0 until useReveal()'s IntersectionObserver adds
// `.in`), which would leave everything below the card's first viewport
// invisible in a capture. <Static> forces the revealed state for the card only;
// real pages built with the DS call useReveal() at their root instead.
import * as React from 'react';

export const Static = ({ children }: { children: React.ReactNode }) => (
  <>
    <style>{'.reveal{opacity:1!important;transform:none!important;transition:none!important}'}</style>
    {children}
  </>
);
