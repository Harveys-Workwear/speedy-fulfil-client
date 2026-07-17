import { createErrorLookup, lookupError } from "@/lib/errors";

interface PostageLabelsResponse {
  postageBookingMethod: string;
  postageLabels: string[];
}

const LabelsErrorMap = {
  INVALID_REQUEST: { error: "Invalid request", code: 400 },
  UNAUTHORIZED: { error: "Unauthorized", code: 401 },
  INTERNAL_SERVER_ERROR: { error: "Internal server error", code: 500 },
} as const;

type LabelsErrorType = keyof typeof LabelsErrorMap;

interface LabelsErrorResponse {
  error: (typeof LabelsErrorMap)[LabelsErrorType]["error"];
}

class LabelsError extends Error {
  public readonly error: string;
  public readonly code: number;

  constructor(type: LabelsErrorType, message?: string) {
    const { error, code } = LabelsErrorMap[type];
    super(message ?? error);
    this.name = "LabelsError";
    this.error = error;
    this.code = code;
  }
}

const LabelsErrorLookup = createErrorLookup(LabelsErrorMap);

function labelsErrorFromResponse(
  response: LabelsErrorResponse,
): LabelsError {
  const type = lookupError(
    LabelsErrorLookup,
    "INTERNAL_SERVER_ERROR",
    response.error,
  );
  return new LabelsError(type, `Unknown error: ${response.error}`);
}

function isPostageLabelsResponse(
  response: unknown,
): response is PostageLabelsResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "postageBookingMethod" in response &&
    typeof (response as PostageLabelsResponse).postageBookingMethod ===
      "string" &&
    "postageLabels" in response &&
    Array.isArray((response as PostageLabelsResponse).postageLabels)
  );
}

function isLabelsErrorResponse(
  response: unknown,
): response is LabelsErrorResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "error" in response &&
    typeof (response as LabelsErrorResponse).error === "string"
  );
}

export {
  type PostageLabelsResponse,
  type LabelsErrorResponse,
  type LabelsErrorType,
  LabelsErrorMap,
  LabelsError,
  labelsErrorFromResponse,
  isPostageLabelsResponse,
  isLabelsErrorResponse,
};
