import { Edit, UserPlus, X, Lock } from "lucide-react";
import { type Outsider } from "../types/Person";
import { type EventInfo, type AcademyCourse } from "../types/Activities";
import ModalAgregarExterno from "../modals/ModalAgregarExterno";
import ModalEditarExterno from "../modals/ModalEditarExterno";
import ModalQuitarExterno from "../modals/ModalQuitarExterno";
import { useState } from "react";
import { Card } from "@/components/ui/card";

type BaseProps = {
    registeredOutsiders: Outsider[],
    onAdd: (newOutsider: Outsider) => void,
    onEdit: (updatedOutsider: Outsider) => void,
    onRemove: (id: string) => void
};

type PanelExternosProps = BaseProps & ({
    type: 'event'
    activity: EventInfo,
} | {
    type: 'course',
    activity: AcademyCourse,
    pricingIndex: number
});


export default function PanelExternos(props : PanelExternosProps) {
    const { type, activity, registeredOutsiders, onAdd, onEdit, onRemove } = props;
    const pricingIndex = type === 'course' ? props.pricingIndex : undefined;
    // Agregar, editar y quitar un externo
    // Manejamos varios modales a la vez (solo un tipo abierto a la vez o ninguno)
    const [outsiderModal, setOutsiderModal] = useState< "add" | "edit" | "remove" | null >(null);

    // => Aparte, para que modificar el externo (y de paso eliminarlo, aunque no requiera state esto)
    // y obtener los datos colocados inicialmente, usammos un state más
    const [outsiderToChange, setOutsiderToChange] = useState<Outsider | null>(null);
    // => toChange: puede editarse o eliminarse

    if(!activity.allowOutsiders) {
        return (
            <Card className="bg-[#CCC] rounded-[10px] shadow-lg w-full max-w-2xl p-6 h-32 text-[var(--text-dark)]">
                <div>
                    {/* Contenido */}
                    <div className="flex justify-between items-center mb-3">
                        <h2 className="text-xl font-semibold text-[var(--brand)]">Inscripción de externos</h2>
                        <Lock strokeWidth={3}/>
                    </div>
                    <p>
                        Este {type === 'event' ? 'evento' : 'curso'} es exclusivo para socios activos del club.
                    </p>
                </div>
            </Card>
        )
    }

    return (
        <Card className="background-custom rounded-[10px] shadow-lg w-full max-w-2xl p-6 flex flex-col justify-between h-[450px]">
            <div className="space-y-4">
                {/* Titulo y precio */}
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-[var(--brand)]">Inscripción de externos</h2>
                    <span className="text-lg font-semibold text-[var(--brand-light)]">S/. {type === 'event' ? activity.ticketPriceGuest : activity.pricing[pricingIndex].inscriptionPriceGuest} por entrada</span>
                </div>

                {/* Agregar externos a la inscripción */}
                <div>
                <button className="
                    bg-[var(--brand-light)] px-4 py-2 rounded text-sm text-[var(--text-light)] dark:text-[var(--text-dark)] flex items-center gap-1
                    hover:bg-[var(--brand-light)]/90 cursor-pointer
                "
                onClick={() => setOutsiderModal("add")}
                >
                    <UserPlus size={20}/> Agregar externo
                </button>
                </div>

                {/* Modal de inscripción de externos */}
                {outsiderModal === "add" &&
                    <ModalAgregarExterno
                        onCancel={() => setOutsiderModal(null)}
                        onAdd={(newOutsider: Outsider) => {
                            onAdd(newOutsider);
                            setOutsiderModal(null);
                        }}
                    />
                }

                {/* Listado de externos inscritos */}
                <div>
                <h3 className="text-md font-semibold text-[var(--brand-light)] flex items-center gap-1">
                    Lista de inscritos
                </h3>
                {registeredOutsiders.length > 0 ?
                    <ul className="divide-y text-sm max-h-52 overflow-auto mt-2">
                        {registeredOutsiders
                            .map((outsider) => (
                                <li key={outsider.id} className="flex items-center justify-between p-2 border-gray-500 dark:border-gray-400">
                                <div className="flex flex-col">
                                    <span className="font-medium">{outsider.name} {outsider.lastName}</span>
                                    <span className="text-gray-500 dark:text-gray-400 text-xs">{outsider.documentId || "Sin documento indicado"}</span>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        className="cursor-pointer"
                                        onClick={() => {
                                            setOutsiderToChange(outsider);
                                            setOutsiderModal("edit");
                                        }}
                                    >
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        className="cursor-pointer"
                                        onClick={() => {
                                            setOutsiderToChange(outsider);
                                            setOutsiderModal("remove");
                                        }}
                                    >
                                    <X size={16} />
                                    </button>
                                </div>
                                </li>
                            ))
                        }
                    </ul>
                    :
                    <p className="mt-2 text-gray-500 dark:text-gray-400">
                            Sin externos inscritos
                    </p>
                }
                
                </div>
            </div>

            {/* Modal de modificación de externos */}
            {outsiderModal === "edit" && outsiderToChange &&
                <ModalEditarExterno
                    onCancel={() => setOutsiderModal(null)}
                    onEdit={(updatedOutsider: Outsider) => {
                        onEdit(updatedOutsider);
                        setOutsiderModal(null);
                    }}
                    outsiderToEdit={outsiderToChange}
                />
            }

            {/* Modal de quitado de externos */}
            {outsiderModal === "remove" && outsiderToChange &&
                <ModalQuitarExterno
                    onCancel={() => setOutsiderModal(null)}
                    onRemove={() => {
                        onRemove(outsiderToChange.id);
                        setOutsiderModal(null);
                    }}
                    outsiderToRemove={outsiderToChange}
                />
            }

            {/* Resumen de inscripción */}
            <div className="flex justify-center gap-6 text-lg font-semibold pt-4">
                <span><span className="text-[var(--brand-light)]">Inscritos: </span><strong>{registeredOutsiders.length}</strong></span>
                <span><span className="text-[var(--brand-light)]">Total: </span><strong>S/. {registeredOutsiders.length * (type === 'event' ? activity.ticketPriceGuest : Number(activity.pricing[pricingIndex].inscriptionPriceGuest))}</strong></span>
            </div>
        </Card>
    );
}