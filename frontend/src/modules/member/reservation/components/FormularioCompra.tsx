import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ChevronRight, CreditCard, ChevronLeft } from "lucide-react";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { es } from "date-fns/locale";

import { DateTimePicker } from "@/components/ui/datetime-picker";
import { Reservation } from "../pages/NuevaReserva";
import { useForm } from "@tanstack/react-form";
import { apiReservation } from "@/lib/api/apiReservation";
import { apiBill } from "@/lib/api/apiBill";
import { apiBillDetail } from "@/lib/api/apiBillDetail";
import { error } from "console";
import { reservation } from "@server/src/db/schema/Reservation";
import { Space } from "../pages/NuevaReserva";
import { apiSpaceDayTimeSlotForMember } from "@/lib/api/apiSpaceDayTimeSlotForMember";
import { SpaceDayTimeSlotForMember } from "../pages/NuevaReserva";
import { apiReservationSpaceInscriptionUser } from "@/lib/api/apiReservationSpaceInscription";
import { bill } from "@server/src/db/schema/Bill";
import { billDetail } from "@server/src/db/schema/BillDetail";

interface Props {
    spaceValue: Space;
    reservationValue: Reservation;
    onPurchase: () => void;
    onCancel: () => void;
}

type CardInfo = {
    number: string;
    cvv: string;
    expiry: string;
    name: string;
}


type Bill = {
    finalAmount: string,
    status: 'PENDING' | 'PAID' | 'OVERDUE' | 'CANCELLED',
    description: string,
    createdAt: string,
    dueDate: string,
    userId: number,
}
function obtenerFechaLocalISO(): string {
    const ahora = new Date();
    const año = ahora.getFullYear();
    const mes = String(ahora.getMonth() + 1).padStart(2, '0');
    const dia = String(ahora.getDate()).padStart(2, '0');
    const horas = String(ahora.getHours()).padStart(2, '0');
    const minutos = String(ahora.getMinutes()).padStart(2, '0');
    const segundos = String(ahora.getSeconds()).padStart(2, '0');

    return `${año}-${mes}-${dia}T${horas}:${minutos}:${segundos}`;
}

export default function DialogBody({ spaceValue, reservationValue, onPurchase, onCancel }: Props) {

    const billValue: Bill = {
        finalAmount: (parseFloat(spaceValue.costPerHour) * 2).toString(),
        status: "PAID",
        description: reservationValue.description,
        createdAt: obtenerFechaLocalISO(),
        dueDate: obtenerFechaLocalISO(),
        userId: 2
    }

    const spaceDayTimeSlotForMemberValue: SpaceDayTimeSlotForMember = {
        day: reservationValue.date,
        startHour: reservationValue.startHour,
        endHour: reservationValue.endHour,
        spaceUsed: spaceValue.id
    }


    const form = useForm({
        defaultValues: {
            name: '',
            date: '',
            startHour: '',
            endHour: '',
            capacity: 0,
            allowOutsiders: true,
            description: '',
            spaceId: 0
        },
        onSubmit: async () => {
            console.log('Se esta pusheando la reserva')
            const res = await apiReservationSpaceInscriptionUser.reservationSpaceInscription.$post({
                json: {
                    bill: {
                        finalAmount: (parseFloat(spaceValue.costPerHour) * 2).toString(),
                        status: "PAID",
                        description: reservationValue.description,
                        createdAt: obtenerFechaLocalISO(),
                        dueDate: obtenerFechaLocalISO(),
                        userId: 2 // FALTA AVERIGUAR COMO CONSEGUIR EL USER_ID
                    },
                    billDetail: {
                        price: (parseFloat(spaceValue.costPerHour) * 2).toString(),
                        discount: "0.00",
                        finalPrice: (parseFloat(spaceValue.costPerHour) * 2).toString(),
                        description: spaceValue.description,
                    },
                    inscription: {
                        isCancelled: false,
                        userId: 2, // FALTA AVERIGUAR COMO CONSEGUIR EL USER_ID
                    },
                    reservationInscription: {
                        isCancelled: false,
                    },
                    reservation: {
                        name: reservationValue.name,
                        date: reservationValue.date,
                        startHour: reservationValue.startHour,
                        endHour: reservationValue.endHour,
                        capacity: reservationValue.capacity,
                        allowOutsiders: reservationValue.allowOutsiders,
                        description: reservationValue.description,
                        spaceId: reservationValue.spaceId,
                    }
                }
            });
            if (!res.ok) {
                throw new Error("server error")
            }
            await apiSpaceDayTimeSlotForMember.spaceDayTimeSlotForMember.$post({ json: spaceDayTimeSlotForMemberValue })
            onPurchase()
        }
    })
    // Data for form fields

    // 1) método seleccionado para editar
    const [selectedPayment, setSelectedPayment] = useState<"card" | "">("");

    // 2) Datos guardados de la tarjeta (si el user guardó)
    const [savedCard, setSavedCard] = useState<CardInfo | null>(null);

    // 3) Form fields temporales
    const [cardForm, setCardForm] = useState<CardInfo>({
        number: "",
        cvv: "",
        expiry: "",
        name: "",
    });

    // Handler de Guardar
    const handleSave = () => {
        setSavedCard(cardForm);       // guardo los datos
        setSelectedPayment("");       // cierro el panel de detalle
    };

    const toggleDetail = () => {
        setSelectedPayment(prev => (prev === "card" ? "" : "card"));
        if (savedCard) {
            setCardForm(savedCard);
        }
    };

    const [date, setDate] = React.useState<Date>()

    return (
        <div className="inline-flex flex-col h-[800x] items-center gap-2.5 p-2.5 relative rounded-xl background-custom">
            <div className="flex flex-col w-[720px] items-center relative">
                <h1 className="relative w-fit mt-[-1.00px]  font-bold text-[var(--brand)] text-2xl tracking-[0] leading-[normal] dark:text-[var(--primary)]">
                    Información Personal
                </h1>
            </div>

            {/* Beneficiary Details Section */}
            <div className="flex w-[719px] items-start gap-2.5 pl-1.5 pr-2.5 py-0 relative">
                <div className="inline-flex flex-col h-[22px] items-start gap-2.5 px-2.5 py-0 relative overflow-hidden">
                    <h2 className="relative w-64 mt-[-1.00px]  font-semibold text-[#6c886e] text-xl tracking-[0] leading-[normal] dark:text-[var(--primary)]">
                        Detalle del beneficiario
                    </h2>
                </div>
            </div>

            {/* Form Fields for Beneficiary Details */}
            <div className="flex flex-wrap w-[712px] items-start gap-[0px_0px] px-1.5 py-2.5 relative">
                <div className="inline-flex flex-col items-start gap-2.5 p-2.5 relative">
                    <label className="relative w-[195px] h-4 mt-[-1.00px]  font-normal text-[#142e38] text-base tracking-[0] leading-[normal] whitespace-nowrap dark:text-[var(--primary)]">
                        Tipo de documento
                    </label>
                    <Select>
                        <SelectTrigger className="w-[178px] h-10 bg-white rounded-lg border border-solid border-[#cccccc] ">
                            <SelectValue
                                placeholder="Tipo"
                                className="text-[#aaaaaa]"
                            />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="dni">DNI</SelectItem>
                            <SelectItem value="passport">Pasaporte</SelectItem>
                            <SelectItem value="other">Otro</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="inline-flex flex-col items-start gap-2.5 p-2.5 relative">
                    <label className="relative w-[195px] h-4 mt-[-1.00px]  font-normal text-[#142e38] text-base tracking-[0] leading-[normal] whitespace-nowrap dark:text-[var(--primary)]">
                        Número de documento
                    </label>
                    <Input
                        className="w-[215px] h-10 px-2.5 py-[9px] bg-white rounded-lg border border-solid border-[#cccccc]"
                        placeholder="Número de documento"
                    />
                </div>

                <div className="inline-flex flex-col items-start gap-2.5 p-2.5 relative">
                    <Label htmlFor="fecha" className="relative w-[195px] h-4 mt-[-1.00px]  font-normal text-[#142e38] text-base tracking-[0] leading-[normal] whitespace-nowrap dark:text-[var(--primary)]">
                        Fecha
                    </Label>
                    <div className="border-[#cccccc] dark:border-1 rounded-lg">
                    <DateTimePicker
                        displayFormat={{ hour24: 'dd/MM/yyyy' }}
                        value={date}
                        onChange={setDate}
                        locale={es}
                        granularity="day"
                        className="w-[227px] h-10 px-2.5 py-[9px] bg-white rounded-lg border border-solid border-[#cccccc]"
                    />
                    </div>
                </div>

                <div className="inline-flex flex-col items-start gap-2.5 p-2.5 relative">
                    <label className="w-[105px] relative h-4 mt-[-1.00px]  font-normal text-[#142e38] text-base tracking-[0] leading-[normal] whitespace-nowrap dark:text-[var(--primary)]">
                        Nombres
                    </label>
                    <Input
                        className="w-[330px] h-10 px-2.5 py-[9px] bg-white rounded-lg border border-solid border-[#cccccc]"
                        placeholder="Nombres"
                    />
                </div>

                <div className="flex flex-col w-[347px] items-start gap-2.5 p-2.5 relative">
                    <label className="w-[189px] relative h-4 mt-[-1.00px]  font-normal text-[#142e38] text-base tracking-[0] leading-[normal] whitespace-nowrap dark:text-[var(--primary)]">
                        Apellidos
                    </label>
                    <Input
                        className="w-full h-10 px-2.5 py-[9px] bg-white rounded-lg border border-solid border-[#cccccc]"
                        placeholder="Apellidos"
                    />
                </div>
            </div>

            <Separator className="w-[689px] h-px bg-[#bbbbbb]" />

            {/* Contact Information Section */}
            <div className="h-[22px] pl-1.5 pr-2.5 py-0 flex w-[719px] items-start gap-2.5 relative">
                <div className="inline-flex flex-col h-[22px] items-start gap-2.5 px-2.5 py-0 relative overflow-hidden">
                    <h2 className="relative w-64 mt-[-1.00px]  font-semibold text-[#6c886e] text-xl tracking-[0] leading-[normal] dark:text-[var(--primary)]">
                        Información de Contacto
                    </h2>
                </div>
            </div>

            {/* Form Fields for Contact Information */}
            <div className="flex w-[719px] items-start gap-[53px] px-1.5 py-2.5 relative">
                <div className="inline-flex flex-col items-start gap-2.5 p-2.5 relative">
                    <label className="relative w-[195px] h-4 mt-[-1.00px]  font-normal text-[#142e38] text-base tracking-[0] leading-[normal] whitespace-nowrap dark:text-[var(--primary)]">
                        Correo de contacto
                    </label>
                    <Input
                        className="w-[328px] h-10 px-2.5 py-[9px] bg-white rounded-lg border border-solid border-[#cccccc]"
                        placeholder="Correo electrónico"
                    />
                </div>

                <div className="inline-flex flex-col items-start gap-2.5 p-2.5 relative">
                    <label className="relative w-[195px] h-4 mt-[-1.00px]  font-normal text-[#142e38] text-base tracking-[0] leading-[normal] whitespace-nowrap dark:text-[var(--primary)]">
                        Teléfono de contacto
                    </label>
                    <Input
                        className="w-[285px] h-10 px-2.5 py-[9px] bg-white rounded-lg border border-solid border-[#cccccc]"
                        placeholder="Número de teléfono"
                    />
                </div>
            </div>

            <Separator className="w-[689px] h-px bg-[#bbbbbb]" />

            {/* Payment Information Section */}
            <div className="h-[22px] pl-1.5 pr-2.5 py-0 flex w-[719px] items-start gap-2.5 relative">
                <div className="inline-flex flex-col h-[30px] items-start gap-2.5 px-2.5 py-0 relative overflow-hidden">
                    <h2 className="relative w-64 mt-[-1.00px]  font-semibold text-[#6c886e] text-xl tracking-[0] leading-[normal] dark:text-[var(--primary)]">
                        Método de Pago
                    </h2>
                </div>
            </div>

            {/* Contenedor dos columnas */}
            <div className="flex w-[690px] gap-2.5">
                {/* ← Panel IZQUIERDO */}
                <div className="w-1/2">
                    <Card className=" rounded-lg border border-[#cccccc] dark:bg-[var(--color-gray-900)]">
                        <CardContent className="p-0 dark:bg-[var(--color-gray-900)]">
                            <Button
                                variant="ghost"
                                className="flex items-center justify-between p-4 w-full "
                                onClick={toggleDetail}
                            >
                                <div className="inline-flex items-center gap-3">
                                    <CreditCard className="w-8 h-8" />
                                    <span className="font-semibold text-[#142e38] text-base dark:text-[var(--primary)]">
                                        {savedCard
                                            ? `Tarjeta • **** ${savedCard.number.slice(-4)}`
                                            : "Tarjeta de Débito / Crédito"}
                                    </span>
                                </div>
                                {selectedPayment === "card" ? (
                                    <ChevronLeft className="w-6 h-6" />
                                ) : (
                                    <ChevronRight className="w-6 h-6" />
                                )}
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* → Panel DERECHO: sólo si selectedPayment==="card" */}
                {selectedPayment === "card" && (
                    <div className="w-1/2 ">
                        <Card className="w-[328px] border-[#c5c6cc] dark:bg-[var(--color-gray-900)]">
                            <CardContent className="p-4 flex flex-col gap-4">
                                {/* Form Fields */}
                                <div className="flex flex-col gap-3 w-full">
                                    {/* Card Number */}
                                    <div className="flex flex-col gap-2 w-full">
                                        <label className="font-semibold text-[#142e38] text-sm dark:text-[var(--primary)]">
                                            Número de Tarjeta
                                        </label>
                                        <Input
                                            className="h-12 px-4 rounded-[10px] border-neutral-300"
                                            placeholder="xxxx-xxxx-xxxx-xxxx"
                                            value={cardForm.number}
                                            onChange={e =>
                                                setCardForm(f => ({ ...f, number: e.target.value }))
                                            }
                                        />
                                    </div>

                                    {/* CVV y Expiry */}
                                    <div className="flex gap-4 w-full">
                                        <div className="flex flex-col gap-2 flex-1">
                                            <label className="font-semibold text-[#142e38] text-sm dark:text-[var(--primary)]">
                                                No. CVV/CVC
                                            </label>
                                            <Input
                                                className="h-12 px-4 rounded-[10px] border-neutral-300"
                                                placeholder="000"
                                                value={cardForm.cvv}
                                                onChange={e =>
                                                    setCardForm(f => ({ ...f, cvv: e.target.value }))
                                                }
                                            />
                                        </div>
                                        <div className="flex flex-col gap-2 flex-1">
                                            <label className="font-semibold text-[#142e38] text-sm dark:text-[var(--primary)]">
                                                Válido hasta
                                            </label>
                                            <Input
                                                className="h-12 px-4 rounded-[10px] border-neutral-300"
                                                placeholder="mm/yyyy"
                                                value={cardForm.expiry}
                                                onChange={e =>
                                                    setCardForm(f => ({ ...f, expiry: e.target.value }))
                                                }
                                            />
                                        </div>
                                    </div>

                                    {/* Name */}
                                    <div className="flex flex-col gap-2 w-full">
                                        <label className="font-semibold text-[#142e38] text-sm dark:text-[var(--primary)]">
                                            Nombre
                                        </label>
                                        <Input
                                            className="h-12 px-4 rounded-[10px] border-neutral-300"
                                            placeholder="Nombre"
                                            value={cardForm.name}
                                            onChange={e =>
                                                setCardForm(f => ({ ...f, name: e.target.value }))
                                            }
                                        />
                                    </div>
                                </div>

                                {/* Guardar */}
                                <Button
                                    onClick={handleSave}
                                    className="h-12 w-full bg-[var(--brand)]  text-white font-bold rounded-lg button3-custom"
                                >
                                    Guardar
                                </Button>

                                {/* Guardar para siguientes compras */}
                                <div className="flex items-center gap-[9px]">
                                    <Checkbox id="saveForLater" className="w-6 h-6" />
                                    <label
                                        htmlFor="saveForLater"
                                        className="font-normal text-black text-sm dark:text-[var(--primary)]"
                                    >
                                        Guardar para siguientes compras
                                    </label>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
            <Separator className="w-[689px] h-px bg-[#bbbbbb]" />

            {/* Terms and Conditions */}
            <div className="px-1.5 py-2.5 flex w-[719px] items-start gap-2.5 relative">
                <div className="inline-flex flex-col items-start gap-2.5 p-2.5 relative">
                    <div className="flex w-[510px] items-start gap-2 relative">
                        <Checkbox id="terms" className="w-6 h-6 border-1 dark:border-white rounded-sm" />
                        <label
                            htmlFor="terms"
                            className="relative w-fit mt-[-1.00px]  font-normal text-base tracking-[0] leading-[22.4px] whitespace-nowrap"
                        >
                            <span className="text-[#aaaaaa]">
                                Para continuar debes aceptar{" "}
                            </span>
                            <span className="text-[var(--brand)] underline cursor-pointer">
                                términos y condiciones
                            </span>
                        </label>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex w-[719px] items-center justify-center gap-[86px] px-1.5 py-2.5 relative ">
                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        form.handleSubmit()
                    }}
                >
                    <div className="inline-flex flex-col items-start gap-2.5 p-2.5 px-13 relative">
                        <form.Subscribe
                            selector={(state) => [state.canSubmit, state.isSubmitting]}
                            children={([canSubmit, isSubmitting]) => (
                                <Button type="submit" disabled={!canSubmit} className="w-[242px]  rounded-lg text-white  font-bold text-[13px] h-auto button3-custom">
                                    {isSubmitting ? '...' : 'Realizar compra'}
                                </Button>
                            )}
                        />
                    </div>

                    <div className="inline-flex flex-col items-start gap-2.5 p-2.5 px-13 relative">
                        <Button className="w-[242px]  rounded-lg text-white font-bold text-[13px] h-auto button4-custom" onClick={onCancel}>
                            Cancelar
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}