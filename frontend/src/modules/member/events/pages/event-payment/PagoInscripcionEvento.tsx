import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { type Member, type Outsider, type Event, EventPagesState, PaymentMethod } from "../../utils/Eventos";
import InfoEvento from "../../utils/InfoEvento";
import { getInscriptionCost, getInscriptionSummary } from "../../utils/utils";
import { Button } from "@/components/ui/button";
import { apiEventInscription } from "@/lib/api/apiEventInscription";
import DesplegableTarjeta from "./components/DesplegableTarjeta";
import { useUser } from "@/shared/context/UserContext";

export default function PagoInscripcionEvento() {
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(true);
    // => States de la inscripción
    const [event, setEvent] = useState<Event | null>(null);
    const [registeredMembers, setRegisteredMembers] = useState<Member[] | null>(null);
    const [registeredOutsiders, setRegisteredOutsiders] = useState<Outsider[] | null>(null);
    // => States para el pago
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
    const [loadingPayment, setLoadingPayment] = useState(false);

    const paymentStartedRef = useRef(false);
    
    const { user } = useUser();

    const handlePayment = async () => {
        // Si, de algún modo, un usuario presiona rápido cuando
        // el botón se vuelve a habilitar, esto lo evita, pues
        // paymentStarted se habrá puesto en 'true'
        if (paymentStartedRef.current) return;
        paymentStartedRef.current = true;

        setLoadingPayment(true);

        try {
            // Aquí puedes extraer los datos si necesitas usar los campos de tarjeta
            // const numeroTarjeta = (document.getElementById("NumeroTarjeta") as HTMLInputElement).value;
            // const cvv = (document.getElementById("CVV/CVC") as HTMLInputElement).value;
            // const fecha = (document.getElementById("FechaVencimiento") as HTMLInputElement).value;
            // const nombre = (document.getElementById("Nombre") as HTMLInputElement).value;

            if (!event || !registeredMembers || !registeredOutsiders) throw new Error("Datos de inscripción no inicializados");

            const userId = user?.id;

            if (!userId) {
                throw new Error("No se pudo obtener el ID del usuario autenticado.");
            }
            
            const now = new Date().toISOString();
            const description = getInscriptionSummary(registeredMembers, registeredOutsiders) + ` "${event.name}" - Club Bedrock`;
            const finalAmount = getInscriptionCost(event, registeredMembers, registeredOutsiders);
            const status = "PAID";
            const billDetail = registeredMembers?.map(member => {
                return {
                    price: event.ticketPriceMember.toString(),
                    finalPrice: event.ticketPriceMember.toString(),
                    description: `Inscripción del ${member.memberType}`,
                    discount: "0"
                };
            });
            const inscription = registeredMembers?.map(member => {
                return {
                    isCancelled: false,
                    userId: member.id,
                };
            });
            const eventInscription = Array.from({ length: registeredMembers?.length || 0 }, () => ({
                eventId: event.id,
                isCancelled: false,
                assisted: true
            }));

            const payload = {
                bill: {
                    finalAmount: finalAmount.toString(),
                    status,
                    description,
                    createdAt: now,
                    dueDate: now,
                    userId,
                },
                billDetails: billDetail,
                inscriptions: inscription,
                eventInscriptions: eventInscription,
            }
            console.log("Payload de inscripción:", payload);
            const res = await apiEventInscription.eventInscription.$post({ json: payload });
            console.log("Respuesta de inscripción:", res);
            setTimeout(() => {
                setLoadingPayment(false);
                navigate("/eventos");
            }, 1000);
        } catch (error) {
            console.error("Error al procesar el pago:", error);
        } finally {
            setLoadingPayment(false);
        }
    };

    useEffect(() => {
        const loadPage = async () => {
            setLoading(true);
            const eventPagesState = location.state as EventPagesState;
            if (eventPagesState) {
                setEvent(eventPagesState.stateEvent);
                if (eventPagesState.hasInscriptionInfo) {
                    setRegisteredMembers(eventPagesState.stateMembers);
                    setRegisteredOutsiders(eventPagesState.stateOutsiders);
                } else {
                    setRegisteredMembers(null);
                    setRegisteredOutsiders(null);
                }

            } else {
                setEvent(null);
                setRegisteredMembers(null);
                setRegisteredOutsiders(null);
            }
            setLoading(false);
        }

        loadPage();
    }, [location.state]);

    if (loading) {
        return (
            <div className="bg-gradient-to-b from-[var(--brand)] to-[var(--bg-dark)] p-4 min-h-[calc(100vh-80px)]">
                {/* Botón Regresar */}
                <Button
                    onClick={() => navigate("/eventos/inscripcion",
                        { state: { hasInscriptionInfo: true, stateEvent: event, stateMembers: registeredMembers, stateOutsiders: registeredOutsiders } as EventPagesState })}
                    variant="ghost"
                    className="navigate-custom"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-normal text-base">Regresar</span>
                </Button>

    if (!event || !registeredMembers || !registeredOutsiders) {
        return (
            <div className="max-w-7xl mx-auto !p-4">
                <h1 className="text-2xl font-bold">Ups! Datos de inscripción no encontrados</h1>
            </div>
        );
    }

    return (
        <div className="bg-gradient-to-b from-[var(--brand)] to-[var(--bg-dark)] p-4">
            {/* Botón Regresar */}
            <Button
                onClick={() => navigate("/eventos/inscripcion",
                    { state: { hasInscriptionInfo: true, stateEvent: event, stateMembers: registeredMembers, stateOutsiders: registeredOutsiders } as EventPagesState })}
                variant="ghost"
                className="navigate-custom"
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="font-normal text-base">Regresar</span>
            </Button>

            {/* Info del evento */}
            <InfoEvento event={event} />

            {/* Panel de pago */}
            <div className="bg-[var(--bg-light-alt)] rounded-[10px] shadow-lg w-full max-w-2xl h-min-[512px] p-6 flex flex-col justify-between mx-auto my-6">
                <div className="space-y-4">
                    {/* Titulo */}
                    <h2 className="text-xl font-semibold text-[var(--brand)] text-center">
                        Pago de entradas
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
                                        S/. {getInscriptionCost(event, registeredMembers, registeredOutsiders)}
                                    </p>
                                </div>
                                {/* Concepto */}
                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Concepto:
                                    </label>
                                    <p>
                                        {getInscriptionSummary(registeredMembers, registeredOutsiders)} "{event.name}" - Club Bedrock
                                    </p>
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

                                {/* Otros métodos (si llega a haber) */}

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}