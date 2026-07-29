import {
  authenticatedRequest,
  buildUrl,
  parseJsonSafe,
} from "./lib/client.js";
import { MemoryTokenStore, type TokenStore } from "./lib/token-store.js";
import {
  authErrorFromResponse,
  type AuthResponse,
  isAuthErrorResponse,
  isAuthResponse,
} from "./auth/responses.js";
import { GET_TOKEN, type GetTokenRequestBody } from "./auth/endpoints.js";

import { CREATE_ORDER, type CreateOrderRequestBody } from "./orders/endpoints.js";
import {
  isOrderErrorResponse,
  isOrderResponse,
  orderErrorFromResponse,
  type OrderResponse,
} from "./orders/responses.js";

import {
  CANCEL_COURIER,
  type CancelCourierRequestBody,
} from "./consignments/endpoints.js";
import {
  consignmentErrorFromResponse,
  isCancelConsignmentResponse,
  isConsignmentErrorResponse,
  type CancelConsignmentResponse,
} from "./consignments/responses.js";

import { GET_POSTAGE_LABELS } from "./labels/endpoints.js";
import {
  isLabelsErrorResponse,
  isPostageLabelsResponse,
  labelsErrorFromResponse,
  type PostageLabelsResponse,
} from "./labels/responses.js";

import { GET_TRACKING, type TrackingRequestBody } from "./tracking/endpoints.js";
import {
  isTrackingErrorResponse,
  isTrackingResponse,
  trackingErrorFromResponse,
  type TrackingResponse,
} from "./tracking/responses.js";

class SpeedyFulfilClient {
  private tokenStore: TokenStore;

  constructor(
    private authUrl: string,
    private baseUrl: string,
    private clientId: string,
    private clientSecret: string,
    tokenStore?: TokenStore,
  ) {
    this.tokenStore = tokenStore ?? new MemoryTokenStore();
  }

  // ---- Auth ----

  /** Obtain an OAuth2 access token. Normally handled automatically — use this
   * only if you need the raw token for custom integrations. */
  async getToken(): Promise<AuthResponse> {
    const base = this.authUrl.endsWith("/")
      ? this.authUrl.slice(0, -1)
      : this.authUrl;

    const response = await fetch(
      buildUrl(base, GET_TOKEN.path),
      {
        method: GET_TOKEN.method,
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: this.clientId,
          client_secret: this.clientSecret,
          grant_type: "client_credentials",
        } satisfies GetTokenRequestBody).toString(),
      },
    );

    const data = await parseJsonSafe(response);

    if (!response.ok) {
      if (isAuthErrorResponse(data)) throw authErrorFromResponse(data);
      throw new Error(
        `Unexpected response from auth server: ${JSON.stringify(data)}`,
      );
    }

    if (!isAuthResponse(data)) {
      throw new Error("Invalid response from auth server");
    }

    return data;
  }

  private async getOrRefreshToken(): Promise<string> {
    const cached = await this.tokenStore.get();
    if (cached) return cached;

    const response = await this.getToken();
    await this.tokenStore.set(response.access_token, response.expires_in);
    return response.access_token;
  }

  // ---- Orders ----

  async createOrder(
    clientId: number,
    body: CreateOrderRequestBody,
    international?: boolean,
    labelFormat?: "pdf" | "png" | "zpl",
  ): Promise<OrderResponse[]> {
    return authenticatedRequest(
      this.baseUrl,
      await this.getOrRefreshToken(),
      CREATE_ORDER(clientId, international, labelFormat),
      body as unknown as Record<string, unknown>,
      isOrderResponse,
      (data) => {
        if (isOrderErrorResponse(data)) throw orderErrorFromResponse(data);
        throw new Error(`Unexpected response from orders server: ${JSON.stringify(data)}`);
      },
    );
  }

  // ---- Consignments ----

  async cancelCourier(
    clientId: number,
    consignmentId: number,
    body: CancelCourierRequestBody,
  ): Promise<CancelConsignmentResponse> {
    return authenticatedRequest(
      this.baseUrl,
      await this.getOrRefreshToken(),
      CANCEL_COURIER(clientId, consignmentId),
      body as unknown as Record<string, unknown>,
      isCancelConsignmentResponse,
      (data) => {
        if (isConsignmentErrorResponse(data)) throw consignmentErrorFromResponse(data);
        throw new Error(`Unexpected response from consignments server: ${JSON.stringify(data)}`);
      },
    );
  }

  // ---- Labels ----

  async getPostageLabels(
    clientId: number,
    warehouseId: number,
    consignmentId: number,
  ): Promise<PostageLabelsResponse> {
    return authenticatedRequest(
      this.baseUrl,
      await this.getOrRefreshToken(),
      GET_POSTAGE_LABELS(clientId, warehouseId, consignmentId),
      undefined,
      isPostageLabelsResponse,
      (data) => {
        if (isLabelsErrorResponse(data)) throw labelsErrorFromResponse(data);
        throw new Error(`Unexpected response from labels server: ${JSON.stringify(data)}`);
      },
    );
  }

  // ---- Tracking ----

  async getTracking(
    clientId: number,
    body: TrackingRequestBody,
  ): Promise<TrackingResponse> {
    return authenticatedRequest(
      this.baseUrl,
      await this.getOrRefreshToken(),
      GET_TRACKING(clientId),
      body as unknown as Record<string, unknown>,
      isTrackingResponse,
      (data) => {
        if (isTrackingErrorResponse(data)) throw trackingErrorFromResponse(data);
        throw new Error(`Unexpected response from tracking server: ${JSON.stringify(data)}`);
      },
    );
  }

}


export default SpeedyFulfilClient;
export { MemoryTokenStore, type TokenStore } from "./lib/token-store.js";
