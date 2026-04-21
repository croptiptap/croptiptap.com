// Tweaks panel + host communication

const TWEAK_KEYS = {
  accents: ['#1fd1ff', '#5fb8ff', '#8ee7fb', '#2de0c6', '#8b7dff'],
};

const Tweaks = ({ tweaks, setTweaks, active }) => {
  if (!active) return null;
  const set = (patch) => {
    const next = { ...tweaks, ...patch };
    setTweaks(next);
    try {
      window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
    } catch (e) {}
  };
  return (
    <div className="tweaks-panel">
      <h5>
        Tweaks
        <span style={{ color: 'var(--fog)', fontWeight: 400 }}>Croptiptap</span>
      </h5>

      <div className="tweaks-label">Language</div>
      <div className="tweaks-row">
        <button className={tweaks.language === 'en' ? 'active' : ''} onClick={() => set({ language: 'en' })}>English</button>
        <button className={tweaks.language === 'fr' ? 'active' : ''} onClick={() => set({ language: 'fr' })}>Français</button>
      </div>

      <div className="tweaks-label">Accent</div>
      <div className="tweaks-swatches" style={{ marginBottom: 16 }}>
        {TWEAK_KEYS.accents.map(c => (
          <button
            key={c}
            className={tweaks.accent === c ? 'active' : ''}
            style={{ background: c }}
            onClick={() => set({ accent: c })}
            aria-label={c}
          />
        ))}
      </div>

      <div className="tweaks-toggle">
        <label htmlFor="t-aurora">Aurora</label>
        <input id="t-aurora" type="checkbox" checked={!!tweaks.aurora} onChange={(e) => set({ aurora: e.target.checked })} />
      </div>
    </div>
  );
};

window.Tweaks = Tweaks;
