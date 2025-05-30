import { Space } from '../../modules/member/reservation/pages/NuevaReserva'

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
