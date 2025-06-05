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
import { useQuery } from "@tanstack/react-query"
import { getAllAcademies } from "@/lib/api/apiAcademy"


// Schema definition
export const AcademySchema = z.object({
    id: z.number(),
    name: z.string(),
    deporte: z.string(),
    numeroCursos: z.number(),
    numeroInscritos: z.number(),
    description: z.string(),
})

export type AcademyType = {
    id: number,
    name: string,
    sport: string,
    urlImage: string,
    description: string,
    numeroInscritos: string,
    numeroCursos: number,
}

export type AcademyItem = z.infer<typeof AcademySchema>


// const rawAcademy = [
//     { id: 1, name: "Taller de Fotografía", deporte: "Fotografía", numeroCursos: 5, numeroInscritos: 120, description: "Taller dedicado a técnicas básicas y avanzadas de fotografía." },
//     { id: 2, name: "Academia de Fútbol Real", deporte: "Fútbol", numeroCursos: 8, numeroInscritos: 200, description: "Entrenamientos profesionales para todas las edades en fútbol." },
//     { id: 3, name: "Centro Natación Splash", deporte: "Natación", numeroCursos: 6, numeroInscritos: 150, description: "Clases de natación recreativa y competitiva para todos los niveles." },
//     { id: 4, name: "Escuela Taekwondo Oro", deporte: "Taekwondo", numeroCursos: 4, numeroInscritos: 80, description: "Entrenamiento en artes marciales con énfasis en Taekwondo." },
//     { id: 5, name: "Academia Basket Pro", deporte: "Baloncesto", numeroCursos: 7, numeroInscritos: 160, description: "Cursos de baloncesto con entrenadores certificados." },
//     { id: 6, name: "Centro de Yoga Serenidad", deporte: "Yoga", numeroCursos: 3, numeroInscritos: 70, description: "Sesiones de yoga para relajación y mejora de la flexibilidad." },
//     { id: 7, name: "Escuela de Tenis Elite", deporte: "Tenis", numeroCursos: 5, numeroInscritos: 140, description: "Clases de tenis para principiantes y jugadores avanzados." },
//     { id: 8, name: "Academia Karate Tiger", deporte: "Karate", numeroCursos: 4, numeroInscritos: 90, description: "Formación en técnicas de Karate y defensa personal." },
//     { id: 9, name: "Taller de Danza Urbana", deporte: "Danza", numeroCursos: 6, numeroInscritos: 110, description: "Clases de danza urbana y coreografías modernas." },
//     { id: 10, name: "Escuela Boxeo Champion", deporte: "Boxeo", numeroCursos: 5, numeroInscritos: 130, description: "Entrenamiento de boxeo amateur y profesional." },
//     { id: 11, name: "Academia de Gimnasia Fusion", deporte: "Gimnasia", numeroCursos: 4, numeroInscritos: 95, description: "Cursos de gimnasia artística y rítmica para niños." },
//     { id: 12, name: "Centro Pilates Equilibrio", deporte: "Pilates", numeroCursos: 3, numeroInscritos: 60, description: "Clases de Pilates enfocadas en fortalecimiento y postura." },
//     { id: 13, name: "Escuela de Voleibol Olímpico", deporte: "Voleibol", numeroCursos: 5, numeroInscritos: 125, description: "Entrenamiento competitivo de voleibol en sala y playa." },
//     { id: 14, name: "Academia Ciclismo Urbano", deporte: "Ciclismo", numeroCursos: 4, numeroInscritos: 85, description: "Clases de ciclismo en ruta y urbano con salidas programadas." },
//     { id: 15, name: "Centro Climbing Vertical", deporte: "Escalada", numeroCursos: 3, numeroInscritos: 75, description: "Pared de escalada y cursos de seguridad para escalar." },
//     { id: 16, name: "Escuela Atletismo Veloz", deporte: "Atletismo", numeroCursos: 5, numeroInscritos: 115, description: "Entrenamientos de pista para pruebas de velocidad y resistencia." },
//     { id: 17, name: "Academia de Rugby Warriors", deporte: "Rugby", numeroCursos: 4, numeroInscritos: 100, description: "Formación en rugby 7s y 15s para todas las categorías." },
//     { id: 18, name: "Centro de Esgrima Estelar", deporte: "Esgrima", numeroCursos: 3, numeroInscritos: 65, description: "Clases de esgrima olímpica con equipamiento profesional." },
//     { id: 19, name: "Escuela de Hockey Patines", deporte: "Hockey", numeroCursos: 4, numeroInscritos: 90, description: "Entrenamiento en hockey sobre patines para competiciones locales." },
//     { id: 20, name: "Academia Skate & Street", deporte: "Skateboarding", numeroCursos: 5, numeroInscritos: 120, description: "Clases de skate en rampas y trucos de calle." },
//     { id: 21, name: "Centro Triatlón Extremo", deporte: "Triatlón", numeroCursos: 3, numeroInscritos: 80, description: "Preparación integral para pruebas de triatlón." },
//     { id: 22, name: "Escuela de Badminton Avanzado", deporte: "Bádminton", numeroCursos: 4, numeroInscritos: 95, description: "Clases avanzadas de bádminton con entrenador profesional." },
//     { id: 23, name: "Academia de Surf Costa Azul", deporte: "Surf", numeroCursos: 3, numeroInscritos: 70, description: "Clases de surf en playas con instructores certificados." },
//     { id: 24, name: "Centro Patinaje Artístico", deporte: "Patinaje", numeroCursos: 4, numeroInscritos: 85, description: "Patinaje artístico sobre hielo y ruedas." },
//     { id: 25, name: "Escuela de Golf Masters", deporte: "Golf", numeroCursos: 3, numeroInscritos: 60, description: "Clases de golf en campo y putting green." },
//     { id: 26, name: "Academia Escalada Paredes", deporte: "Escalada", numeroCursos: 4, numeroInscritos: 90, description: "Entrenamiento en rocódromo para escalada deportiva." },
//     { id: 27, name: "Centro de Pilates Integral", deporte: "Pilates", numeroCursos: 2, numeroInscritos: 50, description: "Pilates reformer y suelo para rehabilitación y tonificación." },
//     { id: 28, name: "Escuela Artes Marciales Zen", deporte: "Artes Marciales", numeroCursos: 5, numeroInscritos: 130, description: "Diversas disciplinas de artes marciales tradicionales." },
//     { id: 29, name: "Academia de Patinaje Rápido", deporte: "Patinaje", numeroCursos: 3, numeroInscritos: 75, description: "Entrenamiento de velocidad y resistencia en patinaje." },
//     { id: 30, name: "Centro de Boxeo Knockout", deporte: "Boxeo", numeroCursos: 4, numeroInscritos: 95, description: "Entrenamiento intensivo en técnicas de boxeo y defensa." }
// ] as const

// // Parse and validate hardcoded data
// const dataAcademy: AcademyItem[] = rawAcademy.map(item => AcademySchema.parse(item))

// DataTable component
export default function DataTable() {
    // Table states
    const [sorting, setSorting] = React.useState<SortingState>([])
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})


    const { isLoading, data: dataAca, refetch } = useQuery({
        queryKey: ['get-all-academy'],
        queryFn: () => getAllAcademies(),
    });


    const rawAcademy = React.useMemo(() => {
        if (!Array.isArray(dataAca)) return [];
        return dataAca.map(academy => ({
            id: academy.id,
            name: academy.name,
            deporte: academy.sport,
            numeroCursos: academy.numeroCursos,
            numeroInscritos: Number(academy.numeroInscritos),
            description: academy.description,
        }));
    }, [dataAca]);


    const dataAcademy = React.useMemo(() => {
        return rawAcademy
            .map(item => AcademySchema.safeParse(item))
            .filter(result => result.success)
            .map(result => result.data)
    }, [rawAcademy]);

    // const dataAcademy: AcademyItem[] = rawAcademy.map(item => AcademySchema.parse(item))

    // Columns configuration
    const columns: ColumnDef<AcademyItem>[] = [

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
            accessorKey: "deporte",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        Deporte
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-left pl-3 ">
                    <span>
                        {row.getValue("deporte")}
                    </span>
                </div>
            )
        },
        {
            accessorKey: "numeroCursos",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        N° Cursos
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-left pl-10">
                    <Badge className="bg-[#318161] dark:text-white">{row.original.numeroCursos}</Badge>
                </div>
            )
        },
        {
            accessorKey: "numeroInscritos",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                        className="text-[var(--brand)] font-semibold"
                    >
                        N° Inscritos
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => (
                <div className="text-left pl-10">
                    <Badge className="bg-[#318161] dark:text-white">{row.original.numeroInscritos}</Badge>
                </div>
            )
        },
        {
            id: "acciones",
            cell: ({ row }) => (
                <div className="flex gap-2">
                    <Button size="sm" className="button3-custom text-white" onClick={() => navigate(`/employee-sport/academias/${row.original.id}`)}>
                        Ver más
                    </Button>
                </div>
            ),
        },
    ]

    const table = useReactTable({
        data: dataAcademy,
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