import { removeBackground } from "@imgly/background-removal-node";
import { getSessionUser } from "@/lib/session";
import { badRequest, internalError, jsonError } from "@/lib/api";
import { API_ERROR_CODES, AUTH_ERROR_CODES } from "@/lib/error-codes";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const sessionUser = getSessionUser(request);
  if (!sessionUser) {
    return jsonError("No autorizado.", 401, AUTH_ERROR_CODES.UNAUTHORIZED);
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return badRequest("Archivo inválido", API_ERROR_CODES.VALIDATION_ERROR);
    }

    const arrayBuffer = await file.arrayBuffer();
    const input = new Uint8Array(arrayBuffer);

    const result = await removeBackground(input, {
      output: { format: "image/png" },
    });

    return new Response(result, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return internalError("Error procesando la imagen", API_ERROR_CODES.INTERNAL_ERROR);
  }
}
