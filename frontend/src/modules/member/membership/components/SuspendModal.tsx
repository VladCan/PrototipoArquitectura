// Modal para enviar solicitud de suspensión
import React, { useState } from 'react'

interface Props {
  onCancel: ()=>void
  onSubmit: (reason: string, start: string, end?: string)=>void
}

export function SuspendModal({ onCancel, onSubmit }: Props) {
  const [reason, setReason] = useState('')
  const [start, setStart]   = useState('')
  const [end, setEnd]       = useState('')

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
      <div className="bg-white rounded-md p-6 w-[500px]">
        <h3 className="text-xl font-semibold text-green-800 mb-4">
          Solicitud de suspensión
        </h3>
        <label className="block mb-2">Razón y detalle</label>
        <textarea
          value={reason}
          onChange={e=>setReason(e.target.value)}
          className="w-full h-24 border rounded-md p-2 mb-4"
          placeholder="Explique…"
        />

        <div className="flex space-x-4 mb-4">
          <div className="flex-1">
            <label>Fecha inicio:</label>
            <input
              type="date"
              value={start}
              onChange={e=>setStart(e.target.value)}
              className="w-full border rounded-md p-2"
            />
          </div>
          <div className="flex-1">
            <label>Fecha fin (opcional):</label>
            <input
              type="date"
              value={end}
              onChange={e=>setEnd(e.target.value)}
              className="w-full border rounded-md p-2"
            />
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 border rounded-md"
          >
            Cancelar
          </button>
          <button
            onClick={()=>onSubmit(reason, start, end || undefined)}
            className="px-4 py-2 bg-green-800 text-white rounded-md hover:bg-green-700"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  )
}
