// Tabla de cuotas para consulta y pago
import React from 'react'

export interface Quota {
  id: number
  period: string
  description: string
  amount: number
  lateFee: number
  issueDate: string
  dueDate: string
  status: 'PENDING' | 'PAID'
  receiptUrl?: string
}

interface Props {
  quotas: Quota[]
  onPay?: (quotaId: number)=>void
}

export function QuotaTable({ quotas, onPay }: Props) {
  return (
    <table className="w-full bg-gray-50 rounded-md overflow-hidden">
      <thead className="bg-gray-100">
        <tr>
          {['Período','Descripción','Monto','Mora','Emisión','Vencimiento','Estado','Acción']
            .map(h => <th key={h} className="px-4 py-2 text-left">{h}</th>)
          }
        </tr>
      </thead>
      <tbody>
        {quotas.map(q => (
          <tr key={q.id} className="border-b">
            <td className="px-4 py-2">{q.period}</td>
            <td className="px-4 py-2">{q.description}</td>
            <td className="px-4 py-2">s/. {q.amount}</td>
            <td className="px-4 py-2">{q.lateFee ? `s/. ${q.lateFee}` : 'NO'}</td>
            <td className="px-4 py-2">
              {new Date(q.issueDate).toLocaleDateString('es-PE')}
            </td>
            <td className={`px-4 py-2 ${
                new Date(q.dueDate) < new Date() ? 'text-red-600' : ''
              }`}
            >
              {new Date(q.dueDate).toLocaleDateString('es-PE')}
            </td>
            <td className="px-4 py-2">{q.status}</td>
            <td className="px-4 py-2">
              {q.status === 'PENDING' ? (
                <button
                  onClick={() => onPay && onPay(q.id)}
                  className="underline text-green-800 hover:text-green-600"
                >
                  Pagar recibo
                </button>
              ) : (
                <a
                  href={q.receiptUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline text-gray-800 hover:text-gray-600"
                >
                  Ver recibo
                </a>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
