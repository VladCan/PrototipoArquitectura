// src/modules/employee/reportes/components/ReportsNav.tsx
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const items = [
  { key: "mora",        label: "Miembros en Mora",            to: "mora" },
  { key: "financiero",  label: "Informe Financiero Mensual",  to: "financiero" },
  { key: "altas",       label: "Nuevas Altas y Rechazos",     to: "altas-rechazos" },
  { key: "suspensiones",label: "Suspensiones y Bajas",        to: "suspensiones-bajas" },
  { key: "historial",   label: "Historial de Parámetros",      to: "historial-parametros" },
  { key: "familiares",  label: "Gestión de Familiares",        to: "gestion-familiares" },
];

export default function ReportsNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="flex gap-6 justify-center mb-8">
      {items.map(({ key, label, to }) => {
        const active = pathname.endsWith(to);
        return (
          <Button
            key={key}
            variant="ghost"
            onClick={() => navigate(to)}
            className={`
              px-4 py-2 font-medium
              ${active
                ? "text-[var(--text-dark)] border-b-2 border-[var(--brand)]"
                : "text-[var(--brand)] hover:text-[var(--brand-light)]"}
            `}
          >
            {label}
          </Button>
        );
      })}
    </nav>
  );
}
