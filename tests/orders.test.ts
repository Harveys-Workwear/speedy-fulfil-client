import { describe, it, expect } from "vitest";
import SpeedyFulfilClient from "../src/index.js";

const AUTH_BASE_URL = process.env.AUTH_BASE_URL!;
const API_BASE_URL = process.env.API_BASE_URL!;
const AUTH_CLIENT_ID = process.env.AUTH_CLIENT_ID!;
const AUTH_CLIENT_SECRET = process.env.AUTH_CLIENT_SECRET!;
const API_CLIENT_ID = Number(process.env.API_CLIENT_ID!);
const API_CLIENT_INTEGRATION_ID = Number(process.env.API_CLIENT_INTEGRATION_ID!);
const API_CLIENT_SALES_CHANNEL_ID = Number(process.env.API_CLIENT_SALES_CHANNEL_ID!);
const SPEEDY_FREIGHT_REFERENCE = process.env.SPEEDY_FREIGHT_REFERENCE;

describe("Orders", () => {
  const client = new SpeedyFulfilClient(
    AUTH_BASE_URL,
    API_BASE_URL,
    AUTH_CLIENT_ID,
    AUTH_CLIENT_SECRET,
  );

  const itIf = SPEEDY_FREIGHT_REFERENCE ? it : it.skip;

  itIf("creates a domestic order", { skip: !SPEEDY_FREIGHT_REFERENCE }, async () => {
    const order = await client.createOrder(API_CLIENT_ID, {
      clientIntegrationId: API_CLIENT_INTEGRATION_ID,
      orders: [
        {
          salesChannelId: API_CLIENT_SALES_CHANNEL_ID,
          shippingPrice: 0,
          discount: 0,
          orderCurrency: "GBP",
          orderDate: new Date().toISOString(),
          salesChannelOrderRef: `test-${Date.now()}`,
          salesChannelShippingOption: "Economy",
          billingFirstname: "Test",
          billingLastname: "User",
          billingAddress1: "Flat 3, Piccadilly Point, 23 Berry Street",
          billingAddress2: "Manchester",
          billingCity: "Manchester",
          billingCountryCode: "GB",
          billingPostcode: "M1 2AD",
          deliveryFirstname: "Test",
          deliveryLastname: "User",
          deliveryAddress1: "Flat 3, Piccadilly Point, 23 Berry Street",
          deliveryAddress2: "Manchester",
          deliveryCity: "Manchester",
          deliveryCountryCode: "GB",
          deliveryPostcode: "M1 2AD",
          orderRef: `test-ref-${Date.now()}`,
          emailAddress: "test@example.com",
          orderLines: [
            {
              qty: 1,
              speedyFreightReference: SPEEDY_FREIGHT_REFERENCE!,
              dimensions: {
                weight: "0.25",
                length: "15",
                height: "5",
                width: "10",
              },
            },
          ],
        },
      ],
    });

    expect(order.orderId).toBeTypeOf("string");
    expect(order.orderId.length).toBeGreaterThan(0);
  });

  it("rejects an order with missing required fields", async () => {
    await expect(
      client.createOrder(API_CLIENT_ID, {
        clientIntegrationId: API_CLIENT_INTEGRATION_ID,
        orders: [],
      }),
    ).rejects.toThrow();
  });
});
