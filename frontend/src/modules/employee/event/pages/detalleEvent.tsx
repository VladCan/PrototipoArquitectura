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
import { useQuery } from "@tanstack/react-query";
import { apiEvent } from "@/lib/api/apiEvent";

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
            name: evento.name,
            date: evento.date.split("T")[0],
            spaceUsed: evento.spaceName,
            capacity: evento.capacity,
            allowOutsiders: !evento.allowOutsiders,
            startHour: evento.startHour,
            endHour: evento.endHour,
            ticketPriceMember: evento.ticketPriceMember,
            ticketPriceGuest: evento.ticketPriceGuest,
            description: evento.description,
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

                {!evento.allowOutsiders && (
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