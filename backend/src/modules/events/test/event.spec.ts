import { test, expect } from 'bun:test';
import { eventsSelectSchema } from '../../../db/schema/events';
import {eventsInsertSchema} from '../../../db/schema/events';
test('GET /events debe devolver una lista de eventos con campos válidos', async () => {
    const response = await fetch('http://127.0.0.1:3000//events');
    expect(response.status).toBe(200);
  
    const eventsList = await response.json();
  
    // Verifica que la respuesta sea una lista
    expect(Array.isArray(eventsList)).toBe(true);
  
    // Aseguramos que eventsList es un array de objetos
    const eventsArray = eventsList as object[];
  
    // Validamos cada evento usando el esquema Zod `eventsSelectSchema`
    eventsArray.forEach((event: unknown) => {
      const parsedEvent = eventsSelectSchema.safeParse(event);
  
      if (!parsedEvent.success) {
        console.log('Event data:', event); // Imprime el evento que falla
        console.log('Validation errors:', parsedEvent.error.errors); // Imprime los errores de validación
      }

      expect(parsedEvent.success).toBe(true); // La validación debe ser exitosa
    });
  });
  
  
  test('GET /events/:id debe devolver un evento específico con campos válidos', async () => {
    const eventId = 1;  // Suponemos que este ID existe
  
    const response = await fetch(`http://127.0.0.1:3000/events/${eventId}`);
    expect(response.status).toBe(200);
  
    const event = await response.json();
  
    // Validamos el evento utilizando el esquema `eventsSelectSchema`
    const parsedEvent = eventsSelectSchema.safeParse(event);
    expect(parsedEvent.success).toBe(true);  // La validación debe ser exitosa
  });

  test('POST /events should create a new event and return it with valid fields', async () => {
    const newEvent = {
      name: 'New Event 8',
      date: '2026-07-01',
      startHour: '10:00:00',
      endHour: '12:00:00',
      spaceUsed: 'Conference Room',
      ticketPrice: '25.00',
      capacity: 100,
      description: 'A great new event.',
      allowOutsiders: true,
      numberOfAssistants: 0,
    };
  
    const response = await fetch('http://127.0.0.1:3000/events', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newEvent),
    });
    
    
    expect(response.status).toBe(201);
    // Mostrando el resultado del request
    console.log('Request status:', response.status);

    const createdEvent = await response.json();
    console.log('Created event:', createdEvent);
    // Validamos el evento creado usando el esquema `eventsInsertSchema`
    const parsedEvent = eventsSelectSchema.safeParse(createdEvent);
    expect(parsedEvent.success).toBe(true);  // La validación debe ser exitosa
  });
  


  // Test: GET /events/:id para un ID que NO existe
test('GET /events/:id debe devolver 404 si el evento no existe', async () => {
  const nonExistentId = 99999;
  const response = await fetch(`http://127.0.0.1:3000/events/${nonExistentId}`);
  expect(response.status).toBe(404);
});

// Test: POST /events debe fallar si faltan campos obligatorios
test('POST /events debe devolver 400 si falta un campo obligatorio', async () => {
  const incompleteEvent = {
    // Falta el campo 'name'
    date: '2026-07-01',
    startHour: '10:00:00',
    endHour: '12:00:00',
    spaceUsed: 'Conference Room',
    ticketPrice: '25.00',
    capacity: 100,
    description: 'Missing name field.',
    allowOutsiders: true,
    numberOfAssistants: 0,
  };

  const response = await fetch('http://127.0.0.1:3000/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(incompleteEvent),
  });

  expect(response.status).toBe(400);
});

// Test: DELETE /events/:id elimina un evento existente
test('DELETE /events/:id debe eliminar un evento existente', async () => {
  // Primero creamos un evento para eliminar
  const eventToDelete = {
    name: 'Event To Delete',
    date: '2026-08-01',
    startHour: '14:00:00',
    endHour: '16:00:00',
    spaceUsed: 'Meeting Room',
    ticketPrice: '10.00',
    capacity: 50,
    description: 'Temporary event for delete test.',
    allowOutsiders: true,
    numberOfAssistants: 0,
  };

  const createResponse = await fetch('http://127.0.0.1:3000/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(eventToDelete),
  });

  expect(createResponse.status).toBe(201);
  const created = await createResponse.json() as { id: number };

  const deleteResponse = await fetch(`http://127.0.0.1:3000/events/${created.id}`, {
    method: 'DELETE',
  });

  expect(deleteResponse.status).toBe(204);
});

// Test: PUT /events/:id debe actualizar un evento
test('PUT /events/:id debe actualizar un evento existente', async () => {
  const updateData = {
    name: 'Updated Event Name 101',
  };

  const eventId = 1; // Usa un ID que sabes que existe
  const response = await fetch(`http://127.0.0.1:3000/events/${eventId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updateData),
  });

  // 204 = No Content, lo esperamos
  expect(response.status).toBe(204);

  // AHORA: Hacemos un GET para verificar que realmente se actualizó
  const getResponse = await fetch(`http://127.0.0.1:3000/events/${eventId}`);
  expect(getResponse.status).toBe(200);

  const updatedEvent = await getResponse.json() as { name: string };

  // Verificamos que el nombre fue actualizado
  expect(updatedEvent.name).toBe('Updated Event Name 101');
});



// Test: GET / debe devolver 404 o un mensaje de error
test('GET / debe devolver 404 para la ruta raíz', async () => {
  const response = await fetch('http://127.0.0.1:3000/');
  expect(response.status).toBe(404);
});