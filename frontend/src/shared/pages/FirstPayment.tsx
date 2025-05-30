import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { CreditCard, ChevronRight } from 'lucide-react';

export default function FirstPayment() {
  const [showCardForm, setShowCardForm] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-700 to-green-800 p-4">
      <div className="bg-gray-50 rounded-2xl shadow-lg w-full max-w-3xl p-8">
        {/* Header */}
        <h1 className="text-4xl font-bold text-green-900 text-center">
          ¡Fuiste aceptado!
        </h1>
        <p className="mt-2 text-center text-green-800">
          Realiza el pago inicial para iniciar tu experiencia como socio en Club Bedrock
        </p>

        {/* Payment Card */}
        <div className="mt-8 bg-white rounded-xl p-6">
          <h2 className="text-2xl font-semibold text-green-900 text-center">
            Pago de cuota de ingreso
          </h2>

          {/* Detalle del pago */}
          <div className="mt-6">
            <h3 className="text-lg font-medium text-green-700">Detalle del pago</h3>
            <div className="mt-2 grid grid-cols-2 gap-x-4 text-gray-800">
              <div>
                <span className="block font-medium">Importe:</span>
                <span className="block mt-1">S/. 90.00</span>
              </div>
              <div>
                <span className="block font-medium">Concepto:</span>
                <span className="block mt-1">Cuota de ingreso como socio – Club Bedrock</span>
              </div>
            </div>
            <hr className="my-6 border-gray-200" />
          </div>

          {/* Métodos de pago */}
          <div>
            <h3 className="text-lg font-medium text-green-700">Métodos de Pago</h3>

            {/* Tarjeta Accordion */}
            <button
              onClick={() => setShowCardForm(!showCardForm)}
              className="mt-4 w-full flex items-center justify-between bg-gray-100 p-4 rounded-lg hover:bg-gray-200"
            >
              <div className="flex items-center space-x-2">
                <CreditCard size={20} className="text-green-900" />
                <span className="font-medium text-green-900">Tarjeta de Débito / Crédito</span>
              </div>
              <ChevronRight
                size={20}
                className={showCardForm ? 'transform rotate-90 text-green-900' : 'text-green-900'}
              />
            </button>

            {showCardForm && (
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block mb-1 font-medium text-gray-700">Número de Tarjeta</label>
                  <Input placeholder="XXXX-XXXX-XXXX-XXXX" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">No. CVV/CVC</label>
                    <Input placeholder="XXX" />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">Válido hasta</label>
                    <Input placeholder="mm/aaaa" />
                  </div>
                </div>
                <div>
                  <label className="block mb-1 font-medium text-gray-700">Nombre</label>
                  <Input placeholder="Nombre en la tarjeta" />
                </div>
                <Button className="w-full mt-4 bg-green-800 hover:bg-green-900">
                  Realizar pago
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
