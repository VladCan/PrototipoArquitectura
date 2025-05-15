import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"


interface Props {
    nombre: string;
    onAccept: () => void
    onCancel: () => void
}

export default function ConfirmDeleteModal({ nombre, onAccept, onCancel }: Props) {
    return (
        <Card className="w-[562px] bg-[#f3f0ea] rounded-xl border-none">
            <CardContent className="flex flex-col items-start gap-2 px-[30px] py-3">
                <h2 className="text-2xl font-bold text-[var(--brand)]">
                    ¿Seguro que desea eliminar a <span className="text-[#142E38]">{nombre}</span> del evento?
                </h2>
                <p className="text-base text-[#142e38]">
                    Esta acción no se puede deshacer.
                </p>
                <div className="flex items-center justify-between w-full mt-4">
                    <Button
                        className="w-[180px] h-[43px] bg-[#6c886e] hover:bg-[#5d7a5f] rounded-lg font-bold text-[13px]"
                        onClick={onAccept}
                    >
                        Eliminar Participante
                    </Button>
                    <Button
                        className="w-[180px] h-[43px] bg-[var(--brand)] hover:bg-[#276e52] rounded-lg font-bold text-[13px]"
                        onClick={onCancel}
                    >
                        Cancelar
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
