// src/modules/user/membership/components/FirstPayment.tsx
import React, { useEffect, useState  } from 'react';
import { useNavigate, Link } from "react-router-dom";

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { CreditCard, ChevronRight } from 'lucide-react';
import { useUser } from '@/shared/context/UserContext';  // tu contexto de auth

interface AdmissionFee {
  id: number;
  finalAmount: number;
  status: string;
  description: string;
  createdAt: string;
  dueDate: string;
  // …otros campos que necesites…
}

export default function FirstPayment() {
  const { account } = useUser();
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // Estado de la boleta
  const [fee, setFee] = useState<AdmissionFee | null>(null);
  const [loadingFee, setLoadingFee] = useState(true);

  // Estado para el formulario de tarjeta
  const [showCardForm, setShowCardForm] = useState(true);
  const [cardNumber, setCardNumber] = useState('');
  const [cvv, setCvv] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cardName, setCardName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  // 1) Al montar, traemos la boleta
  useEffect(() => {
    async function fetchFee() {
      try {
        const res = await fetch(
          `${backendUrl}/api/bill/admissionFee`,
          {
            method: 'GET',
            credentials: 'include',
          }
        );
        console.log("hola xd", res);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const payload = await res.json();
              const bill = payload.bill;

        const feeData: AdmissionFee = {
        id: bill.id,
        description: bill.description,
        status: bill.status,
        createdAt: bill.createdAt,
        dueDate: bill.dueDate,
        finalAmount: parseFloat(bill.finalAmount),
      };
      console.log("fee normalized:", feeData);
setFee(feeData);

      } catch (err) {
        console.error('Error fetching admission fee:', err);
        alert('No se pudo cargar el detalle del pago.');
      } finally {
        setLoadingFee(false);
      }
    }
    fetchFee();
  }, [account, backendUrl]);

  useEffect(() => {
    console.log("⚡️ cuota cargada:", fee);
  }, [fee]);

  // 2) Handler de pago
  const handlePay = async () => {
    if (!fee) return;
    setSubmitting(true);
    try {
      const res = await fetch(
        `${backendUrl}/api/bill/pay-admission-fee`,
        {
          method: 'POST',
          credentials: 'include',
          body: JSON.stringify({
            billId: fee.id,
            paymentMethod: 'CREDIT_CARD', // o el enum que corresponda
          }),
        }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      alert('Pago realizado correctamente 🎉');
      navigate("/");
      // opcional: refresca la boleta o redirige
    } catch (err) {
      console.error('Error al procesar pago:', err);
      alert('Hubo un error al procesar el pago.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingFee) {
    console.log("fee ", fee);

    return <div className="text-center py-20">Cargando pago inicial…</div>;
  }
  if (!fee) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600">No se pudo obtener la información de la cuota.</p>
      </div>
    );
  }

  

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

          {/* Detalle del pago usando la data del GET */}
          <div className="mt-6">
            <h3 className="text-lg font-medium text-green-700">Detalle del pago</h3>
            <div className="mt-2 grid grid-cols-2 gap-x-4 text-gray-800">
              <div>
                <span className="block font-medium">Importe:</span>
                <span className="block mt-1">S/. {fee.finalAmount.toFixed(2)}</span>
              </div>
              <div>
                <span className="block font-medium">Concepto:</span>
                <span className="block mt-1">{fee.description}</span>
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
                  <Input
                    placeholder="XXXX-XXXX-XXXX-XXXX"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">No. CVV/CVC</label>
                    <Input
                      placeholder="XXX"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-medium text-gray-700">Válido hasta</label>
                    <Input
                      placeholder="mm/aaaa"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="block mb-1 font-medium text-gray-700">Nombre</label>
                  <Input
                    placeholder="Nombre en la tarjeta"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                  />
                </div>
                <Button
                  className="w-full mt-4 bg-green-800 hover:bg-green-900"
                  onClick={handlePay}
                  disabled={submitting}
                >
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
