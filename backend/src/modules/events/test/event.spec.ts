import { test, expect, beforeAll } from 'bun:test';
import { eventSelectSchema } from '../../../db/schema/Event';
import {eventInsertSchema} from '../../../db/schema/Event';

let authToken: string;
const PORT = 3001;
beforeAll(async () => {
  const loginResponse = await fetch(`http://localhost:${PORT}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'admin@example.com',
      password: 'password123',
    }),
  });

  expect(loginResponse.status).toBe(200);

  const data = await loginResponse.json() as { token: string };
  authToken = `Bearer ${data.token}`;
});

test('POST /se crea un nuevo evento y devuelve campos válidos', async () => {
  const newEvent = {
    name: 'New Event',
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

  const response = await fetch(`http://127.0.0.1:${PORT}/events`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authToken,
    },
    body: JSON.stringify(newEvent),
  });

  expect(response.status).toBe(201);
  console.log('Request status:', response.status);

  const createdEvent = await response.json();
  console.log('Created event:', createdEvent);
  const parsedEvent = eventSelectSchema.safeParse(createdEvent);
  expect(parsedEvent.success).toBe(true);
});

test('GET /events debe devolver una lista de eventos con campos válidos', async () => {
  const response = await fetch(`http://127.0.0.1:${PORT}/events`,{
  headers: {
    'Content-Type': 'application/json',
    'Authorization': authToken,
  },
});


  expect(response.status).toBe(200);

  const eventsList = await response.json();
  expect(Array.isArray(eventsList)).toBe(true);

  const eventsArray = eventsList as object[];

  eventsArray.forEach((event: unknown) => {
    const parsedEvent = eventSelectSchema.safeParse(event);
    if (!parsedEvent.success) {
      console.log('Event data:', event);
      console.log('Validation errors:', parsedEvent.error.errors);
    }
    expect(parsedEvent.success).toBe(true);
  });
});

test('GET /events/:id debe devolver un evento específico con campos válidos', async () => {
  const eventId = 1;
  const response = await fetch(`http://127.0.0.1:${PORT}/events/${eventId}`,{
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authToken,
    },
  });
  expect(response.status).toBe(200);

  const event = await response.json();
  const parsedEvent = eventSelectSchema.safeParse(event);
  expect(parsedEvent.success).toBe(true);
});

test('GET /events/:id debe devolver 404 si el evento no existe', async () => {
  const nonExistentId = 99999;
  const response = await fetch(`http://127.0.0.1:${PORT}/events/${nonExistentId}`,{
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authToken,
    },
});
  expect(response.status).toBe(404);
});

test('POST /events debe devolver 400 si falta un campo obligatorio', async () => {
  const incompleteEvent = {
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

  const response = await fetch(`http://127.0.0.1:${PORT}/events`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authToken,
    },
    body: JSON.stringify(incompleteEvent),
  });

  expect(response.status).toBe(400);
});

test('DELETE /events/:id debe eliminar un evento existente', async () => {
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

  const createResponse = await fetch(`http://127.0.0.1:${PORT}/events`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authToken,
    },
    body: JSON.stringify(eventToDelete),
  });

  expect(createResponse.status).toBe(201);
  const created = await createResponse.json() as { id: number };

  const deleteResponse = await fetch(`http://127.0.0.1:${PORT}/events/${created.id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': authToken,
    },
  });

  expect(deleteResponse.status).toBe(204);
});

test('PUT /events/:id debe actualizar un evento existente', async () => {
  const updateData = {
    name: 'Updated Event Name 101',
  };

  const eventId = 1;
  const response = await fetch(`http://127.0.0.1:${PORT}/events/${eventId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authToken,
    },
    body: JSON.stringify(updateData),
  });

  expect(response.status).toBe(204);
  const getResponse = await fetch(`http://127.0.0.1:${PORT}/events/${eventId}`,{
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authToken,
    },
  });
  expect(getResponse.status).toBe(200);
  const updatedEvent = await getResponse.json() as { name: string };
  expect(updatedEvent.name).toBe('Updated Event Name 101');
});

test('GET / debe devolver 404 para la ruta raíz', async () => {
  const response = await fetch(`http://127.0.0.1:${PORT}/`);
  expect(response.status).toBe(404);
});