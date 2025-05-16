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
    nombre: z.string(),
    fecha: z.string(),
    espacio: z.string(),
    capacidad: z.number(),
    soloSocios: z.boolean(),
    horaInicio: z.string(),
    horaFin: z.string(),
    precioSocio: z.number(),
    precioExterno: z.number(),
    descripcion: z.string(),
})

type EventItem = z.infer<typeof schema>

// Sample data
const data: EventItem[] = [
    { id: 1, nombre: "Cine al aire libre: Spiderman 2", fecha: "2025-05-09", espacio: "Zona Picnic 1A", capacidad: 30, soloSocios: false, horaInicio: "18:30", horaFin: "21:00", precioSocio: 10.00, precioExterno: 15.00, descripcion: "Proyección al aire libre de la película 'Spiderman 2' bajo las estrellas, con palomitas incluidas." },
    { id: 2, nombre: "Torneo de tenis amateur", fecha: "2025-05-15", espacio: "Cancha Central", capacidad: 16, soloSocios: true, horaInicio: "09:00", horaFin: "17:00", precioSocio: 20.00, precioExterno: 0.00, descripcion: "Competencia amistosa de tenis para aficionados de todos los niveles." },
    { id: 3, nombre: "Clase de yoga matutina", fecha: "2025-05-12", espacio: "Sala Multiusos", capacidad: 20, soloSocios: true, horaInicio: "07:30", horaFin: "08:30", precioSocio: 5.00, precioExterno: 0.00, descripcion: "Sesión de yoga al amanecer para energizar el cuerpo y la mente." },
    { id: 4, nombre: "Taller de pintura al óleo", fecha: "2025-05-03", espacio: "Sala de Arte", capacidad: 12, soloSocios: false, horaInicio: "10:00", horaFin: "13:00", precioSocio: 25.00, precioExterno: 35.00, descripcion: "Aprende técnicas de pintura al óleo de la mano de un artista profesional." },
    { id: 5, nombre: "Clase de cocina vegana", fecha: "2025-05-04", espacio: "Cocina Didáctica", capacidad: 8, soloSocios: false, horaInicio: "16:00", horaFin: "18:30", precioSocio: 30.00, precioExterno: 45.00, descripcion: "Descubre recetas veganas saludables y deliciosas en este taller práctico." },
    { id: 6, nombre: "Concierto de jazz en terraza", fecha: "2025-05-10", espacio: "Terraza VIP", capacidad: 50, soloSocios: false, horaInicio: "20:00", horaFin: "22:30", precioSocio: 40.00, precioExterno: 60.00, descripcion: "Noche de jazz en vivo en nuestra terraza con vista panorámica." },
    { id: 7, nombre: "Clase de pilates nocturna", fecha: "2025-05-07", espacio: "Sala Fitness 2", capacidad: 15, soloSocios: true, horaInicio: "19:00", horaFin: "20:00", precioSocio: 8.00, precioExterno: 0.00, descripcion: "Clase de pilates para relajar cuerpo y mente al final del día." },
    { id: 8, nombre: "Partido amistoso de fútbol", fecha: "2025-05-18", espacio: "Cancha 7", capacidad: 22, soloSocios: true, horaInicio: "14:00", horaFin: "16:00", precioSocio: 10.00, precioExterno: 0.00, descripcion: "Encuentro amistoso de fútbol para socios de todas las edades." },
    { id: 9, nombre: "Maratón de lectura infantil", fecha: "2025-05-11", espacio: "Biblioteca", capacidad: 25, soloSocios: false, horaInicio: "09:30", horaFin: "12:30", precioSocio: 5.00, precioExterno: 8.00, descripcion: "Fomento de la lectura para niños con cuentos y narraciones en vivo." },
    { id: 10, nombre: "Clase de defensa personal", fecha: "2025-05-14", espacio: "Dojo", capacidad: 20, soloSocios: true, horaInicio: "18:00", horaFin: "19:30", precioSocio: 15.00, precioExterno: 0.00, descripcion: "Técnicas básicas de defensa personal para la vida diaria." },
    { id: 11, nombre: "Taller de fotografía urbana", fecha: "2025-05-05", espacio: "Sala Multimedia", capacidad: 10, soloSocios: false, horaInicio: "11:00", horaFin: "14:00", precioSocio: 20.00, precioExterno: 30.00, descripcion: "Explora técnicas de fotografía callejera con práctica en exteriores." },
    { id: 12, nombre: "Clases de surf indoor", fecha: "2025-05-20", espacio: "Piscina Olas", capacidad: 6, soloSocios: false, horaInicio: "15:00", horaFin: "16:00", precioSocio: 12.00, precioExterno: 18.00, descripcion: "Practica surf en olas generadas por nuestra piscina indoor." },
    { id: 13, nombre: "Exhibición de arte local", fecha: "2025-05-08", espacio: "Galería Principal", capacidad: 100, soloSocios: false, horaInicio: "17:00", horaFin: "20:00", precioSocio: 0.00, precioExterno: 5.00, descripcion: "Muestra de obras de artistas emergentes de la región." },
    { id: 14, nombre: "Competencia de ajedrez", fecha: "2025-05-22", espacio: "Sala de Juegos", capacidad: 32, soloSocios: true, horaInicio: "10:00", horaFin: "16:00", precioSocio: 5.00, precioExterno: 0.00, descripcion: "Torneo rápido de ajedrez para socios aficionados y expertos." },
    { id: 15, nombre: "Clase de zumba", fecha: "2025-05-02", espacio: "Gimnasio Principal", capacidad: 25, soloSocios: true, horaInicio: "08:00", horaFin: "09:00", precioSocio: 7.00, precioExterno: 0.00, descripcion: "Baila y tonifica al ritmo de música latina en esta clase energética." },
    { id: 16, nombre: "Torneo de ping pong", fecha: "2025-05-13", espacio: "Sala de Juegos", capacidad: 16, soloSocios: true, horaInicio: "15:00", horaFin: "18:00", precioSocio: 8.00, precioExterno: 0.00, descripcion: "Competencia de ping pong con formato de eliminación directa." },
    { id: 17, nombre: "Sesión de meditación guiada", fecha: "2025-05-06", espacio: "Sala Zen", capacidad: 15, soloSocios: true, horaInicio: "07:00", horaFin: "07:45", precioSocio: 5.00, precioExterno: 0.00, descripcion: "Relaja tu mente con ejercicios de meditación y respiración guiada." },
    { id: 18, nombre: "Clases de baile salsa", fecha: "2025-05-16", espacio: "Pista Central", capacidad: 20, soloSocios: false, horaInicio: "19:00", horaFin: "21:00", precioSocio: 12.00, precioExterno: 20.00, descripcion: "Aprende los pasos básicos de salsa con instructores profesionales." },
    { id: 19, nombre: "Campamento fotográfico", fecha: "2025-05-17", espacio: "Salón de Conferencias", capacidad: 15, soloSocios: false, horaInicio: "08:00", horaFin: "17:00", precioSocio: 50.00, precioExterno: 70.00, descripcion: "Jornada completa de teoría y práctica fotográfica en exteriores." },
    { id: 20, nombre: "Clínica de fútbol base", fecha: "2025-05-19", espacio: "Cancha 2", capacidad: 18, soloSocios: true, horaInicio: "10:00", horaFin: "12:00", precioSocio: 15.00, precioExterno: 0.00, descripcion: "Entrenamiento técnico y táctico para jugadores juveniles." },
    { id: 21, nombre: "Obra de teatro infantil", fecha: "2025-05-21", espacio: "Auditorio", capacidad: 80, soloSocios: false, horaInicio: "11:00", horaFin: "12:30", precioSocio: 8.00, precioExterno: 12.00, descripcion: "Espectáculo teatral con cuentos y música para los más pequeños." },
    { id: 22, nombre: "Clase de spinning", fecha: "2025-05-23", espacio: "Sala Cycling", capacidad: 12, soloSocios: true, horaInicio: "18:30", horaFin: "19:15", precioSocio: 9.00, precioExterno: 0.00, descripcion: "Entrenamiento cardiovascular en bicicleta estática con música motivadora." }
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
            accessorKey: "nombre",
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
                        {row.getValue("nombre")}
                    </span>
                </div>
            )
        },
        {
            accessorKey: "fecha",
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
                        {row.getValue("fecha")}
                    </span>
                </div>
            )
        },
        {
            accessorKey: "espacio",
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
                        {row.original.espacio}
                    </span>
                </div>

            )
        },
        {
            accessorKey: "capacidad",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Capacidad
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-center pr-17">
                    <Badge className="bg-[#318161] dark:text-white">{row.getValue("capacidad")}</Badge>
                </div>
            )
        },
        {
            accessorKey: "soloSocios",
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
                        {row.original.soloSocios ? "Sí" : "No"}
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
                    value={(table.getColumn("nombre")?.getFilterValue() as string) ?? ""}
                    onChange={(event) =>
                        table.getColumn("nombre")?.setFilterValue(event.target.value)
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