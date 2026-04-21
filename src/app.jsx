// App root

// Keep in sync with the inline localStorage read in index.html.
const LANG_STORAGE_KEY = 'croptiptap.lang';

const App = () => {
  // Persisted language is already applied to window.__TWEAKS in the inline
  // script (so <html lang> and first paint agree), so we can read it as-is here.
  const [tweaks, setTweaks] = React.useState(window.__TWEAKS || {});
  const [tweaksActive, setTweaksActive] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  // Close mobile menu on link click or resize up
  React.useEffect(() => {
    const onResize = () => { if (window.innerWidth > 860) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Lock body scroll when mobile menu is open
  React.useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Accent is applied inline in index.html to avoid a flash on first paint;
  // this effect keeps it in sync when the Tweaks panel changes it at runtime.
  React.useEffect(() => {
    if (tweaks.accent) {
      document.documentElement.style.setProperty('--ice', tweaks.accent);
    }
  }, [tweaks.accent]);

  // Edit-mode host handshake (listener first, then announce)
  React.useEffect(() => {
    const handler = (e) => {
      const d = e.data || {};
      if (d.type === '__activate_edit_mode') setTweaksActive(true);
      if (d.type === '__deactivate_edit_mode') setTweaksActive(false);
    };
    window.addEventListener('message', handler);
    try {
      window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    } catch (e) {}
    return () => window.removeEventListener('message', handler);
  }, []);

  // Reveal on scroll
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.08 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [tweaks.language]);

  const lang = tweaks.language || 'en';
  const t = window.COPY[lang];

  React.useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l) => {
    const patch = { language: l };
    setTweaks(prev => ({ ...prev, ...patch }));
    try { localStorage.setItem(LANG_STORAGE_KEY, l); } catch (e) {}
    try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*'); } catch (e) {}
  };

  return (
    <div>
      <nav className={`nav${menuOpen ? ' menu-open' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" aria-label="Croptiptap" onClick={() => setMenuOpen(false)}><Logo /></a>
          <div className="nav-links">
            <a href="#services">{t.nav.services}</a>
            <a href="#work">{t.nav.work}</a>
            <a href="#studio">{t.nav.studio}</a>
            <a href="#partners">{t.nav.partners}</a>
            <a href="#contact">{t.nav.contact}</a>
            <span className="lang-toggle">
              <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
              <span className="sep">/</span>
              <button className={lang === 'fr' ? 'active' : ''} onClick={() => setLang('fr')}>FR</button>
            </span>
            <a href="#contact" className="nav-cta">{t.nav.cta}</a>
          </div>
          <button
            className="nav-burger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(v => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
      {/* Drawer is a sibling of .nav, not a descendant — .nav has backdrop-filter
          which creates a containing block and would scope position:fixed to the nav box. */}
      <div className={`nav-drawer${menuOpen ? ' open' : ''}`} onClick={e => { if (e.target.tagName === 'A') setMenuOpen(false); }}>
        <a href="#services">{t.nav.services}</a>
        <a href="#work">{t.nav.work}</a>
        <a href="#studio">{t.nav.studio}</a>
        <a href="#partners">{t.nav.partners}</a>
        <a href="#contact">{t.nav.contact}</a>
        <div className="nav-drawer-row">
          <span className="lang-toggle">
            <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
            <span className="sep">/</span>
            <button className={lang === 'fr' ? 'active' : ''} onClick={() => setLang('fr')}>FR</button>
          </span>
          <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>{t.nav.cta}</a>
        </div>
      </div>

      <Hero t={t} tweaks={tweaks} />
      <Services t={t} />
      <Work t={t} />
      <Studio t={t} />
      <Partners t={t} />
      <Contact t={t} />
      <Footer t={t} />

      <Tweaks tweaks={tweaks} setTweaks={setTweaks} active={tweaksActive} />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
