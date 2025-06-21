import { useEffect, useMemo, useState } from "react";
import ReportsNavSection    from "../components/ReportsNavSection";
import MoraSummaryGrid      from "../components/MoraSummaryGrid";
import MembersMoraTable, { MoraRow } from "../components/MembersMoraTable";
import ApplicationNavSection from "../../shared/components/ApplicationNavSection";
import PageContainer from "@/shared/components/RegistrationPage/PageContainer";   // ⟵ nuevo

export default function MiembrosMoraPage() {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [rows, setRows]   = useState<MoraRow[]>([]);
  const [search, setSearch] = useState("");

  /* ───── carga inicial ───── */
  useEffect(() => {
    (async () => {
      const res = await fetch(`${backendUrl}/api/reports/mora`, { credentials: "include" });
      const data = await res.json();
      setRows(data);
    })();
  }, []);

  /* ───── filtrado ───── */
  const filtered = useMemo(() => {
    if (!search) return rows;
    const q = search.toLowerCase();
    return rows.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.code.toLowerCase().includes(q)
    );
  }, [rows, search]);

  /* ───── KPIs ───── */
  const stats = useMemo(() => ({
    totalMembers: rows.length,
    totalDebt   : rows.reduce((s, r) => s + r.debt, 0),
    avgMonths   : rows.length ? rows.reduce((s, r) => s + r.delayDays / 30, 0) / rows.length : 0,
  }), [rows]);

  return (
    <PageContainer>
      <ApplicationNavSection />
      <div className="-mt-8 -mb-5">
        {/* -mt-1 → quita un poco del espacio que añade internamente el ReportsNav */}
        <ReportsNavSection />
      </div>

      <h1 className="text-3xl font-bold">Socios en Mora</h1>

      <MoraSummaryGrid stats={stats} />

      <MembersMoraTable data={filtered} selectable />
    </PageContainer>
  );
}
