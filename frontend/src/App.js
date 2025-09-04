import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Customers from "./pages/Customers";
import Staff from "./pages/Staff";
import Menu from "./pages/Menu";
import Orders from "./pages/Orders";
import Reservations from "./pages/Reservations";
import Bills from "./pages/Bills";
import Audit from "./pages/Audit";
import Lineage from "./pages/Lineage";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app">
        <aside className="sidebar">
          <h2>🍴 RMS</h2>
          <nav>
            <ul>
              <li><Link to="/customers">Customers</Link></li>
              <li><Link to="/staff">Staff</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/orders">Orders</Link></li>
              <li><Link to="/reservations">Reservations</Link></li>
              <li><Link to="/bills">Bills</Link></li>
              <li><Link to="/audit">Provenance Logs</Link></li>
              <li><Link to="/lineage/B001">Lineage (Bill)</Link></li>
            </ul>
          </nav>
        </aside>
        <main className="content">
        <h1>🍴 Restaurant Management System with Provenance</h1>
          <Routes>
            <Route path="/customers" element={<Customers />} />
            <Route path="/staff" element={<Staff />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/bills" element={<Bills />} />
            <Route path="/audit" element={<Audit />} />
            <Route path="/lineage/:billId" element={<Lineage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;