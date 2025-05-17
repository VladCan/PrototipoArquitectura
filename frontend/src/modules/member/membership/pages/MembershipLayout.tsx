import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { TabNavigation } from '../components/TabNavigation'
import { SuspendModal }   from '../components/SuspendModal'

export default function MembershipLayout() {
  const [showSuspend, setShowSuspend] = useState(false)

  return (
    <div className="px-8 py-6">
      {/* Tus tabs */}
      <TabNavigation />

      {/* Aquí van a renderizarse las pages hijas */}
      <Outlet context={{ openSuspend: () => setShowSuspend(true) }} />

      {/* Modal de suspensión */}
      {showSuspend && (
        <SuspendModal
          onCancel={() => setShowSuspend(false)}
          onSubmit={(reason, start, end) => {
            /* aquí llamas al POST de suspensión */
            setShowSuspend(false)
          }}
        />
      )}
    </div>
  )
}
/*
// src/pages/MembershipLayout.tsx
import React, { useState, useEffect } from 'react'
import { Outlet, useMatch } from 'react-router-dom'
import jwt_decode from 'jwt-decode'

import { TabNavigation }   from '../components/TabNavigation'
import { MembershipHeader }from '../components/MembershipHeader'
import { QuotaTable, Quota }     from '../components/QuotaTable'
import { SuspendModal }    from '../components/SuspendModal'

interface TokenPayload {
  sub: string           // user id
  name: string          // nombre completo
  description: string   // lo que necesites mostrar
  membershipId: number  // id de la membresía
}

interface Membership {
  id: number
  startDate: string
  status: string
  balance: number
  feeAmount: number
  lateFeeAmount: number
  nextFeeDate: string
}

export default function MembershipLayout() {
  const [user, setUser]             = useState<TokenPayload| null>(null)
  const [membership, setMembership] = useState<Membership| null>(null)
  const [quotas, setQuotas]         = useState<Quota[]>([])
  const [showSuspend, setShowSuspend] = useState(false)

  // Detectamos si la ruta actual es exactamente “/membresia”
  const isConsultation = useMatch({ path: '/membresia', end: true })

  // 1) Decodificamos el token para extraer user.name, user.description, user.membershipId...
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) return
    const payload = jwt_decode<TokenPayload>(token)
    setUser(payload)
  }, [])

  // 2) Cuando ya tenemos user y estamos en pestaña “Consulta”, traemos la membresía y las cuotas
  useEffect(() => {
    if (!user || !isConsultation) return

    const headers = { 
      Authorization: `Bearer ${localStorage.getItem('token')}` 
    }

    // A) Datos de la membresía
    fetch(`/api/memberships/${user.membershipId}`, { headers })
      .then(r => r.json())
      .then(setMembership)

    // B) Listado de cuotas
    fetch(`/api/memberships/${user.membershipId}/quotas`, { headers })
      .then(r => r.json())
      .then(setQuotas)

  }, [user, isConsultation])

  return (
    <div className="px-8 py-6">
      {}
      <TabNavigation/>

      {}
      {user && membership && (
        <MembershipHeader
          name={user.name}
          membership={membership}
          onSuspend={() => setShowSuspend(true)}
        />
      )}

      {}
      {isConsultation && quotas.length > 0 && (
        <>
          <h3 className="mb-4 font-semibold">Cuotas de membresía</h3>
          <QuotaTable quotas={quotas}/>
        </>
      )}

      {}
      {}
      <Outlet context={{ openSuspend: () => setShowSuspend(true) }} />

      {}
      {showSuspend && (
        <SuspendModal
          onCancel={() => setShowSuspend(false)}
          onSubmit={(reason, start, end) => {
            // Llamar POST /membership-change-requests/suspendByMember
            setShowSuspend(false)
          }}
        />
      )}
    </div>
  )
}
 */