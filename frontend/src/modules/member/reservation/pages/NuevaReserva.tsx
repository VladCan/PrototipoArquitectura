import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ArrowLeftIcon, CalendarIcon, InfoIcon } from "lucide-react";
import React from "react";

export default function Desktop() {
    // Data for space options
    const spaceOptions = [
        { value: "estadio3-verde", label: "ESTADIO N°3 - ZONA VERDE" },
    ];

    // Data for time slots
    const timeSlots = [
        { id: 1, time: "10:00 - 12:00", selected: false },
        { id: 2, time: "12:00 - 14:00", selected: false },
        { id: 3, time: "16:00 - 18:00", selected: true },
        { id: 4, time: "20:00 - 22:00", selected: false },
    ];

    // Calendar data
    const [date, setDate] = React.useState<Date | undefined>(
        new Date(2025, 7, 17),
    );

    return (
        <div className="inline-flex flex-col items-start justify-center gap-[35px] px-[34px] py-[57px] relative bg-white">
            <Button
                variant="outline"
                className="flex items-center justify-center gap-2 p-3 bg-[#e6f1ec] rounded-[10px] h-auto"
            >
                <ArrowLeftIcon className="w-4 h-4" />
                <span className="font-['Poppins-Regular',Helvetica] font-normal text-[#142e38] text-base">
                    Regresar
                </span>
            </Button>

            <h1 className="font-['Poppins-Bold',Helvetica] font-bold text-black text-5xl text-center tracking-[0] leading-[48px] whitespace-nowrap">
                Nueva Reserva
            </h1>

            <div className="flex flex-col w-full max-w-[1339px] items-start gap-10 p-[30px] bg-[#f3f0ea] rounded-2xl overflow-hidden">
                {/* Space Selection Section */}
                <Card className="w-full bg-white rounded-2xl overflow-hidden">
                    <CardHeader className="px-[25px] py-2.5">
                        <CardTitle className="font-['Poppins-Bold',Helvetica] font-bold text-[#222222] text-2xl">
                            Selección de Espacio
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-[25px] pb-5">
                        <div className="flex gap-40">
                            <div className="flex flex-col w-full max-w-[646px] items-start gap-[19px]">
                                <label className="font-['Poppins-SemiBold',Helvetica] font-semibold text-[#222222] text-base">
                                    Categoría
                                </label>
                                <Select defaultValue="estadio3-verde">
                                    <SelectTrigger className="bg-[#efefef] border-[#cccccc] rounded-lg">
                                        <SelectValue placeholder="Seleccionar categoría" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {spaceOptions.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                <label className="font-['Poppins-SemiBold',Helvetica] font-semibold text-[#222222] text-base">
                                    Espacio
                                </label>
                                <Select defaultValue="estadio3-verde">
                                    <SelectTrigger className="bg-[#efefef] border-[#cccccc] rounded-lg">
                                        <SelectValue placeholder="Seleccionar espacio" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {spaceOptions.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                <div className="w-full h-[70px] flex justify-center items-center">
                                    <Button className="w-[280px] h-[41px] gap-2 bg-[#c1deb1] text-[#142e38] rounded-2xl h-auto">
                                        <InfoIcon className="w-4 h-4" />
                                        <span className="font-['Poppins-Regular',Helvetica] font-normal text-xl">
                                            Ver más información
                                        </span>
                                    </Button>
                                </div>
                            </div>

                            <div className="flex-col items-start">
                                <div className="w-[381px] h-[228px] bg-[#dedede] rounded-lg overflow-hidden flex items-center justify-center">
                                    <span className="font-['Poppins-Regular',Helvetica] font-normal text-[#222222] text-base">
                                        Preview
                                    </span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Space Information Section */}
                <Card className="w-full bg-[#318161] rounded-2xl overflow-hidden">
                    <CardHeader className="px-[25px] py-2.5">
                        <CardTitle className="font-['Poppins-Bold',Helvetica] font-bold text-[#f3f0ea] text-2xl">
                            Información de Espacio Elegido
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-[25px] pb-5">
                        <div className="flex gap-40">
                            <div className="flex flex-col w-full max-w-[586px] items-start gap-[19px]">
                                <label className="font-['Poppins-SemiBold',Helvetica] font-semibold text-[#f3f0ea] text-base">
                                    Capacidad
                                </label>
                                <Input
                                    className="w-full h-[35px] bg-[#efefef] border-[#cccccc] rounded-lg"
                                    defaultValue="20 Personas"
                                    readOnly
                                />

                                <label className="font-['Poppins-SemiBold',Helvetica] font-semibold text-[#f3f0ea] text-base">
                                    Costo
                                </label>
                                <Input
                                    className="w-full h-[35px] bg-[#efefef] border-[#cccccc] rounded-lg"
                                    defaultValue="S/.20.00 (VEINTE NUEVOS SOLES Y CERO CENTAVOS)"
                                    readOnly
                                />
                            </div>

                            <div className="flex flex-col items-start">
                                <label className="font-['Poppins-SemiBold',Helvetica] font-semibold text-[#f3f0ea] text-base">
                                    Descripción
                                </label>
                                <div className="w-[434px] h-[123px] bg-[#f3f0ea] rounded-lg overflow-hidden p-2">
                                    <div className="font-['Poppins-Regular',Helvetica] font-normal text-black text-[12.8px] leading-[15px]">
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

                {/* Date and Time Selection Section */}
                <div className="flex w-full items-center justify-center gap-[93px]">
                    {/* Date Selection */}
                    <Card className="bg-white rounded-2xl overflow-hidden">
                        <CardHeader>
                            <CardTitle className="font-['Poppins-Bold',Helvetica] font-bold text-[#222222] text-2xl">
                                Selección de Fecha
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pb-5">
                            <div className="w-[360px]">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="w-full justify-between border-[3px] border-[#318161] rounded-[4px] h-auto"
                                        >
                                            <div className="flex flex-col items-start">
                                                <span className="text-[#318161] text-xs absolute -top-3 bg-white px-1">
                                                    Date
                                                </span>
                                                <span className="font-m3-body-large text-[#1d1b20]">
                                                    {date ? date.toLocaleDateString() : "Select date"}
                                                </span>
                                            </div>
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
                                            className="rounded-md border-0"
                                            initialFocus
                                        />
                                        <div className="flex items-center justify-between p-3 border-t border-border">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-[#318161]"
                                            >
                                                Clear
                                            </Button>
                                            <div className="flex gap-2">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-[#318161]"
                                                >
                                                    Cancel
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="text-[#318161]"
                                                >
                                                    OK
                                                </Button>
                                            </div>
                                        </div>
                                    </PopoverContent>
                                </Popover>
                                <p className="text-xs text-muted-foreground px-4 mt-1">
                                    MM/DD/YYYY
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Time Selection */}
                    <Card className="bg-white rounded-2xl overflow-hidden">
                        <CardHeader>
                            <CardTitle className="font-['Poppins-Bold',Helvetica] font-bold text-[#222222] text-2xl">
                                Selección de Horario
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-2.5">
                            {timeSlots.map((slot) => (
                                <Button
                                    key={slot.id}
                                    variant="ghost"
                                    className={`w-full rounded-[20px] ${slot.selected
                                        ? "bg-[#318161] text-[#f3f0ea]"
                                        : "bg-white text-black"
                                        } h-auto`}
                                >
                                    <span className="font-['Poppins-Bold',Helvetica] font-bold text-2xl text-center">
                                        {slot.time}
                                    </span>
                                </Button>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Reservation Summary Section */}
                <Card className="w-full bg-[#318161] rounded-2xl overflow-hidden">
                    <CardHeader className="px-[25px] py-2.5">
                        <CardTitle className="font-['Poppins-Bold',Helvetica] font-bold text-[#f3f0ea] text-2xl">
                            Resumen de la Reserva
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-[25px] pb-5">
                        <div className="flex flex-col w-full">
                            <label className="font-['Poppins-SemiBold',Helvetica] font-semibold text-[#f3f0ea] text-base mb-2.5">
                                Descripción
                            </label>
                            <div className="w-full h-[123px] bg-[#f3f0ea] rounded-lg overflow-hidden p-2">
                                <div className="font-['Inter-Regular',Helvetica] font-normal text-black text-[12.8px] leading-[15px]">
                                    📍 Cancha 1<br />📅 26 abril, 18:00 - 19:30
                                    <br />💰 S/. 25.00
                                    <br />👤 A nombre de Juan Rodrigo Gutierrez
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Reserve Button */}
                <div className="w-full flex justify-center mt-3 mb-[-16.5px]">
                    <Button className="w-[349px] h-[46px] bg-[#142e38] rounded-lg h-auto">
                        <span className="font-['Poppins-Bold',Helvetica] font-bold text-white text-xl">
                            RESERVAR&nbsp;&nbsp;Y PAGAR
                        </span>
                    </Button>
                </div>
            </div>
        </div>
    );
}