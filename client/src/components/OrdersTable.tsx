import type { Order } from "../types"


export default function OrdersTable( { orders }: { orders: Order[] } ) {

  return (
    <div style={{ marginTop: 50 }}>
    <h2>Order History</h2>
    {orders.length === 0 ? (
      <p>No orders found</p>
    ) : 
    (
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Submitted On</th>
            <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Term</th>
            <th style={{ textAlign: "right", borderBottom: "1px solid #ddd", padding: 8 }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td style={{ textAlign: "left", borderBottom: "1px solid #f0f0f0", padding: 8 }}>{new Date(order.createdAt).toLocaleString()}</td>
              <td style={{ textAlign: "left", borderBottom: "1px solid #f0f0f0", padding: 8 }}>{order.term}</td>
              <td style={{ textAlign: "right", borderBottom: "1px solid #f0f0f0", padding: 8 }}>{order.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )
    }
    
    </div>
  )

}