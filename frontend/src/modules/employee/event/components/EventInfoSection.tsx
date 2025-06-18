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
    urlImage: z.string()
})
type EventItem = z.infer<typeof schema>
//--------------------------data--------------------------


interface Props {
    evento: EventItem
    onRequestDeleteParticipant: (id: number, name: string, eve: string, correo: string) => void;
}


export default function EventInfoSection({ evento, onRequestDeleteParticipant }: Props) {
    // Form field data
    const date = parseISO(evento.date)
    console.log(evento)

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
                            src={evento.urlImage}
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
                                htmlFor="date"
                                className="font-normal  text-base"
                            >
                                Fecha
                            </Label>
                            <Input
                                id="date"
                                value={format(date, "dd-MM-yyyy")}
                                disabled
                                className="h-10  bg-white rounded-lg border-[#cccccc] text-left font-normal"
                            />
                        </div>

                        <div className="space-y-2 w-[130px]">
                            <Label htmlFor="startHour" className="font-normal  text-base">
                                Hora Inicio
                            </Label>
                            <div className="relative">
                                <Input
                                    id="startHour"
                                    type="time"               // Cambia aquí
                                    value={`${new Date(new Date(evento.startHour).getTime() + 5 * 60 * 60 * 1000).getHours().toString().padStart(2, '0')}:${new Date(new Date(evento.startHour).getTime() + 5 * 60 * 60 * 1000).getMinutes().toString().padStart(2, '0')}`}
                                    disabled
                                    step="60"                // Paso de 1 minuto (60 s)
                                    className="h-10  bg-white rounded-lg border-[#cccccc]"
                                />
                            </div>
                        </div>

                        <div className="space-y-2 w-[130px]">
                            <Label htmlFor="endHour" className="font-normal text-base">
                                Hora Fin
                            </Label>
                            <div className="relative">
                                <Input
                                    id="endHour"
                                    type="time"               // Cambia aquí
                                    value={`${new Date(new Date(evento.endHour).getTime() + 5 * 60 * 60 * 1000).getHours().toString().padStart(2, '0')}:${new Date(new Date(evento.endHour).getTime() + 5 * 60 * 60 * 1000).getMinutes().toString().padStart(2, '0')}`}
                                    disabled
                                    step="60"                // Paso de 1 minuto
                                    className="h-10  bg-white rounded-lg border-[#cccccc]"
                                />
                            </div>
                        </div>
                        <div className="space-y-2 w-[130px]">
                            <Label
                                htmlFor="capacity"
                                className="font-normal  text-base"
                            >
                                Capacidad
                            </Label>
                            <Input
                                id="capacity"
                                placeholder="Capacidad"
                                value={evento.capacity}
                                disabled
                                className="h-10 bg-white rounded-lg border-[#cccccc]"
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap  w-full gap-x-11 gap-y-5">
                        <div className="space-y-2 w-[150px]">
                            <Label
                                htmlFor="spaceUsed"
                                className="font-normal  text-base"
                            >
                                Espacio
                            </Label>
                            <Input
                                id="spaceUsed"
                                placeholder="espacio"
                                value={evento.spaceUsed}
                                disabled
                                className="h-10 bg-white rounded-lg border-[#cccccc] text-left font-normal "
                            />
                        </div>
                        <div className="space-y-2 w-[130px]">
                            <Label
                                htmlFor="ticketPriceMember"
                                className="font-normal  text-base"
                            >
                                Precio Socio
                            </Label>
                            <NumericFormat
                                id="ticketPriceMember"
                                value={evento.ticketPriceMember}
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
                        {!evento.allowOutsiders && (
                            <div className="space-y-2 w-[130px]">
                                <Label
                                    htmlFor="ticketPriceGuest"
                                    className="font-normal text-base"
                                >
                                    Precio Externo
                                </Label>
                                <NumericFormat
                                    id="ticketPriceGuest"
                                    value={evento.ticketPriceGuest}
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
                                htmlFor="description"
                                className="font-normal  text-base"
                            >
                                Descripción
                            </Label>
                            <Textarea
                                id="description"
                                value={evento.description}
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