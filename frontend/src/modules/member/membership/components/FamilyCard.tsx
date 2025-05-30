// src/modules/user/membership/components/FamilyCard.tsx
import React from "react";
import { Button } from "@/components/ui/button";

export interface Familiar {
  id: string;
  photoUrl: string;
  name: string;
  relation: string;
}

interface FamilyCardProps extends Familiar {
  onRemove: (id: string) => void;
}

export function FamilyCard({ id, photoUrl, name, relation, onRemove }: FamilyCardProps) {
  return (
    <div className="bg-[var(--bg-light-alt)] rounded-2xl p-6 flex flex-col items-center">
      <img src={photoUrl} alt={name} className="w-32 h-32 object-cover rounded-full mb-4" />
      <h3 className="text-xl font-semibold text-center">{name}</h3>
      <p className="text-center mb-4">{relation}</p>
      <Button variant="default" onClick={() => onRemove(id)}>Retirar</Button>
    </div>
  );
}