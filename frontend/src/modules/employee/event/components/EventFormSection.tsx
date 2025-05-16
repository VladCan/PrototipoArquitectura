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
import {
    useEffect

} from "react";
import { apiEvent } from "@/lib/api/apiEvent";
import { apiSpace } from "@/lib/api/apiSpace";
import { useQuery } from "@tanstack/react-query";
import { es } from "date-fns/locale";
import { useForm } from "@tanstack/react-form";
import { apiSpaceDayTimeSlotForMember } from "@/lib/api/apiSpaceDayTimeSlotForMember";

// Validaciones
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
} from "@/components/ui/form"


























export type Evento = {
    name: string,
    date: string,
    startHour: string,
    endHour: string,
    spaceUsed: string,
    ticketPriceMember: number,
    ticketPriceGuest: number,
    capacity: number,
    urlImage: string,
    isActive: true,
    description: string,
    allowOutsiders: boolean,
    numberOfAssistants: number,
}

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

export type SpaceDayTimeSlotForMember = {
    day: string,
    startHour: string,
    endHour: string,
    spaceUsed: number,
}

async function getSpace() {
    const res = await apiSpace.space.$get()
    const data = await res.json();
    return data as Space[];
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

export default function EventFormSection() {

    const fileInputRef = useRef<HTMLInputElement>(null);
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

    const triggerFileSelect = () => {
        fileInputRef.current?.click();
    };


    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const previewURL = URL.createObjectURL(file);
        setImageSrc(previewURL);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch("http://localhost:3000/files/upload", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) throw new Error("Error al subir el archivo");

            const result = await response.json();
            console.log("Archivo subido correctamente:", result);
            setUploadedUrl(result.fileName);
            console.log("Archivo subido correctamente, numeritos:", result.fileName);

        } catch (error) {
            console.error("Fallo en la subida:", error);
        }
    };

    const { isPending, error, data } = useQuery({
        queryKey: ['get-space'],
        queryFn: getSpace,
    });
    const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);


    const [formData, setFormData] = useState<Evento>({
        name: "",
        date: "",
        startHour: "",
        endHour: "",
        spaceUsed: "",
        ticketPriceMember: 0,
        ticketPriceGuest: 0,
        capacity: 0,
        urlImage: "",
        isActive: true,
        description: "",
        allowOutsiders: true,
        numberOfAssistants: 0,
    });


    // Form field data
    const [date, setDate] = React.useState<Date>()



    const [allowOutsiders, setallowOutsiders] = useState(false);
    const [ticketPriceMember, setticketPriceMember] = useState("");
    const [ticketPriceGuest, setticketPriceGuest] = useState("");

    const [showModal, setShowModal] = useState(false);

    const navigate = useNavigate();

    const openModal = () => {
        setShowModal(true);
    };

    const closeSuccess = () => {
        setShowModal(false);
        navigate("/employee-event/eventos");
    };
    useEffect(() => {
        if (data && data.length > 0) {
            setSelectedSpace(data[0]);
        }
    }, [data]);


    const isoDate = React.useMemo(() => {
        return date ? date.toISOString().split("T")[0] + "T00:00:00.000Z" : undefined;
    }, [date]);

    useEffect(() => {
        console.log("Data actual:", formData);
        console.log("Espacio", selectedSpace);
        console.log("Fecha", date?.toISOString().split("T")[0]);
        console.log("Fecha", isoDate);
    }, [formData]);

    const form = useForm({
        defaultValues: {
        },
        onSubmit: async () => {
            console.log('Se esta pusheando el evento')
            const res = await apiEvent.event.new.$post({
                json: {
                    reservation: {
                        name: formData.name,
                        date: isoDate,
                        startHour: getStartEndTime(date!, formData.startHour + " - " + formData.endHour).startHour,
                        endHour: getStartEndTime(date!, formData.startHour + " - " + formData.endHour).endHour,
                        capacity: formData.capacity,
                        allowOutsiders: formData.allowOutsiders,
                        description: formData.description,
                        spaceId: selectedSpace!.id
                    },
                    event: {
                        name: formData.name,
                        date: date?.toISOString().split("T")[0],
                        startHour: getStartEndTime(date!, formData.startHour + " - " + formData.endHour).startHour,
                        endHour: getStartEndTime(date!, formData.startHour + " - " + formData.endHour).endHour,
                        spaceUsed: selectedSpace?.name,
                        ticketPriceMember: formData.ticketPriceMember.toString(),
                        ticketPriceGuest: formData.ticketPriceGuest.toString(),
                        capacity: formData.capacity,
                        urlImage: uploadedUrl,
                        isActive: true,
                        description: formData.description,
                        allowOutsiders: formData.ticketPriceGuest != 0,
                        numberOfAssistants: 0
                    }
                }
            })
            if (!res.ok) {
                throw new Error("server error")
            }
            await apiSpaceDayTimeSlotForMember.spaceDayTimeSlotForMember.$post({
                json: {
                    day: isoDate,
                    startHour: getStartEndTime(date!, formData.startHour + " - " + formData.endHour).startHour,
                    endHour: getStartEndTime(date!, formData.startHour + " - " + formData.endHour).endHour,
                    spaceUsed: selectedSpace?.id
                }
            })
            openModal()
        }
    })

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

                <Button
                    variant="outline"
                    className="w-[242px] h-[43px] text-white hover:text-white font-bold rounded-lg border-0 button4-custom"
                    onClick={triggerFileSelect}
                >
                    Adjuntar Imagen
                </Button>


                {/* Input oculto */}
                <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileChange}
                />
            </CardContent>
            {/* Form fields section */}
            <CardContent className="flex flex-wrap gap-5 p-2.5 md:w-1/2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name and Date fields */}
                    <div className="space-y-2 w-[200px]">
                        <Label
                            htmlFor="name"
                            className="font-normal text-base"
                        >
                            Nombre
                        </Label>
                        <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Nombre"
                            className="h-10 bg-white rounded-lg border-[#cccccc]"
                        />
                    </div>

                    <div className="space-y-2 w-[200px]">
                        <Label
                            htmlFor="date"
                            className="font-normal text-base"
                        >
                            Fecha
                        </Label>
                        <div className="relative">
                            <Popover>
                                <PopoverTrigger asChild>
                                    <div className="border-[#cccccc] dark:border-1 rounded-lg">
                                        <Button
                                            id="date"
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
                                <PopoverContent
                                    className="w-auto p-0"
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

                    {/* Capacity and Space fields */}
                    <div className="space-y-2 w-[200px]">
                        <Label
                            htmlFor="capacity"
                            className="font-normal text-base"
                        >
                            Capacidad
                        </Label>
                        <Input
                            id="capacity"
                            type="number"
                            value={formData.capacity}
                            onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                            placeholder="Capacidad"
                            className="h-10 bg-white rounded-lg border-[#cccccc]"
                        />
                    </div>

                    <div className="space-y-2 w-[200px]">
                        <Label
                            htmlFor="spaceUsed"
                            className="font-normal text-base"
                        >
                            Espacio
                        </Label>
                        <Select
                            value={selectedSpace?.id.toString()}
                            onValueChange={(value) => {
                                const space = data?.find((s) => s.id.toString() === value);
                                if (space) {
                                    setSelectedSpace(space);
                                }
                            }}
                        >
                            <SelectTrigger className="h-10 bg-white rounded-lg border-[#cccccc] w-[200px]">
                                <SelectValue placeholder="Seleccionar espacio" />
                            </SelectTrigger>
                            <SelectContent>
                                {data?.map((space) => (
                                    <SelectItem key={space.id} value={space.id.toString()}>
                                        {space.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                    </div>

                    {/* Start time fields */}
                    <div className="space-y-2 ">
                        <Label htmlFor="startHour" className="font-normal text-base">
                            Hora Inicio
                        </Label>
                        <div className="relative">
                            <Input
                                id="startHour"
                                type="time"               // Cambia aquí
                                step="60"                // Paso de 1 minuto (60 s)
                                value={formData.startHour}
                                onChange={(e) => setFormData({ ...formData, startHour: e.target.value })}
                                className="h-10 w-[90px] bg-white rounded-lg border-[#cccccc]"
                            />
                        </div>
                    </div>

                    <div className="space-y-2 ">
                        <Label htmlFor="endHour" className="font-normal text-base">
                            Hora Fin
                        </Label>
                        <div className="relative">
                            <Input
                                id="endHour"
                                type="time"               // Cambia aquí
                                step="60"                // Paso de 1 minuto
                                value={formData.endHour}
                                onChange={(e) => setFormData({ ...formData, endHour: e.target.value })}
                                className="h-10 w-[90px] bg-white rounded-lg border-[#cccccc]"
                            />
                        </div>
                    </div>

                    {/* Price fields and checkbox */}
                    {/* Precio Socio */}
                    <div className="space-y-2 ">
                        <Label
                            htmlFor="ticketPriceMember"
                            className="font-normal  text-base"
                        >
                            Precio Socio
                        </Label>
                        <NumericFormat
                            id="ticketPriceMember"
                            value={ticketPriceMember}
                            onValueChange={(values) => {
                                setticketPriceMember(values.value);
                                setFormData({ ...formData, ticketPriceMember: Number(values.value) });
                            }}
                            // => values.formattedValue incluye el "S/ " y separadores
                            decimalSeparator="."
                            decimalScale={2}
                            fixedDecimalScale
                            prefix="S/ "
                            placeholder="S/ 0.00"
                            className="h-10 w-[130px] bg-white rounded-lg border-[#cccccc] border-1 px-2  dark:bg-[var(--color-gray-800)]"
                        />
                    </div>

                    {/* Precio Externo + Checkbox */}
                    <div className="flex items-start gap-4">
                        <div className="space-y-2">
                            <Label
                                htmlFor="ticketPriceGuest"
                                className="font-normal text-base"
                            >
                                Precio Externo
                            </Label>
                            <NumericFormat
                                id="ticketPriceGuest"
                                value={ticketPriceGuest}
                                onValueChange={(values) => {
                                    setticketPriceGuest(values.value);
                                    setFormData({ ...formData, ticketPriceGuest: Number(values.value) });
                                }}
                                decimalSeparator="."
                                decimalScale={2}
                                fixedDecimalScale
                                prefix="S/ "
                                placeholder="S/ 0.00"
                                disabled={allowOutsiders}
                                className={`h-10 w-[130px] bg-white border-1  rounded-lg border-[#cccccc] px-2 dark:bg-[var(--color-gray-800)] ${allowOutsiders ? "opacity-50 cursor-not-allowed" : ""}`}
                            />
                        </div>

                        <div className="flex items-center gap-2 mt-8">
                            <Checkbox
                                id="allowOutsiders"
                                checked={allowOutsiders}
                                onCheckedChange={(checked) => {
                                    const isSolo = Boolean(checked);
                                    setallowOutsiders(isSolo);
                                    setticketPriceGuest("0.00");
                                    setFormData({ ...formData, allowOutsiders: !isSolo, ticketPriceGuest: 0 });
                                }}
                                className="h-[18px] w-[18px]"
                            />
                            <Label
                                htmlFor="allowOutsiders"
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
                        htmlFor="description"
                        className="font-normal  text-base"
                    >
                        Descripción
                    </Label>
                    <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="h-36 bg-white rounded-lg border-[#cccccc] break-all"
                    />
                </div>

                {/* Action buttons */}


                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        form.handleSubmit()
                    }}
                >
                    <div className="flex flex-col sm:flex-row gap-4 mt-2 justify-center w-full">
                        <form.Subscribe
                            selector={(state) => [state.canSubmit, state.isSubmitting]}
                            children={([canSubmit, isSubmitting]) => (
                                <Button type="submit" disabled={!canSubmit} className="h-[43px] text-white font-bold rounded-lg  button3-custom">
                                    {isSubmitting ? '...' : 'Crear Nuevo Evento'}
                                </Button>
                            )}
                        />
                    </div>

                </form>

            </CardContent>
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={closeSuccess}>
                    <MensajeDeAviso onClose={closeSuccess} />
                </div>
            )}
        </div>
    );
}