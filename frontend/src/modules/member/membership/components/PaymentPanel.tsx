// src/modules/user/membership/components/PaymentPanel.tsx
import React from "react";
import { Button } from "@/components/ui/button";
import { Quota } from "./QuotasTable";

interface PaymentPanelProps {
  selected: Quota[];
  onPay: () => void;
}

export default function PaymentPanel({ selected, onPay }: PaymentPanelProps) {
  const totalQuota = selected.reduce((sum, q) => sum + q.amount, 0);
  const totalLate = selected.reduce((sum, q) => sum + q.lateFee, 0);

  return (
    <div className="dark:bg-[var(--bg-dark)] rounded-2xl bg-white shadow-md p-6 flex items-center justify-between my-6">
      <div className="flex-1">
        <p>{selected.length} cuotas seleccionadas</p>
        <p>Total por cuotas: S/. {totalQuota}</p>
        <p>Total por moras: S/. {totalLate}</p>
      </div>
      <Button onClick={onPay} className="px-6 py-2 button4-custom text-[var(--text-light)]">
        PAGAR
      </Button>
    </div>
  );
}