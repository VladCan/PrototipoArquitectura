-- Insertar los espacios necesarios en la tabla `space` si aún no existen

INSERT INTO space (name, description, reference, capacity, url_image, cost_per_hour, can_be_reserved, is_available, type)
VALUES
('Espacio al Aire Libre', 'Gran espacio al aire libre para conciertos o eventos grandes.', 'Área externa del club', 500, 'http://example.com/espacio_aire_libre.jpg', 0.00, 1, 1, 'LEISURE'),
('Sala de Ajedrez', 'Sala cerrada para torneos de ajedrez, con ambiente tranquilo.', 'Sala interior', 50, 'http://example.com/sala_ajedrez.jpg', 0.00, 1, 1, 'LEISURE'),
('Salón de Exposiciones', 'Espacio amplio para exposiciones artísticas.', 'Sala de exposiciones', 100, 'http://example.com/salon_exposiciones.jpg', 0.00, 1, 1, 'LEISURE'),
('Cine al Aire Libre', 'Área externa preparada para eventos de cine al aire libre.', 'Área de proyecciones externas', 300, 'http://example.com/cine_aire_libre.jpg', 0.00, 1, 1, 'LEISURE'),
('Salón de Talleres', 'Salón amplio para talleres de cocina y otros eventos similares.', 'Salón para talleres', 80, 'http://example.com/salon_talleres.jpg', 0.00, 1, 1, 'LEISURE');


-- Insertar las reservaciones en la tabla `reservation` para los eventos

INSERT INTO reservation (name, date, start_hour, end_hour, capacity, allow_outsiders, description, space_id)
VALUES
('Concierto al aire libre', '2024-05-13', '2024-05-13 18:00:00', '2024-05-13 20:00:00', 500, 0, 'Evento de concierto para miembros', 1),
('Torneo de ajedrez', '2024-05-20', '2024-05-20 10:00:00', '2024-05-20 13:00:00', 50, 1, 'Torneo de ajedrez, abierto a todos', 2),
('Exposición de arte local', '2024-05-27', '2024-05-27 16:00:00', '2024-05-27 18:00:00', 100, 0, 'Exposición de arte para miembros', 3),
('Cine al aire libre', '2024-06-03', '2024-06-03 20:00:00', '2024-06-03 22:00:00', 300, 1, 'Cine al aire libre, abierto a todos', 4),
('Taller de cocina internacional', '2024-06-10', '2024-06-10 14:00:00', '2024-06-10 17:00:00', 80, 0, 'Taller de cocina internacional para miembros', 5);

INSERT INTO event
  (name, date, start_hour, end_hour, space_used, ticket_price_guest, ticket_price_member, capacity, url_image, is_active, description, allow_outsiders, number_of_assistants, reservation_id)
VALUES
  ('Concierto al aire libre', '2024-05-13', '2024-05-13 18:00:00', '2024-05-13 20:00:00', 'Auditorio Exterior', 60.00, 25.00, 300, 'http://example.com/concierto.jpg', 1, 'Concierto especial para miembros del club al aire libre.', 0, 0, 1),

  ('Torneo de ajedrez', '2024-05-20', '2024-05-20 10:00:00', '2024-05-20 13:00:00', 'Sala Ajedrez', 15.00, 5.00, 50, 'http://example.com/ajedrez.jpg', 1, 'Competencia abierta de ajedrez para todos los interesados.', 1, 0, 2),

  ('Exposición de arte local', '2024-05-27', '2024-05-27 16:00:00', '2024-05-27 18:00:00', 'Galería de Arte', 20.00, 10.00, 80, 'http://example.com/arte.jpg', 1, 'Muestra de obras de artistas locales dirigida a miembros.', 0, 0, 3),

  ('Cine al aire libre', '2024-06-03', '2024-06-03 20:00:00', '2024-06-03 22:00:00', 'Patio Central', 12.00, 0.00, 200, 'http://example.com/cine.jpg', 1, 'Proyección de película gratuita para miembros y visitantes.', 1, 0, 4),

  ('Taller de cocina internacional americana y europea', '2024-06-10', '2024-06-10 14:00:00', '2024-06-10 17:00:00', 'Cocina Taller', 40.00, 15.00, 25, 'http://example.com/cocina.jpg', 1, 'Aprende recetas clásicas con un chef internacional.', 0, 0, 5);





