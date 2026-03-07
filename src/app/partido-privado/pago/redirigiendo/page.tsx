"use client";

import Image from "next/image";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import PrivateMatchShell from "@/components/mvp/PrivateMatchShell";

type IntentResponse = {
  ok: true;
  paymentId: string;
  token: string;
  url: string;
};

const DEFAULT_AMOUNT = 30500;

function RedirigiendoPagoContent() {
  const searchParams = useSearchParams();
  const inviteId = searchParams.get("inviteId");
  const formRef = useRef<HTMLFormElement | null>(null);
  const [intent, setIntent] = useState<IntentResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  useEffect(() => {
    if (!inviteId) {
      setError("Invitación no encontrada.");
      return;
    }

    const createIntent = async () => {
      try {
        setError(null);
        setErrorCode(null);
        const response = await fetch("/api/private-matches/payments/intent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ inviteId, amount: DEFAULT_AMOUNT }),
        });

        if (!response.ok) {
          const payload = (await response.json().catch(() => null)) as
            | {
                error?: {
                  code?: string;
                  message?: string;
                };
              }
            | null;

          setErrorCode(payload?.error?.code || null);
          throw new Error(
            payload?.error?.message ||
              payload?.error?.code ||
              "No se pudo iniciar el pago."
          );
        }

        const data = (await response.json()) as IntentResponse;
        setIntent(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error inesperado");
      }
    };

    createIntent();
  }, [inviteId]);

  useEffect(() => {
    if (intent?.url && intent?.token && formRef.current) {
      formRef.current.submit();
    }
  }, [intent]);

  return (
    <PrivateMatchShell heading="Procesando pago">
      <div className="flex flex-col items-center gap-6 py-10 text-center">
        <p className="text-lg text-white">Espere mientras lo direccionamos a WEB PAY...</p>
        <Image
          src="/assets/mvp/partido-privado/spinner.png"
          alt="Cargando"
          width={64}
          height={64}
          className="h-16 w-16 animate-spin"
        />
        {error ? <p className="text-sm text-red-400">{error}</p> : null}
        {errorCode ? (
          <p className="text-xs text-red-300">Código de error: {errorCode}</p>
        ) : null}

        {intent ? (
          <form
            ref={formRef}
            action={intent.url}
            method="POST"
            className="sr-only"
          >
            <input type="hidden" name="token_ws" value={intent.token} />
          </form>
        ) : null}
      </div>
    </PrivateMatchShell>
  );
}

export default function RedirigiendoPagoPage() {
  return (
    <Suspense fallback={null}>
      <RedirigiendoPagoContent />
    </Suspense>
  );
}
