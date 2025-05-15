import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import HelpAndSupportSection from "../../shared/components/HelpAndSupportSection";
import NavigationSection from "../components/NavigationSection";
import { useParams, useNavigate } from 'react-router-dom';
import DashboardEventsSection from "../components/DashboardEventsSection";
import EventInfoSection from "../components/EventInfoSection";
import { z } from "zod"
import * as React from "react"
import { useState } from "react";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal"
import { useQuery } from "@tanstack/react-query";
import { apiEvent } from "@/lib/api/apiEvent";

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
    urlImage: z.string()
})

type EventItem = z.infer<typeof schema>


//--------------------------data fin--------------------------
export type Evento = {
    id: number,
    name: string,
    date: string,
    startHour: string,
    endHour: string,
    spaceUsed: string,
    ticketPriceMember: number,
    ticketPriceGuest: number,
    capacity: number,
    urlImage: string,
    isActive: boolean,
    description: string,
    allowOutsiders: boolean,
    numberOfAssistants: number,
    reservationId: number,
    spaceName: string,
    spaceId: number
}

async function getEvent() {
    const res = await apiEvent.event.spaceInfo.$get()
    const data = await res.json();
    return data as Evento[];
}


// DataTable component


export default function DetalleEvent() {
    const { isPending, error, data: dataEvento } = useQuery({
        queryKey: ['get-Event-Space'],
        queryFn: getEvent,
    });

    const dataEvent = React.useMemo(() => {
        if (!Array.isArray(dataEvento)) return [];
        return dataEvento.map(evento => ({
            id: evento.id,
            nombre: evento.name,
            fecha: evento.date.split("T")[0],
            espacio: evento.spaceName,
            capacidad: evento.capacity,
            soloSocios: !evento.allowOutsiders,
            horaInicio: evento.startHour,
            horaFin: evento.endHour,
            precioSocio: evento.ticketPriceMember,
            precioExterno: evento.ticketPriceGuest,
            descripcion: evento.description,
            urlImage: evento.urlImage
        }));
    }, [dataEvento]);


    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const eventoId = Number(id)
    const evento: EventItem | undefined = React.useMemo(
        () => dataEvent.find(e => e.id === eventoId),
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
                    className="flex items-center gap-2 p-3 bg-[#e6f1ec] rounded-[10px] text-[#142e38]"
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
            <main className="flex flex-wrap w-full max-w-[1339px] gap-10 p-[30px] bg-[#f3f0ea] rounded-2xl overflow-hidden">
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