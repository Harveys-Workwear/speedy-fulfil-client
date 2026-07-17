import { describe, it, expect } from "vitest";
import SpeedyFulfilClient from "../src/index.js";

const AUTH_BASE_URL = process.env.AUTH_BASE_URL!;
const API_BASE_URL = process.env.API_BASE_URL!;
const AUTH_CLIENT_ID = process.env.AUTH_CLIENT_ID!;
const AUTH_CLIENT_SECRET = process.env.AUTH_CLIENT_SECRET!;
const API_CLIENT_ID = Number(process.env.API_CLIENT_ID!);
const WAREHOUSE_ID = process.env.WAREHOUSE_ID
  ? Number(process.env.WAREHOUSE_ID)
  : undefined;
const CONSIGNMENT_ID = process.env.CONSIGNMENT_ID
  ? Number(process.env.CONSIGNMENT_ID)
  : undefined;

describe("Labels", () => {
  const client = new SpeedyFulfilClient(
    AUTH_BASE_URL,
    API_BASE_URL,
    AUTH_CLIENT_ID,
    AUTH_CLIENT_SECRET,
  );

  const hasIds = WAREHOUSE_ID && CONSIGNMENT_ID;

  it(
    "fetches postage labels for a consignment",
    { skip: !hasIds },
    async () => {
      const result = await client.getPostageLabels(
        API_CLIENT_ID,
        WAREHOUSE_ID!,
        CONSIGNMENT_ID!,
      );

      expect(result.postageBookingMethod).toBeTypeOf("string");
      expect(Array.isArray(result.postageLabels)).toBe(true);
    },
  );

  it("rejects a request for a non-existent consignment", async () => {
    await expect(
      client.getPostageLabels(API_CLIENT_ID, 1, 999999),
    ).rejects.toThrow();
  });
});
