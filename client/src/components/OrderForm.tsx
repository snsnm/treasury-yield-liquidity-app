import { useMemo, useState, useEffect } from "react"
import type { YieldCurve, Order } from "../types"

export default function OrderForm( { curve, onCreated }: { curve: YieldCurve | null, onCreated: (order: Order) => void } ) {

  const terms = useMemo(() => curve?.points.map(point => point.term) ?? [], [curve])


  const [term, setTerm] = useState<string>("")
  const [amount, setAmount] = useState<string>('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (curve && !term && terms.length) {
    setTerm(terms[0])
  }
  const submit = async () => {
    setError(null)
    setSubmitting(true)
    const numericAmount = Number(amount)

    if (!numericAmount || numericAmount <= 0) {
      setError("Amount must be greater than 0")
      return
    }

    try {
      const response = await fetch('http://localhost:3000/api/orders', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ term, amount }),
      });

      // TodoL: Need to check if the response is successful
      onCreated(await response.json())
    } catch (e: any) {
      setError(e?.message ?? "Failed to submit order")
    } finally {
      setSubmitting(false)
    }
  }
  useEffect(() => {
    if (curve && !term && terms.length) setTerm(terms[0])
  }, [curve, term, terms])


  return (
    <div style={{ marginTop: 50 }}>
      <h2>Submit Order</h2>

      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <label>
          Term{" "}
          <select value={term} onChange={e => setTerm(e.target.value)} disabled={!curve}>
            {terms.map(t => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label>
          Amount ($){" "}
          <input
            type="number"
            value={amount}
            min={0}
            step={1000}
            onChange={e => setAmount(e.target.value)}
          />
        </label>

        <button onClick={submit} disabled={submitting || !curve || !term || amount <= 0}>
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {!curve && <p>Loading terms from latest curve…</p>}
    </div>
  )
    

}