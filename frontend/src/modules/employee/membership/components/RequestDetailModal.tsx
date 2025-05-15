// src/modules/employee/membership/components/RequestDetailModal.tsx
import { useEffect, useRef } from "react";

export interface Request {
  id: number;
  fullName: string;
  createdAt: string;
  refs: string;
  status: "Pendiente" | "En revisión" | "Aprobada" | "Rechazada";
  /* aquí puedes añadir más campos si los necesitas */
}

interface RequestDetailModalProps {
  open: boolean;
  request: Request;
  onAccept: () => void;
  onReject: () => void;
  onClose: () => void;
}

export default function RequestDetailModal({
  open,
  request,
  onAccept,
  onReject,
  onClose,
}: RequestDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current!;
    if (open) {
      if (!dlg.open) dlg.showModal();
    } else {
      if (dlg.open) dlg.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-50 mx-auto w-full max-w-2xl rounded-xl bg-[var(--bg-light-alt)] p-8 shadow-lg"
      onClose={onClose}
    >
      <h2 className="text-2xl font-bold mb-4">Detalle de Solicitud de Membresía</h2>

      {/* Sección de datos básicos */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block font-medium">Nombre</label>
          <input
            readOnly
            value={request.fullName}
            className="mt-1 w-full rounded-md border px-2 py-1 bg-white"
          />
        </div>
        <div>
          <label className="block font-medium">Fecha</label>
          <input
            readOnly
            value={request.createdAt}
            className="mt-1 w-full rounded-md border px-2 py-1 bg-white"
          />
        </div>
        <div>
          <label className="block font-medium">Referencias</label>
          <input
            readOnly
            value={request.refs}
            className="mt-1 w-full rounded-md border px-2 py-1 bg-white"
          />
        </div>
      </div>

      {/* Simulo aquí secciones extras con texto fijo/hardcodeado */}
      <div className="mb-6">
        <h3 className="font-medium mb-2">Información de contacto</h3>
        <p>Email: usuario@example.com</p>
        <p>Teléfono: +51 962 852 124</p>
      </div>
      <div className="mb-6">
        <h3 className="font-medium mb-2">Referencias de socios</h3>
        <p>Socio 1: Pedro André Gómez Almeida</p>
        <p>Socio 2: Martha Sofía Martínez Fuente</p>
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <button
          onClick={() => onAccept()}
          className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
        >
          Aceptar Solicitud
        </button>
        <button
          onClick={() => onReject()}
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Rechazar Solicitud
        </button>
        <button
          onClick={onClose}
          className="rounded bg-gray-400 px-4 py-2 text-white hover:bg-gray-500"
        >
          Cancelar
        </button>
      </div>
    </dialog>
  );
}
