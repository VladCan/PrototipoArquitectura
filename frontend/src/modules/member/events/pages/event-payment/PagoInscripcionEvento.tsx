import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronRight, CreditCard } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { type Member, type Outsider, type Event, EventPagesState, PaymentMethod } from "../../utils/Eventos";
import InfoEvento from "../../utils/InfoEvento";
import { getInscriptionCost, getInscriptionSummary } from "../../utils/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiEventInscription } from "@/lib/api/apiEventInscription";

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

    const handlePayment = async (e: React.FormEvent) => {
        e.preventDefault();
        // Si, de algún modo, un usuario presiona rápido cuando
        // el botón se vuelve a habilitar, esto lo evita, pues
        // paymentStarted se habrá puesto en 'true'
        if (paymentStartedRef.current) return;
        paymentStartedRef.current = true;

        setLoadingPayment(true);

        // acá se esperaría el envío de los datos de la inscripción, por
        // el momento se simula


        try {
            // Aquí puedes extraer los datos si necesitas usar los campos de tarjeta
            // const numeroTarjeta = (document.getElementById("NumeroTarjeta") as HTMLInputElement).value;
            // const cvv = (document.getElementById("CVV/CVC") as HTMLInputElement).value;
            // const fecha = (document.getElementById("FechaVencimiento") as HTMLInputElement).value;
            // const nombre = (document.getElementById("Nombre") as HTMLInputElement).value;

            if (!event || !registeredMembers || !registeredOutsiders) throw new Error("Datos de inscripción no inicializados");


            const userres = await fetch("http://localhost:3000/auth/me", {
                method: "GET",
                credentials: "include", // importante para enviar cookies
            });

            if (!userres.ok) {
            throw new Error("Usuario no autenticado.");
            }

            const user = await userres.json();
            const userId = user.id;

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
            const res = await apiEventInscription.eventInscription.$post({json: payload});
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
                <div className="max-w-7xl mx-auto p-4">
                    <h1 className="text-2xl font-bold">Cargando...</h1>
                </div>
            );
        }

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
                                    <div className="shadow rounded-[10px]">
                                        {/* Cabecera del acordeón */}
                                        <button
                                            onClick={() => setPaymentMethod((prev) => prev ? null : "tarjeta")}
                                            className={`
                                            w-full flex items-center justify-between bg-gray-200 p-3 hover:bg-gray-300 transition
                                            ${paymentMethod === "tarjeta" ? "rounded-t-[10px]" : "rounded-[10px]"}
                                        `}
                                        >
                                            <div className="flex items-center gap-2">
                                                <CreditCard size={20} />
                                                <span className="font-medium">Tarjeta de Débito / Crédito</span>
                                            </div>
                                            <ChevronRight
                                                size={20}
                                                className={`transition-transform ${paymentMethod === "tarjeta" ? 'rotate-90' : ''}`}
                                            />
                                        </button>

                                        {/* Contenido desplegable */}
                                        {paymentMethod === "tarjeta" && (
                                            <form onSubmit={handlePayment} className="space-y-3 bg-[var(--bg-light)] p-4 rounded-b-[10px]">
                                                <div>
                                                    <label htmlFor="NumeroTarjeta" className="text-sm font-medium">Número de Tarjeta</label>
                                                    <Input id="NumeroTarjeta" type="text" placeholder="XXXX-XXXX-XXXX-XXXX" required={true} className="w-full border rounded-lg px-3 py-2 border-[#cccccc] mt-1" />
                                                </div>

                                                <div className="flex gap-2">
                                                    <div className="flex-1">
                                                        <label htmlFor="CVV/CVC" className="text-sm font-medium">No. CVV/CVC</label>
                                                        <Input id="CVV/CVC" type="text" placeholder="XXX" required={true} className="w-full border rounded-lg px-3 py-2 border-[#cccccc] mt-1" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <label htmlFor="FechaVencimiento" className="text-sm font-medium">Válido hasta</label>
                                                        <Input id="FechaVencimiento" type="text" placeholder="mm/yyyy" required={true} className="w-full border rounded-lg px-3 py-2 border-[#cccccc] mt-1" />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label htmlFor="Nombre" className="text-sm font-medium">Nombre</label>
                                                    <Input id="Nombre" type="text" placeholder="Nombre" required={true} className="w-full border rounded-lg px-3 py-2 border-[#cccccc] mt-1" />
                                                </div>
                                                <Button
                                                    className="w-full bg-[var(--brand)] text-[var(--text-light)] py-2 rounded-[10px] hover:bg-[var(--brand)]/90 cursor-pointer transition"
                                                    type="submit"
                                                    disabled={loadingPayment}
                                                >
                                                    {loadingPayment ? "..." : "Realizar pago"}
                                                </Button>
                                            </form>
                                        )}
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