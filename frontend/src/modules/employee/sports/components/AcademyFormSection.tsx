import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import React, { useRef, useState } from "react";
import MensajeDeAviso from "./CreateAcademyModal";
import { useNavigate } from 'react-router-dom';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { z } from "zod"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
} from "@/components/ui/form"


export type Space = {
    id: number;
    name: string;
};

const data: Space[] = [
    { id: 1, name: "Sala de Conferencias A" },
    { id: 2, name: "Auditorio Principal" },
    { id: 3, name: "Patio Externo" },
];


const eventSchema = z.object({
    name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
    capacity: z.coerce
        .number({ required_error: "La capacidad es obligatoria." })
        .min(1, { message: "La capacidad debe ser al menos 1." }),
    allowOutsiders: z.boolean(),
    description: z.string().nonempty({ message: "La descripción es obligatoria." })
})

type EventFormValues = z.infer<typeof eventSchema>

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



    // Form field data
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [showModal, setShowModal] = useState(false);

    const navigate = useNavigate();

    const [courses, setCourses] = useState<string[]>([]);
    const [newCourse, setNewCourse] = useState<string>("");

    const handleAddCourse = () => {
        const trimmed = newCourse.trim();
        if (trimmed) {
            setCourses(prev => [...prev, trimmed]);
            setNewCourse("");
        }
    };

    const triggerFileSelect = () => {
        fileInputRef.current?.click();
    };
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) setImageSrc(URL.createObjectURL(file));
    };

    const form = useForm<EventFormValues>({
        resolver: zodResolver(eventSchema),
        criteriaMode: 'all',
        mode: 'onSubmit',
        defaultValues: {
            name: "",
            capacity: undefined,
            allowOutsiders: false,
            description: "",
        },
    })

    const { formState, } = form
    const allErrors = getAllErrorMessages(formState.errors)

    const openModal = () => {
        setShowModal(true);
    };

    const closeSuccess = () => {
        setShowModal(false);
        navigate("/employee-sport/academias");
    };

    const onSubmit = async (values: EventFormValues) => {
        // Aquí manejar el envío del formulario
        openModal();
    };



    return (
        // flex flex-col items-center gap-2.5 flex-1
        <div className=" flex flex-col lg:flex-row gap-8 w-full items-center">
            {/* Image upload section */}
            <CardContent className="flex flex-col items-center justify-center gap-2.5 p-2.5 md:w-1/2">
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
            <CardContent className="flex flex-wrap gap-5 p-2.5 md:w-1/2 justify-center">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} >
                        <div className="flex flex-col md:flex-row gap-y-3 md:gap-y-6 gap-x-5 md:gap-x-10 items-center">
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
                                            <Input id="capacity" type="number" placeholder="Capacidad" {...field} className="h-10 bg-white rounded-lg border-[#cccccc]" />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>


                        <div className="flex flex-col gap-y-3 md:gap-y-6">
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
                                            <Textarea id="description" {...field} maxLength={200} className="h-36 max-w-111 bg-white rounded-lg border-[#cccccc] break-words" />
                                        </FormControl>
                                        <p className="text-sm text-muted-foreground text-right">
                                            {field.value.length}/200
                                        </p>
                                    </FormItem>
                                )}
                            />
                            {/* Add Course */}
                            <div className="flex gap-2 items-center mt-4">
                                <Input
                                    value={newCourse}
                                    onChange={e => setNewCourse(e.target.value)}
                                    placeholder="Nuevo curso"
                                    className="flex-1 h-10 bg-white rounded-lg border-[#cccccc] px-2"
                                />
                                <Button onClick={handleAddCourse} className="h-10">Agregar curso</Button>
                            </div>

                            {/* Courses List */}
                            {courses.length > 0 && (
                                <ul className="mt-4 space-y-2 list-disc list-inside">
                                    {courses.map((course, idx) => (
                                        <li key={idx} className="text-base">{course}</li>
                                    ))}
                                </ul>
                            )}
                            <ErrorSummary messages={allErrors} />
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
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={closeSuccess}>
                    <MensajeDeAviso onClose={closeSuccess} />
                </div>
            )}
        </div>
    );
}