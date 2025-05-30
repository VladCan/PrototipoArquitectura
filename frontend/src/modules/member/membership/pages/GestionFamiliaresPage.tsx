// src/modules/user/membership/pages/GestionFamiliaresPage.tsx
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import AddFamiliarModal from "../components/AddFamiliarModal";
import FamilyGrid from "../components/FamilyGrid";
import { Familiar } from "../components/FamilyCard";

export default function GestionFamiliaresPage() {
  // Datos hartcodeados de familiares
  const initialFamily: Familiar[] = [
    { id: "f1", photoUrl: "/images/spouse.jpg", name: "Raúl Torres", relation: "Esposo" },
    { id: "f2", photoUrl: "/images/brother.jpg", name: "Pepe Quiñones", relation: "Hermano" },
    { id: "f3", photoUrl: "/images/nephew.jpg", name: "Juan Quiñones", relation: "Sobrino" },
  ];

  const [family, setFamily] = useState<Familiar[]>(initialFamily);
  const [open, setOpen] = useState(false);

  const handleAdd = (nuevo: Omit<Familiar, "id">) => {};
  const handleRemove = (id: string) => setFamily((prev) => prev.filter((f) => f.id !== id));

  return (
    <>
      <Button onClick={() => setOpen(true)}>Agregar familiar</Button>
      <FamilyGrid items={family} onRemove={handleRemove} />
      <AddFamiliarModal open={open} onClose={() => setOpen(false)} onSave={handleAdd} />
    </>
  );
}