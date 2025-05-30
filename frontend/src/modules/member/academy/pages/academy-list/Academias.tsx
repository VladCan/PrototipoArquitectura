import { Button } from "@/components/ui/button"
import { AcademyPageState, type Academy } from "../../utils/Academias"
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useCallback, useEffect, useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import { Card } from "@/components/ui/card"
import { useUser } from "@/shared/context/UserContext"

// const academiasData : Academy[] = [
//   {
//     id: 1,
//     name: "Pepito FC",
//     sport: "fútbol",
//     isActive: true
//   },
// {
//     id: 2,
//     name: "Raquetas del Sol",
//     sport: "tenis",
//     isActive: true
//   },
//   {
//     id: 3,
//     name: "Nadando ando",
//     sport: "natación",
//     isActive: false
//   },
//   {
//     id: 4,
//     name: "Canastas Doradas",
//     sport: "baloncesto",
//     isActive: true
//   },
//   {
//     id: 5,
//     name: "El Fast",
//     sport: "atletismo",
//     isActive: true
//   },
//   {
//     id: 6,
//     name: "Voleibol Cece",
//     sport: "voleibol",
//     isActive: true
//   },
//   {
//     id: 7,
//     name: "Dojo Dragón",
//     sport: "karate",
//     isActive: true
//   },
//   {
//     id: 8,
//     name: "Patinaje Extremo",
//     sport: "patinaje",
//     isActive: true
//   },
//   {
//     id: 9,
//     name: "Ojala tengas seguro",
//     sport: "escalada",
//     isActive: true
//   },
//   {
//     id: 10,
//     name: "Golf Masters",
//     sport: "golf",
//     isActive: true
//   }
// ]


export default function Academias() {
    const navigate = useNavigate();

    // algunos states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [academies, setAcademies] = useState<Academy[]>([]);

    // validación de usuario y obtencion de datos
    const { user } = useUser();

    // handlers
    const handleAcademyClick = (index: number) => {
        navigate("/academias/cursos", {
            state: {
                hasInscriptionInfo: false,
                academySelected: academies[index]
            } as AcademyPageState
        });
    }

    // Obtención de academias
    const fetchAcademies = useCallback(async () => {
        setError('');

        // por si se quiere simular que se demora en obtener las academias...
        // setTimeout(() => {
        //     setAcademies(academiasData);
        //     setLoading(false);
        // }, 2000);

        try {
            if(!user?.id) throw new Error("No se pudo obtener el ID del usuario autenticado.");

            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/academy`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            })

            if(!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(data.message || `Error ${res.status}: No se pudieron obtener las academias`);
            }

            const data = await res.json() as Academy[];
            setAcademies(data);
        }
        catch(err: unknown) {
            const msg = err instanceof Error ? err.message : 'Error desconocido';
            setError(msg);
            console.error("Error al obtener academias: ", msg);
        }
    }, [user]);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            await fetchAcademies();
            setLoading(false);
        }

        loadData();
    }, [fetchAcademies]);

    if(error) {
        return (
            <div className="gap-8 px-4 sm:px-6 lg:px-12 py-8 text-red-500">
                ERROR: {error}
            </div>
        )
    }

    return (
        <div className="flex flex-col items-center justify-center gap-8 px-4 sm:px-6 lg:px-12 py-8">
            {/* Botón Regresar */}
            <div className="relative w-full max-w-[1343px] ">
                <Button
                    onClick={() => navigate("/")}
                    variant="ghost"
                    className="navigate-custom"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="font-normal text-base ">Regresar</span>
                </Button>
            </div>

            {/* Título */}
            <div className="relative w-full max-w-[1343px] dark:text-[var(--primary)]">
                <h1 className="font-bold text-5xl leading-[48px] ">
                    Academias
                </h1>
            </div>

            <Separator className="mb-4"/>

            {/* Listado de academias */}
            <div className="flex flex-wrap justify-center gap-10 mb-4">
                { loading ? (
                    <>
                        {
                            Array.from({ length: 9}).map((_, index) => {
                                return (
                                    <Skeleton
                                        key={`skeleton-academy-${index}`}
                                        className="w-sm h-64 rounded-md bg-amber-100/40 dark:bg-gray-700"
                                    />
                                )
                            })
                        }
                    </>
                ) : (
                    <>
                        {
                            academies.map((acad, index) => {
                                return (
                                    <Card
                                        key={`academy-${acad.id}`}
                                        className="w-sm rounded-md pt-0 overflow-hidden background-custom cursor-pointer transition-transform hover:scale-105"
                                        onClick={() => handleAcademyClick(index)}
                                    >
                                        <img
                                            src={acad.urlImage}
                                            alt={acad.name}
                                            className="m-auto w-full h-60 object-cover rounded-t-md"
                                        />
                                        <div className="pl-4 flex flex-col">
                                            <span className="text-xl font-bold">
                                                {acad.name}
                                            </span>
                                            <span className="capitalize">
                                                {acad.sport || "Sin deporte definido"}
                                            </span>
                                        </div>
                                    </Card>
                                )
                            })
                        }
                    </>
                )}
            </div>

        </div>
    )
}