CREATE OR REPLACE TYPE Contact_Details AS OBJECT (
  Email VARCHAR2(100),
  Phone VARCHAR2(20)
);
/

CREATE OR REPLACE TYPE User_Type AS OBJECT (
  User_ID   VARCHAR2(20),
  User_Name VARCHAR2(100),
  Contact   Contact_Details
) NOT FINAL;
/

CREATE OR REPLACE TYPE Customer_Type UNDER User_Type (
  Order_History OrderTable
);
/

CREATE OR REPLACE TYPE Staff_Type UNDER User_Type (
  Role VARCHAR2(50)
);
/

CREATE OR REPLACE TYPE Menu_Item AS OBJECT (
  Item_ID     VARCHAR2(20),
  Item_Name   VARCHAR2(100),
  Price       NUMBER,
  Description VARCHAR2(200),
  Availability CHAR(1),     -- 'Y'/'N'
  Category    VARCHAR2(50)
);
/

CREATE OR REPLACE TYPE Order_Item AS OBJECT (
  Item_ID  VARCHAR2(20),
  Quantity NUMBER
);
/

CREATE OR REPLACE TYPE OrderTable AS TABLE OF Order_Type;
/

CREATE OR REPLACE TYPE OrderItemTable AS TABLE OF Order_Item;
/

CREATE OR REPLACE TYPE Order_Type AS OBJECT (
  Order_ID    VARCHAR2(20),
  Customer_ID VARCHAR2(20),
  Order_Date  DATE,
  Status      VARCHAR2(20),
  Items       OrderItemTable
);
/

CREATE OR REPLACE TYPE Reservation_Type AS OBJECT (
  Reservation_ID  VARCHAR2(20),
  Customer_ID     VARCHAR2(20),
  Table_ID        VARCHAR2(20),
  Reservation_Date DATE,
  Reservation_Time VARCHAR2(20)
);
/

CREATE OR REPLACE TYPE Bill_Type AS OBJECT (
  Bill_ID       VARCHAR2(20),
  Order_ID      VARCHAR2(20),
  Total_Amount  NUMBER,
  Discount      NUMBER,
  Final_Amount  NUMBER
);
/
