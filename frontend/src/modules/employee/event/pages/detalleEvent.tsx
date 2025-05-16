import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import HelpAndSupportSection from "@/modules/employee/shared/components/HelpAndSupportSection";
import NavigationSection from "../components/NavigationSection";
import { useParams, useNavigate } from 'react-router-dom';
import DashboardEventsSection from "../components/DashboardEventsSection";
import EventInfoSection from "../components/EventInfoSection";
import { z } from "zod"
import * as React from "react"
import { useState } from "react";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal"

//--------------------------data--------------------------
// Schema definition
export const schema = z.object({
    id: z.number(),
    name: z.string(),
    date: z.string(),
    spaceUsed: z.string(),
    capacity: z.number(),
    allowOutsiders: z.boolean(),
    startHour: z.string(),
    endHour: z.string(),
    ticketPriceMember: z.number(),
    ticketPriceGuest: z.number(),
    description: z.string(),
})

type EventItem = z.infer<typeof schema>

const eventos: EventItem[] = [
    { id: 1, name: "Cine al aire libre: Spiderman 2", date: "2025-05-09", spaceUsed: "Zona Picnic 1A", capacity: 30, allowOutsiders: false, startHour: "18:30", endHour: "21:00", ticketPriceMember: 10.00, ticketPriceGuest: 15.00, description: "Proyección al aire libre de la película 'Spiderman 2' bajo las estrellas, con palomitas incluidas." },
    { id: 2, name: "Torneo de tenis amateur", date: "2025-05-15", spaceUsed: "Cancha Central", capacity: 16, allowOutsiders: true, startHour: "09:00", endHour: "17:00", ticketPriceMember: 20.00, ticketPriceGuest: 0.00, description: "Competencia amistosa de tenis para aficionados de todos los niveles." },
    { id: 3, name: "Clase de yoga matutina", date: "2025-05-12", spaceUsed: "Sala Multiusos", capacity: 20, allowOutsiders: true, startHour: "07:30", endHour: "08:30", ticketPriceMember: 5.00, ticketPriceGuest: 0.00, description: "Sesión de yoga al amanecer para energizar el cuerpo y la mente." },
    { id: 4, name: "Taller de pintura al óleo", date: "2025-05-03", spaceUsed: "Sala de Arte", capacity: 12, allowOutsiders: false, startHour: "10:00", endHour: "13:00", ticketPriceMember: 25.00, ticketPriceGuest: 35.00, description: "Aprende técnicas de pintura al óleo de la mano de un artista profesional." },
    { id: 5, name: "Clase de cocina vegana", date: "2025-05-04", spaceUsed: "Cocina Didáctica", capacity: 8, allowOutsiders: false, startHour: "16:00", endHour: "18:30", ticketPriceMember: 30.00, ticketPriceGuest: 45.00, description: "Descubre recetas veganas saludables y deliciosas en este taller práctico." },
    { id: 6, name: "Concierto de jazz en terraza", date: "2025-05-10", spaceUsed: "Terraza VIP", capacity: 50, allowOutsiders: false, startHour: "20:00", endHour: "22:30", ticketPriceMember: 40.00, ticketPriceGuest: 60.00, description: "Noche de jazz en vivo en nuestra terraza con vista panorámica." },
    { id: 7, name: "Clase de pilates nocturna", date: "2025-05-07", spaceUsed: "Sala Fitness 2", capacity: 15, allowOutsiders: true, startHour: "19:00", endHour: "20:00", ticketPriceMember: 8.00, ticketPriceGuest: 0.00, description: "Clase de pilates para relajar cuerpo y mente al final del día." },
    { id: 8, name: "Partido amistoso de fútbol", date: "2025-05-18", spaceUsed: "Cancha 7", capacity: 22, allowOutsiders: true, startHour: "14:00", endHour: "16:00", ticketPriceMember: 10.00, ticketPriceGuest: 0.00, description: "Encuentro amistoso de fútbol para socios de todas las edades." },
    { id: 9, name: "Maratón de lectura infantil", date: "2025-05-11", spaceUsed: "Biblioteca", capacity: 25, allowOutsiders: false, startHour: "09:30", endHour: "12:30", ticketPriceMember: 5.00, ticketPriceGuest: 8.00, description: "Fomento de la lectura para niños con cuentos y narraciones en vivo." },
    { id: 10, name: "Clase de defensa personal", date: "2025-05-14", spaceUsed: "Dojo", capacity: 20, allowOutsiders: true, startHour: "18:00", endHour: "19:30", ticketPriceMember: 15.00, ticketPriceGuest: 0.00, description: "Técnicas básicas de defensa personal para la vida diaria." },
    { id: 11, name: "Taller de fotografía urbana", date: "2025-05-05", spaceUsed: "Sala Multimedia", capacity: 10, allowOutsiders: false, startHour: "11:00", endHour: "14:00", ticketPriceMember: 20.00, ticketPriceGuest: 30.00, description: "Explora técnicas de fotografía callejera con práctica en exteriores." },
    { id: 12, name: "Clases de surf indoor", date: "2025-05-20", spaceUsed: "Piscina Olas", capacity: 6, allowOutsiders: false, startHour: "15:00", endHour: "16:00", ticketPriceMember: 12.00, ticketPriceGuest: 18.00, description: "Practica surf en olas generadas por nuestra piscina indoor." },
    { id: 13, name: "Exhibición de arte local", date: "2025-05-08", spaceUsed: "Galería Principal", capacity: 100, allowOutsiders: false, startHour: "17:00", endHour: "20:00", ticketPriceMember: 0.00, ticketPriceGuest: 5.00, description: "Muestra de obras de artistas emergentes de la región." },
    { id: 14, name: "Competencia de ajedrez", date: "2025-05-22", spaceUsed: "Sala de Juegos", capacity: 32, allowOutsiders: true, startHour: "10:00", endHour: "16:00", ticketPriceMember: 5.00, ticketPriceGuest: 0.00, description: "Torneo rápido de ajedrez para socios aficionados y expertos." },
    { id: 15, name: "Clase de zumba", date: "2025-05-02", spaceUsed: "Gimnasio Principal", capacity: 25, allowOutsiders: true, startHour: "08:00", endHour: "09:00", ticketPriceMember: 7.00, ticketPriceGuest: 0.00, description: "Baila y tonifica al ritmo de música latina en esta clase energética." },
    { id: 16, name: "Torneo de ping pong", date: "2025-05-13", spaceUsed: "Sala de Juegos", capacity: 16, allowOutsiders: true, startHour: "15:00", endHour: "18:00", ticketPriceMember: 8.00, ticketPriceGuest: 0.00, description: "Competencia de ping pong con formato de eliminación directa." },
    { id: 17, name: "Sesión de meditación guiada", date: "2025-05-06", spaceUsed: "Sala Zen", capacity: 15, allowOutsiders: true, startHour: "07:00", endHour: "07:45", ticketPriceMember: 5.00, ticketPriceGuest: 0.00, description: "Relaja tu mente con ejercicios de meditación y respiración guiada." },
    { id: 18, name: "Clases de baile salsa", date: "2025-05-16", spaceUsed: "Pista Central", capacity: 20, allowOutsiders: false, startHour: "19:00", endHour: "21:00", ticketPriceMember: 12.00, ticketPriceGuest: 20.00, description: "Aprende los pasos básicos de salsa con instructores profesionales." },
    { id: 19, name: "Campamento fotográfico", date: "2025-05-17", spaceUsed: "Salón de Conferencias", capacity: 15, allowOutsiders: false, startHour: "08:00", endHour: "17:00", ticketPriceMember: 50.00, ticketPriceGuest: 70.00, description: "Jornada completa de teoría y práctica fotográfica en exteriores." },
    { id: 20, name: "Clínica de fútbol base", date: "2025-05-19", spaceUsed: "Cancha 2", capacity: 18, allowOutsiders: true, startHour: "10:00", endHour: "12:00", ticketPriceMember: 15.00, ticketPriceGuest: 0.00, description: "Entrenamiento técnico y táctico para jugadores juveniles." },
    { id: 21, name: "Obra de teatro infantil", date: "2025-05-21", spaceUsed: "Auditorio", capacity: 80, allowOutsiders: false, startHour: "11:00", endHour: "12:30", ticketPriceMember: 8.00, ticketPriceGuest: 12.00, description: "Espectáculo teatral con cuentos y música para los más pequeños." },
    { id: 22, name: "Clase de spinning", date: "2025-05-23", spaceUsed: "Sala Cycling", capacity: 12, allowOutsiders: true, startHour: "18:30", endHour: "19:15", ticketPriceMember: 9.00, ticketPriceGuest: 0.00, description: "Entrenamiento cardiovascular en bicicleta estática con música motivadora." }
];

//--------------------------data fin--------------------------

export default function DetalleEvent() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const eventoId = Number(id)
    const evento: EventItem | undefined = React.useMemo(
        () => eventos.find(e => e.id === eventoId),
        [eventoId]
    )

    const [isModalOpen, setModalOpen] = useState(false);
    const [toDelete, setToDelete] = useState<{ id: number; name: string } | null>(null);
    if (!evento) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-semibold">Evento no encontrado</h2>
                <Button variant="link" onClick={() => navigate(-1)}>
                    Volver atrás
                </Button>
            </div>
        )
    }

    // Se invoca cuando el usuario hace click en “Eliminar” en la tabla
    const handleRequestDelete = (id: number, name: string) => {
        setToDelete({ id, name });
        setModalOpen(true);
    };

    // Borrado real: llama a tu API, actualiza estado, etc.
    const handleConfirmDelete = async () => {
        if (toDelete == null) return;
        try {
            // await api.deleteParticipant(toDelete.id)
        } finally {
            setModalOpen(false);
            setToDelete(null);
        }
    };
    return (
        <div className="flex flex-col items-center justify-center gap-[35px] px-[34px] py-[57px] ">
            <div className="relative w-full max-w-[1343px]">
                <Button
                    onClick={() => navigate(-1)}
                    variant="ghost"
                    className="navigate-custom"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-normal text-base">Regresar</span>
                </Button>
            </div>

            <div className="relative w-full max-w-[1343px] text-center">
                <DashboardEventsSection />
            </div>

            <div className="relative w-full max-w-[1343px] text-center">
                <NavigationSection />
            </div>
            <div className="relative w-full max-w-[1343px] flex items-center justify-center text-center">
                <h1 className="font-bold text-5xl leading-[48px]">
                    {evento.name}
                </h1>

                {evento.allowOutsiders && (
                    <span className="ml-4 inline-block bg-[#318161] text-white text-2xl font-semibold px-3 py-1 rounded-full shadow-[0_0_5px_0px_rgba(0,0,0,0)] shadow-gray-500 ">
                        Solo socios
                    </span>
                )}
            </div>
            <main className="flex flex-wrap w-full max-w-[1339px] gap-10 p-[30px]  rounded-2xl overflow-hidden background-custom">
                <EventInfoSection evento={evento} onRequestDeleteParticipant={handleRequestDelete} />
            </main>
            <div className="relative w-full max-w-[1343px] text-center">
                <HelpAndSupportSection />
            </div>
            {/* --- Modal --- */}
            {isModalOpen && (
                <div
                    // Backdrop: clic fuera cierra modal
                    className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                    onClick={() => {
                        setModalOpen(false);
                        setToDelete(null);
                    }}
                >
                    {/* Evitamos que el click en el modal “burbujee” al backdrop */}
                    <div onClick={e => e.stopPropagation()}>
                        <ConfirmDeleteModal
                            name={toDelete?.name || ""}
                            onAccept={handleConfirmDelete}
                            onCancel={() => {
                                setModalOpen(false);
                                setToDelete(null);
                            }}
                        />
                    </div>
                </div>
            )}
        </div >

    );
}