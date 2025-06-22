/** 
 * Genera un código de membresía de 8 caracteres:
 * - YYMMDD (fecha de hoy, 6 dígitos)
 * - XX   (dos dígitos en base36 derivado de `id`)
 */
export function formatMembershipCode(id: number): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  // convertir id mod 1296 (36^2) a base36 de 2 dígitos
  const seq = (id % 1296).toString(36).toUpperCase().padStart(2, '0');
  return `${yy}${mm}${dd}${seq}`;  // e.g. "230621A3"
}

/**
 * Genera un subcódigo de 8 caracteres para cada miembro,
 * combinando los 6 dígitos de la fecha de la membresía
 * con un índice de miembro (02 dígitos).
 */
export function formatMemberSubCode(
  membershipCode: string,  // debe ser resultado de formatMembershipCode
  index: number            // 1,2,3...
): string {
  const idx = String(index).padStart(2, '0');     // "01", "02", ...
  // tomamos los primeros 6 caracteres de membershipCode + idx
  return `${membershipCode.slice(0, 6)}${idx}`;   // e.g. "23062101"
}