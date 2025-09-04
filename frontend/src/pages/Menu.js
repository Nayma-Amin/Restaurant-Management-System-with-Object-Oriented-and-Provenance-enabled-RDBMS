import React, { useEffect, useState } from "react";
import axios from "axios";

function Menu() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/menu")
      .then(res => setMenu(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>📋 Menu</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Price</th><th>Description</th><th>Available</th><th>Category</th>
          </tr>
        </thead>
        <tbody>
          {menu.map(m => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.name}</td>
              <td>{m.price}</td>
              <td>{m.description}</td>
              <td>{m.available ? "Yes" : "No"}</td>
              <td>{m.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Menu;