INSERT  INTO auth (
    id, email, username, password, role, is_active, google_id, oauth_provider
) VALUES
(1, 'admin@example.com', "admin", '$argon2id$v=19$m=65536,t=2,p=1$rXuaA41pQB1kgMURbW1sljM/S7deTCL//GYcSggFxf8$17BVaal02P/pm4X7jtZIayZuGaXC5IGAEAAHM4i294U', 'ADMIN', 1, NULL, NULL);

INSERT INTO user (
    id, lastname,name,document_type,document_id,phone_number,birth_date,gender,address,profile_picture_url,account_id
) VALUES
(1,"Canchari","Vladymir","DNI",78461616,954603263,"2001-07-30","MALE","Av. Primavera 321, La Molina","https://github.com/vladcan.png",1);

INSERT INTO member_type (
    id, name, description, inclusionCost, exclusionCost, isCanPayAndRegister, costInMembershipFee
) VALUES 
    (1, 'TITULAR', 'Es quien solicita la entrada al club', 25000, 5000, 1, 500),
    (2, 'CÓNYUGUE', 'Es la esposa o el esposo del Titular', 20000, 2500, 1, 300),
    (3, 'PRIMO', 'Primo de suma confianza del titular', 15000, 1000, 1, 200),
    (4, 'HIJO', 'Retoño o descendiente biológico del titular', 10000, 500, 1, 1000),
    (5, 'SOBRINO', 'Sobrino directo del titular', 18000, 800, 1, 100);

INSERT INTO document_format (id,isForInclusion, name, description, memberTypeForDocument)
values
(1,1,"DNI u otro","Indispensable del titular.", 1),
(2,1,"Boleta de pago de servicios","Para constatar vivienda.", 1),
(3,1,"Carta de recomendación 1","Indispensable", 1),
(4,1,"Carta de recomendación 2","Indispensable", 1),
(5,1,"Fotografía personal","Conocer apariencia física del titular",1),

(6,1,"DNI u otro","Indispensable del cónyugue.", 2),
(7,1,"Acta matrimonial","Para constatar que es un matrimonio real",2),
(8,1,"Fotografía familiar","Constatar lazos reales",2),

(9,1,"DNI u otro","Indispensable.", 3), -- primo
(10,1,"Fotografía familiar","Constatar lazos reales",3),
(11,1,"Acta de nacimiento","Constatar consanguineidad",3),

(12,1,"DNI u otro","Indispensable del hijo.", 4), -- hijo
(13,1,"Acta de nacimiento","Para constatar que es su hijo biológico.",4),

(14,1,"DNI u otro","Indispensable.", 5), -- sobrino
(15,1,"Fotografía familiar","Constatar lazos reales",5),
(16,1,"Acta de nacimiento","Constatar consanguineidad",5)
;
-- Evento para procesar anulaciones y suspensiones, tanto aplicarlas como levantarlas (solo las suspensiones)
DELIMITER $$

CREATE EVENT IF NOT EXISTS daily_process_membership_changes
ON SCHEDULE
  EVERY 1 DAY
  STARTS (CURRENT_DATE + INTERVAL 1 DAY)
DO
BEGIN
  -- 1) DECLARACIONES de variables y cursores (TODO junto al inicio)
  DECLARE done_start, done_end INT DEFAULT FALSE;
  DECLARE cr_id        BIGINT;
  DECLARE cr_mem       BIGINT;
  DECLARE cr_type      ENUM('SUSPENSION','DISAFFILIATION');
  DECLARE cr_start     DATE;
  DECLARE cr_end       DATE;

  -- Cursor para solicitudes cuyo START es hoy
  DECLARE cur_start CURSOR FOR
    SELECT id, membership, type, changeStartDate, changeEndDate
      FROM membership_change_request
     WHERE requestState = 'APPROVED'
       AND changeStartDate = CURRENT_DATE();

  -- Cursor para solicitudes SUSPENSION cuyo END ≤ hoy
  DECLARE cur_end   CURSOR FOR
    SELECT id, membership, type, changeStartDate, changeEndDate
      FROM membership_change_request
     WHERE requestState = 'APPROVED'
       AND type = 'SUSPENSION'
       AND changeEndDate <= CURRENT_DATE();

  -- Handler para terminar bucle
  DECLARE CONTINUE HANDLER FOR NOT FOUND BEGIN
    SET done_start = TRUE;
    SET done_end   = TRUE;
  END;

  -- 2) Procesar inicios
  OPEN cur_start;
  read_start: LOOP
    FETCH cur_start INTO cr_id, cr_mem, cr_type, cr_start, cr_end;
    IF done_start THEN
      LEAVE read_start;
    END IF;

    -- Poner la membresía ENDED
    UPDATE membership
       SET state = 'ENDED'
     WHERE id = cr_mem;

    -- Cerrar todos los enlaces activos
    UPDATE membership_x_member
       SET endDate     = cr_start,
           reasonToEnd = cr_type
     WHERE membershipId = cr_mem
       AND endDate IS NULL;
  END LOOP;
  CLOSE cur_start;

  -- 3) Procesar reactivaciones
  SET done_end = FALSE;
  OPEN cur_end;
  read_end: LOOP
    FETCH cur_end INTO cr_id, cr_mem, cr_type, cr_start, cr_end;
    IF done_end THEN
      LEAVE read_end;
    END IF;

    -- Reactivar la membresía
    UPDATE membership
       SET state = 'ACTIVE'
     WHERE id = cr_mem;

    -- Reinsertar enlaces para los miembros suspendidos
    INSERT INTO membership_x_member (memberId, membershipId, startDate, endDate, reasonToEnd)
    SELECT
      memberId,
      membershipId,
      cr_end        AS startDate,
      NULL          AS endDate,
      NULL          AS reasonToEnd
    FROM membership_x_member
    WHERE membershipId = cr_mem
      AND endDate = cr_start
      AND reasonToEnd = 'SUSPENSION';
  END LOOP;
  CLOSE cur_end;
END$$

DELIMITER ;



