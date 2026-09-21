// Type contract for the croptiptap.com design system (design-sync entry).
// Hand-written: the site is plain JSX. Keep in sync with src/*.jsx.

import * as React from 'react';

// ---------------------------------------------------------------------------
// Copy - the bilingual content object every section renders from.
// ---------------------------------------------------------------------------

export type Lang = 'en' | 'fr';

export interface NavCopy {
  services: string;
  work: string;
  studio: string;
  partners: string;
  contact: string;
  /** Nav call-to-action label ("Start a project"). */
  cta: string;
}

export interface HeroCopy {
  /** Mono eyebrow above the headline ("Engineering studio · Est. 2025"). */
  eyebrow: string;
  /** Headline fragments: h1a <em>h1b</em> h1c <em>h1d</em> h1e. */
  h1a: string;
  h1b: string;
  h1c: string;
  h1d: string;
  h1e: string;
  sub: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface ServiceItem {
  /** Two-digit index ("01"). */
  num: string;
  title: string;
  body: string;
  tags: string[];
}

export interface ServicesCopy {
  /** Section index line ("01 / Core focus"). */
  idx: string;
  title: string;
  lede: string;
  items: ServiceItem[];
}

export interface WorkEntry {
  /** Project label shown above the title ("Manifest Network"). */
  tag: string;
  title: string;
  desc: string;
}

export interface WorkGroup {
  year: string;
  entries: WorkEntry[];
}

export interface WorkCopy {
  idx: string;
  title: string;
  lede: string;
  /** Newest year first - the timeline caps read `<first year> · NOW` and `<last year> · START`. */
  items: WorkGroup[];
}

export interface Stat {
  /** Value rendered through <ScrambleNum/> ("20+", "6"). */
  n: string | number;
  /** Mono label under the value. */
  l: string;
}

export interface StudioCopy {
  idx: string;
  /** Plain part of the title; `titleEm` follows in <em>. */
  title: string;
  titleEm: string;
  body: string;
  stats: Stat[];
}

export interface PartnerItem {
  name: string;
  /** Relationship, shown small under the name ("Core engineering"). */
  kind: string;
}

export interface PartnersCopy {
  idx: string;
  title: string;
  lede: string;
  items: PartnerItem[];
}

export interface ContactFields {
  name: string;
  email: string;
  company: string;
  budget: string;
  scope: string;
  /** Submit button labels per form status. */
  send: string;
  sending: string;
  sent: string;
  error: string;
}

export interface ContactSideBlock {
  /** Mono key ("Direct", "Studio"). */
  k: string;
  /** Heading value; rendered as a link when `href` is set. */
  h: string;
  href?: string;
  sub?: string;
}

export interface ContactCopy {
  idx: string;
  title: string;
  titleEm: string;
  sub: string;
  fields: ContactFields;
  /** Options for the budget <select>. */
  budgets: string[];
  side: ContactSideBlock[];
}

export interface FooterCopy {
  rights: string;
}

/** One language's complete site copy. Pass `COPY.en` or `COPY.fr` as `t` to every section. */
export interface Copy {
  nav: NavCopy;
  hero: HeroCopy;
  services: ServicesCopy;
  work: WorkCopy;
  studio: StudioCopy;
  partners: PartnersCopy;
  contact: ContactCopy;
  footer: FooterCopy;
}

/** The site's bilingual copy. `COPY.en` / `COPY.fr` are the `t` prop every section expects. */
export declare const COPY: Record<Lang, Copy>;

// ---------------------------------------------------------------------------
// Behaviour
// ---------------------------------------------------------------------------

/**
 * Reveal-on-scroll. Adds `.in` to every `.reveal` element once it enters the
 * viewport - sections render their content with `.reveal` (opacity 0 until
 * revealed), so call this once at the page root or nothing below the hero
 * becomes visible. Pass deps that re-render the sections (e.g. the language)
 * so newly mounted elements get observed.
 */
export declare function useReveal(deps?: React.DependencyList): void;

// ---------------------------------------------------------------------------
// Atoms
// ---------------------------------------------------------------------------

export interface LogoProps {
  /** Class on the <img>. `nav-logo` (default, 22px tall) in the nav, `footer-logo` (18px) in the footer. */
  className?: string;
}
/** Croptiptap wordmark image. */
export declare const Logo: React.FC<LogoProps>;

export interface MountainsProps {}
/**
 * Decorative multi-layer Laurentian mountain silhouette with a beacon tower -
 * the hero backdrop. Absolutely positioned inside a `position:relative`
 * parent (`.hero-bg`); 44vh tall; aria-hidden.
 */
export declare const Mountains: React.FC<MountainsProps>;

export interface StripesProps {
  /** Fill for the three diagonal bars. Default `currentColor`. */
  color?: string;
}
/** 24x16 decorative diagonal-stripes glyph (the service card mark). */
export declare const Stripes: React.FC<StripesProps>;

export interface ScrambleNumProps {
  /** The final value; each character cycles through noise glyphs then locks in left-to-right when scrolled into view. */
  value: string | number;
}
/** Cipher-reveal number for stats. Respects prefers-reduced-motion (renders the value immediately). */
export declare const ScrambleNum: React.FC<ScrambleNumProps>;

// ---------------------------------------------------------------------------
// Sections - each is a full-width <section> that takes the copy object `t`.
// ---------------------------------------------------------------------------

export interface HeroTweaks {
  /** Show the drifting aurora blobs behind the mountains. */
  aurora?: boolean;
}
export interface HeroProps {
  t: Copy;
  tweaks: HeroTweaks;
}
/** Full-viewport hero: eyebrow, two-em headline, sub, primary + secondary CTA, mountains backdrop. Anchor: #top. */
export declare const Hero: React.FC<HeroProps>;

export interface ServicesProps {
  t: Copy;
}
/** "Where we focus" - section head + 2x2 grid of service cards (stripes glyph, number, title, body, tags). Anchor: #services. */
export declare const Services: React.FC<ServicesProps>;

export interface WorkProps {
  t: Copy;
}
/** "Selected work" - vertical timeline grouped by year with NOW/START caps. Anchor: #work. */
export declare const Work: React.FC<WorkProps>;

export interface StudioProps {
  t: Copy;
}
/** About block: title with em, body paragraph, 2x2 stat grid with ScrambleNum values. Anchor: #studio. */
export declare const Studio: React.FC<StudioProps>;

export interface PartnersProps {
  t: Copy;
}
/** Partner strip - grid of name + kind tiles. Anchor: #partners. */
export declare const Partners: React.FC<PartnersProps>;

export interface ContactProps {
  t: Copy;
}
/** Contact section: web3forms-backed form (name/email/company/budget/scope) beside contact details and a wireframe map of Sherbrooke. Anchor: #contact. */
export declare const Contact: React.FC<ContactProps>;

export interface FooterProps {
  t: Copy;
}
/** Footer logo + rights line. */
export declare const Footer: React.FC<FooterProps>;

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export interface AppProps {}
/**
 * The complete croptiptap.com landing page: sticky nav with EN/FR toggle and
 * mobile drawer, then Hero, Services, Work, Studio, Partners, Contact, Footer.
 * Reads `window.__TWEAKS` ({language, accent, aurora}) when present; calls
 * useReveal itself.
 */
export declare const App: React.FC<AppProps>;
