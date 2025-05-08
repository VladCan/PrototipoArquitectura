import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import React from "react"

interface Props {
    onAccept: () => void
    onCancel: () => void
}

export default function CancelReservationModal({ onAccept, onCancel }: Props) {
    return (
        <Card className="w-[562px] bg-[#f3f0ea] rounded-xl border-none">
            <CardContent className="flex flex-col items-start gap-2 px-[30px] py-[25px]">
                <h2 className="text-2xl font-bold text-[#318161]">
                    ¿Seguro que quieres anular tu reserva?
                </h2>
                <p className="text-base text-[#142e38]">
                    Si haces click en ‘Aceptar’ se procederá con la cancelación de la reserva de espacio. Esta acción es irreversible. Se realizará la devolución de acuerdo a las políticas de la empresa de aplicarse.
                </p>
                <div className="flex items-center justify-between w-full mt-4">
                    <Button
                        className="w-[180px] h-[43px] bg-[#6c886e] hover:bg-[#5d7a5f] rounded-lg font-bold text-[13px]"
                        onClick={onAccept}
                    >
                        Aceptar
                    </Button>
                    <Button
                        className="w-[180px] h-[43px] bg-[#318161] hover:bg-[#276e52] rounded-lg font-bold text-[13px]"
                        onClick={onCancel}
                    >
                        Mantener mi reserva
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
