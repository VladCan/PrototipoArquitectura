import { Evento } from "../../modules/employee/event/pages/detalleEvent"
import { MiembrosInscritos } from "../../modules/employee/event/components/Participantssection"
import { EventoSpace } from "../../modules/employee/event/components/EventsSection"
import { AcademyType } from "../../modules/employee/sports/components/AcademiesSection"


export async function getAllAcademies() {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academy/all`);
    const data = await res.json();
    return data as AcademyType[];
}
