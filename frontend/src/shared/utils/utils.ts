import { EmailNotification } from "../types/Notifications";
import { type MemberType } from "../types/Person";


/* Para evaluar permisos */
const allowedMembers : MemberType[] = ['TITULAR', 'CÓNYUGUE']

// esto es temporal OJO
export function isAllowedMember(memberType: MemberType) {
  return allowedMembers.includes(memberType);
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