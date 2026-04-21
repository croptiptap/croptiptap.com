// Hero section

const Hero = ({ t, tweaks }) => {
  return (
    <section className="hero" id="top">
      <div className="hero-bg">
        {tweaks.aurora && (
          <div className="aurora-layer" aria-hidden>
            <span className="blob a" />
            <span className="blob b" />
            <span className="blob c" />
          </div>
        )}
        <Mountains />
        <div className="grain" />
      </div>

      <div className="hero-content">
        <div className="container">
          <div className="eyebrow reveal in">{t.hero.eyebrow}</div>

          <h1 className="reveal in">
            {t.hero.h1a}{' '}
            <em>{t.hero.h1b}</em>
            {t.hero.h1c}{' '}
            <em>{t.hero.h1d}</em>
            {t.hero.h1e}
          </h1>

          <p className="hero-sub reveal in">{t.hero.sub}</p>

          <div className="hero-cta-row reveal in">
            <a href="mailto:hello@croptiptap.com" className="btn btn-primary">
              {t.hero.ctaPrimary}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/></svg>
            </a>
            <a href="#work" className="btn">{t.hero.ctaSecondary}</a>
          </div>
        </div>
      </div>
    </section>
  );
};

window.Hero = Hero;
