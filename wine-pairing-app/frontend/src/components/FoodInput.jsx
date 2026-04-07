import { useState } from 'react';

const HINTS = [
  'Grilled salmon with lemon butter',
  'Beef tenderloin, truffle sauce',
  'Lobster bisque & pasta',
  'Margherita pizza',
  'Mushroom risotto',
  'Duck confit, cherry sauce',
  'Cheese board (brie, aged cheddar)',
  'Oysters & seafood platter',
];

export default function FoodInput({ value, onChange }) {
  const [shown, setShown] = useState(4);

  return (
    <div className="card">
      <div className="card-title">
        <span className="step">2</span>
        What Are You Ordering?
      </div>

      <textarea
        className="food-textarea"
        placeholder="Describe your meal… e.g. Grilled salmon with lemon butter sauce and roasted asparagus"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={500}
      />

      <div className="food-hints">
        {HINTS.slice(0, shown).map((h) => (
          <span
            key={h}
            className="hint-chip"
            onClick={() => onChange(h)}
          >
            {h}
          </span>
        ))}
        {shown < HINTS.length && (
          <span className="hint-chip" style={{ opacity: 0.6 }} onClick={() => setShown(HINTS.length)}>
            more…
          </span>
        )}
      </div>
    </div>
  );
}
