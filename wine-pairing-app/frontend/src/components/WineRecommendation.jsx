/* eslint-disable react/prop-types */

// ── Helpers ────────────────────────────────────────────────────────────────────
const LEVEL_MAP = { low: 1, 'off-dry': 1, light: 1, dry: 0, medium: 2, high: 3, full: 3, sweet: 3 };
const barWidth = (val) => {
  const n = LEVEL_MAP[val?.toLowerCase()] ?? 1;
  return `${Math.round((n / 3) * 100)}%`;
};

const JOURNEY_ICONS = { sight: '👁', smell: '👃', taste: '👅', finish: '✨', mood: '💫' };

function Tags({ items, cls }) {
  if (!items?.length) return null;
  return (
    <>
      {items.map((t, i) => (
        <span key={i} className={`tag ${cls}`}>{t}</span>
      ))}
    </>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function WineRecommendation({ data, onReset }) {
  const { extractedWines = [], recommendation: rec } = data;
  if (!rec) return null;

  const { wineName, varietal, region, vintage, price, pairingScore, pairing, wineProfile, sensoryJourney, servingTips, alternativeWine } = rec;
  const colorHex = wineProfile?.colorHex || '#8B1A1A';

  return (
    <div>
      {/* ── Recommendation hero ─────────────────────────────────────────── */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="card-title" style={{ marginBottom: '1.5rem' }}>
          🏆 &nbsp;Your Perfect Pairing
        </div>

        <div className="rec-hero">
          {/* Wine colour blob */}
          <div className="wine-blob" style={{ backgroundColor: colorHex, boxShadow: `0 0 30px ${colorHex}80` }} />

          <div className="rec-meta">
            <h2>{wineName}</h2>
            <div className="rec-sub">{[varietal, region].filter(Boolean).join(' · ')}{vintage ? ` · ${vintage}` : ''}</div>
            {price && <div className="rec-price">{price}</div>}
          </div>

          <div className="score-badge">
            <div className="score-num">{pairingScore}<span style={{ fontSize: '1rem' }}>/10</span></div>
            <div className="score-label">Pairing score</div>
          </div>
        </div>

        {pairing?.headline && <p className="headline">"{pairing.headline}"</p>}

        {pairing?.explanation && <p className="explanation">{pairing.explanation}</p>}

        {/* Synergies & contrasts */}
        {(pairing?.flavorSynergies?.length || pairing?.contrastElements?.length) && (
          <>
            <div className="section-label">Flavor Dynamics</div>
            <div className="tags" style={{ marginBottom: '0.5rem' }}>
              <Tags items={pairing.flavorSynergies} cls="tag-synergy" />
              <Tags items={pairing.contrastElements} cls="tag-contrast" />
            </div>
            <div className="divider" />
          </>
        )}

        {/* Wine profile bars */}
        {wineProfile && (
          <>
            <div className="section-label">Wine Profile</div>
            <div className="profile-grid">
              {[
                ['Body',     wineProfile.body],
                ['Tannins',  wineProfile.tannins],
                ['Acidity',  wineProfile.acidity],
                ['Sweetness',wineProfile.sweetness],
                ['Alcohol',  wineProfile.alcohol],
              ].map(([label, val]) => val && (
                <div key={label} className="profile-row">
                  <div className="pr-label"><span>{label}</span><span>{val}</span></div>
                  <div className="bar-track"><div className="bar-fill" style={{ width: barWidth(val) }} /></div>
                </div>
              ))}
            </div>

            {/* Primary flavors + aromas */}
            <div className="tags">
              <Tags items={wineProfile.primaryFlavors} cls="tag-flavor" />
              <Tags items={wineProfile.aromas}        cls="tag-aroma"  />
            </div>

            {wineProfile.finish && (
              <p style={{ fontSize: '0.85rem', color: 'var(--muted)', fontStyle: 'italic', marginTop: '0.4rem' }}>
                Finish: {wineProfile.finish}
              </p>
            )}

            <div className="divider" />
          </>
        )}

        {/* Sensory journey */}
        {sensoryJourney && Object.values(sensoryJourney).some(Boolean) && (
          <>
            <div className="section-label">Sensory Journey</div>
            <div className="journey-grid">
              {Object.entries(sensoryJourney).map(([sense, text]) => text && (
                <div key={sense} className="journey-card">
                  <div className="j-sense">{JOURNEY_ICONS[sense] || '✦'} {sense}</div>
                  <div className="j-text">{text}</div>
                </div>
              ))}
            </div>
            <div className="divider" />
          </>
        )}

        {/* Serving tips */}
        {servingTips && (
          <>
            <div className="section-label">Serving Tips</div>
            <div className="tips-row">
              {servingTips.temperature && (
                <div className="tip-item">
                  <div className="t-icon">🌡</div>
                  <div className="t-label">Temperature</div>
                  <div className="t-value">{servingTips.temperature}</div>
                </div>
              )}
              {servingTips.glassType && (
                <div className="tip-item">
                  <div className="t-icon">🥂</div>
                  <div className="t-label">Glass</div>
                  <div className="t-value">{servingTips.glassType}</div>
                </div>
              )}
              {servingTips.decanting && (
                <div className="tip-item">
                  <div className="t-icon">🍾</div>
                  <div className="t-label">Decanting</div>
                  <div className="t-value">{servingTips.decanting}</div>
                </div>
              )}
            </div>
          </>
        )}

        {/* Alternative wine */}
        {alternativeWine?.wineName && (
          <>
            <div className="divider" />
            <div className="section-label">Runner-Up</div>
            <div className="alt-wine">
              <span className="alt-icon">🥈</span>
              <div>
                <div className="alt-name">{alternativeWine.wineName}</div>
                <div className="alt-reason">{alternativeWine.reason}</div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ── Extracted wine list ─────────────────────────────────────────── */}
      {extractedWines.length > 0 && (
        <div className="card">
          <div className="card-title">📋 &nbsp;All Wines on the List ({extractedWines.length})</div>
          <div className="wine-list">
            {extractedWines.map((w, i) => {
              const isRec = w.name?.toLowerCase() === wineName?.toLowerCase();
              return (
                <div key={i} className={`wine-list-item ${isRec ? 'is-recommended' : ''}`}>
                  <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {w.name}{w.varietal ? ` — ${w.varietal}` : ''}
                  </span>
                  {isRec && <span className="wl-badge">✓ Recommended</span>}
                  {w.price && <span className="wl-price">{w.price}</span>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Reset */}
      <div className="reset-row">
        <button className="btn btn-secondary" onClick={onReset} style={{ padding: '0.7rem 2rem' }}>
          ↺ &nbsp;Start Over
        </button>
      </div>
    </div>
  );
}
