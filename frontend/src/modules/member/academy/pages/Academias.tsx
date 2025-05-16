import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const academiasData = [
  {
    title: 'Yoga para principiantes',
    days:  'Martes y Jueves',
    hours: '18:00 - 20:00h (2h por sesión)',
  },
  {
    title: 'Natación para adultos',
    days:  'Lunes, Miércoles y Viernes',
    hours: '07:00 - 09:00h (2h por sesión)',
  },
  {
    title: 'Pintura al óleo',
    days:  'Sábados',
    hours: '10:00 - 13:00h (3h por sesión)',
  },
  {
    title: 'Bádminton intermedio',
    days:  'Lunes y Viernes',
    hours: '16:00 - 18:00h (2h por sesión)',
  },
]

export default function Academias() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<number>(1)

  return (
    <div className="px-4 py-8 max-w-7xl mx-auto space-y-8">
      {/* ← Botón Regresar */}
      <button
        onClick={() => navigate(-1)}
        className="inline-block px-4 py-2 bg-[var(--brand-light)] text-[var(--text-light)] rounded hover:bg-[var(--brand)] transition"
      >
        ← Regresar
      </button>

      {/* Grid Imagen / Lista */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Imagen grande */}
        <div className="rounded-xl overflow-hidden border-4 border-[var(--brand)]">
          <img
            src="/images/academiapage/natacion.jpg"
            alt="Academias"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Lista de academias */}
        <div className="bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] p-6 rounded-xl overflow-auto max-h-[28rem]">
          <h2 className="text-2xl font-bold text-[var(--brand)] mb-4">
            Academias Disponibles
          </h2>
          <ul className="space-y-4">
          {academiasData.map((a, i) => (
          <li
            key={i}
            onClick={() => setSelected(i)}
            className={`
              flex items-start gap-3 p-4 rounded-lg cursor-pointer
              ${selected === i
                ? 'bg-[var(--brand-light)]'
                : 'hover:bg-[var(--brand-light)/50]'}
            `}
          >
            <span className="mt-1 text-lg">
              {selected === i ? '★' : '☆'}
            </span>
            <div>
              <h3 className={`
                font-semibold
                ${selected === i
                  ? 'text-[var(--brand)]'
                  : 'text-[var(--text-dark)] dark:text-[var(--text-light)]'}
              `}>
                {a.title}
              </h3>

              {/* Aquí cambiamos sólo estos párrafos */}
              <p className={`
                text-sm
                ${selected === i
                  ? 'text-[var(--bg-dark)] dark:text-[var(--text-light)]'
                  : 'text-[var(--text-dark)] dark:text-[var(--text-light)]'}
              `}>
                {a.days}
              </p>
              <p className={`
                text-sm
                ${selected === i
                  ? 'text-[var(--bg-dark)] dark:text-[var(--text-light)]'
                  : 'text-[var(--text-dark)] dark:text-[var(--text-light)]'}
              `}>
                {a.hours}
              </p>
            </div>
          </li>
        ))}
          </ul>
        </div>
      </div>

      {/* Botones y paginación */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <button
          className="
            w-full md:w-1/2            /* ancho 100% en móvil, 50% en desktop */
            px-6 py-2
            bg-[var(--brand-light)]
            text-[var(--text-light)]
            font-medium
            rounded
            hover:bg-[var(--brand)]
            transition
          "
        >
          ⓘ Ver más información
        </button>
        <button className="px-5 py-3 bg-[var(--brand)] text-[var(--text-light)] font-medium rounded hover:bg-[var(--brand-light)] transition">
          🔍 Filtrar
        </button>
        <nav className="mt-2 md:mt-0">
          <ul className="flex items-center space-x-2">
            {[1,2,3,'…',67,68].map((num, idx) => (
              <li key={idx}>
                <button
                  className={`
                    px-3 py-1 rounded-md transition
                    ${num === 1
                      ? 'bg-[var(--bg-dark)] text-[var(--text-light)]'
                      : 'hover:bg-[var(--brand-light)]'}
                  `}
                >
                  {num}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}