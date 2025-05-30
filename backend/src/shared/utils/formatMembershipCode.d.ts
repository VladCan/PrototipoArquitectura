/** Genera el código de membresía combinando fecha, id y parte aleatoria */
export declare function formatMembershipCode(id: number): string;
/** Genera un subCode a partir del code de la membresía y un número secuencial o aleatorio */
export declare function formatMemberSubCode(membershipCode: string, index: number): string;
