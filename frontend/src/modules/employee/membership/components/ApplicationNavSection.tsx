import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LayoutGrid, List, Wrench, BarChart } from "lucide-react";

export function ApplicationNavSection() {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    {
      label: "Dashboard",
      icon: LayoutGrid,
      path: "/employee/dashboard",
    },
    {
      label: "Solicitudes",
      icon: List,
      path: "/employee/membership/requests",
    },
    {
      label: "Operaciones",
      icon: Wrench,
      path: "/employee/operations",
    },
    {
      label: "Reportes",
      icon: BarChart,
      path: "/employee/reports",
    },
  ];

  const baseBtn = "flex items-center gap-2 h-auto p-0";
  const active   = "text-[#142e38]";
  const inactive = "text-[#318161] hover:text-[#1e4e3e]";

  return (
    <section className="flex justify-center w-full p-2.5">
      <Card className="flex items-center justify-center gap-8 p-4 bg-[var(--bg-light-alt)] rounded-2xl shadow-md">
        {tabs.map(({ label, icon: Icon, path }) => {
          const isActive = location.pathname === path;
          return (
            <Button
              key={label}
              variant="ghost"
              onClick={() => navigate(path)}
              className={`${baseBtn} ${isActive ? active : inactive}`}
            >
              <Icon className="w-6 h-6" />
              <span className="font-medium text-lg">{label}</span>
            </Button>
          );
        })}
      </Card>
    </section>
  );
}

export default ApplicationNavSection;
