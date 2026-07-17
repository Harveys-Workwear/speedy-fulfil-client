import { describe, it, expect } from "vitest";
import SpeedyFulfilClient from "../src/index.js";

const AUTH_BASE_URL = process.env.AUTH_BASE_URL!;
const AUTH_CLIENT_ID = process.env.AUTH_CLIENT_ID!;
const AUTH_CLIENT_SECRET = process.env.AUTH_CLIENT_SECRET!;

describe("Auth", () => {
  it("obtains an OAuth2 token", async () => {
    const client = new SpeedyFulfilClient(
      AUTH_BASE_URL,
      "https://api.example.com", // unused by getToken
      AUTH_CLIENT_ID,
      AUTH_CLIENT_SECRET,
    );

    const token = await client.getToken();

    expect(token.access_token).toBeTypeOf("string");
    expect(token.access_token.length).toBeGreaterThan(0);
    expect(token.expires_in).toBeTypeOf("number");
    expect(token.expires_in).toBeGreaterThan(0);
    expect(token.token_type).toBe("Bearer");
  });

  it("rejects invalid credentials", async () => {
    const client = new SpeedyFulfilClient(
      AUTH_BASE_URL,
      "https://api.example.com",
      "invalid_client_id",
      "invalid_secret",
    );

    await expect(client.getToken()).rejects.toThrow();
  });
});
