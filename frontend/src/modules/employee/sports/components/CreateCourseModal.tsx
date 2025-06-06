import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
} from "@/components/ui/form";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationPrevious,
    PaginationLink,
    PaginationNext,
} from "@/components/ui/pagination";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { CalendarIcon } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { cn } from "@/lib/utils";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState, useMemo } from "react";
import { Switch } from "@/components/ui/switch";
import { NumericFormat } from "react-number-format";

import { useQuery } from "@tanstack/react-query";
import { getSpace } from "@/lib/api/apiSpace";

export type courseType = {
    id: number;
    name: string;
};

const data: courseType[] = [
    { id: 1, name: "FIXED" },
    { id: 2, name: "FLEXIBLE" },
]


export const courseSchema = z
    .object({
        name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
        startDate: z.date({ required_error: "La fecha de inicio es obligatoria." }),
        endDate: z.date({ required_error: "La fecha de fin es obligatoria." }),
        capacity: z.coerce
            .number({ required_error: "La capacidad es obligatoria." })
            .min(1, { message: "La capacidad debe ser al menos 1." }),
        allowOutsiders: z.boolean(),
        description: z.string().nonempty({ message: "La descripción es obligatoria." }),
        courseType: z.string().nonempty({ message: "Selecciona un tipo de espacio." }),
    })
    .refine((data) => data.endDate > data.startDate, {
        message: "La fecha de fin debe ser posterior a la de inicio.",
        path: ["endDate"],
    });
type CourseFormValues = z.infer<typeof courseSchema>;

// --------------------------------------------------------
// 2) Tipo y lista para días de la semana
// --------------------------------------------------------

type WeekDay = "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
const daysOfWeek: { value: WeekDay; label: string }[] = [
    { value: "MONDAY", label: "Lunes" },
    { value: "TUESDAY", label: "Martes" },
    { value: "WEDNESDAY", label: "Miércoles" },
    { value: "THURSDAY", label: "Jueves" },
    { value: "FRIDAY", label: "Viernes" },
    { value: "SATURDAY", label: "Sábado" },
    { value: "SUNDAY", label: "Domingo" },
];

// --------------------------------------------------------
// 3) Interface para cada horario
// --------------------------------------------------------
export interface Schedule {
    day: WeekDay;
    startHour: string; // "HH:mm"
    endHour: string;   // "HH:mm"
    spaceUsed: string; // por ejemplo: nombre de espacio seleccionado
}

// --------------------------------------------------------
// 4) Interface para cada precio
// --------------------------------------------------------
export interface PriceEntry {
    numberDays: number;
    inscriptionPriceMember: string;
    inscriptionPriceGuest: string; // puede estar vacío si no se permite externos
}
// --------------------------------------------------------

interface CreateCourseModalProps {
    onClose: () => void;
    onSave?: (data: CourseFormValues & { schedules: Schedule[]; prices: PriceEntry[] }) => void;
    initialData?: (CourseFormValues & { schedules: Schedule[]; prices: PriceEntry[] });
    readOnly?: boolean;
}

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


export default function CreateCourseModal({ onClose, onSave, initialData, readOnly = false, }: CreateCourseModalProps) {
    const form = useForm<CourseFormValues>({
        resolver: zodResolver(courseSchema),
        defaultValues: initialData
            ? {
                name: initialData.name,
                startDate: initialData.startDate,
                endDate: initialData.endDate,
                capacity: initialData.capacity,
                allowOutsiders: initialData.allowOutsiders,
                description: initialData.description,
                courseType: initialData.courseType,
            }
            : {
                name: "",
                startDate: undefined,
                endDate: undefined,
                capacity: undefined,
                allowOutsiders: true,
                description: "",
                courseType: undefined,
            },
        criteriaMode: "all",
        mode: "onSubmit",
    });

    const {
        control,
        watch,
        formState: { errors },
        handleSubmit,
    } = form;
    const allErrors = getAllErrorMessages(errors)


    // b) Estado para manejar la lista de horarios y paginación
    const [schedules, setSchedules] = useState<Schedule[]>(initialData?.schedules || []);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 3;

    // c) Estado para los campos del “mini-form” de horario
    const [newSch, setNewSch] = useState<Schedule>({
        day: "MONDAY",
        startHour: "",
        endHour: "",
        spaceUsed: "",
    });


    const { isLoading, data: espacios } = useQuery({
        queryKey: ['get-all-space'],
        queryFn: () => getSpace(),
    });


    const spaces = espacios?.map(space => space.name) ?? [];
    // d) Lista de espacios de ejemplo 
    // const spaces = ["Sala Conferencias A", "Auditorio Principal", "Patio Externo"];

    // e) Validar que hora de fin sea posterior a la de inicio
    const isEndBeforeStart = React.useMemo(() => {
        if (!newSch.startHour || !newSch.endHour) return false;
        return newSch.endHour <= newSch.startHour;
    }, [newSch]);

    // f) Validar solapamiento simple: si existe un horario con mismo día y rango que se interseca
    const hasOverlap = React.useMemo(() => {
        if (!newSch.startHour || !newSch.endHour) return false;
        return schedules.some((sch) => {
            if (sch.day !== newSch.day) return false;
            // overlap si sch.start < newSch.end && newSch.start < sch.end
            return sch.startHour < newSch.endHour && newSch.startHour < sch.endHour;
        });
    }, [newSch, schedules]);

    // g) Ordenamos alfabéticamente primero por día, luego por hora de inicio
    const sortedSchedules = useMemo(() => {
        return [...schedules].sort((a, b) => {
            const dayOrder = daysOfWeek.map((d) => d.value);
            const diffDay = dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day);
            if (diffDay !== 0) return diffDay;
            return a.startHour.localeCompare(b.startHour);
        });
    }, [schedules]);

    // h) Rebanamos para paginación
    const pageCount = Math.ceil(sortedSchedules.length / pageSize);
    const pagedSchedules = useMemo(() => {
        const startIdx = (currentPage - 1) * pageSize;
        return sortedSchedules.slice(startIdx, startIdx + pageSize).map((sch, idx) => ({
            idx: startIdx + idx,
            ...sch,
        }));
    }, [sortedSchedules, currentPage]);

    // i) Funciones para agregar/eliminar horario
    const addSchedule = () => {
        if (newSch.startHour && newSch.endHour && !isEndBeforeStart && !hasOverlap) {
            setSchedules((prev) => [...prev, newSch]);
            setCurrentPage(1);
            // reiniciar mini-form
            setNewSch({ day: "MONDAY", startHour: "", endHour: "", spaceUsed: "" });
        }
    };
    const removeSchedule = (index: number) => {
        setSchedules((prev) => {
            const next = prev.filter((_, i) => i !== index);
            const newPageCount = Math.ceil(next.length / pageSize) || 1;
            if (currentPage > newPageCount) setCurrentPage(newPageCount);
            return next;
        });
    };

    // --- PRECIOS DEL CURSO  ---
    type PriceEntry = { numberDays: number; inscriptionPriceMember: string; inscriptionPriceGuest: string };
    const [prices, setPrices] = useState<PriceEntry[]>(initialData?.prices || []);
    const [currentPagePr, setCurrentPagePr] = useState(1);
    const pageSizePr = 3;

    const [newPrice, setNewPrice] = useState<PriceEntry>({
        numberDays: 0,
        inscriptionPriceMember: "",
        inscriptionPriceGuest: "",
    });

    // Para desactivar inscripción externo, miramos el switch:
    const allowOutsidersValue = watch("allowOutsiders");

    // Ordenamos precios por número de días ascendente:
    const sortedPrices = useMemo(() => {
        return [...prices].sort((a, b) => a.numberDays - b.numberDays);
    }, [prices]);
    const pageCountPr = Math.ceil(sortedPrices.length / pageSizePr);
    const pagedPrices = useMemo(() => {
        const startIdx = (currentPagePr - 1) * pageSizePr;
        return sortedPrices.slice(startIdx, startIdx + pageSizePr).map((pr, idx) => ({
            idx: startIdx + idx,
            ...pr,
        }));
    }, [sortedPrices, currentPagePr]);

    const canAddPrice = React.useMemo(() => {
        // Validación mínima: numberDays >= 0, precios member no vacío, 
        // si se permiten externos, guest no vacío; además los días no se repitan:
        if (newPrice.numberDays < 0) return false;
        if (!newPrice.inscriptionPriceMember) return false;
        if (allowOutsidersValue && !newPrice.inscriptionPriceGuest) return false;
        const duplicate = prices.some((p) => p.numberDays === newPrice.numberDays);
        return !duplicate;
    }, [newPrice, prices, allowOutsidersValue]);
    // En cuanto se desactiva “Permitir externos”, forzamos inscriptionPriceGuest a "0"
    React.useEffect(() => {
        if (!allowOutsidersValue) {
            setNewPrice(p => ({
                ...p,
                inscriptionPriceGuest: ""
            }));
        }
    }, [allowOutsidersValue]);
    const addPrice = () => {
        if (canAddPrice) {
            setPrices((prev) => [...prev, newPrice]);
            setCurrentPagePr(1);
            setNewPrice({ numberDays: 0, inscriptionPriceMember: "", inscriptionPriceGuest: "" });
        }
    };

    const removePrice = (idx: number) => {
        setPrices((prev) => {
            const next = prev.filter((_, i) => i !== idx);
            const newPageCount = Math.ceil(next.length / pageSizePr) || 1;
            if (currentPagePr > newPageCount) setCurrentPagePr(newPageCount);
            return next;
        });
    };

    // ————— ESTADOS PARA ERRORES PERSONALIZADOS —————
    const [scheduleError, setScheduleError] = useState<string | null>(null);
    const [priceError, setPriceError] = useState<string | null>(null);

    // ————— useEffect para limpiar scheduleError tan pronto haya al menos 1 horario —————
    React.useEffect(() => {
        if (schedules.length > 0 && scheduleError) {
            setScheduleError(null);
        }
    }, [schedules, scheduleError]);
    // ————— useEffect para limpiar priceError tan pronto haya al menos 1 precio —————
    React.useEffect(() => {
        if (prices.length > 0 && priceError) {
            setPriceError(null);
        }
    }, [prices, priceError]);

    // j) Al guardar el curso, enviamos también los schedules
    const submitHandler = (values: CourseFormValues) => {
        if (readOnly) {
            onClose();
            return;
        }
        let hasError = false;

        // 1) Validar que haya al menos un horario
        if (schedules.length === 0) {
            setScheduleError("Debes agregar al menos un horario antes de guardar.");
            hasError = true;
        } else {
            setScheduleError(null);
        }

        // 2) Validar que haya al menos un precio
        if (prices.length === 0) {
            setPriceError("Debes agregar al menos un precio antes de guardar.");
            hasError = true;
        } else {
            setPriceError(null);
        }

        // Si hubo cualquiera de los dos errores, detenemos el envío
        if (hasError) return;

        // Si llegamos aquí, todo está bien
        onSave({ ...values, schedules, prices });
        onClose();
    };

    const combinedErrors = [
        ...allErrors,
        ...(scheduleError ? [scheduleError] : []),
        ...(priceError ? [priceError] : []),
    ];
    return (
        <Card className=" flex rounded-xl border-none background-custom max-w-full p-6 relative" onClick={(e) => e.stopPropagation()}>

            {/* Botón de cerrar */}
            <button
                onClick={onClose}
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
                ✕
            </button>

            <h2 className="text-2xl font-bold text-[var(--brand)] dark:text-[var(--primary)] text-center">{readOnly ? "Detalles del Curso" : initialData ? "Editar curso" : "Agregar nuevo curso"}</h2>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(submitHandler)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-x-5 gap-y-3 md:gap-y-5">
                        {/* Nombre */}
                        <FormField
                            control={form.control}
                            name="name"

                            render={({ field, fieldState }) => {
                                const hasError = Boolean(fieldState.error);
                                return (
                                    <FormItem className="-space-y-1 w-full">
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
                                                disabled={readOnly}
                                            />
                                        </FormControl>
                                    </FormItem>
                                );
                            }}
                        />
                        {/* Capacidad */}
                        <FormField
                            control={form.control}
                            name="capacity"
                            render={({ field }) => (
                                <FormItem className="-space-y-1 w-full">
                                    <FormLabel htmlFor="capacity" className="font-normal text-base">
                                        Capacidad
                                    </FormLabel>
                                    <FormControl>
                                        <Input id="capacity" type="number" placeholder="Capacidad" disabled={readOnly} {...field} className="h-10 bg-white rounded-lg border-[#cccccc]" />
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="startDate"
                            render={({ field }) => (
                                <FormItem className="-space-y-1 w-full">
                                    <FormLabel htmlFor="startDate" className="font-normal text-base">
                                        Fecha de inicio
                                    </FormLabel>
                                    <FormControl>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button
                                                    id="startDate"
                                                    variant="outline"
                                                    className={cn(
                                                        `h-10 w-full bg-white rounded-lg border-[#cccccc] pr-10 text-left font-normal ${errors.startDate ? 'border-red-500 dark:border-red-500' : 'border-[#cccccc] dark:border-[#cccccc]'}`,
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                    onBlur={field.onBlur}
                                                    disabled={readOnly}
                                                >
                                                    <CalendarIcon className="mr-2 h-4 w-4 " />
                                                    {field.value ? format(field.value, "dd-MM-yyyy", { locale: es }) : <span>dd-mm-yyyy</span>}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar
                                                    mode="single"
                                                    onSelect={field.onChange}
                                                    locale={es}

                                                />
                                            </PopoverContent>
                                        </Popover>
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                        {/* Fecha de fin */}
                        <FormField
                            control={form.control}
                            name="endDate"
                            render={({ field }) => (
                                <FormItem className="-space-y-1 w-full">
                                    <FormLabel htmlFor="endDate" className="font-normal text-base">
                                        Fecha de fin
                                    </FormLabel>
                                    <FormControl>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button
                                                    id="endDate"
                                                    variant="outline"
                                                    className={cn(
                                                        `h-10 w-full bg-white rounded-lg border-[#cccccc] pr-10 text-left font-normal ${errors.endDate ? 'border-red-500 dark:border-red-500' : 'border-[#cccccc] dark:border-[#cccccc]'}`,
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                    onBlur={field.onBlur}
                                                    disabled={readOnly}
                                                >
                                                    <CalendarIcon className="mr-2 h-4 w-4 " />
                                                    {field.value ? format(field.value, "dd-MM-yyyy", { locale: es }) : <span>dd-mm-yyyy</span>}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar
                                                    mode="single"
                                                    onSelect={field.onChange}
                                                    locale={es}

                                                />
                                            </PopoverContent>
                                        </Popover>
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                        {/* Tipo de Curso */}
                        <FormField
                            control={form.control}
                            name="courseType"
                            render={({ field, fieldState }) => {
                                const hasError = !!fieldState.error
                                return (
                                    <FormItem className="-space-y-1 w-full">
                                        <FormLabel
                                            htmlFor="courseType"
                                            className={`font-normal text-base ${hasError ? "text-red-500" : ""}`}
                                        >
                                            Tipo de espacio
                                        </FormLabel>
                                        <FormControl>
                                            <Select
                                                value={field.value}
                                                onValueChange={field.onChange}
                                                disabled={readOnly}
                                            >
                                                <SelectTrigger
                                                    id="courseType"
                                                    className={`h-10 bg-white rounded-lg border px-2 w-full ${hasError ? "border-red-500" : "border-[#cccccc]"}`}
                                                >
                                                    <SelectValue placeholder="Seleccione tipo" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {data.map((course) => (
                                                        <SelectItem key={course.id} value={course.name} disabled={readOnly}>
                                                            {course.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </FormControl>
                                    </FormItem>
                                )
                            }}
                        />


                        {/* Permitir externos */}
                        <FormField
                            control={control}
                            name="allowOutsiders"
                            render={({ field }) => (
                                <FormItem className="flex items-center gap-2 mb-0">
                                    <FormLabel className="font-normal text-base m-0">
                                        Permitir externos
                                    </FormLabel>
                                    <FormControl>
                                        <Switch
                                            id="allowOutsiders"
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                            className=" data-[state=checked]:bg-[#318161]"
                                            disabled={readOnly}
                                        />
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                    </div>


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
                                    <Textarea id="description" {...field} maxLength={200} disabled={readOnly} className="h-min max-w-[376px] md:max-w-[873px] bg-white rounded-lg border-[#cccccc] break-all resize-y" />
                                </FormControl>
                                <p className="text-sm text-muted-foreground text-right">
                                    {field.value.length}/200
                                </p>
                            </FormItem>
                        )}
                    />
                    {/* ———————————————— */}
                    {/* 4) MINI-FORM PARA AGREGAR HORARIO  */}
                    {/* ———————————————— */}
                    {!readOnly && (
                        <div className="border-t border-gray-300 pt-4">
                            <h3 className="text-lg font-semibold  mb-2">Agregar nuevo horario</h3>
                            <div className="flex flex-wrap items-center gap-4">
                                {/* Día */}
                                <FormLabel className="font-normal text-base">Día</FormLabel>
                                <div className="flex-1 min-w-[120px]">
                                    <Select
                                        value={newSch.day}
                                        onValueChange={(val) => setNewSch((s) => ({ ...s, day: val as WeekDay }))}
                                    >
                                        <SelectTrigger className="w-full bg-white rounded-lg border-gray-300">
                                            <SelectValue placeholder="Seleccione día" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {daysOfWeek.map((d) => (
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
                                    className="flex-1 min-w-[100px] bg-white rounded-lg border-gray-300"
                                    value={newSch.startHour}
                                    onChange={(e) => setNewSch((s) => ({ ...s, startHour: e.target.value }))}
                                />

                                {/* Fin */}
                                <FormLabel className="font-normal text-base">Fin</FormLabel>
                                <Input
                                    type="time"
                                    className="flex-1 min-w-[100px] bg-white rounded-lg border-gray-300"
                                    value={newSch.endHour}
                                    onChange={(e) => setNewSch((s) => ({ ...s, endHour: e.target.value }))}
                                />

                                {/* Espacio */}
                                <FormLabel className="font-normal text-base">Espacio</FormLabel>
                                <div className="flex-1 min-w-[120px]">
                                    <Select
                                        value={newSch.spaceUsed}
                                        onValueChange={(val) => setNewSch((s) => ({ ...s, spaceUsed: val }))}
                                    >
                                        <SelectTrigger className="w-full bg-white rounded-lg border-gray-300">
                                            <SelectValue placeholder="Seleccione espacio" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {spaces.map((sp) => (
                                                <SelectItem key={sp} value={sp}>
                                                    {sp}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Botón “Agregar” */}
                                <Button
                                    className="bg-[var(--brand)] text-white font-bold rounded-lg border-0 button3-custom"
                                    onClick={addSchedule}
                                    type="button"
                                    disabled={
                                        !newSch.day ||
                                        !newSch.startHour ||
                                        !newSch.endHour ||
                                        !newSch.spaceUsed ||
                                        isEndBeforeStart ||
                                        hasOverlap
                                    }
                                >
                                    Agregar
                                </Button>
                            </div>
                        </div>
                    )}
                    {/* ———————————————— */}
                    {/* 5) MINI-FORM PARA AGREGAR PRECIOS  */}
                    {/* ———————————————— */}
                    {!readOnly && (
                        <div className="border-t border-gray-300 pt-4 ">
                            <h3 className="text-lg font-semibold  mb-2">Agregar nuevo precio</h3>
                            <div className="flex flex-wrap items-center gap-4 justify-between">
                                {/* Número de días */}
                                <FormLabel className="font-normal text-base"># Días</FormLabel>
                                <Input
                                    type="number"
                                    className="flex-1 w-[60px] bg-white rounded-lg border-gray-300"
                                    value={newPrice.numberDays}
                                    onChange={(e) =>
                                        setNewPrice((s) => ({
                                            ...s,
                                            numberDays: Number(e.target.value),
                                        }))
                                    }
                                    min={0}
                                />

                                {/* Inscripción Socio */}
                                <FormLabel className="font-normal text-base">Inscripción Socio</FormLabel>
                                <NumericFormat
                                    className="flex-1 h-10 w-[100px] bg-white border-1 rounded-lg border-[#cccccc] px-2 dark:bg-[var(--color-gray-800)] "
                                    value={newPrice.inscriptionPriceMember}
                                    onValueChange={({ value }) =>
                                        setNewPrice((s) => ({ ...s, inscriptionPriceMember: value }))
                                    }
                                    decimalSeparator="."
                                    decimalScale={2}
                                    fixedDecimalScale
                                    prefix="S/ "
                                    placeholder="S/ 0.00"
                                />

                                {/* Inscripción Externo (solo si permite externos) */}
                                <FormLabel className="font-normal text-base">Inscripción Externo</FormLabel>
                                <NumericFormat
                                    className={cn(
                                        `flex-1 h-10 w-[100px]  bg-white border-1 rounded-lg border-[#cccccc] px-2 dark:bg-[var(--color-gray-800)]`,
                                        !allowOutsidersValue && "opacity-50 cursor-not-allowed"
                                    )}
                                    value={newPrice.inscriptionPriceGuest}
                                    onValueChange={({ value }) =>
                                        setNewPrice((s) => ({ ...s, inscriptionPriceGuest: value }))
                                    }
                                    decimalSeparator="."
                                    decimalScale={2}
                                    fixedDecimalScale
                                    prefix="S/ "
                                    placeholder="S/ 0.00"
                                    disabled={!allowOutsidersValue}
                                />



                                {/* Botón “Agregar” */}
                                <Button
                                    className="bg-[var(--brand)] text-white font-bold rounded-lg border-0 button3-custom"
                                    onClick={addPrice}
                                    type="button"
                                    disabled={!canAddPrice}
                                >
                                    Agregar
                                </Button>
                            </div>
                        </div>
                    )}
                    {/* ———————————————— */}
                    {/* 6) TABLA ORDENADA DE HORARIOS y PRECIOS  */}
                    {/* ———————————————— */}
                    <div className="flex flex-col md:flex-row gap-6 mt-4">
                        <div className="flex-1 border-t border-gray-300 ">
                            {schedules.length > 0 && (
                                <div className="mt-6 w-full">
                                    <h3 className="text-lg font-semibold mb-2">Horarios añadidos</h3>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="font-bold text-[var(--brand)] dark:text-[var(--primary)] ">Día</TableHead>
                                                <TableHead className="text-center font-bold text-[var(--brand)] dark:text-[var(--primary)]">Inicio</TableHead>
                                                <TableHead className="text-center font-bold text-[var(--brand)] dark:text-[var(--primary)]">Fin</TableHead>
                                                <TableHead className="font-bold text-[var(--brand)] dark:text-[var(--primary)]">Espacio</TableHead>
                                                <TableHead className="text-center font-bold text-[var(--brand)] dark:text-[var(--primary)]">{readOnly ? "" : "Acciones"}</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {pagedSchedules.map(({ idx, day, startHour, endHour, spaceUsed }) => (
                                                <TableRow key={idx}>
                                                    <TableCell>{daysOfWeek.find((d) => d.value === day)!.label}</TableCell>
                                                    <TableCell className="text-center">{startHour}</TableCell>
                                                    <TableCell className="text-center">{endHour}</TableCell>
                                                    <TableCell>{spaceUsed}</TableCell>
                                                    <TableCell className="text-center">
                                                        {!readOnly && (
                                                            <Button
                                                                size="sm"
                                                                type="button"
                                                                className="text-white bg-red-500 hover:bg-red-600 font-bold border-0 rounded-lg shadow-[0_0_5px_0px_rgba(0,0,0,0)] shadow-gray-400"
                                                                onClick={() => removeSchedule(idx)}
                                                            >
                                                                Eliminar
                                                            </Button>
                                                        )}
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>

                                    {/* Paginación (si hay más de una página) */}
                                    {pageCount > 1 && (
                                        <Pagination className="flex justify-center mt-4">
                                            <PaginationContent>
                                                <PaginationItem>
                                                    <PaginationPrevious
                                                        onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                                                        aria-disabled={currentPage === 1}
                                                        tabIndex={currentPage === 1 ? -1 : undefined}
                                                        className={currentPage === 1 ? "pointer-events-none opacity-50" : undefined}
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
                                                        onClick={() => setCurrentPage((p) => Math.min(p + 1, pageCount))}
                                                        aria-disabled={currentPage === pageCount}
                                                        tabIndex={currentPage === pageCount ? -1 : undefined}
                                                        className={currentPage === pageCount ? "pointer-events-none opacity-50" : undefined}
                                                    >
                                                        Siguiente
                                                    </PaginationNext>
                                                </PaginationItem>
                                            </PaginationContent>
                                        </Pagination>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className="flex-1 border-t border-gray-300">
                            {prices.length > 0 && (
                                <div className="mt-6 w-full">
                                    <h3 className="text-lg font-semibold mb-2">Precios añadidos</h3>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="font-bold text-[var(--brand)] dark:text-[var(--primary)] "># Días</TableHead>
                                                <TableHead className="text-center font-bold text-[var(--brand)] dark:text-[var(--primary)]">Socio (S/)</TableHead>
                                                <TableHead className="text-center font-bold text-[var(--brand)] dark:text-[var(--primary)]">Externo (S/)</TableHead>
                                                <TableHead className="text-center font-bold text-[var(--brand)] dark:text-[var(--primary)]">{readOnly ? "" : "Acciones"}</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {pagedPrices.map(({ idx, numberDays, inscriptionPriceMember, inscriptionPriceGuest }) => (
                                                <TableRow key={idx}>
                                                    <TableCell>{numberDays}</TableCell>
                                                    <TableCell className="text-center">{inscriptionPriceMember}</TableCell>
                                                    <TableCell className="text-center">
                                                        {allowOutsidersValue ? inscriptionPriceGuest : "-"}
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        {!readOnly && (
                                                            <Button
                                                                size="sm"
                                                                type="button"
                                                                className="text-white bg-red-500 hover:bg-red-600 font-bold border-0 rounded-lg shadow-[0_0_5px_0px_rgba(0,0,0,0)] shadow-gray-400"
                                                                onClick={() => removePrice(idx)}
                                                            >
                                                                Eliminar
                                                            </Button>
                                                        )}
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>

                                    {/* Paginación Precios */}
                                    {pageCountPr > 1 && (
                                        <Pagination className="flex justify-center mt-4">
                                            <PaginationContent>
                                                <PaginationItem>
                                                    <PaginationPrevious
                                                        onClick={() => setCurrentPagePr((p) => Math.max(p - 1, 1))}
                                                        aria-disabled={currentPagePr === 1}
                                                        tabIndex={currentPagePr === 1 ? -1 : undefined}
                                                        className={currentPagePr === 1 ? "pointer-events-none opacity-50" : ""}
                                                    >
                                                        Anterior
                                                    </PaginationPrevious>
                                                </PaginationItem>

                                                {Array.from({ length: pageCountPr }).map((_, i) => (
                                                    <PaginationItem key={i}>
                                                        <PaginationLink
                                                            onClick={() => setCurrentPagePr(i + 1)}
                                                            isActive={currentPagePr === i + 1}
                                                        >
                                                            {i + 1}
                                                        </PaginationLink>
                                                    </PaginationItem>
                                                ))}

                                                <PaginationItem>
                                                    <PaginationNext
                                                        onClick={() => setCurrentPagePr((p) => Math.min(p + 1, pageCountPr))}
                                                        aria-disabled={currentPagePr === pageCountPr}
                                                        tabIndex={currentPagePr === pageCountPr ? -1 : undefined}
                                                        className={currentPagePr === pageCountPr ? "pointer-events-none opacity-50" : ""}
                                                    >
                                                        Siguiente
                                                    </PaginationNext>
                                                </PaginationItem>
                                            </PaginationContent>
                                        </Pagination>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                    <ErrorSummary messages={combinedErrors} />
                    {/* Botones */}
                    <div className="flex gap-20 mt-8 w-full justify-center">
                        <Button
                            type="button"
                            onClick={onClose}
                            className="max-w-[200px] w-full  text-white font-bold border-0 rounded-lg   button4-custom"
                        >
                            {readOnly ? "Cerrar" : "Cancelar"}
                        </Button>
                        {!readOnly && (
                            <Button type="submit" className=" max-w-[200px] w-full bg-[var(--brand)] text-white font-bold rounded-lg border-0 button3-custom">
                                Guardar
                            </Button>
                        )}
                    </div>
                </form>
            </Form>
        </Card >
    );
}