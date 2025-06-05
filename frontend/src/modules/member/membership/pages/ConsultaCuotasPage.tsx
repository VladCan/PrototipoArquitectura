// src/modules/user/membership/pages/ConsultaCuotasPage.tsx
import React, { useEffect, useState } from "react";
import MembershipInfoCard, { Member } from "../components/MembershipInfoCard";
import QuotasTable, { Quota } from "../components/QuotasTable";
import SuspendMembershipModal from "../components/SuspendMembershipModal";
import DisaffiliateMembershipModal from "../components/DisaffiliateMembershipModal";
import { Button } from "@/components/ui/button";
import { useUser } from "@/shared/context/UserContext";
import QuotaReceiptModal from "../components/QuotaReceiptModal";
import { format } from "date-fns";       // si usas date-fns, opcional
import es from "date-fns/locale/es";     // para meses en español

export default function ConsultaCuotasPage() {

  const { user } = useUser();
  const [memberData, setMemberData] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSuspend, setShowSuspend] = useState(false);
  const [showDisaffiliate, setShowDisaffiliate] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedQuota, setSelectedQuota] = useState<Quota | null>(null);
  const [quotas, setQuotas] = useState<Quota[]>([]);
  const [quotasLoading, setQuotasLoading] = useState(true);



  const handleAction = (q: Quota) => {
    setSelectedQuota(q);
    setModalOpen(true);
  };

  useEffect(() => {
    if (!user) return setLoading(false);

    (async () => {
      try {
        const res = await fetch(`${backendUrl}/api/members/membership-overview`, {
          method: "GET",
          credentials: "include",
        });
        const ov = await res.json();
        setMemberData({
          photoUrl: "/images/usuario-estatico.jpg",
          names:    user.name!,
          surnames: user.lastname!,
          membershipCode: ov.codeMembership,
          startDate: new Date(ov.startDate).toLocaleDateString("es-PE", {
            day: "numeric", month: "long", year: "numeric"
          }),
          status: ov.state,
          balance: ov.pendingDebt,
          quotaAmount: ov.feeDebt,
          lateFee: ov.moratoriumDebt,
          nextQuota: { amount: ov.othersDebt, date: "1 de mayo del 2025" },
          // Guardas el ID aparte:
          membershipId: ov.idMembership
        });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${backendUrl}/api/bill/fees`, {
          credentials: "include",
        });
        const raw: any[] = await res.json();

        const formatted: Quota[] = raw
          .filter((f) => parseFloat(f.finalAmount) > 0)      // ⚠️ ignora montos 0
          .map((f) => {
          const created = new Date(f.createdAt);
          const due     = new Date(f.dueDate);


          let status: Quota["status"];
          switch (f.status) {
            case "PAID":      status = "PAGADO";    break;
            case "PENDING":   status = "PENDIENTE"; break;
            case "OVERDUE":   status = "VENCIDO";   break;   // tratarás como pend-pagar
            case "CANCELLED": status = "ANULADO";   break;
            default:          status = "PENDIENTE";
          }

          return {
            id: f.id,
            description: f.description,
            amount:     parseFloat(f.finalAmount),
            issueDate:  format(created, "dd/MM/yyyy"),
            dueDate:    format(due,     "dd/MM/yyyy"),
            status,
          };
        });

        setQuotas(formatted);
      } catch (e) {
        console.error(e);
      } finally {
        setQuotasLoading(false);
      }
    })();
  }, [backendUrl]);

  if (loading) return <div>Cargando…</div>;
  if (!memberData) return <div>Error cargando la membresía</div>;

  return (
    <>
      <MembershipInfoCard data={memberData} />

      {/* tabla de cuotas */}
      <QuotasTable data={quotas} showActions onAction={handleAction} />

      <QuotaReceiptModal
        open={modalOpen}
        quota={selectedQuota}
        onClose={() => setModalOpen(false)}
      />

      {/* botones */}
      <div className="flex gap-8 my-6 justify-center">
        <Button onClick={() => setShowSuspend(true)}>SUSPENDER MEMBRESÍA</Button>
        <Button onClick={() => setShowDisaffiliate(true)}>ANULAR MEMBRESÍA</Button>
      </div>

      {/* modales: ahora recibes membershipData.membershipId */}
      <SuspendMembershipModal
        open={showSuspend}
        onClose={() => setShowSuspend(false)}
        membershipId={memberData.membershipId}
      />
      <DisaffiliateMembershipModal
        open={showDisaffiliate}
        onClose={() => setShowDisaffiliate(false)}
        membershipId={memberData.membershipId}
      />
    </>
  );
}
     

