import { Checkbox } from '@radix-ui/react-checkbox';
import { Button } from '@/components/ui/button';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';

export const SubmitSection = ({ 
  form, 
  isSubmitting, 
  alreadyApplied, 
  checkingExists 
}) => {
  // Función para obtener mensajes de error seguros
  const getErrorMessage = (error) => {
    if (typeof error === 'string') return error;
    if (error?.message) return error.message;
    return 'Error de validación';
  };

  return (
    <div className="space-y-4">
      {/* ========= TÉRMINOS Y CONDICIONES ========= */}
      <section className="flex items-center">
        <FormField
          control={form.control}
          name="acceptTerms"
          render={({ field }) => (
            <FormItem className="flex items-center space-x-2 space-y-0">
              <FormControl>
                <Checkbox
                  id="acceptTerms"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <FormLabel htmlFor="acceptTerms" className="cursor-pointer">
                Para continuar debes aceptar{' '}
                <a href="/terms" className="text-blue-600 underline">
                  términos y condiciones
                </a>
              </FormLabel>
              <FormMessage />
            </FormItem>
          )}
        />
      </section>

      {/* ========= BOTÓN DE ENVÍO ========= */}
      <Button
        type="submit"
        className="w-full"
        disabled={isSubmitting || alreadyApplied || checkingExists}
      >
        {checkingExists 
          ? 'Verificando…' 
          : alreadyApplied 
            ? 'Solicitud existente' 
            : isSubmitting
              ? 'Enviando...'
              : 'Enviar solicitud'}
      </Button>

      {/* ========= ERRORES DEL FORMULARIO ========= */}
      {Object.keys(form.formState.errors).length > 0 && (
        <div className="bg-red-100 text-red-800 p-4 rounded mt-4">
          <ul className="list-disc list-inside">
            {Object.values(form.formState.errors).map((error, i) => (
              <li key={i}>{getErrorMessage(error)}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};