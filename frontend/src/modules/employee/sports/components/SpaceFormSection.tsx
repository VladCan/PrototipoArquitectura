import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import React, { useRef, useState } from "react";
import { NumericFormat } from "react-number-format";
import MensajeDeAviso from "./CreateSpaceModal";
import { useNavigate } from 'react-router-dom';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useFieldArray } from "react-hook-form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { z } from "zod"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
} from "@/components/ui/form"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
} from "@/components/ui/pagination"
import { Switch } from "@/components/ui/switch"

export type Space = {
    id: number;
    name: string;
};

const data: Space[] = [
    { id: 1, name: "SPORTS" },
    { id: 2, name: "LEISURE" },
]

const eventSchema = z.object({
    name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
    reference: z.string().nonempty({ message: "La referencia es obligatoria." }),
    capacity: z.coerce
        .number({ required_error: "La capacidad es obligatoria." })
        .min(1, { message: "La capacidad debe ser al menos 1." }),
    costPerHour: z.string().nonempty({ message: "Precio socio obligatorio." }),
    description: z.string().nonempty({ message: "La descripción es obligatoria." }),
    isReservable: z.boolean(),
    spaceType: z.string().nonempty({ message: "Selecciona un tipo de espacio." }),
    schedules: z
        .array(
            z.object({
                day: z.enum([
                    "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"
                ], { required_error: "Día requerido" }),
                start: z.string().nonempty({ message: "Hora inicio requerida" }),
                end: z.string().nonempty({ message: "Hora fin requerida" })
            })
        )
        .min(1, { message: "Agrega al menos un horario" }),
})

type EventFormValues = z.infer<typeof eventSchema>

function getAllErrorMessages(errors: Record<string, any>): string[] {
    return Object.values(errors).flatMap((err: any) => {
        if (err.types) {
            // En modo 'all', `types` agrupa mensajes
            return Object.values(err.types) as string[]
        }
        if (err.message) {
            return [err.message]
        }
        // para estructuras anidadas (e.g. arrays, objetos)
        return getAllErrorMessages(err)
    })
}

function ErrorSummary({ messages }: { messages: string[] }) {
    if (messages.length === 0) return null
    return (
        <div className="border border-red-500 bg-red-100 p-4 rounded-md mt-2">
            <p className="font-semibold text-red-700 mb-2">Por favor corrige los siguientes errores:</p>
            <ul className="list-disc list-inside text-red-600 space-y-1">
                {messages.map((msg, idx) => <li key={idx}>{msg}</li>)}
            </ul>
        </div>
    )
}

type WeekDay =
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday";

export default function AcademyFormSection() {
    // Form field data
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [showModal, setShowModal] = useState(false);
    const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);


    const navigate = useNavigate();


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
            const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/files/upload`, {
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



    const form = useForm<EventFormValues>({
        resolver: zodResolver(eventSchema),
        criteriaMode: 'all',
        mode: 'onSubmit',
        defaultValues: {
            name: "",
            reference: "",
            capacity: undefined,
            costPerHour: "",
            description: "",
            isReservable: true,
            spaceType: "",
            schedules: [], // Inicializar con un horario vacío
        },

    })

    const { control, formState, } = form
    const { fields, append, remove } = useFieldArray({
        name: "schedules",
        control,
    });

    const allErrors = getAllErrorMessages(formState.errors)
    const { formState: { errors } } = form;

    const openModal = () => {
        setShowModal(true);
    };

    const closeSuccess = () => {
        setShowModal(false);
        navigate("/employee-sport/espacios");
    };
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onSubmit = async (values: EventFormValues) => {
        setIsSubmitting(true);
        try {
            const weeklySchedules = fields
                .filter((f) => f.day && f.start && f.end) // Validar que los campos existan
                .map(({ day, start, end }) => ({
                    day,
                    start,
                    end,
                }));


            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/space`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: values.name,
                    type: values.spaceType,
                    capacity: values.capacity,
                    urlImage: uploadedUrl,
                    costPerHour: values.costPerHour,
                    isAvailable: true,
                    description: values.description,
                    reference: values.reference,
                    canBeReserved: values.isReservable,
                    weeklySchedules: weeklySchedules
                })
            });
            if (!res.ok) {
                throw new Error("error")
            }

            openModal();
        }
        catch (err) {
            console.error("Error al crear el espacio", err);
        }
        finally {
            setIsSubmitting(false);
        }
    };

    const [newSch, setNewSch] = useState<{
        day: WeekDay;
        start: string;
        end: string;
    }>({
        day: "monday",  // arranca en un valor válido
        start: "",
        end: ""
    });





    const daysOfWeek = [
        { value: "monday", label: "Lunes", order: 1 },
        { value: "tuesday", label: "Martes", order: 2 },
        { value: "wednesday", label: "Miércoles", order: 3 },
        { value: "thursday", label: "Jueves", order: 4 },
        { value: "friday", label: "Viernes", order: 5 },
        { value: "saturday", label: "Sábado", order: 6 },
        { value: "sunday", label: "Domingo", order: 7 },
    ];

    // Validaciones para el nuevo horario
    const isEndBeforeStart = newSch.start && newSch.end
        ? newSch.end <= newSch.start
        : false;

    const hasOverlap = React.useMemo(() => {
        if (!newSch.day || !newSch.start || !newSch.end) return false;
        return fields.some(f => {
            if (f.day !== newSch.day) return false;
            // condición de solapamiento:
            // newStart < f.end && newEnd > f.start
            return newSch.start < f.end && newSch.end > f.start;
        });
    }, [fields, newSch]);

    //paginación
    const [currentPage, setCurrentPage] = useState(1)
    const pageSize = 5
    const totalItems = fields.length
    const pageCount = Math.ceil(totalItems / pageSize)

    const sortedSchedules = fields
        .map((f, idx) => ({ ...f, idx }))
        .sort((a, b) => {
            const od = daysOfWeek.find(d => d.value === a.day)!.order
            const bd = daysOfWeek.find(d => d.value === b.day)!.order
            if (od !== bd) return od - bd
            return a.start.localeCompare(b.start)
        })

    const pagedSchedules = sortedSchedules.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    )
    React.useEffect(() => {
        // Calcula cuántas páginas hay ahora (como mínimo 1)
        const newPageCount = Math.max(1, Math.ceil(fields.length / pageSize));
        // Si la página actual ya no existe, llévala a la última válida
        if (currentPage > newPageCount) {
            setCurrentPage(newPageCount);
        }
    }, [fields.length, pageSize, currentPage]);


    React.useEffect(() => {
        console.log("Horario Nuevo: ", fields)
    }, [newSch]);
    return (
        // flex flex-col items-center gap-2.5 flex-1
        <div className=" flex flex-col lg:flex-row gap-8 w-full">
            {/* Image upload section */}
            <CardContent className="flex flex-col items-center justify-center gap-2.5 p-2.5 md:w-1/2">
                {/* Preview */}
                <AspectRatio ratio={16 / 9} className="w-full bg-muted rounded-lg overflow-hidden">
                    <img
                        src={imageSrc ?? "/images/eventpage/preview.jpg"}
                        alt="Event preview"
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
            <CardContent className="flex flex-wrap gap-5 p-2.5 md:w-1/2 ">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 md:gap-x-20 gap-y-3 md:gap-y-5">
                            {/* Nombre */}
                            <FormField
                                control={form.control}
                                name="name"

                                render={({ field, fieldState }) => {
                                    const hasError = Boolean(fieldState.error);
                                    return (
                                        <FormItem className="-space-y-1 w-[200px]">
                                            <FormLabel
                                                htmlFor="name"
                                                // Solo la etiqueta se tiñe de rojo cuando hay error
                                                className={`font-normal text-base ${hasError ? "text-red-500" : ""}`}
                                            >
                                                Nombre
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    id="name"
                                                    placeholder="Nombre"
                                                    // borde normal incluso si hay error
                                                    className="h-10 bg-white rounded-lg border-[#cccccc]"
                                                    {...field}
                                                />
                                            </FormControl>
                                        </FormItem>
                                    );
                                }}
                            />

                            {/* Referencia */}
                            <FormField
                                control={form.control}
                                name="reference"
                                render={({ field, fieldState }) => {
                                    const hasError = Boolean(fieldState.error);
                                    return (
                                        <FormItem className="-space-y-1 w-[200px]">
                                            <FormLabel
                                                htmlFor="reference"
                                                className={`font-normal text-base ${hasError ? "text-red-500" : ""}`}
                                            >
                                                Referencia
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    id="reference"
                                                    placeholder="Referencia"
                                                    className="h-10 bg-white rounded-lg border-[#cccccc]"
                                                    {...field}
                                                />
                                            </FormControl>
                                        </FormItem>
                                    );
                                }}
                            />

                            {/* Espacio */}
                            <FormField
                                control={form.control}
                                name="spaceType"
                                render={({ field, fieldState }) => {
                                    const hasError = !!fieldState.error
                                    return (
                                        <FormItem className="-space-y-1 w-[200px]">
                                            <FormLabel
                                                htmlFor="spaceType"
                                                className={`font-normal text-base ${hasError ? "text-red-500" : ""}`}
                                            >
                                                Tipo de espacio
                                            </FormLabel>
                                            <FormControl>
                                                <Select
                                                    value={field.value}
                                                    onValueChange={field.onChange}
                                                >
                                                    <SelectTrigger
                                                        id="spaceType"
                                                        className={`h-10 bg-white rounded-lg border px-2 w-[200px] ${hasError ? "border-red-500" : "border-[#cccccc]"}`}
                                                    >
                                                        <SelectValue placeholder="Seleccionar espacio" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {data.map((space) => (
                                                            <SelectItem key={space.id} value={space.name}>
                                                                {space.name}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </FormControl>
                                        </FormItem>
                                    )
                                }}
                            />


                            {/* Capacidad */}
                            <FormField
                                control={form.control}
                                name="capacity"
                                render={({ field }) => (
                                    <FormItem className="-space-y-1 w-[200px]">
                                        <FormLabel htmlFor="capacity" className="font-normal text-base">
                                            Capacidad
                                        </FormLabel>
                                        <FormControl>
                                            <Input id="capacity" type="number" placeholder="Capacidad" {...field} className="h-10 bg-white rounded-lg border-[#cccccc]" />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            {/* Costo por hora */}

                            <FormField
                                control={control}
                                name="costPerHour"
                                render={({ field }) => (
                                    <FormItem className="-space-y-1">
                                        <FormLabel htmlFor="costPerHour " className="font-normal text-base">
                                            Costo por hora
                                        </FormLabel>
                                        <FormControl>
                                            <NumericFormat
                                                id="costPerHour"
                                                value={field.value}
                                                onValueChange={({ value }) => field.onChange(value)}
                                                decimalSeparator="."
                                                decimalScale={2}
                                                fixedDecimalScale
                                                prefix="S/ "
                                                placeholder="S/ 0.00"
                                                className={`h-10 w-[130px] bg-white border-1 rounded-lg border-[#cccccc] px-2 dark:bg-[var(--color-gray-800)] ${errors.costPerHour ? 'border-red-500' : 'border-[#cccccc]'}`}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={control}
                                name="isReservable"            // nuevo campo booleano en tu schema
                                render={({ field }) => (
                                    <FormItem className="flex items-center gap-2 mb-0">
                                        <FormLabel className="font-normal text-base m-0">
                                            ¿Reservable?
                                        </FormLabel>
                                        <FormControl>
                                            <Switch
                                                id="isReservable"
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                                className="h-6 w-14 data-[state=checked]:bg-[#318161] [&>span]:h-5 [&>span]:w-5 [&>span]:data-[state=checked]:translate-x-8"
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>


                        <div className="flex flex-col gap-y-3 md:gap-y-4">
                            {/* Descripción */}
                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem className="-space-y-1 w-full mt-6">
                                        <FormLabel htmlFor="description" className="font-normal text-base">
                                            Descripción
                                        </FormLabel>
                                        <FormControl>
                                            <Textarea id="description" {...field} maxLength={200} className="h-25 bg-white rounded-lg border-[#cccccc] break-all" />
                                        </FormControl>
                                        <p className="text-sm text-muted-foreground text-right">
                                            {field.value.length}/200
                                        </p>
                                    </FormItem>
                                )}
                            />

                            {/* ———————————————————————————————— */}
                            {/* MINI-FORM PARA AGREGAR UN HORARIO */}
                            <h3 className="text-lg font-semibold ">
                                Agregar nuevo horario
                            </h3>
                            <div className="flex flex-wrap items-center gap-4 justify-end">
                                {/* Día */}
                                <FormLabel className="font-normal text-base">Día</FormLabel>
                                <div className="flex-1 min-w-[120px]">
                                    <Select
                                        value={newSch.day}
                                        onValueChange={value => setNewSch(s => ({ ...s, day: value as WeekDay }))}
                                    >
                                        <SelectTrigger className="w-full bg-white rounded-lg border-[#cccccc]">
                                            <SelectValue placeholder="Seleccione día" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {daysOfWeek.map(d => (
                                                <SelectItem key={d.value} value={d.value}>
                                                    {d.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Inicio */}
                                <FormLabel className="font-normal text-base">Inicio</FormLabel>
                                <Input
                                    type="time"
                                    className="flex-1 min-w-[100px] bg-white rounded-lg border-[#cccccc]"
                                    value={newSch.start}
                                    onChange={e => setNewSch(s => ({ ...s, start: e.target.value }))}
                                />

                                {/* Fin */}
                                <FormLabel className="font-normal text-base">Fin</FormLabel>
                                <Input
                                    type="time"
                                    className="flex-1 min-w-[100px] bg-white rounded-lg border-[#cccccc]"
                                    value={newSch.end}
                                    onChange={e => setNewSch(s => ({ ...s, end: e.target.value }))}
                                />

                                {/* Botón “Agregar” */}
                                <Button
                                    className="bg-[var(--brand)] text-white font-bold rounded-lg border-0 button3-custom"
                                    onClick={() => {
                                        append(newSch);
                                        setNewSch({ day: "monday", start: "", end: "" });
                                    }}
                                    disabled={!newSch.day || !newSch.start || !newSch.end || isEndBeforeStart || hasOverlap}
                                >
                                    Agregar
                                </Button>
                            </div>
                            {/* TABLA ORDENADA DE HORARIOS */}
                            {fields.length > 0 && (
                                <>
                                    <h3 className="text-lg font-semibold ">
                                        Horarios
                                    </h3>
                                    <Table>

                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="text-[var(--brand)] font-semibold">Día</TableHead>
                                                <TableHead className="text-[var(--brand)] font-semibold">Inicio</TableHead>
                                                <TableHead className="text-[var(--brand)] font-semibold" >Fin</TableHead>
                                                <TableHead className="text-center text-[var(--brand)] font-semibold" >Acciones</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {pagedSchedules.map(({ idx, day, start, end }) => (
                                                <TableRow key={fields[idx].id}>
                                                    <TableCell>{daysOfWeek.find(d => d.value === day)!.label}</TableCell>
                                                    <TableCell>{start}</TableCell>
                                                    <TableCell>{end}</TableCell>
                                                    <TableCell className="text-center">
                                                        <Button
                                                            className="text-white bg-[#318161] hover:bg-[#3ea87e]"
                                                            size="sm"
                                                            onClick={() => remove(idx)}
                                                        >
                                                            Eliminar
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>

                                    {/* Paginación */}
                                    {pageCount > 1 && (
                                        <Pagination className="flex justify-center">
                                            <PaginationContent>
                                                <PaginationItem>
                                                    <PaginationPrevious
                                                        onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                                                        aria-disabled={currentPage === 1}
                                                        tabIndex={currentPage === 1 ? -1 : undefined}
                                                        className={
                                                            currentPage === 1
                                                                ? "pointer-events-none opacity-50"
                                                                : undefined
                                                        }
                                                    >
                                                        Anterior
                                                    </PaginationPrevious>
                                                </PaginationItem>

                                                {Array.from({ length: pageCount }).map((_, i) => (
                                                    <PaginationItem key={i}>
                                                        <PaginationLink
                                                            onClick={() => setCurrentPage(i + 1)}
                                                            isActive={currentPage === i + 1}
                                                        >
                                                            {i + 1}
                                                        </PaginationLink>
                                                    </PaginationItem>
                                                ))}

                                                <PaginationItem>
                                                    <PaginationNext
                                                        onClick={() => setCurrentPage(p => Math.min(p + 1, pageCount))}
                                                        aria-disabled={currentPage === pageCount}
                                                        tabIndex={currentPage === pageCount ? -1 : undefined}
                                                        className={
                                                            currentPage === pageCount
                                                                ? "pointer-events-none opacity-50"
                                                                : undefined
                                                        }
                                                    >
                                                        Siguiente
                                                    </PaginationNext>
                                                </PaginationItem>
                                            </PaginationContent>
                                        </Pagination>
                                    )}
                                </>
                            )}
                            <ErrorSummary messages={allErrors} />
                            {/* Botón Acción */}
                            <div className="flex flex-col sm:flex-row gap-4 mt-2 justify-center w-full">
                                <Button
                                    disabled={isSubmitting}
                                    type="submit" className="h-[43px] bg-[var(--brand)] text-white font-bold rounded-lg border-0 button3-custom" >
                                    {isSubmitting ? "Creando..." : "Crear nuevo espacio"}
                                </Button>
                            </div>
                        </div>
                    </form>
                </Form>
            </CardContent>
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={closeSuccess}>
                    <MensajeDeAviso onClose={closeSuccess} />
                </div>
            )}
        </div>
    );
}