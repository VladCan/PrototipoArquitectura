import { useState } from "react";
import { type AcademyCourse, type EventInfo } from "@/shared/types/Activities";
import { type Member } from "@/shared/types/Person";
import { UserPlus, X } from "lucide-react";
import ModalQuitarSocio from "../modals/ModalQuitarSocio";
import { Card } from "@/components/ui/card";

type BaseProps = {
    membershipMembers: Member[],
    registeredMembers: Member[],
    onAdd: (member: Member) => void;
    onRemove: (id: number) => void;
}

type PanelSociosProps = BaseProps & ({
    type: 'event',
    activity: EventInfo,
} | {
    type: 'course',
    activity: AcademyCourse,
    pricingIndex: number
});

export default function PanelSocios(props : PanelSociosProps) {
    const { type, activity, membershipMembers, registeredMembers, onAdd, onRemove } = props;
    const pricingIndex = type === 'course' ? props.pricingIndex : undefined;

    const [memberSearchText, setMemberSearchText] = useState("");
    const [showMemberSuggestions, setShowMemberSuggestions] = useState(false);
    const [memberToRemove, setMemberToRemove] = useState<Member | null>(null);
    return (
        <Card className="background-custom rounded-[10px] shadow-lg w-full max-w-2xl p-6 flex flex-col justify-between h-[450px]">
            <div className="space-y-4">
                
                {/* Titulo y precio */}
                <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-[var(--brand)]">Inscripción de socios</h2>
                <span className="text-lg font-semibold text-[var(--brand-light)]">S/. {type === 'event' ? activity.ticketPriceMember : activity.pricing[pricingIndex].inscriptionPriceMember} por entrada</span>
                </div>

                {/* Agregar socios a la inscripción */}
                <div
                    className="w-2/3 relative"
                    tabIndex={-1}
                    onFocus={() => setShowMemberSuggestions(true)}
                    onBlur={() => setShowMemberSuggestions(false)}
                >
                {/* Texto de buscador */}
                <div className="flex items-center relative">
                    <UserPlus size={40} strokeWidth={2} className="bg-transparent p-2 absolute"/>
                    <input
                        type="search" placeholder="Ingrese el nombre del socio a inscribir"
                        className="flex-1 shadow dark:shadow-gray-700 p-2 pl-12 text-sm"
                        value={memberSearchText}
                        onChange={(e) => setMemberSearchText(e.target.value)}
                    />
                </div>
                {/* Sugerencias */}
                {showMemberSuggestions &&
                    <ul className="bg-[var(--bg-light-alt)] dark:bg-[var(--color-gray-800)] z-10 absolute w-full border shadow max-h-44 overflow-auto divide-y">
                        {membershipMembers
                            .filter((member) => 
                                !registeredMembers.some((registered) => registered.id === member.id) &&
                                member.name.concat(member.lastname).toLowerCase().includes(memberSearchText.toLowerCase())
                            )
                            .map((member) => (
                                <li key={member.id} className="flex justify-between items-center p-2">
                                    <div className="flex flex-col">
                                        <span className="font-medium">{member.name} {member.lastname}</span>
                                        <span className="text-gray-500 dark:text-gray-400 text-xs flex items-center gap-1">{member.memberType}</span>
                                    </div>
                                    <button
                                        className="px-2 py-1 rounded cursor-pointer hover:bg-amber-50 dark:hover:bg-gray-700"
                                        onMouseDown={() => onAdd(member)}
                                    >
                                        Agregar
                                    </button>
                                </li>
                            ))
                        }
                    </ul>}
                </div>

                {/* Listado de socios inscritos */}
                <div>
                <h3 className="text-md font-semibold text-[var(--brand-light)] flex items-center gap-1">
                    Lista de inscritos
                </h3>
                {registeredMembers.length > 0 ?
                    <ul className="divide-y text-sm max-h-52 overflow-auto mt-2">
                    {registeredMembers.map((member) => (
                        <li key={member.id} className="flex items-center justify-between p-2 border-gray-500 dark:border-gray-400">
                        <div className="flex flex-col">
                            <span className="font-medium">{member.name} {member.lastname}</span>
                            <span className="text-gray-500 dark:text-gray-400 text-xs flex items-center gap-1">{member.memberType}</span>
                        </div>
                        <button className="cursor-pointer" onClick={() => setMemberToRemove(member)}><X size={16} /></button>
                        </li>
                    ))}
                    </ul>
                    :
                    <p className="mt-2 text-gray-500 dark:text-gray-400">
                        Sin socios inscritos
                    </p>
                }
                </div>

                {/* Modal de quitado de socios */}
                {memberToRemove &&
                    <ModalQuitarSocio
                        onCancel={() => setMemberToRemove(null)}
                        onRemove={() => {
                            onRemove(memberToRemove.id);
                            setMemberToRemove(null);
                        }}
                        member={memberToRemove}
                    />
                }

            </div>

            {/* Resumen de inscripción */}
            <div className="flex justify-center gap-6 text-lg font-semibold pt-4">
                <span><span className="text-[var(--brand-light)]">Inscritos: </span><strong>{registeredMembers.length}</strong></span>
                <span><span className="text-[var(--brand-light)]">Total: </span><strong>S/. {registeredMembers.length * (type === 'event' ? activity.ticketPriceMember : Number(activity.pricing[pricingIndex].inscriptionPriceMember))}</strong></span>
            </div>
        </Card>
    )
}