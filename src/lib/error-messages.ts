import {
  API_ERROR_CODES,
  AUTH_ERROR_CODES,
  PAYMENT_ERROR_CODES,
} from "@/lib/error-codes";

export const ERROR_FRIENDLY_MESSAGES: Record<string, string> = {
  [PAYMENT_ERROR_CODES.UNAUTHORIZED]: "Debes iniciar sesión para continuar con el pago.",
  [PAYMENT_ERROR_CODES.FORBIDDEN]: "No tienes permisos para operar este pago.",
  [PAYMENT_ERROR_CODES.INVALID_PAYLOAD]: "Los datos enviados para el pago son inválidos.",
  [PAYMENT_ERROR_CODES.INVALID_AMOUNT]: "El monto del pago no es válido.",
  [PAYMENT_ERROR_CODES.INVITE_NOT_FOUND]: "No encontramos la invitación asociada al pago.",
  [PAYMENT_ERROR_CODES.INVITE_NOT_CONFIRMED]: "La invitación aún no está confirmada para pagar.",
  [PAYMENT_ERROR_CODES.TOKEN_MISSING]: "No recibimos el token de confirmación del pago.",
  [PAYMENT_ERROR_CODES.PAYMENT_NOT_FOUND]: "No encontramos el pago solicitado.",
  [PAYMENT_ERROR_CODES.PROVIDER_CREATE_FAILED]: "No se pudo iniciar el pago con el proveedor.",
  [PAYMENT_ERROR_CODES.PROVIDER_COMMIT_FAILED]: "No se pudo confirmar el pago con el proveedor.",
  [PAYMENT_ERROR_CODES.DATABASE_FAILED]: "No se pudo guardar el pago en la base de datos.",
  [PAYMENT_ERROR_CODES.INTERNAL_ERROR]: "Ocurrió un error interno al procesar el pago.",

  [AUTH_ERROR_CODES.UNAUTHORIZED]: "Debes iniciar sesión para continuar.",
  [AUTH_ERROR_CODES.FORBIDDEN]: "No tienes permisos para realizar esta acción.",
  [AUTH_ERROR_CODES.INVALID_CREDENTIALS]: "Las credenciales ingresadas no son válidas.",
  [AUTH_ERROR_CODES.USER_ALREADY_EXISTS]: "Ya existe una cuenta con esos datos.",
  [AUTH_ERROR_CODES.VERIFICATION_EMAIL_FAILED]: "No pudimos enviar el correo de verificación.",
  [AUTH_ERROR_CODES.INVALID_VERIFICATION_CODE]: "El código de verificación no es válido.",
  [AUTH_ERROR_CODES.VERIFICATION_EXPIRED]: "El código de verificación expiró. Solicita uno nuevo.",
  [AUTH_ERROR_CODES.OAUTH_CANCELLED]: "Cancelaste el acceso con Google.",
  [AUTH_ERROR_CODES.OAUTH_STATE_INVALID]: "No pudimos validar la sesión OAuth. Inténtalo de nuevo.",
  [AUTH_ERROR_CODES.OAUTH_TOKEN_INVALID]: "No pudimos validar el token OAuth de Google.",
  [AUTH_ERROR_CODES.OAUTH_PROFILE_INVALID]: "No pudimos obtener tu perfil de Google.",
  [AUTH_ERROR_CODES.OAUTH_CONFIG_MISSING]: "Google OAuth no está configurado en este entorno.",

  [API_ERROR_CODES.VALIDATION_ERROR]: "Revisa los datos ingresados; hay campos inválidos.",
  [API_ERROR_CODES.NOT_FOUND]: "No encontramos el recurso solicitado.",
  [API_ERROR_CODES.CONFLICT]: "No se pudo completar la acción por un conflicto de datos.",
  [API_ERROR_CODES.RATE_LIMITED]: "Has realizado demasiadas solicitudes. Inténtalo en unos minutos.",
  [API_ERROR_CODES.INTERNAL_ERROR]: "Ocurrió un error interno del servidor.",
};

export const getFriendlyErrorMessage = (
  code: string | null | undefined,
  fallbackMessage: string
) => {
  if (!code) return fallbackMessage;
  return ERROR_FRIENDLY_MESSAGES[code] || fallbackMessage;
};
