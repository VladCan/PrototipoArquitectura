// src/modules/user/membership/components/FamilyCard.tsx
import React from "react";
import { Button } from "@/components/ui/button";

export interface Familiar {
  id: string;
  name: string;
  relation: string;
  state: "APPROVED" | "PENDING" | "REJECTED" | null;
  submissionDate: string | null;
  isForInclusion: boolean;
  photoUrl?: string;
}

interface FamilyCardProps extends Familiar {
  onRemove: (id: string) => void;
}

export function FamilyCard({
  id,
  photoUrl = "/images/default-avatar.png",
  name,
  relation,
  state,
  submissionDate,
  onRemove,
}: FamilyCardProps) {
  const isPending = state === "PENDING";

  return (
    <div
      className={`bg-[var(--bg-light-alt)] rounded-2xl p-6 flex flex-col items-center transition-opacity ${
        isPending ? "opacity-50 pointer-events-none" : ""
      }`}
    >
      <img
        src={photoUrl}
        alt={name}
        className="w-32 h-32 object-cover rounded-full mb-4"
      />

      <h3 className="text-xl font-semibold text-center">{name}</h3>
      <p className="text-center mb-1">{relation}</p>

      {/* Etiqueta de estado */}
      <p className="text-xs text-muted-foreground mb-4">
        {isPending ? "Solicitud pendiente" : "Solicitud aprobada"}
      </p>

      <Button
        variant="default"
        onClick={() => onRemove(id)}
        disabled={isPending}
      >
        Retirar
      </Button>
    </div>
  );
}
