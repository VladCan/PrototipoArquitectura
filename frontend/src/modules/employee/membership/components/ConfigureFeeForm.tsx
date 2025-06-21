// components/ConfigureFeeForm.tsx
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
  } from "@/shared/components/ui/dialog";
  import { Button } from "@/components/ui/button";
  import { Input } from "@/components/ui/input";
  import { Label } from "@/components/ui/label";
  import { Separator } from "@/components/ui/separator";
  import { Trash2 } from "lucide-react";
  import { useState } from "react";
  
  type DocumentItem = {
    name: string;
    description: string;
  };
  
  interface Props {
    open: boolean;
    onClose: () => void;
  }
  
  export const ConfigureFeeForm = ({ open, onClose }: Props) => {
    const [entryFee, setEntryFee] = useState("670");
    const [membershipFee, setMembershipFee] = useState("670");
    const [documents, setDocuments] = useState<DocumentItem[]>([
      { name: "Carta de recomendación", description: "foto de la carta" },
    ]);
    const [newDoc, setNewDoc] = useState<DocumentItem>({ name: "", description: "" });
  
    const addDocument = () => {
      if (!newDoc.name || !newDoc.description) return;
      setDocuments([...documents, newDoc]);
      setNewDoc({ name: "", description: "" });
    };
  
    const removeDocument = (index: number) => {
      setDocuments(documents.filter((_, i) => i !== index));
    };
  
    return (
      <Dialog open={open} onOpenChange={onClose}>
        {/* <DialogContent className="max-w-md"> */}
        <DialogContent>
          <DialogHeader>
            {/* <DialogTitle className="text-xl text-emerald-800 font-semibold"> */}
            <DialogTitle>        
              Configurar Cuota de Ingreso (Titular)
            </DialogTitle>
          </DialogHeader>
  
          <div className="space-y-4">
            <div>
              <Label>Montos y Plazos</Label>
              <Input
                placeholder="Monto de cuota de ingreso"
                value={entryFee}
                onChange={(e) => setEntryFee(e.target.value)}
                className="mt-1"
              />
              <Input
                placeholder="Monto de cuota de membresía"
                value={membershipFee}
                onChange={(e) => setMembershipFee(e.target.value)}
                className="mt-2"
              />
            </div>
  
            <Separator />
  
            <div>
              <h3 className="text-emerald-800 font-semibold">Documentos Obligatorios</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Estos documentos se pedirán a externos que deseen solicitar una membresía
              </p>
  
              <div className="space-y-2">
                {documents.map((doc, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input value={doc.name} readOnly className="w-1/2" />
                    <Input value={doc.description} readOnly className="w-1/2" />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeDocument(index)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                ))}
  
                <div className="flex gap-2 mt-2">
                  <Input
                    placeholder="DNI, por ejemplo"
                    value={newDoc.name}
                    onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })}
                  />
                  <Input
                    placeholder="Requerido para identificación"
                    value={newDoc.description}
                    onChange={(e) => setNewDoc({ ...newDoc, description: e.target.value })}
                  />
                </div>
                <Button
                  variant="outline"
                  onClick={addDocument}
                  className="text-emerald-700 border-emerald-700 hover:bg-emerald-50 mt-1"
                >
                  + Añadir documento
                </Button>
              </div>
            </div>
  
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="secondary" onClick={onClose}>
                Cancelar
              </Button>
              <Button className="bg-emerald-700 text-white hover:bg-emerald-800">
                Guardar Cambios
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  };
  