export interface Segment {
  x1: number
  y1: number
  x2: number
  y2: number
}

/**
 * Bazowe wzory cyfr cysterskich (1-9) zdefiniowane w kwadrancie prawy-góra.
 * Współrzędne znormalizowane: W = szerokość kwadrantu, H = wysokość kwadrantu.
 * Origin (0,0) = punkt styku staff z górną krawędzią kwadrantu.
 * X rośnie w prawo, Y rośnie w dół.
 */
const W = 1
const H = 1

export const BASE_DIGITS: Record<number, Segment[]> = {
  1: [{ x1: 0, y1: 0, x2: W, y2: 0 }],
  2: [{ x1: 0, y1: H, x2: W, y2: H }],
  3: [{ x1: 0, y1: 0, x2: W, y2: H }],
  4: [{ x1: 0, y1: H, x2: W, y2: 0 }],
  5: [
    { x1: 0, y1: 0, x2: W, y2: 0 },
    { x1: 0, y1: H, x2: W, y2: 0 },
  ],
  6: [{ x1: W, y1: 0, x2: W, y2: H }],
  7: [
    { x1: 0, y1: 0, x2: W, y2: 0 },
    { x1: W, y1: 0, x2: W, y2: H },
  ],
  8: [
    { x1: 0, y1: H, x2: W, y2: H },
    { x1: W, y1: 0, x2: W, y2: H },
  ],
  9: [
    { x1: 0, y1: 0, x2: W, y2: 0 },
    { x1: 0, y1: H, x2: W, y2: H },
    { x1: W, y1: 0, x2: W, y2: H },
  ],
}
