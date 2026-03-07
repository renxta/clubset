import { getFriendlyErrorMessage } from "@/lib/error-messages";

export type ParsedApiError = {
  message: string;
  code: string | null;
};

export class ApiClientError extends Error {
  code: string | null;

  constructor(message: string, code: string | null) {
    super(message);
    this.name = "ApiClientError";
    this.code = code;
  }
}

type ApiErrorPayload = {
  message?: string;
  error?: {
    message?: string;
    code?: string;
  };
} | null;

export const parseApiErrorPayload = (
  payload: ApiErrorPayload,
  fallbackMessage: string
): ParsedApiError => ({
  message: payload?.error?.message || payload?.message || fallbackMessage,
  code: payload?.error?.code || null,
});

export const readApiError = async (
  response: Response,
  fallbackMessage: string
): Promise<ParsedApiError> => {
  const payload = (await response.json().catch(() => null)) as ApiErrorPayload;
  return parseApiErrorPayload(payload, fallbackMessage);
};

export const throwApiError = async (
  response: Response,
  fallbackMessage: string
): Promise<never> => {
  const parsed = await readApiError(response, fallbackMessage);
  throw new ApiClientError(
    getFriendlyErrorMessage(parsed.code, parsed.message),
    parsed.code
  );
};
