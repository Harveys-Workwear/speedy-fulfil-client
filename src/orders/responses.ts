import { createErrorLookup, lookupError } from "@/lib/errors";

interface OrderResponse {
  orderId: number;
  orderRef: string;
  salesChannelOrderRef: string;
  consignments: {
    consignmentId: number;
    labelURL: string;
    trackingNo: string;
    trackingUrl: string;
  }[];
}

const OrderErrorMap = {
  INVALID_REQUEST: { error: "Invalid request", code: 400 },
  UNAUTHORIZED: { error: "Unauthorized", code: 401 },
  INTERNAL_SERVER_ERROR: { error: "Internal server error", code: 500 },
} as const;

type OrderErrorType = keyof typeof OrderErrorMap;

interface OrderErrorResponse {
  error: (typeof OrderErrorMap)[OrderErrorType]["error"];
}

class OrderError extends Error {
  public readonly error: string;
  public readonly code: number;

  constructor(type: OrderErrorType, message?: string) {
    const { error, code } = OrderErrorMap[type];
    super(message ?? error);
    this.name = "OrderError";
    this.error = error;
    this.code = code;
  }
}

const OrderErrorLookup = createErrorLookup(OrderErrorMap);

function orderErrorFromResponse(response: OrderErrorResponse): OrderError {
  const type = lookupError(OrderErrorLookup, "INTERNAL_SERVER_ERROR", response.error);
  return new OrderError(type, `Unknown error: ${response.error}`);
}

function isOrderResponse(
  response: unknown,
): response is OrderResponse[] {
  return (
    Array.isArray(response) &&
    response.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        "orderId" in item &&
        typeof (item as OrderResponse).orderId === "number" &&
        "orderRef" in item &&
        typeof (item as OrderResponse).orderRef === "string" &&
        "salesChannelOrderRef" in item &&
        typeof (item as OrderResponse).salesChannelOrderRef === "string" &&
        "consignments" in item &&
        Array.isArray((item as OrderResponse).consignments),
    )
  );
}

function isOrderErrorResponse(response: unknown): response is OrderErrorResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "error" in response &&
    typeof (response as OrderErrorResponse).error === "string"
  );
}

export {
  type OrderResponse,
  type OrderErrorResponse,
  type OrderErrorType,
  OrderErrorMap,
  OrderError,
  orderErrorFromResponse,
  isOrderResponse,
  isOrderErrorResponse,
};
