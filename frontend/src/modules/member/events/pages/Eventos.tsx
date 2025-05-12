
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Filter } from 'lucide-react'
import ModalFiltroEventos from './ModalFiltroEventos'

export default function Eventos() {
  const navigate = useNavigate()
  const [eventosData, setEventosData] = useState([])
  const [selected, setSelected] = useState<number>(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchEventos = async () => {
      const token = localStorage.getItem('token')
      if (!token) {
        setError('No se encontró el token')
        setLoading(false)
        return
      }

      try {
        const res = await fetch('http://127.0.0.1:3000/events', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        })

        if (!res.ok) {
          const data = await res.json()
          throw new Error(data.message || 'Error al obtener eventos')
        }

        const data = await res.json()
        setEventosData(data)
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Error desconocido')
      } finally {
        setLoading(false)
      }
    }

    fetchEventos()
  }, [])

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);
  const applyFilters = () => {
    console.log("Filtros aplicados");
    closeModal();
  };

  if (loading) return <p className="p-4">Cargando eventos...</p>
  if (error) return <p className="p-4 text-red-500">Error: {error}</p>

  return (
    <div className="max-w-7xl !mx-auto !p-4">
      <button className="
        !bg-transparent !text-[var(--text-dark)] !p-3 !rounded-[10px] !mb-4 !flex !items-center !cursor-pointer
        hover:!bg-[var(--brand-light)]/75 hover:!text-[var(--text-light)] !transition-colors !duration-300
        dark:!text-[var(--text-light)]
      " onClick={() => navigate("/")}>
        <span className="!text-lg !mr-2">←</span> Regresar
      </button>

      {/* Todo lo demás */}
      <div className="!flex !flex-wrap !justify-center gap-6">
        {/* 1er bloque */}
        <div className="!flex !flex-col !items-center !w-[60%] xl:!w-[48%] !min-w-md">
          <img
            src="/images/academiapage/natacion.jpg"
            alt="Evento principal"
            className="!rounded-[10px] !shadow-lg !object-cover !w-full !h-96"
          />
          <button className="
            !mt-3 !w-full !bg-[var(--bg-info)] !text-[var(--text-dark)] !font-medium !rounded-[10px] !py-2
            hover:!bg-[var(--bg-info)]/90 !transition-colors !duration-300 cursor-pointer
          "
          onClick={() => navigate(`/eventos/detalle/${eventosData[selected].id}`,{ state: eventosData[selected] })}
          >
            ⓘ Ver más información
          </button>
        </div>
        {/* 2do bloque */}
        <div className="!w-[60%] xl:!w-[48%] !min-w-md">
          {/* Listado de eventos */}
          <div className='!bg-[var(--bg-light-alt)] !rounded-[10px] !shadow-lg !p-4 !h-96'>
            <h2 className="!text-lg !font-semibold !text-[var(--brand)] dark:!text-[var(--brand)] !mb-2 !border-b !border-[#DCDCDC] !pb-2">
              Eventos disponibles
            </h2>
            <ul>
              {eventosData.map((evento, i) => (
                <li key={i} className={
                  `!flex !items-start !p-2 !rounded-[10px] !cursor-pointer
                  ${selected === i ?
                      "!bg-[var(--brand-light)] !text-[var(--text-light)] dark:!text-[var(--text-light)]" :
                      "!text-[var(--text-dark)] dark:!text-[var(--text-dark)]"}`
                }
                  onClick={() => setSelected(i)}
                >
                  <span className="!text-lg !mr-2">
                    {selected === i ? '★' : '☆'}
                  </span>
                  <div className="!flex-1">
                    <h3 className="!font-medium !flex !items-center !gap-1">
                      <span className="!block !overflow-hidden !text-ellipsis !whitespace-nowrap !flex-1">
                        {evento.name}
                      </span>
                      {evento.allowOutsiders && (
                        <span className="!text-sm !shrink-0">(Solo miembros)</span>
                      )}
                    </h3>
                    <p className="!text-sm">
                      {evento.date} | {evento.startHour}:{evento.endHour}
                    </p>
                </div>
                </li>
              ))}
            </ul>
          </div>
          {/* Filtrado y Paginación */}
          <div className="!mt-3 !flex !items-center !justify-between">
            {/* Botón de filtrado */}
            <button className="
              !flex !items-center !gap-2 !rounded-[10px] !px-3 !py-2 !bg-[var(--brand-light)]
              !text-[var(--text-light)] hover:!bg-[var(--brand-light)]/90 !transition-colors !duration-300
              cursor-pointer
            "
            onClick={openModal}
            >
              <Filter className="!w-4 !h-4" /> Filtrar y ordenar
            </button>
            {/* Modal de filtros */}
            {modalOpen && <ModalFiltroEventos closeModal={closeModal} applyFilters={applyFilters}/>}
            {/* Paginación (hasta tener el endpoint listo se queda así)*/}
            <div className="!flex !items-center !space-x-1">
              {[1, 2, 3, '…', 67, 68].map((n, i) => (
                <button
                  key={i}
                  className={`!px-3 !py-1 !rounded ${n === 1 ? '!bg-green-200 !text-green-900 !font-semibold' : '!hover:bg-gray-100 !text-gray-700'}`}
                >
                  {n}
                </button> 
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
