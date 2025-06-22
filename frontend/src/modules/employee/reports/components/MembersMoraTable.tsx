import React, { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { MoreVertical } from "lucide-react";

/* ─────────── Tipos ─────────────────────────────────────────────────── */
export interface MoraRow {
  /** Identificador único de la factura (o combinación factura‑sub) */
  id: string;
  /** Nombre del titular */
  name: string;
  /** Apellido del titular */
  lastname: string;
  /** Código de membresía */
  membershipCode: string;
  /** Sub‑código de membresía */
  subCode: string;
  /** Días de retraso (billDueDate → hoy) */
  daysDelayed: number;
  /** Importe base de la cuota */
  rawAmount: number;
  /** Importe de la mora */
  moraAmount: number;
  /** Importe total adeudado (raw + mora) */
  totalAmount: number;
  /** Fecha de creación de la factura (ISO) */
  billCreatedAt: string;
  /** Fecha de vencimiento de la factura (ISO) */
  billDueDate: string;
}

interface Props {
  data: MoraRow[];
  /** Habilita la selección por checkbox */
  selectable?: boolean;
  /** Devuelve la lista de IDs seleccionados */
  onSelectionChange?: (ids: string[]) => void;
}

/* ─────────── Componente ────────────────────────────────────────────── */
export default function MembersMoraTable({
  data,
  selectable = false,
  onSelectionChange,
}: Props) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  /* ——— Maneja cambios en los checkboxes ——— */
  const toggle = (id: string, checked: boolean) => {
    const next = new Set(selectedIds);
    checked ? next.add(id) : next.delete(id);
    setSelectedIds(next);
    onSelectionChange?.(Array.from(next));
  };

  /* ——— Helper para formatear moneda y fecha ——— */
  const money = (n: number) => n.toFixed(2);
  const date = (iso: string) => new Date(iso).toLocaleDateString();

  return (
    <div className="overflow-x-auto rounded-2xl bg-[var(--bg-light-alt)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left font-semibold">
            {selectable && (
              <th className="p-3 w-10">
                <Checkbox
                  aria-label="Seleccionar todo"
                  checked={selectedIds.size === data.length && data.length > 0}
                  indeterminate={
                    selectedIds.size > 0 && selectedIds.size < data.length
                  }
                  onCheckedChange={(all) => {
                    const allIds = new Set<string>(
                      all ? data.map((d) => d.id) : []
                    );
                    setSelectedIds(allIds);
                    onSelectionChange?.(Array.from(allIds));
                  }}
                />
              </th>
            )}
            <th className="p-3">Titular</th>
            <th className="p-3">Código | Sub</th>
            <th className="p-3 text-center">Días retraso</th>
            <th className="p-3 text-right">Base&nbsp;(S/)</th>
            <th className="p-3 text-right">Mora&nbsp;(S/)</th>
            <th className="p-3 text-right">Total&nbsp;(S/)</th>
            <th className="p-3">Emisión</th>
            <th className="p-3">Vencimiento</th>
            <th className="p-3 w-8" />
          </tr>
        </thead>
        <tbody>
          {data.map((r) => (
            <tr key={r.id} className="border-t">
              {selectable && (
                <td className="p-3">
                  <Checkbox
                    checked={selectedIds.has(r.id)}
                    onCheckedChange={(checked) => toggle(r.id, !!checked)}
                    aria-label={`Seleccionar factura ${r.id}`}
                  />
                </td>
              )}
              <td className="p-3 whitespace-nowrap">
                {r.name} {r.lastname}
              </td>
              <td className="p-3 whitespace-nowrap">
                {r.membershipCode} | {r.subCode}
              </td>
              <td className="p-3 text-center">{r.daysDelayed}</td>
              <td className="p-3 text-right">{money(r.rawAmount)}</td>
              <td className="p-3 text-right">{money(r.moraAmount)}</td>
              <td className="p-3 text-right font-semibold">
                {money(r.totalAmount)}
              </td>
              <td className="p-3 whitespace-nowrap">{date(r.billCreatedAt)}</td>
              <td className="p-3 whitespace-nowrap">{date(r.billDueDate)}</td>
              <td className="p-3">
                <MoreVertical className="cursor-pointer" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
