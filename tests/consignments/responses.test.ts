import { describe, it, expect } from "vitest";
import {
  ConsignmentError,
  isCancelConsignmentResponse,
  isConsignmentErrorResponse,
  consignmentErrorFromResponse,
} from "../../src/consignments/responses.js";

describe("ConsignmentError", () => {
  it("sets name to ConsignmentError", () => {
    const err = new ConsignmentError("INVALID_REQUEST");
    expect(err.name).toBe("ConsignmentError");
  });

  it("has a FORBIDDEN error type with code 403", () => {
    const err = new ConsignmentError("FORBIDDEN");
    expect(err.code).toBe(403);
    expect(err.error).toBe("Forbidden");
  });
});

describe("consignmentErrorFromResponse", () => {
  it("maps a known error string", () => {
    const err = consignmentErrorFromResponse({ error: "Forbidden" });
    expect(err.code).toBe(403);
  });

  it("falls back for unknown errors", () => {
    const err = consignmentErrorFromResponse({ error: "???" });
    expect(err.code).toBe(500);
  });
});

describe("isCancelConsignmentResponse", () => {
  it("returns true for a valid response", () => {
    expect(isCancelConsignmentResponse({ consignmentRef: "31231231" })).toBe(
      true,
    );
  });

  it("returns false when consignmentRef is not a string", () => {
    expect(isCancelConsignmentResponse({ consignmentRef: 123 })).toBe(false);
  });

  it("returns false for null", () => {
    expect(isCancelConsignmentResponse(null)).toBe(false);
  });
});

describe("isConsignmentErrorResponse", () => {
  it("returns true for a valid error response", () => {
    expect(isConsignmentErrorResponse({ error: "Forbidden" })).toBe(true);
  });

  it("returns false for null", () => {
    expect(isConsignmentErrorResponse(null)).toBe(false);
  });
});
