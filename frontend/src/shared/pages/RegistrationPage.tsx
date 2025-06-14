// src/pages/RegistrationPage.tsx
import React, {
  useState,
  useEffect,
  useCallback,
  ChangeEvent,
  FormEvent,
} from 'react';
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

/* ──────────────── TIPOS ──────────────── */
interface MemberType { id: number; name: string; }

interface DocumentFormat {
  id: number;
  name: string;
  description: string;
  isForInclusion: boolean;
  memberTypeForDocument: number;
}

interface FormState {
  /* datos personales */
  docType: 'DNI' | 'PASSPORT' | 'CE';
  docNumber: string;
  birthDate: string;
  names: string;
  surnames: string;
  address: string;
  workInfo: string;

  /* contacto */
  contactEmail: string;
  contactPhone: string;

  /* cónyuge (opcional) */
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

  /* socios */
  sponsor1Id: string;
  sponsor1Name: string;
  sponsor2Id: string;
  sponsor2Name: string;

  /* términos */
  acceptTerms: boolean;
}

const uploadSingleFile = async (file: File, backendUrl: string): Promise<string | null> => {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const res = await fetch(`${backendUrl}/files/upload`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    if (!res.ok) throw new Error('Error al subir archivo');
    const result = await res.json();
    return result.fileName;
  } catch (err) {
    console.error('Falló la subida:', err);
    return null;
  }
};

const deleteUploadedFile = async (fileName: string, backendUrl: string): Promise<boolean> => {
  try {
    const res = await fetch(`${backendUrl}/files/delete/${fileName}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (!res.ok) throw new Error('No se pudo eliminar');
    return true;
  } catch (err) {
    console.error('Error al eliminar archivo:', err);
    return false;
  }
};


const RegistrationPage: React.FC = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  /* ---------- formulario ---------- */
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
    acceptTerms: false,
  });

  /* ---------- IDs dinámicos de member-type ---------- */
  const [memberTypeIds, setMemberTypeIds] = useState<{ titular?: number; cony?: number }>({});

  /* ---------- formatos ---------- */
  const [titularFormats, setTitularFormats] = useState<DocumentFormat[]>([]);
  const [spouseFormats, setSpouseFormats] = useState<DocumentFormat[]>([]);
  const [dynamicFiles, setDynamicFiles] = useState<Record<number, File | null>>({});
  const [uploadedFileNames, setUploadedFileNames] = useState<Record<number, string>>({});


  /* ---------- UI ---------- */
  const [errors, setErrors] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [checkingExists, setCheckingExists] = useState(true);
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  /* ═════════════════ OBTENER MEMBER-TYPES ═════════════════ */
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${backendUrl}/api/member-types`, { credentials: 'include' });
        if (!res.ok) return;
        const list: MemberType[] = await res.json();

        const titular = list.find(m => m.name.toUpperCase().includes('TITULAR'));
        const cony    = list.find(m => m.name.toUpperCase().includes('CÓNYUG') || m.name.toUpperCase().includes('CONYUG'));

        setMemberTypeIds({ titular: titular?.id, cony: cony?.id });
      } catch (err) {
        console.error('Error obteniendo member-types', err);
      }
    })();
  }, [backendUrl]);

  /* ═════════════════ FORMATOS TITULAR ═════════════════ */
  useEffect(() => {
    if (!memberTypeIds.titular) return;
    (async () => {
      try {
        const r = await fetch(
          `${backendUrl}/api/member-types/${memberTypeIds.titular}/document-formats`,
          { credentials: 'include' }
        );
        if (r.ok) setTitularFormats(await r.json());
      } catch (e) { console.error('No se cargaron formatos titular', e); }
    })();
  }, [backendUrl, memberTypeIds.titular]);

  /* ═════════════════ FORMATOS CÓNYUGE ═════════════════ */
  const isSpouseFilled = useCallback(() => (
    [form.spouseDocNumber, form.spouseBirthDate, form.spouseNames,
     form.spouseSurnames, form.spouseEmail, form.spousePhone]
      .some(v => v.trim() !== '')
  ), [form]);

  useEffect(() => {
    if (!memberTypeIds.cony) return;
    if (!isSpouseFilled()) { setSpouseFormats([]); return; }

    (async () => {
      try {
        const r = await fetch(
          `${backendUrl}/api/member-types/${memberTypeIds.cony}/document-formats`,
          { credentials: 'include' }
        );
        if (r.ok) setSpouseFormats(await r.json());
      } catch (e) { console.error('No se cargaron formatos cónyuge', e); }
    })();
  }, [backendUrl, memberTypeIds.cony, isSpouseFilled]);

  /* ═════════════════ VERIFICAR SOLICITUD EXISTENTE ═════════════════ */
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${backendUrl}/api/membership-applications/exists`,
          { credentials: 'include' });
        if (res.ok) {
          const raw = await res.json();
          const exists = typeof raw === 'boolean' ? raw : !!raw.exists;
          if (exists) {
            setAlreadyApplied(true);
            alert('Ya tienes una solicitud activa o pendiente.');
            setTimeout(() => navigate('/'), 3000);
          }
        }
      } catch (err) { console.error('Error verificando solicitud', err); }
      finally { setCheckingExists(false); }
    })();
  }, [backendUrl, navigate]);


  /* ================================================================= */
  /* ---------------------- MANEJADORES ------------------------------ */
  /* ================================================================= */
  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, type } = e.target;
    const value =
      type === 'checkbox'
        ? (e.target as HTMLInputElement).checked
        : e.target.value;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDynamicFile = (id: number) => async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setDynamicFiles((prev) => ({ ...prev, [id]: file }));

    if (file) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const response = await fetch(`${backendUrl}/files/uploadDoc`, {
          method: "POST",
          credentials: "include",
          body: formData,
        });

        if (!response.ok) throw new Error("Error al subir el archivo");

        const result = await response.json();
        console.log("Archivo subido correctamente:", result);

        setUploadedFileNames((prev) => ({ ...prev, [id]: result.fileName }));
        console.log({ id, result });
      } catch (error) {
        console.error("Fallo en la subida:", error);
      }
    }
  };




  /* ================================================================= */
  /* ------------------------- VALIDACIÓN ---------------------------- */
  /* ================================================================= */
  const validate = (): string[] => {
    const errs: string[] = [];

    /* ---- obligatorios básicos ---- */
    if (!form.docNumber) errs.push('Número de documento es obligatorio.');
    if (!form.birthDate) errs.push('Fecha de nacimiento es obligatoria.');
    if (!form.names) errs.push('Nombres son obligatorios.');
    if (!form.surnames) errs.push('Apellidos son obligatorios.');
    if (!form.address) errs.push('Dirección es obligatoria.');
    if (!form.workInfo) errs.push('Información laboral es obligatoria.');
    if (!form.contactEmail) errs.push('Correo es obligatorio.');
    if (!form.contactPhone) errs.push('Teléfono es obligatorio.');
    if (!form.sponsor1Id || !form.sponsor1Name)
      errs.push('Datos del socio recomendante 1 son obligatorios.');
    if (!form.sponsor2Id || !form.sponsor2Name)
      errs.push('Datos del socio recomendante 2 son obligatorios.');
    if (!form.acceptTerms)
      errs.push('Debes aceptar los términos y condiciones.');

    /* ---- cónyuge si aplica ---- */
    if (isSpouseFilled()) {
      if (!form.spouseDocNumber)
        errs.push('Número de documento del cónyuge es obligatorio.');
      if (!form.spouseBirthDate)
        errs.push('Fecha de nacimiento del cónyuge es obligatoria.');
      if (!form.spouseNames)
        errs.push('Nombres del cónyuge son obligatorios.');
      if (!form.spouseSurnames)
        errs.push('Apellidos del cónyuge son obligatorios.');
      if (!form.spouseEmail)
        errs.push('Correo del cónyuge es obligatorio.');
      if (!form.spousePhone)
        errs.push('Teléfono del cónyuge es obligatorio.');
      // if (!form.spouseDniFile)
      //   errs.push('Debes subir el DNI del cónyuge.');
      // if (!form.spouseMarriageActFile)
      //   errs.push('Debes subir el acta de matrimonio.');
      if (!form.spouseUsername)
        errs.push('Usuario del cónyuge es obligatorio.');
      if (!form.spousePassword)
        errs.push('Contraseña del cónyuge es obligatoria.');
    }

    /* ---- archivos dinámicos ---- */
    [...titularFormats, ...spouseFormats].forEach((fmt) => {
      if (fmt.isForInclusion && !dynamicFiles[fmt.id]) {
        errs.push(`Debes subir: ${fmt.name}`);
      }
    });

    return errs;
  };

  /* ================================================================= */
  /* --------------------------- SUBMIT ------------------------------ */
  /* ================================================================= */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (alreadyApplied || checkingExists) return;

    const errs = validate();
    if (errs.length) {
      setErrors(errs);
      return;
    }
    setErrors([]);

    /* ---- payload negocio ---- */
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
    recommendation1: {
      subCodeInserted: form.sponsor1Id,
      namesAndLastNamesInserted: form.sponsor1Name,
    },
    recommendation2: {
      subCodeInserted: form.sponsor2Id,
      namesAndLastNamesInserted: form.sponsor2Name,
    },
    applicantJobInfo: form.workInfo,
    ...(isSpouseFilled() && {
      partnerInclusion: {
        newMemberDocumentType: form.spouseDocType,
        newMemberDocumentId: form.spouseDocNumber,
        newMemberName: form.spouseNames,
        newMemberLastName: form.spouseSurnames,
        newMemberAddress: form.address,
        newMemberEmail: form.spouseEmail,
        newMemberPhone: form.spousePhone,
        newMemberBirthDate: form.spouseBirthDate,
      },
      partnerUsername: form.spouseUsername,
      partnerPassword: form.spousePassword,
    }),
  };


    try {
      const res = await fetch(
        `${backendUrl}/api/membership-applications/newMemberApplication`,
        {
          method: 'POST',
          credentials: 'include',
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        let errorText = await res.text();
        try {
          const json = JSON.parse(errorText);
          errorText = json.message || JSON.stringify(json);
        } catch {
          /* sigue con texto plano */
        }
        setErrors([errorText || `Error ${res.status}`]);
        return;
      }

      setShowModal(true);
    } catch (err: any) {
      setErrors([err.message || 'Error de red']);
    }
  };

  /* ================================================================== */
  /* -------------------------- RENDER UI ----------------------------- */
  /* ================================================================== */
  return (
    <div className="container mx-auto px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="space-y-6 p-6 bg-white rounded-lg shadow"
      >
        {/* ------------------- DATOS PERSONALES ------------------- */}
        <section>
          <h3 className="text-lg font-semibold mb-4">Datos personales</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block mb-1">Tipo de documento</label>
              <Select
                name="docType"
                value={form.docType}
                onValueChange={(v) =>
                  setForm((p) => ({ ...p, docType: v as FormState['docType'] }))
                }
              >
                <SelectTrigger className="w-full border rounded px-2 py-1">
                  <SelectValue placeholder="Seleccione" />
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
              <Input name="names" value={form.names} onChange={handleChange} />
            </div>
            <div>
              <label className="block mb-1">Apellidos</label>
              <Input
                name="surnames"
                value={form.surnames}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block mb-1">Dirección</label>
            <Input name="address" value={form.address} onChange={handleChange} />
          </div>

          <div className="mt-4">
            <label className="block mb-1">Información de trabajo</label>
            <textarea
              name="workInfo"
              value={form.workInfo}
              onChange={handleChange}
              rows={3}
              className="w-full border rounded px-2 py-1"
            />
          </div>
        </section>

        {/* ------------------- INFORMACIÓN DE CONTACTO ------------------- */}
        <section>
          <h3 className="text-lg font-semibold mb-4">
            Información de contacto
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">Correo</label>
              <Input
                type="email"
                name="contactEmail"
                value={form.contactEmail}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1">Teléfono</label>
              <Input
                type="tel"
                name="contactPhone"
                value={form.contactPhone}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        {/* ------------------- CÓNYUGE (OPCIONAL) ------------------- */}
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
                onValueChange={(v) =>
                  setForm((p) => ({
                    ...p,
                    spouseDocType: v as FormState['spouseDocType'],
                  }))
                }
              >
                <SelectTrigger className="w-full border rounded px-2 py-1">
                  <SelectValue placeholder="Seleccione" />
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
              <label className="block mb-1">Correo</label>
              <Input
                type="email"
                name="spouseEmail"
                value={form.spouseEmail}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1">Teléfono</label>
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
                  <label className="block mb-1">Usuario</label>
                  <Input
                    name="spouseUsername"
                    value={form.spouseUsername}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block mb-1">Contraseña</label>
                  <Input
                    type="password"
                    name="spousePassword"
                    value={form.spousePassword}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </>
          )}
        </section>

        {/* ------------------- SOCIOS RECOMENDANTES ------------------- */}
        <section>
          <h3 className="text-lg font-semibold mb-4">
            Socios recomendantes
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">ID socio 1</label>
              <Input
                name="sponsor1Id"
                value={form.sponsor1Id}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1">Nombre socio 1</label>
              <Input
                name="sponsor1Name"
                value={form.sponsor1Name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block mb-1">ID socio 2</label>
              <Input
                name="sponsor2Id"
                value={form.sponsor2Id}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1">Nombre socio 2</label>
              <Input
                name="sponsor2Name"
                value={form.sponsor2Name}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>


        {/* ========= DOCUMENTOS TITULAR ========= */}
        <section>
          <h3 className="text-lg font-semibold mb-4">
            Documentos solicitados al Titular
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {titularFormats.map(fmt => (
              <div key={fmt.id}>
                <label className="block mb-1">
                  {fmt.name}{fmt.isForInclusion && <span className="text-red-600">*</span>}
                </label>
                <Input
                  type="file"
                  required={fmt.isForInclusion}
                  onChange={handleDynamicFile(fmt.id)}
                />
                {fmt.description && (
                  <p className="text-xs text-gray-500">{fmt.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ========= DOCUMENTOS CÓNYUGE ========= */}
        {isSpouseFilled() && spouseFormats.length > 0 && (
          <section>
            <h3 className="text-lg font-semibold mb-4">
              Documentos solicitados al Cónyuge
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {spouseFormats.map(fmt => (
                <div key={fmt.id}>
                  <label className="block mb-1">
                    {fmt.name}{fmt.isForInclusion && <span className="text-red-600">*</span>}
                  </label>
                  <Input
                    type="file"
                    required={fmt.isForInclusion}
                    onChange={handleDynamicFile(fmt.id)}
                  />
                  {fmt.description && (
                    <p className="text-xs text-gray-500">{fmt.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ========= TÉRMINOS Y SUBMIT ========= */}
        <section className="flex items-center">
          <Checkbox
            id="acceptTerms"
            name="acceptTerms"
            checked={form.acceptTerms}
            onCheckedChange={checked => setForm(p => ({ ...p, acceptTerms: !!checked }))}
          />
          <label htmlFor="acceptTerms" className="ml-2">
            Para continuar debes aceptar{' '}
            <a href="/terms" className="text-blue-600 underline">términos y condiciones</a>
          </label>
        </section>

        <Button
          type="submit"
          className="w-full"
          disabled={alreadyApplied || checkingExists}
        >
          {checkingExists ? 'Verificando…'
            : alreadyApplied ? 'Solicitud existente'
            : 'Enviar solicitud'}
        </Button>

        {errors.length > 0 && (
          <div className="bg-red-100 text-red-800 p-4 rounded mt-4">
            <ul className="list-disc list-inside">
              {errors.map((err, i) => <li key={i}>{err}</li>)}
            </ul>
          </div>
        )}
      </form>

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¡Solicitud enviada!</DialogTitle>
          </DialogHeader>
          <p className="mt-2">Pronto recibirás respuesta al correo indicado.</p>
          <DialogFooter>
            <Button onClick={() => navigate('/')}>Ok</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RegistrationPage;
