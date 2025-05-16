import { type Event, type Member, type Outsider } from "./Eventos";

// Convierte un número y un singular a su versión plural, de ser necesario
function pluralize(count: number, singular: string, plural?: string) {
  return `${count} ${count === 1 ? singular : (plural || singular + 's')}`;
}

function buildSummary(members: number, outsiders: number) {
  const parts: string[] = [];

  if (members > 0) parts.push(pluralize(members, 'socio'));
  if (outsiders > 0) parts.push(pluralize(outsiders, 'externo'));

  return parts.join(' y ');
}

// Obtener el texto resumen de la inscripción
export function getInscriptionSummary(members: Member[], outsiders: Outsider[]) {
  const totalMembers = members.length;
  const totalOutsiders = outsiders.length;
  const totalRegistered = totalMembers + totalOutsiders;

  const summaryText = `${pluralize(totalRegistered, 'persona')} (${buildSummary(totalMembers, totalOutsiders)})`;

  return summaryText;
}

// Obtener el monto total de la inscripción
export function getInscriptionCost(event: Event, members: Member[], outsiders: Outsider[]) {
  const totalCost = (members.length * event.ticketPriceMember) + (outsiders.length * event.ticketPriceGuest);
  return totalCost;
}

// Verificar que dos fecha 'yyyy-mm-dd' (formato ISO) sean coherentes (1ra anterior o igual a la 2da)
export function isDateRangeValid(startDate: string, endDate: string): boolean {
  const start = new Date(startDate);
  const end = new Date(endDate);

  return start.getTime() <= end.getTime();
}




