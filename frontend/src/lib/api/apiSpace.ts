import { Space } from '../../modules/member/reservation/pages/NuevaReserva'
import { ReservationInfo } from '@/modules/employee/sports/components/ReservationSpacesSection';

export async function getSpaceByType(type: 'LEISURE' | 'SPORTS') {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/space/type/${type}`);
    const data = await res.json();
    return data as Space[];
}

export async function getSpace() {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/space`);
    const data = await res.json();
    return data as Space[];
}


export async function getSpaceById(id: string) {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/space/${id}`);
    const data = await res.json();
    return data as Space;
}

export async function getReservationsBySpaceId(id: string) {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/space/spaceReservation/${id}`);
    const data = await res.json();
    return data as ReservationInfo[];
}


export async function disableSpaceById(id: string) {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/space/${id}`, {
        method: 'DELETE',
    });

    if (!res.ok) {
        // Intenta leer el mensaje que envía el backend
        let errorMessage = "Error desconocido al desactivar espacio";
        try {
            const body = await res.json();
            console.log("Error response body:", body);
            errorMessage = body?.message || errorMessage;
        } catch (_) {
            // si no se puede parsear, no pasa nada
        }

        throw new Error(errorMessage); // Esto lo captura React Query como error.message
    }

    return await res.json();
}

export async function getSpaceLeisure() {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/space/getLeisureSpaces`);
    const data = await res.json();
    return data as Space[];
}
