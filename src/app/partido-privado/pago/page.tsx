"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import PrivateMatchShell from "@/components/mvp/PrivateMatchShell";

const DEFAULT_AMOUNT = 30500;

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);

function PagoWebpayContent() {
  const searchParams = useSearchParams();
  const inviteId = searchParams.get("inviteId");
  const amount = DEFAULT_AMOUNT;

  return (
    <PrivateMatchShell
      heading="Pago de reserva"
      footer={
        <>
          <Link
            href={
              inviteId
                ? `/partido-privado/confirmado?inviteId=${inviteId}`
                : "/partido-privado"
            }
            className="rounded-full border border-[#9dff00] px-8 py-2 text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
          >
            ANTERIOR
          </Link>
        </>
      }
    >
      <div className="flex flex-col items-center gap-6">
        <div className="w-full max-w-3xl rounded-2xl bg-white p-6 text-black shadow-[0px_12px_30px_rgba(0,0,0,0.25)]">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span className="font-semibold text-[#7a0c8f]">webpay</span>
              <span className="text-xs">Transbank</span>
            </div>

            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-gray-500">Estás pagando en:</span>
                  <span className="mt-2 inline-flex w-fit rounded-full bg-black/10 px-4 py-1 text-sm font-semibold text-[#9dff00]">
                    CLUBEST
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-500">Monto a pagar</span>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatCurrency(amount)}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 text-sm">
                <p className="text-gray-600">Selecciona tu medio de pago:</p>
                <button
                  type="button"
                  className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 text-left text-gray-900 shadow-sm"
                >
                  <span className="font-medium">Tarjetas</span>
                  <span className="text-xs text-gray-500">
                    Crédito, Débito, Prepago
                  </span>
                </button>
                <button
                  type="button"
                  className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 text-left text-gray-900 shadow-sm"
                >
                  <span className="font-medium">Onepay</span>
                  <span className="text-xs text-gray-500">Billeteras digitales</span>
                </button>

                <p className="pt-2 text-xs text-gray-500">
                  Transacción protegida por Transbank. Revisa las Políticas de
                  Seguridad y Privacidad.
                </p>
              </div>
            </div>
          </div>
        </div>

        <Link
          href={
            inviteId
              ? `/partido-privado/pago/redirigiendo?inviteId=${inviteId}`
              : "/partido-privado"
          }
          className="w-full max-w-xs rounded-full border border-[#9dff00] px-6 py-3 text-center text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
        >
          PAGAR CON WEBPAY
        </Link>

        {!inviteId ? (
          <p className="text-sm text-red-400">
            Selecciona una invitación válida para continuar.
          </p>
        ) : null}
      </div>
    </PrivateMatchShell>
  );
}

export default function PagoWebpayPage() {
  return (
    <Suspense fallback={null}>
      <PagoWebpayContent />
    </Suspense>
  );
}
