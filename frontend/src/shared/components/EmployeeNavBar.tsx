import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ClipboardList,
  LayoutGrid,
  CalendarDays,
  Home,
  Users,
  Info,
} from "lucide-react";

export default function EmployeeNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const onAuthChanged = () => {
      const accountStr = localStorage.getItem("account");
      if (accountStr) {
        const account = JSON.parse(accountStr);
        setUserRole(account.role);
      } else {
        setUserRole(null);
      }
    };
    window.addEventListener("authChanged", onAuthChanged);
    onAuthChanged();
    return () => window.removeEventListener("authChanged", onAuthChanged);
  }, []);

  const isActive = (path: string) => location.pathname.startsWith(path);

  // Clase base para ambos botones
  const baseBtn = "flex items-center gap-2 h-auto p-0";

  // Clases para estados
  const activeBtn = "text-[#142e38] ";
  const inactiveBtn = "text-[var(--brand)] hover:text-[#1e4e3e]";

  if (!userRole) return null;

  return (
    <div className="flex justify-center">
      <Card className="flex flex-row flex-wrap items-center justify-center gap-4 px-6 py-3 bg-[#f3f0ea] rounded-2xl shadow-md max-w-full">

        {/* Botones según rol */}
        {userRole === "EVENTS" && (
          <>
            <Button
            variant="ghost"
            onClick={() => navigate("/employee/dashboard")}
            className={`${baseBtn} ${
              isActive("/employee/dashboard") ? activeBtn : inactiveBtn
            }`}
          >
            <ClipboardList className="w-5 h-5" />
            <span>Dashboard</span>
          </Button>
            <Button
              variant="ghost"
              onClick={() => navigate("/employee/events")}
              className={`${baseBtn} ${
                isActive("/employee/events") ? activeBtn : inactiveBtn
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
              <span>Eventos</span>
            </Button>
          </>
        )}

        {userRole === "SPORTS" && (
          <Button
            variant="ghost"
            onClick={() => navigate("/employee/reservas")}
            className={`${baseBtn} ${
              isActive("/employee/reservas") ? activeBtn : inactiveBtn
            }`}
          >
            <CalendarDays className="w-5 h-5" />
            <span>Reservas</span>
          </Button>
        )}

        {userRole === "ADMIN" && (
          <>
            <Button
              variant="ghost"
              onClick={() => navigate("/admin/")}
              className={`${baseBtn} ${
                isActive("/admin") ? activeBtn : inactiveBtn
              }`}
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </Button>

            <Button
              variant="ghost"
              onClick={() => navigate("/admin/accounts")}
              className={`${baseBtn} ${
                isActive("/admin/accounts") ? activeBtn : inactiveBtn
              }`}
            >
              <Users className="w-5 h-5" />
              <span>Gestión de Cuentas</span>
            </Button>

            <Button
              variant="ghost"
              onClick={() => navigate("/admin/config")}
              className={`${baseBtn} ${
                isActive("/admin/config") ? activeBtn : inactiveBtn
              }`}
            >
              <Info className="w-5 h-5" />
              <span>Configuración del Club</span>
            </Button>
          </>
        )}
      </Card>
    </div>
  );
}
