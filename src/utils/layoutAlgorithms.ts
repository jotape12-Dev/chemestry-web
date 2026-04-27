import type { Element } from '../data/elements';

export type LayoutMode = 'table' | 'sphere' | 'helix' | 'grid';

export interface Position {
  x: number;
  y: number;
  z: number;
  rotateX: number;
  rotateY: number;
}

const CELL_W = 78;
const CELL_H = 76;

function tableCoords(el: Element): { col: number; row: number } {
  if (el.atomicNumber >= 57 && el.atomicNumber <= 71) {
    return { col: 3 + (el.atomicNumber - 57), row: 9 };
  }
  if (el.atomicNumber >= 89 && el.atomicNumber <= 103) {
    return { col: 3 + (el.atomicNumber - 89), row: 10 };
  }
  return { col: (el.group ?? 1) - 1, row: el.period - 1 };
}

export function tableLayout(elements: Element[]): Position[] {
  const totalCols = 18;
  const totalRows = 11;
  const offsetX = -((totalCols - 1) * CELL_W) / 2;
  const offsetY = -((totalRows - 1) * CELL_H) / 2;

  return elements.map((el) => {
    const { col, row } = tableCoords(el);
    return {
      x: offsetX + col * CELL_W,
      y: offsetY + row * CELL_H,
      z: 0,
      rotateX: 0,
      rotateY: 0,
    };
  });
}

const SPHERE_RADIUS = 460;
export function sphereLayout(count: number): Position[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const positions: Position[] = [];
  for (let i = 0; i < count; i++) {
    const yNorm = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - yNorm * yNorm);
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radius * SPHERE_RADIUS;
    const y = yNorm * SPHERE_RADIUS;
    const z = Math.sin(theta) * radius * SPHERE_RADIUS;
    const rotateY = Math.atan2(x, z) * (180 / Math.PI);
    const rotateX = -Math.atan2(y, Math.sqrt(x * x + z * z)) * (180 / Math.PI);
    positions.push({ x, y, z, rotateX, rotateY });
  }
  return positions;
}

const HELIX_RADIUS = 560;
const HELIX_VSPACING = 10;
export function helixLayout(count: number): Position[] {
  const positions: Position[] = [];
  const centerY = ((count - 1) * HELIX_VSPACING) / 2;
  for (let i = 0; i < count; i++) {
    const angle = i * 0.175 + Math.PI;
    const x = Math.sin(angle) * HELIX_RADIUS;
    const z = Math.cos(angle) * HELIX_RADIUS;
    const y = centerY - i * HELIX_VSPACING;
    const rotateY = (angle * 180) / Math.PI - 90;
    positions.push({ x, y, z, rotateX: 0, rotateY });
  }
  return positions;
}

export function gridLayout(count: number): Position[] {
  const positions: Position[] = [];
  const cols = 5;
  const rows = 5;
  const layers = 5;
  const SPACING_X = 240;
  const SPACING_Y = 200;
  const SPACING_Z = 320;
  for (let i = 0; i < count; i++) {
    const layer = Math.floor(i / (cols * rows));
    const row = Math.floor((i % (cols * rows)) / cols);
    const col = i % cols;
    positions.push({
      x: (col - (cols - 1) / 2) * SPACING_X,
      y: (row - (rows - 1) / 2) * SPACING_Y,
      z: (layer - (layers - 1) / 2) * SPACING_Z,
      rotateX: 0,
      rotateY: 0,
    });
  }
  return positions;
}

export function getLayoutPositions(mode: LayoutMode, elements: Element[]): Position[] {
  switch (mode) {
    case 'table':
      return tableLayout(elements);
    case 'sphere':
      return sphereLayout(elements.length);
    case 'helix':
      return helixLayout(elements.length);
    case 'grid':
      return gridLayout(elements.length);
  }
}
