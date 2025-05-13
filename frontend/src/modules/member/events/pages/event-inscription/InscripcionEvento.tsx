import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { type Event, type Member, type Outsider } from "../../utils/Eventos";
import PanelSocios from "./components/PanelSocios";
import PanelExternos from "./components/PanelExternos";

// Por editar (hasta que documenten el endpoint)
const detallesEventoData : Event[] = [
    {
      id: 1,
      name: 'Concierto al aire libre',
      allowOutsiders: true,
      date:  '13/05/2024',
      startHour: '18:00',
      endHour: '20:00',
      description: 'Disfruta de una noche mágica con música en vivo bajo las estrellas. Trae tu manta y disfruta de la mejor música.',
      spaceUsed: 'Parque Central',
      ticketPriceMember: 20,
      ticketPriceGuest: 35,
      capacity: 150,
      numberOfAssistants: 34
    }
]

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
    const event = detallesEventoData.find(ev => ev.id === parseInt(id!));

    // => States para la inscripción
    // Socios registrados (se guardará su ID para la inscripción)
    const [registeredMembers, setRegisteredMembers] = useState<Member[]>([]);

    // Externos registrados (se guarda todos sus datos)
    const [registeredOutsiders, setRegisteredOutsiders] = useState<Outsider[]>([]);

    // Agregar un socio
    const handleAddMember = (member: Member) => {
      setRegisteredMembers((prev) => [...prev, member]);
    }

    // Quitar un socio
    const handleRemoveMember = (idToRemove: number) => {
      setRegisteredMembers((prev) => prev.filter((registered) => registered.id !== idToRemove));
    }

    // Agregar externo
    const handleAddOutsider = (newOutsider: Outsider) => {
      setRegisteredOutsiders((prev) => [...prev, newOutsider]);
    };

    // Editar externo
    const handleEditOutsider = (updatedOutsider: Outsider) => {
      setRegisteredOutsiders((prev) => prev.map((outsider) => outsider.id === updatedOutsider.id ? updatedOutsider : outsider));
    };

    // Quitar externo
    const handleRemoveOutsider = (idToRemove: string) => {
      setRegisteredOutsiders((prev) => prev.filter((outsider) => outsider.id !== idToRemove));
    };
    

    if(!event) {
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
                    {event.name} {!event.allowOutsiders &&
                        <span className="text-sm border rounded-full bg-[var(--bg-info)] !px-2 font-normal !text-[var(--text-dark)]">
                            Solo miembros
                        </span>
                    }
                </h2>
                <div className="!flex !justify-center !gap-x-10 !text-[18px] !font-semibold !mx-auto !text-[var(--text-light)]">
                    <p>
                        📅 {event.date}
                    </p>
                    <p>
                        ⌚ {event.startHour} - {event.endHour}
                    </p>
                </div>
            </div>

            {/* Páneles de inscripción */}
            <div className="!flex !flex-wrap !justify-center !gap-10 !mt-6">
              
              <PanelSocios
                event={event}
                membershipMembers={membershipMembers}
                registeredMembers={registeredMembers}
                onAdd={handleAddMember}
                onRemove={handleRemoveMember}
              />

              <PanelExternos
                event={event}
                registeredOutsiders={registeredOutsiders}
                onAdd={handleAddOutsider}
                onEdit={handleEditOutsider}
                onRemove={handleRemoveOutsider}
              />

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