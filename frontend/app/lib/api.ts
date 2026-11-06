export const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";

/** Evento global emitido cuando el servidor rechaza el token de una sesión iniciada. */
export const SESSION_EXPIRED_EVENT = "atendynex:session-expired";

/** Error de API con un mensaje comprensible en español y el código HTTP original. */
export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

// Mensajes por defecto de Django REST Framework / SimpleJWT que llegan en inglés.
const KNOWN_ENGLISH_DETAILS: Record<string, string> = {
  "No active account found with the given credentials": "Correo o contraseña incorrectos.",
  "Authentication credentials were not provided.": "Tu sesión no está iniciada. Vuelve a iniciar sesión.",
  "You do not have permission to perform this action.": "No tienes permiso para realizar esta acción.",
  "Not found.": "No se encontró el recurso solicitado.",
  "Method not allowed.": "Esta acción no está disponible.",
  "This field is required.": "Este campo es obligatorio.",
  "This field may not be blank.": "Este campo no puede quedar vacío.",
  "Enter a valid email address.": "Ingresa un correo electrónico válido.",
};

const STATUS_MESSAGES: Record<number, string> = {
  400: "Revisa los datos ingresados e inténtalo de nuevo.",
  401: "Tu sesión expiró. Vuelve a iniciar sesión.",
  403: "No tienes permiso para realizar esta acción.",
  404: "No se encontró el recurso solicitado o la función no está habilitada en este entorno.",
  409: "La acción entra en conflicto con el estado actual. Actualiza la página e inténtalo de nuevo.",
  413: "El archivo o los datos enviados son demasiado grandes.",
  429: "Se realizaron demasiadas solicitudes. Espera un momento e inténtalo de nuevo.",
};

const translate = (text: string) => KNOWN_ENGLISH_DETAILS[text.trim()] ?? text.trim();

function extractDetail(body: string): string | null {
  if (!body) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    return null; // HTML u otro contenido: no se muestra al usuario.
  }
  if (typeof parsed === "string") return translate(parsed);
  if (Array.isArray(parsed)) return typeof parsed[0] === "string" ? translate(parsed[0]) : null;
  if (parsed && typeof parsed === "object") {
    const record = parsed as Record<string, unknown>;
    for (const key of ["detail", "error", "message", "non_field_errors"]) {
      const value = record[key];
      if (typeof value === "string" && value.trim()) return translate(value);
      if (Array.isArray(value) && typeof value[0] === "string") return translate(value[0]);
    }
    for (const value of Object.values(record)) {
      if (typeof value === "string" && value.trim()) return translate(value);
      if (Array.isArray(value) && typeof value[0] === "string") return translate(value[0]);
    }
  }
  return null;
}

export function friendlyApiMessage(status: number, body: string, authenticated: boolean): string {
  if (status === 401) {
    return authenticated ? STATUS_MESSAGES[401] : extractDetail(body) || "Correo o contraseña incorrectos.";
  }
  if (status >= 500) {
    return "El servidor no respondió correctamente. Inténtalo de nuevo en unos minutos.";
  }
  return extractDetail(body) || STATUS_MESSAGES[status] || "No se pudo completar la solicitud.";
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}${path}`, {
      ...options,
      headers,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new ApiError("No se pudo conectar con el servidor. Verifica tu conexión e inténtalo de nuevo.", 0);
  }

  if (!res.ok) {
    const text = await res.text();
    if (res.status === 401 && token && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(SESSION_EXPIRED_EVENT));
    }
    throw new ApiError(friendlyApiMessage(res.status, text, Boolean(token)), res.status);
  }
  if (res.status === 204) {
    return undefined as T;
  }
  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    const text = await res.text();
    return (text as unknown) as T;
  }
  const text = await res.text();
  if (!text) {
    return undefined as T;
  }
  return JSON.parse(text) as T;
}
