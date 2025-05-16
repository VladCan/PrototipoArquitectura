// src/modules/employee/membership/components/RequestDetailForm.tsx
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FileText } from "lucide-react";

interface Recommendation {
  subCodeInserted: string;
  namesAndLastNamesInserted: string;
}

interface Partner {
  documentType: string;
  documentId: string;
  fullName: string;
  birthDate: string;
  email: string;
  phone: string;
  address: string;
  requestDate: string;
}

interface ApiDetail {
  applicationId: number;
  requestDate: string;
  applicant: {
    documentType: string;
    documentId: string;
    fullName: string;
    birthDate: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  jobInfo: string;
  recommendations: Recommendation[];
  partner?: Partner;
}

export default function RequestDetailForm({ requestId }: { requestId: number }) {
  const [data, setData] = useState<ApiDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("token");
      if (!token) {
        setError("No se encontró token");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(
          `/api/membership-applications/${requestId}/detail`,
          {
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`,
            },
          }
        );

        // 1) Lee la respuesta como texto crudo
        const text = await res.text();

        // 2) Sólo parsea si comienza con { o [
        if (!text.trim().startsWith("{") && !text.trim().startsWith("[")) {
          throw new Error("La respuesta no es JSON puro");
        }

        // 3) Finalmente parsea
        const json: ApiDetail = JSON.parse(text);
        setData(json);

      } catch (err: any) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [requestId]);


  if (loading) return <div>Cargando detalle…</div>;
  if (error) return <div className="text-red-600">Error: {error}</div>;
  if (!data) return null;

  return (
    <div className="space-y-8 text-[var(--text-dark)]">
      {/* 1) Información del Solicitante */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Información del Solicitante
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <Label>Tipo de documento</Label>
            <Select disabled value={data.applicant.documentType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="DNI">DNI</SelectItem>
                <SelectItem value="CE">Carné de extranjería</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Número de documento</Label>
            <Input readOnly value={data.applicant.documentId} />
          </div>
          <div>
            <Label>Fecha de nacimiento</Label>
            <Input
              readOnly
              type="date"
              value={data.applicant.birthDate}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          <div>
            <Label>Nombre completo</Label>
            <Input readOnly value={data.applicant.fullName} />
          </div>
        </div>
      </section>

      {/* 2) Información de Contacto */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Información de contacto
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <Label>Correo</Label>
            <Input readOnly type="email" value={data.contact.email} />
          </div>
          <div>
            <Label>Teléfono</Label>
            <Input readOnly value={data.contact.phone} />
          </div>
        </div>
        <div>
          <Label>Dirección</Label>
          <Input readOnly value={data.contact.address} />
        </div>
      </section>

      {/* 3) Información Laboral */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Información laboral
        </h3>
        <Input readOnly value={data.jobInfo} />
      </section>

      {/* 4) Referencias */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Referencias
        </h3>
        <div className="space-y-3">
          {data.recommendations.map((rec, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div>
                <Label>Sub-code #{idx + 1}</Label>
                <Input readOnly value={rec.subCodeInserted} />
              </div>
              <div>
                <Label>Nombres y apellidos #{idx + 1}</Label>
                <Input readOnly value={rec.namesAndLastNamesInserted} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5) Documentos Adjuntos (si tu API devolviera URLs) */}
      {/* 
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
      */}

      {/* 6) Información de Cónyuge */}
      {data.partner && (
        <section>
          <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
            Información de cónyuge
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <Label>Tipo documento</Label>
              <Select disabled value={data.partner.documentType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DNI">DNI</SelectItem>
                  <SelectItem value="CE">Carné de extranjería</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Número de documento</Label>
              <Input readOnly value={data.partner.documentId} />
            </div>
            <div>
              <Label>Fecha de nacimiento</Label>
              <Input
                readOnly
                type="date"
                value={data.partner.birthDate}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label>Nombre completo</Label>
              <Input readOnly value={data.partner.fullName} />
            </div>
            <div>
              <Label>Teléfono</Label>
              <Input readOnly value={data.partner.phone} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Correo</Label>
              <Input readOnly type="email" value={data.partner.email} />
            </div>
            <div>
              <Label>Dirección</Label>
              <Input readOnly value={data.partner.address} />
            </div>
          </div>
        </section>
      )}

      {/* 7) Metadatos de la Solicitud */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Información de la solicitud
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>ID de solicitud</Label>
            <Input readOnly value={String(data.applicationId)} />
          </div>
          <div>
            <Label>Fecha de solicitud</Label>
            <Input
              readOnly
              type="date"
              value={data.requestDate.split("T")[0]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
