import { Button } from "@/components/ui/button";
import { useLocation, useNavigate } from "react-router-dom";

export default function MembershipTabs() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isRequests = pathname.startsWith("/employee/membership/requests");
  const isFamilies = pathname.startsWith("/employee/membership/families");

  const base = "flex items-center h-auto p-0";
  const active = "text-[#142e38] border-b-2 border-[#318161]";
  const inactive = "text-[#318161] hover:text-[#1e4e3e]";

  return (
    <section className="flex gap-8 p-2.5">
      <Button variant="ghost" onClick={() => navigate("/employee/membership/requests")}
        className={`${base} ${isRequests ? active : inactive}`}>
        Solicitudes de membresía
      </Button>
      <Button variant="ghost" onClick={() => navigate("/employee/membership/families")}
        className={`${base} ${isFamilies ? active : inactive}`}>
        Gestión de Familiares
      </Button>
    </section>
  );
}
