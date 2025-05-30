import { Evento } from "../../modules/employee/event/pages/detalleEvent"
import { MiembrosInscritos } from "../../modules/employee/event/components/Participantssection"
import { EventoSpace } from "../../modules/employee/event/components/EventsSection"

export async function getEvent() {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/event`);
    const data = await res.json();
    return data as Evento[];
}

export async function getAllInscription(id: string) {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/event/allInscription/${id}`);
    if (!res.ok) {
        throw new Error("server error")
    }
    const data = await res.json();
    return data as MiembrosInscritos[];
}

export async function getEventSpace() {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/event/spaceInfo`);
    console.error("Error al obtener los eventos", res)
    const data = await res.json();
    return data as EventoSpace[];
}

