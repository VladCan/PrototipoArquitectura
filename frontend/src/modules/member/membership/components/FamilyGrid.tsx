// src/modules/user/membership/components/FamilyGrid.tsx
import React from "react";
import { FamilyCard, Familiar } from "./FamilyCard";

interface FamilyGridProps {
  items: Familiar[];
  onRemove: (id: string) => void;
}

export default function FamilyGrid({ items, onRemove }: FamilyGridProps) {
  const visible = items.filter(
    (f) => f.state === "APPROVED" || f.state === "PENDING"
  );

  return (
    <div className="grid grid-cols-3 gap-6 my-6">
      {visible.map((fam) => (
        <FamilyCard
          key={fam.id}
          {...fam}
          onExcluded={() => fetchFamily()}
        />
      ))}
    </div>
  );
}
