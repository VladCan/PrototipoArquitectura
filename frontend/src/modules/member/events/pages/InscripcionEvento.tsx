import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UserPlus, Info, X, Edit } from "lucide-react";
import ModalAgregarExterno from "./ModalAgregarExterno";
import ModalEditarExterno from "./ModalEditarExterno";
import ModalQuitarExterno from "./ModalQuitarExterno";
import ModalQuitarSocio from "./ModalQuitarSocio";

import { type Member } from "../utils/Eventos";
// import { type Outsider } from "../utils/Eventos";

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


// type OutsiderToRegister = {
//     id: string;
//     name: string;
//     lastName: string;
//     documentType: "DNI" | "Pasaporte" | "Carnet de extranjería";
//     documentNumber: string;
// };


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

    // Muy pronto ... (interactuación con el mas info)
    // const [showInfoMember, setShowInfoMember] = useState(false);
    // const [showInfoOutsider, setShowInfoOutsider] = useState(false);

    // let infoMemberTimer : NodeJS.Timeout | undefined;
    // let infoOutsiderTimer : NodeJS.Timeout | undefined;

    // const handleInfoForMemberMouseOver = (e: React.MouseEvent) => {
    //   if(infoMemberTimer) {
    //     clearTimeout(infoMemberTimer);
    //   }

    //   infoMemberTimer = setTimeout(() => {
    //     setShowInfoMember(true);
    //   }, 300);
    // }

    // const handleInfoForOutsiderMouseOver = (e: React.MouseEvent) => {

    // }

    
    
    // const [openConfirmModal, setOpenConfirmModal] = useState(false);
    // const [openCancelModal, setOpenCancelModal] = useState(false);

    // => States para la inscripción
    // Socios registrados (se guardará su ID para la inscripción)
    const [membersRegistered, setMembersRegistered] = useState<Member[]>([]);

    // Externos registrados (se guarda todos sus datos)
    //const [outsidersRegistered, setOutsidersRegistered] = useState<Outsider[]>([])
    
    // => States para acciones

    // Agregar un socio (búsqueda)
    const [memberSearchText, setMemberSearchText] = useState("");
    const [showMemberSuggestions, setShowMemberSuggestions] = useState(false);

    
    // Quitar un socio
    const [openRemoveMemberModal, setOpenRemoveMemberModal] = useState(false);
    const closeRemoveMemberModal = () => {
      setOpenRemoveMemberModal(false);
    }
    const removeMember = () => {
      console.log("Removing member ...");
      closeRemoveMemberModal();
    }

    // Agregar un invitado externo
    const [openAddOutsiderModal, setOpenAddOutsiderModal] = useState(false);
    const closeAddOutsiderModal = () => {
      setOpenAddOutsiderModal(false);
    }
    const addOutsider = () => {
      console.log("Adding Outsider ...");
      closeAddOutsiderModal();
    }

    // Editar un invitado externo
    const [openEditOutsiderModal, setOpenEditOutsiderModal] = useState(false);
    const closeEditOutsiderModal = () => {
      setOpenEditOutsiderModal(false);
    }
    const editOutsider = () => {
      console.log("Editing outsider ...");
      closeRemoveOutsiderModal();
    }

    // Quitar un invitado externo
    const [openRemoveOutsiderModal, setOpenRemoveOutsiderModal] = useState(false);
    const closeRemoveOutsiderModal = () => {
      setOpenRemoveOutsiderModal(false);
    }
    const removeOutsider = () => {
      console.log("Removing outsider ...");
      closeRemoveOutsiderModal();
    }
    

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
                  <div className="!w-2/3 !relative">
                    {/* Texto de buscador */}
                    <div className="!flex !items-center !relative">
                      <UserPlus size={40} strokeWidth={3} className="!bg-transparent !p-2 !rounded !text-[var(--text-dark)] !absolute"/>
                      <input
                        type="search" placeholder="Ingrese el nombre del socio a inscribir"
                        className="!flex-1 !rounded !shadow !p-2 !pl-12 !text-sm !text-gray-700"
                        value={memberSearchText}
                        onChange={(e) => setMemberSearchText(e.target.value)}
                      />
                    </div>
                    {/* Sugerencias */}
                    <ul className="!z-10 !absolute !bg-[var(--bg-light-alt)] !w-full !border !shadow">
                        {membershipMembers
                          .filter((member) => 
                            !membersRegistered.some((registered) => registered.id === member.id) &&
                            member.name.concat(member.lastName).toLowerCase().includes(memberSearchText.toLowerCase())
                          )
                          .map((member) => (
                          <li key={member.id} className="!flex !justify-between !items-center !p-2 !border-b">
                            <span>{member.name} {member.lastName}</span>
                            <button
                              className="!bg-[var(--bg-light-alt)] !px-2 !py-1 !rounded !text-[var(--text-dark)] hover:!bg-[var(--bg-light-alt)]/90"
                              onClick={() => setMembersRegistered([...membersRegistered, member])}
                            >
                              Inscribir
                            </button>
                          </li>
                          ))
                        }
                    </ul>
                  </div>

                  {/* Listado de socios inscritos */}
                  <div>
                    <h3 className="!text-md !font-semibold !text-[var(--brand-light)] !flex !items-center !gap-1">
                      Lista de inscritos
                      <Info size={14}/>
                    </h3>
                    <ul className="!divide-y !text-sm !text-[var(--text-dark)] !max-h-52 !overflow-auto !mt-2">
                      {membersRegistered.map((member) => (
                        <li key={member.id} className="!flex !items-center !justify-between !p-2 !border-[var(--text-dark)]">
                          <div className="!flex !flex-col">
                            <span className="!font-medium">{member.name} {member.lastName}</span>
                            <span className="!text-gray-500 !text-xs !flex !items-center !gap-1">{member.type}</span>
                          </div>
                          <button className="!cursor-pointer" onClick={() => setOpenRemoveMemberModal(true)}><X size={16} /></button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Modal de quitado de socios */}
                  {openRemoveMemberModal && <ModalQuitarSocio closeModal={closeRemoveMemberModal} removeMember={removeMember}/>}

                </div>

                {/* Resumen de inscripción */}
                <div className="!flex !justify-center !gap-6 !text-lg !font-semibold !text-[var(--brand-light)] !pt-4">
                  <span>Inscritos: <strong className="!text-[var(--text-dark)]">3</strong></span>
                  <span>Total: <strong className="!text-[var(--text-dark)]">S/. 60</strong></span>
                </div>

              </div>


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
                    onClick={() => setOpenAddOutsiderModal(true)}
                    >
                      <UserPlus size={20}/> Agregar externo
                    </button>
                  </div>

                  {/* Modal de inscripción de externos */}
                  {openAddOutsiderModal && <ModalAgregarExterno closeModal={closeAddOutsiderModal} addOutsider={addOutsider}/>}

                  {/* Listado de externos inscritos */}
                  <div>
                    <h3 className="!text-md !font-semibold !text-[var(--brand-light)] !flex !items-center !gap-1">
                      Lista de inscritos
                      <Info size={14} />
                    </h3>
                    <ul className="!divide-y !text-sm !text-[var(--text-dark)] !max-h-40 !overflow-auto !mt-2">
                      {[
                        { id: '001', nombre: 'Yamile Navarro Vilchéz', dni: '61528154' },
                        { id: '002', nombre: 'Rodrigo Manuel Sánchez Cruz', dni: undefined },
                      ].map((item) => (
                        <li key={item.id} className="!flex !items-center !justify-between !p-2 !border-[var(--text-dark)]">
                          <div className="!flex !flex-col">
                            <span className="!font-medium">{item.nombre}</span>
                            <span className="!text-gray-500 !text-xs">{item.dni || "Sin documento indicado"}</span>
                          </div>
                          <div className="!flex gap-2">
                            <button className="!cursor-pointer" onClick={() => setOpenEditOutsiderModal(true)}><Edit size={16} /></button>
                            <button className="!cursor-pointer" onClick={() => setOpenRemoveOutsiderModal(true)}><X size={16} /></button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Modal de modificación de externos */}
                {openEditOutsiderModal && <ModalEditarExterno closeModal={closeEditOutsiderModal} editOutsider={editOutsider} />}

                {/* Modal de quitado de externos */}
                {openRemoveOutsiderModal && <ModalQuitarExterno closeModal={closeRemoveOutsiderModal} removeOutsider={removeOutsider} />}

                {/* Resumen de inscripción */}
                <div className="!flex !justify-center !gap-6 !text-lg !font-semibold !text-[var(--brand-light)] !pt-4">
                  <span>Inscritos: <strong className="!text-[var(--text-dark)]">2</strong></span>
                  <span>Total: <strong className="!text-[var(--text-dark)]">S/. 70</strong></span>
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