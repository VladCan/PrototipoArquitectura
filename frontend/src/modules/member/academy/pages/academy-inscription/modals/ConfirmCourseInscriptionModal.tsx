import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useCourseInscriptionContext } from "../components/CourseInscriptionContext"

type ConfirmCourseIncriptionModalProps = {
    onConfirm: () => void
    onClose: () => void,
}

export default function ConfirmCourseIncriptionModal({ onConfirm, onClose }: ConfirmCourseIncriptionModalProps) {
    const {
        newInscriptions,
        newInscriptionsTotalCost,
        cancelledInscriptions,
        cancelledInscriptionsRefund
    } = useCourseInscriptionContext();;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-100 h-screen">
            <Card className="background-custom rounded-xl shadow-lg w-sm sm:w-2/3 sm:max-w-xl relative p-6">
            
                {/* Botón X */}
                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-[var(--text-dark)]"
                    onClick={onClose}
                >
                    &times;
                </button>

                {/* Título del modal */}
                <h2 className="text-xl font-bold -mb-3 text-[var(--brand)]">
                    Confirmar cambios
                </h2>

                {/* Contenido del modal (resumen de los cambios a la inscripción)*/}
                <p className="-mb-1">
                    Se realizará:
                    { newInscriptions.length > 0 && (
                        <span className="block">
                            + Nuevas inscripciones: {newInscriptions.length} (Pago: S/. {newInscriptionsTotalCost})
                        </span>
                    )}
                    { cancelledInscriptions.length > 0 && (
                        <span className="block">
                            - Nuevas cancelaciones: {cancelledInscriptions.length} (Reembolso: S/. {cancelledInscriptionsRefund})
                        </span>
                    )}
                </p>

                {/* Botones */}
                <div className="flex justify-center space-x-2 gap-4">
                    <Button
                        className="w-44 text-[var(--text-light)] font-medium cursor-pointer button3-custom"
                        onClick={onConfirm}
                    >
                        Aceptar e ir a pagar
                    </Button>
                    <Button
                        className="w-44 text-[var(--text-light)] font-medium cursor-pointer button4-custom"
                        onClick={onClose}
                    >
                        Cancelar
                    </Button>
                </div>

            </Card>
        </div>
    )
}