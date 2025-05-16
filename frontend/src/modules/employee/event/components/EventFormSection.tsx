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
import { NumericFormat } from "react-number-format";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import MensajeDeAviso from "./CreateEventModal";
import { useNavigate } from 'react-router-dom';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { es } from "date-fns/locale";

export default function EventFormSection() {
    // Form field data
    const [date, setDate] = React.useState<Date>()
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);


    const [soloSocios, setSoloSocios] = useState(false);
    const [precioSocio, setPrecioSocio] = useState("");
    const [precioExterno, setPrecioExterno] = useState("");

    const [showModal, setShowModal] = useState(false);

    const navigate = useNavigate();

    const openModal = () => {
        setShowModal(true);
    };

    const closeSuccess = () => {
        setShowModal(false);
        navigate("/employee-event/eventos");
    };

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

    //data
    const spaces = [{ id: 1, name: "ESTADIO N°1 - ZONA VERDE" }, { id: 2, name: "ESTADIO N°2 - ZONA VERDE" }, { id: 3, name: "ESTADIO N°3 - ZONA VERDE" }];
    return (
        // flex flex-col items-center gap-2.5 flex-1
        <div className=" flex flex-col lg:flex-row gap-8 w-full">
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
                    className="w-[242px] h-[43px]  text-white font-bold border-0 rounded-lg   button4-custom"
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
                    <div className="space-y-2 w-[200px]">
                        <Label
                            htmlFor="nombre"
                            className="font-normal text-base"
                        >
                            Nombre
                        </Label>
                        <Input
                            id="nombre"
                            placeholder="Nombre"
                            className="h-10 bg-white rounded-lg border-[#cccccc]"
                        />
                    </div>

                    <div className="space-y-2 w-[200px]">
                        <Label
                            htmlFor="fecha"
                            className="font-normal text-base"
                        >
                            Fecha
                        </Label>
                        <div className="relative">
                            <Popover>
                                <PopoverTrigger asChild>
                                    <div className="border-[#cccccc] dark:border-1 rounded-lg">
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
                                    </div>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={date}
                                        onSelect={setDate}
                                        locale={es}
                                        disabled={(date) =>
                                            date < new Date()
                                        }
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>

                    {/* Capacity and Space fields */}
                    <div className="space-y-2 w-[200px]">
                        <Label
                            htmlFor="capacidad"
                            className="font-normal text-base"
                        >
                            Capacidad
                        </Label>
                        <Input
                            id="capacidad"
                            placeholder="Capacidad"
                            className="h-10 bg-white rounded-lg border-[#cccccc]"
                        />
                    </div>

                    <div className="space-y-2 w-[200px]">
                        <Label
                            htmlFor="espacio"
                            className="font-normal text-base"
                        >
                            Espacio
                        </Label>
                        <Select defaultValue={spaces[0].name}>
                            <SelectTrigger className="h-10 bg-white rounded-lg border-[#cccccc] w-[200px]">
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

                    {/* Start time fields */}
                    <div className="space-y-2 ">
                        <Label htmlFor="horaInicio" className="font-normal text-base">
                            Hora Inicio
                        </Label>
                        <div className="relative">
                            <Input
                                id="horaInicio"
                                type="time"               // Cambia aquí
                                step="60"                // Paso de 1 minuto (60 s)
                                min="00:00"
                                max="23:59"
                                className="h-10 w-[90px] bg-white rounded-lg border-[#cccccc]"
                            />
                        </div>
                    </div>

                    <div className="space-y-2 ">
                        <Label htmlFor="horaFin" className="font-normal text-base">
                            Hora Fin
                        </Label>
                        <div className="relative">
                            <Input
                                id="horaFin"
                                type="time"               // Cambia aquí
                                step="60"                // Paso de 1 minuto
                                min="00:00"
                                max="23:59"
                                className="h-10 w-[90px] bg-white rounded-lg border-[#cccccc]"
                            />
                        </div>
                    </div>

                    {/* Price fields and checkbox */}
                    {/* Precio Socio */}
                    <div className="space-y-2 ">
                        <Label
                            htmlFor="precioSocio"
                            className="font-normal  text-base"
                        >
                            Precio Socio
                        </Label>
                        <NumericFormat
                            id="precioSocio"
                            value={precioSocio}
                            onValueChange={(values) => setPrecioSocio(values.value)}
                            // => values.formattedValue incluye el "S/ " y separadores
                            decimalSeparator="."
                            decimalScale={2}
                            fixedDecimalScale
                            prefix="S/ "
                            placeholder="S/ 0.00"
                            className="h-10 w-[130px] bg-white border-1 rounded-lg border-[#cccccc] px-2 dark:bg-[var(--color-gray-800)]"
                        />
                    </div>

                    {/* Precio Externo + Checkbox */}
                    <div className="flex items-start gap-4">
                        <div className="space-y-2">
                            <Label
                                htmlFor="precioExterno"
                                className="font-normal text-base"
                            >
                                Precio Externo
                            </Label>
                            <NumericFormat
                                id="precioExterno"
                                value={precioExterno}
                                onValueChange={(values) => setPrecioExterno(values.value)}
                                decimalSeparator="."
                                decimalScale={2}
                                fixedDecimalScale
                                prefix="S/ "
                                placeholder="S/ 0.00"
                                disabled={soloSocios}
                                className={`h-10 w-[130px] bg-white border-1  rounded-lg border-[#cccccc] px-2 dark:bg-[var(--color-gray-800)] ${soloSocios ? "opacity-50 cursor-not-allowed" : ""}`}
                            />
                        </div>

                        <div className="flex items-center gap-2 mt-8">
                            <Checkbox
                                id="soloSocios"
                                checked={soloSocios}
                                onCheckedChange={(checked) => {
                                    const isSolo = Boolean(checked);
                                    setSoloSocios(isSolo);
                                    if (isSolo) {
                                        // Reinicia el precio externo a cero
                                        setPrecioExterno("0.00");
                                    }
                                }}
                                className="h-[18px] w-[18px] dark:border-1"
                            />
                            <Label
                                htmlFor="soloSocios"
                                className="font-normal  text-base "
                            >
                                Solo socios
                            </Label>
                        </div>
                    </div>
                </div>

                {/* Description field */}
                <div className="space-y-2 w-full ">
                    <Label
                        htmlFor="descripcion"
                        className="font-normal  text-base"
                    >
                        Descripción
                    </Label>
                    <Textarea
                        id="descripcion"

                        className="h-36 bg-white rounded-lg border-[#cccccc] break-all"
                    />
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-2 justify-center w-full">
                    <Button className="h-[43px] bg-[var(--brand)] text-white font-bold rounded-lg border-0 button3-custom" onClick={() => openModal()}>
                        Crear Nuevo Evento
                    </Button>
                </div>
            </CardContent>
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={closeSuccess}>
                    <MensajeDeAviso onClose={closeSuccess} />
                </div>
            )}
        </div>
    );
}