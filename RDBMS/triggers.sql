CREATE OR REPLACE TRIGGER trg_audit_menu_items
AFTER INSERT OR UPDATE OF Price ON Menu_Items
FOR EACH ROW
BEGIN
  IF INSERTING THEN
    INSERT INTO Audit_Menu_Items
    VALUES (
      audit_seq.NEXTVAL,
      :NEW.Item_ID,
      NULL,
      :NEW.Price,
      'INSERT',
      SYSDATE,
      USER,
      prov_ctx.g_reason
    );
  ELSIF UPDATING('Price') THEN
    INSERT INTO Audit_Menu_Items
    VALUES (
      audit_seq.NEXTVAL,
      :NEW.Item_ID,
      :OLD.Price,
      :NEW.Price,
      'UPDATE',
      SYSDATE,
      USER,
      prov_ctx.g_reason
    );
  END IF;
END;
/

CREATE OR REPLACE TRIGGER trg_audit_orders
AFTER INSERT OR UPDATE OF Status ON Orders
FOR EACH ROW
BEGIN
  IF INSERTING THEN
    INSERT INTO Audit_Orders
    VALUES (
      audit_seq.NEXTVAL,
      :NEW.Order_ID,
      NULL,
      :NEW.Status,
      'INSERT',
      SYSDATE,
      USER,
      prov_ctx.g_reason
    );
  ELSIF UPDATING('Status') THEN
    INSERT INTO Audit_Orders
    VALUES (
      audit_seq.NEXTVAL,
      :NEW.Order_ID,
      :OLD.Status,
      :NEW.Status,
      'UPDATE',
      SYSDATE,
      USER,
      prov_ctx.g_reason
    );
  END IF;
END;
/

CREATE OR REPLACE TRIGGER trg_audit_bills
AFTER INSERT OR UPDATE ON Bills
FOR EACH ROW
BEGIN
  IF INSERTING THEN
    INSERT INTO Audit_Bills
    VALUES (
      audit_seq.NEXTVAL,
      :NEW.Bill_ID,
      NULL, :NEW.Total_Amount,
      NULL, :NEW.Discount,
      NULL, :NEW.Final_Amount,
      'INSERT',
      SYSDATE,
      USER,
      prov_ctx.g_reason
    );
  ELSE
    INSERT INTO Audit_Bills
    VALUES (
      audit_seq.NEXTVAL,
      :NEW.Bill_ID,
      :OLD.Total_Amount, :NEW.Total_Amount,
      :OLD.Discount, :NEW.Discount,
      :OLD.Final_Amount, :NEW.Final_Amount,
      'UPDATE',
      SYSDATE,
      USER,
      prov_ctx.g_reason
    );
  END IF;
END;
/

