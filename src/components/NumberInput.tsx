interface NumberInputProps {
  value: string
  onChange: (value: string) => void
}

export default function NumberInput({ value, onChange }: NumberInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value

    // Dozwolone tylko cyfry (lub puste)
    if (raw !== '' && !/^\d+$/.test(raw)) return

    // Limit do 4 cyfr
    if (raw.length > 4) return

    const num = Number(raw)
    if (num > 9999) return

    onChange(raw)
  }

  return (
    <div className="number-input">
      <label htmlFor="cistercian-input">Wprowadź liczbę (1–9999)</label>
      <input
        id="cistercian-input"
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        placeholder="np. 1992"
        value={value}
        onChange={handleChange}
        autoComplete="off"
      />
    </div>
  )
}
