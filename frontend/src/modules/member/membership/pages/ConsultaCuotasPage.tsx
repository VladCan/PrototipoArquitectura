// src/modules/user/membership/pages/ConsultaCuotasPage.tsx
import React from "react";
import MembershipInfoCard, { Member } from "../components/MembershipInfoCard";
import QuotasTable, { Quota } from "../components/QuotasTable";

export default function ConsultaCuotasPage() {
  // Datos hardcodeados
  const member: Member = {
    photoUrl: "/images/user.jpg",
    names: "María Fernanda",
    surnames: "González López",
    membershipCode: "M123456789",
    startDate: "1 de febrero del 2025",
    status: "Activa",
    balance: 2750,
    quotaAmount: 2500,
    lateFee: 250,
    nextQuota: { amount: 1250, date: "1 de mayo del 2025" },
  };

  const quotas: Quota[] = [
    { id: "1", period: "Abr-May", description: "Mensual", amount: 1250, lateFee: 0, issueDate: "01-04-2025", dueDate: "30-04-2025", status: "PENDIENTE" },
    { id: "2", period: "Mar-Abr", description: "Mensual", amount: 1250, lateFee: 250, issueDate: "01-03-2025", dueDate: "31-03-2025", status: "PENDIENTE" },
  ];

  return (
    <>
      <MembershipInfoCard/>
      <QuotasTable data={quotas} showActions />
    </>
  );
}
