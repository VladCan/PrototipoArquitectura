// src/modules/user/membership/components/QuotasTable.tsx
import React, { useState, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

export interface Quota {
  id: string;
  period: string;
  description: string;
  amount: number;
  lateFee: number;
  issueDate: string;
  dueDate: string;
  status: "PENDIENTE" | "PAGADO" | "VENCIDO" | "ANULADO";
}

export interface QuotasTableProps {
  data: Quota[];
  selectable?: boolean;
  onSelectionChange?: (selected: Quota[]) => void;
  showActions?: boolean;
  // NUEVO:
  onAction?: (quota: Quota) => void;
}

export default function QuotasTable({
  data,
  selectable = false,
  onSelectionChange,
  showActions = false,
  onAction,                 //  ←  ¡aquí faltaba!
}: QuotasTableProps) {

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (onSelectionChange) {
      const selected = data.filter((q) => selectedIds.has(q.id));
      onSelectionChange(selected);
    }
  }, [selectedIds, data, onSelectionChange]);

  const toggle = (id: string) => {
    setSelectedIds((prev) => {
      const copy = new Set(prev);
      if (copy.has(id)) copy.delete(id);
      else copy.add(id);
      return copy;
    });
  };

  return (
    <div className="overflow-auto rounded-2xl bg-[var(--bg-light)] p-4 my-6">
      <table className="w-full text-left">
        <thead>
          <tr className="text-[var(--brand)]">
            {selectable && <th></th>}
            <th>Descripción</th>
            <th>Monto</th>
            <th>Fecha de emisión</th>
            <th>Fecha de vencimiento</th>
            <th>Estado</th>
            {showActions && <th>Acción</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((q, idx) => (
            <tr key={q.id} className={idx % 2 === 0 ? "bg-[var(--bg-light-alt)]" : ""}>
              {selectable && (
                <td>
                  <Checkbox checked={selectedIds.has(q.id)} onCheckedChange={() => toggle(q.id)} />
                </td>
              )}
              <td>{q.description}</td>
              <td>S/. {q.amount}</td>
              <td>{q.issueDate}</td>
              <td className={q.status === "PENDIENTE" && new Date(q.dueDate) < new Date() ? "text-red-600" : ""}>
                {q.dueDate}
              </td>
              <td>{q.status}</td>
              {showActions && (
                <td>
                  <Button
                    variant="link"
                    size="sm"
                    // ✅ comentario como comentario JS normal
                    onClick={() => {
                      if (onAction) onAction(q);   // ← evita optional-call
                    }}
                  >
                    {(q.status === "PENDIENTE" || q.status === "VENCIDO") ? "Pagar recibo" : "Ver recibo"}
                  </Button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
