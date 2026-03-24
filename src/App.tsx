import { useRef, useState } from 'react'
import CistercianSVG from './components/CistercianSVG'
import NumberInput from './components/NumberInput'
import { downloadSvg } from './utils/downloadSvg'

export default function App() {
  const [inputValue, setInputValue] = useState('')
  const svgRef = useRef<SVGSVGElement>(null)

  const num = inputValue === '' ? null : Number(inputValue)
  const isValid = num !== null && num >= 1 && num <= 9999

  const handleDownload = () => {
    if (svgRef.current && isValid) {
      downloadSvg(svgRef.current, num)
    }
  }

  return (
    <div className="app">
      <h1>Cyfry Cysterskie — Konwerter</h1>
      <p className="subtitle">
        Przetłumacz liczbę dziesiętną na jej runiczną reprezentację cysterską
      </p>

      <NumberInput value={inputValue} onChange={setInputValue} />

      <div className="preview">
        {isValid ? (
          <>
            <CistercianSVG ref={svgRef} number={num} />
            <p className="number-label">{num}</p>
          </>
        ) : (
          <div className="placeholder">
            Wpisz liczbę od 1 do 9999, aby zobaczyć cyfrę cysterską
          </div>
        )}
      </div>

      <button
        className="download-btn"
        disabled={!isValid}
        onClick={handleDownload}
      >
        Pobierz SVG
      </button>
    </div>
  )
}
