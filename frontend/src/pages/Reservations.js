import React, { useEffect, useState } from "react";
import axios from "axios";

function Reservations() {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/reservations")
      .then(res => setReservations(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>📅 Reservations</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th><th>Customer</th><th>Table</th><th>Date</th><th>Time</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.customer}</td>
              <td>{r.table}</td>
              <td>{r.date}</td>
              <td>{r.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Reservations;