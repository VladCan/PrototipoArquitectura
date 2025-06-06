import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
    Table,
    TableHeader,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
} from "@/components/ui/table";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationPrevious,
    PaginationLink,
    PaginationNext,
} from "@/components/ui/pagination";

import React, { useState, useEffect } from "react";
import { NumericFormat } from "react-number-format";
import MensajeDeAviso from "./CreateSpaceModal";
import { useNavigate } from "react-router-dom";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { z } from "zod";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner"
// -----------------------------
// Schema & Raw Data (unchanged)
// -----------------------------
export const SpaceSchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
    reference: z.string(),
    capacity: z.number(),
    canBeReserved: z.boolean(),
    type: z.enum(["LEISURE", "SPORTS"]),
});
export type SpaceItem = z.infer<typeof SpaceSchema>;

const rawSpaces = [
    {
        id: 1,
        name: "Piscina Central",
        description: "Piscina olímpica para natación recreativa y competitiva",
        reference: "PISC01",
        capacity: 50,
        canBeReserved: true,
        type: "SPORTS",
    },
    {
        id: 2,
        name: "Gimnasio Fitness",
        description: "Sala con máquinas de pesas y cardio",
        reference: "GYM02",
        capacity: 30,
        canBeReserved: true,
        type: "LEISURE",
    },
    {
        id: 3,
        name: "Cancha de Fútbol",
        description: "Campo de césped sintético para partidos y entrenamientos",
        reference: "FTB03",
        capacity: 22,
        canBeReserved: true,
        type: "SPORTS",
    },
    {
        id: 4,
        name: "Salón de Yoga",
        description: "Sala climatizada para clases de yoga y pilates",
        reference: "YOGA04",
        capacity: 20,
        canBeReserved: true,
        type: "LEISURE",
    },
    {
        id: 5,
        name: "Pista de Atletismo",
        description: "Pista de 400 m con carriles reglamentarios",
        reference: "ATHT05",
        capacity: 100,
        canBeReserved: false,
        type: "SPORTS",
    },
    {
        id: 6,
        name: "Cancha de Baloncesto",
        description: "Cancha techada con tableros reglamentarios",
        reference: "BKB06",
        capacity: 10,
        canBeReserved: true,
        type: "SPORTS",
    },
    {
        id: 7,
        name: "Zona de Crossfit",
        description: "Área equipada para entrenamientos de alta intensidad",
        reference: "CF07",
        capacity: 15,
        canBeReserved: true,
        type: "LEISURE",
    },
    {
        id: 8,
        name: "Salón de Baile",
        description: "Espacio con espejos y piso de madera para baile",
        reference: "DANCE08",
        capacity: 25,
        canBeReserved: true,
        type: "LEISURE",
    },
    {
        id: 9,
        name: "Cancha de Voleibol",
        description: "Cancha de interior con red regulable",
        reference: "VLB09",
        capacity: 12,
        canBeReserved: true,
        type: "SPORTS",
    },
    {
        id: 10,
        name: "Sala de Spinning",
        description: "Sala con bicicletas estáticas para clases guiadas",
        reference: "SPIN10",
        capacity: 20,
        canBeReserved: true,
        type: "LEISURE",
    },
    {
        id: 11,
        name: "Pista de Patinaje",
        description: "Pista cubierta para patinaje en línea",
        reference: "SKA11",
        capacity: 40,
        canBeReserved: false,
        type: "LEISURE",
    },
    {
        id: 12,
        name: "Campo de Tenis",
        description: "Cancha al aire libre con piso de cemento pulido",
        reference: "TNS12",
        capacity: 4,
        canBeReserved: true,
        type: "SPORTS",
    },
    {
        id: 13,
        name: "Zona de Escalada",
        description: "Rocódromo con muros de 8 a 12 metros de altura",
        reference: "CLIMB13",
        capacity: 10,
        canBeReserved: true,
        type: "SPORTS",
    },
    {
        id: 14,
        name: "Sala de Pilates",
        description: "Espacio equipado con reformers y accesorios de pilates",
        reference: "PILT14",
        capacity: 12,
        canBeReserved: true,
        type: "LEISURE",
    },
    {
        id: 15,
        name: "Cancha de Rugby",
        description: "Campo de césped natural con marcaje reglamentario",
        reference: "RUG15",
        capacity: 30,
        canBeReserved: false,
        type: "SPORTS",
    },
    {
        id: 16,
        name: "Salón de Boxeo",
        description: "Ring profesional y zona de sacos de boxeo",
        reference: "BOX16",
        capacity: 8,
        canBeReserved: true,
        type: "SPORTS",
    },
    {
        id: 17,
        name: "Centro de Spa",
        description: "Área con sauna, hidromasaje y sala de relajación",
        reference: "SPA17",
        capacity: 20,
        canBeReserved: true,
        type: "LEISURE",
    },
    {
        id: 18,
        name: "Cancha de Rugby 7s",
        description: "Campo más pequeño para entrenamiento de rugby 7s",
        reference: "RUG7S18",
        capacity: 14,
        canBeReserved: true,
        type: "SPORTS",
    },
    {
        id: 19,
        name: "Parque de Juegos Infantiles",
        description: "Zona de recreo para niños con columpios y toboganes",
        reference: "PLAY19",
        capacity: 25,
        canBeReserved: false,
        type: "LEISURE",
    },
    {
        id: 20,
        name: "Sala de Artes Marciales",
        description: "Tatami para clases de karate, judo y taekwondo",
        reference: "MART20",
        capacity: 20,
        canBeReserved: true,
        type: "SPORTS",
    },
    {
        id: 21,
        name: "Campo de Béisbol",
        description: "Diamante con gradas y área de dugout",
        reference: "BBL21",
        capacity: 18,
        canBeReserved: false,
        type: "SPORTS",
    },
    {
        id: 22,
        name: "Sala de Spinning Avanzado",
        description: "Clases de ciclismo indoor con proyector y sonido",
        reference: "SPINADV22",
        capacity: 22,
        canBeReserved: true,
        type: "LEISURE",
    },
    {
        id: 23,
        name: "Pista de Skatepark",
        description: "Ramps y barandales para skateboarding",
        reference: "SKTP23",
        capacity: 30,
        canBeReserved: false,
        type: "LEISURE",
    },
    {
        id: 24,
        name: "Cancha de Hockey sobre Césped",
        description: "Campo con césped sintético regulado para hockey",
        reference: "HOCK24",
        capacity: 16,
        canBeReserved: true,
        type: "SPORTS",
    },
    {
        id: 25,
        name: "Salón de Tai Chi",
        description: "Espacio al aire libre para práctica de Tai Chi",
        reference: "TAIC25",
        capacity: 20,
        canBeReserved: false,
        type: "LEISURE",
    },
    {
        id: 26,
        name: "Campo de Cricket",
        description: "Campo con wicket y barrera reglamentaria",
        reference: "CRKT26",
        capacity: 22,
        canBeReserved: false,
        type: "SPORTS",
    },
    {
        id: 27,
        name: "Zona de Meditación",
        description: "Área tranquila con cojines y ambiente zen",
        reference: "MEDIT27",
        capacity: 15,
        canBeReserved: true,
        type: "LEISURE",
    },
    {
        id: 28,
        name: "Cancha de Polo",
        description: "Campo de césped natural con meta y graderías",
        reference: "POLO28",
        capacity: 24,
        canBeReserved: false,
        type: "SPORTS",
    },
    {
        id: 29,
        name: "Sala de Danza Jazz",
        description: "Sala con piso de madera y sistema de audio profesional",
        reference: "JAZZ29",
        capacity: 18,
        canBeReserved: true,
        type: "LEISURE",
    },
    {
        id: 30,
        name: "Campo de Golf Práctica",
        description: "Driving range con 20 puestos y putting green",
        reference: "GOLF30",
        capacity: 20,
        canBeReserved: true,
        type: "LEISURE",
    },
] as const;

export const dataSpaces: SpaceItem[] = rawSpaces.map((item) =>
    SpaceSchema.parse(item)
);

export type Space = { id: number; name: string };
const data: Space[] = [
    { id: 1, name: "SPORTS" },
    { id: 2, name: "LEISURE" },
];

// ------------------------------------------
// Reservation interface (unchanged)
// ------------------------------------------
interface Reservation {
    id: number;
    date: Date;
    start: string;
    end: string;
    type: "Miembro" | "Evento" | "Academia" | "Otros";
    reason: string;
}

// Order of weekdays for sorting
const WEEKDAY_ORDER: Record<string, number> = {
    Lunes: 1,
    Martes: 2,
    Miércoles: 3,
    Jueves: 4,
    Viernes: 5,
    Sábado: 6,
    Domingo: 7,
};

export default function FormAssignScheduleSpace() {
    // ------------------------------------------
    // Select Space state
    // ------------------------------------------
    const [spaceType, setSpaceType] = useState<"" | "SPORTS" | "LEISURE">("");
    const [spaceName, setSpaceName] = useState<string>("");
    const [imageSrc, setImageSrc] = useState<string | null>(null);

    const navigate = useNavigate();

    // When a space is chosen, fill in the info
    const [selectedSpaceInfo, setSelectedSpaceInfo] = useState<SpaceItem | null>(null);
    useEffect(() => {
        if (spaceName) {
            const found = dataSpaces.find((s) => s.name === spaceName);
            setSelectedSpaceInfo(found ?? null);
            if (found) {
                setImageSrc("/images/eventpage/preview.jpg"); // or some default
            }
        } else {
            setSelectedSpaceInfo(null);
            setImageSrc(null);
        }
    }, [spaceName]);

    // ------------------------------------------
    // "Editar Horarios Espacio" state
    // ------------------------------------------
    const [schedules, setSchedules] = useState<
        { id: number; day: string; start_hour: string; end_hour: string; is_used: 0 | 1; price: number }[]
    >([
        { id: 1, day: "Lunes", start_hour: "08:00", end_hour: "10:00", is_used: 0, price: 50 },
        { id: 2, day: "Lunes", start_hour: "10:00", end_hour: "12:00", is_used: 1, price: 60 },
        { id: 3, day: "Martes", start_hour: "09:00", end_hour: "11:00", is_used: 0, price: 55 },
        { id: 4, day: "Martes", start_hour: "11:00", end_hour: "13:00", is_used: 1, price: 65 },
        { id: 5, day: "Miércoles", start_hour: "08:00", end_hour: "10:00", is_used: 0, price: 50 },
        { id: 6, day: "Miércoles", start_hour: "10:00", end_hour: "12:00", is_used: 0, price: 60 },
        { id: 7, day: "Jueves", start_hour: "09:00", end_hour: "11:00", is_used: 1, price: 55 },
        { id: 8, day: "Jueves", start_hour: "11:00", end_hour: "13:00", is_used: 0, price: 65 },
        { id: 9, day: "Viernes", start_hour: "08:00", end_hour: "10:00", is_used: 0, price: 50 },
        { id: 10, day: "Viernes", start_hour: "10:00", end_hour: "12:00", is_used: 1, price: 60 },
        { id: 11, day: "Sábado", start_hour: "09:00", end_hour: "11:00", is_used: 0, price: 55 },
        { id: 12, day: "Sábado", start_hour: "11:00", end_hour: "13:00", is_used: 1, price: 65 },
        { id: 13, day: "Domingo", start_hour: "08:00", end_hour: "10:00", is_used: 0, price: 50 },
        { id: 14, day: "Domingo", start_hour: "10:00", end_hour: "12:00", is_used: 0, price: 60 },
    ]);

    // New schedule inputs
    const [newDay, setNewDay] = useState<string>("");
    const [newStart, setNewStart] = useState<string>("");
    const [newEnd, setNewEnd] = useState<string>("");
    const [newPrice, setNewPrice] = useState<number | "">("");

    // Pagination
    const itemsPerPage = 5;
    const [currentPage, setCurrentPage] = useState(1);

    // Sort schedules by weekday order and start time
    const sortedSchedules = [...schedules].sort((a, b) => {
        const dayA = WEEKDAY_ORDER[a.day] ?? 0;
        const dayB = WEEKDAY_ORDER[b.day] ?? 0;
        if (dayA !== dayB) {
            return dayA - dayB;
        }
        return a.start_hour.localeCompare(b.start_hour);
    });

    const pageCount = Math.ceil(sortedSchedules.length / itemsPerPage);
    const pagedSchedules = sortedSchedules.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const overlaps = (day: string, start: string, end: string): boolean => {
        const [h1, m1] = start.split(":").map(Number);
        const [h2, m2] = end.split(":").map(Number);
        const newStartMin = h1 * 60 + m1;
        const newEndMin = h2 * 60 + m2;
        return schedules.some((s) => {
            if (s.day !== day) return false;
            const [sh1, sm1] = s.start_hour.split(":").map(Number);
            const [sh2, sm2] = s.end_hour.split(":").map(Number);
            const existStart = sh1 * 60 + sm1;
            const existEnd = sh2 * 60 + sm2;
            return newStartMin < existEnd && newEndMin > existStart;
        });
    };

    const addSchedule = () => {
        if (!newDay || !newStart || !newEnd || newPrice === "") {
            toast.error("Completa todos los campos.");
            return;
        }
        if (newStart >= newEnd) {
            toast.error("La hora de inicio debe ser anterior a la hora de fin.");
            return;
        }
        if (overlaps(newDay, newStart, newEnd)) {
            toast.error("Este horario se solapa con uno existente para el mismo día.");
            return;
        }
        const nextId = Math.max(0, ...schedules.map((s) => s.id)) + 1;
        setSchedules((prev) => [
            ...prev,
            {
                id: nextId,
                day: newDay,
                start_hour: newStart,
                end_hour: newEnd,
                is_used: 0,
                price: Number(newPrice),
            },
        ]);
        setNewDay("");
        setNewStart("");
        setNewEnd("");
        setNewPrice("");
        toast("Horario agregado correctamente.", {
            description: `${newDay} · ${newStart}–${newEnd}`,
        });
    };

    const deleteSchedule = (id: number) => {
        setSchedules((prev) => prev.filter((s) => s.id !== id));
        const newLength = schedules.length - 1;
        const newPageCount = Math.ceil(newLength / itemsPerPage);
        if (currentPage > newPageCount) {
            setCurrentPage(newPageCount);
        }
    };

    // ------------------------------------------
    // “Reserva de Espacio” state
    // ------------------------------------------
    const [reservationReason, setReservationReason] = useState<string>(""); // Motivo
    const [reservationDay, setReservationDay] = useState<Date | undefined>(undefined); // Fecha
    const [reservationStart, setReservationStart] = useState<string>(""); // Hora inicio
    const [reservationEnd, setReservationEnd] = useState<string>(""); // Hora fin
    const [reservationDescription, setReservationDescription] = useState<string>(""); // Descripción

    const [reservations, setReservations] = useState<Reservation[]>([
        {
            id: 1,
            date: new Date(2025, 5, 5),
            start: "10:00",
            end: "12:00",
            type: "Evento",
            reason: "Clases de Yoga",
        },
        {
            id: 2,
            date: new Date(2025, 5, 6),
            start: "09:00",
            end: "10:30",
            type: "Miembro",
            reason: "Entrenamiento personal",
        },
    ]);

    // Filter and sort reservations by selected date
    const reservationsForSelectedDay = reservationDay
        ? reservations
            .filter((r) => r.date.toDateString() === reservationDay.toDateString())
            .sort((a, b) => a.start.localeCompare(b.start))
        : [];

    const reservationOverlaps = (
        date: Date,
        start: string,
        end: string
    ): boolean => {
        const [h1, m1] = start.split(":").map(Number);
        const [h2, m2] = end.split(":").map(Number);
        const newStartMin = h1 * 60 + m1;
        const newEndMin = h2 * 60 + m2;

        return reservationsForSelectedDay.some((r) => {
            const [rh1, rm1] = r.start.split(":").map(Number);
            const [rh2, rm2] = r.end.split(":").map(Number);
            const existStart = rh1 * 60 + rm1;
            const existEnd = rh2 * 60 + rm2;
            return newStartMin < existEnd && newEndMin > existStart;
        });
    };

    const addReservation = () => {
        if (
            !reservationReason ||
            !reservationDay ||
            !reservationStart ||
            !reservationEnd ||
            !reservationDescription
        ) {
            toast.error("Por favor, completa todos los campos de la reserva.");
            return;
        }
        if (reservationStart >= reservationEnd) {
            toast.error("La hora de inicio debe ser anterior a la hora de fin.");
            return;
        }
        if (reservationOverlaps(reservationDay, reservationStart, reservationEnd)) {
            toast.error("Conflicto con una reserva existente en ese día.");
            return;
        }
        const nextId = reservations.length
            ? Math.max(...reservations.map((r) => r.id)) + 1
            : 1;
        setReservations((prev) => [
            ...prev,
            {
                id: nextId,
                date: reservationDay,
                start: reservationStart,
                end: reservationEnd,
                type: "Miembro", // default to "Miembro"
                reason: reservationReason,
            },
        ]);

        setReservationReason("");
        setReservationDay(undefined);
        setReservationStart("");
        setReservationEnd("");
        setReservationDescription("");
        toast("Reserva agregada exitosamente.", {
            description: `Fecha: ${format(reservationDay, "dd-MM-yyyy", { locale: es })}, ${reservationStart}–${reservationEnd}`,
        });
    };

    const deleteReservation = (id: number) => {
        setReservations((prev) => prev.filter((r) => r.id !== id));
    };

    return (
        <div className="flex flex-col gap-8 w-full">
            {/* -----------------------------------
          Sección: Selección de Espacio
      ----------------------------------- */}
            <Card className="w-full bg-white rounded-2xl overflow-hidden card-custom border-0 dark:text-[var(--primary)]">
                <CardHeader className="pb-0">
                    <CardTitle className="text-2xl font-bold text-[#222222] dark:text-[var(--primary)]">
                        Selección de Espacio
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 md:gap-x-20 gap-y-5 w-full justify-center items-center">
                        {/* Tipo de Espacio */}
                        <div className="flex flex-col gap-y-5 w-full">
                            <div>
                                <Label className="font-semibold text-base">Tipo de espacio</Label>
                                <Select
                                    value={spaceType}
                                    onValueChange={(val) => {
                                        setSpaceType(val as "SPORTS" | "LEISURE");
                                        setSpaceName("");
                                    }}
                                >
                                    <SelectTrigger className="h-10 w-full bg-white rounded-lg border border-[#cccccc] px-2">
                                        <SelectValue placeholder="Seleccionar tipo" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {data.map((space) => (
                                            <SelectItem key={space.id} value={space.name}>
                                                {space.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Nombre del Espacio (depende del tipo) */}
                            <div>
                                <Label className="font-semibold text-base">Espacio</Label>
                                <Select
                                    value={spaceName}
                                    onValueChange={(val) => setSpaceName(val)}
                                    disabled={!spaceType}
                                >
                                    <SelectTrigger className="h-10 w-full bg-white rounded-lg border border-[#cccccc] px-2">
                                        <SelectValue placeholder="Seleccionar espacio" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {dataSpaces
                                            .filter((sp) => sp.type === spaceType)
                                            .map((sp) => (
                                                <SelectItem key={sp.id} value={sp.name}>
                                                    {sp.name}
                                                </SelectItem>
                                            ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Vista previa de imagen (opcional) */}
                        <div className="flex justify-center w-full">
                            <div className="w-80">
                                <AspectRatio
                                    ratio={16 / 9}
                                    className="bg-muted rounded-lg overflow-hidden"
                                >
                                    <img
                                        src={imageSrc ?? "/images/eventpage/preview.jpg"}
                                        alt="Vista previa del espacio"
                                        className="h-full w-full object-cover"
                                    />
                                </AspectRatio>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* --------------------------------------------------------------
          Una vez que se seleccione un Espacio, mostrar las secciones:
             - Información de Espacio Elegido
             - Editar Horarios Espacio
             - Reserva de Espacio
      ---------------------------------------------------------------- */}
            {spaceName && selectedSpaceInfo && (
                <>
                    {/* --------------------------------------------------------
              Información de Espacio Elegido
          -------------------------------------------------------- */}
                    <Card className="w-full bg-[var(--brand)] rounded-2xl overflow-hidden text-white card-custom border-0">
                        <CardHeader className="pb-0">
                            <CardTitle className="text-2xl font-bold text-white">
                                Información de Espacio Elegido
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
                                <div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 md:gap-x-20 gap-y-3 md:gap-y-5 w-full">
                                        {/* Referencia */}
                                        <div className="flex flex-col gap-y-1">
                                            <Label className="font-semibold text-base">Referencia</Label>
                                            <Input
                                                value={selectedSpaceInfo.reference}
                                                disabled
                                                className="h-10 bg-[#efefef] rounded-lg p-2 text-[12.8px]  text-black leading-[15px] border border-[#cccccc] resize-none overflow-auto dark:text-[var(--primary)] dark:bg-[var(--color-gray-700)]"
                                            />
                                        </div>
                                        {/* Capacidad */}
                                        <div className="flex flex-col gap-y-1">
                                            <Label className="font-semibold text-base">Capacidad</Label>
                                            <Input
                                                value={selectedSpaceInfo.capacity}
                                                disabled
                                                className="h-10 bg-[#efefef] rounded-lg p-2 text-[12.8px]  text-black leading-[15px] border border-[#cccccc] resize-none overflow-auto dark:text-[var(--primary)] dark:bg-[var(--color-gray-700)]"
                                            />
                                        </div>
                                        {/* ¿Reservable? */}
                                        <div className="flex items-center gap-2 mt-2">
                                            <Label className="font-semibold text-base">¿Reservable?</Label>
                                            <Switch
                                                checked={selectedSpaceInfo.canBeReserved}
                                                disabled
                                                className="h-6 w-14 dark:data-[state=checked]:bg-[#318161] [&>span]:h-5 [&>span]:w-5 [&>span]:data-[state=checked]:translate-x-8"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex flex-col gap-y-1">
                                        <Label className="font-semibold text-base">Descripción</Label>
                                        <Textarea
                                            value={selectedSpaceInfo.description}
                                            disabled
                                            maxLength={200}
                                            className="h-28 bg-[#efefef] rounded-lg p-2 text-[12.8px]  text-black leading-[15px] border border-[#cccccc] resize-none overflow-auto dark:text-[var(--primary)] dark:bg-[var(--color-gray-700)]"
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* --------------------------------------------------------
              Editar Horarios Espacio
          -------------------------------------------------------- */}
                    <Card className="w-full bg-white rounded-2xl overflow-hidden card-custom border-0 dark:text-[var(--primary)]">
                        <CardHeader className="pb-0">
                            <CardTitle className="text-2xl font-bold text-[#222222] dark:text-[var(--primary)]">
                                Editar Horarios del Espacio
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-4 items-start">
                            {/* Formulario para agregar un nuevo horario */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4 w-full">
                                {/* Día de la semana */}
                                <div>
                                    <Label className="font-semibold text-base">Día de la semana</Label>
                                    <Select
                                        value={newDay}
                                        onValueChange={(val) => setNewDay(val)}
                                    >
                                        <SelectTrigger className="h-10 w-full bg-white rounded-lg border border-[#cccccc] px-2">
                                            <SelectValue placeholder="Día de la semana" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {[
                                                "Lunes",
                                                "Martes",
                                                "Miércoles",
                                                "Jueves",
                                                "Viernes",
                                                "Sábado",
                                                "Domingo",
                                            ].map((d) => (
                                                <SelectItem key={d} value={d}>
                                                    {d}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Hora Inicio */}
                                <div>
                                    <Label className="font-semibold text-base">Hora Inicio</Label>
                                    <Input
                                        type="time"
                                        value={newStart}
                                        onChange={(e) => setNewStart(e.target.value)}
                                        className="h-10 w-full bg-white rounded-lg border border-[#cccccc] px-2"
                                    />
                                </div>

                                {/* Hora Fin */}
                                <div>
                                    <Label className="font-semibold text-base">Hora Fin</Label>
                                    <Input
                                        type="time"
                                        value={newEnd}
                                        onChange={(e) => setNewEnd(e.target.value)}
                                        className="h-10 w-full bg-white rounded-lg border border-[#cccccc] px-2"
                                    />
                                </div>

                                {/* Precio */}
                                <div>
                                    <Label className="font-semibold text-base">Precio</Label>
                                    <NumericFormat
                                        value={newPrice}
                                        onValueChange={(vals) => {
                                            const num = Number(vals.value);
                                            setNewPrice(isNaN(num) ? "" : num);
                                        }}
                                        decimalSeparator="."
                                        decimalScale={2}
                                        fixedDecimalScale
                                        prefix="S/ "
                                        placeholder="S/ 0.00"
                                        allowNegative={false}
                                        className="h-10 w-full bg-white border-1 rounded-lg border-[#cccccc] px-2 dark:bg-[var(--color-gray-800)]"
                                    />
                                </div>

                                {/* Botón Agregar Horario */}
                                <div className="flex items-end">
                                    <Button
                                        onClick={addSchedule}
                                        className="bg-[var(--brand)] text-white font-bold rounded-lg border-0 button3-custom"
                                    >
                                        Agregar Horario
                                    </Button>
                                </div>
                            </div>

                            {/* Tabla de horarios */}
                            <div>
                                <Label className="font-semibold text-base">Horarios</Label>
                                <div className="overflow-x-auto rounded-lg">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="font-semibold">Día</TableHead>
                                                <TableHead className="font-semibold">Inicio</TableHead>
                                                <TableHead className="font-semibold">Fin</TableHead>
                                                <TableHead className="font-semibold">Precio (S/)</TableHead>
                                                <TableHead className="font-semibold text-center">
                                                    Acciones
                                                </TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {pagedSchedules.map((sched) => (
                                                <TableRow key={sched.id}>
                                                    <TableCell>{sched.day}</TableCell>
                                                    <TableCell>{sched.start_hour}</TableCell>
                                                    <TableCell>{sched.end_hour}</TableCell>
                                                    <TableCell>
                                                        {"S/ " + sched.price.toFixed(2)}
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        <Button
                                                            size="sm"
                                                            type="button"
                                                            className="text-white bg-red-500 hover:bg-red-600 font-bold border-0 rounded-lg shadow-[0_0_5px_0px_rgba(0,0,0,0)] shadow-gray-400"
                                                            onClick={() => deleteSchedule(sched.id)}
                                                        >
                                                            Eliminar
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>

                                {/* Paginación */}
                                {pageCount > 1 && (
                                    <Pagination className="flex justify-center mt-3">
                                        <PaginationContent>
                                            <PaginationItem>
                                                <PaginationPrevious
                                                    onClick={() =>
                                                        setCurrentPage((p) => Math.max(p - 1, 1))
                                                    }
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

                                            {Array.from({ length: pageCount }).map((_, i) => {
                                                const page = i + 1;
                                                return (
                                                    <PaginationItem key={i}>
                                                        <PaginationLink
                                                            onClick={() => setCurrentPage(page)}
                                                            isActive={currentPage === page}
                                                            className={
                                                                currentPage === page
                                                                    ? "bg-white text-black dark:text-white"
                                                                    : ""
                                                            }
                                                        >
                                                            {page}
                                                        </PaginationLink>
                                                    </PaginationItem>
                                                );
                                            })}

                                            <PaginationItem>
                                                <PaginationNext
                                                    onClick={() =>
                                                        setCurrentPage((p) => Math.min(p + 1, pageCount))
                                                    }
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
                            </div>
                        </CardContent>
                    </Card>

                    {/* --------------------------------------------------------
              Reserva de Espacio
          -------------------------------------------------------- */}
                    <Card className="w-full bg-white rounded-2xl overflow-hidden card-custom border-0 dark:text-[var(--primary)]">
                        <CardHeader className="pb-0">
                            <CardTitle className="text-2xl font-bold text-[#222222] dark:text-[var(--primary)]">
                                Reservar Espacio
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="flex flex-col gap-y-8">
                            {/* Formulario de Reserva */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 w-full">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 w-full">
                                    {/* Motivo */}
                                    <div className="flex flex-col gap-1 w-full">
                                        <Label className="font-semibold text-base">Motivo</Label>
                                        <Input
                                            type="text"
                                            value={reservationReason}
                                            onChange={(e) => setReservationReason(e.target.value)}
                                            placeholder="Ej. Mantenimiento"
                                            className="h-10 w-full bg-white rounded-lg border border-[#cccccc] px-2"
                                        />
                                    </div>

                                    {/* Fecha */}
                                    <div className="flex flex-col gap-1 w-full">
                                        <Label className="font-semibold text-base">Fecha</Label>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    id="reservationDay"
                                                    className={cn(
                                                        `h-10 w-full bg-white rounded-lg border-[#cccccc] dark:border-[#cccccc] pr-10 text-left font-normal ${!reservationDay
                                                            ? "text-muted-foreground"
                                                            : "text-black dark:text-white"
                                                        }`
                                                    )}
                                                >
                                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                                    {reservationDay
                                                        ? format(reservationDay, "dd-MM-yyyy", { locale: es })
                                                        : <span>dd-mm-yyyy</span>}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar
                                                    mode="single"
                                                    selected={reservationDay}
                                                    onSelect={setReservationDay}
                                                    locale={es}
                                                />
                                            </PopoverContent>
                                        </Popover>
                                    </div>

                                    {/* Hora Inicio */}
                                    <div className="flex flex-col gap-1 w-full">
                                        <Label className="font-semibold text-base">Hora Inicio</Label>
                                        <Input
                                            type="time"
                                            value={reservationStart}
                                            onChange={(e) => setReservationStart(e.target.value)}
                                            className="h-10 w-full bg-white rounded-lg border border-[#cccccc] px-2"
                                        />
                                    </div>

                                    {/* Hora Fin */}
                                    <div className="flex flex-col gap-1 w-full">
                                        <Label className="font-semibold text-base">Hora Fin</Label>
                                        <Input
                                            type="time"
                                            value={reservationEnd}
                                            onChange={(e) => setReservationEnd(e.target.value)}
                                            className="h-10 w-full bg-white rounded-lg border border-[#cccccc] px-2"
                                        />
                                    </div>

                                    {/* Descripción */}
                                    <div className="flex flex-col col-span-2 gap-1 w-full">
                                        <Label className="font-semibold text-base">
                                            Descripción
                                        </Label>
                                        <Textarea
                                            value={reservationDescription}
                                            onChange={(e) => setReservationDescription(e.target.value)}
                                            placeholder="Detalles adicionales de la reserva..."
                                            className="h-24 w-full bg-white text-black border-[#cccccc] rounded-lg p-2"
                                        />
                                    </div>

                                    {/* Botón Agregar Reserva */}
                                    <div className="flex items-end">
                                        <Button
                                            onClick={addReservation}
                                            className="bg-[var(--brand)] text-white font-bold rounded-lg border-0 button3-custom"
                                        >
                                            Agregar Reserva
                                        </Button>
                                    </div>
                                </div>
                                {/* Tabla de Conflictos / Reservas del Día */}
                                <div>
                                    <Label className="font-semibold text-base">
                                        Reservas del Día Seleccionado
                                    </Label>
                                    <div className="overflow-x-auto rounded-lg">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead className="font-semibold">Tipo</TableHead>
                                                    <TableHead className="font-semibold">Inicio</TableHead>
                                                    <TableHead className="font-semibold">Fin</TableHead>
                                                    <TableHead className="font-semibold">
                                                        Motivo / Descripción
                                                    </TableHead>
                                                    <TableHead className="font-semibold text-center">
                                                        Acciones
                                                    </TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {reservationsForSelectedDay.length === 0 ? (
                                                    <TableRow>
                                                        <TableCell
                                                            colSpan={5}
                                                            className="text-center text-muted-foreground"
                                                        >
                                                            No hay reservas para esta fecha.
                                                        </TableCell>
                                                    </TableRow>
                                                ) : (
                                                    reservationsForSelectedDay.map((r) => (
                                                        <TableRow key={r.id}>
                                                            <TableCell>{r.type}</TableCell>
                                                            <TableCell>{r.start}</TableCell>
                                                            <TableCell>{r.end}</TableCell>
                                                            <TableCell>{r.reason}</TableCell>
                                                            <TableCell className="text-center">
                                                                {r.type === "Miembro" ? (
                                                                    <Button
                                                                        size="sm"
                                                                        type="button"
                                                                        onClick={() => deleteReservation(r.id)}
                                                                        className="text-white bg-red-500 hover:bg-red-600 font-bold border-0 rounded-lg shadow-[0_0_5px_0px_rgba(0,0,0,0)] shadow-gray-400"
                                                                    >
                                                                        Eliminar
                                                                    </Button>
                                                                ) : (
                                                                    <span className="text-muted-foreground">-</span>
                                                                )}
                                                            </TableCell>
                                                        </TableRow>
                                                    ))
                                                )}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </div>
                            </div>


                        </CardContent>
                    </Card>
                </>
            )}
        </div>
    );
}
