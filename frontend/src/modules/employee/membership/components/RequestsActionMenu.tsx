// src/modules/employee/membership/components/RequestsActionMenu.tsx
import React, { useState } from "react";
import { MoreVertical } from "lucide-react";
import MembershipDetailModal from "./MembershipDetailModal";
import ApproveModal from "./ApproveModal";
import RejectModal from "./RejectModal";

/* Ajusta el tipo para incluir accountId */
type RequestRow = {
  id: number;
  fullName: string;
  createdAt: string;
  refs: string;
  status: "Pendiente" | "En revisión" | "Aprobada" | "Rechazada";
};

export default function RequestsActionMenu({ request }: { request: RequestRow }) {
  const [showDetail, setShowDetail]   = useState(false);
  const [showApprove, setShowApprove] = useState(false);
  const [showReject, setShowReject]   = useState(false);

  return (
    <>
      <button onClick={() => setShowDetail(true)}>
        <MoreVertical className="h-4 w-4" />
      </button>

      {/* MODAL DETALLE ─────────────────────────────────────────── */}
      {showDetail && (
        <MembershipDetailModal
          open       ={showDetail}
          request    ={request}               // ahora sí recibe todo
          onAccept   ={() => { setShowDetail(false); setShowApprove(true); }}
          onReject   ={() => { setShowDetail(false); setShowReject(true);  }}
          onClose    ={() => setShowDetail(false)}
        />
      )}

      {/* MODAL APROBAR ─────────────────────────────────────────── */}
      {showApprove && (
        <ApproveModal
          id        ={request.id}
          name      ={request.fullName}       // 👈 sin comillas
          onClose   ={() => setShowApprove(false)}
        />
      )}

      {/* MODAL RECHAZAR ────────────────────────────────────────── */}
      {showReject && (
        <RejectModal
          id        ={request.id}
          name      ={request.fullName}       // 👈 sin comillas
          onClose   ={() => setShowReject(false)}
        />
      )}
    </>
  );
}
