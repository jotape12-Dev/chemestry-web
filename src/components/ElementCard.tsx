import { forwardRef } from 'react';
import type { Element } from '../data/elements';
import { CATEGORY_COLORS } from '../data/categories';

interface Props {
  element: Element;
  onClick: (el: Element) => void;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
}

export const ElementCard = forwardRef<HTMLDivElement, Props>(
  ({ element, onClick, onPointerEnter, onPointerLeave }, ref) => {
    const color = CATEGORY_COLORS[element.category];
    const tint = `${color}1f`;
    const edge = `${color}c8`;
    const glow = `${color}7a`;

    return (
      <div
        ref={ref}
        className="element-card"
        style={{
          color,
          background: `linear-gradient(165deg, ${tint} 0%, rgba(6, 14, 10, 0.93) 60%, rgba(3, 8, 6, 0.96) 100%)`,
          borderColor: edge,
          boxShadow: `0 0 10px ${glow}, inset 0 0 12px ${tint}`,
        }}
        onClick={() => onClick(element)}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
      >
        <span className="atomic-number" style={{ color, textShadow: `0 0 6px ${glow}` }}>
          {element.atomicNumber}
        </span>
        <span className="symbol" style={{ color, textShadow: `0 0 10px ${glow}` }}>
          {element.symbol}
        </span>
        <span className="name" style={{ color, textShadow: `0 0 5px ${glow}` }}>
          {element.name}
        </span>
      </div>
    );
  }
);

ElementCard.displayName = 'ElementCard';
