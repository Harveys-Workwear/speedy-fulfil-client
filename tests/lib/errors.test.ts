import { describe, it, expect } from "vitest";
import { normalizeError, createErrorLookup, lookupError } from "../../src/lib/errors.js";

describe("normalizeError", () => {
  it("uppercases and replaces spaces with underscores", () => {
    expect(normalizeError("invalid client")).toBe("INVALID_CLIENT");
    expect(normalizeError("Internal server error")).toBe("INTERNAL_SERVER_ERROR");
    expect(normalizeError("Unauthorized")).toBe("UNAUTHORIZED");
  });

  it("handles already normalized strings", () => {
    expect(normalizeError("INVALID_CLIENT")).toBe("INVALID_CLIENT");
  });

  it("handles empty string", () => {
    expect(normalizeError("")).toBe("");
  });

  it("collapses multiple spaces into single underscore", () => {
    expect(normalizeError("internal  server  error")).toBe("INTERNAL_SERVER_ERROR");
  });
});

describe("createErrorLookup", () => {
  const map = {
    FOO: { error: "foo error", code: 400 },
    BAR: { error: "Bar", code: 500 },
  } as const;

  it("creates a reverse lookup keyed by normalized error strings", () => {
    const lookup = createErrorLookup(map);
    expect(lookup).toEqual({
      FOO_ERROR: "FOO",
      BAR: "BAR",
    });
  });

  it("returns an empty object for an empty map", () => {
    const lookup = createErrorLookup({} as const);
    expect(lookup).toEqual({});
  });
});

describe("lookupError", () => {
  const map = {
    KNOWN: { error: "known error", code: 400 },
    FALLBACK: { error: "fallback", code: 500 },
  } as const;

  const lookup = createErrorLookup(map);

  it("returns the matching type for a known error string", () => {
    expect(lookupError(lookup, "FALLBACK", "known error")).toBe("KNOWN");
  });

  it("returns the fallback for an unknown error string", () => {
    expect(lookupError(lookup, "FALLBACK", "garbage")).toBe("FALLBACK");
  });

  it("normalizes the input before lookup", () => {
    expect(lookupError(lookup, "FALLBACK", "Known Error")).toBe("KNOWN");
    expect(lookupError(lookup, "FALLBACK", "KNOWN_ERROR")).toBe("KNOWN");
  });
});
