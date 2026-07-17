import { createErrorLookup, lookupError } from "@/lib/errors";

interface CancelConsignmentResponse {
  consignmentRef: string;
}

const ConsignmentErrorMap = {
  INVALID_REQUEST: { error: "Invalid request", code: 400 },
  UNAUTHORIZED: { error: "Unauthorized", code: 401 },
  FORBIDDEN: { error: "Forbidden", code: 403 },
  INTERNAL_SERVER_ERROR: { error: "Internal server error", code: 500 },
} as const;

type ConsignmentErrorType = keyof typeof ConsignmentErrorMap;

interface ConsignmentErrorResponse {
  error: (typeof ConsignmentErrorMap)[ConsignmentErrorType]["error"];
}

class ConsignmentError extends Error {
  public readonly error: string;
  public readonly code: number;

  constructor(type: ConsignmentErrorType, message?: string) {
    const { error, code } = ConsignmentErrorMap[type];
    super(message ?? error);
    this.name = "ConsignmentError";
    this.error = error;
    this.code = code;
  }
}

const ConsignmentErrorLookup = createErrorLookup(ConsignmentErrorMap);

function consignmentErrorFromResponse(
  response: ConsignmentErrorResponse,
): ConsignmentError {
  const type = lookupError(
    ConsignmentErrorLookup,
    "INTERNAL_SERVER_ERROR",
    response.error,
  );
  return new ConsignmentError(type, `Unknown error: ${response.error}`);
}

function isCancelConsignmentResponse(
  response: unknown,
): response is CancelConsignmentResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "consignmentRef" in response &&
    typeof (response as CancelConsignmentResponse).consignmentRef === "string"
  );
}

function isConsignmentErrorResponse(
  response: unknown,
): response is ConsignmentErrorResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "error" in response &&
    typeof (response as ConsignmentErrorResponse).error === "string"
  );
}

export {
  type CancelConsignmentResponse,
  type ConsignmentErrorResponse,
  type ConsignmentErrorType,
  ConsignmentErrorMap,
  ConsignmentError,
  consignmentErrorFromResponse,
  isCancelConsignmentResponse,
  isConsignmentErrorResponse,
};
