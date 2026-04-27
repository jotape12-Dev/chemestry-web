import { useEffect, useState } from 'react';
import { NavBar } from './components/NavBar';
import { PeriodicScene } from './components/PeriodicScene';
import { ElementModal } from './components/ElementModal';
import type { LayoutMode } from './utils/layoutAlgorithms';
import type { Element } from './data/elements';

export default function App() {
  const [mode, setMode] = useState<LayoutMode>('table');
  const [selected, setSelected] = useState<Element | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Close modal on Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleModeChange = (m: LayoutMode) => {
    if (isMobile && m !== 'table') return;
    setMode(m);
  };

  return (
    <>
      <NavBar mode={mode} onChange={handleModeChange} />
      <PeriodicScene mode={mode} onSelect={setSelected} />
      <ElementModal element={selected} onClose={() => setSelected(null)} />

      {isMobile && mode !== 'table' && (
        <div
          className="fixed inset-0 z-[800] flex items-center justify-center p-6 text-center"
          style={{ background: 'rgba(0,0,0,0.9)' }}
        >
          <p className="text-sm text-[#00ff88] font-orbitron">
            3D modes work best on desktop. Please switch to a larger screen for the full experience.
          </p>
        </div>
      )}

      <div
        className="fixed bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] opacity-50 z-[400] font-orbitron"
        style={{ color: '#00ff88' }}
      >
        Periodic Table 3D · Click any element
      </div>
    </>
  );
}
