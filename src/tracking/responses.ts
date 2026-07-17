import { createErrorLookup, lookupError } from "@/lib/errors";

interface TrackingEvent {
  statusTime: string;
  statusCode: string;
  trackingEvent: string;
}

interface ValidBarcode {
  barcode: string;
  events: TrackingEvent[];
}

interface TrackingData {
  invalidBarcodes: string[];
  validBarcodes: ValidBarcode[];
}

interface TrackingResponse {
  response: {
    message: string;
    statusCode: number;
    data: TrackingData;
  };
}

const TrackingErrorMap = {
  INVALID_REQUEST: { error: "Invalid request", code: 400 },
  UNAUTHORIZED: { error: "Unauthorized", code: 401 },
  INTERNAL_SERVER_ERROR: { error: "Internal server error", code: 500 },
} as const;

type TrackingErrorType = keyof typeof TrackingErrorMap;

interface TrackingErrorResponse {
  error: (typeof TrackingErrorMap)[TrackingErrorType]["error"];
}

class TrackingError extends Error {
  public readonly error: string;
  public readonly code: number;

  constructor(type: TrackingErrorType, message?: string) {
    const { error, code } = TrackingErrorMap[type];
    super(message ?? error);
    this.name = "TrackingError";
    this.error = error;
    this.code = code;
  }
}

const TrackingErrorLookup = createErrorLookup(TrackingErrorMap);

function trackingErrorFromResponse(
  response: TrackingErrorResponse,
): TrackingError {
  const type = lookupError(
    TrackingErrorLookup,
    "INTERNAL_SERVER_ERROR",
    response.error,
  );
  return new TrackingError(type, `Unknown error: ${response.error}`);
}

function isTrackingResponse(
  response: unknown,
): response is TrackingResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "response" in response &&
    typeof (response as TrackingResponse).response === "object" &&
    (response as TrackingResponse).response !== null
  );
}

function isTrackingErrorResponse(
  response: unknown,
): response is TrackingErrorResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "error" in response &&
    typeof (response as TrackingErrorResponse).error === "string"
  );
}

export {
  type TrackingResponse,
  type TrackingErrorResponse,
  type TrackingErrorType,
  TrackingErrorMap,
  TrackingError,
  trackingErrorFromResponse,
  isTrackingResponse,
  isTrackingErrorResponse,
};
