const CREATE_ORDER = (clientId: number, international?: boolean) => ({
  path: `/parcels-clients/${clientId}/orders${international ? "?international=true" : ""}`,
  method: "POST" as const,
});

interface CreateOrderRequestBody {
  clientIntegrationId: number;
  orders: {
    parentOrderId?: string;
    salesChannelId: number;
    shippingPrice: number;
    discount: number;
    orderCurrency: string;
    orderDate: string;
    salesChannelOrderRef: string;
    salesChannelShippingOption: string;
    billingCompanyName?: string;
    billingTitle?: string;
    billingFirstname: string;
    billingLastname: string;
    billingTelephone?: string;
    billingAddress1: string;
    billingAddress2?: string;
    billingTown?: string;
    billingCity: string;
    billingCounty?: string;
    billingCountryCode: string;
    billingPostcode: string;
    deliveryCompanyName?: string;
    deliveryTitle?: string;
    deliveryFirstname: string;
    deliveryLastname: string;
    deliveryAddress1: string;
    deliveryAddress2?: string;
    deliveryTown?: string;
    deliveryCity: string;
    deliveryCounty?: string;
    deliveryCountryCode: string;
    deliveryPostcode: string;
    deliveryTelephone?: string;
    orderRef: string;
    emailAddress: string;
    businessFlow?: BusinessFlow;
    eoriNumber?: string;
    ukimsNumber?: string;
    orderLines: {
      qty: number;
      speedyFreightReference: string;
      dimensions: {
        weight: string;
        length: string;
        height: string;
        width: string;
      };
      businessFlow?: BusinessFlow;
      value?: string;
      hsCode?: string;
      description?: string;
    }[];
  }[];
}

enum BusinessFlow {
  B2B_NOT_AT_RISK = "B2B_NOT_AT_RISK",
  B2B_AT_RISK = "B2B_AT_RISK",
  B2C = "B2C",
}

export { CREATE_ORDER, type CreateOrderRequestBody };
