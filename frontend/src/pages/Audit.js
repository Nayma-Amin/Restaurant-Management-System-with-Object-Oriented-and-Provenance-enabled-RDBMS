import React, { useEffect, useState } from "react";
import axios from "axios";

function Audit() {
  const [menuAudit, setMenuAudit] = useState([]);
  const [orderAudit, setOrderAudit] = useState([]);
  const [billAudit, setBillAudit] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/audit/menu").then(res => setMenuAudit(res.data));
    axios.get("http://localhost:3001/audit/orders").then(res => setOrderAudit(res.data));
    axios.get("http://localhost:3001/audit/bills").then(res => setBillAudit(res.data));
  }, []);

  return (
    <div>
      <h2>📜 Provenance Audit Logs</h2>

      <h3>Menu Changes</h3>
      <pre>{JSON.stringify(menuAudit, null, 2)}</pre>

      <h3>Order Changes</h3>
      <pre>{JSON.stringify(orderAudit, null, 2)}</pre>

      <h3>Bill Changes</h3>
      <pre>{JSON.stringify(billAudit, null, 2)}</pre>
    </div>
  );
}

export default Audit;