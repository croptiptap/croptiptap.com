// Atomic reusable pieces: Logo, Mountain silhouette, Stripes, ScrambleNum, useReveal

const Logo = ({ className = 'nav-logo' }) => (
  <img src="assets/logo.png" alt="Croptiptap" className={className} />
);

// Multi-layered mountain silhouette — Laurentian feel. Intentionally static.
// Two quiet nods to the Eastern Townships:
//   - Mont Orford's distinctive 3-peak profile appears on the far range (~x 520–760)
//   - Mont Bellevue's communications tower sits on a mid-range peak (~x 800)
const Mountains = () => (
  <div className="mountain-layer" aria-hidden>
    <svg className="mountains-svg" viewBox="0 0 1440 360" preserveAspectRatio="none" style={{ height: '44vh' }}>
      <defs>
        <linearGradient id="m1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#93a8bd" stopOpacity="0" />
          <stop offset="1" stopColor="#93a8bd" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="m2" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#6f86a0" stopOpacity="0" />
          <stop offset="1" stopColor="#6f86a0" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="m3" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4b5f7a" stopOpacity="0" />
          <stop offset="1" stopColor="#4b5f7a" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      {/* Far range — includes Mont Orford's 3-peak ridge between x=520 and x=760.
          Pics: Alfred-DesRochers (lower left), Orford (highest center), de l'Ours (right). */}
      <path d="M0 240 L120 200 L220 220 L340 180 L460 205
               L520 200 L560 155 L600 185 L640 135 L680 180 L720 150 L760 195
               L800 165 L920 195 L1040 175 L1160 200 L1280 180 L1440 210
               L1440 360 L0 360 Z" fill="url(#m1)" opacity="0.9" />
      {/* Mid range */}
      <path d="M0 280 L100 250 L200 265 L320 225 L440 255 L560 220 L680 245 L800 205 L960 250 L1080 225 L1200 255 L1320 230 L1440 260 L1440 360 L0 360 Z" fill="url(#m2)" opacity="0.9" />
      {/* Near range */}
      <path d="M0 320 L140 290 L260 310 L400 275 L540 305 L680 280 L820 300 L960 275 L1100 305 L1240 280 L1440 305 L1440 360 L0 360 Z" fill="url(#m3)" opacity="0.95" />
    </svg>
    {/* Mont Bellevue communications tower — rendered as its own SVG so it keeps its
        proportions on narrow viewports. The mountain SVG uses preserveAspectRatio="none",
        which squashes the guy wires and beam into the mast on mobile if the tower
        lives inside it. Base sits at the mid-range peak at x=800/1440=55.55%,
        y=205/360=56.94%; top at y=158/360=43.89%. */}
    <svg className="mtn-tower-svg" viewBox="0 0 12 47" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <g className="mtn-tower" opacity="0.9">
        <line className="mast" x1="6" y1="47" x2="6" y2="0" stroke="#2a3748" strokeLinecap="square" />
        <line className="guy"  x1="6" y1="17" x2="0" y2="42" stroke="#2a3748" opacity="0.7" />
        <line className="guy"  x1="6" y1="17" x2="12" y2="42" stroke="#2a3748" opacity="0.7" />
        <line className="beam" x1="1" y1="10" x2="11" y2="10" stroke="#2a3748" />
      </g>
    </svg>
    {/* Aviation beacon — pulled out of the SVG so it stays a true circle regardless of
        the viewBox's non-uniform stretch (preserveAspectRatio="none" distorts circles). */}
    <span className="mtn-beacon" aria-hidden></span>
  </div>
);

// Decorative diagonal stripes SVG
const Stripes = ({ color = 'currentColor' }) => (
  <svg width="24" height="16" viewBox="0 0 24 16" aria-hidden>
    <rect x="0" y="0" width="24" height="4" fill={color} transform="skewX(-20)" />
    <rect x="0" y="6" width="24" height="4" fill={color} transform="skewX(-20)" />
    <rect x="0" y="12" width="24" height="4" fill={color} transform="skewX(-20)" />
  </svg>
);

// Scramble / cipher-reveal number. Each character slot cycles through noise glyphs
// and locks into the real character left-to-right. Triggered once on scroll-into-view.
const SCRAMBLE_GLYPHS = '░▒▓█/\\—·#*0123456789';
const pickGlyph = () => SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];

const ScrambleNum = ({ value }) => {
  const chars = String(value).split('');
  const ref = React.useRef(null);
  const [display, setDisplay] = React.useState(() => chars.map(() => pickGlyph()));
  const startedRef = React.useRef(false);

  React.useEffect(() => {
    // Respect reduced motion — render final value immediately.
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(chars);
      startedRef.current = true;
      return;
    }

    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        io.disconnect();

        // Per-slot: cycle glyphs at 55ms intervals, lock at staggered times (earliest slots first).
        const TICK = 55;
        const BASE_LOCK = 260;
        const STAGGER = 130;
        const intervals = [];
        const lockTimes = chars.map((_, i) => BASE_LOCK + i * STAGGER);
        const locked = chars.map(() => false);

        // Master ticker — re-roll glyphs for not-yet-locked slots.
        const tickId = setInterval(() => {
          setDisplay(prev => prev.map((c, i) => (locked[i] ? c : pickGlyph())));
        }, TICK);
        intervals.push(() => clearInterval(tickId));

        // Schedule each slot's lock.
        chars.forEach((realChar, i) => {
          const timeout = setTimeout(() => {
            locked[i] = true;
            setDisplay(prev => {
              const next = [...prev];
              next[i] = realChar;
              return next;
            });
            // If all locked, stop the master ticker.
            if (locked.every(Boolean)) clearInterval(tickId);
          }, lockTimes[i]);
          intervals.push(() => clearTimeout(timeout));
        });
      });
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); };
    // Intentionally only rerun if the underlying value changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} className="scramble" aria-label={String(value)}>
      {display.map((c, i) => (
        <span key={i} className="scramble-slot" aria-hidden>{c}</span>
      ))}
    </span>
  );
};

// Reveal-on-scroll. Adds `.in` to every `.reveal` element once it enters the
// viewport (.reveal is opacity:0 until then — see styles.css). Call once at the
// page root; pass deps that re-render the sections (e.g. the language) so newly
// mounted elements get observed too.
const useReveal = (deps = []) => {
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.08 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};

Object.assign(window, { Logo, Mountains, Stripes, ScrambleNum, useReveal });
