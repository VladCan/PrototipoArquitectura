// src/modules/employee/membership/components/RequestsActionMenu.tsx
import React, { useState } from "react";
import { MoreVertical } from "lucide-react";
// ↓ Importa tu modal “nuevo”
import MembershipDetailModal from "./MembershipDetailModal";
import ApproveModal from "./ApproveModal";
import RejectModal from "./RejectModal";

export default function RequestsActionMenu({ request }: {
  request: {
    id: number;
    fullName: string;
    createdAt: string;
    refs: string;
    status: "Pendiente" | "En revisión" | "Aprobada" | "Rechazada";
  }
}) {
  const [showDetail, setShowDetail] = useState(false);
  const [showApprove, setShowApprove] = useState(false);
  const [showReject, setShowReject] = useState(false);

  return (
    <>
      <button onClick={() => setShowDetail(true)}>
        <MoreVertical className="h-4 w-4" />
      </button>

      {showDetail && request && (
        <MembershipDetailModal
          open={showDetail}
          request={request}  // ESTA MAL, FALTAN DATOS DEL REQUEST, SOLUCION MOMENTANEA             // ← Aquí request.id NO puede ser undefined
          onAccept={() => {
            setShowDetail(false);
            setShowApprove(true);
          }}
          onReject={() => {
            setShowDetail(false);
            setShowReject(true);
          }}
          onClose={() => setShowDetail(false)}
        />
      )}

      {showApprove && (
        <ApproveModal
          id={request.id}                             // ← pasamos el ID
          name={"request.fullName"} // ESTA MAL, NO HAY FULLNAME EN REQUEST
          onClose={() => setShowApprove(false)}
        />
      )}

      {showReject && (
        <RejectModal
          id={request.id}                             // ← pasamos el ID
          name={"request.fullName"} // ESTA MAL, NO HAY FULLNAME EN REQUEST
          onClose={() => setShowReject(false)}
        />
      )}

    </>
  );
}
