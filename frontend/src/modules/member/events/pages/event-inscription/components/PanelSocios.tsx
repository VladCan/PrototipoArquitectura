import { useState } from "react";
import { type Event, type Member } from "../../../utils/Eventos";
import { Info, UserPlus, X } from "lucide-react";
import ModalQuitarSocio from "../modals/ModalQuitarSocio";

type PanelSociosProps = {
  event: Event,
  membershipMembers: Member[],
  registeredMembers: Member[],
  onAdd: (member: Member) => void;
  onRemove: (id: number) => void;
};

export default function PanelSocios({ event, membershipMembers, registeredMembers, onAdd, onRemove } : PanelSociosProps) {
    const [memberSearchText, setMemberSearchText] = useState("");
    const [showMemberSuggestions, setShowMemberSuggestions] = useState(false);
    const [memberToRemove, setMemberToRemove] = useState<Member | null>(null);

    return (
        <div className="!bg-[var(--bg-light-alt)] !rounded-[10px] !shadow-lg !w-full !max-w-2xl !p-6 !flex !flex-col !justify-between !h-[450px]">
            <div className="!space-y-4">
                
                {/* Titulo y precio */}
                <div className="!flex !justify-between !items-center">
                <h2 className="!text-xl !font-semibold !text-[var(--brand)]">Inscripción de socios</h2>
                <span className="!text-lg font-semibold !text-[var(--brand-light)]">S/. {event.ticketPriceMember} por entrada</span>
                </div>

                {/* Agregar socios a la inscripción */}
                <div
                className="!w-2/3 !relative"
                tabIndex={-1}
                onFocus={() => setShowMemberSuggestions(true)}
                onBlur={() => setShowMemberSuggestions(false)}
                >
                {/* Texto de buscador */}
                <div className="!flex !items-center !relative">
                    <UserPlus size={40} strokeWidth={3} className="!bg-transparent !p-2 !text-[var(--text-dark)] !absolute"/>
                    <input
                    type="search" placeholder="Ingrese el nombre del socio a inscribir"
                    className="!flex-1 !shadow !p-2 !pl-12 !text-sm !text-gray-700"
                    value={memberSearchText}
                    onChange={(e) => setMemberSearchText(e.target.value)}
                    />
                </div>
                {/* Sugerencias */}
                {showMemberSuggestions &&
                    <ul className="!z-10 !absolute !bg-[var(--bg-light-alt)] !w-full !border !shadow !max-h-44 !overflow-auto">
                        {membershipMembers
                            .filter((member) => 
                                !registeredMembers.some((registered) => registered.id === member.id) &&
                                member.name.concat(member.lastName).toLowerCase().includes(memberSearchText.toLowerCase())
                            )
                            .map((member) => (
                                <li key={member.id} className="!flex !justify-between !items-center !p-2 !border-b">
                                    <div className="!flex !flex-col">
                                        <span className="!font-medium !text-[var(--text-dark)]">{member.name} {member.lastName}</span>
                                        <span className="!text-gray-500 !text-xs !flex !items-center !gap-1">{member.type}</span>
                                    </div>
                                    <button
                                        className="!bg-[var(--bg-light-alt)] !px-2 !py-1 !rounded !text-[var(--text-dark)] hover:!bg-[var(--bg-light-alt)]/90"
                                        onMouseDown={() => onAdd(member)}
                                    >
                                        Inscribir
                                    </button>
                                </li>
                            ))
                        }
                    </ul>}
                </div>

                {/* Listado de socios inscritos */}
                <div>
                <h3 className="!text-md !font-semibold !text-[var(--brand-light)] !flex !items-center !gap-1">
                    Lista de inscritos
                    <Info size={14}/>
                </h3>
                {registeredMembers.length > 0 ?
                    <ul className="!divide-y !text-sm !text-[var(--text-dark)] !max-h-52 !overflow-auto !mt-2">
                    {registeredMembers.map((member) => (
                        <li key={member.id} className="!flex !items-center !justify-between !p-2 !border-[var(--text-dark)]">
                        <div className="!flex !flex-col">
                            <span className="!font-medium">{member.name} {member.lastName}</span>
                            <span className="!text-gray-500 !text-xs !flex !items-center !gap-1">{member.type}</span>
                        </div>
                        <button className="!cursor-pointer" onClick={() => setMemberToRemove(member)}><X size={16} /></button>
                        </li>
                    ))}
                    </ul>
                    :
                    <p className="!mt-2 !text-gray-600">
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
            <div className="!flex !justify-center !gap-6 !text-lg !font-semibold !text-[var(--brand-light)] !pt-4">
                <span>Inscritos: <strong className="!text-[var(--text-dark)]">{registeredMembers.length}</strong></span>
                <span>Total: <strong className="!text-[var(--text-dark)]">S/. {registeredMembers.length * event.ticketPriceMember}</strong></span>
            </div>
        </div>
    )
}