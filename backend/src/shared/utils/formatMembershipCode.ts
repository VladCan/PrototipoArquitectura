import { format } from "date-fns";  // o tu librería de fechas favorita
//haccer bun add date-fns
/** Genera el código de membresía combinando fecha, id y parte aleatoria */
export function formatMembershipCode(
  id: number
): string {
  const datePart = format(new Date(), "yyyyMMdd");       // e.g. "20250510"
  const seqPart  = String(id).padStart(6, "0");          // e.g. "000123"
  const randPart = Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase();                                      // e.g. "X7F4"
  return `CLUB-${datePart}-${seqPart}-${randPart}`;
}

/** Genera un subCode a partir del code de la membresía y un número secuencial o aleatorio */
export function formatMemberSubCode(
  membershipCode: string,
  index: number
): string {
  // index = 1,2,... para cónyuge
  const idxPart = String(index).padStart(3, "0");       // e.g. "001"
  return `${membershipCode}-M${idxPart}`;
}