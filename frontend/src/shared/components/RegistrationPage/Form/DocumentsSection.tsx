import { FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { DocUploadField } from '../../ui/DocUploadField';
export const DocumentsSection = ({ form, titularFormats, spouseFormats, handleDynamicFile, isSpouseFilled,subirDocumentosTitular,subirDocumentosConyuge }) => {
  return (
    <>
      {/* ========= DOCUMENTOS TITULAR ========= */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Documentos solicitados al Titular</h3>
        
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="titularDocuments"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Documentos requeridos:
                  <ul className="list-disc list-inside mt-2 text-sm font-normal">
                    {titularFormats.map(fmt => (
                      <li key={fmt.id}>
                        {fmt.name}
                        {fmt.isForInclusion && <span className="text-red-600">*</span>}
                        {fmt.description && (
                          <span className="text-xs text-gray-500"> ({fmt.description})</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </FormLabel>
                
                <DocUploadField
                  name="titularDocuments"
                  label="Arrastra aquí todos los documentos del titular"
                  multiple
                  maxFiles={titularFormats.length}
                  onSubmitFiles={subirDocumentosTitular}
                />
                
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </section>

      {/* ========= DOCUMENTOS CÓNYUGE ========= */}
      {isSpouseFilled && spouseFormats.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold mb-4">Documentos solicitados al Cónyuge</h3>
          
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="spouseDocuments"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Documentos requeridos:
                    <ul className="list-disc list-inside mt-2 text-sm font-normal">
                      {spouseFormats.map(fmt => (
                        <li key={fmt.id}>
                          {fmt.name}
                          {fmt.isForInclusion && <span className="text-red-600">*</span>}
                          {fmt.description && (
                            <span className="text-xs text-gray-500"> ({fmt.description})</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </FormLabel>
                  
                  <DocUploadField
                    name="spouseDocuments"
                    label="Arrastra aquí todos los documentos del cónyuge"
                    multiple
                    maxFiles={spouseFormats.length}
                    onSubmitFiles={subirDocumentosConyuge}
                  />
                  
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </section>
      )}
    </>
  );
};