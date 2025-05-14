import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
    onClose: () => void;
}

export default function MensajeDeAviso({ onClose }: Props) {
    return (
        <Card className="w-[527px] bg-[#f3f0ea] rounded-xl border-none">
            <CardContent className="flex flex-col gap-4 py-1 px-10">
                <h2 className="text-2xl font-bold text-[var(--brand)] ">
                    ¡Evento creado!
                </h2>

                <p className="text-base font-medium text-[#222222] ">
                    Puedes ver el nuevo evento en la lista de Eventos Disponibles.
                </p>

                <div className="flex justify-center mt-2">
                    <Button className="h-[43px] w-[137px] bg-[var(--brand)] hover:bg-[var(--brand)]/90 rounded-lg text-[13px] font-bold " onClick={onClose}>
                        Ok
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}