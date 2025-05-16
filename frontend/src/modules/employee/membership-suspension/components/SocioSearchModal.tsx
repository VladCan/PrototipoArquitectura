// src/modules/employee/membership-suspension/components/SocioSearchModal.tsx
import { Button } from "@/components/ui/button";

export interface Socio {
  codigo: string;
  nombre: string;
  estado: string;
}

interface Props {
  onClose(): void;
  onSelect(socio: Socio): void;
}

  // normalmente vendría de tu fetch…
export default function SocioSearchModal({
onClose,
onSelect = () => {},    
}: Props) {
  const resultados: Socio[] = [
    { codigo: "0123", nombre: "Ana Pérez",   estado: "Activo" },
    { codigo: "0456", nombre: "Carlos Ruiz", estado: "En Mora" },
    // …
  ];

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Resultados de búsqueda de socios</h2>
      <table className="w-full table-auto mb-4">
        <thead>
          <tr>
            <th>Socio</th>
            <th>Código</th>
            <th>Estado</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {resultados.map(s => (
            <tr key={s.codigo}>
              <td>{s.nombre}</td>
              <td>{s.codigo}</td>
              <td>{s.estado}</td>
              <td className="text-right">
            <button
                type="button"
                  className="text-xl text-green-600 hover:text-green-800"
                  onClick={() => onSelect(s)}
                >
                  ✓
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="text-right">
        <Button variant="outline" onClick={onClose}>
          Cerrar
        </Button>
      </div>
    </>
  );
}
