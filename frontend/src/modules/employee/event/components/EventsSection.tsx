import * as React from "react"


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

import { Badge } from "@/components/ui/badge"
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

// Schema definition
export const schema = z.object({
    id: z.number(),
    name: z.string(),
    date: z.string(),
    spaceUsed: z.string(),
    capacity: z.number(),
    allowOutsiders: z.boolean(),
    startHour: z.string(),
    endHour: z.string(),
    ticketPriceMember: z.number(),
    ticketPriceGuest: z.number(),
    description: z.string(),
    numberOfAssistans: z.number()
})

type EventItem = z.infer<typeof schema>

// Sample data
const data: EventItem[] = [
    { id: 1, name: "Cine al aire libre: Spiderman 2", date: "2025-05-09", spaceUsed: "Zona Picnic 1A", capacity: 30, allowOutsiders: false, startHour: "18:30", endHour: "21:00", ticketPriceMember: 10.00, ticketPriceGuest: 15.00, description: "Proyección al aire libre de la película 'Spiderman 2' bajo las estrellas, con palomitas incluidas.", numberOfAssistans: 22 },
    { id: 2, name: "Torneo de tenis amateur", date: "2025-05-15", spaceUsed: "Cancha Central", capacity: 36, allowOutsiders: true, startHour: "09:00", endHour: "17:00", ticketPriceMember: 20.00, ticketPriceGuest: 0.00, description: "Competencia amistosa de tenis para aficionados de todos los niveles.", numberOfAssistans: 22 },
    { id: 3, name: "Clase de yoga matutina", date: "2025-05-12", spaceUsed: "Sala Multiusos", capacity: 30, allowOutsiders: true, startHour: "07:30", endHour: "08:30", ticketPriceMember: 5.00, ticketPriceGuest: 0.00, description: "Sesión de yoga al amanecer para energizar el cuerpo y la mente.", numberOfAssistans: 22 },
    { id: 4, name: "Taller de pintura al óleo", date: "2025-05-03", spaceUsed: "Sala de Arte", capacity: 32, allowOutsiders: false, startHour: "10:00", endHour: "13:00", ticketPriceMember: 25.00, ticketPriceGuest: 35.00, description: "Aprende técnicas de pintura al óleo de la mano de un artista profesional.", numberOfAssistans: 22 },
    { id: 5, name: "Clase de cocina vegana", date: "2025-05-04", spaceUsed: "Cocina Didáctica", capacity: 38, allowOutsiders: false, startHour: "16:00", endHour: "18:30", ticketPriceMember: 30.00, ticketPriceGuest: 45.00, description: "Descubre recetas veganas saludables y deliciosas en este taller práctico.", numberOfAssistans: 22 },
    { id: 6, name: "Concierto de jazz en terraza", date: "2025-05-10", spaceUsed: "Terraza VIP", capacity: 50, allowOutsiders: false, startHour: "20:00", endHour: "22:30", ticketPriceMember: 40.00, ticketPriceGuest: 60.00, description: "Noche de jazz en vivo en nuestra terraza con vista panorámica.", numberOfAssistans: 22 },
    { id: 7, name: "Clase de pilates nocturna", date: "2025-05-07", spaceUsed: "Sala Fitness 2", capacity: 35, allowOutsiders: true, startHour: "19:00", endHour: "20:00", ticketPriceMember: 8.00, ticketPriceGuest: 0.00, description: "Clase de pilates para relajar cuerpo y mente al final del día.", numberOfAssistans: 22 },
    { id: 8, name: "Partido amistoso de fútbol", date: "2025-05-18", spaceUsed: "Cancha 7", capacity: 32, allowOutsiders: true, startHour: "14:00", endHour: "16:00", ticketPriceMember: 10.00, ticketPriceGuest: 0.00, description: "Encuentro amistoso de fútbol para socios de todas las edades.", numberOfAssistans: 22 },
    { id: 9, name: "Maratón de lectura infantil", date: "2025-05-11", spaceUsed: "Biblioteca", capacity: 35, allowOutsiders: false, startHour: "09:30", endHour: "12:30", ticketPriceMember: 5.00, ticketPriceGuest: 8.00, description: "Fomento de la lectura para niños con cuentos y narraciones en vivo.", numberOfAssistans: 22 },
    { id: 10, name: "Clase de defensa personal", date: "2025-05-14", spaceUsed: "Dojo", capacity: 30, allowOutsiders: true, startHour: "18:00", endHour: "19:30", ticketPriceMember: 15.00, ticketPriceGuest: 0.00, description: "Técnicas básicas de defensa personal para la vida diaria.", numberOfAssistans: 22 },
    { id: 11, name: "Taller de fotografía urbana", date: "2025-05-05", spaceUsed: "Sala Multimedia", capacity: 30, allowOutsiders: false, startHour: "11:00", endHour: "14:00", ticketPriceMember: 20.00, ticketPriceGuest: 30.00, description: "Explora técnicas de fotografía callejera con práctica en exteriores.", numberOfAssistans: 22 },
    { id: 12, name: "Clases de surf indoor", date: "2025-05-20", spaceUsed: "Piscina Olas", capacity: 46, allowOutsiders: false, startHour: "15:00", endHour: "16:00", ticketPriceMember: 12.00, ticketPriceGuest: 18.00, description: "Practica surf en olas generadas por nuestra piscina indoor.", numberOfAssistans: 22 },
    { id: 13, name: "Exhibición de arte local", date: "2025-05-08", spaceUsed: "Galería Principal", capacity: 100, allowOutsiders: false, startHour: "17:00", endHour: "20:00", ticketPriceMember: 0.00, ticketPriceGuest: 5.00, description: "Muestra de obras de artistas emergentes de la región.", numberOfAssistans: 22 },
    { id: 14, name: "Competencia de ajedrez", date: "2025-05-22", spaceUsed: "Sala de Juegos", capacity: 32, allowOutsiders: true, startHour: "10:00", endHour: "16:00", ticketPriceMember: 5.00, ticketPriceGuest: 0.00, description: "Torneo rápido de ajedrez para socios aficionados y expertos.", numberOfAssistans: 22 },
    { id: 15, name: "Clase de zumba", date: "2025-05-02", spaceUsed: "Gimnasio Principal", capacity: 25, allowOutsiders: true, startHour: "08:00", endHour: "09:00", ticketPriceMember: 7.00, ticketPriceGuest: 0.00, description: "Baila y tonifica al ritmo de música latina en esta clase energética.", numberOfAssistans: 22 },
    { id: 16, name: "Torneo de ping pong", date: "2025-05-13", spaceUsed: "Sala de Juegos", capacity: 36, allowOutsiders: true, startHour: "15:00", endHour: "18:00", ticketPriceMember: 8.00, ticketPriceGuest: 0.00, description: "Competencia de ping pong con formato de eliminación directa.", numberOfAssistans: 22 },
    { id: 17, name: "Sesión de meditación guiada", date: "2025-05-06", spaceUsed: "Sala Zen", capacity: 35, allowOutsiders: true, startHour: "07:00", endHour: "07:45", ticketPriceMember: 5.00, ticketPriceGuest: 0.00, description: "Relaja tu mente con ejercicios de meditación y respiración guiada.", numberOfAssistans: 22 },
    { id: 18, name: "Clases de baile salsa", date: "2025-05-16", spaceUsed: "Pista Central", capacity: 20, allowOutsiders: false, startHour: "19:00", endHour: "21:00", ticketPriceMember: 12.00, ticketPriceGuest: 20.00, description: "Aprende los pasos básicos de salsa con instructores profesionales.", numberOfAssistans: 22 },
    { id: 19, name: "Campamento fotográfico", date: "2025-05-17", spaceUsed: "Salón de Conferencias", capacity: 35, allowOutsiders: false, startHour: "08:00", endHour: "17:00", ticketPriceMember: 50.00, ticketPriceGuest: 70.00, description: "Jornada completa de teoría y práctica fotográfica en exteriores.", numberOfAssistans: 22 },
    { id: 20, name: "Clínica de fútbol base", date: "2025-05-19", spaceUsed: "Cancha 2", capacity: 38, allowOutsiders: true, startHour: "10:00", endHour: "12:00", ticketPriceMember: 15.00, ticketPriceGuest: 0.00, description: "Entrenamiento técnico y táctico para jugadores juveniles.", numberOfAssistans: 22 },
    { id: 21, name: "Obra de teatro infantil", date: "2025-05-21", spaceUsed: "Auditorio", capacity: 80, allowOutsiders: false, startHour: "11:00", endHour: "12:30", ticketPriceMember: 8.00, ticketPriceGuest: 12.00, description: "Espectáculo teatral con cuentos y música para los más pequeños.", numberOfAssistans: 22 },
    { id: 22, name: "Clase de spinning", date: "2025-05-23", spaceUsed: "Sala Cycling", capacity: 32, allowOutsiders: true, startHour: "18:30", endHour: "19:15", ticketPriceMember: 9.00, ticketPriceGuest: 0.00, description: "Entrenamiento cardiovascular en bicicleta estática con música motivadora.", numberOfAssistans: 22 }
];


// DataTable component
export default function DataTable() {
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
        []
    )
    const [columnVisibility, setColumnVisibility] =
        React.useState<VisibilityState>({})
    const [rowSelection, setRowSelection] = React.useState({})

    // Columns configuration
    const columns: ColumnDef<EventItem>[] = [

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
            cell: ({ row }) => (
                <div className="text-left pl-1">
                    <span>
                        {row.getValue("date")}
                    </span>
                </div>
            )
        },
        {
            accessorKey: "spaceUsed",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Espacio
                        <ArrowUpDown />
                    </Button>
                )
            },

            cell: ({ row }) => (
                <div className="text-left pl-3">
                    <span>
                        {row.original.spaceUsed}
                    </span>
                </div>

            )
        },
        {
            accessorKey: "capacity",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Inscritos/Capacidad
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-center pr-17">
                    <Badge className="bg-[#318161] dark:text-white">{row.original.numberOfAssistans + "/" + row.getValue("capacity")}</Badge>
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
                        {row.original.allowOutsiders ? "Sí" : "No"}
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
                    <Button size="sm" className="button3-custom text-white" onClick={() => navigate(`/employee-event/eventos/${row.original.id}`)}>
                        Ver más
                    </Button>
                </div>
            ),
        },
    ]

    const table = useReactTable({
        data,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
    })
    const navigate = useNavigate();


    return (
        <div className="w-full ">
            <div className="flex items-center">
                <Input
                    placeholder="Filtrar por nombre..."
                    value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
                    onChange={(event) =>
                        table.getColumn("name")?.setFilterValue(event.target.value)
                    }
                    className="max-w-sm"
                />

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