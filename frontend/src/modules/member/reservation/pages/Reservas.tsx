import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ArrowLeft, ChevronDown, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import CancelReservationModal from '../components/CancelReservationModal'
import InfoEspacioReservModal from '../components/InfoEspacioReservModal'
import { useQuery } from "@tanstack/react-query";
import { apiReservationInscription } from "@/lib/api/apiReservationInscription";

// Define data structures for reservations
const activeReservations = [
    {
        id: 1,
        title: "🍖 Parrilla Norte",
        date: "📅 Domingo 28 abril, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
    {
        id: 2,
        title: "🏐 Cancha 4 - Fútbol",
        date: "📅 Domingo 28 abril, 13:00 - 16:00",
        location: "📍 Zona deportiva",
    },
    {
        id: 3,
        title: "🏐 Cancha 3 - Fútbol",
        date: "📅 Domingo 28 abril, 13:00 - 16:00",
        location: "📍 Zona deportiva",
    },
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
        date: "📅 Domingo 14 abril, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
    {
        id: 8,
        title: "🍖 Parrilla Norte",
        date: "📅 Domingo 14 abril, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
    {
        id: 9,
        title: "🍖 Parrilla Norte",
        date: "📅 Domingo 14 abril, 12:00 - 15:00",
        location: "📍 Zona recreativa",
    },
];

export type ReservationInscription = {
    reservationInscriptionId: number,
    isCancelled: boolean,
    reservationId: number,
    reservationTitle: string,
    reservationDate: string,
    reservationLocation: string,
    spaceId: number,
    spaceName: string,
    spaceType: string,
    capacity: number,
    costPerHour: string,
    startHour: string,
    endHour: string,
    description: string,
}

export type ReservaInformacionBasica = {
    id: number,
    title: string,
    date: string,
    location: string,
    capacity: number,
    constPerHour: string,
    description: string
}



async function getReservationInscription(id: string) {
    const res = await apiReservationInscription.reservationInscription[":id"].$get({ param: { id } });
    if (!res.ok) {
        throw new Error("server error")
    }
    const data = await res.json();
    return data as ReservationInscription[];
}

export default function Desktop() {
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const formatDateRange = (startDate: string, endDate: string) => {
        // Crear objetos Date
        const start = new Date(startDate);
        const end = new Date(endDate);

        const meses = [
            "enero", "febrero", "marzo", "abril", "mayo", "junio",
            "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
        ];
        // Ajustar las fechas sumando 5 horas
        start.setHours(start.getHours() + 5);
        end.setHours(end.getHours() + 5);
        const diaStart = start.getDate();
        const mesStart = meses[start.getMonth()];
        const anoStart = start.getFullYear();

        const horaStart = start.getHours().toString().padStart(2, '0');
        const minutoStart = start.getMinutes().toString().padStart(2, '0');

        const horaEnd = end.getHours().toString().padStart(2, '0');
        const minutoEnd = end.getMinutes().toString().padStart(2, '0');

        return `${diaStart} ${mesStart} de ${anoStart}, ${horaStart}:${minutoStart} - ${horaEnd}:${minutoEnd}`;
    };


    const [reservasActuales, setReservasActuales] = useState<ReservaInformacionBasica[]>([]);
    const [reservasPasadas, setReservasPasadas] = useState<ReservaInformacionBasica[]>([]);

    const { data } = useQuery({
        queryKey: ['get-reservation-inscription'],
        queryFn: () => getReservationInscription('2') // AQUI VA EL USER_ID
    });

    console.log(data);
    useEffect(() => {

        const token = localStorage.getItem('token')
        if (!token) {
            setError('No se encontró el token')
            setLoading(false)
            return
        }
        setLoading(false)
    }, [])

    function getStartEndTime(date: Date, timeRange: string): { startHour: string, endHour: string } {
        const [startStr, endStr] = timeRange.split(" - ");
        const [startHour, startMinute] = startStr.split(":").map(Number);
        const [endHour, endMinute] = endStr.split(":").map(Number);

        const start = new Date(date);
        start.setUTCHours(startHour, startMinute, 0, 0);

        const end = new Date(date);
        end.setUTCHours(endHour, endMinute, 0, 0);

        return {
            startHour: start.toISOString(),
            endHour: end.toISOString(),
        };
    }
    const [selectedReservation, setSelectedReservation] = useState<ReservaInformacionBasica | null>(null);

    useEffect(() => {
        if (!data) return
        const actuales: ReservaInformacionBasica[] = [];
        const pasadas: ReservaInformacionBasica[] = [];
        let i = 1;
        data.forEach((reserva) => {
            const reservaInfo: ReservaInformacionBasica = {
                id: i++,
                title: reserva.spaceName,
                date: formatDateRange(reserva.startHour, reserva.endHour),
                location: reserva.reservationLocation,
                capacity: reserva.capacity,
                constPerHour: reserva.costPerHour,
                description: reserva.description
            };

            // Comparar fecha (cuando tengas la real)
            const fechaActual = "2025-06-17T10:00:00.000Z";
            const esPasada = (fechaActual > reserva.reservationDate); // lógicamente reemplaza esto

            if (esPasada) {
                pasadas.push(reservaInfo);
            } else {
                actuales.push(reservaInfo);
            }
        });

        setReservasActuales(actuales);
        setReservasPasadas(pasadas);
    }, [data])

    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const navigate = useNavigate();

    // Estado para el modal
    const [modalOpen, setModalOpen] = useState(false)
    // (opcional) para saber qué reserva vamos a cancelar
    const [toCancelId, setToCancelId] = useState<number | null>(null)


    const [infoOpen, setInfoOpen] = useState(false);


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


    // Handlers
    const openInfo = (reservation: ReservaInformacionBasica) => {
        setSelectedReservation(reservation);
        setInfoOpen(true);
    };
    const closeInfo = () => {
        setInfoOpen(false);
    };

    if (loading) return <p className="p-4">Cargando reservas...</p>
    if (error) return <p className="p-4 text-red-500">Error: {error}</p>

    return (
        <div className="flex flex-col items-center justify-center gap-[35px] px-[34px] py-[57px] bg-white">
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

            <div className="relative w-full max-w-[1343px]">
                <h1 className="font-bold text-5xl  leading-[48px]">
                    Reservas
                </h1>
            </div>

            <main className="flex flex-wrap w-full max-w-[1339px] gap-10 p-[30px] bg-[#f3f0ea] rounded-2xl overflow-hidden">
                <div className="flex flex-col items-center gap-2.5 flex-1">
                    {/* Active Reservations */}
                    <div className="flex flex-wrap justify-center gap-[10px] w-full px-[30px] py-2.5">
                        {reservasActuales.map((reservation) => (
                            <Card
                                key={reservation.id}
                                className="w-[246px] h-[159px] bg-[#318161] rounded-lg overflow-hidden border-0 shadow-none"
                            >
                                <CardContent className="flex flex-col items-center justify-center gap-[9px] p-2.5 h-full">
                                    <p className=" font-medium text-white text-sm text-center">
                                        {reservation.title}
                                    </p>
                                    <p className=" font-medium text-white text-sm text-center">
                                        {reservation.date}
                                    </p>
                                    <p className=" font-medium text-white text-sm text-center">
                                        {reservation.location}
                                    </p>
                                    <div className="flex items-start gap-2.5">
                                        <Button className="h-[37px] bg-[#142e38] rounded-lg hover:bg-[#0d1e24] " onClick={() => openInfo(reservation)}>
                                            <span className=" font-medium text-white text-base" >
                                                Ver
                                            </span>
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

                    {/* Reservation History */}
                    <Collapsible
                        open={isHistoryOpen}
                        onOpenChange={setIsHistoryOpen}
                        className="w-full max-w-[783px] bg-[#d0dbd7] rounded-lg overflow-hidden"
                    >
                        <CollapsibleTrigger asChild>
                            <Button className="w-full h-[37px] bg-[#142e38] rounded-lg hover:bg-[#0d1e24] flex items-center justify-center gap-2">
                                <span className=" font-medium text-white text-base">
                                    Mostrar Historial de Reservas
                                </span>
                                <ChevronDown className="w-4 h-4" />
                            </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="p-2.5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-[17px]">
                                {reservasPasadas.map((reservation) => (
                                    <Card
                                        key={reservation.id}
                                        className="w-full max-w-[246px] h-[159px] bg-white rounded-lg overflow-hidden border-0 shadow-none"
                                    >
                                        <CardContent className="flex flex-col items-center justify-center gap-[9px] p-2.5 h-full">
                                            <p className=" font-medium text-black text-sm text-center">
                                                {reservation.title}
                                            </p>
                                            <p className="font-medium text-[#1e1e1e] text-sm text-center">
                                                {reservation.date}
                                            </p>
                                            <p className=" font-medium text-[#1e1e1e] text-sm text-center">
                                                {reservation.location}
                                            </p>
                                            <Button className="w-[77px] h-[37px] bg-[#142e38] rounded-lg hover:bg-[#0d1e24]" onClick={() => openInfo(reservation)} >
                                                <span className=" font-medium text-white text-base">
                                                    Ver
                                                </span>
                                            </Button>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </CollapsibleContent>
                    </Collapsible>

                    {/* New Reservation Button  Button variant="ghost" className="w-[349px] h-[46px] bg-[#142e38] text-white font-bold text-xl rounded-lg"*/}
                    <Button className="w-[349px] h-[57px] bg-[#c1deb1] text-[#142e38] text-xl font-bold rounded-lg hover:bg-[#b1d19f]"
                        onClick={() => navigate("/reservas/nueva")}
                    >
                        REALIZAR NUEVA RESERVA
                    </Button>
                </div>

                {/* Image Section */}
                <div className="w-[401px] h-[306px] flex items-center justify-center">
                    <img
                        className="w-full md:w-[507px] h-[225px] object-cover rounded-lg"
                        alt="Imagen referencial"
                        src="\images\espacios\espacio2.jpg"
                    />
                </div>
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
                {infoOpen && selectedReservation && (
                    <div
                        className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                        onClick={closeInfo}
                    >
                        <div onClick={e => e.stopPropagation()}>
                            <InfoEspacioReservModal
                                reserva={selectedReservation}
                                onClose={closeInfo}
                            />
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}