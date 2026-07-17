import { describe, it, expect } from "vitest";
import {
  AuthError,
  isAuthResponse,
  isAuthErrorResponse,
  authErrorFromResponse,
} from "../../src/auth/responses.js";

describe("AuthError", () => {
  it("sets name to AuthError", () => {
    const err = new AuthError("INVALID_CLIENT");
    expect(err.name).toBe("AuthError");
  });

  it("uses the error string as the default message", () => {
    const err = new AuthError("INVALID_CLIENT");
    expect(err.message).toBe("invalid_client");
  });

  it("allows a custom message", () => {
    const err = new AuthError("UNAUTHORIZED", "Custom message");
    expect(err.message).toBe("Custom message");
  });

  it("sets the correct code from the map", () => {
    expect(new AuthError("INVALID_CLIENT").code).toBe(400);
    expect(new AuthError("UNAUTHORIZED").code).toBe(401);
    expect(new AuthError("INTERNAL_SERVER_ERROR").code).toBe(500);
  });

  it("is an instance of Error", () => {
    expect(new AuthError("INVALID_CLIENT")).toBeInstanceOf(Error);
  });
});

describe("authErrorFromResponse", () => {
  it("maps a known error string to the correct AuthError", () => {
    const err = authErrorFromResponse({ error: "invalid_client" });
    expect(err.code).toBe(400);
    expect(err.error).toBe("invalid_client");
  });

  it("falls back to INTERNAL_SERVER_ERROR for unknown errors", () => {
    const err = authErrorFromResponse({ error: "weird_unknown_error" });
    expect(err.code).toBe(500);
    expect(err.error).toBe("Internal server error");
  });

  it("normalizes casing and spaces in the error string", () => {
    const err = authErrorFromResponse({ error: "Unauthorized" });
    expect(err.code).toBe(401);
  });
});

describe("isAuthResponse", () => {
  it("returns true for a valid auth response", () => {
    expect(
      isAuthResponse({
        access_token: "abc123",
        expires_in: 3600,
        token_type: "Bearer",
      }),
    ).toBe(true);
  });

  it("returns false for null", () => {
    expect(isAuthResponse(null)).toBe(false);
  });

  it("returns false for non-objects", () => {
    expect(isAuthResponse("string")).toBe(false);
    expect(isAuthResponse(123)).toBe(false);
  });

  it("returns false when access_token is missing", () => {
    expect(isAuthResponse({ expires_in: 3600, token_type: "Bearer" })).toBe(
      false,
    );
  });

  it("returns false when expires_in is not a number", () => {
    expect(
      isAuthResponse({
        access_token: "abc",
        expires_in: "3600",
        token_type: "Bearer",
      }),
    ).toBe(false);
  });
});

describe("isAuthErrorResponse", () => {
  it("returns true for a valid error response", () => {
    expect(isAuthErrorResponse({ error: "invalid_client" })).toBe(true);
  });

  it("returns false for null", () => {
    expect(isAuthErrorResponse(null)).toBe(false);
  });

  it("returns false when error is not a string", () => {
    expect(isAuthErrorResponse({ error: 123 })).toBe(false);
  });

  it("returns false for empty object", () => {
    expect(isAuthErrorResponse({})).toBe(false);
  });
});
