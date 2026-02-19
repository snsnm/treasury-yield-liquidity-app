import { useState, useEffect } from 'react'
import type { YieldCurve, Order } from "./types"
import YieldCurveChart from "./components/YieldCurveChart"
import OrdersTable from "./components/OrdersTable"
import OrderForm from "./components/orderForm"
import './App.css'

function App() {
  const [curve, setCurve] = useState<YieldCurve>()
  const [orders, setOrders] = useState<Order[]>([])
  const [error, setError] = useState<string | null>(null)

  async function fetchYieldCurve() {
    setError(null)
    try {
      const response = await fetch("http://localhost:3000/api/yields/latest")
      const data = await response.json()
      setCurve(data)
    } catch (e: any) {
        setError(e?.message ?? "Failed to load data")
    }
  }
  async function fetchOrders(){
    try { 
        const response = await fetch("http://localhost:3000/api/orders")
        const data = await response.json()
        setOrders(data)
    } catch (e: any) {
        setError(e?.message ?? "Failed to load orders")
    }
  }
  useEffect(() => {
    fetchYieldCurve(),
    fetchOrders()
  }, []);

  return (
    <>
      <h1>Treasury Yield Curve + Orders</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {curve && <YieldCurveChart curve={curve} />}

      <OrderForm
        curve={curve}
        onCreated={(created) => setOrders(prev => [created, ...prev])}
      />
      <OrdersTable orders={orders} />
    </>
  )
}

export default App
