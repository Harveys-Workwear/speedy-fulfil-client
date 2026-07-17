import { createErrorLookup, lookupError } from "@/lib/errors";

interface OrderResponse {
  orderId: string;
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

function isOrderResponse(response: unknown): response is OrderResponse {
  return (
    typeof response === "object" &&
    response !== null &&
    "orderId" in response &&
    typeof (response as OrderResponse).orderId === "string"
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
