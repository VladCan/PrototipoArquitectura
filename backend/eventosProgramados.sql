
-- Cambiar delimitador para múltiples declaraciones
DELIMITER $$

-- ===============================================
-- 1) PROCEDIMIENTO: recalculate_all_bills_for_date
-- ===============================================
CREATE PROCEDURE IF NOT EXISTS recalculate_all_bills_for_date(IN p_date DATE)
BEGIN
  DECLARE done INT DEFAULT FALSE;
  DECLARE b_id INT;
  DECLARE cur CURSOR FOR
    SELECT id FROM bill WHERE DATE(created_at) = p_date;
  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;

  OPEN cur;
  read_loop: LOOP
    FETCH cur INTO b_id;
    IF done THEN
      LEAVE read_loop;
    END IF;

    UPDATE bill AS b
    JOIN (
      SELECT bill_id, COALESCE(SUM(final_price), 0) AS new_total
      FROM bill_detail
      WHERE bill_id = b_id
      GROUP BY bill_id
    ) AS agg ON agg.bill_id = b.id
    SET b.final_amount = agg.new_total
    WHERE b.id = b_id;
  END LOOP;
  CLOSE cur;
END$$

-- ===============================================
-- 2) EVENTO: daily_process_membership_changes
-- ===============================================
CREATE EVENT IF NOT EXISTS daily_process_membership_changes
ON SCHEDULE EVERY 1 DAY
STARTS (CURRENT_DATE + INTERVAL 1 DAY)
DO
BEGIN
  DECLARE done_start, done_end INT DEFAULT FALSE;
  DECLARE cr_id BIGINT;
  DECLARE cr_mem BIGINT;
  DECLARE cr_type ENUM('SUSPENSION','DISAFFILIATION');
  DECLARE cr_start DATE;
  DECLARE cr_end DATE;

  DECLARE cur_start CURSOR FOR
    SELECT id, membership, type, changeStartDate, changeEndDate
    FROM membership_change_request
    WHERE requestState = 'APPROVED' AND changeStartDate = CURRENT_DATE();

  DECLARE cur_end CURSOR FOR
    SELECT id, membership, type, changeStartDate, changeEndDate
    FROM membership_change_request
    WHERE requestState = 'APPROVED' AND type = 'SUSPENSION' AND changeEndDate <= CURRENT_DATE();

  DECLARE CONTINUE HANDLER FOR NOT FOUND BEGIN
    SET done_start = TRUE;
    SET done_end = TRUE;
  END;

  OPEN cur_start;
  read_start: LOOP
    FETCH cur_start INTO cr_id, cr_mem, cr_type, cr_start, cr_end;
    IF done_start THEN LEAVE read_start; END IF;

    UPDATE membership SET state = 'ENDED' WHERE id = cr_mem;
    UPDATE membership_x_member
    SET endDate = cr_start, reasonToEnd = cr_type
    WHERE membershipId = cr_mem AND endDate IS NULL;
  END LOOP;
  CLOSE cur_start;

  SET done_end = FALSE;
  OPEN cur_end;
  read_end: LOOP
    FETCH cur_end INTO cr_id, cr_mem, cr_type, cr_start, cr_end;
    IF done_end THEN LEAVE read_end; END IF;

    UPDATE membership SET state = 'ACTIVE' WHERE id = cr_mem;

    INSERT INTO membership_x_member (memberId, membershipId, startDate, endDate, reasonToEnd)
    SELECT memberId, membershipId, cr_end, NULL, NULL
    FROM membership_x_member
    WHERE membershipId = cr_mem AND endDate = cr_start AND reasonToEnd = 'SUSPENSION';
  END LOOP;
  CLOSE cur_end;
END$$

-- ===============================================
-- 3) EVENTO: generate_monthly_membership_fees
-- ===============================================
CREATE EVENT IF NOT EXISTS generate_monthly_membership_fees
ON SCHEDULE EVERY 1 DAY
COMMENT 'Genera facturas 5 días antes del inicio del mes siguiente'
DO
BEGIN
  DECLARE next_first DATE;
  SET next_first = DATE_ADD(LAST_DAY(CURDATE()), INTERVAL 1 DAY);

  IF DATEDIFF(next_first, CURDATE()) = 5 THEN
    INSERT INTO bill (final_amount, status, description, created_at, due_date, user_id)
    SELECT 0.00, 'PENDING', CONCAT('CUOTA MENSUAL ', m.code), NOW(), next_first, u.id
    FROM membership m
    JOIN membership_x_member mx ON mx.membership_id = m.id AND mx.end_date IS NULL
    JOIN member_type mt ON mt.id = mx.member_type_id AND mt.name LIKE '%TITULAR%'
    JOIN member mem ON mem.id = mx.member_id
    JOIN user u ON u.id = mem.id
    WHERE m.state = 'ACTIVE';

    INSERT INTO bill_detail (bill_id, price, discount, final_price, description)
    SELECT b.id, mt.costInMembershipFee, 0.00, mt.costInMembershipFee,
           CONCAT('CUOTA ', mt.name, ' (', mu.name, ' ', mu.lastname, ')')
    FROM bill b
    JOIN membership m ON m.code = SUBSTRING_INDEX(b.description, ' ', -1)
    JOIN membership_x_member mx ON mx.membership_id = m.id AND mx.end_date IS NULL
    JOIN member mem ON mem.id = mx.member_id
    JOIN user mu ON mu.id = mem.id
    JOIN member_type mt ON mt.id = mem.member_type_id
    WHERE b.status = 'PENDING' AND DATE(b.created_at) = CURDATE();

    INSERT INTO membership_fee_ticket (id, membership_id, start_date, end_date, moratorium_applied)
    SELECT bd.id, m.id, next_first, DATE_ADD(next_first, INTERVAL 1 MONTH), FALSE
    FROM bill_detail bd
    JOIN bill b ON b.id = bd.bill_id
    JOIN membership m ON m.code = SUBSTRING_INDEX(b.description, ' ', -1)
    WHERE b.status = 'PENDING' AND DATE(b.created_at) = CURDATE();

    CALL recalculate_all_bills_for_date(CURDATE());
  END IF;
END$$

-- ===============================================
-- 4) EVENTO: apply_membership_fee_moratorium
-- ===============================================
CREATE EVENT IF NOT EXISTS apply_membership_fee_moratorium
ON SCHEDULE EVERY 1 DAY
COMMENT 'Aplica mora a cuotas vencidas y genera detalle adicional'
DO
BEGIN
  DECLARE v_deadline INT;
  DECLARE v_rate DECIMAL(10,2);

  SELECT payment_deadline_days, moratorium_rate INTO v_deadline, v_rate
  FROM club LIMIT 1;

  UPDATE membership_fee_ticket t
  JOIN bill_detail bd ON bd.id = t.id
  JOIN bill b ON b.id = bd.bill_id
  SET t.moratorium_applied = TRUE, b.status = 'OVERDUE'
  WHERE t.moratorium_applied = FALSE
    AND DATEDIFF(CURDATE(), t.endDate) > v_deadline
    AND b.status IN ('PENDING', 'OVERDUE');

  INSERT INTO bill_detail (bill_id, price, discount, final_price, description)
  SELECT bd.bill_id,
         ROUND(mt.costInMembershipFee * (v_rate/100), 2),
         0.00,
         ROUND(mt.costInMembershipFee * (v_rate/100), 2),
         CONCAT('MORA DE ', u.name, ' ', u.lastname)
  FROM membership_fee_ticket t
  JOIN bill_detail bd ON bd.id = t.id
  JOIN bill b ON b.id = bd.bill_id
  JOIN membership_x_member mxm ON mxm.membership_id = t.membershipId
    AND mxm.startDate <= t.startDate
    AND (mxm.endDate IS NULL OR mxm.endDate >= t.endDate)
  JOIN member m ON m.id = mxm.memberId
  JOIN user u ON u.id = m.id
  JOIN member_type mt ON mt.id = m.memberTypeId
  WHERE t.moratorium_applied = TRUE
    AND DATEDIFF(CURDATE(), t.endDate) > v_deadline
    AND b.status IN ('PENDING', 'OVERDUE');

  CALL recalculate_all_bills_for_date(CURDATE());
END$$

-- Restaurar delimitador original
DELIMITER ;
