// src/modules/user/membership/pages/GestionFamiliaresPage.tsx
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import AddFamiliarModal from "../components/AddFamiliarModal";
import FamilyGrid from "../components/FamilyGrid";
import { Familiar } from "../components/FamilyCard";

export default function GestionFamiliaresPage() {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [family, setFamily] = useState<Familiar[]>([]);
  const [open, setOpen] = useState(false);

  /** 1. Carga inicial */
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${backendUrl}/api/member-requests/family`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();               // 👈 arreglo del endpoint
        setFamily(data.map(mapToFamiliar));          // 👈 adaptamos a Familiar[]
      } catch (err) {
        console.error("Error cargando familiares:", err);
      }
    })();
  }, [backendUrl]);

  /** 2. Al registrar un nuevo familiar, refrescamos la lista */
  const handleAdd = () => {
    // El modal AddFamiliarModal ya hace el POST.
    // Después de cerrarse podemos volver a pedir la lista:
    fetch(`${backendUrl}/api/member-requests/family`, { credentials: "include" })
      .then((r) => r.json())
      .then((d) => setFamily(d.map(mapToFamiliar)))
      .catch((e) => console.error("Refresh error:", e));
  };

  const handleRemove = (id: string) =>
    setFamily((prev) => prev.filter((f) => f.id !== id));

  return (
    <>
      <Button onClick={() => setOpen(true)}>Agregar familiar</Button>
      <FamilyGrid items={family} onRemove={handleRemove} />

      {/* onSave dispara handleAdd para refrescar */}
      <AddFamiliarModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleAdd}
      />
    </>
  );
}

/* ------- helper ------- */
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
