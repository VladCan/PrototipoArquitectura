import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { EventPagesState, type Event, type Member, type Outsider } from "../../utils/Eventos";
//import { useQuery } from "@tanstack/react-query";
import PanelSocios from "./components/PanelSocios";
import PanelExternos from "./components/PanelExternos";

import InfoEvento from "../../utils/InfoEvento";
import ModalConfirmarInscripcion from "./modals/ModalConfirmarInscripcion";
import ModalCancelarOperacion from "./modals/ModalCancelarOperacion";
//import { apiMembershipXMember } from "@/lib/api/apiMembershipXMember";
// Miembros de la membresía actual
/*const membershipMembers: Member[] = [
  { id: 1, name: "Pedro Armando", lastName: "Herrera Saenz", type: "Cónyuge" },
  { id: 2, name: "Raul Hernando", lastName: "Martínez Vela", type: "Padre/Madre" },
  { id: 3, name: "Paula Adriana", lastName: "Martínez Tao", type: "Hermano/a" },
  { id: 4, name: "Daniel", lastName: "Marqués Martínez", type: "Hijo/a" },
  { id: 5, name: "Maria Sofía", lastName: "Martínez Tao", type: "Titular" },
] as const;*/
/*
async function getUsersByCommonMemberships(id: string): Promise<Member[]> {
  const res = await apiMembershipXMember.membershipXMember[":id"].$get({ param: { id } });
  const data = await res.json();
  return data as unknown as Member[];
}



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

*/

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function InscripcionEvento() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  // => States para la inscripción
  const [membershipMembers, setMembershipMembers] = useState<Member[] | null>(null);
  const [event, setEvent] = useState<Event | null>(null);
  const [registeredMembers, setRegisteredMembers] = useState<Member[]>([]);
  const [registeredOutsiders, setRegisteredOutsiders] = useState<Outsider[]>([]);
  const [buttonPanelAction, setButtonPanelAction] = useState<"confirmar" | "cancelar" | null>(null);
  const [error, setError] = useState('');


  const loadPageState = useCallback(async () => {
      const eventPagesState = location.state as EventPagesState;
      if(eventPagesState) {
        setEvent(eventPagesState.stateEvent);
        if(eventPagesState.hasInscriptionInfo) {
          setRegisteredMembers(eventPagesState.stateMembers);
          setRegisteredOutsiders(eventPagesState.stateOutsiders);
        }
      } else {
          setEvent(null); // Puede mostrar "evento no encontrado"
      }
  }, [location.state])

  const fetchMembershipMembers = useCallback(async () => {
  setMembershipMembers(null);
  setError('');

  try {
    // 1) Obtener usuario autenticado usando cookie
    const resUser = await fetch("http://localhost:3000/auth/me", {
      method: "GET",
      credentials: "include", // ← muy importante para enviar la cookie de sesión
    });

    if (!resUser.ok) {
      throw new Error("No se pudo obtener la información del usuario");
    }

    const user = await resUser.json(); // ya es un objeto, no necesitas parsear
    const userId = user.id;

    if (!userId) {
      throw new Error("ID de usuario no disponible");
    }

    // 2) Hacer petición para obtener miembros de la membresía
    const res = await fetch(`http://localhost:3000/api/membershipXMember/${userId}`, {
      method: 'GET',
      credentials: 'include', // también aquí si el endpoint está protegido con cookies
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.message || `Error ${res.status}: No se pudo obtener los miembros de la membresía`);
    }

    const data = await res.json() as Member[];
    setMembershipMembers(data);

  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Error desconocido';
    setError(msg);
    console.error('Error al obtener miembros de membresía:', msg);
  }
}, []);

  
  

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      await Promise.all([loadPageState(), fetchMembershipMembers()]);
      setLoading(false)

    }

    loadData();
  }, [loadPageState, fetchMembershipMembers]);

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
          { state: {
              hasInscriptionInfo: true,
              stateEvent: event,
              stateMembers: registeredMembers,
              stateOutsiders: registeredOutsiders
          } as EventPagesState })
  }

  // Cancelar operación
  const handleCancelOperation = () => {
    setButtonPanelAction(null);
    navigate("/eventos/detalle",
        { state : {
            hasInscriptionInfo: false,
            stateEvent: event
        } as EventPagesState })
  }

  // Regresar o cancelar operación
  const handleBackOrCancelClick = () => {
    if(registeredMembers.length === 0 && registeredOutsiders.length === 0) {
        navigate("/eventos/detalle",
        { state : {
            hasInscriptionInfo: false,
            stateEvent: event
        } as EventPagesState })
    } else {
      setButtonPanelAction("cancelar")
    }
  }

  // Renderizado

  if(loading) {
    return (
      <div className="max-w-7xl mx-auto p-4">
              <h1 className="text-2xl font-bold">Cargando...</h1>
          </div>
    );
  }
  
  if (error) return <p className="p-4 text-red-500">Error: {error}</p>
  
  if(!event) {
      return (
          <div className="max-w-7xl mx-auto p-4">
              <h1 className="text-2xl font-bold">Ups! Evento no encontrado</h1>
          </div>
      );
  }

  if(!membershipMembers) {
    return (
          <div className="max-w-7xl mx-auto p-4">
              <h1 className="text-2xl font-bold">Ups! Miembros de membresía no encontrados</h1>
          </div>
      );
  }

  if (membershipMembers.length === 0) {
    return (
      <div className="max-w-7xl mx-auto p-4">
        <h1 className="text-2xl font-bold">No hay socios disponibles en la membresía.</h1>
      </div>
    );
  }

  // Si todo está bien ...
  return (
      <div className="bg-gradient-to-b from-[var(--brand)] to-[var(--bg-dark)] p-4">
        {/* Botón Regresar */}
        <Button
            onClick={handleBackOrCancelClick}
            variant="ghost"
            className="navigate-custom"
        >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-normal text-base">Regresar</span>
        </Button>

          {/* Info del evento */}
          <InfoEvento event={event}/>

          {/* Páneles de inscripción */}
          <div className="flex flex-wrap justify-center gap-10 mt-6">
          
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
          <div className="flex flex-wrap justify-center gap-4 mt-6 mb-6 mx-auto">
            <Button
              className="py-5 px-3 rounded bg-[var(--brand)] text-[var(--text-light)] text-md hover:bg-[var(--brand)]/90 cursor-pointer w-72"
              onClick={() => setButtonPanelAction("confirmar")}
            >
                Confirmar inscripciones
            </Button>
            <Button
              className="py-5 px-3 rounded bg-[var(--brand-light)] text-[var(--text-light)] text-md hover:bg-[var(--brand-light)]/90 cursor-pointer w-72"
              onClick={handleBackOrCancelClick}
            >
                Cancelar operación
            </Button>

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