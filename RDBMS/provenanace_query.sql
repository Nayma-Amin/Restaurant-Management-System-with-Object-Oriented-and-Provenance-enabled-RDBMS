SELECT a.audit_id,
       a.item_id,
       a.old_price,
       a.new_price,
       a.changed_at,
       a.changed_by,
       a.reason
FROM Audit_Menu_Items a
WHERE a.item_id = 'M001'
ORDER BY a.changed_at DESC;

SELECT audit_id,
       order_id,
       old_status,
       new_status,
       changed_at,
       changed_by,
       reason
FROM Audit_Orders
WHERE order_id = 'O001'
ORDER BY changed_at;

SELECT audit_id,
       bill_id,
       old_discount,
       new_discount,
       old_final,
       new_final,
       changed_at,
       changed_by,
       reason
FROM Audit_Bills
WHERE bill_id = 'B001'
ORDER BY changed_at;

SELECT bl.bill_id,
       bl.item_id,
       mi.item_name,
       bl.quantity,
       bl.unit_price
FROM Bill_Lineage bl
JOIN Menu_Items mi ON bl.item_id = mi.Item_ID
WHERE bl.bill_id = 'B002';
