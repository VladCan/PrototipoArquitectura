import { Accordion } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import DesplegableTarjeta from "@/shared/components/DesplegableTarjeta";
import { useUser } from "@/shared/context/UserContext";
import { useCallback, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCourseInscriptionContext } from "../components/CourseInscriptionContext";
import { toast } from "sonner";
import { DayOfTheWeek } from "@/shared/types/Activities";

const weekDayNumber: Record<DayOfTheWeek, number> = {
    'MONDAY': 1,
    'TUESDAY': 2,
    'WEDNESDAY': 3,
    'THURSDAY': 4,
    'FRIDAY': 5,
    'SATURDAY': 6,
    'SUNDAY': 7
}

type PaymentCourseInscriptionModalProps = {
    onClose: () => void
}

type CancellationResponseData = {
    message: string,
    deletedCount: number
}

type InscriptionResponseData = {
    billId: number,
    details: {
        billDetailId: number,
        academyCourseInscriptionId: number
    }[]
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
            
            const now = new Date().toISOString();
            
            // - Registrar nuevas inscripciones
            // - Descontar reembolso (?) => Consultar con PO

            // Primero, las anulaciones
            if(cancelledInscriptions.length > 0) {
                console.log("Anulación a realizar:", cancelledInscriptions);
                const cancellationReq = {
                    "academyCourseId": course.id,
                    "userIds": cancelledInscriptions.map(ins => ins.member.id)
                }

                const cancellationRes = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academyInscription/removeInscription`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include',
                    body: JSON.stringify(cancellationReq)
                })

                if(!cancellationRes.ok) {
                    const data = await cancellationRes.json().catch(() => ({}));
                    throw new Error(data.message || data.error || `Error ${cancellationRes.status}: No se pudo anular las inscripciones`);
                }

                const cancellationResData = await cancellationRes.json() as CancellationResponseData;
                if(cancellationResData.deletedCount === cancelledInscriptions.length) {
                    toast.success(cancellationResData.message);
                } else {
                    throw new Error(`Solo se eliminaron ${cancellationResData.deletedCount} inscripciones.`);
                }

                console.log("Respuesta de anulación:",cancellationResData);
            }

            if(newInscriptions.length > 0) {
                console.log("Inscripción a realizar:", newInscriptions);

                const finalAmount = newInscriptionsTotalCost;
                const status = "PAID";
                const description = inscriptionDescription;

                const bill = {
                    finalAmount,
                    status,
                    description,
                    createdAt: now,
                    dueDate: now,
                    userId
                };

                const billDetails = newInscriptions.map(ins => {
                    const priceXMember = Number(ins.pricingToApply.inscriptionPriceMember);
                    return {
                        price: priceXMember,
                        finalPrice: priceXMember,
                        discount: 0,
                        description: `Inscripción del ${ins.member.memberType}`
                    };
                });
                
                const inscriptions = newInscriptions.map(ins => {
                    return {
                        userId: ins.member.id,
                        isCancelled: false
                    };
                });

                const academyCourseInscriptions = newInscriptions.map(() => {
                    return {
                        academyCourseId: course.id,
                        isCancelled: false
                    }
                });

                const dataDaySelections = course.courseType === 'FIXED' ? null : newInscriptions.map(ins => {
                    return ins.timeSlotsSelected.map(
                        timeSlot => weekDayNumber[timeSlot.day]
                    );
                });

                const inscriptionReq = {
                    bill,
                    billDetails,
                    inscriptions,
                    academyCourseInscriptions,
                    dataDaySelections
                }
                
                const inscriptionRes = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academyInscription`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include',
                    body: JSON.stringify(inscriptionReq)
                });

                if (!inscriptionRes.ok) {
                    const data = await inscriptionRes.json().catch(() => ({}));
                    console.error("Inscripción errónea:", data)
                    throw new Error(data.message || data.error || `Error ${inscriptionRes.status}: No se pudo registrar la inscripción`);
                }

                const inscriptionResData = await inscriptionRes.json() as InscriptionResponseData;

                if(inscriptionResData.details.length === newInscriptions.length) {
                    toast.success("Inscripciones realizadas exitosamente");
                } else {
                    throw new Error(`Solo se inscribieron ${inscriptionResData.details.length} socios.`);
                }

                console.log("Respuesta de inscripción:", inscriptionResData);
            }
            
            setTimeout(() => {
                setLoadingPayment(false);
                navigate("/academias");
            }, 1000);
            
        } catch (error: unknown) {
            const msg = error instanceof Error ? error.message : "Error desconocido";
            console.error("Error en la operación:", msg);
            toast.error(msg);
        } finally {
            setLoadingPayment(false);
        }
    }, [cancelledInscriptions, course.courseType, course.id, inscriptionDescription, navigate, newInscriptions, newInscriptionsTotalCost, user?.id]);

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