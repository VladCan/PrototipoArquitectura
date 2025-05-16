import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { z } from "zod"

import { Label } from "@/components/ui/label";
import { NumericFormat } from "react-number-format";
import { format, parseISO } from "date-fns"
import Participantssection from "./Participantssection";
//--------------------------data--------------------------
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
//--------------------------data--------------------------


interface Props {
    evento: EventItem
    onRequestDeleteParticipant: (id: number, nombre: string) => void;
}


export default function EventInfoSection({ evento, onRequestDeleteParticipant }: Props) {
    // Form field data
    const date = parseISO(evento.fecha)
    return (
        <div className="flex flex-col items-start lg:flex-col w-full">
            <div className="inline-flex items-center gap-2.5 px-0 py-5">
                <h1 className="w-fit mt-[-1.00px]  font-bold text-[var(--brand)] text-3xl tracking-[0] leading-normal dark:text-[var(--primary)]">
                    Información del evento
                </h1>
            </div>

            <CardContent className="flex flex-col lg:flex-row gap-8 w-full">
                <div className="flex flex-col items-center justify-center gap-2.5 p-2.5 md:w-2/5 ">
                    <AspectRatio ratio={16 / 9} className="w-full bg-muted rounded-lg overflow-hidden">
                        <img
                            src="\images\eventpage\event_0.jpg"
                            alt="Event image"
                            className="h-full w-full object-cover"
                        />
                    </AspectRatio>
                </div>
                <div className="flex flex-wrap px-5 p-2.5 gap-y-5 md:w-3/5">
                    {/* First row of form fields */}
                    <div className="flex flex-wrap  w-full gap-x-11 gap-y-5">
                        <div className="space-y-2 w-[150px]">
                            <Label
                                htmlFor="fecha"
                                className="font-normal  text-base"
                            >
                                Fecha
                            </Label>
                            <Input
                                id="fecha"
                                value={format(date, "dd-MM-yyyy")}
                                disabled
                                className="h-10  bg-white rounded-lg border-[#cccccc] text-left font-normal"
                            />
                        </div>

                        <div className="space-y-2 w-[130px]">
                            <Label htmlFor="horaInicio" className="font-normal  text-base">
                                Hora Inicio
                            </Label>
                            <div className="relative">
                                <Input
                                    id="horaInicio"
                                    type="time"               // Cambia aquí
                                    value={evento.horaInicio}
                                    disabled
                                    step="60"                // Paso de 1 minuto (60 s)
                                    className="h-10  bg-white rounded-lg border-[#cccccc]"
                                />
                            </div>
                        </div>

                        <div className="space-y-2 w-[130px]">
                            <Label htmlFor="horaFin" className="font-normal text-base">
                                Hora Fin
                            </Label>
                            <div className="relative">
                                <Input
                                    id="horaFin"
                                    type="time"               // Cambia aquí
                                    value={evento.horaFin}
                                    disabled
                                    step="60"                // Paso de 1 minuto
                                    className="h-10  bg-white rounded-lg border-[#cccccc]"
                                />
                            </div>
                        </div>
                        <div className="space-y-2 w-[130px]">
                            <Label
                                htmlFor="capacidad"
                                className="font-normal  text-base"
                            >
                                Capacidad
                            </Label>
                            <Input
                                id="capacidad"
                                placeholder="Capacidad"
                                value={evento.capacidad}
                                disabled
                                className="h-10 bg-white rounded-lg border-[#cccccc]"
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap  w-full gap-x-11 gap-y-5">
                        <div className="space-y-2 w-[150px]">
                            <Label
                                htmlFor="espacio"
                                className="font-normal  text-base"
                            >
                                Espacio
                            </Label>
                            <Input
                                id="espacio"
                                placeholder="espacio"
                                value={evento.espacio}
                                disabled
                                className="h-10 bg-white rounded-lg border-[#cccccc] text-left font-normal "
                            />
                        </div>
                        <div className="space-y-2 w-[130px]">
                            <Label
                                htmlFor="precioSocio"
                                className="font-normal  text-base"
                            >
                                Precio Socio
                            </Label>
                            <NumericFormat
                                id="precioSocio"
                                value={evento.precioSocio}
                                // => values.formattedValue incluye el "S/ " y separadores
                                decimalSeparator="."
                                decimalScale={2}
                                fixedDecimalScale
                                prefix="S/ "
                                placeholder="S/ 0.00"
                                disabled
                                className="h-10 w-full  rounded-lg border border-[#cccccc] px-2 bg-gray-100 text-gray-500 disabled:opacity-70 dark:bg-[var(--color-gray-800)]"
                            />
                        </div>
                        {!evento.soloSocios && (
                            <div className="space-y-2 w-[130px]">
                                <Label
                                    htmlFor="precioExterno"
                                    className="font-normal text-base"
                                >
                                    Precio Externo
                                </Label>
                                <NumericFormat
                                    id="precioExterno"
                                    value={evento.precioExterno}
                                    disabled
                                    decimalSeparator="."
                                    decimalScale={2}
                                    fixedDecimalScale
                                    prefix="S/ "
                                    placeholder="S/ 0.00"
                                    className="h-10 w-full rounded-lg border border-[#cccccc] px-2 bg-gray-100 text-gray-500 disabled:opacity-70 dark:bg-[var(--color-gray-800)]"
                                />
                            </div>
                        )}
                    </div>
                    <div className="flex flex-wrap  w-full gap-x-11 gap-y-5">
                        <div className="space-y-2 w-full ">
                            <Label
                                htmlFor="descripcion"
                                className="font-normal  text-base"
                            >
                                Descripción
                            </Label>
                            <Textarea
                                id="descripcion"
                                value={evento.descripcion}
                                disabled
                                className="h-10 bg-white rounded-lg border-[#cccccc] break-all"
                            />
                        </div>
                    </div>

                </div>
            </CardContent>
            <div className="inline-flex items-center gap-2.5 px-0 py-5 ">
                <h1 className="w-fit mt-[-1.00px]  font-bold text-[var(--brand)] text-3xl tracking-[0] leading-normal dark:text-[var(--primary)]">
                    Lista de participantes
                </h1>
            </div>
            <Card className="flex flex-col lg:flex-row gap-8 w-full card-custom">
                <CardContent className="w-full">
                    <Participantssection evento={evento} onRequestDeleteParticipant={onRequestDeleteParticipant} />
                </CardContent>
            </Card>
        </div>
    );
}