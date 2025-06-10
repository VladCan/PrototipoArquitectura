import { type Academy, type AcademyCourse, InscriptionActionAllowed } from "@/shared/types/Activities";
import { AcademyCourseInscription, type AcademyPageState } from "../../utils/Academias";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// import PanelSocios from "@/shared/components/PanelSocios";
// import PanelExternos from "@/shared/components/PanelExternos";
// import ModalConfirmarInscripcion from "@/shared/modals/ModalConfirmarInscripcion";
// import ModalCancelarOperacion from "@/shared/modals/ModalCancelarOperacion";
// import ModalPagoInscripcion from "@/shared/modals/ModalPagoInscripcion";
import useMembershipMembers from "@/shared/hooks/UseMembershipMembers";
import useCourseInitialInscriptions from "./hooks/useCourseInitialInscriptions";
import { Separator } from "@/components/ui/separator";
import NewCourseInscriptionsPanel from "./components/NewCourseInscriptionsPanel";
import PrevCourseInscriptionsPanel from "./components/PrevCourseInscriptionsPanel";


export default function InscripcionAcademia() {
    const navigate = useNavigate();
    const location = useLocation();
    
    const [loading, setLoading] = useState(true);
    // => States

    // Datos de la academia y el curso (traídos del nav state)
    const [academy, setAcademy] = useState<Academy | null>(null);
    const [course, setCourse] = useState<AcademyCourse | null>(null);
    const [panelsToShow, setPanelsToShow] = useState<InscriptionActionAllowed | null>(null);

    // Miembros de la membresía e inscripciones iniciales (llamadas al back)
    const { membershipMembers, loadingMembers } = useMembershipMembers();
    const { initialInscriptions, loadingInitialInscriptions } = useCourseInitialInscriptions(panelsToShow);

    // Modificaciones que se estarán realizando a la inscripción (permitirá detectar cambios y similitudes para determinar
    // acciones)
    const [newInscriptions, setNewInscriptions] = useState<AcademyCourseInscription[]>([]);
    const [cancelledInscriptions, setCancelledInscriptions] = useState<AcademyCourseInscription[]>([]);

    // Memos de arreglos útiles
    const availableMembers = useMemo(() => {
        const inscritosInicialesActivos = initialInscriptions
            .filter(ins => !cancelledInscriptions.some(cancelled => cancelled.member.id === ins.member.id))
            .map(ins => ins.member);

        const nuevosInscritos = newInscriptions.map(ins => ins.member);

        return membershipMembers.filter(member =>
            !inscritosInicialesActivos.some(m => m.id === member.id) &&
            !nuevosInscritos.some(m => m.id === member.id)
        );
    }, [membershipMembers, initialInscriptions, newInscriptions, cancelledInscriptions]);

    const oldInscriptions = useMemo(() => {
        return initialInscriptions.filter(ins => !cancelledInscriptions.includes(ins));
    }, [initialInscriptions, cancelledInscriptions]);


    // Acciones de la botonera general
    // const [buttonPanelAction, setButtonPanelAction] = useState<"confirm" | "cancel" | "pay" |null>(null);

    const loadPageState = useCallback(async () => {
        const state = location.state as AcademyPageState | null;

        if (!state || !state.hasCourseInfo) {
            setAcademy(null);
            setCourse(null);
            setPanelsToShow(null);
            return;
        }

        setAcademy(state.selectedAcademy);
        setCourse(state.selectedCourse);
        setPanelsToShow(state.panelsToShow);
    }, [location.state]);
    

    useEffect(() => {
        const loadData = async () => {
            setLoading(true)
            await loadPageState();
            setLoading(false)
        }

        loadData();
    }, [loadPageState]);

    // HANDLERS

    // Agregar un socio a las nuevas inscripciones
    const handleAddNewInscription = useCallback((inscription: AcademyCourseInscription) => {
        // si se verifica que no se anulo una igual...
        setNewInscriptions(prev => [...prev, inscription]);
    }, []);

    // Quitar un socio de las nuevas inscripciones
    const handleRemoveNewInscription = useCallback((memberIdToRemove: number) => {
        setNewInscriptions(prev => prev.filter((inscription) => inscription.member.id !== memberIdToRemove));
    }, []);

    // Dar de baja de una inscripción
    const handleCancelOldInscription = useCallback((oldInscription: AcademyCourseInscription) => {
        setCancelledInscriptions(prev => [...prev, oldInscription]);
    }, [])

    // Devolver una inscripción cancelada
    const handleRecoverOldInscription = useCallback((oldInscription: AcademyCourseInscription) => {
        setCancelledInscriptions(prev => prev.filter(ins => ins !== oldInscription));
    }, [])

    // // Agregar externo
    // const handleAddOutsider = useCallback((newOutsider: Outsider) => {
    //     setRegisteredOutsiders((prev) => [...prev, newOutsider]);
    // }, []);

    // // Editar externo
    // const handleEditOutsider = useCallback((updatedOutsider: Outsider) => {
    //     setRegisteredOutsiders((prev) => prev.map((outsider) => outsider.id === updatedOutsider.id ? updatedOutsider : outsider));
    // }, []);

    // // Quitar externo
    // const handleRemoveOutsider = useCallback((idToRemove: string) => {
    //     setRegisteredOutsiders((prev) => prev.filter((outsider) => outsider.id !== idToRemove));
    // }, []);

    // Confirmar inscripción
    // const handleConfirmInscription = useCallback(() => {
    //     if(newInscriptions.length > 0) setButtonPanelAction("pay");
    // }, [newInscriptions.length]);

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
        if(newInscriptions.length === 0 && cancelledInscriptions.length === 0) {
            navigateToAcademyCourses();
        }
        // else {
        //     setButtonPanelAction("cancel");
        // }
    }, [cancelledInscriptions.length, navigateToAcademyCourses, newInscriptions.length]);

    // Renderizado

    if(loading || !loadingInitialInscriptions || !loadingMembers) {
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

    if(!membershipMembers) {
        return (
            <div className="max-w-7xl mx-auto p-4">
                <h1 className="text-2xl font-bold">Ups! Miembros de membresía no encontrados</h1>
            </div>
        );
    }

    if(initialInscriptions === null) {
        return (
            <div className="max-w-7xl mx-auto p-4">
                <h1 className="text-2xl font-bold">Ups! Hubo un error encontrando las inscripciones previas</h1>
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
                    {course.courseType === "FIXED" ? "Horario fijo" : "Horario flexible"}
                </p>
            </div>

            <Separator />

            {/* Páneles de inscripción */}
            <div className="flex flex-wrap justify-center gap-10 mt-6 w-full">
            
                <NewCourseInscriptionsPanel
                    course={course}
                    availableMembers={availableMembers}
                    newInscriptions={newInscriptions}
                    onAdd={handleAddNewInscription}
                    onRemove={handleRemoveNewInscription}
                />

                { panelsToShow && panelsToShow === 'inscription-modification' &&
                    <PrevCourseInscriptionsPanel
                        oldInscriptions={oldInscriptions}
                        cancelledInscriptions={cancelledInscriptions}
                        onCancelInscription={handleCancelOldInscription}
                        onRecoverInscription={handleRecoverOldInscription}
                    />
                }

            </div>

            {/* Botonera */}
            {/* <div className="flex flex-wrap items-center justify-center gap-4 mx-auto">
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

                
            </div> */}

        </div>
    )
}