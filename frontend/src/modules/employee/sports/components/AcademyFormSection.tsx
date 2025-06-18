import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import React, { useRef, useState, useMemo } from "react";
import MensajeDeAviso from "./CreateAcademyModal";
import { useNavigate } from 'react-router-dom';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import CreateCourseModal from "./CreateCourseModal";
import type { Schedule, PriceEntry, courseSchema } from "./CreateCourseModal";
import { useQuery } from "@tanstack/react-query";
import { getSpace } from "@/lib/api/apiSpace";

export type SpaceData = {
    id: number;
    name: string;
    description: string;
    reference: string;
    capacity: number;
    urlImage: string;
    costPerHour: string;
    canBeReserved: boolean;
    isAvailable: boolean;
    type: 'LEISURE' | 'SPORTS';
};

import { z } from "zod"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
} from "@/components/ui/form"
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationPrevious,
    PaginationLink,
    PaginationNext,
} from "@/components/ui/pagination";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export type Space = {
    id: number;
    name: string;
};


const data: Space[] = [
    { id: 1, name: "Sala de Conferencias A" },
    { id: 2, name: "Auditorio Principal" },
    { id: 3, name: "Patio Externo" },
];


export const AcademySchema = z.object({
    name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
    deporte: z.string().min(2, { message: "El deporte debe tener al menos 2 caracteres." }),
    description: z.string().nonempty({ message: "La descripción es obligatoria." })
})


export type CourseFormValues = z.infer<typeof courseSchema>;

export type AcademyFormValues = z.infer<typeof AcademySchema>

export type CourseWithSchedules = CourseFormValues & { schedules: Schedule[]; prices: PriceEntry[] };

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


export default function AcademyFormSection() {

    const { isLoading, data } = useQuery({
        queryKey: ['get-all-space'],
        queryFn: () => getSpace(),
    });

    // Form field data
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const [showCourseModal, setShowCourseModal] = useState(false);
    const [courses, setCourses] = useState<CourseWithSchedules[]>([]);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [coursesError, setCoursesError] = useState<string | null>(null);
    // Estados de paginación para la tabla de cursos:
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 5; // puedes ajustar cuántos cursos mostrar por página

    const sortedCourses = useMemo(() => {
        // Ordenamos alfabéticamente por nombre
        return [...courses].sort((a, b) => a.name.localeCompare(b.name));
    }, [courses]);

    // Rebanamos según la página actual
    const pageCount = Math.ceil(sortedCourses.length / pageSize);
    const pagedCourses = useMemo(() => {
        const start = (currentPage - 1) * pageSize;
        return sortedCourses.slice(start, start + pageSize);
    }, [sortedCourses, currentPage]);

    const navigate = useNavigate();

    const form = useForm<AcademyFormValues>({
        resolver: zodResolver(AcademySchema),
        criteriaMode: 'all',
        mode: 'onSubmit',
        defaultValues: {
            name: "",
            deporte: "",
            description: "",
        },
    })

    const { formState, control, handleSubmit } = form;
    const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

    // 4. Funciones de carga de imagen
    const triggerFileSelect = () => fileInputRef.current?.click();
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
                credentials: 'include',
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


    // 6. Efecto para limpiar errores de cursos si ya hay cursos cargados
    React.useEffect(() => {
        if (courses.length > 0 && coursesError) {
            setCoursesError(null);
        }
    }, [courses, coursesError]);

    const allErrors = getAllErrorMessages(formState.errors)
    const { formState: { errors } } = form;

    // 5. Handlers del modal “Éxito” de creación de academia
    const openSuccessModal = () => setShowSuccessModal(true);
    const closeSuccessModal = () => {
        setShowSuccessModal(false);
        navigate("/employee-sport/academias");
    };
    const [isSubmitting, setIsSubmitting] = useState(false);

    const onSubmitAcademy = async (values: AcademyFormValues) => {
        // 1) Validación: debe haber al menos un curso
        if (courses.length === 0) {
            setCoursesError("Debes agregar al menos un curso antes de crear la academia.");
            return; // Abortamos el envío
        }
        // Si aquí llegamos, hay al menos un curso: limpiamos el posible error
        setCoursesError(null);

        // Aquí podrías hacer un POST a tu servidor con:
        // { ...values, courses } si quieres enviarlos juntos



        console.log("Datos de Academia:", values);
        console.log("Cursos asignados:", courses);
        const updatedValues = {
            ...values,
            sport: values.deporte,
            urlImage: uploadedUrl, // aquí pones el valor que quieres asignar
            isActive: true, 
        };
        console.log(uploadedUrl);
        try {
            console.log("Enviando datos de la academia al backend:", updatedValues);
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academy/new`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    academy: updatedValues,
                    academyCourses: courses,
                })
            });
            if (!res.ok) {
                throw new Error("error")
            }
            console.log("Academia creada correctamente:", updatedValues);
            openSuccessModal();
        }
        catch (err) {
            console.error("Error al crear la academia NOOOOB", err);
        }
        finally {
            setIsSubmitting(false);
        }
    };

    // 7. Funciones para el modal de “Crear curso”
    // Para crear:
    const openCreateCourseModal = () => {
        setEditingIndex(null);
        setShowCourseModal(true);
    };

    // Para editar:
    const openEditCourseModal = (index: number) => {
        setEditingIndex(index);
        setShowCourseModal(true);
    };
    const closeCourseModal = () => setShowCourseModal(false);

    const handleSaveCourse = (courseAndSchedulesAndPrices: CourseWithSchedules) => {
        if (editingIndex === null) {
            setCourses((prev) => [...prev, courseAndSchedulesAndPrices]);
        } else {
            setCourses((prev) => {
                const copy = [...prev];
                copy[editingIndex] = courseAndSchedulesAndPrices;
                return copy;
            });
        }
        setCurrentPage(1);
    };

    // 8. Función para eliminar un curso de la lista
    const handleRemoveCourse = (idx: number) => {
        setCourses((prev) => {
            const next = prev.filter((_, i) => i !== idx);
            // Si al eliminar se vaciaron los cursos de la última página, retrocedemos una página
            const newPageCount = Math.ceil(next.length / pageSize) || 1;
            if (currentPage > newPageCount) {
                setCurrentPage(newPageCount);
            }
            return next;
        });
    };
    const combinedErrors = [
        ...allErrors,
        ...(coursesError ? [coursesError] : []),
    ];

    return (
        // flex flex-col items-center gap-2.5 flex-1
        <div className=" flex flex-col lg:flex-row gap-8 w-full">
            {/* Image upload section */}
            <CardContent className="flex flex-col items-center justify-center gap-2.5 md:w-1/2">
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
            <CardContent className="flex flex-wrap md:w-1/2 w-full justify-center ">
                <Form {...form} >
                    <form onSubmit={form.handleSubmit(onSubmitAcademy)} className="w-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 md:gap-x-20 gap-y-3 md:gap-y-5 w-full">
                            {/* Nombre */}
                            <FormField
                                control={form.control}
                                name="name"

                                render={({ field, fieldState }) => {
                                    const hasError = Boolean(fieldState.error);
                                    return (
                                        <FormItem className="-space-y-1 w-full ">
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
                            <FormField
                                control={form.control}
                                name="deporte"

                                render={({ field, fieldState }) => {
                                    const hasError = Boolean(fieldState.error);
                                    return (
                                        <FormItem className="-space-y-1 w-full">
                                            <FormLabel
                                                htmlFor="deporte"
                                                // Solo la etiqueta se tiñe de rojo cuando hay error
                                                className={`font-normal text-base ${hasError ? "text-red-500" : ""}`}
                                            >
                                                Deporte
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    id="deporte"
                                                    placeholder="Deporte"
                                                    // borde normal incluso si hay error
                                                    className="h-10 bg-white rounded-lg border-[#cccccc]"
                                                    {...field}
                                                />
                                            </FormControl>
                                        </FormItem>
                                    );
                                }}
                            />
                        </div>


                        <div className="flex flex-col gap-y-3 md:gap-y-4 w-full">
                            {/* Descripción Academia*/}
                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem className="-space-y-1 w-full mt-6">
                                        <FormLabel htmlFor="description" className="font-normal text-base">
                                            Descripción
                                        </FormLabel>
                                        <FormControl>
                                            <Textarea id="description" {...field} maxLength={200} className="w-full h-25 bg-white rounded-lg border-[#cccccc] break-all" />
                                        </FormControl>
                                        <p className="text-sm text-muted-foreground text-right">
                                            {field.value.length}/200
                                        </p>
                                    </FormItem>
                                )}
                            />
                            {/* Botón de “Agregar curso” (abre modal) */}
                            <div className="flex justify-start ">
                                <Button
                                    type="button"
                                    className="bg-[var(--brand)] text-white font-bold rounded-lg border-0 button3-custom"
                                    onClick={openCreateCourseModal}
                                >
                                    + Agregar Curso
                                </Button>
                            </div>
                            {/* Tabla que lista los cursos agregados */}
                            {courses.length > 0 && (
                                <>
                                    <h3 className="text-lg font-semibold">Cursos añadidos</h3>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="text-[var(--brand)] font-semibold">Nombre</TableHead>
                                                <TableHead className="text-center text-[var(--brand)] font-semibold">Inicio</TableHead>
                                                <TableHead className="text-center text-[var(--brand)] font-semibold"># Horarios</TableHead>
                                                <TableHead className="text-center text-[var(--brand)] font-semibold">
                                                    # Precios
                                                </TableHead>
                                                <TableHead className="text-center text-[var(--brand)] font-semibold">
                                                    Acciones
                                                </TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {pagedCourses.map((curso, idx) => {
                                                // idx aquí corresponde al índice dentro de `pagedCourses`.
                                                // Para eliminar, calculamos el índice real en `courses`:
                                                const realIndex = courses.findIndex((c) => c === curso);
                                                return (
                                                    <TableRow key={realIndex}>
                                                        <TableCell >{curso.name}</TableCell>
                                                        <TableCell className="text-center">{curso.startDate.toLocaleDateString()}</TableCell>
                                                        <TableCell className="text-center">
                                                            <Badge className="bg-[#318161] dark:text-white" >{curso.schedules.length}</Badge>
                                                        </TableCell>
                                                        <TableCell className="text-center">
                                                            <Badge className="bg-[#318161] dark:text-white">{curso.prices.length}</Badge>
                                                        </TableCell>
                                                        <TableCell className="text-center">
                                                            <Button
                                                                size="sm"
                                                                type="button"
                                                                className="bg-[var(--brand)] text-white font-bold rounded-lg border-0 button3-custom mr-2"
                                                                onClick={() => openEditCourseModal(realIndex)}
                                                            >
                                                                Editar
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                type="button"
                                                                className="text-white bg-red-500 hover:bg-red-600 font-bold border-0 rounded-lg shadow-[0_0_5px_0px_rgba(0,0,0,0)] shadow-gray-400"
                                                                onClick={() => handleRemoveCourse(realIndex)}
                                                            >
                                                                Eliminar
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })}
                                        </TableBody>
                                    </Table>

                                    {/* —— Paginación —— */}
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
                                                        className={
                                                            currentPage === pageCount ? "pointer-events-none opacity-50" : undefined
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
                            <ErrorSummary messages={combinedErrors} />
                            {/* Botón Acción */}
                            <div className="flex flex-col sm:flex-row gap-4 mt-2 justify-center w-full">
                                <Button type="submit" className="h-[43px] bg-[var(--brand)] text-white font-bold rounded-lg border-0 button3-custom" >
                                    Crear Nueva Academia
                                </Button>
                            </div>
                        </div>
                    </form>
                </Form>
            </CardContent>
            {showCourseModal && (
                <div
                    className="fixed inset-0 bg-black/50 z-50 overflow-y-auto flex justify-center items-start py-10"
                    onClick={closeCourseModal}
                >
                    <CreateCourseModal
                        onClose={closeCourseModal}
                        initialData={editingIndex !== null ? courses[editingIndex] : undefined}
                        onSave={(fullData) => {
                            handleSaveCourse(fullData);
                            closeCourseModal();
                        }}
                    />
                </div>
            )}
            {/* Modal para crear curso */}
            {showSuccessModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                    onClick={closeSuccessModal}
                >
                    <MensajeDeAviso onClose={closeSuccessModal} />
                </div>
            )}
        </div>
    );
}