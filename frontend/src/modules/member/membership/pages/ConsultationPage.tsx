// /membresia (consulta de cuotas)
import React, { useEffect, useState } from 'react'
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

export default function ConsultationPage() {
  const { openSuspend } = useOutletContext<{ openSuspend: ()=>void }>()
  const [membership, setMembership] = useState<Membership|null>(null)
  const [quotas, setQuotas]         = useState<Quota[]>([])
  const [loading, setLoading]       = useState(true)

  const token = localStorage.getItem('token')!
  const user  = JSON.parse(localStorage.getItem('user')!)

  useEffect(()=>{
    async function load() {
      try {
        const resM = await fetch(`/api/memberships/${user.membershipId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        const mem = await resM.json()
        setMembership(mem)

        const resQ = await fetch(`/api/memberships/${mem.id}/quotas`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        const qs = await resQ.json()
        setQuotas(qs)
      } catch(err){
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <p>Cargando...</p>
  if (!membership) return <p>Error al cargar membresía</p>

  return (
    <>
      <MembershipHeader
        name={user.name}
        membership={membership}
        onSuspend={openSuspend}
      />
      <h3 className="mb-4 font-semibold">Cuotas de membresía</h3>
      <QuotaTable quotas={quotas}/>
    </>
  )
}
