import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UserPlus, Info, X, Edit } from "lucide-react";
import ModalAgregarExterno from "./OutsiderPanel/ModalAgregarExterno";
import ModalEditarExterno from "./OutsiderPanel/ModalEditarExterno";
import ModalQuitarExterno from "./OutsiderPanel/ModalQuitarExterno";
import ModalQuitarSocio from "./MemberPanel/ModalQuitarSocio";

import { type Member } from "../../utils/Eventos";
import { type Outsider } from "../../utils/Eventos";

// Por editar (hasta que documenten el endpoint)
const detallesEventoData : DetalleEvento[] = [
    {
      id: 1,
      title: 'Concierto al aire libre',
      onlyMembers: true,
      date:  '13/05/2024',
      hours: '18:00 - 20:00h',
      description: 'Disfruta de una noche mágica con música en vivo bajo las estrellas. Trae tu manta y disfruta de la mejor música.',
      space: 'Parque Central',
      priceXMember: 20,
      priceXOutsider: 35,
    }
]

type DetalleEvento = {
    id: number;
    title: string;
    onlyMembers: boolean;
    date: string;
    hours: string;
    description: string;
    space: string;
    priceXMember: number;
    priceXOutsider: number;
};

// datos en duro (por el momento)

// Miembros de la membresía actual
const membershipMembers: Member[] = [
    { id: 1, name: "Pedro Armando", lastName: "Herrera Saenz", type: "Cónyuge" },
    { id: 2, name: "Raul Hernando", lastName: "Martínez Vela", type: "Padre/Madre" },
    { id: 3, name: "Paula Adriana", lastName: "Martínez Tao", type: "Hermano/a" },
    { id: 4, name: "Daniel", lastName: "Marqués Martínez", type: "Hijo/a" },
    { id: 5, name: "Maria Sofía", lastName: "Martínez Tao", type: "Titular" },
] as const;


export default function InscripcionEvento() {
    const navigate = useNavigate();
    const params = useParams();
    const id = params.id;
    const evento = detallesEventoData.find(ev => ev.id === parseInt(id!));

    // => States para la inscripción
    // Socios registrados (se guardará su ID para la inscripción)
    const [registeredMembers, setRegisteredMembers] = useState<Member[]>([]);

    // Externos registrados (se guarda todos sus datos)
    const [registeredOutsiders, setRegisteredOutsiders] = useState<Outsider[]>([])
    
    // => States y funciones para acciones
    // Agregar un socio (búsqueda)
    const [memberSearchText, setMemberSearchText] = useState("");
    const [showMemberSuggestions, setShowMemberSuggestions] = useState(false);
    // const handleAddMember = (member: Member) => {
    //   setRegisteredMembers((prev) => [...prev, member]);
    // }

    // Quitar un socio
    const [memberToRemove, setMemberToRemove] = useState<Member | null>(null);
    const handleRemoveMember = (idToRemove: number) => {
      setRegisteredMembers((prev) => prev.filter((registered) => registered.id !== idToRemove));
      setMemberToRemove(null);
    }

    // Agregar, editar y quitar un externo
    // Manejamos varios modales a la vez (solo un tipo abierto a la vez o ninguno)
    const [outsiderModal, setOutsiderModal] = useState<null | "add" | "edit" | "remove">(null);

    // Agregar externo
    const handleAddOutsider = (newOutsider: Outsider) => {
      setRegisteredOutsiders((prev) => [...prev, newOutsider]);
      setOutsiderModal(null);
    };

    // Editar externo
    const handleEditOutsider = (updatedOutsider: Outsider) => {
      setRegisteredOutsiders((prev) => prev.map((outsider) => outsider.id === updatedOutsider.id ? updatedOutsider : outsider));
      setOutsiderToChange(null);
      setOutsiderModal(null);
    };

    // Quitar externo
    const handleRemoveOutsider = (idToRemove: string) => {
      setRegisteredOutsiders((prev) => prev.filter((outsider) => outsider.id !== idToRemove));
      setOutsiderToChange(null);
      setOutsiderModal(null);
    };

    // => Aparte, para que modificar el externo (y de paso eliminarlo, aunque no requiera state esto)
    // y obtener los datos colocados inicialmente, usammos un state más
    const [outsiderToChange, setOutsiderToChange] = useState<Outsider | null>(null);
    // => toChange: puede editarse o eliminarse
    

    if(!evento) {
        return (
            <div className="max-w-7xl !mx-auto !p-4">
                <h1 className="!text-2xl !font-bold">Ups! Evento no encontrado</h1>
            </div>
        );
    }

    return (
        <div className="!bg-gradient-to-b !from-[var(--brand)] !to-[var(--bg-dark)] !p-4">
            {/* Botón Regresar */}
            <button
                className="
                !bg-transparent !text-[var(--text-light)] !p-3 !rounded-[10px] !mb-4 !flex !items-center !cursor-pointer
                hover:!bg-[var(--brand-light)]/75 hover:!text-[var(--text-light)] !transition-colors !duration-300
                dark:!text-[var(--text-light)]
                "
                onClick={() => navigate("/eventos/detalle/" + id)}
            >
                <span className="!text-lg !mr-2">←</span> Regresar
            </button>

            {/* Info del evento */}
            <div className="!w-full">
                <h2 className="!text-3xl !font-bold !mx-auto !text-center !text-[var(--text-light)]">
                    {evento.title} {evento.onlyMembers &&
                        <span className="text-sm border rounded-full bg-[var(--bg-info)] !px-2 font-normal !text-[var(--text-dark)]">
                            Solo miembros
                        </span>
                    }
                </h2>
                <div className="!flex !justify-center !gap-x-10 !text-[18px] !font-semibold !mx-auto !text-[var(--text-light)]">
                    <p>
                        📅 {evento.date}
                    </p>
                    <p>
                        ⌚ {evento.hours}
                    </p>
                </div>
            </div>

            {/* Páneles de inscripción */}
            <div className="!flex !flex-wrap !justify-center !gap-10 !mt-6">
              
              {/* Inscripción de socios */}
              <div className="!bg-[var(--bg-light-alt)] !rounded-[10px] !shadow-lg !w-full !max-w-2xl !p-6 !flex !flex-col !justify-between !h-[450px]">
                <div className="!space-y-4">
                  
                  {/* Titulo y precio */}
                  <div className="!flex !justify-between !items-center">
                    <h2 className="!text-xl !font-semibold !text-[var(--brand)]">Inscripción de socios</h2>
                    <span className="!text-lg font-semibold !text-[var(--brand-light)]">S/. {evento.priceXMember} por entrada</span>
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
                                <span className="!font-medium">{member.name} {member.lastName}</span>
                                <span className="!text-gray-500 !text-xs !flex !items-center !gap-1">{member.type}</span>
                              </div>
                              <button
                                className="!bg-[var(--bg-light-alt)] !px-2 !py-1 !rounded !text-[var(--text-dark)] hover:!bg-[var(--bg-light-alt)]/90"
                                onMouseDown={() => setRegisteredMembers([...registeredMembers, member])}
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
                      onRemove={() => handleRemoveMember(memberToRemove.id)}
                      member={memberToRemove}
                    />
                  }

                </div>

                {/* Resumen de inscripción */}
                <div className="!flex !justify-center !gap-6 !text-lg !font-semibold !text-[var(--brand-light)] !pt-4">
                  <span>Inscritos: <strong className="!text-[var(--text-dark)]">{registeredMembers.length}</strong></span>
                  <span>Total: <strong className="!text-[var(--text-dark)]">S/. {registeredMembers.length * evento.priceXMember}</strong></span>
                </div>

              </div>

              {/* --------------------------------------------------------------------------------------------------------------------------------------- */}

              {/* Inscripción de externos */}
              <div className="!bg-[var(--bg-light-alt)] !rounded-[10px] !shadow-lg !w-full !max-w-2xl !p-6 !flex !flex-col !justify-between !h-[450px]">
                <div className="!space-y-4 !overflow-auto">
                  {/* Titulo y precio */}
                  <div className="!flex !justify-between !items-center">
                    <h2 className="!text-xl !font-semibold !text-[var(--brand)]">Inscripción de externos</h2>
                    <span className="!text-lg !font-semibold !text-[var(--brand-light)]">S/. {evento.priceXOutsider} por entrada</span>
                  </div>

                  {/* Agregar externos a la inscripción */}
                  <div>
                    <button className="
                      !bg-[var(--brand-light)] !px-4 !py-2 !rounded !text-sm !text-[var(--text-light)] !flex !items-center !gap-1
                      hover:!bg-[var(--brand-light)]/90 !cursor-pointer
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
                      onAdd={handleAddOutsider}
                    />
                  }

                  {/* Listado de externos inscritos */}
                  <div>
                    <h3 className="!text-md !font-semibold !text-[var(--brand-light)] !flex !items-center !gap-1">
                      Lista de inscritos
                      <Info size={14} />
                    </h3>
                    <ul className="!divide-y !text-sm !text-[var(--text-dark)] !max-h-40 !overflow-auto !mt-2">
                      {registeredOutsiders
                        .map((outsider) => (
                          <li key={outsider.id} className="!flex !items-center !justify-between !p-2 !border-[var(--text-dark)]">
                            <div className="!flex !flex-col">
                              <span className="!font-medium">{outsider.name} {outsider.lastName}</span>
                              <span className="!text-gray-500 !text-xs">{outsider.documentId || "Sin documento indicado"}</span>
                            </div>
                            <div className="!flex gap-2">
                              <button
                                className="!cursor-pointer"
                                onClick={() => {
                                  setOutsiderToChange(outsider);
                                  setOutsiderModal("edit");
                                }}
                              >
                                  <Edit size={16} />
                              </button>
                              <button
                                className="!cursor-pointer"
                                onClick={() => {
                                  setOutsiderToChange(outsider);
                                  setOutsiderModal("remove");
                                }}
                              >
                                <X size={16} />
                              </button>
                            </div>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                {/* Modal de modificación de externos */}
                {outsiderModal === "edit" && outsiderToChange &&
                  <ModalEditarExterno
                    onCancel={() => setOutsiderModal(null)}
                    onEdit={handleEditOutsider}
                    outsiderToEdit={outsiderToChange}
                  />
                }

                {/* Modal de quitado de externos */}
                {outsiderModal === "remove" && outsiderToChange &&
                  <ModalQuitarExterno
                    onCancel={() => setOutsiderModal(null)}
                    onRemove={() => handleRemoveOutsider(outsiderToChange.id)}
                    outsiderToRemove={outsiderToChange}
                  />
                }

                {/* Resumen de inscripción */}
                <div className="!flex !justify-center !gap-6 !text-lg !font-semibold !text-[var(--brand-light)] !pt-4">
                  <span>Inscritos: <strong className="!text-[var(--text-dark)]">{registeredOutsiders.length}</strong></span>
                  <span>Total: <strong className="!text-[var(--text-dark)]">S/. {registeredOutsiders.length * evento.priceXOutsider}</strong></span>
                </div>
              </div>

            </div>
            {/* Botonera de inscripción */}
            <div className="!flex !justify-center !gap-4 !mt-6 !mb-6">
              <button
                className="!px-4 !py-2 !rounded !bg-[var(--brand)] !text-[var(--text-light)] hover:!bg-[var(--brand)]/90 !cursor-pointer !w-72"
                onClick={() => navigate("/eventos/pago/" + id)}
              >
                Confirmar inscripciones
              </button>
              <button
                className="!px-4 !py-2 !rounded !bg-[var(--brand-light)] !text-[var(--text-light)] hover:!bg-[var(--brand-light)]/90 !cursor-pointer !w-72"
              >
                Cancelar operación
              </button>
            </div>


        </div>
    )
}