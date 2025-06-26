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
  const [family, setFamily] = useState<Familiar[]>([]);
  const [open, setOpen] = useState(false);

  /* ---------- 1. Carga inicial ---------- */
  const fetchFamily = useCallback(async () => {
    try {
      const res = await fetch(`${backendUrl}/api/member-requests/family`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setFamily(data.map(mapToFamiliar));
    } catch (err) {
      console.error(err);
      toast.error("No se pudo cargar la lista de familiares.");
    }
  }, [backendUrl]);

  useEffect(() => {
    fetchFamily();
  }, [fetchFamily]);

  /* ---------- 2. Al cerrar el modal, refresca ---------- */
  const handleCloseModal = () => {
    setOpen(false);
    fetchFamily();      // vuelve a cargar la lista
  };

  /* ---------- 3. Eliminar de la grilla sin refetch ---------- */
  const handleRemove = (id: string) =>
    setFamily((prev) => prev.filter((f) => f.id !== id));

  /* ---------- 4. Render ---------- */
  return (
    <>
      <Button onClick={() => setOpen(true)}>Agregar familiar</Button>

      <FamilyGrid items={family} onRemove={handleRemove} />

        {/* ───── Nuevo bloque ───── */}
     <FamilyRequestsTable items={family} />

      <AddFamiliarModal
        open={open}
        onClose={handleCloseModal}   // 👈 refresca lista al cerrar
      />
    </>
  );
}

/* ---------- helper ---------- */
function mapToFamiliar(apiItem: any): Familiar {
  return {
    id: apiItem.requestId.toString(),
    name: apiItem.referencedFullName,
    relation: apiItem.memberTypeName,
    state: apiItem.requestState,
    submissionDate: apiItem.submissionDate,
    isForInclusion: apiItem.isForInclusion,
    photoUrl: "/images/default-avatar.png",
  };
}
