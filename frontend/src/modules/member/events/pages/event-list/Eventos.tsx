import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Filter } from 'lucide-react'
import { EventPagesState, type Event } from '../../utils/Eventos'
import ModalFiltroEventos from './modals/ModalFiltroEventos'

export type Evento = {
  urlImage: string | undefined
  id: number
  name: string
  date: string
  startHour: string
  endHour: string
  allowOutsiders?: boolean
}

export default function Eventos() {
  const navigate = useNavigate()
  const [eventosData, setEventosData] = useState<Event[]>([])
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
  const [allowOutsiders,setAllowOutsiders] = useState(false)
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
        console.log('params', params.toString())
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
        setEventosData(data.eventos)
        setTotalPages(data.totalPages)
        setSelected(0)
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Error desconocido'
        console.error('Error al obtener eventos:', msg)
        setError(msg)
      } finally {
        setLoading(false)
      }
    }

    fetchEventos()
  }, [page, size, orden, startDate, endDate, startHour, endHour, isActive, allowOutsiders])

  const openModal = () => setModalOpen(true)
  const closeModal = () => setModalOpen(false)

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
    if (filters.socios) setAllowOutsiders(filters.socios)
    //if (filters.invitados) setAllowOutsiders(filters.invitados)
    //if (filters.inscritos) setIsActive(filters.inscritos)
    setPage(1)
    closeModal()
  }

  if (loading) return <p className="p-4">Cargando eventos...</p>
  if (error) return <p className="p-4 text-red-500">Error: {error}</p>

  return (
    <div className="max-w-7xl mx-auto p-4">
      <button
        className="bg-transparent text-[var(--text-dark)] p-3 rounded-[10px] mb-4 flex items-center cursor-pointer hover:bg-[var(--brand-light)]/75 hover:text-[var(--text-light)] transition-colors duration-300 dark:text-[var(--text-light)]"
        onClick={() => navigate("/")}
      >
        <span className="text-lg mr-2">←</span> Regresar
      </button>

      <div className="flex flex-wrap justify-center gap-6">
        <div className="flex flex-col items-center w-[60%] xl:w-[48%] min-w-md">
          <img
            src={eventosData[selected].urlImage}
            alt="Evento principal"
            className="rounded-[10px] shadow-lg object-cover w-full h-96"
          />
          <button className="
            !mt-3 !w-full !bg-[var(--bg-info)] !text-[var(--text-dark)] !font-medium !rounded-[10px] !py-2
            hover:!bg-[var(--bg-info)]/90 !transition-colors !duration-300 cursor-pointer
          "
          onClick={() => navigate("/eventos/detalle",
            { state: { hasInscriptionInfo: false, stateEvent: eventosData[selected] } as EventPagesState})}
          >
            ⓘ Ver más información
          </button>
        </div>

        <div className="w-[60%] xl:w-[48%] min-w-md">
          <div className='bg-[var(--bg-light-alt)] rounded-[10px] shadow-lg p-4 h-96'>
            <h2 className="text-lg font-semibold text-[var(--brand)] mb-2 border-b border-[#DCDCDC] pb-2">
              Eventos disponibles
            </h2>
            <ul>
              {eventosData.map((evento, i) => (
                <li
                  key={evento.id}
                  className={`flex items-start p-2 rounded-[10px] cursor-pointer
                    ${selected === i
                      ? "bg-[var(--brand-light)] text-[var(--text-light)] dark:text-[var(--text-light)]"
                      : "text-[var(--text-dark)] dark:text-[var(--text-dark)]"}`}
                  onClick={() => setSelected(i)}
                >
                  <span className="text-lg mr-2">{selected === i ? '★' : '☆'}</span>
                  <div className="flex-1">
                    <h3 className="font-medium flex items-center gap-1">
                      <span className="block overflow-hidden text-ellipsis whitespace-nowrap flex-1">
                        {evento.name}
                      </span>
                      {!evento.allowOutsiders && (
                        <span className="!text-sm !shrink-0">(Solo miembros)</span>
                      )}
                    </h3>
                    <p className="!text-sm">
                      {evento.date} | {evento.startHour} - {evento.endHour}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <button
              className="flex items-center gap-2 rounded-[10px] px-3 py-2 bg-[var(--brand-light)] text-[var(--text-light)] hover:bg-[var(--brand-light)]/90 transition-colors duration-300 cursor-pointer"
              onClick={openModal}
            >
              <Filter className="w-4 h-4" /> Filtrar y ordenar
            </button>

            {modalOpen && (
              <ModalFiltroEventos
                closeModal={closeModal}
                applyFilters={applyFilters}
              />
            )}

            <div className="flex items-center space-x-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={`px-3 py-1 rounded ${n === page ? 'bg-green-200 text-green-900 font-semibold' : 'hover:bg-gray-100 text-gray-700'}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
