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

export default function Desktop() {
    // Data for categories
    const navigate = useNavigate();
    const categories = [{ id: 1, name: "Categoria 1" }];

    // Data for spaces
    const spaces = [{ id: 1, name: "ESTADIO N°3 - ZONA VERDE" }];

    // Data for time slots
    const timeSlots = [{ id: 1, time: "10:00 - 12:00", selected: false },
    { id: 2, time: "12:00 - 14:00", selected: false },
    { id: 3, time: "16:00 - 18:00", selected: true },
    { id: 4, time: "20:00 - 22:00", selected: false },];

    // Calendar data
    const [date, setDate] = React.useState<Date | undefined>(
        new Date(2025, 7, 17),
    );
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
                                    <Select defaultValue={categories[0].name}>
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
                                    <Select defaultValue={spaces[0].name}>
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
                                    <Button variant="ghost" className="h-auto w-[280px] gap-2 p-3 bg-[#c1deb1] text-[#142e38] rounded-2xl">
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
                                        defaultValue="20 Personas"
                                        readOnly
                                    />
                                </div>

                                <div>
                                    <label className="font-semibold text-white text-base mb-2 block">
                                        Costo
                                    </label>
                                    <Input
                                        className="w-full md:w-[544px] h-[35px] bg-[#efefef] text-black border-[#cccccc] rounded-lg"
                                        defaultValue="S/.20.00 (VEINTE NUEVOS SOLES Y CERO CENTAVOS)"
                                        readOnly
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col w-full md:w-[434px] gap-[19px]">
                                <div>
                                    <label className="font-semibold text-white text-base mb-2 block">
                                        Descripción
                                    </label>
                                    <div className="w-full h-[123px] bg-white rounded-lg p-2 text-black text-[12.8px] leading-[15px]">
                                        INDUMENTARIA:
                                        <br />1 PELOTA
                                        <br />
                                        10 CHALECOS DEPORTIVOS
                                        <br />2 ARCOS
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
                                        className="w-auto p-0 bg-[#f3f0ea]"
                                        align="start"
                                    >
                                        <Calendar
                                            mode="single"
                                            selected={date}
                                            onSelect={setDate}
                                            disabled={(d) => d < new Date()}
                                            className="rounded-md border-0"
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>

                        {/* Horario */}
                        <div className="flex flex-col">
                            <h3 className="font-bold text-[#222222] text-2xl mb-2">Horario</h3>
                            <div className="w-[260px]">
                                <Select defaultValue={timeSlots[0].time}>
                                    <SelectTrigger className="w-full h-[36px] flex items-center justify-between px-4 border-[#cccccc] rounded-lg">
                                        <SelectValue placeholder="Seleccionar horario" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {timeSlots.map((slot) => (
                                            <SelectItem key={slot.id} value={slot.time}>
                                                {slot.time}
                                            </SelectItem>
                                        ))}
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
                            <div className="w-full h-[123px] bg-white rounded-lg p-2 text-black text-[12.8px] leading-[15px]">
                                📍 Cancha 1<br />📅 26 abril, 18:00 - 19:30
                                <br />💰 S/. 25.00
                                <br />👤 A nombre de Juan Rodrigo Gutierrez
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Reserve Button */}
                <div className="w-full flex justify-center mt-4">
                    <Button variant="ghost" className="w-[349px] h-[46px] bg-[#142e38] text-white font-bold text-xl rounded-lg">
                        RESERVAR Y PAGAR
                    </Button>
                </div>
            </div>
        </div>
    );
}