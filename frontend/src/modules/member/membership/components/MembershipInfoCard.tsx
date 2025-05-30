// src/modules/user/membership/components/MembershipInfoCard.tsx
import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useUser } from "@/shared/context/UserContext";



// Shape que renderiza MembershipInfoCard
export interface Member {
    membershipId:   number;  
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

export default function MembershipInfoCard({
  data,
}: {
  data: Member;
}) {
  return (
    <Card className="bg-[var(--bg-light-alt)] rounded-2xl shadow-md my-6">
      <CardContent className="flex gap-8 p-6">
        <img
          src={data.photoUrl}
          alt={`${data.names} ${data.surnames}`}
          className="w-48 h-48 object-cover rounded-lg"
        />
        <div className="flex-1">
          <h2 className="text-3xl font-semibold mb-2">
            {data.names} {data.surnames}
          </h2>
          <p>Código de membresía: {data.membershipCode}</p>
          <p>
            Fecha de inicio: {data.startDate}. Estado: {data.status}
          </p>
          <div className="mt-4 space-y-1">
            <p>Saldo pendiente: S/. {data.balance}</p>
            <p>Monto por cuotas: S/. {data.quotaAmount}</p>
            <p>Monto por moras: S/. {data.lateFee}</p>
            <p>
              Próxima cuota: S/. {data.nextQuota.amount}, a partir del{" "}
              {data.nextQuota.date}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
