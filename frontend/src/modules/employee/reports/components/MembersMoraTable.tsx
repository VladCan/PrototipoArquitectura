// components/MembersMoraTable.tsx
import { Checkbox } from "@/components/ui/checkbox";
import { MoreVertical } from "lucide-react";

export interface MoraRow {
  id: string;
  name: string;
  code: string;
  subcode: string;
  delayDays: number;
  debt: number;
  status: string;
  date: string; // ISO o string formateada
}

interface Props {
  data: MoraRow[];
  selectable?: boolean;
  onSelectionChange?: (ids: string[]) => void;
}

export default function MembersMoraTable({ data, selectable = false }: Props) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-[var(--bg-light-alt)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left font-semibold">
            {selectable && <th className="p-3"><Checkbox /></th>}
            <th className="p-3">Nombre del socio</th>
            <th className="p-3">Código|Sub</th>
            <th className="p-3">Días de retraso</th>
            <th className="p-3">Importe Adeudado</th>
            <th className="p-3">Estado de Mora</th>
            <th className="p-3">Fecha de corte</th>
            <th className="p-3"> </th>
          </tr>
        </thead>
        <tbody>
          {data.map(r => (
            <tr key={r.id} className="border-t">
              {selectable && <td className="p-3"><Checkbox /></td>}
              <td className="p-3">{r.name}</td>
              <td className="p-3">{r.code} | {r.subcode}</td>
              <td className="p-3 text-center">{r.delayDays}</td>
              <td className="p-3">S/ {r.debt.toFixed(2)}</td>
              <td className="p-3">{r.status}</td>
              <td className="p-3">{r.date}</td>
              <td className="p-3"><MoreVertical className="cursor-pointer" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
