import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ArrowLeft, ChevronDown, X } from "lucide-react";
import CancelReservationModal from '../components/CancelReservationModal'

const activeReservations = [
    {
        id: 1,
        title: "🍖 Parrilla Norte",
        date: "📅 Domingo 28 abril, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
    {
        id: 2,
        title: "🍖 Parrilla Norte",
        date: "📅 Domingo 28 abril, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
    {
        id: 3,
        title: "🏐 Cancha 3 - Fútbol",
        date: "📅 Domingo 28 abril, 13:00 - 16:00",
        location: "📍 Zona deportiva",
    }
];

const historyReservations = [
    {
        id: 4,
        title: "🍖 Parrilla Norte",
        date: "📅 Domingo 28 abril, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
    {
        id: 5,
        title: "🍖 Parrilla Norte",
        date: "📅 Domingo 21 abril, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
    {
        id: 6,
        title: "🍖 Parrilla Norte",
        date: "📅 Domingo 14 abril, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
    {
        id: 7,
        title: "🍖 Parrilla Norte",
        date: "📅 Domingo 7 abril, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
    {
        id: 8,
        title: "🍖 Parrilla Norte",
        date: "📅 Domingo 31 marzo, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
    {
        id: 9,
        title: "🍖 Parrilla Norte",
        date: "📅 Domingo 24 marzo, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
];

export default function SocioReservas() {
    const navigate = useNavigate();
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);

    // Estado para el modal
    const [modalOpen, setModalOpen] = useState(false)
    // (opcional) para saber qué reserva vamos a cancelar
    const [toCancelId, setToCancelId] = useState<number | null>(null)


    const handleConfirmCancel = () => {
        if (toCancelId !== null) {
            // Aquí llamas a tu servicio / API para cancelar:
            // await reservationsService.cancel(toCancelId)
            console.log('Cancelando reserva', toCancelId)
        }
        setModalOpen(false)
        setToCancelId(null)
    }

    // Handler cuando el usuario cierra el modal sin cancelar
    const handleKeep = () => {
        setModalOpen(false)
        setToCancelId(null)
    }
    return (
        <div className="flex flex-col items-start ">
            <div className="flex flex-col w-full">
                <div className="flex flex-wrap px-0 py-2.5 w-full">
                    {/* Left content section */}
                    <section className="flex flex-col w-full lg:w-[65%] items-start gap-6 px-10 py-0">
                        {/* Back button */}
                        <Button
                            onClick={() => navigate(-1)}
                            variant="ghost"
                            className="flex items-center gap-2 p-3 rounded-[10px] hover:bg-[#d5e6df] text-[#142e38]"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span className="font-normal text-base leading-4">Regresar</span>
                        </Button>

                        {/* Title */}
                        <h1 className="font-medium text-black text-4xl leading-9">
                            Reservas
                        </h1>

                        {/* Reservations container */}
                        <div className="flex flex-col w-full items-center gap-3 py-4">
                            {/* Active reservations */}
                            <div className="flex flex-wrap justify-center gap-2.5 w-full px-4 py-2.5">
                                {activeReservations.map((reservation) => (
                                    <Card
                                        key={reservation.id}
                                        className="w-[246px] h-[159px] bg-[#318161] rounded-lg overflow-hidden border-0 text-white"
                                    >
                                        <CardContent className="flex flex-col items-center justify-center gap-[15px] p-2.5 h-full">
                                            <p className="font-medium text-sm text-center leading-[14px] whitespace-nowrap mt-1">
                                                {reservation.title}
                                            </p>
                                            <p className="font-medium text-sm text-center leading-[14px] whitespace-nowrap">
                                                {reservation.date}
                                            </p>
                                            <p className="font-medium text-sm text-center leading-[14px] whitespace-nowrap">
                                                {reservation.location}
                                            </p>
                                            <div className="flex items-start gap-2.5">
                                                <Button className="h-[37px] bg-[#142e38] rounded-lg text-white hover:bg-[#1d3d4a]">
                                                    Ver
                                                </Button>
                                                <Button
                                                    className="h-[37px] bg-[#142e38] rounded-lg text-white hover:bg-[#1d3d4a] flex items-center gap-2"
                                                    onClick={() => {
                                                        setToCancelId(reservation.id)
                                                        setModalOpen(true)
                                                    }}
                                                >
                                                    Cancelar
                                                    <X className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>

                            {/* History section */}
                            <Collapsible
                                open={isHistoryOpen}
                                onOpenChange={setIsHistoryOpen}
                                className="w-full max-w-[783px] bg-[#d0dbd7] rounded-lg overflow-hidden p-2.5"
                            >
                                <CollapsibleTrigger asChild>
                                    <Button className="w-full h-[37px] bg-[#142e38] rounded-lg text-white hover:bg-[#1d3d4a] flex items-center justify-center gap-2">
                                        Mostrar Historial de Reservas
                                        <ChevronDown className="w-4 h-4" />
                                    </Button>
                                </CollapsibleTrigger>
                                <CollapsibleContent className="mt-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-
4 gap-2.5">
                                        {historyReservations.map((reservation) => (
                                            <Card
                                                key={reservation.id}
                                                className="w-full h-[159px] bg-[#f3f0ea] rounded-lg overflow-hidden border-0"
                                            >
                                                <CardContent className="flex flex-col items-center justify-center gap-[15px] p-2.5 h-full">
                                                    <p className="font-medium text-black text-sm text-center leading-[14px] whitespace-nowrap mt-1">
                                                        {reservation.title}
                                                    </p>
                                                    <p className="font-medium text-[#1e1e1e] text-sm text-center leading-[14px]">
                                                        {reservation.date}
                                                    </p>
                                                    <p className="font-medium text-[#1e1e1e] text-sm text-center leading-[14px] whitespace-nowrap">
                                                        {reservation.location}
                                                    </p>
                                                    <Button className="h-[37px] w-[77px] bg-[#142e38] rounded-lg text-white hover:bg-[#1d3d4a]">
                                                        Ver
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </CollapsibleContent>
                            </Collapsible>

                            {/* New reservation button */}
                            <Button className="w-[388px] h-[57px] bg-[#c1deb1] text-[#142e38] text-xl font-medium rounded-lg hover:bg-[#b1d19f]"
                                onClick={() => navigate("/reservas/nueva")}
                            >
                                REALIZAR NUEVA RESERVA
                            </Button>

                        </div>
                    </section>

                    {/* Preview section */}
                    <section className="flex flex-col w-full lg:w-[35%] items-start gap-2.5 px-6 py-16">
                        <div className="relative w-full h-[395px] rounded-lg overflow-hidden flex items-center justify-center">
                            <p className="font-normal text-black text-base leading-4">
                                Preview
                            </p>
                        </div>
                    </section>
                    {/* --- Modal --- */}
                    {modalOpen && (
                        <div
                            // Backdrop: clic fuera cierra modal
                            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                            onClick={handleKeep}
                        >
                            {/* Evitamos que el click en el modal “burbujee” al backdrop */}
                            <div onClick={e => e.stopPropagation()}>
                                <CancelReservationModal
                                    onAccept={handleConfirmCancel}
                                    onCancel={handleKeep}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>

    );
}
