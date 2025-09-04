INSERT INTO Customers VALUES (Customer_Type('C001','Nishy',   Contact_Details('nishy@gmail.com','1111111111'), NULL));
INSERT INTO Customers VALUES (Customer_Type('C002','Bashirul',     Contact_Details('bashirul@gmail.com','2222222222'), NULL));
INSERT INTO Customers VALUES (Customer_Type('C003','Alve', Contact_Details('alve@gmail.com','3333333333'), NULL));
INSERT INTO Customers VALUES (Customer_Type('C004','Daliya',   Contact_Details('daliya@gmail.com','4444444444'), NULL));
INSERT INTO Customers VALUES (Customer_Type('C005','Sagor',   Contact_Details('sagor@gmail.com','5555555555'), NULL));
INSERT INTO Customers VALUES (Customer_Type('C006','Nawreen',   Contact_Details('nawreen@gmail.com','6666666666'), NULL));
INSERT INTO Customers VALUES (Customer_Type('C007','Raiyan',  Contact_Details('raiyan@gmail.com','7777777777'), NULL));
INSERT INTO Customers VALUES (Customer_Type('C008','Mihi',  Contact_Details('mihi@gmail.com','8888888888'), NULL));
INSERT INTO Customers VALUES (Customer_Type('C009','Ian',     Contact_Details('ian@gmail.com','9999999999'), NULL));
INSERT INTO Customers VALUES (Customer_Type('C010','Jungkook',   Contact_Details('jungkook@gmail.com','1010101010'), NULL));
COMMIT;

INSERT INTO Staff VALUES (Staff_Type('S001','Nayma',   Contact_Details('nayma@resto.com','1212121212'),'Manager'));
INSERT INTO Staff VALUES (Staff_Type('S002','Moontaha',   Contact_Details('moontaha@resto.com','1313131313'),'Chef'));
INSERT INTO Staff VALUES (Staff_Type('S003','Annita',  Contact_Details('annita@resto.com','1414141414'),'Waiter'));
INSERT INTO Staff VALUES (Staff_Type('S004','Rafsun',   Contact_Details('rafsun@resto.com','1515151515'),'Waiter'));
INSERT INTO Staff VALUES (Staff_Type('S005','Moinul',   Contact_Details('moinul@resto.com','1616161616'),'Cashier'));
COMMIT;

INSERT INTO Menu_Items VALUES (Menu_Item('M001','Burger',     250,'Beef burger with cheese','Y','Main Course'));
INSERT INTO Menu_Items VALUES (Menu_Item('M002','Pizza',      500,'Large pepperoni pizza','Y','Main Course'));
INSERT INTO Menu_Items VALUES (Menu_Item('M003','Coke',        50,'Chilled soft drink','Y','Beverage'));
INSERT INTO Menu_Items VALUES (Menu_Item('M004','Pasta',      300,'Creamy Alfredo pasta','Y','Main Course'));
INSERT INTO Menu_Items VALUES (Menu_Item('M005','Salad',      200,'Fresh garden salad','Y','Starter'));
INSERT INTO Menu_Items VALUES (Menu_Item('M006','Soup',       150,'Hot tomato soup','Y','Starter'));
INSERT INTO Menu_Items VALUES (Menu_Item('M007','Fries',      120,'Crispy french fries','Y','Side'));
INSERT INTO Menu_Items VALUES (Menu_Item('M008','Steak',      700,'Grilled beef steak','Y','Main Course'));
INSERT INTO Menu_Items VALUES (Menu_Item('M009','Ice Cream',  180,'Vanilla ice cream scoop','Y','Dessert'));
INSERT INTO Menu_Items VALUES (Menu_Item('M010','Juice',      100,'Fresh orange juice','Y','Beverage'));
COMMIT;

INSERT INTO Orders VALUES (
  Order_Type('O001','C001',SYSDATE,'Processing',
    OrderItemTable(Order_Item('M001',2), Order_Item('M003',2))
));

INSERT INTO Orders VALUES (
  Order_Type('O002','C002',SYSDATE,'Completed',
    OrderItemTable(Order_Item('M002',1), Order_Item('M003',1))
));

INSERT INTO Orders VALUES (
  Order_Type('O003','C003',SYSDATE,'Completed',
    OrderItemTable(Order_Item('M004',1), Order_Item('M005',1), Order_Item('M010',1))
));

INSERT INTO Orders VALUES (
  Order_Type('O004','C004',SYSDATE,'Processing',
    OrderItemTable(Order_Item('M006',2), Order_Item('M007',1))
));

INSERT INTO Orders VALUES (
  Order_Type('O005','C005',SYSDATE,'Processing',
    OrderItemTable(Order_Item('M008',1), Order_Item('M009',2))
));
COMMIT;

INSERT INTO Reservations VALUES (Reservation_Type('R001','C001','T01',SYSDATE+1,'19:00'));
INSERT INTO Reservations VALUES (Reservation_Type('R002','C002','T02',SYSDATE+2,'20:00'));
INSERT INTO Reservations VALUES (Reservation_Type('R003','C003','T03',SYSDATE+1,'18:30'));
INSERT INTO Reservations VALUES (Reservation_Type('R004','C004','T04',SYSDATE+3,'21:00'));
INSERT INTO Reservations VALUES (Reservation_Type('R005','C005','T05',SYSDATE+2,'20:15'));
COMMIT;

BEGIN
  create_bill_from_order('B001','O001',  0, 'Initial bill');
  create_bill_from_order('B002','O002', 20, 'Promo discount');
  create_bill_from_order('B003','O003',  0, 'Normal billing');
  create_bill_from_order('B004','O004', 10, 'Weekend offer');
  create_bill_from_order('B005','O005', 50, 'Loyalty discount');
END;
/

