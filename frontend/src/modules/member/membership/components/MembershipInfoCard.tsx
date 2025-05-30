// src/modules/user/membership/components/MembershipInfoCard.tsx
import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useUser } from "@/shared/context/UserContext";

// Tipo de respuesta de backend para overview
interface MembershipOverview {
  codeMembership: string;
  startDate:      string;   // ISO
  state:          string;
  pendingDebt:    number;
  feeDebt:        number;
  moratoriumDebt: number;
  othersDebt:     number;
}

// Shape que renderiza MembershipInfoCard
export interface Member {
  photoUrl:       string;
  names:          string;
  surnames:       string;
  membershipCode: string;
  startDate:      string;
  status:         string;
  balance:        number;
  quotaAmount:    number;
  lateFee:        number;
  nextQuota:      { amount: number; date: string };
}

export default function MembershipInfoCard() {
  const { user } = useUser();
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    async function fetchOverview() {
      try {
        // Usa la URL completa con backendUrl
        const res = await fetch(
          `${backendUrl}/api/members/membership-overview`,
          { method: "GET", credentials: "include" }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const ov: MembershipOverview = await res.json();

        const m: Member = {
          photoUrl:       "/images/usuario-estatico.jpg",
          names:          user?.name || "",
          surnames:       user?.lastname  || "",
          membershipCode: ov.codeMembership,
          startDate:      new Date(ov.startDate).toLocaleDateString("es-PE", {
                             day: "numeric",
                             month: "long",
                             year: "numeric",
                           }),
          status:         ov.state,
          balance:        ov.pendingDebt,
          quotaAmount:    ov.feeDebt,
          lateFee:        ov.moratoriumDebt,
          nextQuota:      { amount: ov.othersDebt, date: "1 de mayo del 2025" },
        };

        setMember(m);
      } catch (err) {
        console.error("Error al cargar overview:", err);
        setMember(null);
      } finally {
        setLoading(false);
      }
    }

    fetchOverview();
  }, [user, backendUrl]);

  if (loading) return <div>Cargando datos de membresía…</div>;
  if (!member) return <div>Error al cargar la membresía.</div>;

  return (
    <Card className="bg-[var(--bg-light-alt)] rounded-2xl shadow-md my-6">
      <CardContent className="flex gap-8 p-6">
        <img
          src={member.photoUrl}
          alt={`${member.names} ${member.surnames}`}
          className="w-48 h-48 object-cover rounded-lg"
        />
        <div className="flex-1">
          <h2 className="text-3xl font-semibold mb-2">
            {member.names} {member.surnames}
          </h2>
          <p>Código de membresía: {member.membershipCode}</p>
          <p>Inició: {member.startDate}. Estado: {member.status}</p>
          <div className="mt-4 space-y-1">
            <p>Saldo pendiente: S/. {member.balance}</p>
            <p>Monto por cuotas: S/. {member.quotaAmount}</p>
            <p>Monto por moras: S/. {member.lateFee}</p>
            <p>Próxima cuota: S/. {member.nextQuota.amount}, a partir del {member.nextQuota.date}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
