import { Card } from "@/components/ui/card";
import { getInscriptionCost, getInscriptionSummary, InscriptionCostType } from "../utils/utils";
import { Member, Outsider } from "../types/Person";
import DesplegableTarjeta from "@/modules/member/events/pages/event-payment/components/DesplegableTarjeta";
import { type AcademyCourse, type EventInfo } from "../types/Activities";
import { type PaymentMethod } from "../types/Payment";
import { useCallback, useRef, useState } from "react";
// import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

type BaseProps = {
    registeredMembers: Member[],
    registeredOutsiders: Outsider[]
    onCancel: () => void,
}

type PropsPagoInscripcion = BaseProps & ({
    type: 'event',
    activity: EventInfo
} | {
    type: 'course',
    activity: AcademyCourse,
    pricingIndex: number
})

export default function ModalPagoInscripcion(props : PropsPagoInscripcion ) {
    const { type, activity, registeredMembers, registeredOutsiders, onCancel } = props;
    const pricingIndex = type === 'course' ? props.pricingIndex : undefined;

    const navigate = useNavigate();

    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
    const [loadingPayment, setLoadingPayment] = useState(false);

    const paymentStartedRef = useRef(false);
    
    // const { user } = useUser();

    const handlePayment = useCallback(async () => {
        // Si, de algún modo, un usuario presiona rápido cuando
        // el botón se vuelve a habilitar, esto lo evita, pues
        // paymentStarted se habrá puesto en 'true'
        if (paymentStartedRef.current) return;
        paymentStartedRef.current = true;

        setLoadingPayment(true);

        setTimeout(() => {
            console.log("Pagando...");
            setLoadingPayment(false);
            navigate( type === 'event' ? '/eventos' : '/academias');
        }, 3000);

        // try {
        //     // Aquí puedes extraer los datos si necesitas usar los campos de tarjeta
        //     // const numeroTarjeta = (document.getElementById("NumeroTarjeta") as HTMLInputElement).value;
        //     // const cvv = (document.getElementById("CVV/CVC") as HTMLInputElement).value;
        //     // const fecha = (document.getElementById("FechaVencimiento") as HTMLInputElement).value;
        //     // const nombre = (document.getElementById("Nombre") as HTMLInputElement).value;

        //     const userId = user?.id;

        //     if (!userId) {
        //         throw new Error("No se pudo obtener el ID del usuario autenticado.");
        //     }

        //     const now = new Date().toISOString();
        //     const description = getInscriptionSummary(registeredMembers, registeredOutsiders) + ` "${activity.name}" - Club Bedrock`;
        //     const finalAmount = getInscriptionCost({type: 'event', activity, registeredMembers, registeredOutsiders} as Insci);
        //     const status = "PAID";
        //     const billDetail = registeredMembers?.map(member => {
        //         return {
        //             price: type === 'event' ? activity.ticketPriceMember : activity.inscriptionPriceMember,
        //             finalPrice: type === 'event' ? activity.ticketPriceMember : activity.inscriptionPriceMember,
        //             description: `Inscripción del ${member.memberType}`,
        //             discount: 0
        //         };
        //     });
        //     const inscription = registeredMembers?.map(member => {
        //         return {
        //             isCancelled: false,
        //             userId: member.id,
        //         };
        //     });
        //     const eventInscription = Array.from({ length: registeredMembers?.length || 0 }, () => ({
        //         eventId: event.id,
        //         isCancelled: false,
        //         assisted: true
        //     }));

        //     const payload = {
        //         bill: {
        //             finalAmount: finalAmount,
        //             status,
        //             description,
        //             createdAt: now,
        //             dueDate: now,
        //             userId,
        //         },
        //         billDetails: billDetail,
        //         inscriptions: inscription,
        //         eventInscriptions: eventInscription,
        //     }
        //     console.log("Payload de inscripción:", payload);



        //     const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/eventInscription`, {
        //         method: 'POST',
        //         headers: {
        //             'Content-Type': 'application/json',
        //         },
        //         credentials: 'include',
        //         body: JSON.stringify(payload),
        //     });

        //     if (!res.ok) {
        //         const data = await res.json().catch(() => ({}));
        //         throw new Error(data.message || `Error ${res.status}: No se pudo registrar la inscripción`);
        //     }
        //     //const res = await apiEventInscription.eventInscription.$post({ json: payload });
        //     console.log("Respuesta de inscripción:", res);
        //     setTimeout(() => {
        //         setLoadingPayment(false);
        //         navigate("/eventos");
        //     }, 1000);
        // } catch (error) {
        //     console.error("Error al procesar el pago:", error);
        // } finally {
        //     setLoadingPayment(false);
        // }
    }, [navigate, type]);

    return (
        <div className="fixed inset-0 bg-[#000]/60 flex items-center justify-center z-100 h-full">
            <Card className="background-custom rounded-xl shadow-lg w-sm sm:w-2/3 sm:max-w-xl relative p-6">
                {/* Botón X */}
                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-[var(--text-dark)] dark:text-white dark:hover:text-gray-400"
                    onClick={onCancel}
                >
                    &times;
                </button>

                {/* Titulo */}
                <h2 className="text-xl font-bold text-[var(--brand)] text-center">
                    Pago de inscripción
                </h2>
                
                {/* Contenido del panel */}
                <div className="text-[var(--text-dark)] dark:text-[var(--text-dark)]">
                    {/* Detalles de la compra */}
                    <div className="space-y-4 mb-6 border-b border-[#DCDCDC] pb-4">
                        {/* Subtitulo */}
                        <h3 className="text-lg font-semibold text-[var(--brand-light)] dark:text-[var(--brand-light)]">
                            Detalles de la compra
                        </h3>

                        {/* Detalles - contenido */}
                        <div className="flex gap-5">
                            {/* Importe */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Importe:
                                </label>
                                <p>
                                    S/. {getInscriptionCost({ type, activity: type === 'event' ? activity : activity.pricing[pricingIndex], registeredMembers, registeredOutsiders } as InscriptionCostType)} 
                                </p>
                            </div>
                            {/* Concepto */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Concepto:
                                </label>
                                <p>
                                    {getInscriptionSummary(registeredMembers, registeredOutsiders)} "{activity.name}" - Club Bedrock
                                </p>
                            </div>
                        </div>

                    </div>
                    {/* Métodos de pago */}
                    <div className="space-y-4 mb-6">
                        {/* Subtitulo */}
                        <h3 className="text-lg font-semibold text-[var(--brand-light)] dark:text-[var(--brand-light)]">
                            Métodos de pago
                        </h3>
                        {/* Métodos de pago - contenido (solo tarjeta por ahora) */}
                        <div className="bg-gray-100 rounded-md p-4 mx-auto text-[var(--text-dark)] dark:text-[var(--text-dark)]">
                            {/* Tarjeta */}
                            <DesplegableTarjeta
                                paymentMethod={paymentMethod}
                                loadingPayment={loadingPayment}
                                onPay={handlePayment}
                                onToggle={() => setPaymentMethod((prev) => prev ? null : "tarjeta")}
                            />

                            {/* Otros métodos (si llega a haber) */}

                        </div>
                    </div>
                </div>
            </Card>
        </div>
    )
}