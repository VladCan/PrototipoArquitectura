import React, { useState } from "react";
import { MoreVertical } from "lucide-react";
import RequestDetailModal, {
  Request as DetailRequest,
} from "./RequestDetailModal";
import ApproveModal from "./ApproveModal";
import RejectModal from "./RejectModal";

export interface Request extends DetailRequest {
  // añade aquí campos extra si tu tabla los tiene
}

export default function RequestsActionMenu({ request }: { request: Request }) {
  const [showDetail, setShowDetail] = useState(false);
  const [showApprove, setShowApprove] = useState(false);
  const [showReject, setShowReject] = useState(false);

  return (
    <>
      {/* Botón “⋮” */}
      <button
        onClick={() => setShowDetail(true)}
        className="p-1 text-gray-600 hover:text-gray-800"
      >
        <MoreVertical className="h-4 w-4" />
      </button>

      {/* 1) Modal de Detalle */}
      {showDetail && (
        <RequestDetailModal
          open={showDetail}
          request={request}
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

      {/* 2) Modal Aprobar */}
      {showApprove && (
        <ApproveModal
          name={request.fullName}
          onClose={() => setShowApprove(false)}
        />
      )}

      {/* 3) Modal Rechazar */}
      {showReject && (
        <RejectModal
          name={request.fullName}
          onClose={() => setShowReject(false)}
        />
      )}
    </>
  );
}
