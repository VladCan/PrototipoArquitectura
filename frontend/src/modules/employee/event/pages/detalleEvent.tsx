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
    nombre: z.string(),
    fecha: z.string(),
    espacio: z.string(),
    capacidad: z.number(),
    soloSocios: z.boolean(),
    horaInicio: z.string(),
    horaFin: z.string(),
    precioSocio: z.number(),
    precioExterno: z.number(),
    descripcion: z.string(),
})

type EventItem = z.infer<typeof schema>

const eventos: EventItem[] = [
    { id: 1, nombre: "Cine al aire libre: Spiderman 2", fecha: "2025-05-09", espacio: "Zona Picnic 1A", capacidad: 30, soloSocios: false, horaInicio: "18:30", horaFin: "21:00", precioSocio: 10.00, precioExterno: 15.00, descripcion: "Proyección al aire libre de la película 'Spiderman 2' bajo las estrellas, con palomitas incluidas." },
    { id: 2, nombre: "Torneo de tenis amateur", fecha: "2025-05-15", espacio: "Cancha Central", capacidad: 16, soloSocios: true, horaInicio: "09:00", horaFin: "17:00", precioSocio: 20.00, precioExterno: 0.00, descripcion: "Competencia amistosa de tenis para aficionados de todos los niveles." },
    { id: 3, nombre: "Clase de yoga matutina", fecha: "2025-05-12", espacio: "Sala Multiusos", capacidad: 20, soloSocios: true, horaInicio: "07:30", horaFin: "08:30", precioSocio: 5.00, precioExterno: 0.00, descripcion: "Sesión de yoga al amanecer para energizar el cuerpo y la mente." },
    { id: 4, nombre: "Taller de pintura al óleo", fecha: "2025-05-03", espacio: "Sala de Arte", capacidad: 12, soloSocios: false, horaInicio: "10:00", horaFin: "13:00", precioSocio: 25.00, precioExterno: 35.00, descripcion: "Aprende técnicas de pintura al óleo de la mano de un artista profesional." },
    { id: 5, nombre: "Clase de cocina vegana", fecha: "2025-05-04", espacio: "Cocina Didáctica", capacidad: 8, soloSocios: false, horaInicio: "16:00", horaFin: "18:30", precioSocio: 30.00, precioExterno: 45.00, descripcion: "Descubre recetas veganas saludables y deliciosas en este taller práctico." },
    { id: 6, nombre: "Concierto de jazz en terraza", fecha: "2025-05-10", espacio: "Terraza VIP", capacidad: 50, soloSocios: false, horaInicio: "20:00", horaFin: "22:30", precioSocio: 40.00, precioExterno: 60.00, descripcion: "Noche de jazz en vivo en nuestra terraza con vista panorámica." },
    { id: 7, nombre: "Clase de pilates nocturna", fecha: "2025-05-07", espacio: "Sala Fitness 2", capacidad: 15, soloSocios: true, horaInicio: "19:00", horaFin: "20:00", precioSocio: 8.00, precioExterno: 0.00, descripcion: "Clase de pilates para relajar cuerpo y mente al final del día." },
    { id: 8, nombre: "Partido amistoso de fútbol", fecha: "2025-05-18", espacio: "Cancha 7", capacidad: 22, soloSocios: true, horaInicio: "14:00", horaFin: "16:00", precioSocio: 10.00, precioExterno: 0.00, descripcion: "Encuentro amistoso de fútbol para socios de todas las edades." },
    { id: 9, nombre: "Maratón de lectura infantil", fecha: "2025-05-11", espacio: "Biblioteca", capacidad: 25, soloSocios: false, horaInicio: "09:30", horaFin: "12:30", precioSocio: 5.00, precioExterno: 8.00, descripcion: "Fomento de la lectura para niños con cuentos y narraciones en vivo." },
    { id: 10, nombre: "Clase de defensa personal", fecha: "2025-05-14", espacio: "Dojo", capacidad: 20, soloSocios: true, horaInicio: "18:00", horaFin: "19:30", precioSocio: 15.00, precioExterno: 0.00, descripcion: "Técnicas básicas de defensa personal para la vida diaria." },
    { id: 11, nombre: "Taller de fotografía urbana", fecha: "2025-05-05", espacio: "Sala Multimedia", capacidad: 10, soloSocios: false, horaInicio: "11:00", horaFin: "14:00", precioSocio: 20.00, precioExterno: 30.00, descripcion: "Explora técnicas de fotografía callejera con práctica en exteriores." },
    { id: 12, nombre: "Clases de surf indoor", fecha: "2025-05-20", espacio: "Piscina Olas", capacidad: 6, soloSocios: false, horaInicio: "15:00", horaFin: "16:00", precioSocio: 12.00, precioExterno: 18.00, descripcion: "Practica surf en olas generadas por nuestra piscina indoor." },
    { id: 13, nombre: "Exhibición de arte local", fecha: "2025-05-08", espacio: "Galería Principal", capacidad: 100, soloSocios: false, horaInicio: "17:00", horaFin: "20:00", precioSocio: 0.00, precioExterno: 5.00, descripcion: "Muestra de obras de artistas emergentes de la región." },
    { id: 14, nombre: "Competencia de ajedrez", fecha: "2025-05-22", espacio: "Sala de Juegos", capacidad: 32, soloSocios: true, horaInicio: "10:00", horaFin: "16:00", precioSocio: 5.00, precioExterno: 0.00, descripcion: "Torneo rápido de ajedrez para socios aficionados y expertos." },
    { id: 15, nombre: "Clase de zumba", fecha: "2025-05-02", espacio: "Gimnasio Principal", capacidad: 25, soloSocios: true, horaInicio: "08:00", horaFin: "09:00", precioSocio: 7.00, precioExterno: 0.00, descripcion: "Baila y tonifica al ritmo de música latina en esta clase energética." },
    { id: 16, nombre: "Torneo de ping pong", fecha: "2025-05-13", espacio: "Sala de Juegos", capacidad: 16, soloSocios: true, horaInicio: "15:00", horaFin: "18:00", precioSocio: 8.00, precioExterno: 0.00, descripcion: "Competencia de ping pong con formato de eliminación directa." },
    { id: 17, nombre: "Sesión de meditación guiada", fecha: "2025-05-06", espacio: "Sala Zen", capacidad: 15, soloSocios: true, horaInicio: "07:00", horaFin: "07:45", precioSocio: 5.00, precioExterno: 0.00, descripcion: "Relaja tu mente con ejercicios de meditación y respiración guiada." },
    { id: 18, nombre: "Clases de baile salsa", fecha: "2025-05-16", espacio: "Pista Central", capacidad: 20, soloSocios: false, horaInicio: "19:00", horaFin: "21:00", precioSocio: 12.00, precioExterno: 20.00, descripcion: "Aprende los pasos básicos de salsa con instructores profesionales." },
    { id: 19, nombre: "Campamento fotográfico", fecha: "2025-05-17", espacio: "Salón de Conferencias", capacidad: 15, soloSocios: false, horaInicio: "08:00", horaFin: "17:00", precioSocio: 50.00, precioExterno: 70.00, descripcion: "Jornada completa de teoría y práctica fotográfica en exteriores." },
    { id: 20, nombre: "Clínica de fútbol base", fecha: "2025-05-19", espacio: "Cancha 2", capacidad: 18, soloSocios: true, horaInicio: "10:00", horaFin: "12:00", precioSocio: 15.00, precioExterno: 0.00, descripcion: "Entrenamiento técnico y táctico para jugadores juveniles." },
    { id: 21, nombre: "Obra de teatro infantil", fecha: "2025-05-21", espacio: "Auditorio", capacidad: 80, soloSocios: false, horaInicio: "11:00", horaFin: "12:30", precioSocio: 8.00, precioExterno: 12.00, descripcion: "Espectáculo teatral con cuentos y música para los más pequeños." },
    { id: 22, nombre: "Clase de spinning", fecha: "2025-05-23", espacio: "Sala Cycling", capacidad: 12, soloSocios: true, horaInicio: "18:30", horaFin: "19:15", precioSocio: 9.00, precioExterno: 0.00, descripcion: "Entrenamiento cardiovascular en bicicleta estática con música motivadora." }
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
    const [toDelete, setToDelete] = useState<{ id: number; nombre: string } | null>(null);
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
    const handleRequestDelete = (id: number, nombre: string) => {
        setToDelete({ id, nombre });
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
            <div className="relative w-full max-w-[1343px] text-center">
                <h1 className="font-bold text-5xl  leading-[48px]">
                    {evento.nombre}
                </h1>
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
                            nombre={toDelete?.nombre || ""}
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