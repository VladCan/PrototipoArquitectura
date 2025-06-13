// src/modules/employee/membership/components/DashboardActions.tsx
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const items = [
  { label: "Revisar Solicitudes",           to: "/employee-membership/solicitud" },
  { label: "Analizar pagos pendientes",        to: "/employee-membership/reportes" },
  { label: "Configurar Cuota de Ingreso",    to: "/employee-membership/operaciones/cuota" },
  { label: "Configurar Tasa de Interés/Mora",to: "/employee-membership/operaciones/interes" },
  { label: "Configurar Políticas Familiares",to: "/employee-membership/operaciones/familiares" },
];

export default function DashboardActions() {
  const navigate = useNavigate();
  return (
    <div className="w-full max-w-[1339px] grid grid-cols-5 gap-4 mb-10">
      {items.map(({ label, to }) => (
        <Button
          key={to}
          className="w-full bg-[var(--bg-dark)] text-white"
          onClick={() => navigate(to)}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
