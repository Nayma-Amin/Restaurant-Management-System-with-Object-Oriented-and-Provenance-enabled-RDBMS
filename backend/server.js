const express = require("express");
const oracledb = require("oracledb");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const dbConfig = {
  user: "system",
  password: "MyS3cur3Pwd!",
  connectString: "localhost:1521/FREEPDB1"
};

app.get("/", (req, res) => {
  res.send("Restaurant API running 🚀");
});

app.get("/customers", async (req, res) => {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);

    const result = await connection.execute(`
      SELECT c.User_ID, c.User_Name, c.Contact.Email, c.Contact.Phone
      FROM Customers c
    `);

    const customers = result.rows.map(r => ({
      id: r[0],
      name: r[1],
      email: r[2],
      phone: r[3]
    }));

    res.json(customers);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching customers");
  } finally {
    if (connection) await connection.close();
  }
});


app.post("/customers", async (req, res) => {
  const { id, name, email, phone } = req.body;
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);

    await connection.execute(
      `INSERT INTO Customers VALUES (Customer_Type(:id, :name, Contact_Details(:email, :phone), NULL))`,
      { id, name, email, phone },
      { autoCommit: true }
    );

    res.status(201).json({ message: "Customer added" });

  } catch (err) {
    console.error(err);
    res.status(500).send("Error inserting customer");
  } finally {
    if (connection) await connection.close();
  }
});

app.get("/staff", async (req, res) => {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);
    const result = await connection.execute(`
      SELECT s.User_ID, s.User_Name, s.Contact.Email, s.Contact.Phone, s.Role
      FROM Staff s
    `);

    const staff = result.rows.map(r => ({
      id: r[0],
      name: r[1],
      email: r[2],
      phone: r[3],
      role: r[4]
    }));

    res.json(staff);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching staff");
  } finally {
    if (connection) await connection.close();
  }
});

app.get("/menu", async (req, res) => {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);
    const result = await connection.execute(`
      SELECT Item_ID, Item_Name, Price, Description, Availability, Category
      FROM Menu_Items
    `);

    const menu = result.rows.map(r => ({
      id: r[0],
      name: r[1],
      price: r[2],
      description: r[3],
      available: r[4],
      category: r[5]
    }));

    res.json(menu);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching menu items");
  } finally {
    if (connection) await connection.close();
  }
});

app.get("/orders", async (req, res) => {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);

    const result = await connection.execute(`
      SELECT o.Order_ID, o.Customer_ID, o.Status, o.Order_Date,
             i.Item_ID, i.Quantity
      FROM Orders o, TABLE(o.Items) i
    `);

    const orders = {};
    result.rows.forEach(r => {
      const [orderId, custId, status, date, itemId, qty] = r;
      if (!orders[orderId]) {
        orders[orderId] = {
          id: orderId,
          customer: custId,
          status,
          date,
          items: []
        };
      }
      orders[orderId].items.push({ itemId, qty });
    });

    res.json(Object.values(orders));
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching orders");
  } finally {
    if (connection) await connection.close();
  }
});

app.get("/reservations", async (req, res) => {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);
    const result = await connection.execute(`
      SELECT Reservation_ID, Customer_ID, Table_ID, Reservation_Date, Reservation_Time
      FROM Reservations
    `);

    const reservations = result.rows.map(r => ({
      id: r[0],
      customer: r[1],
      table: r[2],
      date: r[3],
      time: r[4]
    }));

    res.json(reservations);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching reservations");
  } finally {
    if (connection) await connection.close();
  }
});

app.get("/bills", async (req, res) => {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);

    const result = await connection.execute(`
      SELECT Bill_ID, Order_ID, Total_Amount, Discount, Final_Amount
      FROM Bills
    `);

    const bills = result.rows.map(r => ({
      id: r[0],
      order: r[1],
      total: r[2],
      discount: r[3],
      final: r[4]
    }));

    res.json(bills);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching bills");
  } finally {
    if (connection) await connection.close();
  }
});

app.get("/audit/menu", async (req, res) => {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);
    const result = await connection.execute(`
      SELECT audit_id, item_id, old_price, new_price, operation_type, changed_at, changed_by, reason
      FROM Audit_Menu_Items
    `);

    const audits = result.rows.map(r => ({
      id: r[0],
      item: r[1],
      oldPrice: r[2],
      newPrice: r[3],
      op: r[4],
      time: r[5],
      user: r[6],
      reason: r[7]
    }));

    res.json(audits);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching audit logs");
  } finally {
    if (connection) await connection.close();
  }
});

app.get("/audit/orders", async (req, res) => {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);
    const result = await connection.execute(`
      SELECT audit_id, order_id, old_status, new_status, operation_type, changed_at, changed_by, reason
      FROM Audit_Orders
    `);

    const audits = result.rows.map(r => ({
      id: r[0],
      order: r[1],
      oldStatus: r[2],
      newStatus: r[3],
      op: r[4],
      time: r[5],
      user: r[6],
      reason: r[7]
    }));

    res.json(audits);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching audit logs");
  } finally {
    if (connection) await connection.close();
  }
});

app.get("/audit/bills", async (req, res) => {
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);
    const result = await connection.execute(`
      SELECT audit_id, bill_id, old_total, new_total, old_discount, new_discount,
             old_final, new_final, operation_type, changed_at, changed_by, reason
      FROM Audit_Bills
    `);

    const audits = result.rows.map(r => ({
      id: r[0],
      bill: r[1],
      oldTotal: r[2],
      newTotal: r[3],
      oldDiscount: r[4],
      newDiscount: r[5],
      oldFinal: r[6],
      newFinal: r[7],
      op: r[8],
      time: r[9],
      user: r[10],
      reason: r[11]
    }));

    res.json(audits);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching audit logs");
  } finally {
    if (connection) await connection.close();
  }
});

app.get("/lineage/:billId", async (req, res) => {
  const { billId } = req.params;
  let connection;
  try {
    connection = await oracledb.getConnection(dbConfig);

    const result = await connection.execute(`
      SELECT bl.bill_id, bl.item_id, mi.item_name, bl.quantity, bl.unit_price
      FROM Bill_Lineage bl
      JOIN Menu_Items mi ON bl.item_id = mi.item_id
      WHERE bl.bill_id = :billId
    `, [billId]);

    const lineage = result.rows.map(r => ({
      bill: r[0],
      item: r[1],
      name: r[2],
      qty: r[3],
      price: r[4]
    }));

    res.json(lineage);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching lineage");
  } finally {
    if (connection) await connection.close();
  }
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));