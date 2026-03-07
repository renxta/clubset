import Link from "next/link";
import { MvpPanel, MvpShell } from "@/components/mvp/Shell";
import {
  API_ERROR_CODES,
  AUTH_ERROR_CODES,
  PAYMENT_ERROR_CODES,
} from "@/lib/error-codes";
import { getFriendlyErrorMessage } from "@/lib/error-messages";

type Row = {
  code: string;
  meaning: string;
};

const withFriendlyMeanings = (rows: Row[]) =>
  rows.map((row) => ({
    ...row,
    meaning: getFriendlyErrorMessage(row.code, row.meaning),
  }));

const paymentRows: Row[] = [
  { code: PAYMENT_ERROR_CODES.UNAUTHORIZED, meaning: "Usuario sin sesión válida." },
  { code: PAYMENT_ERROR_CODES.FORBIDDEN, meaning: "Usuario sin permisos sobre la invitación/pago." },
  { code: PAYMENT_ERROR_CODES.INVALID_PAYLOAD, meaning: "Body inválido o faltan campos requeridos." },
  { code: PAYMENT_ERROR_CODES.INVALID_AMOUNT, meaning: "Monto inválido (no entero o <= 0)." },
  { code: PAYMENT_ERROR_CODES.INVITE_NOT_FOUND, meaning: "No existe la invitación privada." },
  { code: PAYMENT_ERROR_CODES.INVITE_NOT_CONFIRMED, meaning: "La invitación aún no está confirmada." },
  { code: PAYMENT_ERROR_CODES.TOKEN_MISSING, meaning: "No llegó token de retorno de Webpay." },
  { code: PAYMENT_ERROR_CODES.PAYMENT_NOT_FOUND, meaning: "No existe el pago consultado." },
  { code: PAYMENT_ERROR_CODES.PROVIDER_CREATE_FAILED, meaning: "Falló crear transacción en proveedor." },
  { code: PAYMENT_ERROR_CODES.PROVIDER_COMMIT_FAILED, meaning: "Falló commit de transacción en proveedor." },
  { code: PAYMENT_ERROR_CODES.DATABASE_FAILED, meaning: "Falló persistencia del pago en DB." },
  { code: PAYMENT_ERROR_CODES.INTERNAL_ERROR, meaning: "Error inesperado de servidor en pagos." },
];

const authRows: Row[] = [
  { code: AUTH_ERROR_CODES.UNAUTHORIZED, meaning: "Solicitud sin sesión autenticada." },
  { code: AUTH_ERROR_CODES.FORBIDDEN, meaning: "Sesión válida, pero sin permisos de acción." },
  { code: AUTH_ERROR_CODES.INVALID_CREDENTIALS, meaning: "Usuario/contraseña inválidos." },
  { code: AUTH_ERROR_CODES.USER_ALREADY_EXISTS, meaning: "Registro conflictivo por email/teléfono." },
  { code: AUTH_ERROR_CODES.VERIFICATION_EMAIL_FAILED, meaning: "Fallo de entrega de correo de verificación." },
  { code: AUTH_ERROR_CODES.INVALID_VERIFICATION_CODE, meaning: "Código de verificación incorrecto." },
  { code: AUTH_ERROR_CODES.VERIFICATION_EXPIRED, meaning: "Código expirado o inexistente." },
  { code: AUTH_ERROR_CODES.OAUTH_CANCELLED, meaning: "Usuario canceló OAuth en Google." },
  { code: AUTH_ERROR_CODES.OAUTH_STATE_INVALID, meaning: "State OAuth inválido o faltante." },
  { code: AUTH_ERROR_CODES.OAUTH_TOKEN_INVALID, meaning: "No se pudo validar token OAuth." },
  { code: AUTH_ERROR_CODES.OAUTH_PROFILE_INVALID, meaning: "No se pudo obtener perfil de Google." },
  { code: AUTH_ERROR_CODES.OAUTH_CONFIG_MISSING, meaning: "Falta configuración GOOGLE_* en servidor." },
];

const apiRows: Row[] = [
  { code: API_ERROR_CODES.VALIDATION_ERROR, meaning: "Input inválido por esquema de validación." },
  { code: API_ERROR_CODES.NOT_FOUND, meaning: "Recurso solicitado no existe." },
  { code: API_ERROR_CODES.CONFLICT, meaning: "Conflicto de estado (duplicado o regla de negocio)." },
  { code: API_ERROR_CODES.RATE_LIMITED, meaning: "Demasiadas solicitudes en un periodo." },
  { code: API_ERROR_CODES.INTERNAL_ERROR, meaning: "Error inesperado de backend." },
];

function ErrorTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead className="bg-black/40">
          <tr>
            <th className="border-b border-white/10 px-4 py-3 text-white">Código</th>
            <th className="border-b border-white/10 px-4 py-3 text-white">Significado</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.code} className="odd:bg-white/0 even:bg-white/5">
              <td className="border-b border-white/10 px-4 py-3 font-mono text-xs text-[#9dff00]">
                {row.code}
              </td>
              <td className="border-b border-white/10 px-4 py-3 text-white/85">{row.meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ErrorCatalogPage() {
  return (
    <MvpShell
      title="Catálogo de errores"
      subtitle="Referencia rápida de códigos para depuración de frontend y backend."
    >
      <MvpPanel
        title="Pagos privados"
        description="Errores expuestos por /api/private-matches/payments/*"
      >
        <ErrorTable rows={withFriendlyMeanings(paymentRows)} />
      </MvpPanel>

      <MvpPanel
        title="Autenticación y OAuth"
        description="Errores frecuentes de login/register/verify/google."
      >
        <ErrorTable rows={withFriendlyMeanings(authRows)} />
      </MvpPanel>

      <MvpPanel
        title="Errores genéricos de API"
        description="Convenciones recomendadas para endpoints futuros."
      >
        <ErrorTable rows={withFriendlyMeanings(apiRows)} />
      </MvpPanel>

      <div className="flex justify-end">
        <Link
          href="/dashboard"
          className="rounded-full border border-white/15 px-5 py-2 text-sm text-white/80 transition hover:border-[#9dff00]/60 hover:text-[#9dff00]"
        >
          Volver al Dashboard
        </Link>
      </div>
    </MvpShell>
  );
}
