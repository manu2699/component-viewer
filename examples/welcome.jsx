import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';

// A tiny self-contained component to try the viewer with.
// It uses inline styles (so it renders fully) and a lucide-react
// icon (which shows as a neutral placeholder, no bundler needed).
export default function Welcome() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        fontFamily: 'system-ui, sans-serif',
        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        color: '#fff',
        padding: 24,
      }}
    >
      <div
        style={{
          textAlign: 'center',
          background: 'rgba(255,255,255,.12)',
          border: '1px solid rgba(255,255,255,.25)',
          borderRadius: 24,
          padding: '48px 40px',
          backdropFilter: 'blur(8px)',
        }}
      >
        <Sparkles size={40} />
        <h1 style={{ margin: '16px 0 8px', fontSize: 34, letterSpacing: '-0.02em' }}>
          It works! 🎉
        </h1>
        <p style={{ margin: 0, opacity: 0.85, maxWidth: 320 }}>
          This component is rendering live from a <code>.jsx</code> file, no build step.
        </p>

        <button
          onClick={() => setCount((c) => c + 1)}
          style={{
            marginTop: 28,
            font: 'inherit',
            fontWeight: 600,
            padding: '12px 22px',
            borderRadius: 999,
            border: 'none',
            cursor: 'pointer',
            background: '#fff',
            color: '#4f46e5',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Heart size={16} /> Clicked {count} times
        </button>
      </div>
    </div>
  );
}
