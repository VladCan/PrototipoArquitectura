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

import { FileText } from "lucide-react";

interface Attachment {
  name: string;
  url: string;
}

interface SpouseInfo {
  tipoDoc: string;
  numDoc: string;
  fechaNac: string;
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  direccion: string;
}

interface RequestData {
  tipoDoc: string;
  numDoc: string;
  fechaNac: string;
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  direccion: string;
  empleoTipo: string;
  empleoCargo: string;
  empleoEmpresa: string;
  ref1Id: string;
  ref1Name: string;
  ref2Id: string;
  ref2Name: string;
  attachments: Attachment[];
  spouse?: SpouseInfo;
  solicitudId: string;
  solicitudFecha: string;
}

export default function RequestDetailForm({
  requestId,
}: {
  requestId: string;
}) {
  const [data, setData] = useState<RequestData | null>(null);

  useEffect(() => {
    fetch(`/api/requests/${requestId}`)
      .then((res) => res.json())
      .then(setData)
      .catch(console.error);
  }, [requestId]);

  if (!data) return <div>Cargando detalle…</div>;

  return (
    <div className="space-y-8 text-[var(--text-dark)]">
      {/* 1) Solicitante */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Información del Solicitante
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <Label>Tipo de documento</Label>
            <Select disabled value={data.tipoDoc}>
              <SelectTrigger>
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="DNI">DNI</SelectItem>
                <SelectItem value="Pasaporte">Pasaporte</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Número de documento</Label>
            <Input readOnly value={data.numDoc} />
          </div>
          <div>
            <Label>Fecha de nacimiento</Label>
            <Input readOnly value={data.fechaNac} type="date" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Nombres</Label>
            <Input readOnly value={data.nombres} />
          </div>
          <div>
            <Label>Apellidos</Label>
            <Input readOnly value={data.apellidos} />
          </div>
        </div>
      </section>

      {/* 2) Contacto */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Información de contacto
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <Label>Correo</Label>
            <Input readOnly type="email" value={data.correo} />
          </div>
          <div>
            <Label>Teléfono</Label>
            <Input readOnly value={data.telefono} />
          </div>
        </div>
        <div>
          <Label>Dirección</Label>
          <Input readOnly value={data.direccion} />
        </div>
      </section>

      {/* 3) Laboral */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Información laboral
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input readOnly value={data.empleoTipo} placeholder="Tipo" />
          <Input readOnly value={data.empleoCargo} placeholder="Cargo" />
          <Input readOnly value={data.empleoEmpresa} placeholder="Empresa" />
        </div>
      </section>

      {/* 4) Referencias */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Referencias
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label>ID socio 1</Label>
            <Input readOnly value={data.ref1Id} />
          </div>
          <div className="md:col-span-3">
            <Label>Nombre socio 1</Label>
            <Input readOnly value={data.ref1Name} />
          </div>
          <div>
            <Label>ID socio 2</Label>
            <Input readOnly value={data.ref2Id} />
          </div>
          <div className="md:col-span-3">
            <Label>Nombre socio 2</Label>
            <Input readOnly value={data.ref2Name} />
          </div>
        </div>
      </section>

      {/* 5) Adjuntos */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Documentos Adjuntos
        </h3>
        <ul className="space-y-2">
          {data.attachments.map((att) => (
            <li key={att.url} className="flex items-center gap-2 hover:underline">
              <FileText className="h-5 w-5" />
              <a href={att.url} target="_blank" rel="noreferrer">
                {att.name}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 6) Cónyuge */}
      {data.spouse && (
        <section>
          <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
            Información de cónyuge (si hay)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <Label>Tipo de documento</Label>
              <Select disabled value={data.spouse.tipoDoc}>
                <SelectTrigger>
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DNI">DNI</SelectItem>
                  <SelectItem value="Pasaporte">Pasaporte</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Número de documento</Label>
              <Input readOnly value={data.spouse.numDoc} />
            </div>
            <div>
              <Label>Fecha de nacimiento</Label>
              <Input readOnly value={data.spouse.fechaNac} type="date" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label>Nombres</Label>
              <Input readOnly value={data.spouse.nombres} />
            </div>
            <div>
              <Label>Apellidos</Label>
              <Input readOnly value={data.spouse.apellidos} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label>Correo</Label>
              <Input readOnly type="email" value={data.spouse.correo} />
            </div>
            <div>
              <Label>Teléfono</Label>
              <Input readOnly value={data.spouse.telefono} />
            </div>
          </div>
          <div>
            <Label>Dirección</Label>
            <Input readOnly value={data.spouse.direccion} />
          </div>
        </section>
      )}

      {/* 7) Datos de la Solicitud */}
      <section>
        <h3 className="text-lg font-semibold mb-4 text-[var(--brand-dark)]">
          Información de la solicitud
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>ID de solicitud</Label>
            <Input readOnly value={data.solicitudId} />
          </div>
          <div>
            <Label>Fecha de solicitud</Label>
            <Input readOnly value={data.solicitudFecha} type="date" />
          </div>
        </div>
      </section>
    </div>
  );
}
