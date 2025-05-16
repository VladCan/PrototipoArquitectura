// src/pages/RegistrationPage.tsx
import { useState } from "react";
import { Input }     from "@/components/ui/input";
import { Button }    from "@/components/ui/button";
import { Label }     from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Textarea }  from "@/components/ui/textarea";

type FormState = {
  // Datos personales
  tipoDoc:    string;
  numDoc:     string;
  fechaNac:   string;
  nombres:    string;
  apellidos:  string;
  direccion:  string;
  trabajo:    string;
  // Contacto
  email:      string;
  telefono:   string;
  // Cónyuge (opcional)
  tipoDocC:   string;
  numDocC:    string;
  fechaNacC:  string;
  nombresC:   string;
  apellidosC: string;
  emailC:     string;
  telefonoC:  string;
  //Recomendados
  refId1:     string;
  refName1:     string;
  refId2:     string;
  refName2:     string;
  // Archivos
  dniFile:      File | null;
  comprobante:  File | null;
  cartaRec1:    File | null;
  cartaRec2:    File | null;
  // Términos
  termsAccepted: boolean;
};

export default function RegistrationPage() {
  const [form, setForm] = useState<FormState>({
    tipoDoc:    "DNI",
    numDoc:     "",
    fechaNac:   "",
    nombres:    "",
    apellidos:  "",
    direccion:  "",
    trabajo:    "",
    email:      "",
    telefono:   "",
    tipoDocC:   "DNI",
    numDocC:    "",
    fechaNacC:  "",
    nombresC:   "",
    apellidosC: "",
    emailC:     "",
    telefonoC:  "",
    refId1:     "",
    refName1:   "",
    refId2:     "",
    refName2:   "",
    dniFile:      null,
    comprobante:  null,
    cartaRec1:    null,
    cartaRec2:    null,
    termsAccepted: false,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, type, value, checked, files } = e.target as any;
    if (type === "file") {
      setForm(f => ({ ...f, [name]: files[0] || null }));
    } else if (type === "checkbox") {
      setForm(f => ({ ...f, [name]: checked }));
    } else {
      setForm(f => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.termsAccepted) return;

    // Empaquetamos en FormData para enviar archivos
    const data = new FormData();
    Object.entries(form).forEach(([key, val]) => {
      if (val instanceof File) {
        data.append(key, val);
      } else if (typeof val === "boolean") {
        data.append(key, val ? "1" : "0");
      } else {
        data.append(key, val as string);
      }
    });
    const token = localStorage.getItem('token')
    if (!token) {
      console.error("sin tokencito")
      setError('No se encontró el token')
      return
    }

    const userStr = localStorage.getItem('user')
    if (!userStr) {
      console.error("sin user")
      setError('No se encontró el user')
      return
    }

    // 1) Build the DTO payload
  const payload = {
    inclusion: {
      newMemberDocumentType: form.tipoDoc,
      newMemberDocumentId:   form.numDoc,
      newMemberName:         form.nombres,
      newMemberLastName:     form.apellidos,
      newMemberAddress:      form.direccion,
      newMemberEmail:        form.email,
      newMemberPhone:        form.telefono,
      newMemberBirthDate:    new Date(form.fechaNac),  // Zod will coerce
    },
    // Only include partnerInclusion if any partner field is non-empty
    ...(form.numDocC && {
      partnerInclusion: {
        newMemberDocumentType: form.tipoDocC,
        newMemberDocumentId:   form.numDocC,
        newMemberName:         form.nombresC,
        newMemberLastName:     form.apellidosC,
        newMemberAddress:      form.direccion,                   // if you collect address for partner
        newMemberEmail:        form.emailC,
        newMemberPhone:        form.telefonoC,
        newMemberBirthDate:    new Date(form.fechaNacC),
      },
    }),
    recommendation1: {
      subCodeInserted:           form.refId1 || '',
      namesAndLastNamesInserted: form.refName1 || '',
    },
    recommendation2: {
      subCodeInserted:           form.refId2 || '',
      namesAndLastNamesInserted: form.refName2 || '',
    },
    applicantJobInfo: form.trabajo,
  };

  // 2) Send JSON
  const response = await fetch("/api/membership-applications/newMemberApplication", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    console.error("Error creando la solicitud", await response.text());
  } else {
    console.log("Solicitud creada con éxito");
  }
    // console.log("Enviando formulario…");
  };

  return (
    <div className="min-h-screen bg-[var(--bg-dark)] py-12">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-2xl space-y-8 rounded-2xl bg-[var(--bg-light-alt)] p-8"
      >
        <h1 className="text-center text-3xl font-bold">Solicitud de membresía</h1>

        {/* Datos personales */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Datos personales</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="tipoDoc">Tipo de documento</Label>
              <Select
                name="tipoDoc"
                value={form.tipoDoc}
                onValueChange={v => setForm(f => ({ ...f, tipoDoc: v }))}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="DNI">DNI</SelectItem>
                  <SelectItem value="PASSPORT">Pasaporte</SelectItem>
                  <SelectItem value="CE">Carnet de Extranjería</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="numDoc">Número de documento</Label>
              <Input
                name="numDoc"
                value={form.numDoc}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="fechaNac">Fecha de nacimiento</Label>
              <Input
                type="date"
                name="fechaNac"
                value={form.fechaNac}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="nombres">Nombres</Label>
              <Input
                name="nombres"
                value={form.nombres}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="apellidos">Apellidos</Label>
              <Input
                name="apellidos"
                value={form.apellidos}
                onChange={handleChange}
              />
            </div>
            <div className="md:col-span-3">
              <Label htmlFor="direccion">Dirección</Label>
              <Input
                name="direccion"
                value={form.direccion}
                onChange={handleChange}
              />
            </div>
            <div className="md:col-span-3">
              <Label htmlFor="trabajo">Información de trabajo</Label>
              <Textarea
                name="trabajo"
                value={form.trabajo}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Información de contacto</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="telefono">Teléfono</Label>
              <Input
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        {/* Cónyuge (opcional) */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">
            Información de cónyuge <span className="text-sm">(opcional)</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="tipoDocC">Tipo de documento</Label>
              <Select
                name="tipoDocC"
                value={form.tipoDocC}
                onValueChange={v => setForm(f => ({ ...f, tipoDocC: v }))}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="DNI">DNI</SelectItem>
                  <SelectItem value="Pasaporte">Pasaporte</SelectItem>
                  <SelectItem value="CE">Carnet de Extranjería</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="numDocC">Número de documento</Label>
              <Input
                name="numDocC"
                value={form.numDocC}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="fechaNacC">Fecha de nacimiento</Label>
              <Input
                type="date"
                name="fechaNacC"
                value={form.fechaNacC}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="nombresC">Nombres</Label>
              <Input
                name="nombresC"
                value={form.nombresC}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="apellidosC">Apellidos</Label>
              <Input
                name="apellidosC"
                value={form.apellidosC}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="emailC">Correo electrónico</Label>
              <Input
                type="email"
                name="emailC"
                value={form.emailC}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="telefonoC">Teléfono</Label>
              <Input
                name="telefonoC"
                value={form.telefonoC}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

                {/* → Nueva sección: Socios que lo recomiendan ← */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Socios que lo recomiendan</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="refId1">ID de socio 1</Label>
              <Input
                name="refId1"
                value={form.refId1}
                onChange={handleChange}
              />
            </div>
            <div className="md:col-span-3">
              <Label htmlFor="refName1">Nombres y apellidos del socio 1</Label>
              <Input
                name="refName1"
                value={form.refName1}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="refId2">ID de socio 2</Label>
              <Input
                name="refId2"
                value={form.refId2}
                onChange={handleChange}
              />
            </div>
            <div className="md:col-span-3">
              <Label htmlFor="refName2">Nombres y apellidos del socio 2</Label>
              <Input
                name="refName2"
                value={form.refName2}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        {/* Documentos adjuntos */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Documentos adjuntos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="dniFile">DNI (PDF/JPG)</Label>
              <Input
                type="file"
                name="dniFile"
                accept=".pdf,image/*"
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="comprobante">Comprobante de domicilio</Label>
              <Input
                type="file"
                name="comprobante"
                accept=".pdf,image/*"
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="cartaRec1">Carta de recomendación 1</Label>
              <Input
                type="file"
                name="cartaRec1"
                accept=".pdf"
                onChange={handleChange}
              />
            </div>
            <div>
              <Label htmlFor="cartaRec2">
                Carta de recomendación 2 <span className="text-sm">(si aplica)</span>
              </Label>
              <Input
                type="file"
                name="cartaRec2"
                accept=".pdf"
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        {/* Términos y condiciones */}
        <div className="flex items-center space-x-2">
          <input
            id="terms"
            type="checkbox"
            name="termsAccepted"
            checked={form.termsAccepted}
            onChange={handleChange}
            className="h-4 w-4"
          />
          <Label htmlFor="terms" className="text-sm">
            Para continuar debes aceptar{" "}
            <a
              href="/terminos-y-condiciones"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              términos y condiciones
            </a>
          </Label>
        </div>

        {/* Botones */}
        <div className="flex justify-end gap-4">
          <Button variant="outline">Cancelar</Button>
          <Button type="submit" disabled={!form.termsAccepted}>
            Enviar solicitud
          </Button>
        </div>
      </form>
    </div>
  );
}
function setError(arg0: string) {
  throw new Error("Function not implemented.");
}

