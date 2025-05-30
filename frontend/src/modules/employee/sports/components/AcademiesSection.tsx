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
import { useQuery } from "@tanstack/react-query";
// import { apiEvent } from "@/lib/api/apiEvent"
import { Download } from "lucide-react"


// Schema definition
export const spaceSchema = z.object({
    id: z.number(),
    name: z.string(),
    inscriptionPriceMember: z.number(),
    inscriptionPriceGuest: z.number(),
    capacity: z.number(),
    description: z.string(),
    allowOutsiders: z.boolean(),
    inscritos: z.number(),
})

export type SpaceItem = z.infer<typeof spaceSchema>


const rawSpaces = [
    { id: 1, name: "Taller de Fotografía", inscriptionPriceMember: 20.0, inscriptionPriceGuest: 30.0, capacity: 25, description: "Aprende técnicas básicas de fotografía", allowOutsiders: true, inscritos: 18 },
    { id: 2, name: "Clases de Yoga", inscriptionPriceMember: 15.5, inscriptionPriceGuest: 25.0, capacity: 20, description: "Sesión de yoga para todos los niveles", allowOutsiders: false, inscritos: 12 },
    { id: 3, name: "Concierto de Jazz", inscriptionPriceMember: 50.0, inscriptionPriceGuest: 70.0, capacity: 100, description: "Noche de jazz en vivo con artistas locales", allowOutsiders: true, inscritos: 75 },
    { id: 4, name: "Charla de Finanzas", inscriptionPriceMember: 10.0, inscriptionPriceGuest: 15.0, capacity: 40, description: "Cómo manejar tu presupuesto personal", allowOutsiders: false, inscritos: 30 },
    { id: 5, name: "Curso de Pintura", inscriptionPriceMember: 25.0, inscriptionPriceGuest: 35.0, capacity: 30, description: "Técnicas de pintura acrílica para principiantes", allowOutsiders: true, inscritos: 22 },
    { id: 6, name: "Seminario de Marketing", inscriptionPriceMember: 30.0, inscriptionPriceGuest: 45.0, capacity: 50, description: "Estrategias digitales para pymes", allowOutsiders: false, inscritos: 40 },
    { id: 7, name: "Torneo de Ajedrez", inscriptionPriceMember: 5.0, inscriptionPriceGuest: 10.0, capacity: 60, description: "Competencia abierta de ajedrez", allowOutsiders: true, inscritos: 55 },
    { id: 8, name: "Clase de Baile", inscriptionPriceMember: 18.0, inscriptionPriceGuest: 28.0, capacity: 25, description: "Ritmos latinos y salsa básica", allowOutsiders: false, inscritos: 20 },
    { id: 9, name: "Cine al Aire Libre", inscriptionPriceMember: 8.0, inscriptionPriceGuest: 12.0, capacity: 80, description: "Proyección de película clásica en el patio", allowOutsiders: true, inscritos: 60 },
    { id: 10, name: "Workshop de Cocina", inscriptionPriceMember: 35.0, inscriptionPriceGuest: 50.0, capacity: 15, description: "Preparación de platos gourmet", allowOutsiders: true, inscritos: 10 },
    { id: 11, name: "Clases de Guitarra", inscriptionPriceMember: 22.0, inscriptionPriceGuest: 30.0, capacity: 10, description: "Introducción a la guitarra acústica", allowOutsiders: false, inscritos: 8 },
    { id: 12, name: "Seminario de IA", inscriptionPriceMember: 40.0, inscriptionPriceGuest: 55.0, capacity: 45, description: "Fundamentos de Inteligencia Artificial", allowOutsiders: false, inscritos: 35 },
    { id: 13, name: "Yoga Avanzado", inscriptionPriceMember: 20.0, inscriptionPriceGuest: 30.0, capacity: 20, description: "Posturas avanzadas y meditación profunda", allowOutsiders: false, inscritos: 18 },
    { id: 14, name: "Tour Gastronómico", inscriptionPriceMember: 60.0, inscriptionPriceGuest: 80.0, capacity: 20, description: "Degustación de comida local", allowOutsiders: true, inscritos: 16 },
    { id: 15, name: "Conferencia Tech", inscriptionPriceMember: 45.0, inscriptionPriceGuest: 65.0, capacity: 100, description: "Tendencias tecnológicas 2025", allowOutsiders: false, inscritos: 90 },
    { id: 16, name: "Maratón 5K", inscriptionPriceMember: 12.0, inscriptionPriceGuest: 18.0, capacity: 200, description: "Carrera recreativa por la ciudad", allowOutsiders: true, inscritos: 180 },
    { id: 17, name: "Club de Lectura", inscriptionPriceMember: 5.0, inscriptionPriceGuest: 8.0, capacity: 15, description: "Discusión mensual de libros", allowOutsiders: false, inscritos: 12 },
    { id: 18, name: "Workshop de Robótica", inscriptionPriceMember: 50.0, inscriptionPriceGuest: 70.0, capacity: 25, description: "Introducción a la robótica educativa", allowOutsiders: false, inscritos: 20 },
    { id: 19, name: "Baile Folklórico", inscriptionPriceMember: 15.0, inscriptionPriceGuest: 22.0, capacity: 30, description: "Clases de danzas tradicionales peruanas", allowOutsiders: true, inscritos: 24 },
    { id: 20, name: "Seminario de Salud", inscriptionPriceMember: 12.0, inscriptionPriceGuest: 18.0, capacity: 50, description: "Hábitos saludables y nutrición", allowOutsiders: false, inscritos: 45 },
    { id: 21, name: "Taller de Escritura", inscriptionPriceMember: 20.0, inscriptionPriceGuest: 30.0, capacity: 20, description: "Escritura creativa y narrativa", allowOutsiders: true, inscritos: 14 },
    { id: 22, name: "Clase de Cerámica", inscriptionPriceMember: 25.0, inscriptionPriceGuest: 35.0, capacity: 15, description: "Modelado y esmaltado de cerámica", allowOutsiders: true, inscritos: 10 },
    { id: 23, name: "Concierto Pop", inscriptionPriceMember: 55.0, inscriptionPriceGuest: 75.0, capacity: 150, description: "Artista invitado en vivo", allowOutsiders: true, inscritos: 120 },
    { id: 24, name: "Taller de Jardinería", inscriptionPriceMember: 18.0, inscriptionPriceGuest: 25.0, capacity: 20, description: "Cultivo de plantas y flores en casa", allowOutsiders: false, inscritos: 17 },
    { id: 25, name: "Charla Motivacional", inscriptionPriceMember: 10.0, inscriptionPriceGuest: 15.0, capacity: 80, description: "Conferencia de desarrollo personal", allowOutsiders: true, inscritos: 65 },
    { id: 26, name: "Tour Cultural", inscriptionPriceMember: 30.0, inscriptionPriceGuest: 45.0, capacity: 25, description: "Recorrido por sitios históricos", allowOutsiders: true, inscritos: 20 },
    { id: 27, name: "Seminario de Fotografía", inscriptionPriceMember: 40.0, inscriptionPriceGuest: 60.0, capacity: 30, description: "Técnicas avanzadas de fotografía", allowOutsiders: false, inscritos: 28 },
    { id: 28, name: "Clases de Dibujo", inscriptionPriceMember: 22.0, inscriptionPriceGuest: 30.0, capacity: 20, description: "Técnicas de dibujo a lápiz y tinta", allowOutsiders: true, inscritos: 16 },
    { id: 29, name: "Maratón Virtual", inscriptionPriceMember: 8.0, inscriptionPriceGuest: 12.0, capacity: 1000, description: "Corre desde donde quieras y registra tu tiempo", allowOutsiders: true, inscritos: 500 },
    { id: 30, name: "Taller de Teatro", inscriptionPriceMember: 28.0, inscriptionPriceGuest: 40.0, capacity: 25, description: "Actuación y técnicas teatral", allowOutsiders: false, inscritos: 18 },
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
            accessorKey: "inscriptionPriceMember",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Precio Socio
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-center pr-11">
                    <span>
                        {`S/ ${row.getValue<number>("inscriptionPriceMember").toFixed(2)}`}
                    </span>
                </div>
            )
        },
        {
            accessorKey: "inscriptionPriceGuest",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Precio Invitado
                        <ArrowUpDown />
                    </Button>
                )
            },

            cell: ({ row }) => (
                <div className="text-center pr-7">
                    <span>
                        {!row.original.allowOutsiders ? "–" : `S/ ${row.getValue<number>("inscriptionPriceGuest").toFixed(2)}`}
                    </span>
                </div>

            ),
            // sortingFn custom para agrupar los “–” al final en ascendente
            sortingFn: (rowA, rowB, columnId) => {
                const a = rowA.original.allowOutsiders
                    ? rowA.getValue<number>(columnId)
                    : Number.POSITIVE_INFINITY;
                const b = rowB.original.allowOutsiders
                    ? rowB.getValue<number>(columnId)
                    : Number.POSITIVE_INFINITY;
                return a - b;
            },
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
                    <Badge className="bg-[#318161] dark:text-white">{row.original.inscritos + "/" + row.getValue("capacity")}</Badge>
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
                    <Button size="sm" className="button3-custom text-white" /*onClick={() => navigate(`/employee-sport/eventos/${row.original.id}`)}*/>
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