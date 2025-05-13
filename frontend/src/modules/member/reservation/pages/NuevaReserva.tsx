import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { useNavigate } from 'react-router-dom';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Info, CalendarIcon } from "lucide-react";
import React from "react";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import FormularioCompra from "../components/FormularioCompra";
import CompletedModal from "../components/ConfirmacionCompra";
import InfoEspacioModal from "../components/InfoEspacioModal";
import CancelPreReservaationModal from "../components/CancelPreReservaationModal";
import { es } from "date-fns/locale";
import { useQuery } from "@tanstack/react-query";
import { apiSpace } from "../../../../lib/api/apiSpace"
import { apiSpaceDayTimeSlotForMember } from "@/lib/api/apiSpaceDayTimeSlotForMember";
import { useEffect } from "react";
import { useForm } from '@tanstack/react-form'
import { reservation } from "@server/src/db/schema/Reservation";

export type Space = {
    id: number;
    name: string;
    description: string;
    reference: string;
    capacity: number;
    urlImage: string;
    costPerHour: string;
    canBeReserved: boolean;
    isAvailable: boolean;
    type: 'LEISURE' | 'SPORTS';
};

export type Reservation = {
    name: string;
    date: string;
    startHour: string;
    endHour: string;
    capacity: number;
    allowOutsiders: boolean;
    description: string;
    spaceId: number;
};


export type SpaceDayTimeSlotForMember = {
    day: string,
    startHour: string,
    endHour: string,
    spaceUsed: number,
}

async function getSpaceByType(type: 'LEISURE' | 'SPORTS') {
    const res = await apiSpace.space.type[":type"].$get({ param: { type } });
    const data = await res.json();
    return data as Space[];
}


async function getTimeSlotById(id: string) {
    const res = await apiSpaceDayTimeSlotForMember.spaceDayTimeSlotForMember[":id"].$get({ param: { id } });
    const data = await res.json();
    return data as SpaceDayTimeSlotForMember[];
}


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



export default function Desktop() {


    const [selectedCategory, setSelectedCategory] = useState<'LEISURE' | 'SPORTS'>('LEISURE');
    const [spaces, setSpaces] = useState<Space[]>([]);
    const [allTimeSlot, setAllTimeSlot] = useState<SpaceDayTimeSlotForMember[]>([])
    const [selectedSpace, setSelectedSpace] = useState<Space | undefined>(undefined);
    const [selectedTime, setSelectedTime] = useState<string>("");
    const [selectedReservation, setSelectedReservation] = useState<Reservation | undefined>(undefined);

    const { isPending, error, data } = useQuery({
        queryKey: ['get-space-type', selectedCategory],
        queryFn: () => getSpaceByType(selectedCategory),
        enabled: !!selectedCategory,
    });


    const { isPending: isPendingTimeSlot, error: errorTimeSlot, data: dataTimeSlot } = useQuery({
        queryKey: ['get-time-slot', selectedSpace?.id],
        queryFn: () => getTimeSlotById(selectedSpace!.id.toString()),
        enabled: !!selectedSpace?.id,
    });

    if (error) return 'error server' + error.message
    if (errorTimeSlot) return 'error server' + errorTimeSlot.message

    useEffect(() => {
        if (data && data.length > 0) {
            setSpaces(data);
            setSelectedSpace(data[0]); // Establece el primer espacio completo
        } else {
            setSpaces([]);
            setSelectedSpace(undefined); // Limpiar si no hay espacios
        }
    }, [data]);



    const handleSpaceChange = (name: string) => {
        const space = spaces.find((s) => s.name === name);
        setSelectedSpace(space);  // Esto establece el objeto completo Space
    };

    // Data for categories
    const categories = [{ id: 1, name: "SPORTS" }, { id: 2, name: "LEISURE" }];

    // Data for time slots
    let timeSlots = [{ id: 1, time: "10:00 - 12:00", selected: false },
    { id: 2, time: "12:00 - 14:00", selected: false },
    { id: 3, time: "16:00 - 18:00", selected: true },
    { id: 4, time: "20:00 - 22:00", selected: false },];

    // Calendario data
    const [date, setDate] = React.useState<Date | undefined>(
        new Date(2025, 7, 17),
    );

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


    // Informacion data
    const nombreEspacio = selectedSpace?.name;
    const capacidad = selectedSpace?.capacity;
    const costo = selectedSpace?.costPerHour;
    const descripcion = selectedSpace?.description
    const resumen = '📍 ' + nombreEspacio + '\n📅 ' + (date && selectedTime ? formatDateRange(getStartEndTime(date, selectedTime).startHour, getStartEndTime(date, selectedTime).endHour) : '...') + '\n💰 S/.' + (costo ? (parseFloat(costo) * 2).toString() : 0) + '\n👤 A nombre de Juan Rodrigo Gutierrez';
    const isoDate = React.useMemo(() => {
        return date ? date.toISOString().split("T")[0] + "T00:00:00.000Z" : undefined;
    }, [date]);

    useEffect(() => {
        if (date && selectedTime && selectedSpace) {
            const { startHour, endHour } = getStartEndTime(date, selectedTime);
            const reservation: Reservation = {
                name: selectedSpace.name,
                date: isoDate!,
                startHour: startHour,
                endHour: endHour,
                capacity: selectedSpace.capacity,
                allowOutsiders: true,
                description: selectedSpace.description,
                spaceId: selectedSpace.id,
            };
            setSelectedReservation(reservation);
        } else {
            setSelectedReservation(undefined);
        }
    }, [date, selectedTime, selectedSpace]);

    useEffect(() => {
        if (dataTimeSlot && dataTimeSlot.length > 0) {
            setAllTimeSlot(dataTimeSlot);
        } else {
            setAllTimeSlot([]);
        }
    }, [dataTimeSlot]);

    const selectedDate = new Date(isoDate!).toISOString().split("T")[0]; // "2025-05-16"
    const buildSlotIsoRange = (time: string, dateStr: string) => {
        const [start, end] = time.split(" - ");
        const startIso = `${dateStr}T${start}:00.000Z`;
        const endIso = `${dateStr}T${end}:00.000Z`;
        return { startIso, endIso };
    };

    // Verifica si el slot está reservado comparando los ISO directamente
    const isSlotReserved = (timeSlotTime: string, reservedSlots: SpaceDayTimeSlotForMember[], dateStr: string) => {
        const { startIso, endIso } = buildSlotIsoRange(timeSlotTime, dateStr);
        return reservedSlots.some(res => res.startHour === startIso && res.endHour === endIso);
    };

    // Filtramos los disponibles
    const availableTimeSlots = timeSlots.filter(slot => !isSlotReserved(slot.time, allTimeSlot, selectedDate));
    const navigate = useNavigate();
    const [showFormModal, setShowFormModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);

    const openForm = () => setShowFormModal(true);
    const openPreCancel = () => setShowCancelModal(true);

    const [infoOpen, setInfoOpen] = useState(false);

    const closeForm = () => {
        setShowFormModal(false);
    };

    const handlePurchase = () => {
        closeForm();
        setShowSuccessModal(true);
    };

    const handleCancelForm = () => {
        closeForm();
    };

    const closeSuccess = () => {
        setShowSuccessModal(false);
        navigate("/reservas");
    };

    // Handlers
    const openInfo = () => {
        setInfoOpen(true);
    };

    const closeInfo = () => {
        setInfoOpen(false);
    };

    const cancelPreCancel = () => {
        setShowCancelModal(false);
    };

    const acceptPreCancel = () => {
        setShowCancelModal(false);
        navigate(-1);
    };


    return (
        <div className="flex flex-col items-center justify-center gap-[35px] px-[34px] py-[57px] bg-white">

            <div className="relative w-full max-w-[1343px]">
                <Button

                    onClick={openPreCancel}
                    variant="ghost"
                    className="flex items-center gap-2 p-3 bg-[#e6f1ec] rounded-[10px] text-[#142e38]"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-normal text-base">Regresar</span>
                </Button>
            </div>

            <div className="relative w-full max-w-[1343px]">
                <h1 className="font-bold text-5xl leading-[48px]">
                    Nueva Reserva
                </h1>
            </div>

            <div className="flex flex-col w-full max-w-[1339px] items-center justify-center gap-10 p-[30px] bg-[#f3f0ea] rounded-2xl">
                {/* Space Selection Card */}
                <Card className="w-full bg-white rounded-2xl overflow-hidden">
                    <CardHeader className="pb-0">
                        <CardTitle className="text-2xl font-bold text-[#222222]">
                            Selección de Espacio
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-[166px]">
                            <div className="flex flex-col w-full md:w-[508px] gap-[19px]">
                                <div>
                                    <label className="font-semibold text-[#222222] text-base mb-2 block">
                                        Categoría
                                    </label>
                                    <Select
                                        value={selectedCategory}
                                        onValueChange={(value) => setSelectedCategory(value as 'LEISURE' | 'SPORTS')}
                                    >
                                        <SelectTrigger className="w-full md:w-[453px] bg-white border-[#cccccc] rounded-lg">
                                            <SelectValue placeholder="Seleccionar categoría" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((category) => (
                                                <SelectItem key={category.id} value={category.name}>
                                                    {category.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div>
                                    <label className="font-semibold text-[#222222] text-base mb-2 block">
                                        Espacio
                                    </label>
                                    <Select value={selectedSpace?.name} onValueChange={handleSpaceChange}>
                                        <SelectTrigger className="w-full md:w-[453px] bg-white border-[#cccccc] rounded-lg">
                                            <SelectValue placeholder="Seleccionar espacio" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {spaces.map((space) => (
                                                <SelectItem key={space.id} value={space.name}>
                                                    {space.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>


                                <div className="flex justify-center mt-4">
                                    <Button variant="ghost" className="h-auto w-[280px] gap-2 p-3 bg-[#c1deb1] text-[#142e38] rounded-2xl" onClick={() => openInfo()}>
                                        <Info className="w-4 h-4" />
                                        <span className="font-bold text-xl">
                                            Ver más información
                                        </span>
                                    </Button>
                                </div>
                            </div>

                            <div className="mt-4 md:mt-0">
                                <img
                                    className="w-full md:w-[507px] h-[225px] object-cover rounded-lg"
                                    alt="Imagen referencial"
                                    src="\images\espacios\espacio1.jpg"
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Space Information Card */}
                <Card className="w-full bg-[#318161] rounded-2xl overflow-hidden text-white">
                    <CardHeader className="pb-0">
                        <CardTitle className="text-2xl font-bold text-white">
                            Información de Espacio Elegido
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-10">
                            <div className="flex flex-col w-full md:w-[586px] gap-[19px]">
                                <div>
                                    <label className="font-semibold text-white text-base mb-2 block">
                                        Capacidad
                                    </label>
                                    <Input
                                        className="w-full md:w-[544px] h-[35px] bg-[#efefef] text-black border-[#cccccc] rounded-lg"
                                        value={capacidad}
                                        readOnly
                                    />
                                </div>

                                <div>
                                    <label className="font-semibold text-white text-base mb-2 block">
                                        Costo por hora
                                    </label>
                                    <Input
                                        className="w-full md:w-[544px] h-[35px] bg-[#efefef] text-black border-[#cccccc] rounded-lg"
                                        value={costo}
                                        readOnly
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col w-full md:w-[434px] gap-[19px]">
                                <div>
                                    <label className="font-semibold text-white text-base mb-2 block">
                                        Descripción
                                    </label>
                                    <div className="p-4">
                                        <Textarea
                                            value={descripcion}
                                            readOnly
                                            className="w-full h-[123px] bg-[#efefef] rounded-lg p-2 text-[12.8px]  text-black leading-[15px] border border-[#cccccc] resize-none overflow-auto"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Date and Time Card */}
                <Card className="w-full max-w-[654px] bg-white rounded-2xl overflow-hidden">
                    <CardContent className="flex flex-col md:flex-row items-center justify-center gap-10 p-6">
                        {/* Fecha */}
                        <div className="flex flex-col ">
                            <h3 className="font-bold text-[#222222] text-2xl mb-2">Fecha</h3>
                            <div className="w-[260px]">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="w-full h-[36px] flex items-center justify-between px-4 border-[#cccccc] rounded-lg"
                                        >
                                            <span className="font-m3-body-large text-[#1d1b20]">
                                                {date ? date.toLocaleDateString() : "Selecciona una fecha"}
                                            </span>
                                            <CalendarIcon className="h-6 w-6 opacity-50" />
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent
                                        className="w-auto p-0 bg-white"
                                        align="start"
                                    >
                                        <Calendar
                                            mode="single"
                                            selected={date}
                                            onSelect={(selectedDate) => {
                                                if (!selectedDate) return;
                                                setDate(selectedDate);
                                            }}
                                            locale={es}
                                            disabled={(d) => d < new Date()}
                                            className="rounded-md border-0"
                                        />

                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>

                        {/* Horario */}
                        <div className="flex flex-col">
                            <h3 className="font-bold text-[#222222] text-2xl mb-2">Horario</h3>
                            <div className="w-[260px]">
                                <Select
                                    value={selectedTime}
                                    onValueChange={setSelectedTime}
                                    disabled={availableTimeSlots.length === 0}
                                >
                                    <SelectTrigger className="w-full h-[36px] flex items-center justify-between px-4 border-[#cccccc] rounded-lg">
                                        <SelectValue
                                            placeholder={
                                                availableTimeSlots.length === 0
                                                    ? "No hay horarios disponibles"
                                                    : "Seleccionar horario"
                                            }
                                        />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {availableTimeSlots.length > 0 ? (
                                            availableTimeSlots.map((slot) => (
                                                <SelectItem key={slot.id} value={slot.time}>
                                                    {slot.time}
                                                </SelectItem>
                                            ))
                                        ) : (
                                            <SelectItem value="no-disponible" disabled>
                                                No hay horarios disponibles
                                            </SelectItem>
                                        )}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                    </CardContent>
                </Card>

                {/* Reservation Summary Card */}
                <Card className="w-full bg-[#318161] rounded-2xl overflow-hidden text-white">
                    <CardHeader className="pb-0">
                        <CardTitle className="text-2xl font-bold text-white">
                            Resumen de la Reserva
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div>
                            <label className="font-semibold text-white text-base mb-2 block">
                                Descripción
                            </label>
                            <div className="p-4">
                                <Textarea
                                    value={availableTimeSlots.length === 0 ? "No hay horarios disponibles" : resumen}
                                    readOnly
                                    className="w-full h-[123px] bg-[#efefef] rounded-lg p-2 text-[12.8px]  text-black leading-[15px] border border-[#cccccc] resize-none overflow-auto"
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="w-full flex justify-center mt-4 gap-30">
                    <Button
                        variant="ghost"
                        className="w-[349px] h-[46px] bg-[#318161]  text-white font-bold text-xl rounded-lg"
                        onClick={openForm}
                        disabled={availableTimeSlots.length === 0}
                    >
                        RESERVAR Y PAGAR
                    </Button>
                </div>

                {/* --- Modal --- */}
                {showFormModal && selectedReservation && selectedSpace && (
                    <div
                        className="fixed inset-0 bg-black/40 z-50 overflow-y-auto flex justify-center items-start py-10"
                        onClick={closeForm}
                    >
                        <div onClick={e => e.stopPropagation()}>
                            <FormularioCompra
                                spaceValue={selectedSpace}
                                reservationValue={selectedReservation}
                                onPurchase={handlePurchase}
                                onCancel={handleCancelForm}
                            />
                        </div>
                    </div>
                )}
                {showSuccessModal && selectedReservation && (
                    <div
                        className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                        onClick={closeSuccess}
                    >
                        <div onClick={e => e.stopPropagation()}>
                            <CompletedModal
                                reservationValue={selectedReservation}
                                onClose={closeSuccess} />
                        </div>
                    </div>
                )}
                {infoOpen && selectedSpace && (
                    <div
                        className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                        onClick={closeInfo}
                    >
                        <div onClick={e => e.stopPropagation()}>
                            <InfoEspacioModal
                                spaceValue={selectedSpace}
                                onClose={closeInfo}
                            />
                        </div>
                    </div>
                )}
                {showCancelModal && (
                    <div
                        className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                        onClick={cancelPreCancel}
                    >
                        <div onClick={e => e.stopPropagation()}>
                            <CancelPreReservaationModal
                                onCancel={acceptPreCancel}
                                onAccept={cancelPreCancel}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div >
    );
}