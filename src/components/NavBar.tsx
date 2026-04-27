import type { LayoutMode } from '../utils/layoutAlgorithms';

interface Props {
  mode: LayoutMode;
  onChange: (m: LayoutMode) => void;
}

const MODES: LayoutMode[] = ['table', 'sphere', 'helix', 'grid'];

export function NavBar({ mode, onChange }: Props) {
  return (
    <nav
      data-ui
      className="fixed top-6 left-1/2 -translate-x-1/2 z-[500] flex gap-2 font-orbitron"
    >
      {MODES.map((m) => {
        const active = m === mode;
        return (
          <button
            key={m}
            onClick={() => onChange(m)}
            className="px-4 py-1 text-lg lowercase tracking-[0.04em] rounded-sm transition-colors"
            style={{
              background: active ? '#e8ebec' : 'rgba(40,46,52,0.7)',
              color: active ? '#14171a' : '#d7dde3',
              border: active ? '1px solid #f6f8fa' : '1px solid rgba(92,100,110,0.75)',
              boxShadow: active
                ? '0 0 0 1px rgba(255,255,255,0.35), 0 4px 16px rgba(0,0,0,0.25)'
                : '0 2px 10px rgba(0,0,0,0.3)',
            }}
            onMouseEnter={(e) => {
              if (!active) e.currentTarget.style.background = 'rgba(56,64,72,0.86)';
            }}
            onMouseLeave={(e) => {
              if (!active) e.currentTarget.style.background = 'rgba(40,46,52,0.7)';
            }}
          >
            {m}
          </button>
        );
      })}
    </nav>
  );
}
