import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function Lineage() {
  const { billId } = useParams();
  const [lineage, setLineage] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:3001/lineage/${billId}`)
      .then(res => setLineage(res.data))
      .catch(err => console.error(err));
  }, [billId]);

  return (
    <div>
      <h2>📜 Lineage for Bill {billId}</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Bill</th><th>Item</th><th>Name</th><th>Quantity</th><th>Price</th>
          </tr>
        </thead>
        <tbody>
          {lineage.map((l, idx) => (
            <tr key={idx}>
              <td>{l.bill}</td>
              <td>{l.item}</td>
              <td>{l.name}</td>
              <td>{l.qty}</td>
              <td>{l.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Lineage;