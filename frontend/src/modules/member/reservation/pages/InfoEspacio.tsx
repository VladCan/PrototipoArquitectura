import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, MapPin, X } from "lucide-react";
import { useNavigate, useLocation } from 'react-router-dom';
import CancelReservationModal from "../components/CancelReservationModal";

import { useState } from "react";

export default function Desktop() {
    // Data for the reservation details
    const reservationData = {
        title: "Parrilla Norte",
        date: "Domingo 28 de Abril",
        time: "07:00 - 9:00 hs",
        location: "Complejo recreativo",
        description:
            "La zona de parrilla norte es un área especialmente acondicionada para disfrutar reuniones al aire libre en un ambiente cómodo y funcional. Cuenta con parrillas de acero inoxidable, mesas amplias con bancos de madera, techado parcial para protección solar, y un área de lavado equipada con lavadero y agua corriente. También dispone de iluminación adecuada para uso nocturno y tomacorrientes accesibles para pequeños electrodomésticos. Es ideal para encuentros familiares, asados con amigos o celebraciones informales.",
    };
    const navigate = useNavigate();
    const location = useLocation();
    const from = (location.state as { from?: string })?.from || "reservas";
    const showCancelButton = from === "reservas";
    const [cancelModalOpen, setCancelModalOpen] = useState(false);
    const handleAcceptCancel = () => {
        setCancelModalOpen(false);
        navigate("/Reservas");
    };
    const handleKeepReservation = () => {
        setCancelModalOpen(false);
    };

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center gap-[35px] px-[34px] py-[57px] bg-[url('/images/espacios/espacio_fondo.jpg')] bg-cover bg-center before:absolute before:inset-0 before:bg-black/50 before:pointer-events-none z-0">
            {/* Back button */}
            <div className="relative z-10 w-full max-w-[1343px]">
                <Button
                    onClick={() => navigate(-1)}
                    variant="ghost"
                    className="flex items-center gap-2 p-3 bg-[#e6f1ec] rounded-[10px] text-[#142e38]"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-normal text-base">Regresar</span>
                </Button>
            </div>

            {/* Title */}
            <div className="relative z-10 w-full max-w-[1343px]">
                <h1 className="font-bold text-[#f4f4f4] text-[40.5px] text-center tracking-[-1.22px] leading-[48.6px]">
                    {reservationData.title}
                </h1>
            </div>

            {/* Main content */}
            <div className="relative z-10 flex flex-wrap gap-2.5 p-2.5 w-full max-w-[1343px]">
                {/* Left column - Image and cancel button */}
                <div className="flex flex-col gap-2.5 p-2.5">
                    <Card className="border-none bg-transparent">
                        <CardContent className="p-0">
                            <img
                                className="w-[597px] h-[433px] object-cover rounded-md"
                                alt="Parrilla Norte"
                                src="\images\espacios\espacio_parrilla.jpg"
                            />
                        </CardContent>
                    </Card>
                    {showCancelButton && (
                        <Button
                            variant="outline"
                            className="w-[589px] h-[57px] bg-[#e3e3e3] rounded-lg border border-solid border-[#767676] hover:bg-[#d3d3d3] flex items-center justify-center gap-2"
                            onClick={() => setCancelModalOpen(true)}
                        >
                            <span className="font-medium text-[#1e1e1e] text-xl leading-5">
                                CANCELAR RESERVA
                            </span>
                            <X className="w-4 h-4" />
                        </Button>
                    )}
                </div>

                {/* Right column - Reservation details */}
                <div className="flex flex-col p-2.5 flex-1">
                    {/* Date */}
                    <div className="p-2.5">
                        <h2 className="font-bold text-[#f4f4f4] text-xl tracking-[-0.60px] leading-[24.0px]">
                            {reservationData.date}
                        </h2>
                    </div>

                    {/* Time and location */}
                    <div className="flex flex-wrap gap-2.5 p-2.5">
                        <div className="flex items-center gap-2.5 pl-0 pr-2.5 py-2.5">
                            <Clock className="w-6 h-6 text-[#f4f4f4]" />
                            <span className=" font-bold text-[#f4f4f4] text-xl tracking-[-0.60px] leading-[24.0px]">
                                {reservationData.time}
                            </span>
                        </div>

                        <div className="flex items-center gap-2.5 p-2.5">
                            <MapPin className="w-6 h-6 text-[#f4f4f4]" />
                            <span className=" font-bold text-[#f4f4f4] text-xl tracking-[-0.60px] leading-[24.0px] w-[226px]">
                                {reservationData.location}
                            </span>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="p-2.5">
                        <p className=" font-medium text-[#f3f0ea] text-base tracking-[-0.48px] leading-[22.4px] w-full max-w-[658px]">
                            {reservationData.description}
                        </p>
                    </div>
                    {cancelModalOpen && (
                        <div
                            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                            onClick={handleKeepReservation}
                        >
                            <div onClick={e => e.stopPropagation()}>
                                <CancelReservationModal
                                    onAccept={handleAcceptCancel}
                                    onCancel={handleKeepReservation}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}