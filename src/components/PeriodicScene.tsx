import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ELEMENTS, type Element } from '../data/elements';
import { ElementCard } from './ElementCard';
import { getLayoutPositions, type LayoutMode } from '../utils/layoutAlgorithms';
import { useDragRotation } from '../hooks/useDragRotation';

interface Props {
  mode: LayoutMode;
  onSelect: (el: Element) => void;
}

export function PeriodicScene({ mode, onSelect }: Props) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [transitioning, setTransitioning] = useState(false);

  const justDragged = useDragRotation(sceneRef, mode);

  useEffect(() => {
    const positions = getLayoutPositions(mode, ELEMENTS);
    cardRefs.current.forEach((node, i) => {
      if (!node) return;
      const p = positions[i];
      gsap.set(node, {
        x: p.x,
        y: p.y,
        z: p.z,
        rotateX: p.rotateX,
        rotateY: p.rotateY,
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const positions = getLayoutPositions(mode, ELEMENTS);
    setTransitioning(true);

    const tl = gsap.timeline({
      onComplete: () => setTransitioning(false),
    });

    cardRefs.current.forEach((node, i) => {
      if (!node) return;
      const p = positions[i];
      tl.to(
        node,
        {
          x: p.x,
          y: p.y,
          z: p.z,
          rotateX: p.rotateX,
          rotateY: p.rotateY,
          duration: 1.2,
          ease: 'power2.inOut',
        },
        i * 0.003
      );
    });
  }, [mode]);

  useEffect(() => {
    cardRefs.current.forEach((node) => {
      if (!node) return;
      gsap.to(node, {
        scaleX: 1,
        scaleY: 1,
        duration: 0.2,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  }, [mode]);

  const handleSelect = (el: Element) => {
    if (justDragged.current) return;
    onSelect(el);
  };

  const handleCardEnter = (i: number) => {
    if (mode !== 'table') return;
    const node = cardRefs.current[i];
    if (!node) return;
    gsap.to(node, {
      scaleX: 1.25,
      scaleY: 1.25,
      duration: 0.2,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  const handleCardLeave = (i: number) => {
    const node = cardRefs.current[i];
    if (!node) return;
    gsap.to(node, {
      scaleX: 1,
      scaleY: 1,
      duration: 0.2,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const cursorClass = mode === 'table' ? '' : 'cursor-grab active:cursor-grabbing';
  const modeScale =
    mode === 'table' ? 0.82 : mode === 'helix' ? 0.78 : mode === 'sphere' ? 0.86 : 0.82;

  return (
    <div className={`scene-container fixed inset-0 ${cursorClass}`}>
      <div
        ref={sceneRef}
        className="scene-3d"
        style={{ pointerEvents: transitioning ? 'none' : 'auto' }}
      >
        <div className="layout-group" style={{ transform: `scale(${modeScale})` }}>
          {ELEMENTS.map((el, i) => (
            <ElementCard
              key={el.atomicNumber}
              element={el}
              ref={(node) => {
                cardRefs.current[i] = node;
              }}
              onClick={handleSelect}
              onPointerEnter={() => handleCardEnter(i)}
              onPointerLeave={() => handleCardLeave(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
