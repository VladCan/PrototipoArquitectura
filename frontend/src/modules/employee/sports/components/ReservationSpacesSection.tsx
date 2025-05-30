import * as React from "react"

import { useQuery } from "@tanstack/react-query"
import { getReservationsBySpaceId } from "@/lib/api/apiSpace"
import { ArrowUpDown, } from "lucide-react"
import {
    ColumnDef,
    ColumnFiltersState,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table"
import {
    ChevronLeftIcon,
    ChevronRightIcon,
    ChevronsLeftIcon,
    ChevronsRightIcon,
} from "lucide-react"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { useNavigate } from 'react-router-dom';
import { Download } from "lucide-react"
import { format, parseISO } from "date-fns";



// Schema definition
export const reservationSchema = z.object({
    id: z.number(),
    name: z.string(),
    date: z.date(),
    startHour: z.string(),  // formato "HH:MM"
    endHour: z.string(),  // formato "HH:MM"
    capacity: z.number(),
    allowOutsiders: z.boolean(),
    description: z.string(),
});

export type reservationItem = z.infer<typeof reservationSchema>

export type ReservationInfo = {
    id: number;
    name: string;
    lastname: string;
    startHour: string;  // ISO date string, p.ej. "2025-05-30T20:00:00.000Z"
    endHour: string;    // ISO date string
    isCancelled: boolean;
};

const rawReserv = [
    { id: 1, name: "Juan Pérez", date: new Date("2025-06-01"), startHour: "09:00", endHour: "11:00", capacity: 15, allowOutsiders: false, description: "Reunión de proyecto A." },
    { id: 2, name: "María Gómez", date: new Date("2025-06-02"), startHour: "10:00", endHour: "12:00", capacity: 10, allowOutsiders: true, description: "Capacitación de equipo." },
    { id: 3, name: "Equipo Ventas", date: new Date("2025-06-03"), startHour: "08:30", endHour: "09:30", capacity: 20, allowOutsiders: false, description: "Briefing semanal." },
    { id: 4, name: "TecnoCorp S.A.", date: new Date("2025-06-04"), startHour: "14:00", endHour: "16:00", capacity: 25, allowOutsiders: true, description: "Presentación comercial." },
    { id: 5, name: "RRHH", date: new Date("2025-06-05"), startHour: "11:00", endHour: "13:00", capacity: 12, allowOutsiders: false, description: "Taller de bienestar." },
    { id: 6, name: "Ana Castillo", date: new Date("2025-06-06"), startHour: "09:15", endHour: "10:15", capacity: 8, allowOutsiders: false, description: "Entrevista de selección." },
    { id: 7, name: "Consultores XYZ", date: new Date("2025-06-07"), startHour: "13:00", endHour: "15:00", capacity: 30, allowOutsiders: true, description: "Revisión de contrato." },
    { id: 8, name: "Carlos Ramírez", date: new Date("2025-06-08"), startHour: "16:00", endHour: "17:30", capacity: 5, allowOutsiders: false, description: "Mentoría one-on-one." },
    { id: 9, name: "Logística Perú", date: new Date("2025-06-09"), startHour: "10:30", endHour: "12:30", capacity: 18, allowOutsiders: true, description: "Coordinación de envíos." },
    { id: 10, name: "Laura Medina", date: new Date("2025-06-10"), startHour: "08:00", endHour: "09:00", capacity: 6, allowOutsiders: false, description: "Revisión de KPIs." },
    { id: 11, name: "Equipo Marketing", date: new Date("2025-06-11"), startHour: "15:00", endHour: "17:00", capacity: 22, allowOutsiders: false, description: "Estrategia digital." },
    { id: 12, name: "Innovatech Ltda.", date: new Date("2025-06-12"), startHour: "12:00", endHour: "14:00", capacity: 28, allowOutsiders: true, description: "Demo de producto." },
    { id: 13, name: "Sofía Herrera", date: new Date("2025-06-13"), startHour: "09:45", endHour: "11:15", capacity: 10, allowOutsiders: false, description: "Revisión informe Q2." },
    { id: 14, name: "Finanzas Corp.", date: new Date("2025-06-14"), startHour: "14:30", endHour: "16:00", capacity: 16, allowOutsiders: false, description: "Análisis presupuestal." },
    { id: 15, name: "Luis Torres", date: new Date("2025-06-15"), startHour: "11:00", endHour: "12:00", capacity: 7, allowOutsiders: true, description: "Reunión con cliente." },
    { id: 16, name: "Equipo TI", date: new Date("2025-06-16"), startHour: "08:00", endHour: "10:00", capacity: 12, allowOutsiders: false, description: "Mantenimiento servidor." },
    { id: 17, name: "Consultora ABC", date: new Date("2025-06-17"), startHour: "13:30", endHour: "15:30", capacity: 20, allowOutsiders: true, description: "Workshop innovación." },
    { id: 18, name: "Estudiantes UX", date: new Date("2025-06-18"), startHour: "10:00", endHour: "12:00", capacity: 25, allowOutsiders: false, description: "Clase de diseño." },
    { id: 19, name: "Periodismo Hoy", date: new Date("2025-06-19"), startHour: "15:00", endHour: "17:00", capacity: 30, allowOutsiders: true, description: "Entrevista con CEO." },
    { id: 20, name: "Mariana Ruiz", date: new Date("2025-06-20"), startHour: "09:00", endHour: "10:30", capacity: 9, allowOutsiders: false, description: "Feedback personal." },
    { id: 21, name: "Proyectos Digitales", date: new Date("2025-06-21"), startHour: "14:00", endHour: "16:00", capacity: 18, allowOutsiders: false, description: "Kick-off sprint." },
    { id: 22, name: "Alpha Traders", date: new Date("2025-06-22"), startHour: "11:30", endHour: "13:00", capacity: 12, allowOutsiders: true, description: "Análisis de mercados." },
    { id: 23, name: "Dirección General", date: new Date("2025-06-23"), startHour: "08:00", endHour: "09:00", capacity: 5, allowOutsiders: false, description: "Junta directiva." },
    { id: 24, name: "Equipo Legal", date: new Date("2025-06-24"), startHour: "10:00", endHour: "12:00", capacity: 15, allowOutsiders: false, description: "Revisión de contratos." },
    { id: 25, name: "Salud & Bienestar", date: new Date("2025-06-25"), startHour: "13:00", endHour: "14:30", capacity: 20, allowOutsiders: true, description: "Taller de yoga." },
    { id: 26, name: "Carlos Díaz", date: new Date("2025-06-26"), startHour: "15:00", endHour: "16:00", capacity: 8, allowOutsiders: false, description: "Reunión técnica." },
    { id: 27, name: "Redacción Central", date: new Date("2025-06-27"), startHour: "09:00", endHour: "11:00", capacity: 22, allowOutsiders: true, description: "Edición de boletín." },
    { id: 28, name: "Recursos Externos", date: new Date("2025-06-28"), startHour: "12:00", endHour: "14:00", capacity: 18, allowOutsiders: true, description: "Reunión proveedor." },
    { id: 29, name: "Innovacción Lab", date: new Date("2025-06-29"), startHour: "10:30", endHour: "12:30", capacity: 16, allowOutsiders: false, description: "Laboratorio creativo." },
    { id: 30, name: "Director Marketing", date: new Date("2025-06-30"), startHour: "14:00", endHour: "15:00", capacity: 6, allowOutsiders: false, description: "Estrategia campaña." },
] as const

// Parse and validate hardcoded data


export const spaceSchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
    reference: z.string(),
    capacity: z.number(),
    costPerHour: z.string(),
    canBeReserved: z.boolean(),
    isAvailable: z.boolean(),
    type: z.enum(["SPORTS", "LEISURE"]),
})

type spaceItem = z.infer<typeof spaceSchema>

interface Props {
    space: spaceItem
    onRequestDeleteReservation: (id: number, name: string) => void;
}



// DataTable component
export default function DataTable({ space, onRequestDeleteReservation }: Props) {
    // Table states
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})

    const { error: errorTimeSlot, data } = useQuery({
        queryKey: ['get-space-reservations', space.id],
        queryFn: () => getReservationsBySpaceId(space.id.toString()),
        enabled: !!space.id,
    });


    const dataReserv: reservationItem[] =
        data?.map((item: ReservationInfo) => ({
            id: item.id,
            name: `${item.name} ${item.lastname}`,
            date: new Date(item.startHour.split("T")[0]),
            startHour: item.startHour.slice(11, 16),
            endHour: item.endHour.slice(11, 16),
            capacity: 0,
            allowOutsiders: item.isCancelled,
            description: "no hay descripcion",
        })) ?? [];


    // Columns configuration
    const allColumns: ColumnDef<reservationItem>[] = [
        {
            accessorKey: "name",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Nombre
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-left pl-3 ">
                    <span>
                        {row.getValue("name")}
                    </span>
                </div>
            )
        },
        {
            accessorKey: "date",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Fecha
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => {
                // row.getValue("date") puede ser Date o ISO string, lo convertimos a Date
                const raw = row.getValue<unknown>("date");
                const dateObj = raw instanceof Date
                    ? raw
                    : parseISO(String(raw));
                return (
                    <div className="text-left pl-1">
                        <span>{format(dateObj, "dd/MM/yyyy")}</span>
                    </div>
                );
            }
        },
        {
            accessorKey: "startHour",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Hora Inicio
                        <ArrowUpDown />
                    </Button>
                )
            },

            cell: ({ row }) => (
                <div className="text-left pl-10">
                    <span>
                        {row.getValue("startHour")}
                    </span>
                </div>

            )
        },
        {
            accessorKey: "endHour",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Hora Fin
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-left pl-10">
                    <span>{row.getValue("endHour")}</span>
                </div>
            )
        },
        {
            accessorKey: "allowOutsiders",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Solo Socios
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-left pl-12">
                    <span>
                        {row.original.allowOutsiders ? "No" : "Sí"}
                    </span>
                </div>
            ),
            sortingFn: (rowA, rowB, columnId) => {
                // convertimos booleanos a 1/0 para poder restarlos
                const a = rowA.getValue<boolean>(columnId) ? 1 : 0;
                const b = rowB.getValue<boolean>(columnId) ? 1 : 0;
                return a - b;
            },
        },
        {
            id: "acciones",
            cell: ({ row }) => (
                <div className="flex gap-2">
                    <Button size="sm" className="button3-custom text-white" onClick={() => onRequestDeleteReservation(row.original.id, row.original.name)}>
                        Eliminar
                    </Button>
                </div>
            ),
        },
    ]
    const columns = React.useMemo(() => {
        return space.type === "LEISURE" ? allColumns.filter(col => col.id !== "acciones") : allColumns;
    }, [space.type]);

    const dataReservMemo = React.useMemo(() => dataReserv, [dataReserv]); 
    
    const table = useReactTable({
        data: dataReservMemo,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
        },
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
    })

    return (
        <div className="w-full ">
            <div className="w-full flex items-center justify-between ">
                <Input
                    placeholder="Filtrar por nombre..."
                    value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
                    onChange={(event) =>
                        table.getColumn("name")?.setFilterValue(event.target.value)
                    }
                    className="max-w-sm"
                />
                <Button className="h-full text-white font-bold rounded-lg border-0 button3-custom flex items-center">
                    <Download className="mr-2 h-4 w-4" />
                    Exportar
                </Button>
            </div>
            <div className="overflow-auto rounded-lg py-10">
                <Table>
                    <TableHeader >
                        {table.getHeaderGroups().map(headerGroup => (
                            <TableRow key={headerGroup.id}  >
                                {headerGroup.headers.map(header => (
                                    <TableHead key={header.id}>{flexRender(
                                        header.column.columnDef.header,
                                        header.getContext()
                                    )}</TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody >
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map(row => (
                                <TableRow key={row.id}>
                                    {row.getVisibleCells().map(cell => (
                                        <TableCell key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))

                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center"
                                >
                                    No se encontraron resultados.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="flex items-center  px-4 justify-end">
                <div className="flex w-full items-center gap-8 lg:w-fit">
                    <div className="hidden items-center gap-2 lg:flex">
                        <Label htmlFor="rows-per-page" className="text-sm font-medium">
                            Filas por página
                        </Label>
                        <Select
                            value={`${table.getState().pagination.pageSize}`}
                            onValueChange={(value) => {
                                table.setPageSize(Number(value))
                            }}
                        >
                            <SelectTrigger className="w-20" id="rows-per-page">
                                <SelectValue
                                    placeholder={table.getState().pagination.pageSize}
                                />
                            </SelectTrigger>
                            <SelectContent side="top">
                                {[10, 20, 30].map((pageSize) => (
                                    <SelectItem key={pageSize} value={`${pageSize}`}>
                                        {pageSize}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex w-fit items-center justify-center text-sm font-medium">
                        Página {table.getState().pagination.pageIndex + 1} de{" "}
                        {table.getPageCount()}
                    </div>
                    <div className="ml-auto flex items-center gap-2 lg:ml-0">
                        <Button
                            variant="outline"
                            className="hidden h-8 w-8 p-0 lg:flex "
                            onClick={() => table.setPageIndex(0)}
                            disabled={!table.getCanPreviousPage()}
                        >
                            <span className="sr-only">Ir a la primera página</span>
                            <ChevronsLeftIcon />
                        </Button>
                        <Button
                            variant="outline"
                            className="size-8 "
                            size="icon"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            <span className="sr-only">Ir a la página anterior</span>
                            <ChevronLeftIcon />
                        </Button>
                        <Button
                            variant="outline"
                            className="size-8 "
                            size="icon"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            <span className="sr-only">Ir a la página siguiente</span>
                            <ChevronRightIcon />
                        </Button>
                        <Button
                            variant="outline"
                            className="hidden size-8 lg:flex"
                            size="icon"
                            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                            disabled={!table.getCanNextPage()}
                        >
                            <span className="sr-only">Ir a la última página</span>
                            <ChevronsRightIcon />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}