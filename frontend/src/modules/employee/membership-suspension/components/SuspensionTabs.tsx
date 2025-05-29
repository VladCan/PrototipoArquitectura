// src/modules/employee/membership/components/SuspensionTabs.tsx
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface Props {
  action: "suspend" | "annul";
  onChange: (action: "suspend" | "annul") => void;
}

export default function SuspensionTabs({ action, onChange }: Props) {

  const isSuspender = action === "suspend";
  const isAnular   = action  === "annul";

  const base = "px-4 py-2 font-medium";
  const active   = "text-[var(--text-dark)] border-b-2 border-[var(--brand)]";
  const inactive = "text-[var(--brand)] hover:text-[var(--brand-light)]";

  return (
    <nav className="w-full max-w-[1339px] px-[34px] flex gap-6">
      <Button
        variant="ghost"
        onClick={() => onChange("suspend")}
        className={`${base} ${isSuspender ? active : inactive}`}
      >
        Suspender Membresía
      </Button>
      <Button
        variant="ghost"
        onClick={() => onChange("annul")}
        className={`${base} ${isAnular ? active : inactive}`}
      >
        Anular Membresía
      </Button>

    </nav>
  );
}
