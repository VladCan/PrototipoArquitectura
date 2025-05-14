import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reservation } from "../pages/NuevaReserva";

interface Props {
    reservationValue: Reservation;
    onClose: () => void;
}

export default function MensajeDeAviso({ reservationValue, onClose }: Props) {
    return (
        <Card className="w-[527px] bg-[#f3f0ea] rounded-xl">
            <CardContent className="flex flex-col items-start gap-2 px-[30px] py-[25px]">
                <h2 className="text-2xl font-bold text-[var(--brand)]  tracking-[0] leading-[normal]">
                    ¡Reserva completada!
                </h2>

                <p className="self-stretch  font-medium text-[#222222] text-base tracking-[0] leading-[normal]">
                    Pronto recibirás más información sobre tu reserva al correo
                </p>

                <div className="flex items-center justify-center w-full gap-5 px-5 py-[5px] mt-1">
                    <Button className="w-[137px] h-[43px] bg-[var(--brand)] rounded-lg border border-solid border-[#cccccc]  font-bold text-white text-[13px]" onClick={onClose}>
                        Ok
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}