import { Button } from "@/components/ui/button";
import { type Member, type Outsider } from "../types/Person";
import { type EventInfo, type AcademyCourse } from "../types/Activities";
import { getInscriptionCost, getInscriptionSummary, type InscriptionCostType } from "../utils/utils";

type BaseProps = {
    onConfirm: () => void,
    onCancel: () => void,
    registeredMembers: Member[],
    registeredOutsiders: Outsider[] 
}

type ModalConfirmarInscripcionProps = BaseProps & ({
    type: 'event',
    activity: EventInfo
} | {
    type: 'course',
    activity: AcademyCourse,
    pricingIndex: number
})

export default function ModalConfirmarInscripcion(props : ModalConfirmarInscripcionProps) {
    const { type, activity, onConfirm, onCancel, registeredMembers, registeredOutsiders } = props;
    const pricingIndex = type === 'course' ? props.pricingIndex : undefined;

    if(registeredMembers.length === 0 && registeredOutsiders.length === 0) {
        return (
            <div className="fixed inset-0 bg-[#000]/60 flex items-center justify-center z-100 h-full">
                <div className="bg-[var(--bg-light-alt)] rounded-xl shadow-lg w-sm sm:w-2/3 sm:max-w-xl relative p-6">
                    {/* Botón X */}
                    <button
                        className="absolute top-3 right-3 text-gray-500 hover:text-[var(--text-dark)]"
                        onClick={onCancel}
                    >
                        &times;
                    </button>
                    {/* Título del modal */}
                    <h2 className="text-xl font-bold mb-1 text-[var(--brand)] dark:text-[var(--brand)]">
                        Error en la inscripción
                    </h2>
                    {/* Contenido del modal (se coloca el formato de los labels acá para aplicar a todos)*/}
                    <p className="text-[var(--text-dark)] dark:text-[var(--text-dark)] mb-5">
                        Inscriba por lo menos a una persona para continuar.
                    </p>
                    <div className="flex justify-center space-x-2 gap-4">
                        <Button
                            className="px-4 py-2 rounded bg-[var(--brand)] text-[var(--text-light)] hover:bg-[var(--brand)]/90 cursor-pointer w-40"
                            onClick={onCancel}
                        >
                            Aceptar
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-100 h-screen">
            <div className="bg-[var(--bg-light-alt)] rounded-xl shadow-lg w-sm sm:w-2/3 sm:max-w-xl relative p-6">
            
                {/* Botón X */}
                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-[var(--text-dark)]"
                    onClick={onCancel}
                >
                    &times;
                </button>

                {/* Título del modal */}
                <h2 className="text-xl font-bold mb-1 text-[var(--brand)] dark:text-[var(--brand)]">
                    Confirmar inscripción
                </h2>

                {/* Contenido del modal (se coloca el formato de los labels acá para aplicar a todos)*/}
                <p className="text-[var(--text-dark)] dark:text-[var(--text-dark)] mb-5">
                    Se te redirigirá a un módulo de pago para inscribir a <strong>{getInscriptionSummary(registeredMembers, registeredOutsiders)}</strong> con 
                    un costo total de 
                    <strong>
                        S/. {getInscriptionCost({ type, activity: type === 'event' ? activity : activity.pricing[pricingIndex], registeredMembers, registeredOutsiders } as InscriptionCostType)} 
                    </strong>
                        al {type === 'event' ? "evento" : "curso"} respectivo.
                </p>

                {/* Botones */}
                <div className="flex justify-center space-x-2 gap-4">
                    <Button
                        className="px-4 py-2 rounded bg-[var(--brand)] text-[var(--text-light)] hover:bg-[var(--brand)]/90 cursor-pointer w-52"
                        onClick={onConfirm}
                    >
                        Aceptar e ir a pagar
                    </Button>
                    <Button
                        className="px-4 py-2 rounded bg-[var(--brand-light)] text-[var(--text-light)] hover:bg-[var(--brand-light)]/90 cursor-pointer w-52"
                        onClick={onCancel}
                    >
                        Cancelar
                    </Button>
                </div>

            </div>
        </div>
    )
}