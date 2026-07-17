const GET_TRACKING = (clientId: number) => ({
  path: `/clients/${clientId}/tracking`,
  method: "POST" as const,
});

interface TrackingRequestBody {
  trackingBarCodes: string[];
}

export { GET_TRACKING, type TrackingRequestBody };
