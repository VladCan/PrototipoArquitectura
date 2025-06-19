import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { FamilyPolicyForm } from "../components/FamilyPolicyForm";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ConfigureFeeForm } from "./ConfigureFeeForm";

interface DashboardItem {
  label: string;
  to: string;
  type: "nav" | "popup";
  component?: React.ComponentType<{ open: boolean; onClose: () => void }>;
}

const items: DashboardItem[] = [
  { 
    label: "Revisar Solicitudes", 
    to: "/employee-membership/solicitud",
    type: "nav" 
  },
  { 
    label: "Analizar pagos pendientes", 
    to: "/employee-membership/reportes",
    type: "nav" 
  },
  { 
    label: "Configurar Cuota de Ingreso", 
    to: "cuota",
    type: "popup",
    component: ConfigureFeeForm
  },
  { 
    label: "Configurar Tasa de Interés/Mora", 
    to: "/employee-membership/operaciones/interes",
    type: "nav" 
  },
  { 
    label: "Configurar Políticas Familiares", 
    to: "familiares",
    type: "popup",
    component: FamilyPolicyForm
  },
];

export default function DashboardActions() {
  const navigate = useNavigate();
  const [currentDialog, setCurrentDialog] = useState<string | null>(null);

  const handleOpenChange = (to: string) => (isOpen: boolean) => {
    setCurrentDialog(isOpen ? to : null);
  };

  return (
    <div className="grid grid-cols-5 gap-4 mb-10">
      {items.map(({ label, to, type, component: Component }) => (
        type === "popup" && Component ? (
          <Dialog
            key={to}
            open={currentDialog === to}
            onOpenChange={handleOpenChange(to)}
          >
            <DialogTrigger asChild>
              <Button className="w-full bg-[var(--bg-dark)] text-white">
                {label}
              </Button>
            </DialogTrigger>
            <DialogContent className="backdrop-blur-sm bg-white/90 w-auto max-h-screen overflow-x-auto">
            <div className="overflow-x-auto w-full">
              <Component 
                open={currentDialog === to} 
                onClose={() => setCurrentDialog(null)} 
              />
            </div>  
            </DialogContent>
          </Dialog>
        ) : (
          <Button
            key={to}
            className="w-full bg-[var(--bg-dark)] text-white"
            onClick={() => navigate(to)}
          >
            {label}
          </Button>
        )
      ))}
    </div>
  );
}