import {type  CoursePricingByDays, type CourseTimeSlot, type Academy, type AcademyCourse } from "@/shared/types/Activities";
import { type Member, type Outsider } from "@/shared/types/Person";
import { type AcademyPageState } from "../../utils/Academias";
import { Button } from "@/components/ui/button";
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
    const navigate = useNavigate();
    const location = useLocation();
    
    const [loading, setLoading] = useState(true);
    // => States para la inscripción
    const [academy, setAcademy] = useState<Academy | null>(null);
    const [course, setCourse] = useState<AcademyCourse | null>(null);

    const [alreadyInscribedMembers, setAlreadyInscribedMembers] = useState<Member[]>([]);
    const [notInscribedMembers, setNotInscribedMembers] = useState<Member[]>([]);
    const [selectedDays, setSelectedDays] = useState<CourseTimeSlot[]>([]);
    const [selectedPricing, setSelectedPricing] = useState<CoursePricingByDays | null>(null);

    const [registeredMembers, setRegisteredMembers] = useState<Member[]>([]);
    const [registeredOutsiders, setRegisteredOutsiders] = useState<Outsider[]>([]);
    const [buttonPanelAction, setButtonPanelAction] = useState<"confirm" | "cancel" | "pay" |null>(null);

    const loadPageState = useCallback(async () => {
        const state = location.state as AcademyPageState | null;

        if (!state || !state.hasCourseInfo) {
            setAcademy(null);
            setCourse(null);
            setAlreadyInscribedMembers([]);
            setNotInscribedMembers([]);
            setSelectedDays([]);
            setSelectedPricing(null);
            return;
        }

        setAcademy(state.selectedAcademy);
        setCourse(state.selectedCourse);
        setAlreadyInscribedMembers(state.inscribedMembers);
        setNotInscribedMembers(state.membersToInscribe);

        if(!state.isFlexible) {
            setSelectedDays(state.selectedCourse.schedule);
            setSelectedPricing(state.selectedCourse.pricing[0]);
            return;
        }

        setSelectedDays(state.selectedDays);
        setSelectedPricing(state.selectedPricing);

    }, [location.state])
    

    useEffect(() => {
    const loadData = async () => {
        setLoading(true)
        await loadPageState();
        setLoading(false)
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

    // Ir a cursos de la academia
    const navigateToAcademyCourses = useCallback(() => {
        navigate("/academias/cursos", {
            state : {
                selectedAcademy: academy,
                hasCourseInfo: false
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
    
    if(!academy || !course) {
        return (
            <div className="max-w-7xl mx-auto p-4">
                <h1 className="text-2xl font-bold">Ups! Curso no encontrado</h1>
            </div>
        );
    }

    if(!notInscribedMembers) {
        return (
            <div className="max-w-7xl mx-auto p-4">
                <h1 className="text-2xl font-bold">Ups! Miembros de membresía no encontrados</h1>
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
                    {selectedDays
                        .map((timeSlot) => {
                            return `${dayMap[timeSlot.day]} ${timeSlot.startTime.slice(0, 5)} - ${timeSlot.endTime.slice(0, 5)}`;
                        })
                        .join(',')
                    }
                    {course.courseType === "FLEXIBLE" && " (Horario seleccionado)"}
                </p>
                {alreadyInscribedMembers &&
                    <p>
                        Socios previamente inscritos: {
                            alreadyInscribedMembers
                            .map((member) => {
                                return `${member.name} ${member.lastname}`;
                            })
                            .join(',')
                        }
                    </p>
                }
            </div>

            {/* Páneles de inscripción */}
            <div className="flex flex-wrap justify-center gap-10 mt-6 w-full">
            
                <PanelSocios
                    type='course'
                    activity={course}
                    pricing={selectedPricing}
                    membershipMembers={notInscribedMembers}
                    registeredMembers={registeredMembers}
                    onAdd={handleAddMember}
                    onRemove={handleRemoveMember}
                />

                <PanelExternos
                    type='course'
                    activity={course}
                    pricing={selectedPricing}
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
                        pricing={selectedPricing}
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
                        pricing={selectedPricing}
                        onCancel={() => setButtonPanelAction(null)}
                        registeredMembers={registeredMembers}
                        registeredOutsiders={registeredOutsiders}
                    />
                }

                
            </div>

        </div>
    )
}