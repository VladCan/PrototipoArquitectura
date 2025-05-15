// src/modules/employee/membership/components/RequestsActionMenu.tsx
import { MoreVertical } from "lucide-react";
import { useState } from "react";
import { DetailModal } from "@/modules/employee/shared/components/DetailModal";
import ApproveModal from "./ApproveModal";
import RejectModal from "./RejectModal";

export interface Request {
  id: number;
  fullName: string;
  createdAt: string;
  refs: string;
  status: string;
  // … otros campos que ya muestras
}

export default function RequestsActionMenu({ request }: { request: Request }) {
  const [showDetail, setShowDetail] = useState(false);
  const [showApprove, setShowApprove] = useState(false);
  const [showReject, setShowReject] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowDetail(true)}
        className="p-1 text-gray-600 hover:text-gray-800"
      >
        <MoreVertical className="h-4 w-4" />
      </button>

      {/* 1) Modal de detalle de solicitud */}
      <DetailModal
        open={showDetail}
        title="Detalle de Solicitud de Membresía"
        onAccept={() => {
          setShowApprove(true);
          setShowDetail(false);
        }}
        onReject={() => {
          setShowReject(true);
          setShowDetail(false);
        }}
        onClose={() => setShowDetail(false)}
        acceptLabel="Aceptar Solicitud"
        rejectLabel="Rechazar Solicitud"
      >
        {/* --- aquí pones los campos que quieras hardcodear o sacar de `request` --- */}
        <div className="grid grid-cols-3 gap-4">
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
        {/* añade más secciones como quieras… */}
      </DetailModal>

      {/* 2) Modales de aprobar/rechazar específicos */}
      {showApprove && (
        <ApproveModal
          open={showApprove}
          name={request.fullName}
          onClose={() => setShowApprove(false)}
        />
      )}
      {showReject && (
        <RejectModal
          open={showReject}
          name={request.fullName}
          onClose={() => setShowReject(false)}
        />
      )}
    </>
  );
}
