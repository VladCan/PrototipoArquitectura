import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Filter, Info } from 'lucide-react'
import { type EventPagesState, type Event } from '../../utils/Eventos'
import ModalFiltroEventos from './modals/ModalFiltroEventos'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'

export default function Eventos() {
  const navigate = useNavigate()
  const [eventList, setEventList] = useState<Event[]>([])
  const [selected, setSelected] = useState<number>(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Filtros
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1);
  const [size] = useState(5)
  const [orden, setOrden] = useState<'reciente' | 'antiguo'>('reciente')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [startHour, setStartHour] = useState('')
  const [endHour, setEndHour] = useState('')
  const [isActive] = useState(true)
  const [allowOutsiders, setAllowOutsiders] = useState(false)

  useEffect(() => {
    const fetchEventos = async () => {
      const token = localStorage.getItem('token')
      if (!token) {
        setError('No se encontró el token')
        setLoading(false)
        return
      }

      setLoading(true)
      setError('')

      try {
        const params = new URLSearchParams()
        params.set('page', page.toString())
        params.set('size', size.toString())
        params.set('orden', orden)
        params.set('isActive', isActive.toString())
        if (startDate) params.set('startDate', startDate)
        if (endDate) params.set('endDate', endDate)
        if (startHour) params.set('startHour', startHour)
        if (endHour) params.set('endHour', endHour)
        if (allowOutsiders) params.set('allowOutsiders', allowOutsiders.toString())
        
        const res = await fetch(`http://127.0.0.1:3000/events/filter?${params.toString()}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        })

        if (!res.ok) {
          const data = await res.json().catch(() => ({}))
          throw new Error(data.message || `Error ${res.status}: No se pudieron obtener los eventos`)
        }

        const data = await res.json()
        if (!Array.isArray(data.eventos)) throw new Error('El formato de respuesta no es válido  (Eventos)')
        if (!Number.isInteger(data.totalPages)) throw new Error('El formato de respuesta no es válido (Total Pages)')
        setEventList(data.eventos)
        setTotalPages(data.totalPages)
        setSelected(0)
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Error desconocido'
        setError(msg)
        console.error('Error al obtener eventos: ', msg)
      } finally {
        setLoading(false)
      }
    }

    fetchEventos()
  }, [page, size, orden, startDate, endDate, startHour, endHour, isActive, allowOutsiders])

  const applyFilters = (filters: {
    startDate?: string,
    endDate?: string,
    startHour?: string,
    endHour?: string,
    orden?: 'reciente' | 'antiguo',
    socios?: boolean,
    invitados?: boolean,
    inscritos?: boolean,
  }) => {
    if (filters.startDate) setStartDate(filters.startDate)
    if (filters.endDate) setEndDate(filters.endDate)
    if (filters.startHour) setStartHour(filters.startHour)
    if (filters.endHour) setEndHour(filters.endHour)
    if (filters.orden) setOrden(filters.orden)
    if (filters.socios !== undefined) setAllowOutsiders(filters.socios)
    //if (filters.invitados) setAllowOutsiders(filters.invitados)
    //if (filters.inscritos) setIsActive(filters.inscritos)
    setPage(1)
    setModalOpen(false)
  }

  // Para controlar la vista de paginación
  const getVisiblePages = (totalPages: number, currentPage: number): (number | '...')[] => {
    const pages: (number | '...')[] = [];

    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 4) {
      pages.push(1, 2, 3, 4, 5, '...', totalPages);
    } else if (currentPage >= totalPages - 3) {
      pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(
        1,
        '...',
        currentPage - 1,
        currentPage,
        currentPage + 1,
        '...',
        totalPages
      );
    }

    return pages;
  }

  
  // Para manejar el evento seleccionado
  const selectedEvent = eventList[selected] ?? null

  if (error) return <p className="p-4 text-red-500">Error: {error}</p>

  return (
    <div className="max-w-7xl mx-auto p-4">
      {/* Botón Regresar */}
      <Button
          onClick={() => navigate("/")}
          variant="ghost"
          className="navigate-custom"
      >
          <ArrowLeft className="w-4 h-4" />
          <span className="font-normal text-base">Regresar</span>
      </Button>

      {/* Contenido principal */}
      <div className="flex flex-wrap justify-center gap-6 mt-4">

        {/* Primera parte */}
        <div className="flex flex-col items-center w-[60%] xl:w-[48%] min-w-md">

          {/* Imagen de evento */}
          <Card className="w-full h-96 p-2 flex flex-col justify-center background-custom">
            {loading || !selectedEvent ? (
              <Skeleton className="w-full h-full rounded-xl bg-amber-50/70 dark:bg-gray-700" />
            ) : (
              <img
                src={selectedEvent.urlImage}
                alt="Evento principal"
                className="rounded-xl shadow-lg object-cover w-full h-full"
              />
            )}
          </Card>

          {/* Botón 'ver más' */}
          <Button 
            className="bg-[var(--bg-info)] text-[var(--text-dark)] hover:bg-[var(--bg-info)]/90 dark:bg-[var(--bg-light-alt)] dark:hover:bg-[var(--bg-light-alt)]/90 w-full mt-3 font-medium rounded-[10px] py-2 cursor-pointer"
            onClick={() => navigate("/eventos/detalle", { state: { hasInscriptionInfo: false, stateEvent: selectedEvent } as EventPagesState })}
            disabled={!selectedEvent}
          >
            <Info className='mb-0.5'/> Ver más información
          </Button>
        </div>

        {/* Segunda parte */}
        <div className="w-[60%] xl:w-[48%] min-w-md">

          {/* Listado de eventos disponibles */}
          <Card className="h-96 background-custom">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[var(--brand)]">
                Eventos disponibles
              </CardTitle>
              <Separator className="my-2" />
            </CardHeader>

            <CardContent>
              <div className="h-64 overflow-y-auto pr-2">
                <ul className="space-y-2 w-full">
                  {loading
                    ? Array.from({ length: 5 }).map((_, i) => (
                        <Skeleton
                          key={i}
                          className="h-16 w-full rounded-md bg-amber-50/70 dark:bg-gray-700"
                        />
                      ))
                    : eventList.map((event, i) => (
                        <li
                          key={event.id}
                          className={`w-full flex items-start p-2 rounded-md cursor-pointer transition-colors ${
                            selected === i
                              ? 'bg-[var(--brand-light)] text-[var(--text-light)]'
                              : 'hover:bg-amber-50/70 dark:hover:bg-gray-700'
                          }`}
                          onClick={() => setSelected(i)}
                        >
                          <span className="text-lg mr-2 shrink-0">
                            {selected === i ? '★' : '☆'}
                          </span>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="truncate flex-1 min-w-0">
                                {event.name}
                              </span>
                              {!event.allowOutsiders && (
                                <span className="text-sm shrink-0 whitespace-nowrap">
                                  (Solo socios)
                                </span>
                              )}
                            </div>
                            <p className="text-sm">
                              {event.date} | {event.startHour} - {event.endHour}
                            </p>
                          </div>
                        </li>
                      ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Botonera de eventos */}
          <div className="mt-3 flex items-center justify-between">

            {/* Filtros para eventos */}
            <Button
              onClick={() => setModalOpen(true)}
              className="bg-[var(--brand-light)] hover:bg-[var(--brand-light)]/90 dark:bg-[var(--bg-light-alt)] dark:hover:bg-[var(--bg-light-alt)]/90 gap-2 cursor-pointer"
            >
              <Filter className="w-4 h-4" /> Filtrar y ordenar
            </Button>

            {modalOpen && (
              <ModalFiltroEventos
                closeModal={() => setModalOpen(false)}
                applyFilters={applyFilters}
              />
            )}

            {/* Paginación */}
            <div className="flex items-center space-x-1">
              {getVisiblePages(totalPages, page).map((item, i) => {
                if (item === '...') {
                  return (
                    <span key={`ellipsis-${i}`} className="px-2 text-muted-foreground">
                      ...
                    </span>
                  );
                }

                return (
                  <Button
                    key={item}
                    size="sm" 
                    variant={item === page ? 'default' : 'outline'}
                    onClick={() => setPage(item)}
                    className={
                      item === page
                        ? 'bg-[var(--bg-dark)] hover:bg-[var(--bg-dark)]/90 dark:bg-[var(--bg-light-alt)] dark:hover:bg-[var(--bg-light-alt)]/90'
                        : ''
                    }
                  >
                    {item}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

