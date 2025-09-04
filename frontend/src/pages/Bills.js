import React, { useEffect, useState } from "react";
import axios from "axios";

function Bills() {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/bills")
      .then(res => setBills(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>💵 Bills</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th><th>Order</th><th>Total</th><th>Discount</th><th>Final</th>
          </tr>
        </thead>
        <tbody>
          {bills.map(b => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.order}</td>
              <td>{b.total}</td>
              <td>{b.discount}</td>
              <td>{b.final}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Bills;