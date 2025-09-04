CREATE TABLE Customers OF Customer_Type (
  PRIMARY KEY (User_ID)
) NESTED TABLE Order_History STORE AS Order_History_NT
  ( NESTED TABLE Items STORE AS Cust_Order_Items_NT );

CREATE TABLE Staff OF Staff_Type (
  PRIMARY KEY (User_ID)
);

CREATE TABLE Menu_Items OF Menu_Item (
  PRIMARY KEY (Item_ID)
);

CREATE TABLE Orders OF Order_Type (
  PRIMARY KEY (Order_ID),
  FOREIGN KEY (Customer_ID) REFERENCES Customers(User_ID)
) NESTED TABLE Items STORE AS Order_Items_NT;

CREATE TABLE Reservations OF Reservation_Type (
  PRIMARY KEY (Reservation_ID),
  FOREIGN KEY (Customer_ID) REFERENCES Customers(User_ID)
);

CREATE TABLE Bills OF Bill_Type (
  PRIMARY KEY (Bill_ID),
  FOREIGN KEY (Order_ID) REFERENCES Orders(Order_ID)
);

CREATE TABLE Bill_Lineage (
  bill_id    VARCHAR2(20) REFERENCES Bills(Bill_ID),
  item_id    VARCHAR2(20) REFERENCES Menu_Items(Item_ID),
  quantity   NUMBER,
  unit_price NUMBER,
  captured_at DATE DEFAULT SYSDATE,
  CONSTRAINT pk_bill_lineage PRIMARY KEY (bill_id, item_id, captured_at)
);