import React, { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/orders")
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>🛒 Orders</h2>
      {orders.map(o => (
        <div key={o.id} style={{ marginBottom: "20px" }}>
          <h3>Order {o.id} (Customer: {o.customer}, Status: {o.status})</h3>
          <p>Date: {o.date}</p>
          <table border="1" cellPadding="6">
            <thead>
              <tr>
                <th>Item</th><th>Quantity</th>
              </tr>
            </thead>
            <tbody>
              {o.items.map((i, idx) => (
                <tr key={idx}>
                  <td>{i.itemId}</td>
                  <td>{i.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default Orders;