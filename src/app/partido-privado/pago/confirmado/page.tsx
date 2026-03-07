"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import PrivateMatchShell from "@/components/mvp/PrivateMatchShell";

type Payment = {
  id: string;
  inviteId: string;
  amount: number;
  status: "PENDING" | "AUTHORIZED" | "FAILED" | "CANCELED";
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);

function PagoConfirmadoContent() {
  const searchParams = useSearchParams();
  const paymentId = searchParams.get("paymentId");
  const statusParam = searchParams.get("status");
  const errorCodeParam = searchParams.get("errorCode");
  const [payment, setPayment] = useState<Payment | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPayment = async () => {
      if (!paymentId) return;
      try {
        const response = await fetch(
          `/api/private-matches/payments/${paymentId}`
        );
        if (!response.ok) {
          const payload = (await response.json().catch(() => null)) as
            | { error?: { code?: string; message?: string } }
            | null;
          throw new Error(
            payload?.error?.message ||
              payload?.error?.code ||
              "No se pudo cargar el pago."
          );
        }
        const data = (await response.json()) as {
          ok: true;
          payment: Payment;
        };
        setPayment(data.payment);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error inesperado");
      }
    };

    loadPayment();
  }, [paymentId]);

  const status = payment?.status ?? (statusParam as Payment["status"] | null);
  const isSuccess = status === "AUTHORIZED";

  return (
    <PrivateMatchShell heading="Pago de reserva">
      <div className="flex flex-col items-center gap-6 text-center">
        <p className="text-[clamp(22px,3vw,40px)] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#ffe100] to-[#998700]">
          ¡Enhorabuena capitán!
        </p>

        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-black/40 shadow-[0px_0px_18px_rgba(255,255,255,0.25)]">
          <Image
            src="/assets/mvp/partido-privado/team-logo.png"
            alt="Confirmación"
            width={56}
            height={56}
            className="h-14 w-14 object-contain"
          />
        </div>

        <p className="text-sm text-white/80">
          {isSuccess
            ? "Tu cancha a sido reservada para:"
            : "No pudimos confirmar el pago. Intenta nuevamente."}
        </p>

        <div className="flex w-full max-w-2xl items-center gap-3 rounded-[20px] border border-[#9dff00]/50 bg-[linear-gradient(90deg,#1b4f1c,#5ba814)] px-4 py-3 text-sm text-white shadow-[inset_0px_0px_21px_rgba(157,255,0,0.45)]">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black/40">
            <Image
              src="/assets/mvp/partido-privado/team-logo.png"
              alt="Equipo"
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
          </div>
          <div className="flex flex-1 flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
            <span className="font-semibold">PXG</span>
            <span className="font-semibold text-[#ff6969]">FC</span>
            <span className="text-[#ffe100]">/</span>
            <span>FUTBOLITO</span>
            <span className="text-[#7dd3ff]">/ 24/02</span>
            <span>/ 10:00 a 12:00</span>
          </div>
        </div>

        {payment ? (
          <p className="text-sm text-white/80">
            Monto pagado: <span className="font-semibold">{formatCurrency(payment.amount)}</span>
          </p>
        ) : null}

        <div className="max-w-2xl text-xs text-white/80">
          {isSuccess ? (
            <>
              Tu comprobante de reserva se ha enviado a tu correo.
              <span className="block">
                Tus compañeros de equipo les llegará una notificación de
                confirmación de partido por un periodo de 72 horas para que
                puedan confirmar o necesites parchear a un nuevo jugador.
              </span>
              <span className="block text-[11px] text-white/60">
                (Pronto agregaremos la opción de parchear jugador)
              </span>
            </>
          ) : (
            "Si el problema persiste, revisa tu medio de pago o contacta soporte."
          )}
        </div>

        <p className="text-xs text-transparent bg-clip-text bg-gradient-to-r from-[#ffe100] to-[#998700]">
          Siempre respeta a tus compañeros y adversarios, ¡que el deporte crezca!
        </p>

        {error ? <p className="text-sm text-red-400">{error}</p> : null}
        {!error && errorCodeParam ? (
          <p className="text-xs text-red-300">Código de error: {errorCodeParam}</p>
        ) : null}

        <div className="flex flex-wrap items-center justify-center gap-4">
          {payment?.inviteId ? (
            <Link
              href={`/partido-privado/pago?inviteId=${payment.inviteId}`}
              className="rounded-full border border-[#9dff00] px-8 py-2 text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
            >
              {isSuccess ? "VER PAGO" : "REINTENTAR"}
            </Link>
          ) : null}
          <Link
            href="/menu"
            className="rounded-full border border-[#9dff00] px-8 py-2 text-sm font-semibold text-[#9dff00] shadow-[inset_0px_0px_11px_rgba(255,225,0,0.4)] transition hover:scale-[1.02] hover:bg-[#9dff00]/10"
          >
            MENÚ
          </Link>
        </div>
      </div>
    </PrivateMatchShell>
  );
}

export default function PagoConfirmadoPage() {
  return (
    <Suspense fallback={null}>
      <PagoConfirmadoContent />
    </Suspense>
  );
}
