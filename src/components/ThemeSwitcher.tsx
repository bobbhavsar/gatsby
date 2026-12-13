import React, { useEffect, useState } from 'react';
import { Palette } from 'lucide-react';

const THEMES = [
  { id: 'champagne', label: 'Champagne', fonts: 'Playfair · Jost' },
  { id: 'deco', label: 'Deco', fonts: 'Cinzel · Cormorant' },
  { id: 'oxford', label: 'Oxford', fonts: 'Marcellus · Lora' }
] as const;

type ThemeId = (typeof THEMES)[number]['id'];

const STORAGE_KEY = 'gatsby-theme';

export const ThemeSwitcher: React.FC = () => {
  const [theme, setTheme] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemeId | null;
      if (saved && THEMES.some((t) => t.id === saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return 'champagne';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const active = THEMES.find((t) => t.id === theme) || THEMES[0];

  return (
    <div
      style={{
        marginTop: 16,
        padding: '12px 12px 10px',
        borderRadius: 10,
        background: 'var(--hover-veil)',
        border: '1px solid var(--border-gold)'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          color: 'var(--gold-light)',
          fontWeight: 700,
          fontSize: '0.72rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: 8
        }}
      >
        <Palette size={13} /> Look &amp; Feel
      </div>

      <div style={{ display: 'flex', gap: 6 }}>
        {THEMES.map((t) => {
          const isActive = t.id === theme;
          return (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              title={t.fonts}
              style={{
                flex: 1,
                padding: '6px 4px',
                borderRadius: 7,
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                fontWeight: 700,
                border: isActive
                  ? '1px solid var(--gold-light)'
                  : '1px solid var(--hover-veil)',
                background: isActive ? 'var(--hover-veil)' : 'transparent',
                color: isActive ? 'var(--ivory)' : 'var(--ivory-muted)'
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 7,
          fontSize: '0.68rem',
          color: 'var(--ivory-muted)',
          letterSpacing: '0.04em'
        }}
      >
        {active.fonts}
      </div>
    </div>
  );
};
