import { parseISO, format, subHours } from 'date-fns';

export function formatHourFromISO(isoString: string) {
  const date = subHours(parseISO(isoString), 1); // Resta 1 hora
  return format(date, 'HH:mm');
}

export function extractDate(isoString: string): Date {
  const date = parseISO(isoString);
  // Crear nuevo Date sin hora
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

