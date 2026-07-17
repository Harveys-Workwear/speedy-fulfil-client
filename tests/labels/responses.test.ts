import { describe, it, expect } from "vitest";
import {
  LabelsError,
  isPostageLabelsResponse,
  isLabelsErrorResponse,
  labelsErrorFromResponse,
} from "../../src/labels/responses.js";

describe("LabelsError", () => {
  it("sets name to LabelsError", () => {
    const err = new LabelsError("INVALID_REQUEST");
    expect(err.name).toBe("LabelsError");
  });

  it("sets the correct code", () => {
    expect(new LabelsError("UNAUTHORIZED").code).toBe(401);
  });
});

describe("labelsErrorFromResponse", () => {
  it("maps a known error string", () => {
    const err = labelsErrorFromResponse({ error: "Unauthorized" });
    expect(err.code).toBe(401);
  });
});

describe("isPostageLabelsResponse", () => {
  it("returns true for a valid response", () => {
    expect(
      isPostageLabelsResponse({
        postageBookingMethod: "ship_theory",
        postageLabels: ["base64pdf..."],
      }),
    ).toBe(true);
  });

  it("returns false when postageLabels is not an array", () => {
    expect(
      isPostageLabelsResponse({
        postageBookingMethod: "ship_theory",
        postageLabels: "not an array",
      }),
    ).toBe(false);
  });

  it("returns false when postageBookingMethod is missing", () => {
    expect(isPostageLabelsResponse({ postageLabels: [] })).toBe(false);
  });

  it("returns false for null", () => {
    expect(isPostageLabelsResponse(null)).toBe(false);
  });
});

describe("isLabelsErrorResponse", () => {
  it("returns true for a valid error response", () => {
    expect(isLabelsErrorResponse({ error: "Internal server error" })).toBe(
      true,
    );
  });

  it("returns false for null", () => {
    expect(isLabelsErrorResponse(null)).toBe(false);
  });
});
