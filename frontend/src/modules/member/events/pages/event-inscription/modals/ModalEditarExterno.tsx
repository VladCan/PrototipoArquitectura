import { useEffect, useState } from "react";
import { type DocumentType, type Outsider } from "../utils/Eventos";

type ModalEditarExternoProps = {
    onCancel: () => void,
    onEdit: (updatedOutsider: Outsider) => void,
    outsiderToEdit: Outsider
};

export default function ModalEditarExterno({ onCancel, onEdit, outsiderToEdit }: ModalEditarExternoProps) {
  const [documentType, setDocumentType] = useState<DocumentType | "">("");
  const [documentId, setDocumentId] = useState("");
  const [name, setName] = useState(outsiderToEdit.name);
  const [lastName, setLastName] = useState(outsiderToEdit.lastName);

  useEffect(() => {
    if(outsiderToEdit) {
      const initDocType = outsiderToEdit.documentType === undefined ? "" : outsiderToEdit.documentType;
      const initDocId = outsiderToEdit.documentType === undefined ? "" : outsiderToEdit.documentId as string;

      setDocumentType(initDocType);
      setDocumentId(initDocId);
      setName(outsiderToEdit.name);
      setLastName(outsiderToEdit.lastName);
    }
  }, [outsiderToEdit]);


  const handleConfirm = () => {
    // Verificamos la integridad de los datos
    if(documentType && !documentId) {
      alert("Ingrese el número de documento del tipo indicado");
      return;
    }

    if(!name) {
      alert("Ingrese el nombre del externo a invitar");
      return;
    }

    if(!name) {
      alert("Ingrese los apellidos del externo a invitar");
      return;
    }

    // se define el nuevo outsider
    const newOutsider: Outsider = {
      id: outsiderToEdit.id,
      documentType: documentType === "" ? undefined : documentType,
      documentId: documentType === "" ? undefined : documentId,
      name,
      lastName
    }

    onEdit(newOutsider);
  }

  return (
      <div className="!fixed !inset-0 !bg-[#000]/60 !flex !items-center !justify-center !z-10">
        <div className="!bg-[var(--bg-light-alt)] !rounded-[10px] !shadow-lg !w-full !max-w-2xl !relative !p-6">
          
          {/* Botón X */}
          <button
            className="!absolute !top-3 !right-3 !text-gray-500 hover:!text-[var(--text-dark)]"
            onClick={onCancel}
          >
            &times;
          </button>

          {/* Título del modal */}
          <h2 className="!text-xl !font-bold !mb-4 !text-[var(--brand)] dark:!text-[var(--brand)] !text-center">
            Modificar datos del invitado
          </h2>

          {/* Contenido del modal (se coloca el formato de los labels acá para aplicar a todos)*/}
          <div className="!text-[var(--text-dark)] dark:!text-[var(--text-dark)]">
            {/* Datos personales del invitado */}
            <div className="!space-y-4 !mb-6 !pb-4">
              { /* Subtitulo */}
              <h3 className="!text-lg !font-semibold !text-[var(--brand-light)] dark:!text-[var(--brand-light)]">
                Datos personales del invitado
              </h3>
              
              {/* Contenido */}
              <div className="!grid !grid-cols-1 md:!grid-cols-2 !gap-4">
                  {/*  Tipo de documento */}
                  <div>
                      <label className="!block !text-sm !font-medium mb-1">
                      Tipo de documento (opcional):
                      </label>
                      <select
                        className="!block !w-full !border !rounded !px-3 !py-2 !border-gray-300"
                        value={documentType}
                        onChange={(e) => setDocumentType(e.target.value as DocumentType || "")}
                      >
                          <option value="">Ninguno</option>
                          <option value="DNI">DNI</option>
                          <option value="CE">Carné de extranjería</option>
                          <option value="PAS">Pasaporte</option>
                      </select>
                  </div>
                  {/* Número de documento */}
                  <div>
                      <label className="!block !text-sm !font-medium mb-1">
                          Número de documento (opcional):
                      </label>
                      <input
                          type="text"
                          className="!block !w-full !border !rounded !px-3 !py-2 !border-gray-300"
                          disabled={documentType === ""}
                          placeholder={documentType === "" ? "Indique un tipo de documento" : ""}
                          required={documentType !== ""}
                          value={documentId}
                          onChange={(e) => setDocumentId(e.target.value)}
                      />
                  </div>
                  {/* Nombres */}
                  <div>
                      <label className="!block !text-sm !font-medium mb-1">
                          Nombres:
                      </label>
                      <input
                          type="text"
                          className="!block !w-full !border !rounded !px-3 !py-2 !border-gray-300"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                      />
                  </div>
                  {/* Apellidos */}
                  <div>
                      <label className="!block !text-sm !font-medium mb-1">
                          Apellidos:
                      </label>
                      <input
                          type="text"
                          className="!block !w-full !border !rounded !px-3 !py-2 !border-gray-300"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                      />
                  </div>
              </div>

            </div>

          </div>

          {/* Botones */}
          <div className="!flex !justify-center !space-x-2 !gap-4">
            <button
              className="!px-4 !py-2 !rounded !bg-[var(--brand)] !text-[var(--text-light)] hover:!bg-[var(--brand)]/90 !cursor-pointer w-48"
              onClick={handleConfirm}
            >
              Confirmar cambios
            </button>
            <button
              className="!px-4 !py-2 !rounded !bg-[var(--brand-light)] !text-[var(--text-light)] hover:!bg-[var(--brand-light)]/90 !cursor-pointer !w-48"
              onClick={onCancel}
            >
              Cancelar
            </button>
          </div>

        </div>
      </div>
    );
}