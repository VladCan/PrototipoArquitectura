import { FC, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { Label } from "@/components/ui/label";
import { FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import { useUploadDoc } from "@/shared/hooks/useUploadDoc";

interface FormDocUploadProps {
  name: string;
  label: string;
  disabled?: boolean;
  multiple?: boolean; // Nueva prop para controlar múltiples archivos
  maxFiles?: number; // Opcional: límite máximo de archivos
  onSubmitFiles?: (files: File[]) => void; // función externa opcional
}

export const DocUploadField: FC<FormDocUploadProps> = ({ 
  name, 
  label, 
  disabled,
  multiple = false,
  maxFiles = 10,
  onSubmitFiles // función externa recibida como prop
}) => {
  const { control, setValue, watch } = useFormContext();
  const files = watch(name) as File[] | null; // Ahora es un array de archivos

  const { mutate, isPending, isError, error, isSuccess } = useUploadDoc();

  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      if (multiple) {
        // Si ya hay archivos, concatenamos los nuevos
        const currentFiles = files || [];
        const newFiles = [...currentFiles, ...acceptedFiles].slice(0, maxFiles);
        setValue(name, newFiles, { shouldValidate: true });
      } else {
        // Comportamiento original para un solo archivo
        setValue(name, acceptedFiles[0], { shouldValidate: true });
      }
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple, // Usamos la prop multiple aquí
    disabled,
    maxFiles: multiple ? maxFiles : 1, // Solo aplicamos maxFiles si multiple es true
  });

  // Función para eliminar un archivo específico
  const removeFile = (index: number) => {
    if (files) {
      const newFiles = [...files];
      newFiles.splice(index, 1);
      setValue(name, newFiles, { shouldValidate: true });
    }
  };

  const getStatusMessage = () => {
    if (isPending) return "Subiendo archivo(s)...";
    if (isError) return `Error: ${(error as Error).message}`;
    if (isSuccess) return "Archivo(s) subido(s) exitosamente!";
    return multiple 
      ? "Arrastra archivos o haz clic para seleccionar" 
      : "Arrastra un archivo o haz clic para seleccionar uno";
  };

  const handleUploadClick = () => {
    if (files && files.length > 0 && onSubmitFiles) {
      onSubmitFiles(files); // <- aquí se llama la función externa
    }
  };

   return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <Label>{label}</Label>
          <div
            {...getRootProps()}
            className={cn(
              "border border-dashed p-4 rounded-md text-center cursor-pointer transition-colors",
              isDragActive ? "bg-muted" : "bg-background",
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            <input {...getInputProps()} />
            <p>{multiple 
              ? "Arrastra archivos o haz clic para seleccionar" 
              : "Arrastra un archivo o haz clic para seleccionar uno"}
            </p>

            {files && files.length > 0 && (
              <div className="mt-2 text-left">
                <p className="text-sm font-medium">Archivos seleccionados:</p>
                <ul className="list-disc list-inside">
                  {files.map((file, index) => (
                    <li key={index} className="flex justify-between items-center">
                      <span>{file.name}</span>
                      {!disabled && (
                        <button 
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile(index);
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          Eliminar
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {!disabled && (
            <div className="mt-4 text-right">
              <button
                type="button"
                onClick={handleUploadClick}
                disabled={!files || files.length === 0}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
              >
                Subir archivos
              </button>
            </div>
          )}

          <FormMessage />
        </FormItem>
      )}
    />
  );
};