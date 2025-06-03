// src/pages/RegistrationPage.tsx
import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';

interface FormState {
  // Datos personales
  docType: 'DNI' | 'PASSPORT' | 'CE';
  docNumber: string;
  birthDate: string;
  names: string;
  surnames: string;
  address: string;
  workInfo: string;
  // Contacto
  contactEmail: string;
  contactPhone: string;
  // Cónyuge opcional
  spouseDocType: 'DNI' | 'PASSPORT' | 'CE';
  spouseDocNumber: string;
  spouseBirthDate: string;
  spouseNames: string;
  spouseSurnames: string;
  spouseEmail: string;
  spousePhone: string;
  spouseDniFile: File | null;
  spouseMarriageActFile: File | null;
  spouseUsername: string;
  spousePassword: string;
  // Socios
  sponsor1Id: string;
  sponsor1Name: string;
  sponsor2Id: string;
  sponsor2Name: string;
  // Documentos solicitados
  dniFile: File | null;
  rec1File: File | null;
  paymentFile: File | null;
  rec2File: File | null;
  // Términos
  acceptTerms: boolean;
}

const RegistrationPage: React.FC = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>({
    docType: 'DNI',
    docNumber: '',
    birthDate: '',
    names: '',
    surnames: '',
    address: '',
    workInfo: '',
    contactEmail: '',
    contactPhone: '',
    spouseDocType: 'DNI',
    spouseDocNumber: '',
    spouseBirthDate: '',
    spouseNames: '',
    spouseSurnames: '',
    spouseEmail: '',
    spousePhone: '',
    spouseDniFile: null,
    spouseMarriageActFile: null,
    spouseUsername: '',
    spousePassword: '',
    sponsor1Id: '',
    sponsor1Name: '',
    sponsor2Id: '',
    sponsor2Name: '',
    dniFile: null,
    rec1File: null,
    paymentFile: null,
    rec2File: null,
    acceptTerms: false,
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(false);

  /* bloqueo si ya existe una solicitud */
  const [checkingExists, setCheckingExists] = useState(true);   // mientras consulto
  const [alreadyApplied, setAlreadyApplied] = useState(false);  // respuesta final

    useEffect(() => {
    const checkApplicationExists = async () => {
      try {
        const res = await fetch(
          `${backendUrl}/api/membership-applications/exists`,
          { method: 'GET', credentials: 'include' }
        );

        if (res.ok) {
          const raw = await res.json();           // puede ser boolean o { exists: boolean }
          const exists =
            typeof raw === 'boolean' ? raw : !!raw.exists;

          if (exists) {
            setAlreadyApplied(true);
            alert(
              'Ya tienes una solicitud de membresía activa o pendiente. Serás redirigido al inicio.'
            );
            setTimeout(() => navigate('/'), 3000);
          }
        } else {
          // si el endpoint falla sigo permitiendo registrar
          console.error('No pude verificar existencia de solicitud');
        }
      } catch (err) {
        console.error('Error de red al verificar solicitud', err);
      } finally {
        setCheckingExists(false);
      }
    };

    checkApplicationExists();
  }, [backendUrl, navigate]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'file') return;
    if (type === 'checkbox') {
      setForm({ ...form, [name]: (e.target as HTMLInputElement).checked });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    setForm({ ...form, [name]: files?.[0] ?? null });
  };

  const isSpouseFilled = () => {
    return [
      form.spouseDocNumber,
      form.spouseBirthDate,
      form.spouseNames,
      form.spouseSurnames,
      form.spouseEmail,
      form.spousePhone,
    ].some((val) => val.trim() !== '');
  };

  const validate = () => {
    const errs: string[] = [];
    // Campos obligatorios principales
    if (!form.docNumber) errs.push('Número de documento es obligatorio.');
    if (!form.birthDate) errs.push('Fecha de nacimiento es obligatoria.');
    if (!form.names) errs.push('Nombres son obligatorios.');
    if (!form.surnames) errs.push('Apellidos son obligatorios.');
    if (!form.address) errs.push('Dirección es obligatoria.');
    if (!form.workInfo) errs.push('Información de trabajo es obligatoria.');
    if (!form.contactEmail) errs.push('Correo de contacto es obligatorio.');
    if (!form.contactPhone) errs.push('Teléfono de contacto es obligatorio.');
    if (!form.sponsor1Id) errs.push('ID de socio 1 es obligatorio.');
    if (!form.sponsor1Name) errs.push('Nombre del socio 1 es obligatorio.');
    if (!form.sponsor2Id) errs.push('ID de socio 2 es obligatorio.');
    if (!form.sponsor2Name) errs.push('Nombre del socio 2 es obligatorio.');
    if (!form.dniFile) errs.push('Documento DNI es obligatorio.');
    if (!form.rec1File) errs.push('Carta de recomendación 1 es obligatoria.');
    if (!form.paymentFile) errs.push('Boleta de pago es obligatoria.');
    if (!form.rec2File) errs.push('Carta de recomendación 2 es obligatoria.');
    if (!form.acceptTerms)
      errs.push('Debe aceptar términos y condiciones para continuar.');

    // Validación de cónyuge si completado
    if (isSpouseFilled()) {
      if (!form.spouseDocNumber)
        errs.push('Número de documento del cónyuge es obligatorio.');
      if (!form.spouseBirthDate)
        errs.push('Fecha de nacimiento del cónyuge es obligatoria.');
      if (!form.spouseNames)
        errs.push('Nombres del cónyuge son obligatorios.');
      if (!form.spouseSurnames)
        errs.push('Apellidos del cónyuge son obligatorios.');
      if (!form.spouseEmail) errs.push('Correo del cónyuge es obligatorio.');
      if (!form.spousePhone) errs.push('Teléfono del cónyuge es obligatorio.');
      if (!form.spouseDniFile) errs.push('DNI del cónyuge debe subirse.');
      if (!form.spouseMarriageActFile)
        errs.push('Acta de matrimonio debe subirse.');
      if (!form.spouseUsername)
        errs.push('Usuario del cónyuge es obligatorio.');
      if (!form.spousePassword)
        errs.push('Contraseña del cónyuge es obligatoria.');
    }
    
    console.log("me cago en to")
    return errs;
  };

const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  if (alreadyApplied || checkingExists) return;
  // 1) Validación
  const validationErrors = validate();
  if (validationErrors.length) {
    setErrors(validationErrors);    // aquí muestras los errores de validación
    return;
  }
  setErrors([]);                   // limpia errores antes de llamar al endpoint

  // 2) Prepara el payload
  const payload = {
    inclusion: {
      newMemberDocumentType: form.docType,
      newMemberDocumentId: form.docNumber,
      newMemberName: form.names,
      newMemberLastName: form.surnames,
      newMemberAddress: form.address,
      newMemberEmail: form.contactEmail,
      newMemberPhone: form.contactPhone,
      newMemberBirthDate: form.birthDate,
    },
    partnerInclusion: isSpouseFilled()
      ? {
          newMemberDocumentType: form.spouseDocType,
          newMemberDocumentId: form.spouseDocNumber,
          newMemberName: form.spouseNames,
          newMemberLastName: form.spouseSurnames,
          newMemberAddress: form.address,
          newMemberEmail: form.spouseEmail,
          newMemberPhone: form.spousePhone,
          newMemberBirthDate: form.spouseBirthDate,
        }
      : null,
    partnerUsername: form.spouseUsername,
    partnerPassword: form.spousePassword,
    recommendation1: {
      subCodeInserted: form.sponsor1Id,
      namesAndLastNamesInserted: form.sponsor1Name,
    },
    recommendation2: {
      subCodeInserted: form.sponsor2Id,
      namesAndLastNamesInserted: form.sponsor2Name,
    },
    applicantJobInfo: form.workInfo,
  };

  console.log('Payload que enviaré →', JSON.stringify(payload, null, 2));
  try {
    // 3) Llamada al API con fetch
    const response = await fetch(
      `${backendUrl}/api/membership-applications/newMemberApplication`,
      {
        method: 'POST',
        credentials: 'include',
        body: JSON.stringify(payload), 
      }
    );

    console.log("a ver_", response);
    if (!response.ok) {
      // ——— Si viene 4xx/5xx, leo primero como texto ———
      let errorText = await response.text();
      // intento parsear JSON si acaso
      try {
        const errJson = JSON.parse(errorText);
        errorText = errJson.message || JSON.stringify(errJson);
      } catch {
        // si no es JSON, lo dejo tal cual (HTML o plain text)
      }
      setErrors([ errorText || `Error ${response.status}` ]);
      return;
    }

    // 4) Si todo salió OK, muestras el modal
    setShowModal(true);
  } catch (networkError: any) {
    // Errores de red (no llega al servidor, timeouts, etc.)
    setErrors([ networkError.message || 'Error de red' ]);
  }
};

  const onModalOk = () => {
    setShowModal(false);
    navigate('/');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="space-y-6 p-6 bg-white rounded-lg shadow"
      >
        {/* Datos personales */}
        <section>
          <h3 className="text-lg font-semibold mb-4">Datos personales</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block mb-1">Tipo de documento</label>
              <Select
                name="docType"
                value={form.docType}
                onValueChange={(value) =>
                  setForm({ ...form, docType: value as FormState['docType'] })
                }
              >
                <SelectTrigger className="w-full border rounded px-2 py-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DNI">DNI</SelectItem>
                  <SelectItem value="PASSPORT">Pasaporte</SelectItem>
                  <SelectItem value="CE">Carnet de Extranjería</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block mb-1">Número de documento</label>
              <Input
                name="docNumber"
                value={form.docNumber}
                onChange={handleChange}
                placeholder="15926814"
              />
            </div>
            <div>
              <label className="block mb-1">Fecha de nacimiento</label>
              <Input
                type="date"
                name="birthDate"
                value={form.birthDate}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block mb-1">Nombres</label>
              <Input
                name="names"
                value={form.names}
                onChange={handleChange}
                placeholder="Fernando Mario"
              />
            </div>
            <div>
              <label className="block mb-1">Apellidos</label>
              <Input
                name="surnames"
                value={form.surnames}
                onChange={handleChange}
                placeholder="Rodriguez Velasco"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block mb-1">Dirección</label>
            <Input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Av. Las Palmas 360, San Juan de Lurigancho"
            />
          </div>
          <div className="mt-4">
            <label className="block mb-1">Información de trabajo</label>
            <textarea
              name="workInfo"
              value={form.workInfo}
              onChange={handleChange}
              rows={3}
              className="w-full border rounded px-2 py-1"
              placeholder="Indique su lugar de trabajo..."
            />
          </div>
        </section>

        {/* Información de contacto */}
        <section>
          <h3 className="text-lg font-semibold mb-4">
            Información de contacto
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">Correo de contacto</label>
              <Input
                type="email"
                name="contactEmail"
                value={form.contactEmail}
                onChange={handleChange}
                placeholder="example@gmail.com"
              />
            </div>
            <div>
              <label className="block mb-1">Teléfono de contacto</label>
              <Input
                type="tel"
                name="contactPhone"
                value={form.contactPhone}
                onChange={handleChange}
                placeholder="+51 962 852 124"
              />
            </div>
          </div>
        </section>

        {/* Cónyuge opcional */}
        <section>
          <h3 className="text-lg font-semibold mb-4">
            Información de cónyuge (opcional)
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block mb-1">Tipo de documento</label>
              <Select
                name="spouseDocType"
                value={form.spouseDocType}
                onValueChange={(value) =>
                  setForm({
                    ...form,
                    spouseDocType: value as FormState['spouseDocType'],
                  })
                }
              >
                <SelectTrigger className="w-full border rounded px-2 py-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DNI">DNI</SelectItem>
                  <SelectItem value="PASSPORT">Pasaporte</SelectItem>
                  <SelectItem value="CE">Carnet de Extranjería</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block mb-1">Número de documento</label>
              <Input
                name="spouseDocNumber"
                value={form.spouseDocNumber}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1">Fecha de nacimiento</label>
              <Input
                type="date"
                name="spouseBirthDate"
                value={form.spouseBirthDate}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block mb-1">Nombres</label>
              <Input
                name="spouseNames"
                value={form.spouseNames}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1">Apellidos</label>
              <Input
                name="spouseSurnames"
                value={form.spouseSurnames}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block mb-1">Correo de contacto</label>
              <Input
                type="email"
                name="spouseEmail"
                value={form.spouseEmail}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1">Teléfono de contacto</label>
              <Input
                type="tel"
                name="spousePhone"
                value={form.spousePhone}
                onChange={handleChange}
              />
            </div>
          </div>
          {isSpouseFilled() && (
            <>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block mb-1">Usuario del cónyuge</label>
                  <Input
                    name="spouseUsername"
                    value={form.spouseUsername}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block mb-1">Contraseña del cónyuge</label>
                  <Input
                    type="password"
                    name="spousePassword"
                    value={form.spousePassword}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block mb-1">DNI (documento cónyuge)</label>
                  <Input
                    type="file"
                    name="spouseDniFile"
                    onChange={handleFileChange}
                  />
                </div>
                <div>
                  <label className="block mb-1">Acta de matrimonio</label>
                  <Input
                    type="file"
                    name="spouseMarriageActFile"
                    onChange={handleFileChange}
                  />
                </div>
              </div>
            </>
          )}
        </section>

        {/* Socios recomendantes */}
        <section>
          <h3 className="text-lg font-semibold mb-4">
            Socios que lo recomiendan
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">ID de socio 1</label>
              <Input
                name="sponsor1Id"
                value={form.sponsor1Id}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1">
                Nombres y apellidos del socio 1
              </label>
              <Input
                name="sponsor1Name"
                value={form.sponsor1Name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1">ID de socio 2</label>
              <Input
                name="sponsor2Id"
                value={form.sponsor2Id}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1">
                Nombres y apellidos del socio 2
              </label>
              <Input
                name="sponsor2Name"
                value={form.sponsor2Name}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        {/* Documentos solicitados */}
        <section>
          <h3 className="text-lg font-semibold mb-4">
            Documentos solicitados
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">DNI</label>
              <Input type="file" name="dniFile" onChange={handleFileChange} />
            </div>
            <div>
              <label className="block mb-1">
                Carta de recomendación 1
              </label>
              <Input type="file" name="rec1File" onChange={handleFileChange} />
            </div>
            <div>
              <label className="block mb-1">Boleta de pago</label>
              <Input
                type="file"
                name="paymentFile"
                onChange={handleFileChange}
              />
            </div>
            <div>
              <label className="block mb-1">
                Carta de recomendación 2
              </label>
              <Input type="file" name="rec2File" onChange={handleFileChange} />
            </div>
          </div>
        </section>

        {/* Términos y condiciones */}
        <section className="flex items-center">
          <Checkbox
            id="acceptTerms"
            name="acceptTerms"
            checked={form.acceptTerms}
            onCheckedChange={(checked) =>
              setForm({ ...form, acceptTerms: !!checked })
            }
          />
          <label htmlFor="acceptTerms" className="ml-2">
            Para continuar debes aceptar{' '}
            <a href="/terms" className="text-blue-600 underline">
              términos y condiciones
            </a>
          </label>
        </section>

        <Button
          type="submit"
          className="w-full"
          disabled={alreadyApplied || checkingExists}
        >
          {checkingExists
            ? 'Verificando…'
            : alreadyApplied
            ? 'Solicitud existente'
            : 'Enviar solicitud'}
        </Button>

        {/* Mostrar errores justo debajo del botón */}
        {errors.length > 0 && (
          <div className="bg-red-100 text-red-800 p-4 rounded mt-4">
            <ul className="list-disc list-inside">
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}
      </form>

      

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¡Solicitud enviada!</DialogTitle>
          </DialogHeader>
          <p className="mt-2">
            Pronto recibirás una respuesta sobre tu solicitud al correo de
            contacto que indicaste.
          </p>
          <DialogFooter>
            <Button onClick={() => navigate('/')}>Ok</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RegistrationPage;
