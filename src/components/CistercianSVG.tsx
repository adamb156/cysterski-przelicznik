import { forwardRef } from 'react'
import { BASE_DIGITS } from '../cistercian/cistercianDigits'
import type { Segment } from '../cistercian/cistercianDigits'
import {
  transformSegments,
  STAFF_X,
  STAFF_TOP,
  STAFF_BOTTOM,
  type Quadrant,
} from '../cistercian/transforms'

interface CistercianSVGProps {
  number: number
}

function decomposeNumber(n: number): { thousands: number; hundreds: number; tens: number; units: number } {
  return {
    thousands: Math.floor(n / 1000) % 10,
    hundreds: Math.floor(n / 100) % 10,
    tens: Math.floor(n / 10) % 10,
    units: n % 10,
  }
}

const QUADRANT_MAP: { key: keyof ReturnType<typeof decomposeNumber>; quadrant: Quadrant }[] = [
  { key: 'units', quadrant: 'units' },
  { key: 'tens', quadrant: 'tens' },
  { key: 'hundreds', quadrant: 'hundreds' },
  { key: 'thousands', quadrant: 'thousands' },
]

const CistercianSVG = forwardRef<SVGSVGElement, CistercianSVGProps>(({ number }, ref) => {
  const digits = decomposeNumber(number)

  const allSegments: Segment[] = []

  for (const { key, quadrant } of QUADRANT_MAP) {
    const digit = digits[key]
    if (digit === 0) continue
    const baseSegments = BASE_DIGITS[digit]
    if (!baseSegments) continue
    allSegments.push(...transformSegments(baseSegments, quadrant))
  }

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 300"
      width="200"
      height="300"
      style={{ background: '#faf6f0' }}
    >
      {/* Staff — pionowa kreska */}
      <line
        x1={STAFF_X}
        y1={STAFF_TOP}
        x2={STAFF_X}
        y2={STAFF_BOTTOM}
        stroke="#2c1e0f"
        strokeWidth={3.5}
        strokeLinecap="round"
      />

      {/* Segmenty cyfr */}
      {allSegments.map((seg, i) => (
        <line
          key={i}
          x1={seg.x1}
          y1={seg.y1}
          x2={seg.x2}
          y2={seg.y2}
          stroke="#2c1e0f"
          strokeWidth={3.5}
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
})

CistercianSVG.displayName = 'CistercianSVG'

export default CistercianSVG
