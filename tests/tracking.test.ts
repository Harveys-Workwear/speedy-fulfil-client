import { describe, it, expect } from "vitest";
import SpeedyFulfilClient from "../src/index.js";

const AUTH_BASE_URL = process.env.AUTH_BASE_URL!;
const API_BASE_URL = process.env.API_BASE_URL!;
const AUTH_CLIENT_ID = process.env.AUTH_CLIENT_ID!;
const AUTH_CLIENT_SECRET = process.env.AUTH_CLIENT_SECRET!;
const API_CLIENT_ID = Number(process.env.API_CLIENT_ID!);
const TRACKING_BARCODE = process.env.TRACKING_BARCODE;

describe("Tracking", () => {
  const client = new SpeedyFulfilClient(
    AUTH_BASE_URL,
    API_BASE_URL,
    AUTH_CLIENT_ID,
    AUTH_CLIENT_SECRET,
  );

  it(
    "fetches tracking information for a barcode",
    { skip: !TRACKING_BARCODE },
    async () => {
      const result = await client.getTracking(API_CLIENT_ID, {
        trackingBarCodes: [TRACKING_BARCODE!],
      });

      expect(result.response).toBeDefined();
      expect(result.response.statusCode).toBeTypeOf("number");
      expect(result.response.data).toBeDefined();
      expect(Array.isArray(result.response.data.validBarcodes)).toBe(true);
      expect(Array.isArray(result.response.data.invalidBarcodes)).toBe(true);
    },
  );

  it("returns invalid barcodes for garbage input", async () => {
    const result = await client.getTracking(API_CLIENT_ID, {
      trackingBarCodes: ["INVALID12345678"],
    });

    expect(result.response.data.invalidBarcodes).toContain("INVALID12345678");
  });
});
