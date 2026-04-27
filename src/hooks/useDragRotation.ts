import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { LayoutMode } from '../utils/layoutAlgorithms';

export function useDragRotation(
  sceneRef: React.RefObject<HTMLDivElement>,
  mode: LayoutMode
) {
  const ROTATE_SENSITIVITY = 0.3;
  const MAX_TILT = 72;

  const target = useRef({ rx: 0, ry: 0 });
  const current = useRef({ rx: 0, ry: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const totalDelta = useRef(0);
  const justDragged = useRef(false);
  const enabled = mode !== 'table';

  // Reset to flat when entering table mode
  useEffect(() => {
    if (!enabled) {
      gsap.to(target.current, { rx: 0, ry: 0, duration: 1, ease: 'power2.inOut' });
      velocity.current = { x: 0, y: 0 };
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const onDown = (e: PointerEvent) => {
      // ignore clicks on UI elements (nav, modal etc.)
      const t = e.target as HTMLElement;
      if (t.closest('nav') || t.closest('[data-ui]')) return;
      dragging.current = true;
      last.current = { x: e.clientX, y: e.clientY };
      velocity.current = { x: 0, y: 0 };
      totalDelta.current = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      const dx = e.clientX - last.current.x;
      const dy = e.clientY - last.current.y;
      target.current.ry += dx * ROTATE_SENSITIVITY;
      target.current.rx -= dy * ROTATE_SENSITIVITY;
      target.current.rx = Math.max(-MAX_TILT, Math.min(MAX_TILT, target.current.rx));
      velocity.current = { x: dx * ROTATE_SENSITIVITY, y: -dy * ROTATE_SENSITIVITY };
      totalDelta.current += Math.abs(dx) + Math.abs(dy);
      last.current = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => {
      if (dragging.current) {
        justDragged.current = totalDelta.current > 6;
        // clear flag after the click event fires
        setTimeout(() => {
          justDragged.current = false;
        }, 50);
      }
      dragging.current = false;
    };

    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [enabled]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      if (!dragging.current && enabled) {
        target.current.ry += velocity.current.x;
        target.current.rx += velocity.current.y;
        target.current.rx = Math.max(-MAX_TILT, Math.min(MAX_TILT, target.current.rx));
        velocity.current.x *= 0.94;
        velocity.current.y *= 0.94;
        if (Math.abs(velocity.current.x) < 0.01) velocity.current.x = 0;
        if (Math.abs(velocity.current.y) < 0.01) velocity.current.y = 0;
      }
      const lerp = 0.15;
      current.current.rx += (target.current.rx - current.current.rx) * lerp;
      current.current.ry += (target.current.ry - current.current.ry) * lerp;
      if (sceneRef.current) {
        sceneRef.current.style.transform = `rotateX(${current.current.rx}deg) rotateY(${current.current.ry}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [sceneRef, enabled]);

  return justDragged;
}
