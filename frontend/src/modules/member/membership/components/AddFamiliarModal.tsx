import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { DocumentsSection } from "./DocumentsSection";
import { useForm, FormProvider } from "react-hook-form";

interface MemberType {
  id: number;
  name: string;
  inclusionCost: number;
}

interface DocumentFormat {
  id: number;
  name: string;
  description: string;
  isForInclusion: boolean;
  memberTypeForDocument: number;
}

interface AddFamiliarModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AddFamiliarModal({
  open,
  onClose,
}: AddFamiliarModalProps) {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [memberTypes, setMemberTypes] = useState<MemberType[]>([]);
  const [selectedMemberTypeId, setSelectedMemberTypeId] = useState<number | null>(null);
  const [documentFormats, setDocumentFormats] = useState<DocumentFormat[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    docType: "DNI",
    docNumber: "",
    birthDate: "",
    names: "",
    surnames: "",
    relationReason: "",
    email: "",
    phone: "",
    username: "",
    password: "",
  });

  const methods = useForm<{ dynamicFiles: Record<number, File> }>({
    defaultValues: {
      dynamicFiles: {},
    },
  });

  const { setValue, getValues } = methods;

  const selectedType = memberTypes.find((m) => m.id === selectedMemberTypeId);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${backendUrl}/api/member-types`, {
          credentials: "include",
        });
        if (!res.ok) return;
        const list: MemberType[] = await res.json();
        const filtered = list.filter((m) => !m.name.toUpperCase().includes("TITULAR"));
        setMemberTypes(filtered);
      } catch (err) {
        console.error("Error cargando member-types", err);
      }
    })();
  }, [backendUrl]);

  useEffect(() => {
    if (!selectedMemberTypeId) return;
    (async () => {
      try {
        const res = await fetch(
          `${backendUrl}/api/member-types/${selectedMemberTypeId}/document-formats`,
          { credentials: "include" }
        );
        if (res.ok) {
          const docs = await res.json();
          const filteredDocs = docs.filter((d: DocumentFormat) => d.isForInclusion === true);
          setDocumentFormats(filteredDocs);
        }
      } catch (err) {
        console.error("Error cargando formatos", err);
      }
    })();
  }, [backendUrl, selectedMemberTypeId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDynamicFile = async (archivos: { id: string; file: File }[]) => {
    try {
      const currentFiles = getValues("dynamicFiles") || {};
      const updatedFiles = { ...currentFiles };

      for (const { id, file } of archivos) {
        if (!(file instanceof File)) {
          throw new Error(`Archivo inválido para ID "${id}"`);
        }
        updatedFiles[Number(id)] = file;
      }

      setValue("dynamicFiles", updatedFiles);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const handleClickEnviar = async () => {
  console.log("[handleClickEnviar] Inicio del proceso de envío");
  toast.info("Iniciando validación del formulario...");

  const newErrors: Record<string, string> = {};
  console.log("[handleClickEnviar] Estado inicial del formulario:", form);
  console.log("[handleClickEnviar] selectedMemberTypeId:", selectedMemberTypeId);

  const requiredFields = [
    { key: "docType", label: "Tipo de documento" },
    { key: "docNumber", label: "Número de documento" },
    { key: "birthDate", label: "Fecha de nacimiento" },
    { key: "names", label: "Nombres" },
    { key: "surnames", label: "Apellidos" },
    { key: "relationReason", label: "Razón de solicitud" },
    { key: "email", label: "Correo" },
    { key: "phone", label: "Teléfono" },
    { key: "username", label: "Usuario" },
    { key: "password", label: "Contraseña" },
  ];

  console.log("[handleClickEnviar] Validando campos requeridos...");
  for (const { key, label } of requiredFields) {
    if (!form[key as keyof typeof form]) {
      console.log(`[handleClickEnviar] Campo faltante: ${key} (${label})`);
      newErrors[key] = `${label} es obligatorio`;
    }
  }

  if (!selectedMemberTypeId) {
    console.log("[handleClickEnviar] Tipo de familiar no seleccionado");
    newErrors.memberTypeId = "Debe seleccionar un tipo de familiar";
  }

  console.log("[handleClickEnviar] Validando documentos...");
  const values = getValues();
  console.log("[handleClickEnviar] Archivos subidos:", values.dynamicFiles);

  const archivosFaltantes = documentFormats
    .filter((fmt) => fmt.isForInclusion && !(values.dynamicFiles?.[fmt.id] instanceof File))
    .map((fmt) => fmt.name);

  if (archivosFaltantes.length > 0) {
    console.log("[handleClickEnviar] Documentos faltantes:", archivosFaltantes);
    newErrors.documents = `Faltan documentos requeridos: ${archivosFaltantes.join(", ")}`;
  }

  setErrors(newErrors);
  console.log("[handleClickEnviar] Errores encontrados:", newErrors);

  if (Object.keys(newErrors).length > 0) {
    const errorMessage = "Por favor completa todos los campos requeridos";
    console.error("[handleClickEnviar] Error de validación:", errorMessage);
    toast.error(errorMessage, {
      description: `Errores: ${Object.values(newErrors).join(", ")}`
    });
    return;
  }

  console.log("[handleClickEnviar] Preparando archivos para enviar...");
  const archivos: { id: string; file: File }[] = [];
  for (const fmt of documentFormats) {
    const file = values.dynamicFiles?.[fmt.id];
    if (file instanceof File) {
      console.log(`[handleClickEnviar] Archivo encontrado para documento ${fmt.id}:`, file.name);
      archivos.push({ id: fmt.id.toString(), file });
    }
  }

  try {
    console.log("[handleClickEnviar] Intentando subir archivos...");
    toast.info("Subiendo documentos...");
    
    await handleDynamicFile(archivos);
    console.log("[handleClickEnviar] Archivos subidos exitosamente");

    console.log("[handleClickEnviar] Intentando enviar formulario...");
    toast.info("Enviando formulario...");
    
    await handleSubmit();
    console.log("[handleClickEnviar] Formulario enviado exitosamente");
    
  } catch (error) {
    console.error("[handleClickEnviar] Error en el proceso:", error);
    toast.error("Hubo un error al enviar la solicitud.", {
      description: error instanceof Error ? error.message : "Error desconocido"
    });
  }
};

const handleSubmit = async () => {
  console.log("[handleSubmit] Iniciando envío de datos...");
  toast.info("Procesando datos del formulario...");

  if (!selectedMemberTypeId) {
    const errorMessage = "Tipo de familiar no seleccionado";
    console.error("[handleSubmit] Error:", errorMessage);
    toast.error(errorMessage);
    return;
  }

  try {
    console.log("[handleSubmit] Preparando payload...");
    const payload = {
      documentType: form.docType,
      documentId: form.docNumber,
      birthDate: form.birthDate,
      names: form.names,
      lastnames: form.surnames,
      memberTypeId: selectedMemberTypeId,
      email: form.email,
      username: form.username,
      password: form.password,
      phone: form.phone,
      reason: form.relationReason,
    };
    console.log("[handleSubmit] Payload preparado:", payload);

    console.log("[handleSubmit] Enviando datos a:", `${backendUrl}/api/member-requests/new-familiar`);
    const res = await fetch(`${backendUrl}/api/member-requests/new-familiar`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    console.log("[handleSubmit] Respuesta recibida, status:", res.status);
    
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      console.error("[handleSubmit] Error en la respuesta:", errorData);
      throw new Error(errorData.error || `Error HTTP ${res.status}`);
    }

    const datos = await res.json();
    console.log("[handleSubmit] Respuesta exitosa:", datos);

    // Procesamiento de documentos
    const fileUploads = Object.entries(getValues().dynamicFiles ?? {})
      .filter(([_, file]) => file instanceof File)
      .map(([id, file]) => uploadSingleFile(id, file, backendUrl));

    console.log("[handleSubmit] Subiendo archivos:", fileUploads.length);
    toast.info("Subiendo documentos adjuntos...");

    const uploadedFiles = await Promise.all(fileUploads);
    console.log("[handleSubmit] Archivos subidos:", uploadedFiles);

    if (uploadedFiles.some((f) => !f.fileName)) {
      const errorMessage = "Algunos archivos no se subieron correctamente";
      console.error("[handleSubmit]", errorMessage);
      throw new Error(errorMessage);
    }

    console.log("[handleSubmit] Registrando documentos...");
    const payloadDoc = {
      documents: uploadedFiles.map((doc) => ({
        idDocumentFormat: Number(doc.id),
        fileName: doc.fileName,
      })),
    };
    console.log("[handleSubmit] Payload documentos:", payloadDoc);

    const resDoc = await fetch(
      `${backendUrl}/api/member-requests/${datos.memberRequestId}/documents`,
      {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payloadDoc),
      }
    );

    console.log("[handleSubmit] Respuesta documentos, status:", resDoc.status);
    
    if (!resDoc.ok) {
      const errorText = await resDoc.text();
      console.error("[handleSubmit] Error en documentos:", errorText);
      throw new Error(errorText || `Error ${resDoc.status}`);
    }

    const successMessage = "Familiar registrado correctamente";
    console.log("[handleSubmit] Éxito:", successMessage);
    toast.success(successMessage);
    onClose();
    
  } catch (err) {
    console.error("[handleSubmit] Error inesperado:", err);
    toast.error("Ocurrió un error inesperado. Intenta nuevamente.", {
      description: err instanceof Error ? err.message : "Error desconocido"
    });
  }
};

const uploadSingleFile = async (
  id: string,
  file: File,
  backendUrl: string
): Promise<{ id: string; fileName: string | null }> => {
  console.log(`[uploadSingleFile] Subiendo archivo ${id}:`, file.name);
  toast.info(`Subiendo archivo: ${file.name}`);

  const formData = new FormData();
  formData.append('file', file);

  try {
    const res = await fetch(`${backendUrl}/files/uploadDoc`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });

    console.log(`[uploadSingleFile] Respuesta para ${id}, status:`, res.status);
    
    if (!res.ok) {
      const errorText = await res.text();
      console.error(`[uploadSingleFile] Error subiendo ${id}:`, errorText);
      throw new Error(errorText || `Error HTTP ${res.status}`);
    }

    const result = await res.json();
    console.log(`[uploadSingleFile] Archivo ${id} subido:`, result);
    return { id, fileName: result.fileName };
    
  } catch (err) {
    console.error(`[uploadSingleFile] Falló la subida (${id}):`, err);
    toast.error(`Error al subir archivo ${file.name}`);
    return { id, fileName: null };
  }
};

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-60 bg-black/50 flex items-center justify-center overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="z-50 mt-10 w-[90vw] max-w-5xl rounded-xl bg-white p-8 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-[var(--brand)] mb-4">
          Solicitud de Inclusión de Familiares
        </h2>

        <p className="text-sm text-muted-foreground mb-6">
          Se cobrará S/.{" "}
          {selectedType?.inclusionCost
            ? selectedType.inclusionCost.toFixed(2)
            : "X.XX"}
        </p>

        {/* Campos personales */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="flex items-center">
              Tipo de documento<span className="text-red-500">*</span>
              {errors.docType && <span className="ml-2 text-xs text-red-500">{errors.docType}</span>}
            </label>
            <Select
              value={form.docType}
              onValueChange={(v) => setForm((f) => ({ ...f, docType: v }))}
            >
              <SelectTrigger className={errors.docType ? "border-red-500" : ""}>
                <SelectValue placeholder="Seleccione" />
              </SelectTrigger>
              <SelectContent className="z-[70]">
                <SelectItem value="DNI">DNI</SelectItem>
                <SelectItem value="PASSPORT">Pasaporte</SelectItem>
                <SelectItem value="CE">Carnet de Extranjería</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="flex items-center">
              Número de documento<span className="text-red-500">*</span>
              {errors.docNumber && <span className="ml-2 text-xs text-red-500">{errors.docNumber}</span>}
            </label>
            <Input
              name="docNumber"
              value={form.docNumber}
              onChange={handleChange}
              className={errors.docNumber ? "border-red-500" : ""}
            />
          </div>

          <div>
            <label className="flex items-center">
              Fecha de nacimiento<span className="text-red-500">*</span>
              {errors.birthDate && <span className="ml-2 text-xs text-red-500">{errors.birthDate}</span>}
            </label>
            <Input
              type="date"
              name="birthDate"
              value={form.birthDate}
              onChange={handleChange}
              className={errors.birthDate ? "border-red-500" : ""}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label className="flex items-center">
              Nombres<span className="text-red-500">*</span>
              {errors.names && <span className="ml-2 text-xs text-red-500">{errors.names}</span>}
            </label>
            <Input 
              name="names" 
              value={form.names} 
              onChange={handleChange} 
              className={errors.names ? "border-red-500" : ""}
            />
          </div>
          <div>
            <label className="flex items-center">
              Apellidos<span className="text-red-500">*</span>
              {errors.surnames && <span className="ml-2 text-xs text-red-500">{errors.surnames}</span>}
            </label>
            <Input
              name="surnames"
              value={form.surnames}
              onChange={handleChange}
              className={errors.surnames ? "border-red-500" : ""}
            />
          </div>
        </div>

        {/* Tipo de familiar */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div>
            <label className="flex items-center">
              Tipo de vínculo<span className="text-red-500">*</span>
              {errors.memberType && <span className="ml-2 text-xs text-red-500">{errors.memberType}</span>}
            </label>
            <Select
              value={selectedMemberTypeId?.toString() ?? ""}
              onValueChange={(v) => setSelectedMemberTypeId(Number(v))}
            >
              <SelectTrigger className={errors.memberType ? "border-red-500" : ""}>
                <SelectValue placeholder="Seleccione" />
              </SelectTrigger>
              <SelectContent className="z-[60]">
                {memberTypes.map((mt) => (
                  <SelectItem key={mt.id} value={mt.id.toString()}>
                    {mt.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="flex items-center">
              Correo del nuevo familiar<span className="text-red-500">*</span>
              {errors.email && <span className="ml-2 text-xs text-red-500">{errors.email}</span>}
            </label>
            <Input 
              name="email" 
              value={form.email} 
              onChange={handleChange} 
              className={errors.email ? "border-red-500" : ""}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label className="flex items-center">
              RAZÓN de la solicitud<span className="text-red-500">*</span>
              {errors.relationReason && <span className="ml-2 text-xs text-red-500">{errors.relationReason}</span>}
            </label>
            <Input
              name="relationReason"
              value={form.relationReason}
              onChange={handleChange}
              className={errors.relationReason ? "border-red-500" : ""}
            />
          </div>
          <div>
            <label className="flex items-center">
              Teléfono de contacto<span className="text-red-500">*</span>
              {errors.phone && <span className="ml-2 text-xs text-red-500">{errors.phone}</span>}
            </label>
            <Input 
              name="phone" 
              value={form.phone} 
              onChange={handleChange} 
              className={errors.phone ? "border-red-500" : ""}
            />
          </div>
        </div>

        {/* Documentos */}
        <div className="mt-6">
          <FormProvider {...methods}>
            <DocumentsSection
              titularFormats={documentFormats.filter((d) => d.isForInclusion)}
              handleDynamicFile={handleDynamicFile}
            />
          </FormProvider>
          {errors.documents && (
            <p className="mt-2 text-sm text-red-500">{errors.documents}</p>
          )}
        </div>

        {/* Credenciales */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label className="flex items-center">
              Usuario del nuevo familiar<span className="text-red-500">*</span>
              {errors.username && <span className="ml-2 text-xs text-red-500">{errors.username}</span>}
            </label>
            <Input 
              name="username" 
              value={form.username} 
              onChange={handleChange} 
              className={errors.username ? "border-red-500" : ""}
            />
          </div>
          <div>
            <label className="flex items-center">
              Contraseña del nuevo familiar<span className="text-red-500">*</span>
              {errors.password && <span className="ml-2 text-xs text-red-500">{errors.password}</span>}
            </label>
            <Input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className={errors.password ? "border-red-500" : ""}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-end gap-4">
          <Button onClick={onClose} className="button4-custom text-[var(--text-light)]">
            Cancelar
          </Button>
          <Button onClick={handleClickEnviar}>
            Enviar
          </Button>
        </div>
      </div>
    </div>
  );
}