// src/modules/employee/membership/components/RequestDetailForm.tsx
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FileText } from "lucide-react";

interface Attachment { name: string; url: string; }
interface SpouseInfo { /* igual que antes */ }
interface RequestData { // ALTERE ESTO
  attachments: any;
}

export default function RequestDetailForm({ requestId }: { requestId: string }) {
  const [data, setData] = useState<RequestData|null>(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/api/requests/${requestId}`)
      .then(r => r.json())
      .then(setData)
      .catch(console.error);
  }, [requestId]);

  if (!data) return <div>Cargando detalle…</div>;

  return (
    <div className="space-y-8 text-[var(--text-dark)]">
      {/* 1) Información del Solicitante */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Información del Solicitante
        </h3>
        {/* grid inputs… */}
      </section>

      {/* 2) Información de contacto */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Información de contacto
        </h3>
        {/* grid inputs… */}
      </section>

      {/* 3) Información laboral */}
      <section>{/* … */}</section>

      {/* 4) Referencias */}
      <section>{/* … */}</section>

      {/* 5) Documentos adjuntos */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Documentos Adjuntos
        </h3>
        <ul className="space-y-2">
          {data.attachments.map(att => (
            <li key={att.url} className="flex items-center gap-2 hover:underline">
              <FileText className="h-5 w-5" />
              <a href={att.url} target="_blank" rel="noreferrer">{att.name}</a>
            </li>
          ))}
        </ul>
      </section>

      {/* 6) Cónyuge (si existe), ELIMINE EL DATA.SPOUSE*/}
      {false && <section>{/* … */}</section>} 

      {/* 7) Información de la solicitud */}
      <section>{/* … */}</section>
    </div>
  );
}
