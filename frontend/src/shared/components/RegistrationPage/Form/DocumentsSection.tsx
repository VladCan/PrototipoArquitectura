import { FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { DocUploadField } from '../../ui/DocUploadField';
import { Button } from '@/components/ui/button';

export const DocumentsSection = ({ form, titularFormats, spouseFormats, handleDynamicFile, isSpouseFilled}) => {
  
    const { getValues } = form;

  const handleSubirTodos = () => {
    const values = getValues();
    const archivos: { id: string; file: File }[] = [];

    const recolectar = (grupo: any, grupoId: string) => {
      if (grupo && typeof grupo === "object") {
        for (const [key, val] of Object.entries(grupo)) {
          if (val instanceof File) {
            archivos.push({ id: `${key}`, file: val });
          }
        }
      }
    };

    recolectar(values.titularDocuments, "titularDocuments");
    recolectar(values.spouseDocuments, "spouseDocuments");

    console.log("Archivos recolectados para subir:", archivos);

    if (handleDynamicFile) {
      handleDynamicFile(archivos);
    } else {
      console.warn("No se definió subirDocumentosGenerales");
    }
  };
  
  return (
    <>
      {/* ========= DOCUMENTOS TITULAR ========= */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Documentos solicitados al Titular</h3>

        <div className="space-y-4">
          {titularFormats.map((fmt) => (
            <FormField
              key={fmt.id}
              control={form.control}
              name={`titularDocuments.${fmt.id}`}
              render={() => (
                <FormItem>
                  <FormLabel>
                    {fmt.name}
                    {fmt.isForInclusion && <span className="text-red-600">*</span>}
                    {fmt.description && (
                      <span className="text-xs text-gray-500"> ({fmt.description})</span>
                    )}
                  </FormLabel>

                  <DocUploadField
                    name={`titularDocuments.${fmt.id}`}
                    label={`Sube el archivo para ${fmt.name}`}
                    multiple={false}
                    maxFiles={1}
                  />

                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
        </div>
      </section>

      {/* ========= DOCUMENTOS CÓNYUGE ========= */}
      {isSpouseFilled && spouseFormats.length > 0 && (
        <section className="mt-8">
          <h3 className="text-lg font-semibold mb-4">Documentos solicitados al Cónyuge</h3>

          <div className="space-y-4">
            {spouseFormats.map((fmt) => (
              <FormField
                key={fmt.id}
                control={form.control}
                name={`spouseDocuments.${fmt.id}`}
                render={() => (
                  <FormItem>
                    <FormLabel>
                      {fmt.name}
                      {fmt.isForInclusion && <span className="text-red-600">*</span>}
                      {fmt.description && (
                        <span className="text-xs text-gray-500"> ({fmt.description})</span>
                      )}
                    </FormLabel>

                    <DocUploadField
                      name={`spouseDocuments.${fmt.id}`}
                      label={`Sube el archivo para ${fmt.name}`}
                      multiple={false}
                      maxFiles={1}
                    />

                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
          </div>
        </section>
      )}

      {/* ========= BOTÓN GENERAL ========= */}
      <div className="mt-8">
        <Button
          type="button"
          className="px-6 py-3"
          onClick={handleSubirTodos}
        >
          Subir todos los archivos
        </Button>
      </div>
    </>
  );
};
