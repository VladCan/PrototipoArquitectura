import { type Academy, type AcademyCourse, type DayOfTheWeek } from "@/shared/types/Activities";
import { type Member, type Outsider } from "@/shared/types/Person";
import { type AcademyPageState } from "../../utils/Academias";
import { Button } from "@/components/ui/button";
import { useUser } from "@/shared/context/UserContext";
import { ArrowLeft } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { dayMap } from "../../utils/utils";
import PanelSocios from "@/shared/components/PanelSocios";
import PanelExternos from "@/shared/components/PanelExternos";
import ModalConfirmarInscripcion from "@/shared/modals/ModalConfirmarInscripcion";
import ModalCancelarOperacion from "@/shared/modals/ModalCancelarOperacion";
import ModalPagoInscripcion from "@/shared/modals/ModalPagoInscripcion";



export default function InscripcionAcademia() {
    const {user} = useUser();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(true);
    // => States para la inscripción
    const [academy, setAcademy] = useState<Academy | null>(null);
    const [course, setCourse] = useState<AcademyCourse | null>(null);
    const [selectedDays, setSelectedDays] = useState<DayOfTheWeek[]>([]);
    const [pricingIndex, setPricingIndex] = useState(-1);

    const [membershipMembers, setMembershipMembers] = useState<Member[]>([]);
    const [registeredMembers, setRegisteredMembers] = useState<Member[]>([]);
    const [registeredOutsiders, setRegisteredOutsiders] = useState<Outsider[]>([]);
    const [buttonPanelAction, setButtonPanelAction] = useState<"confirm" | "cancel" | "pay" |null>(null);
    const [error, setError] = useState('');

    const loadPageState = useCallback(async () => {
        const state = location.state as AcademyPageState | null;

        if (!state) {
            setAcademy(null);
            setCourse(null);
            setSelectedDays([]);
            setPricingIndex(-1);
            return;
        }
        
        setAcademy(state.academySelected);
        setCourse(state.courseSelected);
        setSelectedDays(state.isFlexible ? state.daysSelected : []);
        setPricingIndex(state.isFlexible ? state.pricingIndex : 0);

        return state?.courseSelected;
    }, [location.state])
    

    const fetchMembershipMembers = useCallback(async () => {
        setMembershipMembers([]);
        setError('')

        try {
            const userId = user?.id;

            if (!userId) {
                throw new Error("No se pudo obtener el ID del usuario autenticado.");
            }

            const res1 = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/membershipXMember/${userId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include'
            })
            
            if(!res1.ok) {
                const data = await res1.json().catch(() => ({}))
                throw new Error(data.message || `Error ${res1.status}: No se pudo obtener los miembros de la membresía`)
            }
            
            const data1 = await res1.json() as Member[];

            setMembershipMembers(data1);

        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            setError(msg);
            console.error('Error al obtener miembros de membresía:', msg);
        }
    }, [user?.id]);
    

    useEffect(() => {
    const loadData = async () => {
        setLoading(true)
        await Promise.all([loadPageState(), fetchMembershipMembers()]);
        setLoading(false)
    }

    loadData();
    }, [loadPageState, fetchMembershipMembers]);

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

    // Ir a cursos de la academia
    const navigateToAcademyCourses = useCallback(() => {
        navigate("/academias/cursos", {
            state : {
                academySelected: academy
            } as AcademyPageState
        });
    }, [navigate, academy]);
    
    // Regresar / cancelar operación
    const handleBackOrCancelClick = useCallback(() => {
        if(registeredMembers.length === 0 && registeredOutsiders.length === 0) {
            navigateToAcademyCourses();
        } else {
            setButtonPanelAction("cancel");
        }
    }, [registeredMembers.length, registeredOutsiders.length, navigateToAcademyCourses]);

    // Renderizado

    if(loading) {
        return (
            <div className="max-w-7xl mx-auto p-4">
                    <h1 className="text-2xl font-bold">Cargando...</h1>
            </div>
        );
    }
    
    if (error) return <p className="p-4 text-red-500">Error: {error}</p>
    
    if(!academy || !course) {
        return (
            <div className="max-w-7xl mx-auto p-4">
                <h1 className="text-2xl font-bold">Ups! Curso no encontrado</h1>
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

            {/* Título y subtítulos */}
            <div className="relative w-full max-w-[1343px] dark:text-[var(--primary)]">
                <h1 className="font-bold text-5xl leading-[48px] ">
                    Inscripción a academias
                </h1>
                <h2 className="text-2xl my-1">
                    {course.name} - {academy.sport || "Deporte no definido"}
                </h2>
                <p>
                    {course.schedule
                        .filter((timeSlot) => {
                            if (course.courseType === "FLEXIBLE") return selectedDays.includes(timeSlot.day);
                            return true;
                        })
                        .map((timeSlot) => {
                            return `${dayMap[timeSlot.day]} ${timeSlot.startTime.slice(0, 5)} - ${timeSlot.endTime.slice(0, 5)}`;
                        })
                        .join(', ')
                    }
                    {course.courseType === "FLEXIBLE" && " (Horario seleccionado)"}
                </p>
            </div>

            {/* Páneles de inscripción */}
            <div className="flex flex-wrap justify-center gap-10 mt-6 w-full">
            
                <PanelSocios
                    type='course'
                    activity={course}
                    pricingIndex={pricingIndex}
                    membershipMembers={membershipMembers}
                    registeredMembers={registeredMembers}
                    onAdd={handleAddMember}
                    onRemove={handleRemoveMember}
                />

                <PanelExternos
                    type='course'
                    activity={course}
                    pricingIndex={pricingIndex}
                    registeredOutsiders={registeredOutsiders}
                    onAdd={handleAddOutsider}
                    onEdit={handleEditOutsider}
                    onRemove={handleRemoveOutsider}
                />

            </div>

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
                        type="course"
                        activity={course}
                        pricingIndex={pricingIndex}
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
                            navigateToAcademyCourses();
                        }}
                        onCancel={() => setButtonPanelAction(null)}               
                    />
                }

                {buttonPanelAction === 'pay' && 
                    <ModalPagoInscripcion
                        type="course"
                        activity={course}
                        pricingIndex={pricingIndex}
                        onCancel={() => setButtonPanelAction(null)}
                        registeredMembers={registeredMembers}
                        registeredOutsiders={registeredOutsiders}
                    />
                }

                
            </div>

        </div>
    )
}