// src/modules/user/membership/pages/ConsultaCuotasPage.tsx
import React, { useEffect, useState } from "react";
import MembershipInfoCard, { Member } from "../components/MembershipInfoCard";
import QuotasTable, { Quota } from "../components/QuotasTable";
import SuspendMembershipModal from "../components/SuspendMembershipModal";
import DisaffiliateMembershipModal from "../components/DisaffiliateMembershipModal";
import { Button } from "@/components/ui/button";
import { useUser } from "@/shared/context/UserContext";

export default function ConsultaCuotasPage() {

  const quotas: Quota[] = [
    { id: "1", period: "Abr-May", description: "Mensual", amount: 1250, lateFee: 0, issueDate: "01-04-2025", dueDate: "30-04-2025", status: "PENDIENTE" },
    { id: "2", period: "Mar-Abr", description: "Mensual", amount: 1250, lateFee: 250, issueDate: "01-03-2025", dueDate: "31-03-2025", status: "PENDIENTE" },
  ];

    const { user } = useUser();
    const [memberData, setMemberData] = useState<Member | null>(null);
    const [loading, setLoading] = useState(true);
    const [showSuspend, setShowSuspend] = useState(false);
    const [showDisaffiliate, setShowDisaffiliate] = useState(false);
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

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
          names:    user.firstName!,
          surnames: user.lastName!,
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

  if (loading) return <div>Cargando…</div>;
  if (!memberData) return <div>Error cargando la membresía</div>;

  return (
    <>
      <MembershipInfoCard data={memberData} />

      {/* tabla de cuotas */}
      <QuotasTable data={quotas} showActions />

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
     

