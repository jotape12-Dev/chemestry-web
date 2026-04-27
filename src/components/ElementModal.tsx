import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { Element } from '../data/elements';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../data/categories';

interface Props {
  element: Element | null;
  onClose: () => void;
}

export function ElementModal({ element, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (element && panelRef.current && overlayRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' }
      );
      gsap.fromTo(
        panelRef.current,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.4)' }
      );
    }
  }, [element]);

  if (!element) return null;

  const color = CATEGORY_COLORS[element.category];

  const dataPoints: Array<[string, string]> = [
    ['Atomic Mass', `${element.atomicMass}`],
    ['Period', `${element.period}`],
    ['Group', element.group !== null ? `${element.group}` : '—'],
    ['Phase', element.phase],
    ['Density', element.density !== null ? `${element.density} g/cm³` : '—'],
    ['Melting Pt', element.meltingPoint !== null ? `${element.meltingPoint} K` : '—'],
    ['Boiling Pt', element.boilingPoint !== null ? `${element.boilingPoint} K` : '—'],
    ['Electroneg.', element.electronegativity !== null ? `${element.electronegativity}` : '—'],
  ];

  return (
    <div
      ref={overlayRef}
      data-ui
      onClick={onClose}
      className="fixed inset-0 z-[1000] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(4px)' }}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-[500px] max-w-[92vw] max-h-[90vh] overflow-y-auto scrollbar-thin font-orbitron p-6 rounded-md"
        style={{
          background: 'rgba(0, 12, 6, 0.96)',
          border: `1px solid ${color}`,
          boxShadow: `0 0 30px ${color}66, 0 0 80px ${color}33, inset 0 0 20px ${color}22`,
          color: '#fff',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-4 text-2xl leading-none hover:opacity-100 opacity-70"
          style={{ color }}
        >
          ×
        </button>

        <div className="flex items-baseline gap-4 mb-1">
          <span
            className="text-[64px] font-black leading-none"
            style={{ color, textShadow: `0 0 12px ${color}` }}
          >
            {element.symbol}
          </span>
          <span className="text-sm opacity-70" style={{ color }}>
            #{element.atomicNumber}
          </span>
        </div>
        <h2 className="text-2xl font-bold tracking-wide" style={{ color }}>
          {element.name}
        </h2>
        <div className="text-xs uppercase tracking-[0.2em] opacity-70 mb-5" style={{ color }}>
          {CATEGORY_LABELS[element.category]}
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-2 mb-5 text-sm">
          {dataPoints.map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-white/10 py-1">
              <span className="opacity-60">{k}</span>
              <span style={{ color }}>{v}</span>
            </div>
          ))}
        </div>

        <div className="mb-4">
          <div className="text-xs opacity-60 uppercase tracking-wider mb-1">
            Electron Configuration
          </div>
          <div
            className="text-base font-mono px-3 py-2 rounded"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: `1px solid ${color}33`,
              color,
            }}
          >
            {element.electronConfiguration}
          </div>
        </div>

        <div className="mb-4 text-sm">
          <span className="opacity-60">Discovered by </span>
          <span style={{ color }}>{element.discoveredBy ?? '—'}</span>
          {element.discoveryYear && (
            <span className="opacity-60"> in {element.discoveryYear}</span>
          )}
        </div>

        <p className="text-sm leading-relaxed opacity-90">{element.summary}</p>
      </div>
    </div>
  );
}
