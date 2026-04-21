// Services, Work, Studio, Partners, Contact, Footer

const Services = ({ t }) => (
  <section className="section" id="services">
    <div className="container">
      <div className="section-head reveal">
        <div className="mono section-idx">{t.services.idx}</div>
        <div>
          <h2>{t.services.title}</h2>
          <p className="lede">{t.services.lede}</p>
        </div>
      </div>
      <div className="service-grid">
        {t.services.items.map((s, i) => (
          <div className="service reveal" key={i}>
            <div className="service-glyph"><Stripes size={24} /></div>
            <div className="service-num">— {s.num}</div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <div className="service-tags">
              {s.tags.map((tg, j) => <span className="tag" key={j}>{tg}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Work = ({ t }) => {
  const first = t.work.items[0]?.year;
  const last = t.work.items[t.work.items.length - 1]?.year;
  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-head reveal">
          <div className="mono section-idx">{t.work.idx}</div>
          <div>
            <h2>{t.work.title}</h2>
            <p className="lede">{t.work.lede}</p>
          </div>
        </div>
        <div className="timeline reveal">
          <div className="timeline-cap top">{first}<span className="dash">·</span>NOW</div>
          {t.work.items.map((g, i) => (
            <div className={`tl-group${g.entries.length > 1 ? ' multi' : ''}`} key={i}>
              <div className="tl-year">{g.year}</div>
              <div className="tl-entries">
                {g.entries.map((e, j) => (
                  <div className="tl-entry" key={j}>
                    <div className="tl-node" />
                    <div className="tl-body">
                      <div className="tl-tag">{e.tag}</div>
                      <div className="tl-title">{e.title}</div>
                      <div className="tl-desc">{e.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="timeline-cap bottom">{last}<span className="dash">·</span>START</div>
        </div>
      </div>
    </section>
  );
};

const Studio = ({ t }) => (
  <section className="section" id="studio">
    <div className="container">
      <div className="about">
        <div className="reveal">
          <div className="mono section-idx">{t.studio.idx}</div>
          <h2>{t.studio.title}<em>{t.studio.titleEm}</em></h2>
          <p>{t.studio.body}</p>
        </div>
        <div className="stat-grid reveal">
          {t.studio.stats.map((s, i) => (
            <div className="stat" key={i}>
              <div className="num"><ScrambleNum value={s.n} /></div>
              <div className="lbl">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Partners = ({ t }) => (
  <section className="section" id="partners">
    <div className="container">
      <div className="section-head reveal">
        <div className="mono section-idx">{t.partners.idx}</div>
        <div>
          <h2>{t.partners.title}</h2>
          <p className="lede">{t.partners.lede}</p>
        </div>
      </div>
      <div className="partner-strip reveal">
        {t.partners.items.map((p, i) => (
          <div className="partner" key={i}>
            <div className="inner">
              {p.name}
              <small>{p.kind}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WEB3FORMS_KEY = 'a0e9977e-aa33-46be-92c2-d77a016d7737';

const Contact = ({ t }) => {
  // status: 'idle' | 'sending' | 'sent' | 'error'
  const [status, setStatus] = React.useState('idle');
  const formRef = React.useRef(null);

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const formData = new FormData(e.currentTarget);
    // Honeypot — bots fill this; real users don't.
    if (formData.get('botcheck')) { setStatus('sent'); return; }
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus('sent');
        formRef.current?.reset();
        setTimeout(() => setStatus('idle'), 6000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 6000);
      }
    } catch (err) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  const btnLabel =
    status === 'sending' ? t.contact.fields.sending :
    status === 'sent'    ? t.contact.fields.sent :
    status === 'error'   ? t.contact.fields.error :
                           t.contact.fields.send;

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-inner">
          <div className="reveal">
            <div className="mono section-idx">{t.contact.idx}</div>
            <h2>{t.contact.title} <em>{t.contact.titleEm}</em></h2>
            <p className="lede" style={{ marginTop: 24, maxWidth: '48ch' }}>{t.contact.sub}</p>
            <form ref={formRef} className="contact-form" onSubmit={submit} style={{ marginTop: 40 }}>
              <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
              <input type="hidden" name="subject" value="New Croptiptap inquiry" />
              <input type="hidden" name="from_name" value="croptiptap.com" />
              {/* Honeypot — hidden from real users */}
              <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />
              <div className="field-row">
                <div className="field">
                  <label>{t.contact.fields.name}</label>
                  <input type="text" name="name" required />
                </div>
                <div className="field">
                  <label>{t.contact.fields.email}</label>
                  <input type="email" name="email" required />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label>{t.contact.fields.company}</label>
                  <input type="text" name="company" />
                </div>
                <div className="field">
                  <label>{t.contact.fields.budget}</label>
                  <select name="budget">
                    {t.contact.budgets.map((b, i) => <option key={i}>{b}</option>)}
                  </select>
                </div>
              </div>
              <div className="field">
                <label>{t.contact.fields.scope}</label>
                <textarea name="message" rows={3} />
              </div>
              <div style={{ marginTop: 8 }}>
                <button
                  className={`btn btn-primary status-${status}`}
                  type="submit"
                  disabled={status === 'sending' || status === 'sent'}
                >
                  {btnLabel}
                  {status === 'idle' && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/></svg>
                  )}
                </button>
              </div>
            </form>
          </div>
          <div className="contact-side reveal">
            {t.contact.side.map((s, i) => (
              <div className="contact-side-block" key={i}>
                <div className="mono">{s.k}</div>
                <h4>{s.href ? <a href={s.href}>{s.h}</a> : s.h}</h4>
                {s.sub && <div style={{ color: 'var(--fog)', fontSize: 13, marginTop: 4 }}>{s.sub}</div>}
              </div>
            ))}
            <div className="contact-side-block">
              <div className="mono">Coordinates</div>
              <svg viewBox="0 0 240 180" className="sherb-map" style={{ width: '100%', marginTop: 16, display: 'block' }} aria-label="Regional wireframe map: Sherbrooke, north of the 45th parallel">
                <defs>
                  <pattern id="gridp" width="12" height="12" patternUnits="userSpaceOnUse">
                    <path d="M12 0H0V12" fill="none" className="sm-grid-fine" strokeWidth="0.5"/>
                  </pattern>
                  <pattern id="gridp2" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M60 0H0V60" fill="none" className="sm-grid-coarse" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="240" height="180" fill="url(#gridp)" />
                <rect width="240" height="180" fill="url(#gridp2)" />

                {/* Continental labels — large, faint, background layer */}
                <text x="50" y="52" className="sm-label-sub" fontFamily="JetBrains Mono Variable" fontSize="9" letterSpacing="4" opacity="0.4">CANADA</text>
                <text x="170" y="156" className="sm-label-sub" fontFamily="JetBrains Mono Variable" fontSize="9" letterSpacing="4" opacity="0.4">U.S.A.</text>

                {/* St. Lawrence river — flows ENE across the top (Montreal → Québec City) */}
                <path d="M0 88 C 30 80, 55 78, 82 68 S 135 32, 180 18 S 225 4, 240 0"
                      fill="none" className="sm-river-halo" strokeWidth="3.5" strokeLinecap="round"/>
                <path d="M0 88 C 30 80, 55 78, 82 68 S 135 32, 180 18 S 225 4, 240 0"
                      fill="none" className="sm-river" strokeWidth="1.3" strokeLinecap="round"/>

                {/* Lake Champlain — elongated N-S, straddles the 45th parallel */}
                <path d="M52 100 C 46 112, 46 134, 50 152 C 54 160, 60 156, 60 140 C 61 122, 58 106, 55 100 Z"
                      fill="var(--ice)" fillOpacity="0.12" className="sm-river-halo" strokeWidth="2" strokeLinejoin="round"/>
                <path d="M52 100 C 46 112, 46 134, 50 152 C 54 160, 60 156, 60 140 C 61 122, 58 106, 55 100 Z"
                      fill="none" className="sm-river" strokeWidth="0.9" strokeLinejoin="round"/>

                {/* Connecticut River — headwaters at the border, flows south (VT/NH boundary) */}
                <path d="M148 108 C 150 128, 153 152, 151 180"
                      fill="none" className="sm-river-halo" strokeWidth="2.2" strokeLinecap="round"/>
                <path d="M148 108 C 150 128, 153 152, 151 180"
                      fill="none" className="sm-river" strokeWidth="0.8" strokeLinecap="round"/>

                {/* 45° N — US/Canada border */}
                <path d="M0 103 H 240" fill="none" className="sm-roads" strokeWidth="0.6" strokeDasharray="4 3"/>

                {/* Sherbrooke — location marker */}
                <circle cx="113" cy="82" r="3" className="sm-dot"/>
                <circle cx="113" cy="82" r="9" fill="none" className="sm-ring" strokeOpacity="0.5"/>
                <circle cx="113" cy="82" r="16" fill="none" className="sm-ring" strokeOpacity="0.2"/>
                {/* Radar ping — expands outward + fades. Telemetry, not decoration. */}
                <circle cx="113" cy="82" r="3" fill="none" className="sm-ping sm-ping-1" strokeWidth="0.8"/>
                <circle cx="113" cy="82" r="3" fill="none" className="sm-ping sm-ping-2" strokeWidth="0.8"/>

                {/* Crosshair ticks */}
                <g className="sm-ring" strokeWidth="0.6" strokeOpacity="0.6" fill="none">
                  <path d="M113 64 V 72"/>
                  <path d="M113 92 V 100"/>
                  <path d="M95 82 H 103"/>
                  <path d="M123 82 H 131"/>
                </g>

                {/* Feature labels */}
                <text x="175" y="14" className="sm-label-sub" fontFamily="JetBrains Mono Variable" fontSize="6" letterSpacing="1">ST. LAWRENCE</text>
                <text x="66" y="138" className="sm-label-sub" fontFamily="JetBrains Mono Variable" fontSize="6" letterSpacing="1">CHAMPLAIN</text>
                <text x="155" y="128" className="sm-label-sub" fontFamily="JetBrains Mono Variable" fontSize="5.5" letterSpacing="1">CONNECTICUT</text>
                <text x="208" y="100" className="sm-label-sub" fontFamily="JetBrains Mono Variable" fontSize="5.5" letterSpacing="1">45° N</text>

                {/* Sherbrooke label + coords */}
                <text x="123" y="78" className="sm-label-main" fontFamily="JetBrains Mono Variable" fontSize="7.5" letterSpacing="0.5">SHERBROOKE</text>
                <text x="123" y="88" className="sm-label-sub" fontFamily="JetBrains Mono Variable" fontSize="6">45.4°N · 71.9°W</text>

                {/* Scale bar */}
                <g transform="translate(14, 170)" className="sm-scale" strokeWidth="0.5" fill="none">
                  <path d="M0 0 H 40"/>
                  <path d="M0 -2 V 2 M20 -2 V 2 M40 -2 V 2"/>
                </g>
                <text x="14" y="178" className="sm-label-sub" fontFamily="JetBrains Mono Variable" fontSize="5.5">0 — 100 km</text>

                {/* N compass */}
                <g transform="translate(218, 24)" className="sm-scale" strokeWidth="0.5" fill="none">
                  <circle r="8"/>
                  <path d="M0 -6 L 0 6"/>
                  <path d="M-3 -3 L 0 -6 L 3 -3" className="sm-compass-arrow"/>
                </g>
                <text x="216" y="42" className="sm-label-sub" fontFamily="JetBrains Mono Variable" fontSize="5.5">N</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ t }) => (
  <footer className="container footer">
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Logo className="footer-logo" />
    </div>
    <div>{t.footer.rights}</div>
  </footer>
);

Object.assign(window, { Services, Work, Studio, Partners, Contact, Footer });
