import { useState } from 'react';
import CameraSection from './components/CameraSection.jsx';
import FoodInput from './components/FoodInput.jsx';
import WineRecommendation from './components/WineRecommendation.jsx';

const LOAD_PHRASES = [
  'Scanning your wine list…',
  'Consulting the cellar…',
  'Matching flavour profiles…',
  'Selecting the finest pairing…',
  'Almost there…',
];

export default function App() {
  const [imageData, setImageData]     = useState(null);   // { base64, mediaType, dataUrl }
  const [food, setFood]               = useState('');
  const [loading, setLoading]         = useState(false);
  const [loadPhrase, setLoadPhrase]   = useState(0);
  const [result, setResult]           = useState(null);
  const [error, setError]             = useState('');

  const canSubmit = imageData && food.trim().length > 3;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    setError('');
    setResult(null);

    // Cycle through loading phrases
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % LOAD_PHRASES.length;
      setLoadPhrase(idx);
    }, 2200);

    try {
      const response = await fetch('/api/pair-wine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64:   imageData.base64,
          imageMediaType: imageData.mediaType,
          foodDescription: food.trim(),
        }),
      });

      const json = await response.json();
      if (!response.ok || !json.success) {
        throw new Error(json.error || 'Something went wrong. Please try again.');
      }
      setResult(json.data);
    } catch (err) {
      setError(err.message);
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImageData(null);
    setFood('');
    setResult(null);
    setError('');
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-icon">🍷</div>
        <h1>Sommelier AI</h1>
        <p>Your personal wine pairing assistant</p>
      </header>

      <main className="main">
        {!result ? (
          <>
            <CameraSection onImageCaptured={setImageData} />
            <FoodInput value={food} onChange={setFood} />

            {!loading && (
              <div style={{ marginTop: '1.5rem' }}>
                <button
                  className="btn btn-gold"
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                >
                  🍷 &nbsp;Find My Perfect Wine Pairing
                </button>
                {!canSubmit && (
                  <p style={{ textAlign: 'center', marginTop: '0.6rem', fontSize: '0.82rem', color: 'var(--muted)' }}>
                    {!imageData ? 'Please scan or upload a wine list' : 'Please describe your meal'}
                  </p>
                )}
              </div>
            )}

            {loading && (
              <div className="card loading-state" style={{ marginTop: '1.25rem' }}>
                <span className="wine-glass-anim">🍷</span>
                <h3>{LOAD_PHRASES[loadPhrase]}</h3>
                <p>
                  Our AI sommelier is at work
                  <span className="loading-dots"><span>.</span><span>.</span><span>.</span></span>
                </p>
              </div>
            )}

            {error && (
              <div className="error-banner">
                ⚠️ &nbsp;{error}
              </div>
            )}
          </>
        ) : (
          <WineRecommendation data={result} onReset={handleReset} />
        )}
      </main>

      <footer style={{ textAlign: 'center', padding: '1.5rem', borderTop: '1px solid var(--border)', color: 'var(--muted)', fontSize: '0.78rem' }}>
        Powered by Claude AI · For demonstration purposes only
      </footer>
    </div>
  );
}
