// src/modules/employee/membership/components/SuspensionTabs.tsx
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function SuspensionTabs() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const suspPath = "/employee-membership/operaciones/suspender";
  const annulPath = "/employee-membership/operaciones/anular";

  const isSuspender = pathname.startsWith(suspPath);
  const isAnular   = pathname.startsWith(annulPath);

  const base = "px-4 py-2 font-medium";
  const active   = "text-[var(--text-dark)] border-b-2 border-[var(--brand)]";
  const inactive = "text-[var(--brand)] hover:text-[var(--brand-light)]";

  return (
    <nav className="w-full max-w-[1339px] px-[34px] flex gap-6">
      <Button
        variant="ghost"
        onClick={() => navigate(suspPath)}
        className={`${base} ${isSuspender ? active : inactive}`}
      >
        Suspender Membresía
      </Button>
      <Button
        variant="ghost"
        onClick={() => navigate(annulPath)}
        className={`${base} ${isAnular ? active : inactive}`}
      >
        Anular Membresía
      </Button>
    </nav>
  );
}
