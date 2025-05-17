// Cabecera con foto, datos básicos y botón de suspensión
import React from 'react'

interface Props {
  name: string
  membership: {
    id: number
    startDate: string
    status: string
    balance: number
    feeAmount: number
    lateFeeAmount: number
    nextFeeDate: string
  }
  onSuspend: ()=>void
}

export function MembershipHeader({ name, membership, onSuspend }: Props) {
  return (
    <div className="bg-gray-200 p-6 rounded-md flex space-x-6 mb-8">
      <img
        src={`https://i.pravatar.cc/150?u=${membership.id}`}
        alt="Avatar"
        className="w-32 h-32 rounded-md object-cover"
      />
      <div className="flex-1">
        <h2 className="text-2xl font-semibold mb-2">{name}</h2>
        <p>Código de membresía: <b>{membership.id}</b></p>
        <p>Inicio: {new Date(membership.startDate).toLocaleDateString('es-PE')}</p>
        <p>Estado: {membership.status}</p>
        <hr className="my-4"/>
        <p>Saldo pendiente: s/. {membership.balance}</p>
        <p>Monto por cuotas: s/. {membership.feeAmount}</p>
        <p>Monto por moras: s/. {membership.lateFeeAmount}</p>
        <p>
          Próxima cuota: s/. {membership.feeAmount}, a partir del{' '}
          {new Date(membership.nextFeeDate).toLocaleDateString('es-PE')}
        </p>
      </div>
      <button
        onClick={onSuspend}
        className="self-start bg-green-800 text-white px-6 py-2 rounded-md hover:bg-green-700"
      >
        SUSPENDER MEMBRESÍA
      </button>
    </div>
  )
}
