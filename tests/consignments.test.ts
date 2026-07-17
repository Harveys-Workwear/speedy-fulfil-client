import { describe, it, expect } from "vitest";
import SpeedyFulfilClient from "../src/index.js";

const AUTH_BASE_URL = process.env.AUTH_BASE_URL!;
const API_BASE_URL = process.env.API_BASE_URL!;
const AUTH_CLIENT_ID = process.env.AUTH_CLIENT_ID!;
const AUTH_CLIENT_SECRET = process.env.AUTH_CLIENT_SECRET!;
const API_CLIENT_ID = Number(process.env.API_CLIENT_ID!);
const CONSIGNMENT_ID = process.env.CONSIGNMENT_ID
  ? Number(process.env.CONSIGNMENT_ID)
  : undefined;

describe("Consignments", () => {
  const client = new SpeedyFulfilClient(
    AUTH_BASE_URL,
    API_BASE_URL,
    AUTH_CLIENT_ID,
    AUTH_CLIENT_SECRET,
  );

  const itIf = CONSIGNMENT_ID ? it : it.skip;

  itIf("cancels a consignment", { skip: !CONSIGNMENT_ID }, async () => {
    const result = await client.cancelCourier(
      API_CLIENT_ID,
      CONSIGNMENT_ID!,
      { reasonCodeId: 1 },
    );

    expect(result.consignmentRef).toBeTypeOf("string");
    expect(result.consignmentRef.length).toBeGreaterThan(0);
  });

  it("rejects cancellation without a reason code", async () => {
    await expect(
      client.cancelCourier(API_CLIENT_ID, 999999, {
        reasonCodeId: 999,
      }),
    ).rejects.toThrow();
  });
});
