// FamilyPolicyForm.tsx
import {
  useFamilyConfigs,
  useCreateFamilyConfig,
  useDeleteFamilyConfig,
  DocumentoInput,
  VinculoInput,
} from "../hooks/testFamilyPolicy.ts"

import { Button } from "@/components/ui/button";
import { Dialog, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { Trash2, Info } from "lucide-react";
import { useState } from "react";

interface Props {
    open: boolean;
    onClose: () => void;
  }
  
  export const FamilyPolicyForm = ({ open, onClose }: Props) => {
    const { data: links, isLoading } = useFamilyConfigs();
    console.log(links);
    const createLink = useCreateFamilyConfig();
    const deleteLink = useDeleteFamilyConfig();
  
    const [newLink, setNewLink] = useState<{
      nombre: string;
      descripcion: string;
      costoInclusion: string;
      costoExclusion: string;
      costoCuotaMembresia: string;
      documentos: string; // comma-separated
    }>({
      nombre: "",
      descripcion: "",
      costoInclusion: "",
      costoExclusion: "",
      costoCuotaMembresia: "",
      documentos: "",
    });
  
    const handleAdd = () => {
      if (!newLink.nombre || !newLink.documentos) return;
  
      const documentosSolicitados: DocumentoInput[] = newLink.documentos
        .split(",")
        .map((doc) => ({ nombre: doc.trim(), descripcion: "" }));
  
      const payload: VinculoInput = {
        nombre: newLink.nombre,
        descripcion: newLink.descripcion,
        costoInclusion: parseFloat(newLink.costoInclusion),
        costoExclusion: parseFloat(newLink.costoExclusion),
        costoCuotaMembresia: parseFloat(newLink.costoCuotaMembresia),
        documentosSolicitados,
      };
  
      createLink.mutate(payload);
  
      setNewLink({
        nombre: "",
        descripcion: "",
        costoInclusion: "",
        costoExclusion: "",
        costoCuotaMembresia: "",
        documentos: "",
      });
    };
  
    const handleRemove = (id: number) => {
      deleteLink.mutate(id);
    };
  
    return (
      <>
        <DialogHeader>
          <DialogTitle className="text-xl text-emerald-800 font-semibold">
            Configuración de Políticas de Familiares
          </DialogTitle>
        </DialogHeader>
  
        <div className="space-y-4">
          <div>
            <h3 className="text-emerald-800 font-semibold">
              Tabla de Vínculos Permitidos y Parámetros
            </h3>
  
            {isLoading ? (
              <p className="text-sm">Cargando vínculos...</p>
            ) : (
              <div className=" border rounded-md mt-2">
                <table className="w-full text-sm text-left border-collapse">
                  <thead className="bg-gray-100">
                    <tr className="text-muted-foreground">
                      <th className="px-3 py-2">Vínculo</th>
                      <th className="px-3 py-2">Costo inclusión (S/)</th>
                      <th className="px-3 py-2">Costo exclusión (S/)</th>
                      <th className="px-3 py-2">Costo cuota memb (S/)</th>
                      <th className="px-3 py-2">Documentos a solicitar</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {links?.map((link) => (
                      <tr key={link.id} className="border-t">
                        <td className="px-3 py-1">{link.nombre}</td>
                        <td className="px-3 py-1">{link.costoInclusion}</td>
                        <td className="px-3 py-1">{link.costoExclusion}</td>
                        <td className="px-3 py-1">{link.costoCuotaMembresia}</td>
                        <td className="px-3 py-1">
                          {link.documentosSolicitados
                            .map((d) => d.nombre)
                            .join(", ")}
                        </td>
                        <td className="px-2 py-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemove(link.id)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
  
            <div className="grid grid-cols-6 gap-2 mt-4">
              <Input
                placeholder="Vínculo"
                value={newLink.nombre}
                onChange={(e) =>
                  setNewLink({ ...newLink, nombre: e.target.value })
                }
              />
              <Input
                placeholder="Descripción"
                value={newLink.descripcion}
                onChange={(e) =>
                  setNewLink({
                    ...newLink,
                    descripcion: e.target.value,
                  })
                }
              />
              <Input
                placeholder="Incl. S/"
                value={newLink.costoInclusion}
                onChange={(e) =>
                  setNewLink({ ...newLink, costoInclusion: e.target.value })
                }
              />
              <Input
                placeholder="Excl. S/"
                value={newLink.costoExclusion}
                onChange={(e) =>
                  setNewLink({ ...newLink, costoExclusion: e.target.value })
                }
              />
              <Input
                placeholder="Memb. S/"
                value={newLink.costoCuotaMembresia}
                onChange={(e) =>
                  setNewLink({
                    ...newLink,
                    costoCuotaMembresia: e.target.value,
                  })
                }
              />
              <div className="flex items-center gap-1">
                <Input
                  placeholder="Docs requeridos (coma)"
                  value={newLink.documentos}
                  onChange={(e) =>
                    setNewLink({ ...newLink, documentos: e.target.value })
                  }
                />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    Escribe los nombres de los documentos separados por coma
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
  
            <Button
              variant="outline"
              onClick={handleAdd}
              className="text-emerald-700 border-emerald-700 hover:bg-emerald-50 mt-2"
            >
              + Agregar Vínculo
            </Button>
          </div>
  
          <Separator />
  
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
          </div>
        </div>
      </>
    );
  };