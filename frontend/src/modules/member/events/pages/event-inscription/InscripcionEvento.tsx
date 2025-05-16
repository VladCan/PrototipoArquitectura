import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { EventPagesState, type Event, type Member, type Outsider } from "../../utils/Eventos";
import { useQuery } from "@tanstack/react-query";
import PanelSocios from "./components/PanelSocios";
import PanelExternos from "./components/PanelExternos";

import InfoEvento from "../../utils/InfoEvento";
import ModalConfirmarInscripcion from "./modals/ModalConfirmarInscripcion";
import ModalCancelarOperacion from "./modals/ModalCancelarOperacion";
import { apiMembershipXMember } from "@/lib/api/apiMembershipXMember";
// Miembros de la membresía actual
/*const membershipMembers: Member[] = [
  { id: 1, name: "Pedro Armando", lastName: "Herrera Saenz", type: "Cónyuge" },
  { id: 2, name: "Raul Hernando", lastName: "Martínez Vela", type: "Padre/Madre" },
  { id: 3, name: "Paula Adriana", lastName: "Martínez Tao", type: "Hermano/a" },
  { id: 4, name: "Daniel", lastName: "Marqués Martínez", type: "Hijo/a" },
  { id: 5, name: "Maria Sofía", lastName: "Martínez Tao", type: "Titular" },
] as const;*/

async function getUsersByCommonMemberships(id: string): Promise<Member[]> {
  const res = await apiMembershipXMember.membershipXMember[":id"].$get({ param: { id } });
  const data = await res.json();
  return data as unknown as Member[];
}

export default function InscripcionEvento() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  // => States para la inscripción
  //const selectedCategory = location.state?.selectedCategory as string;
  const userRaw = localStorage.getItem("user");
  const user = userRaw ? JSON.parse(userRaw) : null;
  const userId = user?.id;

  const [event, setEvent] = useState<Event | null>(null);
  const [registeredMembers, setRegisteredMembers] = useState<Member[]>([]);
  const [registeredOutsiders, setRegisteredOutsiders] = useState<Outsider[]>([]);
  const [buttonPanelAction, setButtonPanelAction] = useState<"confirmar" | "cancelar" | null>(null);
  const [membershipMembers, setMembershipMembers] = useState<Member[]>([]);
  
   const { data, error, isLoading } = useQuery({
    queryKey: ['get-common-memberships', userId],
    queryFn: () => getUsersByCommonMemberships(userId),
    enabled: !!userId,
  });

useEffect(() => {
    if (data && data.length > 0) {
      setMembershipMembers(data);
      console.log("Miembros de la membresía actual:", data);
    }
  }, [data]);
  
  useEffect(() => {
    setLoading(true);
    const eventPagesState = location.state as EventPagesState;
    if (eventPagesState) {
      setEvent(eventPagesState.stateEvent);
      if (eventPagesState.hasInscriptionInfo) {
        setRegisteredMembers(eventPagesState.stateMembers);
        setRegisteredOutsiders(eventPagesState.stateOutsiders);
      }
    } else {
      setEvent(null); // Puede mostrar "evento no encontrado"
    }
    setLoading(false);
  }, [error, location.state]);

  if (error) return <div>Error del servidor: {error.message}</div>;
  if (loading || isLoading) {
    return (
      <div className="max-w-7xl !mx-auto !p-4">
        <h1 className="!text-2xl !font-bold">Cargando...</h1>
      </div>
    );
  }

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

  // Confirmar inscripción
  const handleConfirmInscription = () => {
    setButtonPanelAction(null);
    navigate("/eventos/pago",
      {
        state: {
          hasInscriptionInfo: true,
          stateEvent: event,
          stateMembers: registeredMembers,
          stateOutsiders: registeredOutsiders
        } as EventPagesState
      })
  }

  // Cancelar operación
  const handleCancelOperation = () => {
    setButtonPanelAction(null);
    navigate("/eventos/detalle",
      {
        state: {
          hasInscriptionInfo: false,
          stateEvent: event
        } as EventPagesState
      })
  }

  if (loading) {
    return (
      <div className="max-w-7xl !mx-auto !p-4">
        <h1 className="!text-2xl !font-bold">Cargando...</h1>
      </div>
    );
  }


  if (!event) {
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
        onClick={() => {
          if (registeredMembers.length === 0 && registeredOutsiders.length === 0) {
            navigate("/eventos/detalle",
              {
                state: {
                  hasInscriptionInfo: false,
                  stateEvent: event
                } as EventPagesState
              })
          } else {
            setButtonPanelAction("cancelar")
          }
        }}
      >
        <span className="!text-lg !mr-2">←</span> Regresar
      </button>

      {/* Info del evento */}
      <InfoEvento event={event} />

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
          onClick={() => setButtonPanelAction("confirmar")}
        >
          Confirmar inscripciones
        </button>
        <button
          className="!px-4 !py-2 !rounded !bg-[var(--brand-light)] !text-[var(--text-light)] hover:!bg-[var(--brand-light)]/90 !cursor-pointer !w-72"
          onClick={() => {
            if (registeredMembers.length === 0 && registeredOutsiders.length === 0) {
              navigate("/eventos/detalle",
                {
                  state: {
                    hasInscriptionInfo: false,
                    stateEvent: event
                  } as EventPagesState
                })
            } else {
              setButtonPanelAction("cancelar")
            }
          }}
        >
          Cancelar operación
        </button>

        {buttonPanelAction === "confirmar" &&
          <ModalConfirmarInscripcion
            onConfirm={handleConfirmInscription}
            onCancel={() => setButtonPanelAction(null)}
            event={event}
            registeredMembers={registeredMembers}
            registeredOutsiders={registeredOutsiders}
          />
        }

        {buttonPanelAction === "cancelar" &&
          <ModalCancelarOperacion
            onConfirm={handleCancelOperation}
            onCancel={() => setButtonPanelAction(null)}
          />
        }
      </div>

    </div>
  )
}