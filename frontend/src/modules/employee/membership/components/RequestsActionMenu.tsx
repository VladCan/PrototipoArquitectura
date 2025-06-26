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
  const [correo, setCorreo] = useState("");
  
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
          onAccept   ={(correo) => { setShowDetail(false); setShowApprove(true); setCorreo(correo); }}
          onReject   ={(correo) => { setShowDetail(false); setShowReject(true); setCorreo(correo); }}
          onClose    ={() => setShowDetail(false)}
        />
      )}

      {/* MODAL APROBAR ─────────────────────────────────────────── */}
      {showApprove && (
        <ApproveModal
          id={request.id}
          name={request.fullName} // 👈 sin comillas
          correo={correo} // temporal, deberías pasar el correo real
          onClose={() => setShowApprove(false)} />
      )}

      {/* MODAL RECHAZAR ────────────────────────────────────────── */}
      {showReject && (
        <RejectModal
          id={request.id}
          name={request.fullName}
          correo={correo} // 👈 sin comillas
          onClose={() => setShowReject(false)} accountId={0}/>
      )}
    </>
  );
}
