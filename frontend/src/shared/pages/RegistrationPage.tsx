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

const uploadSingleFile = async (
  id: string,
  file: File,
  backendUrl: string
): Promise<{ id: string; fileName: string | null }> => {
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
    console.log(`Archivo subido (${id}):`, result);
    return { id, fileName: result.fileName };
  } catch (err) {
    console.error(`Falló la subida (${id}):`, err);
    return { id, fileName: null };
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
        const cony = list.find(m => m.name.toUpperCase().includes('CÓNYUG') || m.name.toUpperCase().includes('CONYUG'));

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


  const handleDynamicFile = async (
    archivos: { id: string; file: File }[]
  ) => {
    if (!archivos || archivos.length === 0) return;

    for (const { id, file } of archivos) {
      // Esta línea debe mantenerse sí o sí
      setValue(`dynamicFiles.${id}`, file);
    }
  };
  /* ================================================================= */
  /* --------------------------- SUBMIT ------------------------------ */
  /* ================================================================= */
  const onSubmit = async (data: RegistrationFormValues) => {
    if (alreadyApplied || checkingExists) return;

    const fileUploads = [];
    for (const [id, file] of Object.entries(data.dynamicFiles)) {
      if (file) {
        fileUploads.push(uploadSingleFile(id, file, backendUrl));
      }
    }
    try {
      const uploadedFiles = await Promise.all(fileUploads);
      // Procesar los nombres de archivos subidos...
      console.log("Que hay aqui", uploadedFiles)
      // Luego enviar el formulario principal
      const payload = {
        inclusion: {
          newMemberDocumentType: data.docType,
          newMemberDocumentId: data.docNumber,
          newMemberName: data.names,
          newMemberLastName: data.surnames,
          newMemberAddress: data.address,
          newMemberEmail: data.contactEmail,
          newMemberPhone: data.contactPhone,
          newMemberBirthDate: data.birthDate,
        },
        recommendation1: {
          subCodeInserted: data.sponsor1Id,
          namesAndLastNamesInserted: data.sponsor1Name,
        },
        recommendation2: {
          subCodeInserted: data.sponsor2Id,
          namesAndLastNamesInserted: data.sponsor2Name,
        },
        applicantJobInfo: data.workInfo,
        ...(isSpouseFilled && {
          partnerInclusion: {
            newMemberDocumentType: data.spouseDocType,
            newMemberDocumentId: data.spouseDocNumber,
            newMemberName: data.spouseNames,
            newMemberLastName: data.spouseSurnames,
            newMemberAddress: data.address,
            newMemberEmail: data.spouseEmail,
            newMemberPhone: data.spousePhone,
            newMemberBirthDate: data.spouseBirthDate,
          },
          partnerUsername: data.spouseUsername,
          partnerPassword: data.spousePassword,
        }),
      };

      const res = await fetch(
        `${backendUrl}/api/membership-applications/newMemberApplication`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || `Error ${res.status}`);
      }
      const datos = await res.json();

      const payloadDoc = {
        documents: uploadedFiles.map(doc => ({
          idDocumentFormat: Number(doc.id),
          fileName: doc.fileName,
        }))
      };


      const resDoc = await fetch(
        `${backendUrl}/api/member-requests/${datos.id}/documents`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payloadDoc),
        }
      );


      if (!resDoc.ok) {
        const errorText = await res.text();
        throw new Error(errorText || `Error ${res.status}`);
      }


      setShowModal(true);
    } catch (err: any) {
      form.setError("root", {
        message: err.message || "Error de red",
      });
    }
  };
  /* ================================================================== */
  /* -------------------------- RENDER UI ----------------------------- */
  /* ================================================================== */
  return (
    <div className="container mx-auto px-4 py-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-6 bg-white rounded-lg shadow">
          <PersonalDataSection form={form} />
          <ContactInfoSection form={form} />
          <SpouseSection form={form} isSpouseFilled={isSpouseFilled} />
          <SponsorsSection form={form} />

          <DocumentsSection
            form={form}
            titularFormats={titularFormats}
            spouseFormats={spouseFormats}
            handleDynamicFile={handleDynamicFile}
            isSpouseFilled={isSpouseFilled}
          />

          <SubmitSection
            form={form}
            isSubmitting={isSubmitting}
            alreadyApplied={alreadyApplied}
            checkingExists={checkingExists}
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
