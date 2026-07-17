import { describe, it, expect } from "vitest";
import {
  OrderError,
  isOrderResponse,
  isOrderErrorResponse,
  orderErrorFromResponse,
} from "../../src/orders/responses.js";

describe("OrderError", () => {
  it("sets name to OrderError", () => {
    const err = new OrderError("INVALID_REQUEST");
    expect(err.name).toBe("OrderError");
  });

  it("uses the error string as the default message", () => {
    const err = new OrderError("INVALID_REQUEST");
    expect(err.message).toBe("Invalid request");
  });

  it("sets the correct code from the map", () => {
    expect(new OrderError("INVALID_REQUEST").code).toBe(400);
    expect(new OrderError("UNAUTHORIZED").code).toBe(401);
    expect(new OrderError("INTERNAL_SERVER_ERROR").code).toBe(500);
  });
});

describe("orderErrorFromResponse", () => {
  it("maps a known error string", () => {
    const err = orderErrorFromResponse({ error: "Invalid request" });
    expect(err.code).toBe(400);
  });

  it("falls back to INTERNAL_SERVER_ERROR for unknown errors", () => {
    const err = orderErrorFromResponse({ error: "unknown" });
    expect(err.code).toBe(500);
  });

  it("normalizes input", () => {
    const err = orderErrorFromResponse({ error: "invalid request" });
    expect(err.code).toBe(400);
  });
});

describe("isOrderResponse", () => {
  const validOrder = {
    orderId: 1386560,
    orderRef: "order-ref-004",
    salesChannelOrderRef: "order-ref-004",
    consignments: [
      {
        consignmentId: 73870,
        labelURL: "https://api.uat.speedyfulfil.com/clients/634/warehouses/7/consignments/73870/postage-labels",
        trackingNo: "7991600022",
        trackingUrl: "https://my.dxdelivery.com/?tn=7991600022&tpc=m1+2ad",
      },
    ],
  };

  it("returns true for a valid order response array", () => {
    expect(isOrderResponse([validOrder])).toBe(true);
  });

  it("returns true for multiple orders", () => {
    expect(isOrderResponse([validOrder, validOrder])).toBe(true);
  });

  it("returns false for a single object (API returns arrays)", () => {
    expect(isOrderResponse(validOrder)).toBe(false);
  });

  it("returns false when orderId is not a number", () => {
    expect(isOrderResponse([{ ...validOrder, orderId: "12345" }])).toBe(false);
  });

  it("returns false for null", () => {
    expect(isOrderResponse(null)).toBe(false);
  });

  it("returns false for an empty array", () => {
    expect(isOrderResponse([])).toBe(true);
  });
});

describe("isOrderErrorResponse", () => {
  it("returns true for a valid error response", () => {
    expect(isOrderErrorResponse({ error: "Invalid request" })).toBe(true);
  });

  it("returns false for an array (validation errors)", () => {
    expect(
      isOrderErrorResponse([{ path: "field", message: "Invalid" }]),
    ).toBe(false);
  });

  it("returns false for null", () => {
    expect(isOrderErrorResponse(null)).toBe(false);
  });
});
