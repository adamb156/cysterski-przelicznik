import type { Segment } from './cistercianDigits'

export type Quadrant = 'units' | 'tens' | 'hundreds' | 'thousands'

// Parametry layoutu SVG
export const STAFF_X = 100
export const STAFF_TOP = 20
export const STAFF_BOTTOM = 280
export const QUADRANT_W = 70
// Wysokość wzoru w kwadrancie — kompaktowa, ~50% połowy staff
const QUADRANT_H = 65

/**
 * Przekształca znormalizowane segmenty (0-1) na współrzędne SVG
 * w odpowiednim kwadrancie.
 *
 * Kwadranty:
 * - units (jedności):   prawy-góra  → staff w prawo, od góry w dół do środka
 * - tens (dziesiątki):  lewy-góra   → staff w lewo,  od góry w dół do środka
 * - hundreds (setki):   prawy-dół   → staff w prawo, od dołu w górę do środka
 * - thousands (tysiące): lewy-dół   → staff w lewo,  od dołu w górę do środka
 */
export function transformSegments(segments: Segment[], quadrant: Quadrant): Segment[] {
  return segments.map((seg) => {
    const { x1, y1, x2, y2 } = seg

    // Skalowanie z zakresu [0,1] do rozmiaru kwadrantu
    const sx1 = x1 * QUADRANT_W
    const sy1 = y1 * QUADRANT_H
    const sx2 = x2 * QUADRANT_W
    const sy2 = y2 * QUADRANT_H

    switch (quadrant) {
      case 'units':
        // Prawy-góra: origin = (STAFF_X, STAFF_TOP), X w prawo, Y w dół
        return {
          x1: STAFF_X + sx1,
          y1: STAFF_TOP + sy1,
          x2: STAFF_X + sx2,
          y2: STAFF_TOP + sy2,
        }

      case 'tens':
        // Lewy-góra: flipX — origin = (STAFF_X, STAFF_TOP), X w lewo, Y w dół
        return {
          x1: STAFF_X - sx1,
          y1: STAFF_TOP + sy1,
          x2: STAFF_X - sx2,
          y2: STAFF_TOP + sy2,
        }

      case 'hundreds':
        // Prawy-dół: flipY — origin = (STAFF_X, STAFF_BOTTOM), X w prawo, Y w górę
        return {
          x1: STAFF_X + sx1,
          y1: STAFF_BOTTOM - sy1,
          x2: STAFF_X + sx2,
          y2: STAFF_BOTTOM - sy2,
        }

      case 'thousands':
        // Lewy-dół: flipX + flipY — origin = (STAFF_X, STAFF_BOTTOM), X w lewo, Y w górę
        return {
          x1: STAFF_X - sx1,
          y1: STAFF_BOTTOM - sy1,
          x2: STAFF_X - sx2,
          y2: STAFF_BOTTOM - sy2,
        }
    }
  })
}
