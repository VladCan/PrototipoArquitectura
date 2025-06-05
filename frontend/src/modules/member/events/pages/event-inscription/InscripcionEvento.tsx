import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { type EventInfo } from "@/shared/types/Activities";
import { type EventPagesState } from "../../utils/Eventos";
import { type Member, type Outsider } from "@/shared/types/Person";
import InfoEvento from "../../utils/InfoEvento";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import PanelSocios from "@/shared/components/PanelSocios";
import PanelExternos from "@/shared/components/PanelExternos";
import ModalConfirmarInscripcion from "@/shared/modals/ModalConfirmarInscripcion";
import ModalCancelarOperacion from "@/shared/modals/ModalCancelarOperacion";
import ModalPagoInscripcion from "@/shared/modals/ModalPagoInscripcion";

export default function InscripcionEvento() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  // => States para la inscripción
  const [membershipMembers, setMembershipMembers] = useState<Member[] | null>(null);
  const [event, setEvent] = useState<EventInfo | null>(null);
  const [registeredMembers, setRegisteredMembers] = useState<Member[]>([]);
  const [registeredOutsiders, setRegisteredOutsiders] = useState<Outsider[]>([]);
  const [buttonPanelAction, setButtonPanelAction] = useState<"confirm" | "cancel" | "pay" | null>(null);

  const loadPageState = useCallback(async () => {
      const state = location.state as EventPagesState | null;
      if (!state || !state.stateEvent) {
        setEvent(null);
        setMembershipMembers(null);
        return;
      }

      setEvent(state.stateEvent);
      setMembershipMembers(state.membershipMembers ?? null);
  }, [location.state]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await loadPageState();
      setLoading(false);
    }

    loadData();
  }, [loadPageState]);

  // HANDLERS

  // Agregar un socio
  const handleAddMember = useCallback((member: Member) => {
    setRegisteredMembers((prev) => [...prev, member]);
  }, []);

  // Quitar un socio
  const handleRemoveMember = useCallback((idToRemove: number) => {
    setRegisteredMembers((prev) => prev.filter((registered) => registered.id !== idToRemove));
  }, []);

  // Agregar externo
  const handleAddOutsider = useCallback((newOutsider: Outsider) => {
    setRegisteredOutsiders((prev) => [...prev, newOutsider]);
  }, []);

  // Editar externo
  const handleEditOutsider = useCallback((updatedOutsider: Outsider) => {
    setRegisteredOutsiders((prev) => prev.map((outsider) => outsider.id === updatedOutsider.id ? updatedOutsider : outsider));
  }, []);

  // Quitar externo
  const handleRemoveOutsider = useCallback((idToRemove: string) => {
    setRegisteredOutsiders((prev) => prev.filter((outsider) => outsider.id !== idToRemove));
  }, []);

  // Confirmar inscripción
  const handleConfirmInscription = useCallback(() => {
    setButtonPanelAction("pay");
  }, []);

  // Ir a detalle de evento
  const navigateToEventDetail = useCallback(() => {
    navigate("/eventos/detalle",
        { state : {
            stateEvent: event
        } as EventPagesState });
  }, [navigate, event]);

  // Regresar o cancelar operación
  const handleBackOrCancelClick = useCallback(() => {
    if(registeredMembers.length === 0 && registeredOutsiders.length === 0) {
        navigateToEventDetail();
    } else {
      setButtonPanelAction("cancel");
    }
  }, [registeredMembers.length, registeredOutsiders.length, navigateToEventDetail]);

  // Renderizado

  if(loading) {
    return (
      <div className="max-w-7xl mx-auto p-4">
              <h1 className="text-2xl font-bold">Cargando...</h1>
          </div>
    );
  }
  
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
      <div className="flex flex-col items-center justify-center gap-8 px-4 sm:px-6 lg:px-12 py-8">
        {/* Botón Regresar */}
        <div className="relative w-full max-w-[1343px] ">
            <Button
                onClick={handleBackOrCancelClick}
                variant="ghost"
                className="navigate-custom"
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="font-normal text-base ">Regresar</span>
            </Button>
        </div>

        {/* Info del evento */}
        <InfoEvento event={event}/>

        {/* Páneles de inscripción */}
        <div className="flex flex-wrap justify-center gap-10 w-full">
        
          <PanelSocios
            type='event'
            activity={event}
            membershipMembers={membershipMembers}
            registeredMembers={registeredMembers}
            onAdd={handleAddMember}
            onRemove={handleRemoveMember}
          />

          <PanelExternos
            type='event'
            activity={event}
            registeredOutsiders={registeredOutsiders}
            onAdd={handleAddOutsider}
            onEdit={handleEditOutsider}
            onRemove={handleRemoveOutsider}
          />

        </div>

        {/* Botonera de inscripción */}
        <div className="flex flex-wrap  items-center justify-center gap-4 mx-auto">
          <Button
            className="text-[var(--text-light)] font-medium cursor-pointer button3-custom"
            size="lg"
            onClick={() => setButtonPanelAction("confirm")}
          >
            Confirmar inscripciones
          </Button>
          <Button
            className="w-56 text-[var(--text-light)] font-medium cursor-pointer button4-custom"
            size="lg"
            onClick={handleBackOrCancelClick}
          >
            Cancelar operación
          </Button>

          {buttonPanelAction === "confirm" &&
              <ModalConfirmarInscripcion
                  type='event'
                  activity={event}
                  onConfirm={handleConfirmInscription}
                  onCancel={() => setButtonPanelAction(null)}
                  registeredMembers={registeredMembers}
                  registeredOutsiders={registeredOutsiders}
              />
          }

          {buttonPanelAction === "cancel" &&
              <ModalCancelarOperacion
                  onConfirm={() => {
                    setButtonPanelAction(null);
                    navigateToEventDetail();
                  }}
                  onCancel={() => setButtonPanelAction(null)}               
              />
          }

          {buttonPanelAction === 'pay' && 
              <ModalPagoInscripcion
                  type="event"
                  activity={event}
                  onCancel={() => setButtonPanelAction(null)}
                  registeredMembers={registeredMembers}
                  registeredOutsiders={registeredOutsiders}
              />
          }
      </div>

    </div>
  )
}