import { describe, it, expect } from "vitest";
import {
  TrackingError,
  isTrackingResponse,
  isTrackingErrorResponse,
  trackingErrorFromResponse,
} from "../../src/tracking/responses.js";

describe("TrackingError", () => {
  it("sets name to TrackingError", () => {
    const err = new TrackingError("INVALID_REQUEST");
    expect(err.name).toBe("TrackingError");
  });

  it("sets the correct code", () => {
    expect(new TrackingError("INTERNAL_SERVER_ERROR").code).toBe(500);
  });
});

describe("trackingErrorFromResponse", () => {
  it("maps a known error string", () => {
    const err = trackingErrorFromResponse({ error: "Invalid request" });
    expect(err.code).toBe(400);
  });

  it("falls back for unknown errors", () => {
    const err = trackingErrorFromResponse({ error: "???" });
    expect(err.code).toBe(500);
  });
});

describe("isTrackingResponse", () => {
  it("returns true for a valid tracking response", () => {
    expect(
      isTrackingResponse({
        response: {
          message: "OK",
          statusCode: 201,
          data: {
            invalidBarcodes: [],
            validBarcodes: [],
          },
        },
      }),
    ).toBe(true);
  });

  it("returns false when response wrapper is missing", () => {
    expect(isTrackingResponse({ data: [] })).toBe(false);
  });

  it("returns false when response is not an object", () => {
    expect(isTrackingResponse({ response: "string" })).toBe(false);
  });

  it("returns false for null", () => {
    expect(isTrackingResponse(null)).toBe(false);
  });
});

describe("isTrackingErrorResponse", () => {
  it("returns true for a valid error response", () => {
    expect(isTrackingErrorResponse({ error: "Unauthorized" })).toBe(true);
  });

  it("returns false for null", () => {
    expect(isTrackingErrorResponse(null)).toBe(false);
  });
});
