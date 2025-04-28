import { test, expect } from 'bun:test';
import { eventsSelectSchema } from '../../../config/schema/events';
import {eventsInsertSchema} from '../../../config/schema/events';
test('GET /events debe devolver una lista de eventos con campos válidos', async () => {
    const response = await fetch('http://localhost:3000/events');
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
  
    const response = await fetch(`http://localhost:3000/events/${eventId}`);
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
  
    const response = await fetch('http://localhost:3000/events', {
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
  