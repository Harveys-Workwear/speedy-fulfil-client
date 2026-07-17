import { describe, it, expect } from "vitest";
import {
  LabelsError,
  LabelFormat,
  detectLabelFormat,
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
        postageLabels: ["base64pdf..."],
      }),
    ).toBe(true);
  });

  it("returns false when postageLabels is not an array", () => {
    expect(
      isPostageLabelsResponse({
        postageLabels: "not an array",
      }),
    ).toBe(false);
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

describe("detectLabelFormat", () => {
  it("detects PNG from base64 magic bytes", () => {
    expect(detectLabelFormat("iVBORw0KGgoAAAA")).toBe(LabelFormat.PNG);
  });

  it("detects PDF from base64 magic bytes", () => {
    expect(detectLabelFormat("JVBERi0xLjQK")).toBe(LabelFormat.PDF);
  });

  it("detects ZPL from ^XA prefix", () => {
    expect(detectLabelFormat("^XA^FO50,50")).toBe(LabelFormat.ZPL);
  });

  it("returns null for unrecognized content", () => {
    expect(detectLabelFormat("garbage")).toBeNull();
  });
});
