import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CalendarIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Calendar } from "@/components/ui/calendar"
import React, { useRef, useState } from "react";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
export default function EventFormSection() {
    // Form field data
    const [date, setDate] = React.useState<Date>()
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        // crear un URL temporal para preview
        const url = URL.createObjectURL(file);
        setImageSrc(url);
    };

    const triggerFileSelect = () => {
        fileInputRef.current?.click();
    };
    return (
        // flex flex-col items-center gap-2.5 flex-1
        <div className=" flex flex-col lg:flex-row gap-8 ">
            {/* Image upload section */}
            <CardContent className="flex flex-col items-center justify-center gap-2.5 p-2.5 md:w-1/2">
                {/* Preview */}
                <AspectRatio ratio={16 / 9} className="w-full bg-muted rounded-lg overflow-hidden">
                    <img
                        src={imageSrc ?? "/images/eventpage/preview.jpg"}
                        alt="Event image"
                        className="h-full w-full object-cover"
                    />
                </AspectRatio>

                {/* Botón que abre el file picker */}
                <Button
                    variant="outline"
                    className="w-[242px] h-[43px] bg-[#aaaaaa] text-white font-bold rounded-lg border border-solid hover:bg-[#999999]"
                    onClick={triggerFileSelect}
                >
                    Adjuntar Imagen
                </Button>

                {/* Input oculto */}
                <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                />
            </CardContent>
            {/* Form fields section */}
            <CardContent className="flex flex-wrap gap-5 p-2.5 md:w-1/2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name and Date fields */}
                    <div className="space-y-2 ">
                        <Label
                            htmlFor="nombre"
                            className="font-normal text-[#142e38] text-base"
                        >
                            Nombre
                        </Label>
                        <Input
                            id="nombre"
                            placeholder="Nombre"
                            className="h-10 bg-white rounded-lg border-[#cccccc]"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label
                            htmlFor="fecha"
                            className="font-normal text-[#142e38] text-base"
                        >
                            Fecha
                        </Label>
                        <div className="relative">
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        id="fecha"
                                        variant="outline"
                                        className={cn(
                                            "h-10 w-full bg-white rounded-lg border-[#cccccc] pr-10 justify-start text-left font-normal",
                                            !date && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {date
                                            ? format(date, "dd-MM-yyyy")
                                            : <span>dd-mm-yyyy</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={date}
                                        onSelect={setDate}
                                        initialFocus
                                        disabled={(date) =>
                                            date < new Date()
                                        }
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>

                    {/* Capacity and Space fields */}
                    <div className="space-y-2">
                        <Label
                            htmlFor="capacidad"
                            className="font-normal text-[#142e38] text-base"
                        >
                            Capacidad
                        </Label>
                        <Input
                            id="capacidad"
                            placeholder="Capacidad"
                            className="h-10 bg-white rounded-lg border-[#cccccc]"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label
                            htmlFor="espacio"
                            className="font-normal text-[#142e38] text-base"
                        >
                            Espacio
                        </Label>
                        <Input
                            id="espacio"
                            placeholder="Espacio"
                            className="h-10 bg-white rounded-lg border-[#cccccc]"
                        />
                    </div>

                    {/* Start time fields */}
                    <div className="space-y-2">
                        <Label
                            htmlFor="horaInicio"
                            className="font-normal text-[#142e38] text-base"
                        >
                            Hora Inicio
                        </Label>
                        <div className="relative">
                            <Input
                                id="horaInicio"
                                placeholder="--:--"
                                className="h-10 w-[130px] bg-white rounded-lg border-[#cccccc]"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label
                            htmlFor="horaFin"
                            className="font-normal text-[#142e38] text-base"
                        >
                            Hora Fin
                        </Label>
                        <div className="relative">
                            <Input
                                id="horaFin"
                                placeholder="--:--"
                                className="h-10 w-[130px] bg-white rounded-lg border-[#cccccc]"
                            />
                        </div>
                    </div>

                    {/* Price fields and checkbox */}
                    <div className="space-y-2">
                        <Label
                            htmlFor="precioSocio"
                            className="font-normal text-[#142e38] text-base"
                        >
                            Precio Socio
                        </Label>
                        <Input
                            id="precioSocio"
                            placeholder="S/."
                            className="h-10 w-[130px] bg-white rounded-lg border-[#cccccc]"
                        />
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="space-y-2">
                            <Label
                                htmlFor="precioExterno"
                                className="font-normal text-[#142e38] text-base"
                            >
                                Precio Externo
                            </Label>
                            <Input
                                id="precioExterno"
                                placeholder="S/."
                                className="h-10 w-[130px] bg-white rounded-lg border-[#cccccc]"
                            />
                        </div>

                        <div className="flex items-center gap-2 mt-8">
                            <Checkbox id="soloSocios" className="h-[18px] w-[18px]" />
                            <Label
                                htmlFor="soloSocios"
                                className="font-normal text-[#142e38] text-base"
                            >
                                Solo socios
                            </Label>
                        </div>
                    </div>
                </div>

                {/* Description field */}
                <div className="space-y-2 w-full">
                    <Label
                        htmlFor="descripcion"
                        className="font-normal text-[#142e38] text-base"
                    >
                        Descripción
                    </Label>
                    <Textarea
                        id="descripcion"

                        className="h-36 bg-white rounded-lg border-[#cccccc] resize-none"
                    />
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-2 ">
                    <Button className="h-[43px] bg-[#318161] text-white font-bold rounded-lg hover:bg-[#276c4f] border border-solid border-[#cccccc] ">
                        Crear Nuevo Evento
                    </Button>
                </div>
            </CardContent>
        </div>
    );
}