import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts"
import type { YieldCurve } from "../types"

export default function YieldCurveChart({ curve }: { curve: YieldCurve }) {
  const data = curve.points.map(p => ({ term: p.term, yield: p.yield }))

  return (
    <div style={{ width: "100%", height: 320 }}>
      <h2>Yield Curve (as of {curve.asOfDate})</h2>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="term" />
          <YAxis domain={["auto", "auto"]} />
          <Tooltip />
          <Line type="monotone" dataKey="yield" dot />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
