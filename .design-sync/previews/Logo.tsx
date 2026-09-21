import * as React from 'react';
import { Logo } from 'croptiptap';

// In the nav: wrapped in the #top anchor, default `nav-logo` size (22px).
export const NavSize = () => (
  <a href="#top" aria-label="Croptiptap" style={{ display: 'inline-block' }}>
    <Logo />
  </a>
);

// In the footer: `footer-logo` (18px).
export const FooterSize = () => <Logo className="footer-logo" />;
