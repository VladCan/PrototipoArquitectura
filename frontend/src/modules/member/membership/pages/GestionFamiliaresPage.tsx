// src/modules/user/membership/pages/GestionFamiliaresPage.tsx
import React, { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import AddFamiliarModal from "../components/AddFamiliarModal";
import FamilyRequestsTable from "../components/FamilyRequestTable";
import FamilyGrid from "../components/FamilyGrid";
import { Familiar } from "../components/FamilyCard";
import { toast } from "sonner";

export default function GestionFamiliaresPage() {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  /* ───── 2 estados separados ───── */
  const [members, setMembers] = useState<Familiar[]>([]);   // /api/members/familiars
  const [requests, setRequests] = useState<Familiar[]>([]); // /api/member-requests/family
  const [open, setOpen] = useState(false);

  /* ───────── carga ambos endpoints ───────── */
  const fetchFamily = useCallback(async () => {
    try {
      const [memRes, reqRes] = await Promise.all([
        fetch(`${backendUrl}/api/members/familiars`, { credentials: "include" }),
        fetch(`${backendUrl}/api/member-requests/family`, {
          credentials: "include",
        }),
      ]);
      if (!memRes.ok || !reqRes.ok)
        throw new Error("Alguna petición devolvió error");

      const [memData, reqData] = await Promise.all([
        memRes.json(),
        reqRes.json(),
      ]);

      setMembers(memData.map(mapMember));
      setRequests(reqData.map(mapRequest));
    } catch (err) {
      console.error(err);
      toast.error("No se pudo cargar la lista de familiares.");
    }
  }, [backendUrl]);

  /* primera carga + refrescos */
  useEffect(() => {
    fetchFamily();
  }, [fetchFamily]);

  /* ───── Render ───── */
  return (
    <>
      <Button onClick={() => setOpen(true)} className="button4-custom text-[var(--text-light)]">Agregar familiar</Button>

      {/* Miembros activos / pendientes de exclusión */}
      <FamilyGrid items={members} refresh={fetchFamily} />

      {/* Solicitudes (altas / exclusiones) */}
      <FamilyRequestsTable items={requests} />

      <AddFamiliarModal open={open} onClose={() => {
        fetchFamily();
        setOpen(false);
      }} />
    </>
  );
}

/* ────── mapeadores ────── */
function mapMember(api: any): Familiar {
  return {
    id: api.idUser.toString(), // se usará para excluir
    name: `${api.name} ${api.lastname ?? ""}`.trim(),
    relation: api.memberTypeName,
    state: "APPROVED",
    submissionDate: null,
    isForInclusion: false,
    photoUrl: api.profilePictureURL ?? "/images/default-avatar.png",
  };
}

function mapRequest(api: any): Familiar {
  return {
    id: api.requestId.toString(),
    name: api.referencedFullName,
    relation: api.memberTypeName,
    state: api.requestState,          // PENDING / APPROVED / REJECTED
    submissionDate: api.submissionDate,
    isForInclusion: api.isForInclusion,
    photoUrl: "/images/default-avatar.png",
  };
}
