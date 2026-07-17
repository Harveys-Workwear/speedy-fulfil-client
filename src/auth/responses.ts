import { createErrorLookup, lookupError } from "@/lib/errors";

interface AuthResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
}

const AuthErrorMap = {
  INVALID_CLIENT: { error: "invalid_client", code: 400 },
  UNAUTHORIZED: { error: "Unauthorized", code: 401 },
  INTERNAL_SERVER_ERROR: { error: "Internal server error", code: 500 },
} as const;

type AuthErrorType = keyof typeof AuthErrorMap;

interface AuthErrorResponse {
  error: (typeof AuthErrorMap)[AuthErrorType]["error"];
}

class AuthError extends Error {
  public readonly error: string;
  public readonly code: number;

  constructor(type: AuthErrorType, message?: string) {
    const { error, code } = AuthErrorMap[type];
    super(message ?? error);
    this.name = "AuthError";
    this.error = error;
    this.code = code;
  }
}

const AuthErrorLookup = createErrorLookup(AuthErrorMap);

function authErrorFromResponse(response: AuthErrorResponse): AuthError {
  const type = lookupError(AuthErrorLookup, "INTERNAL_SERVER_ERROR", response.error);
  return new AuthError(type, `Unknown error: ${response.error}`);
}

function isAuthResponse(response: any): response is AuthResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "access_token" in response &&
    typeof response.access_token === "string" &&
    "expires_in" in response &&
    typeof response.expires_in === "number" &&
    "token_type" in response &&
    typeof response.token_type === "string"
  );
}

function isAuthErrorResponse(response: any): response is AuthErrorResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "error" in response &&
    typeof response.error === "string"
  );
}

export {
  type AuthResponse,
  type AuthErrorResponse,
  type AuthErrorType,
  AuthErrorMap,
  AuthError,
  authErrorFromResponse,
  isAuthResponse,
  isAuthErrorResponse,
};
