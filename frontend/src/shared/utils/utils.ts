import { EmailNotification } from "../types/Notifications";
import { type MemberType } from "../types/Person";


/* Para evaluar permisos */
const allowedMembers : MemberType[] = ['TITULAR', 'CÓNYUGUE']

// esto es temporal OJO
export function isAllowedMember(memberType: MemberType) {
  return allowedMembers.includes(memberType);
}

/* Para evaluar la disponibilidad de la actividad */
const monthMap: Record<string, number> = {
  "ene.": 0,
  "feb.": 1,
  "mar.": 2,
  "abr.": 3,
  "may.": 4,
  "jun.": 5,
  "jul.": 6,
  "ago.": 7,
  "set.": 8,
  "oct.": 9,
  "nov.": 10,
  "dic.": 11
};

export function isBeforeActivityDate(formattedDate: string): boolean {
  console.log(formattedDate);
  const [dayStr, formattedMonth, yearStr] = formattedDate.split(" ");
  const month = monthMap[formattedMonth.toLowerCase()];
  // devuelve true si la fecha de hoy es menor a la enviada
  return new Date().getTime() < new Date(Number(yearStr), month, Number(dayStr)).getTime() ;
}

/* Para inscripción */

// Función genérica para enviar notificaciones por correo
export async function sendEmailNotification(emailReq: EmailNotification) {
  const emailRes = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/notifications`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(emailReq)
    });

    if(!emailRes.ok) {
        const data = await emailRes.json().catch(() => ({}));
        throw new Error(data.message || data.error || `Error ${emailRes.status}: No se pudo enviar el correo de tipo ${emailReq.tipo ?? "desconocido"}`);
    }
}