// /membresia (consulta de cuotas)
import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { MembershipHeader } from '../components/MembershipHeader'
import { QuotaTable, Quota } from '../components/QuotaTable'

interface Membership {
  id: number
  startDate: string
  status: string
  balance: number
  feeAmount: number
  lateFeeAmount: number
  nextFeeDate: string
}

interface AuthUser {
  id: number
  name: string
  membershipId: number
}

export default function ConsultationPage() {
  const { openSuspend } = useOutletContext<{ openSuspend: () => void }>()

<<<<<<< HEAD
  const user  = JSON.parse(localStorage.getItem('user')!)
=======
  const [user, setUser] = useState<AuthUser | null>(null)
  const [membership, setMembership] = useState<Membership | null>(null)
  const [quotas, setQuotas] = useState<Quota[]>([])
  const [loading, setLoading] = useState(true)
>>>>>>> origin

  useEffect(() => {
    async function load() {
      try {
        // Obtener usuario autenticado
        const resUser = await fetch('http://localhost:3000/auth/me', {
          method: 'GET',
          credentials: 'include',
        })
        if (!resUser.ok) throw new Error('No se pudo obtener el usuario')

        const userJson: AuthUser = await resUser.json()
        setUser(userJson)

        // Obtener datos de membresía
        const resM = await fetch(`/api/memberships/${userJson.membershipId}`, {
          credentials: 'include',
        })
        if (!resM.ok) throw new Error('Error al cargar membresía')

        const mem = await resM.json()
        setMembership(mem)

        // Obtener cuotas
        const resQ = await fetch(`/api/memberships/${mem.id}/quotas`, {
<<<<<<< HEAD
          headers: { credentials: 'include' }
=======
          credentials: 'include',
>>>>>>> origin
        })
        if (!resQ.ok) throw new Error('Error al cargar cuotas')

        const qs = await resQ.json()
        setQuotas(qs)

      } catch (err) {
        console.error('Error:', err)
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  if (loading) return <p>Cargando...</p>
  if (!membership || !user) return <p>Error al cargar membresía</p>

  return (
    <>
      <MembershipHeader
        name={user.name}
        membership={membership}
        onSuspend={openSuspend}
      />
      <h3 className="mb-4 font-semibold">Cuotas de membresía</h3>
      <QuotaTable quotas={quotas} />
    </>
  )
}
