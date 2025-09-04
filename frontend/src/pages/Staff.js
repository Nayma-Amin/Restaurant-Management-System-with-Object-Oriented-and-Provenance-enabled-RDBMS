import React, { useEffect, useState } from "react";
import axios from "axios";

function Staff() {
  const [staff, setStaff] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/staff")
      .then(res => setStaff(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>👨‍🍳 Staff</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th>
          </tr>
        </thead>
        <tbody>
          {staff.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>{s.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Staff;
