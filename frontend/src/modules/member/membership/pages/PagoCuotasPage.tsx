// src/modules/user/membership/pages/PagoCuotasPage.tsx
import React, { useState } from "react";
import PaymentPanel from "../components/PaymentPanel";
import QuotasTable, { Quota } from "../components/QuotasTable";
import { toast } from "sonner";

export default function PagoCuotasPage() {
  // Datos hardcodeados de cuotas pendientes
  const allQuotas: Quota[] = [
    { id: "1", period: "Abr-May", description: "Mensual", amount: 1250, lateFee: 0, issueDate: "01-04-2025", dueDate: "30-04-2025", status: "PENDIENTE" },
    { id: "2", period: "Mar-Abr", description: "Mensual", amount: 1250, lateFee: 250, issueDate: "01-03-2025", dueDate: "31-03-2025", status: "PENDIENTE" },
  ];

  const [quotas] = useState<Quota[]>(allQuotas);
  const [selected, setSelected] = useState<Quota[]>([]);

  const handlePay = () => {
    // aquí lógica simulada
    toast.success(`Pagando ${selected.length} cuotas`);
    setSelected([]);
  };

  return (
    <>
      <PaymentPanel selected={selected} onPay={handlePay} />
      <QuotasTable data={quotas} selectable onSelectionChange={setSelected} />
    </>
  );
}