import React, { useEffect, useRef,useState  } from "react";
import RequestDetailForm from "./RequestDetailForm";

export interface Request {
  id: number;
  fullName: string;
  createdAt: string;
  refs: string;
  status: "Pendiente" | "En revisión" | "Aprobada" | "Rechazada";
  // añade aquí más campos si los necesitas…
}

interface MembershipDetailModalProps {
  open: boolean;
  request: Request;
  onAccept: (correo: string) => void;
  onReject: (correo: string) => void;
  onClose: () => void;
}

export default function MembershipDetailModal({
  open,
  request,
  onAccept,
  onReject,
  onClose,
}: MembershipDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [correo, setCorreo] = useState("");
  // controlamos showModal / close() según la prop `open`
  useEffect(() => {
    const dlg = dialogRef.current!;
    if (open && !dlg.open) dlg.showModal();
    if (!open && dlg.open) dlg.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      className="
        fixed inset-0 z-50 mx-auto
        w-[90%] max-w-3xl max-h-[90vh]
        rounded-xl bg-[var(--bg-light-alt)]
        shadow-lg overflow-hidden
      "
    >
      {/* — Header — */}
      <header className="border-b px-6 py-4">
        <h2 className="text-2xl font-bold">Detalle de Solicitud de Membresía</h2>
      </header>

      {/* — Contenido: tu RequestDetailForm con scroll interno — */}
      <div
        className="overflow-y-auto p-6"
        style={{ maxHeight: "calc(90vh - 180px)" }}
      >
        <RequestDetailForm requestId={request.id} onLoaded={(correo) => {
          setCorreo(correo);
        }} />
      </div>

      {/* — Footer con acciones — */}
      <footer className="border-t px-6 py-4 flex justify-end gap-3">
        <button
          onClick={() => onAccept(correo)}
          className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
        >
          Aceptar Solicitud
        </button>
        <button
          onClick={() => onReject(correo)}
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
      </footer>
    </dialog>
  );
}
