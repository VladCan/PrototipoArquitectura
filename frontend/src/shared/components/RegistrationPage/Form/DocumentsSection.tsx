import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input'; // Los componentes de ShadCN

export const DocumentsSection = ({ form, titularFormats, spouseFormats, handleDynamicFile, isSpouseFilled }) => {
  return (
    <>
      {/* ========= DOCUMENTOS TITULAR ========= */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Documentos solicitados al Titular</h3>
        <div className="grid grid-cols-2 gap-4">
          {titularFormats.map(fmt => (
            <FormField
              key={fmt.id}
              control={form.control}
              name={`titularDocuments.${fmt.id}`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {fmt.name}
                    {fmt.isForInclusion && <span className="text-red-600">*</span>}
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="file"
                      required={fmt.isForInclusion}
                      onChange={(e) => handleDynamicFile(fmt.id, e)}
                      name={field.name}
                      ref={field.ref}
                    />
                  </FormControl>
                  {fmt.description && (
                    <p className="text-xs text-gray-500">{fmt.description}</p>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
        </div>
      </section>

      {/* ========= DOCUMENTOS CÓNYUGE ========= */}
      {isSpouseFilled && spouseFormats.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold mb-4">Documentos solicitados al Cónyuge</h3>
          <div className="grid grid-cols-2 gap-4">
            {spouseFormats.map(fmt => (
              <FormField
                key={fmt.id}
                control={form.control}
                name={`spouseDocuments.${fmt.id}`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {fmt.name}
                      {fmt.isForInclusion && <span className="text-red-600">*</span>}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="file"
                        required={fmt.isForInclusion}
                        onChange={(e) => handleDynamicFile(fmt.id, e)}
                        name={field.name}
                        ref={field.ref}
                      />
                    </FormControl>
                    {fmt.description && (
                      <p className="text-xs text-gray-500">{fmt.description}</p>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
};
