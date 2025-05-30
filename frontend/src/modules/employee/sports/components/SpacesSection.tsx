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
import { Download } from "lucide-react"


// Schema definition
export const spaceSchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
    reference: z.string(),
    capacity: z.number(),
    costPerHour: z.number(),
    canBeReserved: z.boolean(),
    isAvailable: z.boolean(),
    type: z.enum(["SPORTS", "LEISURE"]),
})

export type SpaceItem = z.infer<typeof spaceSchema>


const rawSpaces = [
    { id: 1, name: "Sala de Conferencias A", description: "Espacio equipado para conferencias y reuniones grandes.", reference: "CONF-A01", capacity: 50, costPerHour: 120.5, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 2, name: "Sala de Conferencias B", description: "Sala con capacidad media, ideal para presentaciones.", reference: "CONF-B02", capacity: 40, costPerHour: 100.0, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 3, name: "Sala de Reuniones VIP", description: "Sala premium con mobiliario ejecutivo y conexión multimedia.", reference: "MR-VIP03", capacity: 20, costPerHour: 200.75, canBeReserved: true, isAvailable: false, type: "LEISURE" },
    { id: 4, name: "Auditorio Principal", description: "Gran auditorio con sistema de sonido profesional.", reference: "AUD-001", capacity: 200, costPerHour: 300.0, canBeReserved: false, isAvailable: false, type: "LEISURE" },
    { id: 5, name: "Auditorio Secundario", description: "Auditorio secundario para eventos de mediano formato.", reference: "AUD-002", capacity: 120, costPerHour: 250.5, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 6, name: "Patio Externo", description: "Área al aire libre ideal para eventos sociales.", reference: "OUT-001", capacity: 100, costPerHour: 80.75, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 7, name: "Jardín Central", description: "Espacio con jardinería para una atmósfera relajante.", reference: "OUT-002", capacity: 60, costPerHour: 90.0, canBeReserved: true, isAvailable: false, type: "LEISURE" },
    { id: 8, name: "Terraza Panorámica", description: "Terraza con vista a la ciudad, para pequeños cócteles.", reference: "OUT-003", capacity: 50, costPerHour: 110.25, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 9, name: "Sala de Talleres", description: "Espacio flexible para talleres y actividades prácticas.", reference: "MR-004", capacity: 30, costPerHour: 95.5, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 10, name: "Aula de Capacitación", description: "Aula equipada con pizarras y proyectores.", reference: "IN-101", capacity: 35, costPerHour: 70.0, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 11, name: "Sala de Juntas Ejecutiva", description: "Sala exclusiva para juntas ejecutivas.", reference: "MR-005", capacity: 15, costPerHour: 180.0, canBeReserved: true, isAvailable: false, type: "SPORTS" },
    { id: 12, name: "Gimnasio", description: "Área acondicionada con equipo de ejercicio.", reference: "IN-102", capacity: 25, costPerHour: 60.0, canBeReserved: false, isAvailable: true, type: "SPORTS" },
    { id: 13, name: "Sala de Exposiciones", description: "Espacio para exhibir arte y presentaciones.", reference: "IN-103", capacity: 80, costPerHour: 140.5, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 14, name: "Espacio de Coworking", description: "Mesas compartidas para trabajo colaborativo.", reference: "IN-104", capacity: 20, costPerHour: 50.0, canBeReserved: true, isAvailable: false, type: "LEISURE" },
    { id: 15, name: "Lobby Principal", description: "Lobby con área de recepción y espera.", reference: "IN-105", capacity: 30, costPerHour: 55.0, canBeReserved: false, isAvailable: true, type: "LEISURE" },
    { id: 16, name: "Cafetería", description: "Zona de comedor con mesas y servicio de café.", reference: "IN-106", capacity: 40, costPerHour: 65.25, canBeReserved: false, isAvailable: true, type: "SPORTS" },
    { id: 17, name: "Salón Social", description: "Espacio social para eventos privados.", reference: "IN-107", capacity: 60, costPerHour: 85.0, canBeReserved: true, isAvailable: false, type: "SPORTS" },
    { id: 18, name: "Sala de Ensayos", description: "Espacio insonorizado para música y ensayos.", reference: "IN-108", capacity: 20, costPerHour: 100.0, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 19, name: "Rooftop Lounge", description: "Lounge al aire libre en la azotea.", reference: "OUT-004", capacity: 45, costPerHour: 130.0, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 20, name: "Lobby Secundario", description: "Entrada alternativa con área de descanso.", reference: "IN-109", capacity: 25, costPerHour: 45.0, canBeReserved: false, isAvailable: true, type: "SPORTS" },
    { id: 21, name: "Sala de Proyecciones", description: "Sala con pantalla grande y sistema de proyección.", reference: "IN-110", capacity: 70, costPerHour: 150.5, canBeReserved: true, isAvailable: false, type: "LEISURE" },
    { id: 22, name: "Estacionamiento Cubierto", description: "Zona de estacionamiento techado.", reference: "OUT-005", capacity: 100, costPerHour: 20.0, canBeReserved: false, isAvailable: true, type: "SPORTS" },
    { id: 23, name: "Sala de Juegos", description: "Espacio con mesas de juego y entretenimiento.", reference: "IN-111", capacity: 15, costPerHour: 75.0, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 24, name: "Zona de Descanso", description: "Área de descanso con sillones y plantas.", reference: "IN-112", capacity: 10, costPerHour: 40.0, canBeReserved: false, isAvailable: true, type: "SPORTS" },
    { id: 25, name: "Sala de Lectura", description: "Espacio silencioso con estanterías y mesas.", reference: "IN-113", capacity: 20, costPerHour: 60.0, canBeReserved: true, isAvailable: false, type: "SPORTS" },
    { id: 26, name: "Aula Magna", description: "Gran aula para seminarios y conferencias.", reference: "AUD-003", capacity: 150, costPerHour: 275.0, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 27, name: "Laboratorio de Computo", description: "Aula con estaciones de trabajo informático.", reference: "IN-114", capacity: 25, costPerHour: 90.0, canBeReserved: true, isAvailable: true, type: "SPORTS" },
    { id: 28, name: "Sala de Conferencias C", description: "Sala adicional para conferencias pequeñas.", reference: "CONF-C03", capacity: 30, costPerHour: 110.0, canBeReserved: true, isAvailable: false, type: "LEISURE" },
    { id: 29, name: "Auditorio Pequeño", description: "Auditorio compacto para grupos reducidos.", reference: "AUD-004", capacity: 80, costPerHour: 180.0, canBeReserved: true, isAvailable: true, type: "LEISURE" },
    { id: 30, name: "Aula de Seminarios", description: "Aula versátil para seminarios académicos.", reference: "MR-006", capacity: 40, costPerHour: 95.0, canBeReserved: true, isAvailable: true, type: "LEISURE" },
] as const

// Parse and validate hardcoded data
const dataEvent: SpaceItem[] = rawSpaces.map(item => spaceSchema.parse(item))

// DataTable component
export default function DataTable() {
    // Table states
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})


    // Columns configuration
    const columns: ColumnDef<SpaceItem>[] = [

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
            accessorKey: "type",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Tipo
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-left pl-3">
                    <span>
                        {row.getValue("type")}
                    </span>
                </div>
            )
        },
        {
            accessorKey: "reference",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Referencia
                        <ArrowUpDown />
                    </Button>
                )
            },

            cell: ({ row }) => (
                <div className="text-left pl-3">
                    <span>
                        {row.getValue("reference")}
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
                        Capacidad
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-center pr-17">
                    <Badge className="bg-[#318161] dark:text-white">{row.getValue("capacity")}</Badge>
                </div>
            )
        },
        {
            accessorKey: "canBeReserved",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        ¿Reservable?
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-left pl-12">
                    <span>
                        {row.original.canBeReserved ? "No" : "Sí"}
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
                    <Button size="sm" className="button3-custom text-white" onClick={() => navigate(`/employee-sport/espacios/${row.original.id}`)}>
                        Ver más
                    </Button>
                </div>
            ),
        },
    ]

    const table = useReactTable({
        data: dataEvent,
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
    const navigate = useNavigate();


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