import { Accordion } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import DesplegableTarjeta from "@/shared/components/DesplegableTarjeta";
import { useUser } from "@/shared/context/UserContext";
import { useCallback, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCourseInscriptionContext } from "../components/CourseInscriptionContext";

type PaymentCourseInscriptionModalProps = {
    onClose: () => void
}

export default function PaymentCourseInscriptionModal({ onClose }: PaymentCourseInscriptionModalProps) {
    const navigate = useNavigate();
    const [loadingPayment, setLoadingPayment] = useState(false);
    const {
        course,
        newInscriptions,
        newInscriptionsTotalCost,
        cancelledInscriptions,
        cancelledInscriptionsRefund
    } = useCourseInscriptionContext();;

    const inscriptionDescription = useMemo(() => {
        const inscriptionDetail: string[] = [];
        if(newInscriptions.length > 0) inscriptionDetail.push(`${newInscriptions.length} inscripcion(es)`);
        if(cancelledInscriptions.length > 0) inscriptionDetail.push(`${cancelledInscriptions.length} anulacion(es)`);

        return `${course.name} (${inscriptionDetail.join(" y ")}) - Club Bedrock`;
    }, [cancelledInscriptions.length, course.name, newInscriptions.length])

    const paymentStartedRef = useRef(false);
    
    const { user } = useUser();

    const handlePayment = useCallback(async () => {
        // Si, de algún modo, un usuario presiona rápido cuando
        // el botón se vuelve a habilitar, esto lo evita, pues
        // paymentStarted se habrá puesto en 'true'
        if (paymentStartedRef.current) return;
        paymentStartedRef.current = true;

        setLoadingPayment(true);
        
        try {
            const userId = user?.id;

            if (!userId) throw new Error("No se pudo obtener el ID del usuario autenticado.");

            // - Registrar nuevas inscripciones
            // - Descontar reembolso (?) => Consultar con PO

            // const now = new Date().toISOString();
            // const description = getInscriptionSummary(registeredMembers, registeredOutsiders) + ` "${activity.name}" - Club Bedrock`;
            // const act = type === 'event' ? activity : pricing;
            // const finalAmount = getInscriptionCost({
            //     type,
            //     activity: act,
            //     registeredMembers,
            //     registeredOutsiders
            // } as InscriptionCostType);
            // const status = "PAID";
            // const billDetail = registeredMembers.map(member => {
            //     const priceMember = type === 'event' ? activity.ticketPriceMember : Number(pricing.inscriptionPriceMember);
            //     return {
            //         price: priceMember,
            //         finalPrice: priceMember,
            //         description: `Inscripción del ${member.memberType}`,
            //         discount: 0
            //     };
            // });
            // const inscription = registeredMembers.map(member => {
            //     return {
            //         isCancelled: false,
            //         userId: member.id,
            //     };
            // });

            // const activityInscription = (() => {
            //     if(type === 'event') {
            //         return Array.from({ length: registeredMembers.length || 0 }, () => ({
            //             eventId: activity.id,
            //             isCancelled: false,
            //             assisted: true
            //         }));
            //     } else {
            //         return Array.from({ length: registeredMembers.length || 0 }, () => ({
            //             academyCourseId: activity.id,
            //             isCancelled: false,
            //         }));
            //     }
            // })()

            // const payload = {
            //     bill: {
            //         finalAmount: finalAmount,
            //         status,
            //         description,
            //         createdAt: now,
            //         dueDate: now,
            //         userId,
            //     },
            //     billDetails: billDetail,
            //     inscriptions: inscription,
            //     eventInscriptions: activityInscription,
            // }
            // console.log(`Payload de inscripción a ${type}`, payload);

            // const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academyInscription`, {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     credentials: 'include',
            //     body: JSON.stringify({})
            // });

            // if (!res.ok) {
            //     const data = await res.json().catch(() => ({}));
            //     throw new Error(data.message || data.error || `Error ${res.status}: No se pudo registrar la inscripción`);
            // }

            // console.log("Respuesta de inscripción:", res);
            
            setTimeout(() => {
                setLoadingPayment(false);
                alert("Inscripción exitosa");
                navigate("/academias");
            }, 3000);
            
        } catch (error) {
            console.error("Error al procesar el pago:", error);
        }
        // finally {
        //     setLoadingPayment(false);
        // }
    }, [navigate, user?.id]);

    return (
        <div className="fixed inset-0 bg-[#000]/60 flex items-center justify-center z-100 h-full">
            <Card className="background-custom rounded-xl shadow-lg w-sm sm:w-2/3 sm:max-w-xl relative p-6">
                {/* Botón X */}
                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-[var(--text-dark)] dark:text-white dark:hover:text-gray-400"
                    onClick={onClose}
                >
                    &times;
                </button>

                {/* Titulo */}
                <h2 className="text-xl font-bold text-[var(--brand)] text-center">
                    Pago de inscripciones
                </h2>
                
                {/* Contenido del panel */}
                <div>
                    {/* Detalles de la compra */}
                    <div className="space-y-4 mb-6 border-b border-[#DCDCDC] pb-4">
                        {/* Subtitulo */}
                        <h3 className="text-lg font-semibold text-[var(--brand-light)]">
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
                                    S/. {newInscriptionsTotalCost - cancelledInscriptionsRefund}
                                </p>
                            </div>
                            {/* Concepto */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Concepto:
                                </label>
                                <p>
                                    {inscriptionDescription}
                                </p>
                            </div>
                        </div>

                    </div>
                    {/* Métodos de pago */}
                    <div className="space-y-1">
                        {/* Subtitulo */}
                        <h3 className="text-lg font-semibold text-[var(--brand-light)]">
                            Métodos de pago
                        </h3>
                        {/* Métodos de pago - contenido (solo tarjeta por ahora) */}
                        <div className="rounded-md p-4 mx-auto">
                            <Accordion type="single" collapsible>
                                {/* Tarjeta */}
                                <DesplegableTarjeta
                                    loadingPayment={loadingPayment}
                                    onPay={handlePayment}
                                />
                                {/* Otros métodos (si llega a haber) */}
                            </Accordion>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    )
}