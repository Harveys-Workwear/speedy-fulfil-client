const CREATE_ORDER = (
  clientId: number,
  international?: boolean,
  labelFormat?: "pdf" | "png" | "zpl",
) => {
  const params = new URLSearchParams();
  if (international) params.set("international", "true");
  if (labelFormat) params.set("labelFormat", labelFormat);
  const qs = params.toString();
  return {
    path: `/parcels-clients/${clientId}/orders${qs ? `?${qs}` : ""}`,
    method: "POST" as const,
  };
};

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
