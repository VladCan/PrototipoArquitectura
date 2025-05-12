import * as React from "react"


import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react"
import {
    ColumnDef,
    ColumnFiltersState,
    Row,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFacetedRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table"
import {
    CheckCircle2Icon,
    CheckCircleIcon,
    ChevronDownIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    ChevronsLeftIcon,
    ChevronsRightIcon,
    ColumnsIcon,
    GripVerticalIcon,
    LoaderIcon,
    MoreVerticalIcon,
    PlusIcon,
    TrendingUpIcon,
} from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { toast } from "sonner"
import { z } from "zod"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"


// Schema definition
export const schema = z.object({
    id: z.number(),
    nombre: z.string(),
    fecha: z.string(),
    espacio: z.string(),
    capacidad: z.number(),
    soloSocios: z.boolean(),
})

type EventItem = z.infer<typeof schema>

// Sample data
const data: EventItem[] = [
    { id: 1, nombre: "Cine al aire libre: Spiderman 2", fecha: "2025-05-09", espacio: "Zona Picnic 1A", capacidad: 30, soloSocios: false },
    { id: 2, nombre: "Torneo de tenis amateur", fecha: "2025-05-15", espacio: "Cancha Central", capacidad: 16, soloSocios: true },
    { id: 3, nombre: "Clase de yoga matutina", fecha: "2025-05-12", espacio: "Sala Multiusos", capacidad: 20, soloSocios: true },
    { id: 4, nombre: "Cine al aire libre: Matrix Resurrections", fecha: "2025-05-16", espacio: "Zona Picnic 1B", capacidad: 25, soloSocios: false },
    { id: 5, nombre: "Torneo de fútbol 5", fecha: "2025-05-18", espacio: "Cancha 1", capacidad: 10, soloSocios: true },
    { id: 6, nombre: "Clase de pilates vespertina", fecha: "2025-05-20", espacio: "Sala de Pilates", capacidad: 15, soloSocios: true },
    { id: 7, nombre: "Concierto acústico", fecha: "2025-05-22", espacio: "Auditorio", capacidad: 50, soloSocios: false },
    { id: 8, nombre: "Taller de cocina saludable", fecha: "2025-05-24", espacio: "Cocina Central", capacidad: 12, soloSocios: false },
    { id: 9, nombre: "Cine al aire libre: Dune", fecha: "2025-05-26", espacio: "Zona Picnic 2A", capacidad: 30, soloSocios: false },
    { id: 10, nombre: "Torneo de ping-pong", fecha: "2025-05-28", espacio: "Sala Multiusos", capacidad: 8, soloSocios: true },
    { id: 11, nombre: "Clase de zumba matutina", fecha: "2025-05-30", espacio: "Gimnasio", capacidad: 20, soloSocios: true },
    { id: 12, nombre: "Taller de fotografía", fecha: "2025-06-01", espacio: "Sala de Arte", capacidad: 18, soloSocios: false },
    { id: 13, nombre: "Cine al aire libre: El Gran Gatsby", fecha: "2025-06-03", espacio: "Zona Picnic 2B", capacidad: 30, soloSocios: false },
    { id: 14, nombre: "Torneo de voleibol playa", fecha: "2025-06-05", espacio: "Cancha de Arena", capacidad: 12, soloSocios: true },
    { id: 15, nombre: "Clase de meditación", fecha: "2025-06-07", espacio: "Sala Multiusos", capacidad: 25, soloSocios: true },
    { id: 16, nombre: "Conferencia motivacional", fecha: "2025-06-09", espacio: "Auditorio", capacidad: 100, soloSocios: false },
    { id: 17, nombre: "Taller de cerámica", fecha: "2025-06-11", espacio: "Taller Creativo", capacidad: 10, soloSocios: false },
    { id: 18, nombre: "Cine al aire libre: Jurassic World", fecha: "2025-06-13", espacio: "Zona Picnic 3A", capacidad: 30, soloSocios: false },
    { id: 19, nombre: "Torneo de ajedrez", fecha: "2025-06-15", espacio: "Sala Multiusos", capacidad: 16, soloSocios: true },
    { id: 20, nombre: "Clase de spinning", fecha: "2025-06-17", espacio: "Gimnasio", capacidad: 20, soloSocios: true },
    { id: 21, nombre: "Taller de mixología", fecha: "2025-06-19", espacio: "Bar Central", capacidad: 12, soloSocios: false },
    { id: 22, nombre: "Cine al aire libre: The Batman", fecha: "2025-06-21", espacio: "Zona Picnic 3B", capacidad: 30, soloSocios: false },
    { id: 23, nombre: "Torneo de baloncesto 3x3", fecha: "2025-06-23", espacio: "Cancha 2", capacidad: 6, soloSocios: true },
    { id: 24, nombre: "Clase de crossfit", fecha: "2025-06-25", espacio: "Gimnasio", capacidad: 15, soloSocios: true },
    { id: 25, nombre: "Concierto de jazz", fecha: "2025-06-27", espacio: "Auditorio", capacidad: 60, soloSocios: false },
    { id: 26, nombre: "Taller de pintura", fecha: "2025-06-29", espacio: "Taller Creativo", capacidad: 14, soloSocios: false },
    { id: 27, nombre: "Cine al aire libre: Avatar", fecha: "2025-07-01", espacio: "Zona Picnic 4A", capacidad: 30, soloSocios: false },
    { id: 28, nombre: "Torneo de squash", fecha: "2025-07-03", espacio: "Cancha de Squash", capacidad: 4, soloSocios: true },
    { id: 29, nombre: "Clase de boxeo", fecha: "2025-07-05", espacio: "Gimnasio", capacidad: 18, soloSocios: true },
    { id: 30, nombre: "Taller de escritura creativa", fecha: "2025-07-07", espacio: "Sala de Lectura", capacidad: 20, soloSocios: false },
    { id: 31, nombre: "Cine al aire libre: Señor de los Anillos", fecha: "2025-07-09", espacio: "Zona Picnic 4B", capacidad: 30, soloSocios: false },
    { id: 32, nombre: "Torneo de natación", fecha: "2025-07-11", espacio: "Piscina Olímpica", capacidad: 8, soloSocios: true },
    { id: 33, nombre: "Clase de danza contemporánea", fecha: "2025-07-13", espacio: "Sala Multiusos", capacidad: 22, soloSocios: true },
    { id: 34, nombre: "Conferencia de salud mental", fecha: "2025-07-15", espacio: "Auditorio", capacidad: 80, soloSocios: false },
    { id: 35, nombre: "Taller de jardinería", fecha: "2025-07-17", espacio: "Huerto Urbano", capacidad: 12, soloSocios: false },
    { id: 36, nombre: "Cine al aire libre: Interstellar", fecha: "2025-07-19", espacio: "Zona Picnic 5A", capacidad: 30, soloSocios: false },
    { id: 37, nombre: "Torneo de golf miniatura", fecha: "2025-07-21", espacio: "Mini Golf", capacidad: 10, soloSocios: true },
    { id: 38, nombre: "Clase de salsa", fecha: "2025-07-23", espacio: "Sala de Baile", capacidad: 20, soloSocios: true },
    { id: 39, nombre: "Taller de origami", fecha: "2025-07-25", espacio: "Sala de Arte", capacidad: 15, soloSocios: false },
    { id: 40, nombre: "Concierto pop", fecha: "2025-07-27", espacio: "Auditorio", capacidad: 70, soloSocios: false },
    { id: 41, nombre: "Cine al aire libre: Guardians of the Galaxy", fecha: "2025-07-29", espacio: "Zona Picnic 5B", capacidad: 30, soloSocios: false },
    { id: 42, nombre: "Torneo de bádminton", fecha: "2025-07-31", espacio: "Cancha 3", capacidad: 8, soloSocios: true },
    { id: 43, nombre: "Clase de HIIT", fecha: "2025-08-02", espacio: "Gimnasio", capacidad: 18, soloSocios: true },
    { id: 44, nombre: "Taller de repostería", fecha: "2025-08-04", espacio: "Cocina Central", capacidad: 12, soloSocios: false },
    { id: 45, nombre: "Cine al aire libre: Inception", fecha: "2025-08-06", espacio: "Zona Picnic 6A", capacidad: 30, soloSocios: false },
    { id: 46, nombre: "Torneo de frontenis", fecha: "2025-08-08", espacio: "Frontón", capacidad: 6, soloSocios: true },
    { id: 47, nombre: "Clase de barre", fecha: "2025-08-10", espacio: "Sala de Pilates", capacidad: 16, soloSocios: true },
    { id: 48, nombre: "Conferencia de emprendimiento", fecha: "2025-08-12", espacio: "Auditorio", capacidad: 90, soloSocios: false },
    { id: 49, nombre: "Taller de cómic", fecha: "2025-08-14", espacio: "Sala de Arte", capacidad: 14, soloSocios: false },
    { id: 50, nombre: "Cine al aire libre: The Shawshank Redemption", fecha: "2025-08-16", espacio: "Zona Picnic 6B", capacidad: 30, soloSocios: false },
];


// Columns configuration
const columns: ColumnDef<EventItem>[] = [

    {
        accessorKey: "nombre",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="text-[#318161] font-semibold"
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
                    className="text-[#318161] font-semibold"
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
                    className="text-[#318161] font-semibold"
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
                    className="text-[#318161] font-semibold"
                >
                    Capacidad
                    <ArrowUpDown />
                </Button>
            )
        },
        cell: ({ row }) => (
            <div className="text-center pr-17">
                <Badge className="bg-[#318161]">{row.getValue("capacidad")}</Badge>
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
                    className="text-[#318161] font-semibold"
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
        cell: () => (
            <div className="flex gap-2">
                <Button size="sm" className="bg-[#318161]">Ver más</Button>
            </div>
        ),
    },
]

// DataTable component
export default function DataTable() {
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
        []
    )
    const [columnVisibility, setColumnVisibility] =
        React.useState<VisibilityState>({})
    const [rowSelection, setRowSelection] = React.useState({})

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

    return (
        <div className="w-full">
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