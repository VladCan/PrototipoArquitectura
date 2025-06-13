import { type EventInfo, type CoursePricingByDays } from "../types/Activities";
import { type MemberType, type Member, type Outsider } from "../types/Person";


/* Para evaluar permisos */
const allowedMembers : MemberType[] = ['TITULAR', 'CÓNYUGUE']

export function isAllowedMember(userId: number, membershipMembers: Member[]) {
  const userIndex = membershipMembers.findIndex((member) => member.id === userId);
  return allowedMembers.includes(membershipMembers[userIndex].memberType);
}

// esto es temporal OJO
export function otherIsAllowedMember(memberType: MemberType) {
  return allowedMembers.includes(memberType);
}

/* Para inscripción */
// Obtener el monto total de la inscripción
export type InscriptionCostType = {
  type: 'event',
  activity: EventInfo,
  registeredMembers: Member[],
  registeredOutsiders: Outsider[]
} | {
  type: 'course',
  activity: CoursePricingByDays,
  registeredMembers: Member[],
  registeredOutsiders: Outsider[]
}

export function getInscriptionCost({ type, activity, registeredMembers, registeredOutsiders } : InscriptionCostType) {
  const totalCost = (registeredMembers.length * (type === 'event' ? activity.ticketPriceMember : Number(activity.inscriptionPriceMember)))
                      + (registeredOutsiders.length * (type === 'event' ? activity.ticketPriceGuest : Number(activity.inscriptionPriceGuest)));
  return totalCost;
}

// Resumen de la inscripción
export function getInscriptionSummary(members: Member[], outsiders: Outsider[]) {
  const totalMembers = members.length;
  const totalOutsiders = outsiders.length;
  const totalRegistered = totalMembers + totalOutsiders;

  const summaryText = `${pluralize(totalRegistered, 'persona')} (${buildSummary(totalMembers, totalOutsiders)})`;

  return summaryText;
}

function pluralize(count: number, singular: string, plural?: string) {
  return `${count} ${count === 1 ? singular : (plural || singular + 's')}`;
}

function buildSummary(members: number, outsiders: number) {
  const parts: string[] = [];

  if (members > 0) parts.push(pluralize(members, 'socio'));
  if (outsiders > 0) parts.push(pluralize(outsiders, 'externo'));

  return parts.join(' y ');
}