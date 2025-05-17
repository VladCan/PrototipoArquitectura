// Muestra las tres pestañas de Membresía
import { NavLink } from 'react-router-dom'

const TABS = [
  { to: '',       label: 'Consulta de cuotas' },
  { to: 'pago',   label: 'Pago de cuotas' },
  { to: 'familia',label: 'Gestión de familiares' },
]

export function TabNavigation() {
  return (
    <nav className="bg-gray-100 p-2 rounded-md flex space-x-4 mb-6">
      {TABS.map(tab => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.to === ''}
          className={({ isActive }) =>
            `px-4 py-2 rounded-md ${
              isActive
                ? 'bg-white shadow text-green-800'
                : 'text-gray-600 hover:text-green-800'
            }`
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </nav>
  )
}
